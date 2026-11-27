import { createOfficialBottleOptions } from '../config/brandConfig';
import type { CustomerReview, GalleryItem, Product } from '../types';

/**
 * ============================================================================
 * GC ZOBO — PRODUCT CATALOGUE (POWERED BY OFFICIAL ZAR PRICING)
 * ============================================================================
 * All bottle sizes and prices derive directly from OFFICIAL_BOTTLE_TIERS in
 * src/config/brandConfig.ts:
 * - 200ml bottle = R20.00
 * - 350ml bottle = R30.00
 * - 500ml bottle = R50.00
 */
export const PRODUCTS: Product[] = [
  {
    id: 'gc-classic-hibiscus',
    slug: 'classic-hibiscus-zobo',
    name: 'Classic Hibiscus Zobo',
    category: 'Classic Hibiscus',
    flavourNotes: 'Deep crimson calyx · Crisp tart finish · Pure botanical aroma',
    shortDescription:
      'Our signature ruby-red hibiscus flower infusion—crisp, deeply aromatic, and crafted in honour of authentic African Zobo refreshment.',
    fullDescription:
      'Classic Hibiscus Zobo captures the pure essence of steeped crimson hibiscus calyces. Rich in natural ruby colour with a balanced, refreshing tartness and clean finish, it is bottled for chilled everyday enjoyment and refined table service.',
    servingNotes:
      'Serve thoroughly chilled over clear ice in a stemmed or fluted glass. Garnish optionally with a fresh hibiscus petal.',
    image: '/src/assets/images/hero_zobo_glass_1795815590036.jpg',
    imageAlt: 'Chilled deep ruby hibiscus flower juice in a stemmed glass with fresh crimson petals',
    galleryImages: [
      {
        src: '/src/assets/images/hero_zobo_glass_1795815590036.jpg',
        alt: 'Chilled deep ruby hibiscus flower juice in a stemmed glass',
      },
      {
        src: '/src/assets/images/gallery_zobo_pour_1795815592266.jpg',
        alt: 'Pouring chilled ruby hibiscus juice from a glass carafe into an ice-filled glass',
      },
    ],
    options: createOfficialBottleOptions('classic'),
    featured: true,
  },
  {
    id: 'gc-citrus-mint',
    slug: 'citrus-mint-zobo',
    name: 'Citrus & Mint Zobo',
    category: 'Botanical & Citrus',
    flavourNotes: 'Ruby hibiscus · Crisp lime zest · Cool garden mint',
    shortDescription:
      'Vibrant hibiscus flower juice lifted with bright citrus notes and cool garden mint for a crisp, revitalizing chilled pour.',
    fullDescription:
      'Pairing the full-bodied floral character of steeped hibiscus calyces with lively lime citrus and fresh mint aromatics, Citrus & Mint Zobo delivers bright daytime refreshment designed for warm afternoons and social tables.',
    servingNotes:
      'Pour cold over large clear ice cubes with a slice of fresh lime and a sprig of garden mint.',
    image: '/src/assets/images/product_zobo_citrus_glass_1795815590792.jpg',
    imageAlt: 'Fluted glass of chilled crimson hibiscus juice garnished with lime slice and mint',
    galleryImages: [
      {
        src: '/src/assets/images/product_zobo_citrus_glass_1795815590792.jpg',
        alt: 'Chilled citrus and mint hibiscus beverage over ice',
      },
      {
        src: '/src/assets/images/hero_zobo_glass_1795815590036.jpg',
        alt: 'Chilled ruby hibiscus beverage styling',
      },
    ],
    options: createOfficialBottleOptions('citrus'),
    featured: true,
  },
  {
    id: 'gc-spiced-ginger',
    slug: 'spiced-ginger-zobo',
    name: 'Spiced Ginger Zobo',
    category: 'Spiced Infusions',
    flavourNotes: 'Steeped hibiscus · Warm ginger root · Aromatic culinary spice',
    shortDescription:
      'A rich, full-bodied hibiscus infusion accented with warm ginger root and subtle culinary spice inspired by classic hospitality.',
    fullDescription:
      'Inspired by the treasured tradition of infusing Zobo with aromatic ginger and whole kitchen spices, Spiced Ginger Zobo balances vibrant crimson hibiscus depth with a clean, lingering ginger warmth.',
    servingNotes:
      'Serve chilled straight from the bottle or poured slowly over crystal ice after a gentle swirl.',
    image: '/src/assets/images/product_zobo_spiced_bottle_1795815590953.jpg',
    imageAlt: 'Clear glass bottles filled with ruby hibiscus juice beside ginger root and dried hibiscus',
    galleryImages: [
      {
        src: '/src/assets/images/product_zobo_spiced_bottle_1795815590953.jpg',
        alt: 'Clear glass bottles of spiced hibiscus Zobo with ginger and dried calyces',
      },
      {
        src: '/src/assets/images/story_hibiscus_harvest_1795815591681.jpg',
        alt: 'Sun-dried crimson hibiscus calyces and brewed pitcher',
      },
    ],
    options: createOfficialBottleOptions('spiced'),
    featured: true,
  },
  {
    id: 'gc-reserve-hibiscus',
    slug: 'royal-reserve-zobo',
    name: 'Royal Reserve Hibiscus',
    category: 'Reserve Collection',
    flavourNotes: 'Velvety ruby pour · Rich calyx depth · Refined table presentation',
    shortDescription:
      'Crafted for memorable dining tables, celebrations, and curated hospitality—delivering deep ruby elegance in every bottle.',
    fullDescription:
      'Zobo has always been a beverage of welcome and celebration. Royal Reserve Hibiscus celebrates that legacy with rich botanical poise, deep burgundy clarity, and bottle formats ready for personal enjoyment or shared occasions.',
    servingNotes:
      'Chill thoroughly before pouring into clear glassware for hosted meals and evening gatherings.',
    image: '/src/assets/images/product_zobo_carafe_1795815589883.jpg',
    imageAlt: 'Glass bottle and carafe filled with deep burgundy hibiscus juice among dried petals',
    galleryImages: [
      {
        src: '/src/assets/images/product_zobo_carafe_1795815589883.jpg',
        alt: 'Glass bottle and carafe of royal reserve hibiscus beverage',
      },
      {
        src: '/src/assets/images/gallery_zobo_pour_1795815592266.jpg',
        alt: 'Serving pour from glass carafe',
      },
    ],
    options: createOfficialBottleOptions('reserve'),
    featured: false,
  },
];

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: 'gal-1',
    title: 'Sunlit Stemmed Glass Service',
    category: 'Glass Servings',
    caption: 'Chilled deep-ruby hibiscus flower juice served over crystal ice with fresh crimson petals.',
    src: '/src/assets/images/hero_zobo_glass_1795815590036.jpg',
    alt: 'Chilled ruby-red hibiscus juice in a crystal-clear stemmed glass on travertine stone',
  },
  {
    id: 'gal-2',
    title: 'The Carafe Pour',
    category: 'Botanicals & Pouring',
    caption: 'Vibrant crimson clarity pouring smoothly from glass carafe to chilled tumbler.',
    src: '/src/assets/images/gallery_zobo_pour_1795815592266.jpg',
    alt: 'Ruby hibiscus juice pouring from a glass pitcher into an ice-filled rocks glass',
  },
  {
    id: 'gal-3',
    title: 'Citrus & Mint Botanical Study',
    category: 'Glass Servings',
    caption: 'Chilled fluted glass pairing with crisp lime wheel and fresh garden mint.',
    src: '/src/assets/images/product_zobo_citrus_glass_1795815590792.jpg',
    alt: 'Fluted glass of hibiscus juice garnished with lime and mint on stone',
  },
  {
    id: 'gal-4',
    title: 'Reserve Bottle & Carafe Presentation',
    category: 'Bottles & Carafes',
    caption: 'Clear-glass vessels showcasing deep burgundy Zobo surrounded by dried hibiscus calyces.',
    src: '/src/assets/images/product_zobo_carafe_1795815589883.jpg',
    alt: 'Clear glass bottle and carafe with deep burgundy hibiscus beverage',
  },
  {
    id: 'gal-5',
    title: 'Spiced Ginger Bottle Presentation',
    category: 'Bottles & Carafes',
    caption: 'Minimalist glass bottles styled alongside fresh ginger root and dried hibiscus petals.',
    src: '/src/assets/images/product_zobo_spiced_bottle_1795815590953.jpg',
    alt: 'Two clear glass beverage bottles with matte black caps and fresh ginger root',
  },
  {
    id: 'gal-6',
    title: 'Whole Hibiscus Calyces & Pitcher',
    category: 'Botanicals & Pouring',
    caption: 'Sun-dried crimson hibiscus sabdariffa flowers celebrating the botanical root of Zobo.',
    src: '/src/assets/images/story_hibiscus_harvest_1795815591681.jpg',
    alt: 'Woven basket of dried crimson hibiscus calyces beside a glass pitcher of brewed Zobo',
  },
];

export const VERIFIED_REVIEWS: CustomerReview[] = [];
