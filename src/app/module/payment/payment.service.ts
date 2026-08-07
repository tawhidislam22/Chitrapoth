import { prisma } from "../../lib/prisma";
import AppError from "../../errorHelpers/AppError";
import httpStatus from "http-status";
import { stripe } from "../../config/stripe.config";
import { envVars } from "../../config/env";
import PDFDocument from "pdfkit";
import { sendEmail } from "../../utils/email";

const createCheckoutSession = async (
    userId: string, 
    payload: { itineraryId: string, startDate: string, couponCode?: string }
) => {
    const itinerary = await prisma.itinerary.findUnique({ where: { id: payload.itineraryId } });
    if (!itinerary || !itinerary.price) {
        throw new AppError(httpStatus.NOT_FOUND, "Itinerary or price not found");
    }

    let finalPrice = itinerary.price;
    
    // Apply Coupon
    if (payload.couponCode) {
        const coupon = await prisma.coupon.findUnique({ where: { code: payload.couponCode } });
        if (coupon && coupon.isActive) {
            if (coupon.type === "FLAT") {
                finalPrice = Math.max(0, finalPrice - coupon.discount);
            } else if (coupon.type === "PERCENTAGE") {
                finalPrice = Math.max(0, finalPrice - (finalPrice * (coupon.discount / 100)));
            }
        }
    }

    // Create Booking
    const booking = await prisma.booking.create({
        data: {
            userId,
            itineraryId: payload.itineraryId,
            startDate: new Date(payload.startDate),
            totalPrice: finalPrice,
            status: "PENDING"
        }
    });

    // Create Payment Record
    const payment = await prisma.payment.create({
        data: {
            bookingId: booking.id,
            amount: finalPrice,
            status: "PENDING"
        }
    });

    // Create Stripe Checkout Session
    const session = await stripe.checkout.sessions.create({
        payment_method_types: ["card"],
        line_items: [
            {
                price_data: {
                    currency: "usd",
                    product_data: {
                        name: itinerary.title,
                        description: `Booking starting on ${new Date(payload.startDate).toLocaleDateString()}`,
                        images: itinerary.image ? [itinerary.image] : []
                    },
                    unit_amount: Math.round(finalPrice * 100), // Stripe expects cents
                },
                quantity: 1,
            }
        ],
        mode: "payment",
        success_url: `${process.env.CLIENT_URL || 'http://localhost:3000'}/payment/success?session_id={CHECKOUT_SESSION_ID}`,
        cancel_url: `${process.env.CLIENT_URL || 'http://localhost:3000'}/tours/${itinerary.id}`,
        client_reference_id: booking.id,
        metadata: {
            bookingId: booking.id,
            paymentId: payment.id
        }
    });

    // Update payment with session id
    await prisma.payment.update({
        where: { id: payment.id },
        data: { stripeSessionId: session.id }
    });

    return { url: session.url };
};

const generateInvoicePDF = (booking: any, user: any, itinerary: any): Promise<Buffer> => {
    return new Promise((resolve) => {
        const doc = new PDFDocument({ margin: 50 });
        const buffers: Buffer[] = [];
        doc.on('data', buffers.push.bind(buffers));
        doc.on('end', () => resolve(Buffer.concat(buffers)));
        
        doc.fontSize(25).text('Invoice', { align: 'center' });
        doc.moveDown();
        doc.fontSize(14).text(`Booking Reference: ${booking.id}`);
        doc.text(`Customer: ${user.name || user.email}`);
        doc.text(`Email: ${user.email}`);
        doc.moveDown();
        doc.text(`Tour: ${itinerary.title}`);
        doc.text(`Location: ${itinerary.location?.name || 'N/A'}`);
        doc.text(`Start Date: ${new Date(booking.startDate).toLocaleDateString()}`);
        doc.moveDown();
        doc.fontSize(20).text(`Total Paid: $${booking.totalPrice}`, { align: 'right' });
        
        doc.end();
    });
};

const handleWebhook = async (rawBody: Buffer | string, signature: string) => {
    let event;
    try {
        event = stripe.webhooks.constructEvent(rawBody, signature, envVars.STRIPE.STRIPE_WEBHOOK_SECRET);
    } catch (err: any) {
        throw new AppError(httpStatus.BAD_REQUEST, `Webhook signature verification failed: ${err.message}`);
    }

    if (event.type === 'checkout.session.completed') {
        const session = event.data.object as any;
        const bookingId = session.metadata?.bookingId;
        const paymentId = session.metadata?.paymentId;

        if (bookingId && paymentId) {
            const payment = await prisma.payment.update({
                where: { id: paymentId },
                data: { status: 'COMPLETED' }
            });

            const booking = await prisma.booking.update({
                where: { id: bookingId },
                data: { status: 'CONFIRMED' },
                include: { 
                    user: true, 
                    itinerary: { include: { location: true } }
                }
            });

            // Generate PDF Invoice
            const pdfBuffer = await generateInvoicePDF(booking, booking.user, booking.itinerary);

            // Send Email
            await sendEmail({
                to: booking.user.email,
                subject: `Your Booking is Confirmed! Invoice for ${booking.itinerary.title}`,
                templateName: 'payment_success',
                templateData: {
                    userName: booking.user.name || 'Traveler',
                    tourName: booking.itinerary.title,
                    startDate: new Date(booking.startDate).toLocaleDateString(),
                    totalPrice: booking.totalPrice,
                    bookingId: booking.id
                },
                attachments: [
                    {
                        filename: `Invoice-${booking.id}.pdf`,
                        content: pdfBuffer,
                        contentType: 'application/pdf'
                    }
                ]
            });
        }
    }
};

const getInvoiceViewData = async (bookingId: string) => {
    const booking = await prisma.booking.findUnique({
        where: { id: bookingId },
        include: {
            user: true,
            itinerary: { include: { location: true } }
        }
    });

    if (!booking) {
        throw new AppError(httpStatus.NOT_FOUND, "Booking not found");
    }

    const payment = await prisma.payment.findFirst({
        where: { bookingId }
    });

    if (!payment) {
        throw new AppError(httpStatus.NOT_FOUND, "Payment record not found");
    }

    return {
        booking,
        user: booking.user,
        itinerary: booking.itinerary,
        payment
    };
};

export const PaymentService = { createCheckoutSession, handleWebhook, getInvoiceViewData };
