import React from 'react';
import { ArrowRight, MessageCircle } from 'lucide-react';
import { SafeImage } from '../components/SafeImage';
import { brandConfig } from '../config/brandConfig';
import { usePageMeta, useRouter } from '../context/RouterContext';
import { buildWhatsAppUrl } from '../utils/whatsapp';

export const AboutPage: React.FC = () => {
  const { navigate } = useRouter();
  const whatsappUrl = buildWhatsAppUrl(brandConfig.whatsapp.generalEnquiryMessage);

  usePageMeta(
    'About GC ZOBO – Official Brand Story & Hibiscus Fruit Infusion',
    'Learn about GC ZOBO, the story of West African Zobo, our fruit-sweetened hibiscus recipe, and our official brand presentation.'
  );

  return (
    <div className="bg-[#F8F4EB]">
      {/* Page Header */}
      <section className="border-b-2 border-[#C6A15B] bg-[#4B1028] text-[#F8F4EB]">
        <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-10 py-14 lg:py-20">
          <div className="flex items-center gap-3 mb-3">
            <span className="h-[1px] w-7 bg-[#C6A15B]" aria-hidden="true" />
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#E3C98F]">
              About GC ZOBO
            </p>
          </div>
          <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-semibold text-white leading-[1.08] max-w-3xl mb-6">
            Premium Hibiscus Fruit Infusion Rooted in Heritage
          </h1>
          <p className="text-base sm:text-lg text-[#F8F4EB]/90 leading-relaxed max-w-2xl">
            Zobo is a beloved West African drink made from dried hibiscus flowers known for its vibrant ruby color and tangy refreshing taste. GC ZOBO is our modern take.
          </p>
        </div>
      </section>

      {/* Official Sticker & Ingredients Breakdown */}
      <section className="border-b border-[#E4DAC8]">
        <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-10 py-16 lg:py-20">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-stretch">
            <div className="lg:col-span-6">
              <div className="h-full rounded-xl overflow-hidden bg-[#4B1028] border-2 border-[#C6A15B]">
                <SafeImage
                  src={brandConfig.officialStickerPath}
                  alt="Official GC ZOBO brand sticker artwork displaying brand logo, story of Zobo, and ingredients"
                  fallbackTitle="Official GC ZOBO Brand Label"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>

            <div className="lg:col-span-6 flex flex-col justify-center">
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#173D2B] mb-3">
                What Goes Inside
              </p>
              <h2 className="font-display text-3xl sm:text-4xl font-semibold text-[#4B1028] mb-5">
                Pure Ingredients &amp; Fruit Sweetness
              </h2>
              <div className="space-y-4 text-base text-[#5A4E52] leading-relaxed">
                <p>
                  Every bottle of GC ZOBO begins with carefully steeped dried hibiscus calyces (<em>Hibiscus sabdariffa</em>) paired with real fruit concentrates for natural sweetness and depth—meaning <strong className="text-[#4B1028]">0g added sugar</strong>.
                </p>
                <div className="p-5 bg-white border border-[#C6A15B]/55 rounded-xl">
                  <h3 className="text-xs font-semibold uppercase tracking-[0.14em] text-[#4B1028] mb-2">
                    Ingredients (As Printed on Official Label)
                  </h3>
                  <p className="text-sm text-[#1E171A] leading-relaxed">
                    Filtered Water · Dried Hibiscus Calyces · Red Apple Juice Concentrate · Red Grape Juice Concentrate · Date Paste · Natural Spices
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Lifestyle & Presentation */}
      <section className="bg-white border-b border-[#E4DAC8]">
        <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-10 py-16 lg:py-20">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-stretch">
            <div className="lg:col-span-6 flex flex-col justify-center order-2 lg:order-1">
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#4B1028] mb-3">
                Heritage &amp; Philosophy
              </p>
              <h2 className="font-display text-3xl sm:text-4xl font-semibold text-[#4B1028] mb-5">
                Stay Refreshed Naturally
              </h2>
              <div className="space-y-4 text-base text-[#5A4E52] leading-relaxed">
                <p>
                  For generations, Zobo has brought people together around welcoming tables and celebratory gatherings. GC ZOBO carries that heritage forward in chilled clear-glass bottles dressed in our distinctive burgundy and gold emblem.
                </p>
                <p>
                  100% vegan and gluten-free, our hibiscus fruit infusion is crafted to be kept refrigerated and poured crisp over ice—delivering goodness in every sip.
                </p>
              </div>
            </div>

            <div className="lg:col-span-6 order-1 lg:order-2">
              <div className="h-full min-h-[300px] rounded-xl overflow-hidden bg-[#F8F4EB] border border-[#C6A15B]/55">
                <SafeImage
                  src="/src/assets/images/zobo_lifestyle_serve_1795852167631.jpg"
                  alt="GC ZOBO sealed branded bottles beside a filled gold-branded crystal glass with fresh red apples, dark grapes, dates, and crimson hibiscus blossoms"
                  fallbackTitle="GC ZOBO Natural Fruit & Hibiscus Lifestyle"
                  className="w-full h-full lg:h-full object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Three Commitment Pillars */}
      <section className="border-b border-[#E4DAC8]">
        <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-10 py-16 lg:py-20">
          <h2 className="font-display text-3xl sm:text-4xl font-semibold text-[#4B1028] mb-10">
            Goodness In Every Sip
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="p-7 bg-white border border-[#E4DAC8] hover:border-[#C6A15B] rounded-xl transition-colors">
              <span className="block font-display text-2xl font-semibold text-[#A6823E] mb-3">01.</span>
              <h3 className="font-display text-2xl font-semibold text-[#4B1028] mb-2.5">
                0g Added Sugar
              </h3>
              <p className="text-sm text-[#5A4E52] leading-relaxed">
                100% fruit-sweetened using red apple juice concentrate, red grape juice concentrate, and natural date paste.
              </p>
            </div>

            <div className="p-7 bg-white border border-[#E4DAC8] hover:border-[#C6A15B] rounded-xl transition-colors">
              <span className="block font-display text-2xl font-semibold text-[#A6823E] mb-3">02.</span>
              <h3 className="font-display text-2xl font-semibold text-[#4B1028] mb-2.5">
                100% Vegan &amp; Gluten-Free
              </h3>
              <p className="text-sm text-[#5A4E52] leading-relaxed">
                Plant-based and naturally rich in hibiscus antioxidants, crafted cleanly with filtered water and natural spices.
              </p>
            </div>

            <div className="p-7 bg-[#173D2B] text-[#F8F4EB] border border-[#C6A15B]/70 rounded-xl">
              <span className="block font-display text-2xl font-semibold text-[#E3C98F] mb-3">03.</span>
              <h3 className="font-display text-2xl font-semibold text-white mb-2.5">
                Keep Refrigerated
              </h3>
              <p className="text-sm text-[#F8F4EB]/85 leading-relaxed">
                Best served thoroughly chilled over ice. Order 200ml (R20.00), 350ml (R30.00), or 500ml (R50.00) bottles via WhatsApp.
              </p>
            </div>
          </div>

          <div className="mt-12 flex flex-wrap items-center gap-4">
            <button
              type="button"
              onClick={() => navigate('/products')}
              className="inline-flex items-center gap-2 px-6 py-3 text-xs font-semibold uppercase tracking-[0.12em] text-[#F8F4EB] bg-[#4B1028] hover:bg-[#641B35] border border-[#C6A15B] rounded-md transition-colors cursor-pointer"
            >
              <span>Explore Our Products</span>
              <ArrowRight className="w-4 h-4 text-[#E3C98F]" />
            </button>
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-6 py-3 text-xs font-semibold uppercase tracking-[0.12em] text-[#F8F4EB] bg-[#173D2B] hover:bg-[#112E20] border border-[#C6A15B] rounded-md transition-colors"
            >
              <MessageCircle className="w-4 h-4 text-[#E3C98F]" />
              <span>Chat on WhatsApp</span>
            </a>
          </div>
        </div>
      </section>
    </div>
  );
};
