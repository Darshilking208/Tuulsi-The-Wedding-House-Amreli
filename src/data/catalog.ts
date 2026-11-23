export type Audience = 'men' | 'kids';

export type OutfitCategory =
  | 'Sherwani'
  | 'Indo-Western'
  | 'Jodhpuri'
  | 'Koti-Kurta'
  | 'Blazer';

export interface Outfit {
  id: string;
  code: string;
  name: string;
  category: OutfitCategory;
  audience: Audience;
  collectionNote: string;
  rentalPrice3Day: number;
  securityDeposit: number;
  accessoryKitPrice: number;
  accessoryKitLabel: string;
  fabric: string;
  colorTone: string;
  occasions: string[];
  sizes: string[];
  description: string;
  image: string;
  imageAlt: string;
  featuredInHero?: boolean;
}

export const STORE_INFO = {
  brandName: 'Tuulsi',
  fullName: 'Tuulsi The Wedding House',
  city: 'Amreli',
  state: 'Gujarat',
  phoneDisplay: '+91 63570 16751',
  phoneRaw: '916357016751',
  instagramHandle: '@tuulsi_the_wedding_house',
  instagramUrl: 'https://www.instagram.com/tuulsi_the_wedding_house/',
  hours: '10:30 AM – 8:30 PM · Open All Days',
  seasonTag: '2026–27 Wedding Season Bookings Open',
} as const;

export const OUTFIT_CATALOG: Outfit[] = [
  {
    id: 'twh-001',
    code: 'TWH-SH-01',
    name: 'Rajwada Champagne Silk Sherwani',
    category: 'Sherwani',
    audience: 'men',
    collectionNote: 'Signature Groom Edition',
    rentalPrice3Day: 4800,
    securityDeposit: 5000,
    accessoryKitPrice: 850,
    accessoryKitLabel: 'Pleated Safa, Feather Kalgi, Pearl Mala & Tissue Stole',
    fabric: 'Hand-embroidered Raw Silk with Antique Resham',
    colorTone: 'Champagne Ivory & Warm Gold',
    occasions: ['Wedding Pheras', 'Varghodo / Baraat'],
    sizes: ['36', '38', '40', '42', '44'],
    description:
      'Regal champagne-ivory sherwani detailed with tone-on-tone heritage motifs across the bodice and cuffs. Tailored for a poised, breathable fit through long Gujarati pheras.',
    image: '/src/assets/images/hero_royal_sherwani_1795418692328.jpg',
    imageAlt:
      'Indian groom in champagne ivory embroidered raw silk sherwani with pleated safa turban and pearl mala',
    featuredInHero: true,
  },
  {
    id: 'twh-002',
    code: 'TWH-SH-02',
    name: 'Gulbahar Ivory Floral Sherwani',
    category: 'Sherwani',
    audience: 'men',
    collectionNote: 'White Outfit Collection',
    rentalPrice3Day: 4200,
    securityDeposit: 4500,
    accessoryKitPrice: 750,
    accessoryKitLabel: 'Ivory Silk Safa, Pearl Kantha & Matching Stole',
    fabric: 'Ivory Raw Silk with Pastel Botanical Threadwork',
    colorTone: 'Alabaster Ivory, Blush Rose & Sage',
    occasions: ['Day Wedding', 'Wedding Pheras', 'Engagement'],
    sizes: ['36', '38', '40', '42', '44'],
    description:
      'From our signature White Outfit Collection: crisp alabaster silk illuminated with delicate rose and sage floral embroidery. Effortless for daytime mandap ceremonies.',
    image: '/src/assets/images/outfit_white_floral_sherwani_1795418691106.jpg',
    imageAlt:
      'Groom wearing off-white ivory sherwani with pastel rose and sage floral embroidery and cream churidar',
  },
  {
    id: 'twh-003',
    code: 'TWH-IW-03',
    name: 'Shabnam Charcoal Paisley Indo-Western',
    category: 'Indo-Western',
    audience: 'men',
    collectionNote: 'New Arrival',
    rentalPrice3Day: 3400,
    securityDeposit: 3500,
    accessoryKitPrice: 500,
    accessoryKitLabel: 'Antique Silver Lapel Brooch & Black Silk Pocket Square',
    fabric: 'Structured Charcoal Suiting with Metallic Paisley Embroidery',
    colorTone: 'Midnight Charcoal & Antique Silver',
    occasions: ['Sangeet', 'Engagement', 'Cocktail'],
    sizes: ['36', '38', '40', '42', '44'],
    description:
      'Architectural asymmetric front-placket Indo-Western jacket layered over a fluid black silk kurta. Intricate silver-grey paisley handwork catches evening stage lighting.',
    image: '/src/assets/images/outfit_charcoal_indowestern_1795418692323.jpg',
    imageAlt:
      'Man in charcoal asymmetric Indo-Western jacket with silver paisley embroidery over black kurta',
  },
  {
    id: 'twh-004',
    code: 'TWH-JD-04',
    name: 'Sindoor Velvet Zardozi Jodhpuri',
    category: 'Jodhpuri',
    audience: 'men',
    collectionNote: 'Heritage Classic',
    rentalPrice3Day: 3200,
    securityDeposit: 3500,
    accessoryKitPrice: 450,
    accessoryKitLabel: 'Ivory Silk Pocket Square & Gold Collar Pin',
    fabric: 'Plush Micro-Velvet with Antique Gold Zardozi Collar',
    colorTone: 'Royal Sindoor Maroon & Antique Gold',
    occasions: ['Reception', 'Sangeet', 'Engagement'],
    sizes: ['36', '38', '40', '42', '44'],
    description:
      'Sharp Bandhgala Jodhpuri suit sculpted from deep maroon velvet, finished with fine zardozi work along the mandarin collar and sleeves. Paired with tailored formal trousers.',
    image: '/src/assets/images/outfit_maroon_jodhpuri_1795418689807.jpg',
    imageAlt:
      'Man wearing deep royal maroon velvet Jodhpuri bandhgala suit with antique gold zardozi collar embroidery',
  },
  {
    id: 'twh-005',
    code: 'TWH-KK-05',
    name: 'Udaipur Brocade Koti-Kurta Set',
    category: 'Koti-Kurta',
    audience: 'men',
    collectionNote: 'Festive Favourite',
    rentalPrice3Day: 2100,
    securityDeposit: 2000,
    accessoryKitPrice: 350,
    accessoryKitLabel: 'Handcrafted Tan Mojari Pair & Brass Brooch',
    fabric: 'Handwoven Banarasi Brocade Koti over Mulberry Silk Kurta',
    colorTone: 'Antique Gold, Muted Sage & Ivory',
    occasions: ['Haldi', 'Mehendi', 'Mandap Muhurat'],
    sizes: ['36', '38', '40', '42', '44'],
    description:
      'Lightweight ivory silk kurta elevated by a woven gold-and-sage Banarasi Nehru koti. Designed for comfort and refined grace during daytime rituals and family celebrations.',
    image: '/src/assets/images/outfit_ivory_koti_kurta_1795418691449.jpg',
    imageAlt:
      'Man wearing ivory silk kurta with antique gold and sage Banarasi brocade sleeveless koti jacket',
  },
  {
    id: 'twh-006',
    code: 'TWH-BL-06',
    name: 'Sovereign Jacquard Tuxedo Blazer',
    category: 'Blazer',
    audience: 'men',
    collectionNote: 'Evening Formal',
    rentalPrice3Day: 2600,
    securityDeposit: 3000,
    accessoryKitPrice: 400,
    accessoryKitLabel: 'Silk Bow Tie, Lapel Pin & Crisp Pocket Square',
    fabric: 'Super 120s Wool-Silk Blend with Tonal Jacquard Shawl Lapel',
    colorTone: 'Midnight Black',
    occasions: ['Reception', 'Cocktail', 'Ring Ceremony'],
    sizes: ['36', '38', '40', '42', '44'],
    description:
      'Modern black-tie wedding tuxedo featuring a subtle paisley jacquard shawl lapel, crisp tailored shoulders, and a tapered trouser silhouette for receptions.',
    image: '/src/assets/images/outfit_midnight_blazer_1795418692299.jpg',
    imageAlt:
      'Groom wearing tailored midnight-black reception tuxedo blazer with jacquard shawl lapel and bow tie',
  },
  {
    id: 'twh-007',
    code: 'TWH-KD-07',
    name: 'Yuvraj Midnight Velvet Bandhgala',
    category: 'Jodhpuri',
    audience: 'kids',
    collectionNote: 'Kids Royal Edit',
    rentalPrice3Day: 1650,
    securityDeposit: 1500,
    accessoryKitPrice: 300,
    accessoryKitLabel: 'Cream Silk Pocket Square & Miniature Brooch',
    fabric: 'Soft Breathable Velvet with Gold Floral Embroidery & Cotton Lining',
    colorTone: 'Midnight Navy & Antique Gold',
    occasions: ['Wedding Pheras', 'Sangeet', 'Reception'],
    sizes: ['4-5Y', '6-7Y', '8-9Y', '10-11Y', '12-13Y'],
    description:
      'Tailored for young wedding guests with soft breathable cotton lining inside plush midnight-navy velvet. Gold floral shoulder embroidery paired with a comfortable cream kurta-churidar.',
    image: '/src/assets/images/outfit_kids_navy_bandhgala_1795418693121.jpg',
    imageAlt:
      'Young boy wearing midnight navy embroidered velvet Jodhpuri bandhgala jacket over cream kurta and churidar',
  },
];
