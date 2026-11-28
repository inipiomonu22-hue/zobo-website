import React from 'react';
import { ArrowRight, Check, MessageCircle, MessageSquarePlus, Sparkles } from 'lucide-react';
import { ProductCard } from '../components/ProductCard';
import { SafeImage } from '../components/SafeImage';
import { VideoAdsSection } from '../components/VideoAdsSection';
import { brandConfig, OFFICIAL_BOTTLE_TIERS } from '../config/brandConfig';
import { usePageMeta, useRouter } from '../context/RouterContext';
import { GALLERY_ITEMS, PRODUCTS, VERIFIED_REVIEWS } from '../data/products';
import { buildWhatsAppUrl, formatPrice } from '../utils/whatsapp';

const WHY_PILLARS = [
  {
    number: '01',
    title: '0g Added Sugar · 100% Fruit-Sweetened',
    description:
      'Crafted with filtered water, dried hibiscus calyces, red apple juice concentrate, red grape juice concentrate, date paste, and natural spices.',
  },
  {
    number: '02',
    title: 'A Refreshing Drinking Experience',
    description:
      'Keep refrigerated and serve thoroughly chilled over clear ice for a vibrant ruby pour and crisp tangy finish.',
  },
  {
    number: '03',
    title: 'West African Zobo Heritage',
    description:
      'Inspired by the beloved West African hibiscus flower drink—honouring a time-tested beverage of warmth and hospitality.',
  },
  {
    number: '04',
    title: '100% Vegan & Gluten-Free',
    description:
      'Plant-based and naturally vibrant, bottled cleanly in 200ml, 350ml, and 500ml sizes carrying our official burgundy and gold seal.',
  },
  {
    number: '05',
    title: 'Built Around Taste & Presentation',
    description:
      'Every detail—from deep crimson clarity to chilled bottle and glass styling—focuses on natural refreshment.',
  },
];

export const HomePage: React.FC = () => {
  const { navigate } = useRouter();

  usePageMeta(
    'GC ZOBO – The Taste of African Refreshment',
    'Discover GC ZOBO Premium Hibiscus Fruit Infusion. Available in 200ml (R20.00), 350ml (R30.00), and 500ml (R50.00) bottles. Order on WhatsApp +27 74 076 7068.'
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
                  Premium Hibiscus Fruit Infusion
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

            {/* Branded Hero Bottle + Glass Photography Column */}
            <div className="lg:col-span-6">
              <div className="relative h-full min-h-[340px] sm:min-h-[440px] lg:min-h-[540px] rounded-xl overflow-hidden bg-[#330819] border border-[#C6A15B]/75 shadow-2xl">
                <SafeImage
                  src="/src/assets/images/zobo_hero_collection_1795852168920.jpg"
                  alt="Chilled sealed GC ZOBO bottles with official brand stickers standing beside a GC ZOBO branded crystal glass, hibiscus flowers, red apples, and grapes"
                  loading="eager"
                  fallbackTitle="GC ZOBO Branded Bottles & Glass"
                  className="w-full h-full lg:h-full object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* B. OFFICIAL BRAND LABEL & INTRODUCTION */}
      <section className="bg-white border-b border-[#E4DAC8]">
        <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-10 py-16 lg:py-24">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-stretch">
            <div className="lg:col-span-6 order-2 lg:order-1">
              <div className="h-full rounded-xl overflow-hidden bg-[#4B1028] border-2 border-[#C6A15B] shadow-md flex items-center justify-center">
                <SafeImage
                  src={brandConfig.officialStickerPath}
                  alt="Official GC ZOBO Premium Hibiscus Fruit Infusion brand label showing logo, story of Zobo, ingredients, and contact details"
                  fallbackTitle="Official GC ZOBO Brand Sticker"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>

            <div className="lg:col-span-6 order-1 lg:order-2 flex flex-col justify-center">
              <div className="flex items-center gap-3 mb-3">
                <span className="h-[1px] w-7 bg-[#C6A15B]" aria-hidden="true" />
                <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#173D2B]">
                  Official Brand Identity
                </p>
              </div>
              <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-semibold text-[#4B1028] leading-[1.12] mb-6">
                MORE THAN JUST A DRINK. IT&apos;S THE GC ZOBO EXPERIENCE.
              </h2>
              <div className="space-y-4 text-base text-[#5A4E52] leading-relaxed">
                <p>
                  Zobo is a beloved West African drink made from dried hibiscus flowers known for its vibrant ruby color and tangy refreshing taste. GC ZOBO is our modern take—bringing authentic heritage and refined packaging together.
                </p>
                <p>
                  Every bottle carries our official burgundy and gold seal, crafted with filtered water, dried hibiscus calyces, red apple juice concentrate, red grape juice concentrate, date paste, and natural spices—with 0g added sugar.
                </p>
              </div>
              <div className="mt-8 flex flex-wrap items-center gap-5">
                <button
                  type="button"
                  onClick={() => navigate('/about')}
                  className="inline-flex items-center gap-2 text-sm font-semibold text-[#4B1028] hover:text-[#641B35] underline decoration-[#C6A15B] underline-offset-4 cursor-pointer"
                >
                  <span>Read About GC ZOBO</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={() => navigate('/products')}
                  className="inline-flex items-center gap-2 text-sm font-semibold text-[#173D2B] hover:text-[#4B1028] underline decoration-[#C6A15B] underline-offset-4 cursor-pointer"
                >
                  <span>Shop Bottled Range</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* C. FEATURED PRODUCTS + 200ml / 350ml / 500ml COMPARISON */}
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
                Branded Bottles &amp; Serving Presentations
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

          {/* Official Bottle Size Visual Comparison Card */}
          <div className="mb-12 bg-[#4B1028] text-[#F8F4EB] border-2 border-[#C6A15B] rounded-xl overflow-hidden grid grid-cols-1 lg:grid-cols-12 items-stretch">
            <div className="lg:col-span-6 aspect-[4/3] lg:aspect-auto bg-[#330819]">
              <SafeImage
                src="/src/assets/images/zobo_bottle_lineup_1795852165506.jpg"
                alt="GC ZOBO 200ml, 350ml, and 500ml sealed branded bottles side by side"
                fallbackTitle="200ml · 350ml · 500ml Bottle Lineup"
                className="w-full h-full object-cover"
              />
            </div>
            <div className="lg:col-span-6 p-7 sm:p-9 flex flex-col justify-center">
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#E3C98F] mb-2">
                Official Bottle Size Comparison (ZAR)
              </p>
              <h3 className="font-display text-3xl font-semibold text-white mb-4">
                Three Sizes. One Signature Infusion.
              </h3>
              <p className="text-sm text-[#F8F4EB]/85 leading-relaxed mb-6">
                Every GC ZOBO bottle carries our official label and is available across three convenient chilled bottle sizes.
              </p>
              <div className="grid grid-cols-3 gap-3 tabular-nums mb-6">
                <div className="p-3.5 rounded-lg bg-[#641B35] border border-[#C6A15B]/55 text-center">
                  <span className="block text-xs text-[#E3C98F]">200ml</span>
                  <span className="block text-lg font-bold text-white mt-0.5">R20.00</span>
                </div>
                <div className="p-3.5 rounded-lg bg-[#641B35] border border-[#C6A15B]/55 text-center">
                  <span className="block text-xs text-[#E3C98F]">350ml</span>
                  <span className="block text-lg font-bold text-white mt-0.5">R30.00</span>
                </div>
                <div className="p-3.5 rounded-lg bg-[#641B35] border border-[#C6A15B]/55 text-center">
                  <span className="block text-xs text-[#E3C98F]">500ml</span>
                  <span className="block text-lg font-bold text-white mt-0.5">R50.00</span>
                </div>
              </div>
              <button
                type="button"
                onClick={() => navigate('/products')}
                className="w-fit inline-flex items-center gap-2 px-6 py-3 text-xs font-semibold uppercase tracking-[0.12em] text-[#4B1028] bg-[#E3C98F] hover:bg-[#C6A15B] rounded-md transition-colors cursor-pointer"
              >
                <span>Choose Your Bottles</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
            {featuredProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </div>
      </section>

      {/* D. PROMOTIONAL VIDEO REELS */}
      <VideoAdsSection />

      {/* E. WHY CHOOSE GC ZOBO? */}
      <section id="why-gc-zobo" className="bg-white border-b border-[#E4DAC8] scroll-mt-20">
        <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-10 py-16 lg:py-24">
          <div className="max-w-2xl mb-12">
            <div className="flex items-center gap-3 mb-3">
              <span className="h-[1px] w-7 bg-[#C6A15B]" aria-hidden="true" />
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#173D2B]">
                Goodness In Every Sip
              </p>
            </div>
            <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-semibold text-[#4B1028] leading-[1.12]">
              Why Choose GC ZOBO?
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
                  Stay Refreshed Naturally
                </span>
                <h3 className="font-display text-2xl font-semibold text-white mb-3 leading-snug">
                  Order Directly on WhatsApp
                </h3>
                <p className="text-sm text-[#F8F4EB]/85 leading-relaxed mb-6">
                  Select 200ml (R20.00), 350ml (R30.00), or 500ml (R50.00) bottles and send your order directly to {brandConfig.whatsapp.displayNumber}.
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

      {/* F. BRAND STORY */}
      <section className="bg-[#EFE8DA] border-b border-[#E4DAC8]">
        <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-10 py-16 lg:py-24">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-stretch">
            <div className="lg:col-span-6 flex flex-col justify-center">
              <div className="flex items-center gap-3 mb-3">
                <span className="h-[1px] w-7 bg-[#C6A15B]" aria-hidden="true" />
                <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#4B1028]">
                  The Story of Zobo
                </p>
              </div>
              <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-semibold text-[#4B1028] leading-[1.1] mb-6">
                ROOTED IN AFRICAN CULTURE. CREATED FOR EVERYONE.
              </h2>
              <div className="space-y-4 text-base text-[#5A4E52] leading-relaxed">
                <p>
                  Zobo is a beloved West African drink made from dried hibiscus flowers known for its vibrant ruby color and tangy refreshing taste. Across family meals, celebrations, and welcoming tables, it stands as a cherished expression of hospitality.
                </p>
                <p>
                  GC ZOBO is our modern take—combining dried hibiscus calyces with red apple and red grape concentrates, date paste, and natural spices in refined bottles ready for modern tables everywhere.
                </p>
              </div>

              <ul className="mt-7 space-y-2.5 text-sm text-[#1E171A]">
                <li className="flex items-center gap-2.5">
                  <Check className="w-4 h-4 text-[#173D2B] shrink-0" />
                  <span>0g Added Sugar — 100% fruit-sweetened</span>
                </li>
                <li className="flex items-center gap-2.5">
                  <Check className="w-4 h-4 text-[#173D2B] shrink-0" />
                  <span>100% Vegan &amp; Gluten-Free botanical infusion</span>
                </li>
                <li className="flex items-center gap-2.5">
                  <Check className="w-4 h-4 text-[#173D2B] shrink-0" />
                  <span>Keep refrigerated — best served chilled over ice</span>
                </li>
              </ul>
            </div>

            <div className="lg:col-span-6">
              <div className="h-full min-h-[320px] rounded-xl overflow-hidden bg-white border border-[#C6A15B]/60">
                <SafeImage
                  src="/src/assets/images/zobo_lifestyle_serve_1795852167631.jpg"
                  alt="Sealed GC ZOBO branded bottles and gold-branded crystal glass styled with hibiscus blossoms, apples, dark grapes, and dates"
                  fallbackTitle="GC ZOBO Collection & Botanicals"
                  className="w-full h-full lg:h-full object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* G. PRODUCT GALLERY PREVIEW */}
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
                Branded Bottles, Glasses &amp; Lifestyle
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

      {/* H. CUSTOMER REVIEWS (VERIFIED INVITATION) */}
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

      {/* I. LUXURY CALL TO ACTION */}
      <section className="bg-gradient-to-r from-[#4B1028] via-[#641B35] to-[#4B1028] text-[#F8F4EB]">
        <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-10 py-16 lg:py-24 text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#E3C98F] mb-3">
            Stay Refreshed Naturally
          </p>
          <h2 className="font-display text-3xl sm:text-5xl font-semibold text-white mb-5">
            READY TO EXPERIENCE GC ZOBO?
          </h2>
          <p className="text-base text-[#F8F4EB]/90 max-w-xl mx-auto mb-9 leading-relaxed">
            Order chilled 200ml (R20.00), 350ml (R30.00), and 500ml (R50.00) bottles of GC ZOBO directly on WhatsApp.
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
