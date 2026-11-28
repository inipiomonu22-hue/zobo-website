import type { BrandConfig, ProductOption } from '../types';

/**
 * ============================================================================
 * GC ZOBO — CENTRAL BRAND, PRICING & WHATSAPP CONFIGURATION
 * ============================================================================
 * Official GC ZOBO South African Rand (ZAR) bottle pricing, contact details
 * matching the official brand sticker, and WhatsApp ordering integration.
 */

export const OFFICIAL_BOTTLE_TIERS = {
  SMALL_200ML: {
    size: '200ml bottle',
    packaging: '200ml Chilled Bottle',
    price: 20,
  },
  MEDIUM_350ML: {
    size: '350ml bottle',
    packaging: '350ml Signature Bottle',
    price: 30,
  },
  LARGE_500ML: {
    size: '500ml bottle',
    packaging: '500ml Reserve Bottle',
    price: 50,
  },
} as const;

export function createOfficialBottleOptions(prefix: string): ProductOption[] {
  return [
    {
      id: `${prefix}-200ml`,
      size: OFFICIAL_BOTTLE_TIERS.SMALL_200ML.size,
      packaging: OFFICIAL_BOTTLE_TIERS.SMALL_200ML.packaging,
      price: OFFICIAL_BOTTLE_TIERS.SMALL_200ML.price,
      availability: 'Available',
    },
    {
      id: `${prefix}-350ml`,
      size: OFFICIAL_BOTTLE_TIERS.MEDIUM_350ML.size,
      packaging: OFFICIAL_BOTTLE_TIERS.MEDIUM_350ML.packaging,
      price: OFFICIAL_BOTTLE_TIERS.MEDIUM_350ML.price,
      availability: 'Available',
    },
    {
      id: `${prefix}-500ml`,
      size: OFFICIAL_BOTTLE_TIERS.LARGE_500ML.size,
      packaging: OFFICIAL_BOTTLE_TIERS.LARGE_500ML.packaging,
      price: OFFICIAL_BOTTLE_TIERS.LARGE_500ML.price,
      availability: 'Available',
    },
  ];
}

export const brandConfig: BrandConfig = {
  brandName: 'GC ZOBO',
  tagline: 'The Taste of African Refreshment.',
  subline: 'Premium Hibiscus Fruit Infusion · Stay Refreshed Naturally',
  currencyCode: 'ZAR',
  currencySymbol: 'R',
  officialStickerPath: '/src/assets/images/gc_zobo_official_sticker.jpg',

  whatsapp: {
    number: '27740767068',
    displayNumber: '+27 74 076 7068',
    directUrl: 'https://wa.me/27740767068',
    generalEnquiryMessage:
      'Hello GC ZOBO, I would like to make an enquiry about your hibiscus juice products.',
    heroOrderMessage:
      'Hello GC ZOBO, I would like to place an order for your hibiscus juice.',
  },

  contact: {
    phone: '',
    email: 'supermeemikhaeel@gmail.com',
    address: '',
    businessHours: '',
  },

  social: {
    instagramUrl: '',
    instagramHandle: '',
    facebookUrl: '',
    facebookHandle: '',
    tiktokUrl: '',
    tiktokHandle: '',
    xUrl: '',
    xHandle: '',
  },
};
