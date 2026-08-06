-- 1. Insert a dummy User (Author)
INSERT INTO "public"."user" ("id", "name", "email", "emailVerified", "image", "createdAt", "updatedAt")
VALUES 
('auth-user-001', 'Tour Guide Admin', 'admin@chitrapoth.com', true, 'https://images.unsplash.com/photo-1599566150163-29194dcaad36', NOW(), NOW())
ON CONFLICT ("id") DO NOTHING;

-- 2. Insert Locations
INSERT INTO "public"."location" ("id", "name", "slug", "country", "description", "createdAt", "updatedAt")
VALUES 
('loc-001', 'Maldives', 'maldives', 'Maldives', 'Tropical paradise in the Indian Ocean.', NOW(), NOW()),
('loc-002', 'Paris', 'paris', 'France', 'The city of lights and romance.', NOW(), NOW()),
('loc-003', 'Agra', 'agra', 'India', 'Home to the iconic Taj Mahal.', NOW(), NOW()),
('loc-004', 'Santorini', 'santorini', 'Greece', 'Beautiful island with white-washed houses.', NOW(), NOW()),
('loc-005', 'Kyoto', 'kyoto', 'Japan', 'Historic temples and stunning gardens.', NOW(), NOW()),
('loc-006', 'Zermatt', 'zermatt', 'Switzerland', 'Mountain resort famous for skiing and the Matterhorn.', NOW(), NOW())
ON CONFLICT ("id") DO NOTHING;

-- 3. Insert 15 Tours (Itineraries) with Images
INSERT INTO "public"."itinerary" ("id", "title", "description", "image", "price", "durationDays", "locationId", "authorId", "createdAt", "updatedAt")
VALUES 
('tour-001', 'Maldives Ocean Villa Escape', 'Experience pure luxury in a private overwater villa with crystal clear waters at your doorstep.', 'https://images.unsplash.com/photo-1514282401047-d79a71a590e8?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80', 1450.00, 5, 'loc-001', 'auth-user-001', NOW(), NOW()),
('tour-002', 'Paris City Lights Experience', 'A romantic getaway exploring the Eiffel Tower, Louvre, and charming Parisian cafes.', 'https://images.unsplash.com/photo-1499856871958-5b9627545d1a?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80', 2100.00, 7, 'loc-002', 'auth-user-001', NOW(), NOW()),
('tour-003', 'Golden Triangle & Taj Mahal', 'A cultural journey through India''s historic Golden Triangle including a sunrise at the Taj Mahal.', 'https://images.unsplash.com/photo-1548013146-72479768bada?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80', 950.00, 10, 'loc-003', 'auth-user-001', NOW(), NOW()),
('tour-004', 'Santorini Island Hopper', 'Sail through the Greek islands and enjoy the breathtaking sunsets of Santorini.', 'https://images.unsplash.com/photo-1533105079780-92b9be482077?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80', 1800.00, 6, 'loc-004', 'auth-user-001', NOW(), NOW()),
('tour-005', 'Kyoto Temple Retreat', 'Find inner peace exploring the ancient bamboo forests and zen temples of Kyoto.', 'https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80', 2400.00, 8, 'loc-005', 'auth-user-001', NOW(), NOW()),
('tour-006', 'Swiss Alps Adventure', 'Thrilling skiing and snowboarding experience in the shadow of the Matterhorn.', 'https://images.unsplash.com/photo-1530122037265-a5f1f91d3b99?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80', 2800.00, 5, 'loc-006', 'auth-user-001', NOW(), NOW()),
('tour-007', 'Maldives Scuba Diving Expedition', 'Explore vibrant coral reefs and swim with manta rays on this diving adventure.', 'https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80', 1600.00, 7, 'loc-001', 'auth-user-001', NOW(), NOW()),
('tour-008', 'Parisian Culinary Tour', 'Taste your way through Paris with exclusive wine tastings, cheese pairings, and pastry classes.', 'https://images.unsplash.com/photo-1502602898657-3e91760cbb34?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80', 2300.00, 5, 'loc-002', 'auth-user-001', NOW(), NOW()),
('tour-009', 'Agra Heritage Walk', 'Dive deep into the Mughal architecture and local markets of historic Agra.', 'https://images.unsplash.com/photo-1512343879784-a960bf40e7f2?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80', 400.00, 3, 'loc-003', 'auth-user-001', NOW(), NOW()),
('tour-010', 'Greek Culinary & Wine Experience', 'Discover the secrets of the Mediterranean diet on the beautiful island of Santorini.', 'https://images.unsplash.com/photo-1613395877344-13d4a8e0d49e?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80', 1950.00, 6, 'loc-004', 'auth-user-001', NOW(), NOW()),
('tour-011', 'Cherry Blossoms of Kyoto', 'A seasonal tour capturing the magical blooming of sakura trees across Japan.', 'https://images.unsplash.com/photo-1528360983277-13d401cdc186?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80', 2600.00, 9, 'loc-005', 'auth-user-001', NOW(), NOW()),
('tour-012', 'Glacier Express & Zermatt', 'Ride the famous panoramic train through the Swiss Alps and explore mountain villages.', 'https://images.unsplash.com/photo-1533087265882-62916b71f9cf?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80', 3100.00, 7, 'loc-006', 'auth-user-001', NOW(), NOW()),
('tour-013', 'Maldives Romantic Honeymoon', 'The ultimate romantic package with sunset cruises, private dinners, and spa treatments.', 'https://images.unsplash.com/photo-1602002418082-a4443e081dd1?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80', 3200.00, 8, 'loc-001', 'auth-user-001', NOW(), NOW()),
('tour-014', 'Louvre & Versailles Explorer', 'Immerse yourself in French royal history and world-class art collections.', 'https://images.unsplash.com/photo-1502602898657-3e91760cbb34?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80', 1750.00, 4, 'loc-002', 'auth-user-001', NOW(), NOW()),
('tour-015', 'Essential Japan: Tokyo to Kyoto', 'A complete journey covering the neon streets of Tokyo and the historic tranquility of Kyoto.', 'https://images.unsplash.com/photo-1542051812871-34f2cb8d591c?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80', 3500.00, 12, 'loc-005', 'auth-user-001', NOW(), NOW())
ON CONFLICT ("id") DO NOTHING;
