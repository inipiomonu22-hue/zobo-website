import React from 'react';
import { ArrowRight, Check, MessageCircle, MessageSquarePlus, Sparkles } from 'lucide-react';
import { ProductCard } from '../components/ProductCard';
import { SafeImage } from '../components/SafeImage';
import { brandConfig, OFFICIAL_BOTTLE_TIERS } from '../config/brandConfig';
import { usePageMeta, useRouter } from '../context/RouterContext';
import { GALLERY_ITEMS, PRODUCTS, VERIFIED_REVIEWS } from '../data/products';
import { buildWhatsAppUrl, formatPrice } from '../utils/whatsapp';

const WHY_PILLARS = [
  {
    number: '01',
    title: 'A Distinctive Hibiscus-Based Beverage',
    description:
      'Centred on the bold ruby hue, crisp floral tartness, and unmistakable botanical character of steeped hibiscus calyces.',
  },
  {
    number: '02',
    title: 'A Refreshing Drinking Experience',
    description:
      'Crafted to be served chilled over clear ice—delivering clean, vibrant refreshment for everyday moments and shared tables.',
  },
  {
    number: '03',
    title: 'African Beverage Heritage',
    description:
      'Inspired by generations of African Zobo preparation, honouring a time-tested drink of warmth, culture, and hospitality.',
  },
  {
    number: '04',
    title: 'Attractive Product Presentation',
    description:
      'Designed with international bottling and glassware standards so every pour feels thoughtful and visually refined.',
  },
  {
    number: '05',
    title: 'Built Around Taste & Experience',
    description:
      'Every detail—from colour clarity to chilled serving style—focuses on flavour harmony and memorable enjoyment.',
  },
];

export const HomePage: React.FC = () => {
  const { navigate } = useRouter();

  usePageMeta(
    'GC ZOBO – The Taste of African Refreshment',
    'Discover the refreshing richness of hibiscus flower juice with GC ZOBO. Available in 200ml (R20.00), 350ml (R30.00), and 500ml (R50.00) bottles.'
  );

  const featuredProducts = PRODUCTS.filter((p) => p.featured).slice(0, 3);
  const previewGallery = GALLERY_ITEMS.slice(0, 4);
  const heroWhatsAppUrl = buildWhatsAppUrl(brandConfig.whatsapp.heroOrderMessage);

  return (
    <div>
      {/* A. LUXURY MAROON & GOLD HERO SECTION */}
      <section className="relative bg-gradient-to-br from-[#4B1028] via-[#4B1028] to-[#330819] text-[#F8F4EB] border-b-2 border-[#C6A15B]">
        <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-10 py-12 sm:py-16 lg:py-22">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
            {/* Hero Copy Column */}
            <div className="lg:col-span-6 flex flex-col justify-center py-2">
              <div className="flex items-center gap-3 mb-5">
                <span className="h-[1px] w-8 bg-[#C6A15B]" aria-hidden="true" />
                <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[#E3C98F]">
                  Hibiscus Flower Beverage
                </span>
              </div>

              <h1 className="font-display text-4xl sm:text-5xl lg:text-[3.65rem] font-semibold text-white leading-[1.06] tracking-tight mb-6">
                GC ZOBO — THE TASTE OF AFRICAN REFRESHMENT
              </h1>

              <p className="text-base sm:text-lg text-[#F8F4EB]/90 leading-relaxed max-w-xl mb-8">
                Discover the refreshing richness of hibiscus flower juice. Beautifully presented, inspired by African heritage and created for a memorable drinking experience.
              </p>

              {/* Gold-Accented Buttons */}
              <div className="flex flex-wrap items-center gap-4 mb-10">
                <button
                  type="button"
                  onClick={() => navigate('/products')}
                  className="inline-flex items-center justify-center gap-2 px-7 py-3.5 text-xs font-semibold uppercase tracking-[0.14em] text-[#4B1028] bg-[#E3C98F] hover:bg-[#C6A15B] border border-[#E3C98F] rounded-md transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <span>Explore Our Products</span>
                  <ArrowRight className="w-4 h-4" />
                </button>

                <a
                  href={heroWhatsAppUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 px-7 py-3.5 text-xs font-semibold uppercase tracking-[0.14em] text-[#E3C98F] bg-[#173D2B] hover:bg-[#112E20] border border-[#C6A15B] rounded-md transition-colors duration-150 whitespace-nowrap shrink-0"
                >
                  <MessageCircle className="w-4 h-4" />
                  <span>Order Now</span>
                </a>
              </div>

              {/* Official Bottle Sizes & ZAR Price Strip */}
              <div className="pt-6 border-t border-[#C6A15B]/35 grid grid-cols-3 gap-4 max-w-lg tabular-nums">
                <div>
                  <span className="block text-xs text-[#E3C98F] uppercase tracking-wider">200ml Bottle</span>
                  <span className="font-display text-2xl font-semibold text-white">
                    {formatPrice(OFFICIAL_BOTTLE_TIERS.SMALL_200ML.price)}
                  </span>
                </div>
                <div className="border-l border-[#C6A15B]/30 pl-4">
                  <span className="block text-xs text-[#E3C98F] uppercase tracking-wider">350ml Bottle</span>
                  <span className="font-display text-2xl font-semibold text-white">
                    {formatPrice(OFFICIAL_BOTTLE_TIERS.MEDIUM_350ML.price)}
                  </span>
                </div>
                <div className="border-l border-[#C6A15B]/30 pl-4">
                  <span className="block text-xs text-[#E3C98F] uppercase tracking-wider">500ml Bottle</span>
                  <span className="font-display text-2xl font-semibold text-white">
                    {formatPrice(OFFICIAL_BOTTLE_TIERS.LARGE_500ML.price)}
                  </span>
                </div>
              </div>
            </div>

            {/* Hero Photography Column */}
            <div className="lg:col-span-6">
              <div className="relative h-full min-h-[340px] sm:min-h-[440px] lg:min-h-[540px] rounded-xl overflow-hidden bg-[#330819] border border-[#C6A15B]/70 shadow-2xl">
                <SafeImage
                  src="/src/assets/images/hero_zobo_glass_1795815590036.jpg"
                  alt="Chilled deep ruby-red hibiscus flower juice in a crystal stemmed glass garnished with fresh crimson hibiscus petals"
                  loading="eager"
                  fallbackTitle="GC ZOBO Chilled Hibiscus Pour"
                  className="w-full h-full lg:h-full object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* B. BRAND INTRODUCTION */}
      <section className="bg-white border-b border-[#E4DAC8]">
        <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-10 py-16 lg:py-24">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-stretch">
            <div className="lg:col-span-5 order-2 lg:order-1">
              <div className="h-full min-h-[300px] rounded-xl overflow-hidden bg-[#F8F4EB] border border-[#C6A15B]/50">
                <SafeImage
                  src="/src/assets/images/product_zobo_carafe_1795815589883.jpg"
                  alt="Clear glass bottle and pouring carafe filled with deep burgundy hibiscus flower juice surrounded by dried crimson hibiscus calyces"
                  fallbackTitle="GC ZOBO Glass Presentation"
                  className="w-full h-full lg:h-full object-cover"
                />
              </div>
            </div>

            <div className="lg:col-span-7 order-1 lg:order-2 flex flex-col justify-center">
              <div className="flex items-center gap-3 mb-3">
                <span className="h-[1px] w-7 bg-[#C6A15B]" aria-hidden="true" />
                <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#173D2B]">
                  The Brand Introduction
                </p>
              </div>
              <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-semibold text-[#4B1028] leading-[1.12] mb-6">
                MORE THAN JUST A DRINK. IT&apos;S THE GC ZOBO EXPERIENCE.
              </h2>
              <div className="space-y-4 text-base text-[#5A4E52] leading-relaxed max-w-2xl">
                <p>
                  GC ZOBO celebrates the unmistakable colour, crisp floral character, and cultural warmth of hibiscus flower juice. Across African homes and celebrations, Zobo has long stood as a symbol of welcome—poured cold for guests, shared around dining tables, and enjoyed for its vibrant taste.
                </p>
                <p>
                  Our brand honours that heritage with refined beverage presentation and rich ruby clarity, offering chilled 200ml, 350ml, and 500ml bottles crafted for everyday refreshment and hosted gatherings alike.
                </p>
              </div>
              <div className="mt-8">
                <button
                  type="button"
                  onClick={() => navigate('/about')}
                  className="inline-flex items-center gap-2 text-sm font-semibold text-[#4B1028] hover:text-[#641B35] underline decoration-[#C6A15B] underline-offset-4 cursor-pointer"
                >
                  <span>Read About GC ZOBO</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* C. FEATURED PRODUCTS WITH OFFICIAL ZAR PRICING */}
      <section className="bg-[#F8F4EB] border-b border-[#E4DAC8]">
        <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-10 py-16 lg:py-24">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
            <div>
              <div className="flex items-center gap-3 mb-2">
                <span className="h-[1px] w-7 bg-[#C6A15B]" aria-hidden="true" />
                <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#173D2B]">
                  Featured Collection
                </p>
              </div>
              <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-semibold text-[#4B1028] leading-tight">
                Signature Hibiscus Beverages
              </h2>
            </div>
            <button
              type="button"
              onClick={() => navigate('/products')}
              className="inline-flex items-center gap-2 text-sm font-semibold text-[#4B1028] hover:text-[#641B35] underline decoration-[#C6A15B] underline-offset-4 whitespace-nowrap shrink-0 cursor-pointer"
            >
              <span>View Full Catalogue</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>

          {/* Official Bottle Size & ZAR Pricing Bar */}
          <div className="mb-10 p-5 bg-[#4B1028] text-[#F8F4EB] border border-[#C6A15B]/70 rounded-xl flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#E3C98F] mb-1">
                Official GC ZOBO Bottle Pricing (ZAR)
              </p>
              <p className="text-sm text-[#F8F4EB]/90">
                Select your preferred bottle size on any beverage below to add to cart or order directly via WhatsApp.
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-4 text-sm font-semibold tabular-nums shrink-0">
              <span className="px-3.5 py-1.5 rounded-md bg-[#641B35] border border-[#C6A15B]/50 text-[#E3C98F]">
                200ml · R20.00
              </span>
              <span className="px-3.5 py-1.5 rounded-md bg-[#641B35] border border-[#C6A15B]/50 text-[#E3C98F]">
                350ml · R30.00
              </span>
              <span className="px-3.5 py-1.5 rounded-md bg-[#641B35] border border-[#C6A15B]/50 text-[#E3C98F]">
                500ml · R50.00
              </span>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
            {featuredProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </div>
      </section>

      {/* D. WHY CHOOSE GC ZOBO? */}
      <section id="why-gc-zobo" className="bg-white border-b border-[#E4DAC8] scroll-mt-20">
        <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-10 py-16 lg:py-24">
          <div className="max-w-2xl mb-12">
            <div className="flex items-center gap-3 mb-3">
              <span className="h-[1px] w-7 bg-[#C6A15B]" aria-hidden="true" />
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#173D2B]">
                Why Choose GC ZOBO
              </p>
            </div>
            <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-semibold text-[#4B1028] leading-[1.12]">
              Designed Around Taste, Heritage &amp; Presentation
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {WHY_PILLARS.map((pillar) => (
              <div
                key={pillar.number}
                className="p-7 bg-[#F8F4EB] border border-[#E4DAC8] hover:border-[#C6A15B] rounded-xl flex flex-col justify-between transition-colors"
              >
                <div>
                  <span className="block font-display text-2xl font-semibold text-[#A6823E] tabular-nums mb-3">
                    {pillar.number}.
                  </span>
                  <h3 className="font-display text-2xl font-semibold text-[#4B1028] mb-3 leading-snug">
                    {pillar.title}
                  </h3>
                  <p className="text-sm text-[#5A4E52] leading-relaxed">
                    {pillar.description}
                  </p>
                </div>
              </div>
            ))}

            {/* 6th Grid Cell: Selective Dark Forest Green Highlight */}
            <div className="p-7 bg-[#173D2B] text-[#F8F4EB] border border-[#C6A15B]/70 rounded-xl flex flex-col justify-between">
              <div>
                <span className="block text-xs font-semibold uppercase tracking-[0.16em] text-[#E3C98F] mb-3">
                  Order Directly
                </span>
                <h3 className="font-display text-2xl font-semibold text-white mb-3 leading-snug">
                  Crafted for Everyday &amp; Hosted Moments
                </h3>
                <p className="text-sm text-[#F8F4EB]/85 leading-relaxed mb-6">
                  Select 200ml, 350ml, or 500ml bottles and send your order directly to GC ZOBO via WhatsApp.
                </p>
              </div>
              <a
                href={heroWhatsAppUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-sm font-semibold text-[#E3C98F] hover:text-white"
              >
                <span>Order on WhatsApp</span>
                <ArrowRight className="w-4 h-4" />
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* E. BRAND STORY */}
      <section className="bg-[#EFE8DA] border-b border-[#E4DAC8]">
        <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-10 py-16 lg:py-24">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-stretch">
            <div className="lg:col-span-6 flex flex-col justify-center">
              <div className="flex items-center gap-3 mb-3">
                <span className="h-[1px] w-7 bg-[#C6A15B]" aria-hidden="true" />
                <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#4B1028]">
                  Our Cultural Roots
                </p>
              </div>
              <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-semibold text-[#4B1028] leading-[1.1] mb-6">
                ROOTED IN AFRICAN CULTURE. CREATED FOR EVERYONE.
              </h2>
              <div className="space-y-4 text-base text-[#5A4E52] leading-relaxed">
                <p>
                  Across West Africa and the wider continent, hibiscus flower juice—widely known as Zobo—holds a cherished place at family meals, festive occasions, and warm social gatherings. Steeped from sun-dried crimson hibiscus calyces, its deep ruby colour and bright, refreshing tang are instantly recognizable.
                </p>
                <p>
                  GC ZOBO carries this familiar beverage tradition forward with contemporary poise—creating a welcoming hibiscus drink experience designed for modern tables and international audiences everywhere.
                </p>
              </div>

              <ul className="mt-7 space-y-2.5 text-sm text-[#1E171A]">
                <li className="flex items-center gap-2.5">
                  <Check className="w-4 h-4 text-[#173D2B] shrink-0" />
                  <span>Celebrates traditional hibiscus sabdariffa beverage culture</span>
                </li>
                <li className="flex items-center gap-2.5">
                  <Check className="w-4 h-4 text-[#173D2B] shrink-0" />
                  <span>Elevated bottle, carafe, and chilled glassware presentation</span>
                </li>
                <li className="flex items-center gap-2.5">
                  <Check className="w-4 h-4 text-[#173D2B] shrink-0" />
                  <span>Focused purely on taste, clarity, and hospitality</span>
                </li>
              </ul>
            </div>

            <div className="lg:col-span-6">
              <div className="h-full min-h-[320px] rounded-xl overflow-hidden bg-white border border-[#C6A15B]/60">
                <SafeImage
                  src="/src/assets/images/story_hibiscus_harvest_1795815591681.jpg"
                  alt="Sun-dried deep crimson hibiscus calyces in a woven basket beside a glass pitcher of brewed Zobo"
                  fallbackTitle="Hibiscus Calyces & Brewed Zobo"
                  className="w-full h-full lg:h-full object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* F. PRODUCT GALLERY PREVIEW */}
      <section className="bg-white border-b border-[#E4DAC8]">
        <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-10 py-16 lg:py-24">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
            <div>
              <div className="flex items-center gap-3 mb-2">
                <span className="h-[1px] w-7 bg-[#C6A15B]" aria-hidden="true" />
                <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#173D2B]">
                  Visual Showcase
                </p>
              </div>
              <h2 className="font-display text-3xl sm:text-4xl font-semibold text-[#4B1028]">
                Pouring Scenes &amp; Beverage Styling
              </h2>
            </div>
            <button
              type="button"
              onClick={() => navigate('/gallery')}
              className="inline-flex items-center gap-2 text-sm font-semibold text-[#4B1028] hover:text-[#641B35] underline decoration-[#C6A15B] underline-offset-4 whitespace-nowrap shrink-0 cursor-pointer"
            >
              <span>Open Full Gallery</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {previewGallery.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => navigate('/gallery')}
                className="group text-left bg-[#F8F4EB] border border-[#E4DAC8] hover:border-[#C6A15B] rounded-xl overflow-hidden focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C6A15B] transition-colors cursor-pointer"
              >
                <div className="aspect-[4/3] overflow-hidden bg-[#EFE8DA]">
                  <SafeImage
                    src={item.src}
                    alt={item.alt}
                    fallbackTitle={item.title}
                    className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.04]"
                  />
                </div>
                <div className="p-4">
                  <p className="text-xs font-medium text-[#173D2B] mb-1">{item.category}</p>
                  <p className="font-semibold text-sm text-[#4B1028] group-hover:text-[#641B35] transition-colors">
                    {item.title}
                  </p>
                </div>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* G. CUSTOMER REVIEWS (VERIFIED INVITATION) */}
      <section className="bg-[#F8F4EB] border-b border-[#E4DAC8]">
        <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-10 py-16 lg:py-20">
          <div className="max-w-3xl mx-auto text-center">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#173D2B] mb-3">
              Customer Perspectives
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-semibold text-[#4B1028] mb-4">
              Share Your GC ZOBO Experience
            </h2>

            {VERIFIED_REVIEWS.length === 0 ? (
              <div className="mt-6 p-8 bg-white border border-[#C6A15B]/60 rounded-xl">
                <Sparkles className="w-6 h-6 text-[#C6A15B] mx-auto mb-3" strokeWidth={1.7} />
                <p className="text-base text-[#4B1028] font-semibold mb-2">
                  Verified customer reviews will appear here once collected.
                </p>
                <p className="text-sm text-[#5A4E52] leading-relaxed max-w-xl mx-auto mb-6">
                  We believe in authentic customer voices and do not publish placeholder ratings or unverified testimonials. Enjoyed GC ZOBO? Share your honest impressions with our team.
                </p>
                <button
                  type="button"
                  onClick={() => navigate('/contact')}
                  className="inline-flex items-center gap-2 px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.1em] text-[#F8F4EB] bg-[#4B1028] hover:bg-[#641B35] border border-[#C6A15B] rounded-md transition-colors cursor-pointer"
                >
                  <MessageSquarePlus className="w-4 h-4 text-[#E3C98F]" />
                  <span>Submit Your Feedback</span>
                </button>
              </div>
            ) : null}
          </div>
        </div>
      </section>

      {/* H. LUXURY CALL TO ACTION */}
      <section className="bg-gradient-to-r from-[#4B1028] via-[#641B35] to-[#4B1028] text-[#F8F4EB]">
        <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-10 py-16 lg:py-24 text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#E3C98F] mb-3">
            Taste &amp; Hospitality
          </p>
          <h2 className="font-display text-3xl sm:text-5xl font-semibold text-white mb-5">
            READY TO EXPERIENCE GC ZOBO?
          </h2>
          <p className="text-base text-[#F8F4EB]/90 max-w-xl mx-auto mb-9 leading-relaxed">
            Explore our chilled hibiscus blends in 200ml (R20.00), 350ml (R30.00), and 500ml (R50.00) bottles or place an order directly on WhatsApp.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-4">
            <button
              type="button"
              onClick={() => navigate('/products')}
              className="px-7 py-3.5 text-xs font-semibold uppercase tracking-[0.14em] text-[#4B1028] bg-[#E3C98F] hover:bg-[#C6A15B] rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              Explore Products
            </button>
            <a
              href={heroWhatsAppUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-7 py-3.5 text-xs font-semibold uppercase tracking-[0.14em] text-[#F8F4EB] bg-[#173D2B] hover:bg-[#112E20] border border-[#C6A15B] rounded-md transition-colors whitespace-nowrap shrink-0"
            >
              <MessageCircle className="w-4 h-4 text-[#E3C98F]" />
              <span>Order on WhatsApp</span>
            </a>
            <button
              type="button"
              onClick={() => navigate('/contact')}
              className="px-7 py-3.5 text-xs font-semibold uppercase tracking-[0.14em] text-[#F8F4EB] hover:text-[#E3C98F] border border-[#E3C98F]/45 hover:border-[#E3C98F] rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              Contact Us
            </button>
          </div>
        </div>
      </section>
    </div>
  );
};
