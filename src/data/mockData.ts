import { Listing, Booking, Provider, User, Review, CommissionConfig, DemoAccount } from '@/types';

export const DEMO_ACCOUNTS: DemoAccount[] = [
  {
    roleName: 'Customer',
    role: 'CUSTOMER',
    email: 'customer@allinone.demo',
    password: 'demo123',
    name: 'Aamir Rashdi',
    avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=200',
    description: 'Explore, search, filter, reserve Kashmir stays, cabs, gondola tickets & food.'
  },
  {
    roleName: 'Hotel Manager',
    role: 'HOTEL_MANAGER',
    email: 'hotel@allinone.demo',
    password: 'demo123',
    name: 'Tariq Ahmad (Houseboat Owner)',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=200',
    description: 'Manage Dal Lake Houseboats & Gulmarg Luxury Stays, view bookings & payouts.'
  },
  {
    roleName: 'Cab Manager',
    role: 'CAB_MANAGER',
    email: 'cab@allinone.demo',
    password: 'demo123',
    name: 'Bilal Chinar Fleet',
    avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=80&w=200',
    description: 'Manage 4x4 snow cabs, airport transfers, driver assignments & rides.'
  },
  {
    roleName: 'Activity Manager',
    role: 'ACTIVITY_MANAGER',
    email: 'activity@allinone.demo',
    password: 'demo123',
    name: 'Zubair Alpine Adventures',
    avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&q=80&w=200',
    description: 'Manage Skiing, Paintball in Gulmarg, ATV & Shikara rides.'
  },
  {
    roleName: 'Ticket Manager',
    role: 'TICKET_MANAGER',
    email: 'tickets@allinone.demo',
    password: 'demo123',
    name: 'Farooq Ticket Desk',
    avatar: 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&q=80&w=200',
    description: 'Manage Gulmarg Gondola Phase 1 & 2 tickets, time slot quotas & validation.'
  },
  {
    roleName: 'Restaurant Manager',
    role: 'RESTAURANT_MANAGER',
    email: 'restaurant@allinone.demo',
    password: 'demo123',
    name: 'Chef Ghulam Wazwan',
    avatar: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&q=80&w=200',
    description: 'Manage Kashmiri Wazwan dining, Dal Lake floating café tables & reservations.'
  },
  {
    roleName: 'Platform Admin',
    role: 'PLATFORM_ADMIN',
    email: 'admin@allinone.demo',
    password: 'demo123',
    name: 'AllinOne Admin Team',
    avatar: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80&w=200',
    description: 'Approve providers, set commissions, track marketplace GMV & platform earnings.'
  }
];

export const INITIAL_COMMISSIONS: CommissionConfig[] = [
  { category: 'Stays', rate: 0.08 },
  { category: 'Cabs', rate: 0.10 },
  { category: 'Activities', rate: 0.12 },
  { category: 'Tickets', rate: 0.05 },
  { category: 'Food', rate: 0.05 },
  { category: 'Packages', rate: 0.10 }
];

export const INITIAL_PROVIDERS: Provider[] = [
  {
    id: 'prov-1',
    businessName: 'Royal Dal Heritage Houseboats',
    category: 'Stays',
    ownerId: 'u-hotel',
    managerId: 'u-hotel',
    phone: '+91 94190 12345',
    email: 'hotel@allinone.demo',
    address: 'Boulevard Road, Gate 9, Dal Lake, Srinagar',
    destination: 'Srinagar',
    verificationStatus: 'APPROVED',
    commissionRate: 0.08,
    payoutDetails: 'J&K Bank - Account ending 4892 (IFSC: JAKA0BOULEVARD)',
    createdAt: '2026-01-10'
  },
  {
    id: 'prov-2',
    businessName: 'Gulmarg Heights Ski Resort & Hotel',
    category: 'Stays',
    ownerId: 'u-hotel',
    managerId: 'u-hotel',
    phone: '+91 94190 54321',
    email: 'hotel@allinone.demo',
    address: 'Outer Circular Road, Near Gondola, Gulmarg',
    destination: 'Gulmarg',
    verificationStatus: 'APPROVED',
    commissionRate: 0.08,
    payoutDetails: 'HDFC Bank - Account ending 9102',
    createdAt: '2026-01-12'
  },
  {
    id: 'prov-3',
    businessName: 'Chinar Kashmir Cabs & 4x4 Fleet',
    category: 'Cabs',
    ownerId: 'u-cab',
    managerId: 'u-cab',
    phone: '+91 99060 98765',
    email: 'cab@allinone.demo',
    address: 'TRC Complex, Residency Road, Srinagar',
    destination: 'Srinagar',
    verificationStatus: 'APPROVED',
    commissionRate: 0.10,
    payoutDetails: 'J&K Bank - Account ending 7731',
    createdAt: '2026-01-15'
  },
  {
    id: 'prov-4',
    businessName: 'Gulmarg Gondola Board & Tourism Counter',
    category: 'Tickets',
    ownerId: 'u-ticket',
    managerId: 'u-ticket',
    phone: '+91 1951 254222',
    email: 'tickets@allinone.demo',
    address: 'Kongdoori Station Desk, Gulmarg',
    destination: 'Gulmarg',
    verificationStatus: 'APPROVED',
    commissionRate: 0.05,
    payoutDetails: 'Treasury J&K - Govt Account 0012',
    createdAt: '2026-01-01'
  },
  {
    id: 'prov-5',
    businessName: 'Kashmir Alpine & Paintball Adventures',
    category: 'Activities',
    ownerId: 'u-activity',
    managerId: 'u-activity',
    phone: '+91 97970 11223',
    email: 'activity@allinone.demo',
    address: 'Tangmarg Pine Meadows, Enroute Gulmarg',
    destination: 'Gulmarg',
    verificationStatus: 'APPROVED',
    commissionRate: 0.12,
    payoutDetails: 'ICICI Bank - Account ending 3341',
    createdAt: '2026-02-01'
  },
  {
    id: 'prov-6',
    businessName: 'Ahdoos Royal Kashmiri Wazwan & Café',
    category: 'Food',
    ownerId: 'u-restaurant',
    managerId: 'u-restaurant',
    phone: '+91 194 2472593',
    email: 'restaurant@allinone.demo',
    address: 'Residency Road, Regal Chowk, Srinagar',
    destination: 'Srinagar',
    verificationStatus: 'APPROVED',
    commissionRate: 0.05,
    payoutDetails: 'J&K Bank - Account ending 1192',
    createdAt: '2026-01-20'
  }
];

export const INITIAL_LISTINGS: Listing[] = [
  {
    id: 'list-1',
    providerId: 'prov-1',
    providerName: 'Royal Dal Heritage Houseboats',
    category: 'Stays',
    subCategory: 'Luxury Houseboat',
    title: 'Demo Dal Lake Cedar Heritage Houseboat',
    description: 'Experience authentic Kashmiri hospitality crafted in hand-carved cedar wood floating on peaceful Dal Lake waters with snow-peaked Pir Panjal mountain views.',
    destination: 'Srinagar',
    address: 'Gate No. 9 Boulevard Road, Dal Lake, Srinagar',
    priceFrom: 6500,
    priceUnit: 'per night',
    currency: 'INR',
    rating: 4.9,
    reviewCount: 48,
    images: [
      'https://images.unsplash.com/photo-1596178065887-1198b6148b2b?auto=format&fit=crop&q=80&w=1200',
      'https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&q=80&w=1200'
    ],
    status: 'ACTIVE',
    featured: true,
    isVerified: true,
    inclusions: [
      'Traditional Kashmiri Kahwa on arrival',
      'Shikara pick-up & drop from Ghat 9',
      'Full Wazwan or Continental Breakfast',
      'Heated rooms with electric blankets',
      'Free High-Speed Wi-Fi'
    ],
    importantInfo: [
      'Check-in: 12:00 PM | Check-out: 11:00 AM',
      'Shikara shuttle operates 24/7 on call',
      'Demo listing: Instant confirmation enabled'
    ],
    cancellationPolicy: 'Free cancellation up to 48 hours before check-in date.',
    inventory: [
      { id: 'inv-1', listingId: 'list-1', title: 'Royal Heritage Suite', type: 'Suite', capacity: 2, availableQuantity: 3, price: 6500, currency: 'INR' },
      { id: 'inv-2', listingId: 'list-1', title: 'Family Cedar Bedroom', type: 'Family Room', capacity: 4, availableQuantity: 2, price: 9800, currency: 'INR' }
    ],
    createdAt: '2026-02-10'
  },
  {
    id: 'list-2',
    providerId: 'prov-2',
    providerName: 'Gulmarg Heights Ski Resort & Hotel',
    category: 'Stays',
    subCategory: 'Ski Resort Hotel',
    title: 'Demo Gulmarg Alpine View Snow Lodge',
    description: 'Ski-in/ski-out lodge nestled near the Gulmarg Gondola Phase 1 base station. Panoramic views of Apharwat peak, heated wooden suites, and indoor fireplace lounge.',
    destination: 'Gulmarg',
    address: 'Gondola Station Road, Gulmarg Valley',
    priceFrom: 12500,
    priceUnit: 'per night',
    currency: 'INR',
    rating: 4.8,
    reviewCount: 62,
    images: [
      'https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?auto=format&fit=crop&q=80&w=1200',
      'https://images.unsplash.com/photo-1518732714860-b62714ce0c59?auto=format&fit=crop&q=80&w=1200'
    ],
    status: 'ACTIVE',
    featured: true,
    isVerified: true,
    inclusions: [
      'Buffet breakfast & dinner included',
      'Ski storage room & equipment rental desk',
      'Central heating & hot water supply',
      'Walking distance to Gondola tickets counter'
    ],
    importantInfo: [
      '4x4 Snow chains taxi required for Tangmarg-Gulmarg drive in winter',
      'Check-in 2:00 PM'
    ],
    cancellationPolicy: 'Cancel up to 7 days prior for 100% refund.',
    inventory: [
      { id: 'inv-3', listingId: 'list-2', title: 'Mountain View Deluxe Room', type: 'Deluxe', capacity: 2, availableQuantity: 5, price: 12500, currency: 'INR' },
      { id: 'inv-4', listingId: 'list-2', title: 'Apharwat Ski Chalet Suite', type: 'Chalet', capacity: 4, availableQuantity: 1, price: 21000, currency: 'INR' }
    ],
    createdAt: '2026-02-12'
  },
  {
    id: 'list-3',
    providerId: 'prov-3',
    providerName: 'Chinar Kashmir Cabs & 4x4 Fleet',
    category: 'Cabs',
    subCategory: 'Airport Transfer & Sightseeing',
    title: 'Demo Srinagar Airport to Gulmarg / Pahalgam 4x4 SUV Transfer',
    description: 'Reliable, courteous local Kashmiri drivers with climate-controlled Innova Crysta / 4x4 Scorpio snow vehicles for safe mountain mountain highway transfers.',
    destination: 'Gulmarg',
    address: 'Srinagar Airport Pickup Gate',
    priceFrom: 3200,
    priceUnit: 'per trip',
    currency: 'INR',
    rating: 4.9,
    reviewCount: 114,
    images: [
      'https://images.unsplash.com/photo-1549399542-7e3f8b79c341?auto=format&fit=crop&q=80&w=1200',
      'https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&q=80&w=1200'
    ],
    status: 'ACTIVE',
    featured: true,
    isVerified: true,
    inclusions: [
      'Fuel, Tolls, Driver Allowance & Parking included',
      'Flight tracking for automatic flight delay updates',
      'Luggage carrier & winter heating pre-activated',
      'Complimentary bottled water & local trip assistance'
    ],
    importantInfo: [
      'Driver contact details dispatched 2 hours before pickup time',
      'Clean sanitized vehicle ensured'
    ],
    cancellationPolicy: 'Free cancellation up to 6 hours before departure time.',
    inventory: [
      { id: 'inv-5', listingId: 'list-3', title: 'Innova Crysta (6 Seater)', type: 'SUV', capacity: 6, availableQuantity: 8, price: 3200, currency: 'INR' },
      { id: 'inv-6', listingId: 'list-3', title: 'Scorpio 4x4 Snow Special', type: '4x4 SUV', capacity: 5, availableQuantity: 4, price: 3800, currency: 'INR' }
    ],
    createdAt: '2026-02-05'
  },
  {
    id: 'list-4',
    providerId: 'prov-4',
    providerName: 'Gulmarg Gondola Board & Tourism Counter',
    category: 'Tickets',
    subCategory: 'Cable Car & Tourism Pass',
    title: 'Demo Gulmarg Gondola Cable Car Pass (Phase 1 Gulmarg to Kongdoori)',
    description: 'Official ticket reservation for Asia\'s highest cable car. Phase 1 lifts you from Gulmarg meadow (8,530 ft) to Kongdoori station (10,050 ft) over breathtaking pine forests.',
    destination: 'Gulmarg',
    address: 'Gondola Station Ticket Counter, Gulmarg',
    priceFrom: 740,
    priceUnit: 'per ticket',
    currency: 'INR',
    rating: 5.0,
    reviewCount: 340,
    images: [
      'https://images.unsplash.com/photo-1517048676732-d65bc937f952?auto=format&fit=crop&q=80&w=1200',
      'https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&q=80&w=1200'
    ],
    status: 'ACTIVE',
    featured: true,
    isVerified: true,
    inclusions: [
      'Confirmed Phase 1 round-trip ride ticket',
      'Express priority digital QR gate entry scan',
      'Validity for selected date slot'
    ],
    importantInfo: [
      'Government ID mandatory at boarding gate',
      'Weather-dependent operation; full auto-refund if gondola closed by winds'
    ],
    cancellationPolicy: 'Non-refundable unless cancelled by Gondola operations desk.',
    inventory: [
      { id: 'inv-7', listingId: 'list-4', title: 'Phase 1 Ticket (Morning Slot 09:00 - 12:00)', type: 'Pass', capacity: 100, availableQuantity: 34, price: 740, currency: 'INR', timeSlots: ['09:00 AM', '10:30 AM', '11:30 AM'] },
      { id: 'inv-8', listingId: 'list-4', title: 'Phase 1 Ticket (Afternoon Slot 12:30 - 04:00)', type: 'Pass', capacity: 100, availableQuantity: 52, price: 740, currency: 'INR', timeSlots: ['01:00 PM', '02:30 PM'] }
    ],
    createdAt: '2026-01-15'
  },
  {
    id: 'list-5',
    providerId: 'prov-5',
    providerName: 'Kashmir Alpine & Paintball Adventures',
    category: 'Activities',
    subCategory: 'Adventure Sports',
    title: 'Demo Tactical Paintball Battle & Snow ATV Quad Biking in Tangmarg Meadows',
    description: 'Gear up in full protective camouflage armor for high-adrenaline tactical paintball games in pine woods, paired with guided 4x4 ATV rides through snowy forest trails.',
    destination: 'Gulmarg',
    address: 'Pine Park Adventure Zone, Tangmarg-Gulmarg Road',
    priceFrom: 1200,
    priceUnit: 'per person',
    currency: 'INR',
    rating: 4.7,
    reviewCount: 39,
    images: [
      'https://images.unsplash.com/photo-1511882150382-421056c89033?auto=format&fit=crop&q=80&w=1200',
      'https://images.unsplash.com/photo-1544197150-b99a580bb7a8?auto=format&fit=crop&q=80&w=1200'
    ],
    status: 'ACTIVE',
    featured: true,
    isVerified: true,
    inclusions: [
      '50 Paintball rounds + semi-automatic marker gun',
      'Full protective suit, chest guard, thermal gloves & helmet',
      'Certified instructor safety briefing',
      'Hot Kashmiri Kahwa tea post-game'
    ],
    importantInfo: [
      'Minimum age 12 years',
      'Comfortable outdoor shoes recommended'
    ],
    cancellationPolicy: 'Cancel up to 24 hours prior for full refund.',
    inventory: [
      { id: 'inv-9', listingId: 'list-5', title: 'Paintball Standard Pass (50 Paintballs)', type: 'Ticket', capacity: 20, availableQuantity: 15, price: 1200, currency: 'INR' },
      { id: 'inv-10', listingId: 'list-5', title: 'Combo: Paintball (100 balls) + 5km ATV Ride', type: 'Combo Package', capacity: 10, availableQuantity: 6, price: 2800, currency: 'INR' }
    ],
    createdAt: '2026-02-01'
  },
  {
    id: 'list-6',
    providerId: 'prov-6',
    providerName: 'Ahdoos Royal Kashmiri Wazwan & Café',
    category: 'Food',
    subCategory: 'Heritage Restaurant',
    title: 'Demo Authentic 7-Course Kashmiri Wazwan Dining Experience',
    description: 'Savor traditional Kashmiri Wazwan served on copper Trammi plates prepared by legendary Master Vasta Wazas. Includes Rista, Rogan Josh, Tabakh Maaz, and Gustaba.',
    destination: 'Srinagar',
    address: 'Residency Road, Near J&K Bank HQ, Srinagar',
    priceFrom: 1450,
    priceUnit: 'per person',
    currency: 'INR',
    rating: 4.9,
    reviewCount: 210,
    images: [
      'https://images.unsplash.com/photo-1555396273-367ea4eb4db5?auto=format&fit=crop&q=80&w=1200',
      'https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&q=80&w=1200'
    ],
    status: 'ACTIVE',
    featured: true,
    isVerified: true,
    inclusions: [
      'Reserved Table in Heritage Dining Hall',
      'Authentic 7-Course Wazwan menu',
      'Freshly brewed Kahwa with almonds and saffron',
      'Traditional hand-washing ceremony with Tash-t-nari'
    ],
    importantInfo: [
      'Vegetarian Kashmiri Wazwan options available on request',
      'Table held for 20 minutes past reservation time'
    ],
    cancellationPolicy: 'Free cancellation up to 4 hours in advance.',
    inventory: [
      { id: 'inv-11', listingId: 'list-6', title: 'Standard Wazwan Trammi (Serves 2-4)', type: 'Table Slot', capacity: 4, availableQuantity: 6, price: 1450, currency: 'INR', timeSlots: ['01:00 PM', '02:30 PM', '07:30 PM', '09:00 PM'] }
    ],
    createdAt: '2026-01-28'
  },
  {
    id: 'list-7',
    providerId: 'prov-1',
    providerName: 'Royal Dal Heritage Houseboats',
    category: 'Activities',
    subCategory: 'Cultural Boating',
    title: 'Demo Sunrise Dal Lake Floating Market & Shikara Photography Ride',
    description: 'Glide quietly through misty lily pads at 6:00 AM in a cushioned wooden Shikara to witness Srinagar\'s 150-year-old floating vegetable market and kingfisher birds.',
    destination: 'Srinagar',
    address: 'Ghat 9, Dal Lake, Srinagar',
    priceFrom: 900,
    priceUnit: 'per hour',
    currency: 'INR',
    rating: 4.9,
    reviewCount: 88,
    images: [
      'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&q=80&w=1200',
      'https://images.unsplash.com/photo-1544735716-392fe2489ffa?auto=format&fit=crop&q=80&w=1200'
    ],
    status: 'ACTIVE',
    featured: false,
    isVerified: true,
    inclusions: [
      'Private Shikara with experienced local boatman',
      'Warm blankets and charcoal Kangri under rugs',
      'Floating tea shop hot cup of Kahwa included'
    ],
    importantInfo: ['Departs daily at 05:45 AM from Ghat 9'],
    cancellationPolicy: 'Free cancellation 12 hours before ride.',
    inventory: [
      { id: 'inv-12', listingId: 'list-7', title: 'Private 2-Hour Shikara Tour', type: 'Ride', capacity: 4, availableQuantity: 5, price: 900, currency: 'INR' }
    ],
    createdAt: '2026-02-14'
  },
  {
    id: 'list-8',
    providerId: 'prov-3',
    providerName: 'Chinar Kashmir Cabs & 4x4 Fleet',
    category: 'Packages',
    subCategory: 'Full Kashmir Holiday',
    title: 'Demo 5D/4N Kashmir Paradise Tour (Luxury Stay + 4x4 Cab + Gondola)',
    description: 'All-inclusive curated trip covering Srinagar Houseboat stay, Pahalgam Betaab Valley drive, and Gulmarg Gondola Phase 1 snow excursion with dedicated private cab.',
    destination: 'Pahalgam',
    address: 'Pickup anywhere in Srinagar',
    priceFrom: 24500,
    priceUnit: 'per person',
    currency: 'INR',
    rating: 5.0,
    reviewCount: 41,
    images: [
      'https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&q=80&w=1200',
      'https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?auto=format&fit=crop&q=80&w=1200'
    ],
    status: 'ACTIVE',
    featured: true,
    isVerified: true,
    inclusions: [
      '2 Nights Dal Lake Houseboat + 2 Nights Gulmarg Resort',
      'Private 5-day Innova Crysta / Scorpio cab with fuel',
      'Gulmarg Gondola Phase 1 Tickets pre-booked',
      'Daily breakfast & dinner',
      'Shikara ride on Dal Lake'
    ],
    importantInfo: ['Minimum booking 2 persons'],
    cancellationPolicy: 'Cancel up to 14 days before trip start for 90% refund.',
    inventory: [
      { id: 'inv-13', listingId: 'list-8', title: 'Couple Paradise Package', type: 'Package', capacity: 2, availableQuantity: 4, price: 24500, currency: 'INR' }
    ],
    createdAt: '2026-01-20'
  }
];

export const INITIAL_BOOKINGS: Booking[] = [
  {
    id: 'BK-KASH-8910',
    customerId: 'u-customer',
    customerName: 'Aamir Rashdi',
    customerEmail: 'customer@allinone.demo',
    customerPhone: '+91 98765 43210',
    providerId: 'prov-1',
    providerName: 'Royal Dal Heritage Houseboats',
    managerId: 'u-hotel',
    listingId: 'list-1',
    listingTitle: 'Demo Dal Lake Cedar Heritage Houseboat',
    listingImage: 'https://images.unsplash.com/photo-1596178065887-1198b6148b2b?auto=format&fit=crop&q=80&w=600',
    category: 'Stays',
    startDate: '2026-09-10',
    endDate: '2026-09-12',
    quantity: 1,
    guestCount: 2,
    basePrice: 13000,
    taxes: 0,
    customerTotal: 13000,
    commissionRate: 0.08,
    commissionAmount: 1040,
    providerPayout: 11960,
    bookingStatus: 'pending',
    paymentStatus: 'pay_at_provider',
    notes: 'Please arrange Shikara pickup at Ghat 9 around 1:30 PM.',
    createdAt: '2026-08-22 14:30'
  },
  {
    id: 'BK-KASH-8911',
    customerId: 'u-customer',
    customerName: 'Aamir Rashdi',
    customerEmail: 'customer@allinone.demo',
    customerPhone: '+91 98765 43210',
    providerId: 'prov-4',
    providerName: 'Gulmarg Gondola Board & Tourism Counter',
    managerId: 'u-ticket',
    listingId: 'list-4',
    listingTitle: 'Demo Gulmarg Gondola Cable Car Pass (Phase 1)',
    listingImage: 'https://images.unsplash.com/photo-1517048676732-d65bc937f952?auto=format&fit=crop&q=80&w=600',
    category: 'Tickets',
    startDate: '2026-09-11',
    timeSlot: '10:30 AM',
    quantity: 2,
    guestCount: 2,
    basePrice: 1480,
    taxes: 0,
    customerTotal: 1480,
    commissionRate: 0.05,
    commissionAmount: 74,
    providerPayout: 1406,
    bookingStatus: 'accepted',
    paymentStatus: 'paid',
    notes: 'Confirmed digital tickets QR issued.',
    createdAt: '2026-08-21 11:15'
  },
  {
    id: 'BK-KASH-8912',
    customerId: 'u-customer',
    customerName: 'Aamir Rashdi',
    customerEmail: 'customer@allinone.demo',
    customerPhone: '+91 98765 43210',
    providerId: 'prov-3',
    providerName: 'Chinar Kashmir Cabs & 4x4 Fleet',
    managerId: 'u-cab',
    listingId: 'list-3',
    listingTitle: 'Demo Srinagar Airport to Gulmarg SUV Transfer',
    listingImage: 'https://images.unsplash.com/photo-1549399542-7e3f8b79c341?auto=format&fit=crop&q=80&w=600',
    category: 'Cabs',
    startDate: '2026-09-10',
    pickupLocation: 'Srinagar Airport (SXR)',
    dropLocation: 'Gulmarg Heights Resort',
    quantity: 1,
    guestCount: 2,
    basePrice: 3200,
    taxes: 0,
    customerTotal: 3200,
    commissionRate: 0.10,
    commissionAmount: 320,
    providerPayout: 2880,
    bookingStatus: 'confirmed',
    paymentStatus: 'paid',
    notes: 'Flight AI-825 arriving at 12:45 PM',
    createdAt: '2026-08-20 09:10'
  }
];

export const INITIAL_REVIEWS: Review[] = [
  {
    id: 'rev-1',
    bookingId: 'BK-KASH-8800',
    customerId: 'u-customer',
    customerName: 'Rohit Sharma',
    listingId: 'list-1',
    listingTitle: 'Demo Dal Lake Cedar Heritage Houseboat',
    rating: 5,
    comment: 'Magic experience staying in the cedar wood house boat. Morning Kahwa on the lake balcony watching the reflection of mountains was unforgettable!',
    status: 'PUBLISHED',
    createdAt: '2026-08-15'
  },
  {
    id: 'rev-2',
    bookingId: 'BK-KASH-8801',
    customerId: 'u-customer-2',
    customerName: 'Priya Verma',
    listingId: 'list-4',
    listingTitle: 'Demo Gulmarg Gondola Cable Car Pass',
    rating: 5,
    comment: 'Super easy QR scan booking on ALLIN ONE. Saved us standing in a 2 hour long ticket queue in cold wind!',
    status: 'PUBLISHED',
    createdAt: '2026-08-18'
  }
];
