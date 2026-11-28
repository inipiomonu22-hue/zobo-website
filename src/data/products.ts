import { createOfficialBottleOptions } from '../config/brandConfig';
import type { CustomerReview, GalleryItem, Product, VideoAdItem } from '../types';

/**
 * ============================================================================
 * GC ZOBO — BRANDED PRODUCT CATALOGUE & MEDIA ASSETS
 * ============================================================================
 * Every product photograph and gallery scene features the official GC ZOBO
 * brand sticker and gold glass branding with studio lighting & perspective.
 * Official pricing (ZAR): 200ml = R20.00 | 350ml = R30.00 | 500ml = R50.00
 */
export const PRODUCTS: Product[] = [
  {
    id: 'gc-classic-hibiscus',
    slug: 'classic-hibiscus-zobo',
    name: 'Classic Hibiscus Zobo',
    category: 'Classic Hibiscus',
    flavourNotes: 'Dried Hibiscus Calyces · Red Apple & Grape · Date Paste · Natural Spices',
    shortDescription:
      'Our signature Premium Hibiscus Fruit Infusion carrying the official GC ZOBO label—tangy, vibrant, 100% fruit-sweetened with 0g added sugar.',
    fullDescription:
      'Zobo is a beloved West African drink made from dried hibiscus flowers known for its vibrant ruby color and tangy refreshing taste. GC ZOBO is our modern take—crafted with filtered water, dried hibiscus calyces, red apple juice concentrate, red grape juice concentrate, date paste, and natural spices.',
    servingNotes:
      'Keep refrigerated. Best served thoroughly chilled over crystal ice in a branded GC ZOBO glass.',
    image: '/src/assets/images/zobo_studio_bottle_1795852165872.jpg',
    imageAlt:
      'Chilled sealed clear glass bottle of GC ZOBO Classic Hibiscus Zobo wearing the official burgundy and gold brand sticker beside a fresh crimson hibiscus flower',
    galleryImages: [
      {
        src: '/src/assets/images/zobo_studio_bottle_1795852165872.jpg',
        alt: 'Single chilled sealed GC ZOBO bottle with official brand label and crimson hibiscus flower',
      },
      {
        src: '/src/assets/images/zobo_branded_glass_1795852167084.jpg',
        alt: 'GC ZOBO branded crystal glass filled with chilled ruby hibiscus infusion over ice beside a sealed bottle',
      },
      {
        src: '/src/assets/images/gc_zobo_official_sticker.jpg',
        alt: 'Official GC ZOBO Premium Hibiscus Fruit Infusion brand label',
      },
    ],
    options: createOfficialBottleOptions('classic'),
    featured: true,
  },
  {
    id: 'gc-citrus-mint',
    slug: 'citrus-mint-zobo',
    name: 'Chilled Glass & Fruit Infusion',
    category: 'Botanical & Citrus',
    flavourNotes: 'Ruby Hibiscus · Crisp Red Apple · Sweet Grape · Chilled Over Ice',
    shortDescription:
      'Refreshing fruit-sweetened hibiscus infusion styled for chilled crystal glassware service with crisp apple and dark grape depth.',
    fullDescription:
      'Designed for bright daytime refreshment and chilled glass service, this GC ZOBO presentation highlights the crisp fruit balance of red apple and red grape concentrates steeped alongside vibrant hibiscus calyces.',
    servingNotes:
      'Keep refrigerated. Pour cold over hand-cut ice cubes in a GC ZOBO branded crystal glass.',
    image: '/src/assets/images/zobo_branded_glass_1795852167084.jpg',
    imageAlt:
      'Chilled GC ZOBO branded crystal glass filled with ruby hibiscus juice over ice beside a sealed GC ZOBO bottle and sliced red apples',
    galleryImages: [
      {
        src: '/src/assets/images/zobo_branded_glass_1795852167084.jpg',
        alt: 'GC ZOBO branded crystal glass with chilled hibiscus infusion and sealed bottle',
      },
      {
        src: '/src/assets/images/zobo_hero_collection_1795852168920.jpg',
        alt: 'Sealed GC ZOBO bottles alongside gold-branded stemmed crystal glass and fresh fruit',
      },
      {
        src: '/src/assets/images/branded_glass_serving_1795850799162.jpg',
        alt: 'Chilled fluted crystal glass carrying the gold GC ZOBO emblem over ice',
      },
    ],
    options: createOfficialBottleOptions('citrus'),
    featured: true,
  },
  {
    id: 'gc-spiced-ginger',
    slug: 'spiced-ginger-zobo',
    name: 'Natural Spiced Hibiscus Zobo',
    category: 'Spiced Infusions',
    flavourNotes: 'Hibiscus Calyces · Date Paste · Natural Spices · 100% Vegan',
    shortDescription:
      'Full-bodied hibiscus fruit infusion gently balanced with natural spices and date sweetness—presented in our official branded glass bottles.',
    fullDescription:
      'Honouring classic West African Zobo craftsmanship, this blend brings together dried hibiscus calyces, fruit concentrates, rich date paste, and warm natural spices with 0g added sugar.',
    servingNotes:
      'Keep refrigerated. Serve chilled straight from the bottle or poured over clear ice.',
    image: '/src/assets/images/zobo_lifestyle_serve_1795852167631.jpg',
    imageAlt:
      'Two sealed chilled GC ZOBO branded bottles beside a filled gold-branded glass with apples, dark grapes, dates, and crimson hibiscus flowers',
    galleryImages: [
      {
        src: '/src/assets/images/zobo_lifestyle_serve_1795852167631.jpg',
        alt: 'GC ZOBO sealed bottles and branded crystal glass with red apples, grapes, dates, and hibiscus blossoms',
      },
      {
        src: '/src/assets/images/zobo_studio_bottle_1795852165872.jpg',
        alt: 'Chilled single sealed bottle of GC ZOBO',
      },
      {
        src: '/src/assets/images/zobo_branded_glass_1795852167084.jpg',
        alt: 'GC ZOBO crystal glass poured over ice beside sealed bottle',
      },
    ],
    options: createOfficialBottleOptions('spiced'),
    featured: true,
  },
  {
    id: 'gc-reserve-hibiscus',
    slug: 'royal-reserve-zobo',
    name: 'GC ZOBO Bottle Trio & Reserve',
    category: 'Reserve Collection',
    flavourNotes: '200ml (R20.00) · 350ml (R30.00) · 500ml (R50.00)',
    shortDescription:
      'Compare and order all three official GC ZOBO bottle sizes—200ml, 350ml, and 500ml—each dressed in our official burgundy and gold label.',
    fullDescription:
      'Whether choosing a personal 200ml refreshment, our signature 350ml bottle, or the generous 500ml reserve bottle for sharing, every GC ZOBO bottle delivers pure, 100% fruit-sweetened hibiscus richness.',
    servingNotes:
      'Keep refrigerated and serve cold over ice for everyday refreshment or hosted dining tables.',
    image: '/src/assets/images/zobo_bottle_lineup_1795852165506.jpg',
    imageAlt:
      'Three sealed GC ZOBO branded glass bottles side by side on travertine stone showing 200ml, 350ml, and 500ml sizes',
    galleryImages: [
      {
        src: '/src/assets/images/zobo_bottle_lineup_1795852165506.jpg',
        alt: 'GC ZOBO 200ml, 350ml, and 500ml sealed branded bottles side by side',
      },
      {
        src: '/src/assets/images/zobo_hero_collection_1795852168920.jpg',
        alt: 'Sealed GC ZOBO bottles and branded stemmed crystal glass with hibiscus flowers',
      },
      {
        src: '/src/assets/images/zobo_lifestyle_serve_1795852167631.jpg',
        alt: 'GC ZOBO hospitality table presentation with bottles and glass',
      },
    ],
    options: createOfficialBottleOptions('reserve'),
    featured: false,
  },
];

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: 'gal-1',
    title: 'Signature Bottles & Branded Stemware',
    category: 'Bottles & Lineup',
    caption:
      'Sealed GC ZOBO bottles beside a gold-branded stemmed glass surrounded by hibiscus flowers, red apples, and dark grapes.',
    src: '/src/assets/images/zobo_hero_collection_1795852168920.jpg',
    alt: 'GC ZOBO sealed branded bottles and stemmed crystal glass with hibiscus blossoms and fruit',
  },
  {
    id: 'gal-2',
    title: '200ml · 350ml · 500ml Bottle Lineup',
    category: 'Bottles & Lineup',
    caption:
      'Our complete official bottle range in South African Rand: 200ml (R20.00), 350ml (R30.00), and 500ml (R50.00).',
    src: '/src/assets/images/zobo_bottle_lineup_1795852165506.jpg',
    alt: 'GC ZOBO 200ml, 350ml, and 500ml sealed branded glass bottles side by side',
  },
  {
    id: 'gal-3',
    title: 'Single Chilled Bottle Presentation',
    category: 'Bottles & Lineup',
    caption:
      'Studio presentation of a chilled sealed GC ZOBO bottle carrying the official burgundy and gold brand sticker.',
    src: '/src/assets/images/zobo_studio_bottle_1795852165872.jpg',
    alt: 'Chilled single sealed GC ZOBO bottle with condensation and crimson hibiscus blossom',
  },
  {
    id: 'gal-4',
    title: 'Crystal Serving Glass & Bottle Pair',
    category: 'Glass Servings',
    caption:
      'Deep ruby hibiscus fruit infusion served over clear ice in a gold-branded crystal glass alongside a sealed GC ZOBO bottle.',
    src: '/src/assets/images/zobo_branded_glass_1795852167084.jpg',
    alt: 'Crystal serving glass with GC ZOBO gold monogram filled with chilled hibiscus juice beside a sealed bottle',
  },
  {
    id: 'gal-5',
    title: 'Fluted Glass Over Crystal Ice',
    category: 'Glass Servings',
    caption:
      'Close-up fluted glass presentation bearing the GC ZOBO Premium Hibiscus Fruit Infusion gold emblem.',
    src: '/src/assets/images/branded_glass_serving_1795850799162.jpg',
    alt: 'Fluted crystal glass with GC ZOBO gold logo decal filled with chilled hibiscus juice',
  },
  {
    id: 'gal-6',
    title: 'Natural Fruit & Hibiscus Lifestyle',
    category: 'Lifestyle & Fruit',
    caption:
      'Sealed GC ZOBO bottles and branded crystal glass styled on travertine and walnut with red apples, dark grapes, dates, and hibiscus.',
    src: '/src/assets/images/zobo_lifestyle_serve_1795852167631.jpg',
    alt: 'Two sealed GC ZOBO branded bottles and filled gold-branded glass with fresh apples, grapes, and dates',
  },
];

export const VIDEO_ADS: VideoAdItem[] = [
  {
    id: 'vid-signature',
    title: 'GC ZOBO Signature Commercial',
    subtitle: 'Premium Hibiscus Fruit Infusion',
    durationLabel: '0:12 HD Reel',
    videoSrc: '/videos/gc-zobo-signature-ad.mp4',
    posterSrc: '/src/assets/images/zobo_hero_collection_1795852168920.jpg',
    caption: 'Showcasing the official GC ZOBO bottle, branded stemware, and signature burgundy & gold label.',
  },
  {
    id: 'vid-sizes',
    title: 'Official Bottle Sizes & Prices',
    subtitle: '200ml R20 · 350ml R30 · 500ml R50',
    durationLabel: '0:12 HD Reel',
    videoSrc: '/videos/gc-zobo-sizes-ad.mp4',
    posterSrc: '/src/assets/images/zobo_bottle_lineup_1795852165506.jpg',
    caption: 'Compare our 200ml, 350ml, and 500ml chilled bottles alongside branded glass pours.',
  },
  {
    id: 'vid-lifestyle',
    title: 'Stay Refreshed Naturally',
    subtitle: '100% Fruit-Sweetened · 0g Added Sugar',
    durationLabel: '0:12 HD Reel',
    videoSrc: '/videos/gc-zobo-lifestyle-ad.mp4',
    posterSrc: '/src/assets/images/zobo_lifestyle_serve_1795852167631.jpg',
    caption: 'Crafted from dried hibiscus calyces, red apple, red grape, date paste, and natural spices.',
  },
];

export const VERIFIED_REVIEWS: CustomerReview[] = [];
