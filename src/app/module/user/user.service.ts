import { prisma } from "../../lib/prisma";
import AppError from "../../errorHelpers/AppError";
import status from "http-status";

import { Prisma } from "../../../generated/prisma/index.js";

import { QueryBuilder } from "../../utils/QueryBuilder";

const getUsers = async (query: Record<string, unknown>) => {
    const userQuery = new QueryBuilder(prisma.user as any, query as any, {
        searchableFields: ['name', 'email'],
        filterableFields: ['role', 'status']
    }).search().filter().sort().paginate().include({ itineraries: true });

    return await userQuery.execute();
}

const getUserById = async (id: string) => {
    const user = await prisma.user.findUnique({
        where: { id },
        include: {
            itineraries: true,
        }
    });
    if (!user) {
        throw new AppError(status.NOT_FOUND, "User not found");
    }
    return user;
}

const updateUser = async (id: string, payload: Prisma.UserUpdateInput) => {
    return prisma.user.update({
        where: { id },
        data: payload
    });
}

const deleteUser = async (id: string) => {
    return prisma.user.delete({
        where: { id }
    });
}

const getDashboardStats = async (userId: string) => {
    const bookings = await prisma.booking.findMany({
        where: { userId },
        include: { itinerary: { include: { location: true } } },
        orderBy: { createdAt: "desc" }
    });

    const totalTrips = bookings.filter(b => b.status === "COMPLETED" || b.status === "CONFIRMED").length;
    const upcomingBookings = bookings.filter(b => new Date(b.startDate) > new Date() && (b.status === "CONFIRMED" || b.status === "PENDING")).length;
    const totalSpent = bookings.reduce((sum, b) => (b.status === "CONFIRMED" || b.status === "COMPLETED") ? sum + b.totalPrice : sum, 0);
    const rewardPoints = Math.floor(totalSpent * 0.05);

    const recentBookings = bookings.slice(0, 5).map(b => ({
        id: b.id,
        destination: b.itinerary.title,
        date: new Date(b.startDate).toLocaleDateString(),
        amount: `$${b.totalPrice.toLocaleString()}`,
        status: b.status === "CONFIRMED" ? "Confirmed" : b.status === "COMPLETED" ? "Completed" : "Pending"
    }));

    return {
        stats: {
            totalTrips,
            upcomingBookings,
            savedToWishlist: 8, // mock for wishlist 
            rewardPoints
        },
        recentBookings
    };
};

const getMyBookings = async (userId: string) => {
    const bookings = await prisma.booking.findMany({
        where: { userId },
        include: { itinerary: { include: { location: true } } },
        orderBy: { createdAt: "desc" }
    });
    return bookings;
};

export const UserService = {
    getUsers,
    getUserById,
    updateUser,
    deleteUser,
    getDashboardStats,
    getMyBookings
}