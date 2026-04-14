import { Property } from '../types';

export const properties: Property[] = [
  {
    id: '9',
    title: 'Bebek Waterfront Palace',
    location: 'Bebek Coast, Istanbul',
    price: 15000000,
    beds: 6,
    baths: 6,
    sqm: 750,
    type: 'Villa',
    city: 'Istanbul',
    images: [
      'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=1200&q=80'
    ],
    description: 'The pinnacle of Bosphorus living. This waterfront Yalı (mansion) on the Bebek coast features a private pier, expansive gardens, and unparalleled luxury.',
    features: ['Waterfront', 'Private Pier', 'Bosphorus View', 'Large Garden', 'Staff Quarters'],
    coordinates: { lat: 41.0785, lng: 29.0455 }
  },
  {
    id: '7',
    title: 'The Maiden\'s View Residence',
    location: 'Salacak, Istanbul',
    price: 1850000,
    beds: 3,
    baths: 2,
    sqm: 165,
    type: 'Apartment',
    city: 'Istanbul',
    images: [
      'https://images.unsplash.com/photo-1512918728675-ed5a9ecdebfd?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1600047509807-ba8f99d2cdde?auto=format&fit=crop&w=1200&q=80'
    ],
    description: 'Wake up to the most iconic view in Istanbul. This modern residence offers an unobstructed, front-row seat to the Maiden\'s Tower and the historic peninsula.',
    features: ['Maiden\'s Tower View', 'Historic Peninsula View', 'Smart Home', 'Balcony', 'Modern Design'],
    coordinates: { lat: 41.0122, lng: 29.0061 }
  },
  {
    id: '8',
    title: 'Galata Heritage Mansion',
    location: 'Galata, Istanbul',
    price: 2400000,
    beds: 4,
    baths: 3,
    sqm: 280,
    type: 'Mansion',
    city: 'Istanbul',
    images: [
      'https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1200&q=80'
    ],
    description: 'A meticulously restored 19th-century mansion just steps away from the Galata Tower. Experience the bohemian luxury of Beyoğlu with original frescoes and high ceilings.',
    features: ['Near Galata Tower', 'Historic Restoration', 'High Ceilings', 'Roof Terrace', 'Original Features'],
    coordinates: { lat: 41.0256, lng: 28.9741 }
  },
  {
    id: '1',
    title: 'The Azure Penthouse',
    location: 'Dubai Marina, Dubai',
    price: 4500000,
    beds: 4,
    baths: 5,
    sqm: 450,
    type: 'Penthouse',
    city: 'Dubai',
    images: [
      'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1600607687940-467f5b637a53?auto=format&fit=crop&w=1200&q=80'
    ],
    description: 'A masterpiece of modern architecture, The Azure Penthouse offers panoramic views of the Dubai Marina. Featuring floor-to-ceiling windows, a private infinity pool, and bespoke Italian interiors.',
    features: ['Private Pool', 'Smart Home System', 'Concierge Service', 'Wine Cellar', 'Private Elevator'],
    coordinates: { lat: 25.0805, lng: 55.1403 }
  },
  {
    id: '2',
    title: 'Villa Serenity',
    location: 'Bodrum, Turkey',
    price: 2800000,
    beds: 5,
    baths: 4,
    sqm: 600,
    type: 'Villa',
    city: 'Bodrum',
    images: [
      'https://images.unsplash.com/photo-1613490493576-7fde63acd811?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1613977257363-707ba9348227?auto=format&fit=crop&w=1200&q=80'
    ],
    description: 'Nestled on the hills of Bodrum, Villa Serenity combines traditional Aegean charm with contemporary luxury. The expansive terrace overlooks the turquoise waters of the Mediterranean.',
    features: ['Sea View', 'Guest House', 'Olive Grove', 'Outdoor Kitchen', 'Infinity Pool'],
    coordinates: { lat: 37.0344, lng: 27.4305 }
  },
  {
    id: '10',
    title: 'The Bosphorus Pearl',
    location: 'Yeniköy, Istanbul',
    price: 7200000,
    beds: 5,
    baths: 4,
    sqm: 420,
    type: 'Villa',
    city: 'Istanbul',
    images: [
      'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1200&q=80'
    ],
    description: 'A contemporary masterpiece in the prestigious Yeniköy district. This villa offers a serene escape with panoramic Bosphorus views and ultra-modern amenities.',
    features: ['Panoramic Views', 'Infinity Pool', 'Elevator', 'Cinema Room', 'Wine Cellar'],
    coordinates: { lat: 41.1214, lng: 29.0708 }
  },
  {
    id: '3',
    title: 'The Onyx Mansion',
    location: 'Emirates Hills, Dubai',
    price: 12500000,
    beds: 7,
    baths: 9,
    sqm: 1200,
    type: 'Mansion',
    city: 'Dubai',
    images: [
      'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=1200&q=80'
    ],
    description: 'An architectural marvel in the heart of Emirates Hills. The Onyx Mansion features a private cinema, a wellness spa, and a 12-car underground gallery.',
    features: ['Private Cinema', 'Wellness Spa', 'Underground Parking', 'Smart Security', 'Staff Quarters'],
    coordinates: { lat: 25.0657, lng: 55.1713 }
  },
  {
    id: '4',
    title: 'Skyline Apartment',
    location: 'Levent, Istanbul',
    price: 1200000,
    beds: 3,
    baths: 2,
    sqm: 180,
    type: 'Apartment',
    city: 'Istanbul',
    images: [
      'https://images.unsplash.com/photo-1567496898669-ee935f5f647a?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?auto=format&fit=crop&w=1200&q=80'
    ],
    description: 'Experience the pulse of Istanbul from this high-floor luxury apartment. Modern design meets urban convenience in the city\'s premier business district.',
    features: ['City View', 'Gym Access', '24/7 Security', 'Balcony', 'High-speed Internet'],
    coordinates: { lat: 41.0782, lng: 29.0117 }
  },
  {
    id: '5',
    title: 'The Golden Sands Villa',
    location: 'Palm Jumeirah, Dubai',
    price: 8900000,
    beds: 6,
    baths: 7,
    sqm: 850,
    type: 'Villa',
    city: 'Dubai',
    images: [
      'https://images.unsplash.com/photo-1512918728675-ed5a9ecdebfd?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1600047509807-ba8f99d2cdde?auto=format&fit=crop&w=1200&q=80'
    ],
    description: 'Beachfront living at its finest on the iconic Palm Jumeirah. This villa offers direct beach access and sunset views that will take your breath away.',
    features: ['Beachfront', 'Private Garden', 'Maid\'s Room', 'Roof Terrace', 'Jacuzzi'],
    coordinates: { lat: 25.1124, lng: 55.1390 }
  },
  {
    id: '6',
    title: 'Bosphorus Heritage Loft',
    location: 'Bebek, Istanbul',
    price: 3200000,
    beds: 3,
    baths: 3,
    sqm: 220,
    type: 'Apartment',
    city: 'Istanbul',
    images: [
      'https://images.unsplash.com/photo-1493809842364-78817add7ffb?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?auto=format&fit=crop&w=1200&q=80'
    ],
    description: 'A rare heritage loft in the historic Bebek neighborhood. High ceilings, original brickwork, and stunning views of the Bosphorus Bridge.',
    features: ['Heritage Building', 'Bosphorus View', 'High Ceilings', 'Fireplace', 'Walking Distance to Bebek'],
    coordinates: { lat: 41.0761, lng: 29.0434 }
  }
];
