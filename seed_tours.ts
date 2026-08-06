import { prisma } from './src/app/lib/prisma';

async function main() {
    console.log("Seeding database...");

    // 1. Upsert User (Author)
    const author = await prisma.user.upsert({
        where: { email: 'admin@chitrapoth.com' },
        update: {},
        create: {
            id: 'auth-user-001',
            name: 'Tour Guide Admin',
            email: 'admin@chitrapoth.com',
            emailVerified: true,
            image: 'https://images.unsplash.com/photo-1599566150163-29194dcaad36',
            createdAt: new Date(),
            updatedAt: new Date(),
        }
    });

    console.log(`Ensured author exists: ${author.id}`);

    // 2. Upsert Locations
    const locationsData = [
        { id: 'loc-001', name: 'Maldives', slug: 'maldives', country: 'Maldives', description: 'Tropical paradise in the Indian Ocean.' },
        { id: 'loc-002', name: 'Paris', slug: 'paris', country: 'France', description: 'The city of lights and romance.' },
        { id: 'loc-003', name: 'Agra', slug: 'agra', country: 'India', description: 'Home to the iconic Taj Mahal.' },
        { id: 'loc-004', name: 'Santorini', slug: 'santorini', country: 'Greece', description: 'Beautiful island with white-washed houses.' },
        { id: 'loc-005', name: 'Kyoto', slug: 'kyoto', country: 'Japan', description: 'Historic temples and stunning gardens.' },
        { id: 'loc-006', name: 'Zermatt', slug: 'zermatt', country: 'Switzerland', description: 'Mountain resort famous for skiing and the Matterhorn.' },
    ];

    const locationMap: Record<string, string> = {};

    for (const loc of locationsData) {
        const location = await prisma.location.upsert({
            where: { slug: loc.slug },
            update: {},
            create: {
                name: loc.name,
                slug: loc.slug,
                country: loc.country,
                description: loc.description,
            }
        });
        locationMap[loc.id] = location.id; // Map our dummy ID to the real DB ID
        console.log(`Ensured location exists: ${location.name} (${location.id})`);
    }

    // 3. Insert Tours
    const toursData = [
        { id: 'tour-001', title: 'Maldives Ocean Villa Escape', description: 'Experience pure luxury in a private overwater villa.', image: 'https://images.unsplash.com/photo-1514282401047-d79a71a590e8?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80', price: 1450.00, durationDays: 5, locationId: 'loc-001' },
        { id: 'tour-002', title: 'Paris City Lights Experience', description: 'A romantic getaway exploring the Eiffel Tower and Louvre.', image: 'https://images.unsplash.com/photo-1499856871958-5b9627545d1a?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80', price: 2100.00, durationDays: 7, locationId: 'loc-002' },
        { id: 'tour-003', title: 'Golden Triangle & Taj Mahal', description: 'A cultural journey through India\'s historic Golden Triangle.', image: 'https://images.unsplash.com/photo-1548013146-72479768bada?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80', price: 950.00, durationDays: 10, locationId: 'loc-003' },
        { id: 'tour-004', title: 'Santorini Island Hopper', description: 'Sail through the Greek islands and enjoy the sunsets of Santorini.', image: 'https://images.unsplash.com/photo-1533105079780-92b9be482077?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80', price: 1800.00, durationDays: 6, locationId: 'loc-004' },
        { id: 'tour-005', title: 'Kyoto Temple Retreat', description: 'Find inner peace exploring the ancient bamboo forests of Kyoto.', image: 'https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80', price: 2400.00, durationDays: 8, locationId: 'loc-005' },
        { id: 'tour-006', title: 'Swiss Alps Adventure', description: 'Thrilling skiing experience in the shadow of the Matterhorn.', image: 'https://images.unsplash.com/photo-1530122037265-a5f1f91d3b99?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80', price: 2800.00, durationDays: 5, locationId: 'loc-006' },
        { id: 'tour-007', title: 'Maldives Scuba Diving Expedition', description: 'Explore vibrant coral reefs and swim with manta rays.', image: 'https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80', price: 1600.00, durationDays: 7, locationId: 'loc-001' },
        { id: 'tour-008', title: 'Parisian Culinary Tour', description: 'Taste your way through Paris with exclusive wine tastings.', image: 'https://images.unsplash.com/photo-1502602898657-3e91760cbb34?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80', price: 2300.00, durationDays: 5, locationId: 'loc-002' },
        { id: 'tour-009', title: 'Agra Heritage Walk', description: 'Dive deep into the Mughal architecture and local markets.', image: 'https://images.unsplash.com/photo-1512343879784-a960bf40e7f2?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80', price: 400.00, durationDays: 3, locationId: 'loc-003' },
        { id: 'tour-010', title: 'Greek Culinary & Wine Experience', description: 'Discover the secrets of the Mediterranean diet.', image: 'https://images.unsplash.com/photo-1613395877344-13d4a8e0d49e?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80', price: 1950.00, durationDays: 6, locationId: 'loc-004' },
        { id: 'tour-011', title: 'Cherry Blossoms of Kyoto', description: 'A seasonal tour capturing the magical blooming of sakura trees.', image: 'https://images.unsplash.com/photo-1528360983277-13d401cdc186?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80', price: 2600.00, durationDays: 9, locationId: 'loc-005' },
        { id: 'tour-012', title: 'Glacier Express & Zermatt', description: 'Ride the famous panoramic train through the Swiss Alps.', image: 'https://images.unsplash.com/photo-1533087265882-62916b71f9cf?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80', price: 3100.00, durationDays: 7, locationId: 'loc-006' },
        { id: 'tour-013', title: 'Maldives Romantic Honeymoon', description: 'The ultimate romantic package with sunset cruises.', image: 'https://images.unsplash.com/photo-1602002418082-a4443e081dd1?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80', price: 3200.00, durationDays: 8, locationId: 'loc-001' },
        { id: 'tour-014', title: 'Louvre & Versailles Explorer', description: 'Immerse yourself in French royal history and world-class art collections.', image: 'https://images.unsplash.com/photo-1502602898657-3e91760cbb34?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80', price: 1750.00, durationDays: 4, locationId: 'loc-002' },
        { id: 'tour-015', title: 'Essential Japan: Tokyo to Kyoto', description: 'A complete journey covering the neon streets of Tokyo and Kyoto.', image: 'https://images.unsplash.com/photo-1542051812871-34f2cb8d591c?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80', price: 3500.00, durationDays: 12, locationId: 'loc-005' },
    ];

    let count = 0;
    for (const tour of toursData) {
        // Find the real DB location ID using our map
        const realLocationId = locationMap[tour.locationId];
        
        await prisma.itinerary.upsert({
            where: { id: tour.id }, // We can use our predictable IDs here because there's no unique constraint stopping us
            update: {},
            create: {
                id: tour.id,
                title: tour.title,
                description: tour.description,
                image: tour.image,
                price: tour.price,
                durationDays: tour.durationDays,
                locationId: realLocationId,
                authorId: author.id,
            }
        });
        count++;
    }

    console.log(`Inserted ${count} tours!`);
}

main()
  .then(async () => {
    await prisma.$disconnect()
  })
  .catch(async (e) => {
    console.error(e)
    await prisma.$disconnect()
    process.exit(1)
  })
