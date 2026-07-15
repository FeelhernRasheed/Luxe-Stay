export const properties = [
  {
    id: "prop-001",
    name: "Azure Overwater Villa",
    description:
      "Escape to this stunning overwater villa perched above crystal-clear turquoise lagoons. Featuring glass floor panels, a private infinity pool, and direct ocean access, this villa redefines luxury living in the heart of the Maldives.",
    location: "Maldives",
    pricePerNight: 1250,
    rating: 4.9,
    images: [
      "/images/properties/prop1-1.jpg",
      "/images/properties/prop1-2.jpg",
    ],
    amenities: [
      "Private Pool",
      "Ocean View",
      "Free Wi-Fi",
      "Butler Service",
      "Spa",
      "Snorkeling Gear",
    ],
    category: "Villa",
    categories: ["Beach", "Villa", "Resort"],
    available: true,
    maxGuests: 4,
    bedrooms: 2,
    bathrooms: 2,
    reviews: [
      {
        userId: "user-003",
        userName: "Michael Chen",
        rating: 5,
        comment:
          "Absolutely breathtaking. Waking up over the ocean was a dream come true.",
        date: "2026-06-15",
      },
      {
        userId: "user-005",
        userName: "Emma Wilson",
        rating: 5,
        comment:
          "The butler service was impeccable. We did not want to leave!",
        date: "2026-05-20",
      },
    ],
  },
  {
    id: "prop-002",
    name: "Royal Balinese Retreat",
    description:
      "Nestled among lush rice terraces and tropical gardens, this traditional Balinese estate blends ancient craftsmanship with modern luxury. Enjoy private yoga sessions, a Balinese spa, and sunset dinners on the open-air pavilion.",
    location: "Bali",
    pricePerNight: 890,
    rating: 4.8,
    images: [
      "/images/properties/prop2-1.jpg",
      "/images/properties/prop2-2.jpg",
    ],
    amenities: [
      "Private Garden",
      "Infinity Pool",
      "Yoga Pavilion",
      "Spa",
      "Free Wi-Fi",
      "Airport Transfer",
    ],
    category: "Villa",
    categories: ["Villa", "Resort"],
    available: true,
    maxGuests: 6,
    bedrooms: 3,
    bathrooms: 3,
    reviews: [
      {
        userId: "user-004",
        userName: "Sophia Laurent",
        rating: 5,
        comment:
          "The most peaceful place I have ever stayed. The rice terrace views are unmatched.",
        date: "2026-06-01",
      },
      {
        userId: "user-006",
        userName: "James Patel",
        rating: 4,
        comment:
          "Beautiful property. The yoga pavilion at sunrise was magical.",
        date: "2026-05-10",
      },
    ],
  },
  {
    id: "prop-003",
    name: " Caldera Cliffside Suite",
    description:
      "Perched on the volcanic cliffs of Santorini, this whitewashed suite offers sweeping views of the caldera and legendary Aegean sunsets. Features a private hot tub, wine cellar access, and traditional Cycladic architecture.",
    location: "Santorini",
    pricePerNight: 1100,
    rating: 4.7,
    images: [
      "/images/properties/prop3-1.jpg",
      "/images/properties/prop3-2.jpg",
    ],
    amenities: [
      "Caldera View",
      "Private Hot Tub",
      "Wine Cellar",
      "Free Wi-Fi",
      "Concierge",
      "Rooftop Terrace",
    ],
    category: "Hotel",
    categories: ["City", "Resort"],
    available: true,
    maxGuests: 2,
    bedrooms: 1,
    bathrooms: 1,
    reviews: [
      {
        userId: "user-001",
        userName: "Aisha Rahman",
        rating: 5,
        comment:
          "The sunset view from the hot tub was the highlight of our honeymoon.",
        date: "2026-06-20",
      },
      {
        userId: "user-005",
        userName: "Emma Wilson",
        rating: 4,
        comment: "Gorgeous suite. The wine cellar tasting was a lovely touch.",
        date: "2026-04-25",
      },
    ],
  },
  {
    id: "prop-004",
    name: "Palm Jumeirah Penthouse",
    description:
      "Command the skyline from this ultra-modern penthouse on the iconic Palm Jumeirah. Floor-to-ceiling windows frame panoramic views of the Arabian Gulf, while the rooftop infinity pool and private chef service elevate every moment.",
    location: "Dubai",
    pricePerNight: 2200,
    rating: 4.9,
    images: [
      "/images/properties/prop4-1.jpg",
      "/images/properties/prop4-2.jpg",
    ],
    amenities: [
      "Rooftop Pool",
      "Private Chef",
      "City View",
      "Gym",
      "Free Wi-Fi",
      "Valet Parking",
    ],
    category: "Penthouse",
    categories: ["City"],
    available: true,
    maxGuests: 8,
    bedrooms: 4,
    bathrooms: 4,
    reviews: [
      {
        userId: "user-002",
        userName: "David Okonkwo",
        rating: 5,
        comment:
          "Unparalleled luxury. The private chef prepared the best meal of our lives.",
        date: "2026-07-01",
      },
      {
        userId: "user-004",
        userName: "Sophia Laurent",
        rating: 5,
        comment:
          "Dubai from above is something everyone should experience. Stunning property.",
        date: "2026-06-10",
      },
    ],
  },
  {
    id: "prop-005",
    name: "Alpine Chalet Edelweiss",
    description:
      "A timber-framed masterpiece nestled in the Swiss Alps, offering ski-in/ski-out access, a private sauna, and a roaring stone fireplace. Summer brings hiking trails and wildflower meadows right to your doorstep.",
    location: "Swiss Alps",
    pricePerNight: 950,
    rating: 4.8,
    images: [
      "/images/properties/prop5-1.jpg",
      "/images/properties/prop5-2.jpg",
    ],
    amenities: [
      "Ski-in/Ski-out",
      "Private Sauna",
      "Fireplace",
      "Mountain View",
      "Free Wi-Fi",
      "Wine Bar",
    ],
    category: "Chalet",
    categories: ["Mountain"],
    available: false,
    maxGuests: 10,
    bedrooms: 5,
    bathrooms: 4,
    reviews: [
      {
        userId: "user-006",
        userName: "James Patel",
        rating: 5,
        comment:
          "Waking up to snow-capped peaks while sipping espresso by the fire. Perfection.",
        date: "2026-03-15",
      },
      {
        userId: "user-001",
        userName: "Aisha Rahman",
        rating: 5,
        comment:
          "The best ski chalet we have ever stayed in. The sauna after a long day on the slopes was heaven.",
        date: "2026-02-28",
      },
    ],
  },
  {
    id: "prop-006",
    name: "Tuscan Villa Cipressi",
    description:
      "Surrounded by rolling vineyards and cypress-lined drives, this 16th-century Tuscan villa has been lovingly restored with contemporary comforts. Includes a private vineyard tour, cooking classes, and an infinity pool overlooking the valley.",
    location: "Tuscany",
    pricePerNight: 780,
    rating: 4.6,
    images: [
      "/images/properties/prop6-1.jpg",
      "/images/properties/prop6-2.jpg",
    ],
    amenities: [
      "Vineyard",
      "Infinity Pool",
      "Cooking Classes",
      "Free Wi-Fi",
      "Garden",
      "Library",
    ],
    category: "Villa",
    categories: ["Villa"],
    available: true,
    maxGuests: 8,
    bedrooms: 4,
    bathrooms: 3,
    reviews: [
      {
        userId: "user-003",
        userName: "Michael Chen",
        rating: 5,
        comment:
          "The cooking class with the local chef was the highlight. Truly authentic Italian experience.",
        date: "2026-06-05",
      },
      {
        userId: "user-002",
        userName: "David Okonkwo",
        rating: 4,
        comment:
          "Beautiful restoration. The infinity pool view over the valley is stunning.",
        date: "2026-05-22",
      },
    ],
  },
  {
    id: "prop-007",
    name: "Pacific Coast Beach House",
    description:
      "Wake to the sound of waves in this modern beachfront property on the Malibu coast. Floor-to-ceiling glass walls open onto a private stretch of sandy beach, complemented by an outdoor shower, fire pit, and direct surf access.",
    location: "Malibu",
    pricePerNight: 1500,
    rating: 4.7,
    images: [
      "/images/properties/prop7-1.jpg",
      "/images/properties/prop7-2.jpg",
    ],
    amenities: [
      "Beachfront",
      "Fire Pit",
      "Outdoor Shower",
      "Surf Boards",
      "Free Wi-Fi",
      "BBQ Grill",
    ],
    category: "House",
    categories: ["Beach"],
    available: true,
    maxGuests: 6,
    bedrooms: 3,
    bathrooms: 2,
    reviews: [
      {
        userId: "user-005",
        userName: "Emma Wilson",
        rating: 4,
        comment:
          "The fire pit at night with the sound of waves was absolutely magical.",
        date: "2026-06-28",
      },
      {
        userId: "user-003",
        userName: "Michael Chen",
        rating: 5,
        comment:
          "Malibu luxury at its finest. The surf boards were a great bonus.",
        date: "2026-05-15",
      },
    ],
  },
  {
    id: "prop-008",
    name: "Silverpine Mountain Lodge",
    description:
      "A contemporary mountain lodge in the heart of Aspen with floor-to-ceiling windows framing the Elk Mountains. Features a heated outdoor pool, ski storage, a game room, and a private shuttle to Aspen Mountain.",
    location: "Aspen",
    pricePerNight: 1350,
    rating: 4.8,
    images: [
      "/images/properties/prop8-1.jpg",
      "/images/properties/prop8-2.jpg",
    ],
    amenities: [
      "Heated Pool",
      "Ski Storage",
      "Game Room",
      "Mountain Shuttle",
      "Free Wi-Fi",
      "Hot Tub",
    ],
    category: "Lodge",
    categories: ["Mountain"],
    available: true,
    maxGuests: 8,
    bedrooms: 4,
    bathrooms: 3,
    reviews: [
      {
        userId: "user-006",
        userName: "James Patel",
        rating: 5,
        comment:
          "The heated outdoor pool with mountain views in winter was surreal.",
        date: "2026-01-20",
      },
      {
        userId: "user-001",
        userName: "Aisha Rahman",
        rating: 4,
        comment:
          "Great lodge. The ski shuttle made getting to the slopes effortless.",
        date: "2026-02-10",
      },
    ],
  },
];
