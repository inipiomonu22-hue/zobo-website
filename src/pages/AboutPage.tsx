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
    'About GC ZOBO – Hibiscus Flower Juice & African Heritage',
    'Learn about GC ZOBO, what hibiscus flower juice (Zobo) is, its rich African beverage heritage, and our commitment to taste and presentation.'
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
            Bringing the Vibrant Tradition of Zobo to a Modern Table
          </h1>
          <p className="text-base sm:text-lg text-[#F8F4EB]/90 leading-relaxed max-w-2xl">
            GC ZOBO is a dedicated beverage brand centred on hibiscus flower juice—popularly known as Zobo—combining cultural authenticity with clean, contemporary presentation.
          </p>
        </div>
      </section>

      {/* What is Hibiscus Flower Juice */}
      <section className="border-b border-[#E4DAC8]">
        <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-10 py-16 lg:py-20">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-stretch">
            <div className="lg:col-span-6">
              <div className="h-full min-h-[300px] rounded-xl overflow-hidden bg-white border border-[#C6A15B]/55">
                <SafeImage
                  src="/src/assets/images/story_hibiscus_harvest_1795815591681.jpg"
                  alt="Sun-dried crimson hibiscus calyces beside a glass pitcher of brewed Zobo juice"
                  fallbackTitle="Dried Hibiscus Calyces & Steeped Zobo"
                  className="w-full h-full lg:h-full object-cover"
                />
              </div>
            </div>

            <div className="lg:col-span-6 flex flex-col justify-center">
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#173D2B] mb-3">
                The Botanical Craft
              </p>
              <h2 className="font-display text-3xl sm:text-4xl font-semibold text-[#4B1028] mb-5">
                What Is Hibiscus Flower Juice?
              </h2>
              <div className="space-y-4 text-base text-[#5A4E52] leading-relaxed">
                <p>
                  Hibiscus flower juice is prepared by steeping the sun-dried crimson calyces of the <em className="italic">Hibiscus sabdariffa</em> plant in water. As the petals infuse, they release a jewel-bright ruby colour and a crisp, delightfully tart flavour profile often compared to tart berries or cranberry with a delicate floral lift.
                </p>
                <p>
                  Known affectionately as Zobo across Nigeria and West Africa—and celebrated under related names across the continent and diaspora—the drink is traditionally served thoroughly chilled, either pure or gently accented with complementary fruits and culinary aromatics.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* African Heritage & Brand Philosophy */}
      <section className="bg-white border-b border-[#E4DAC8]">
        <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-10 py-16 lg:py-20">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-stretch">
            <div className="lg:col-span-6 flex flex-col justify-center order-2 lg:order-1">
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#4B1028] mb-3">
                Heritage &amp; Philosophy
              </p>
              <h2 className="font-display text-3xl sm:text-4xl font-semibold text-[#4B1028] mb-5">
                African Beverage Heritage, International Poise
              </h2>
              <div className="space-y-4 text-base text-[#5A4E52] leading-relaxed">
                <p>
                  For generations, Zobo has been much more than a thirst quencher. It is poured at welcoming doorways, shared across family meals, and enjoyed at community celebrations—a vibrant symbol of generosity and warmth.
                </p>
                <p>
                  GC ZOBO exists to honour that tradition with care. Our brand philosophy focuses on three enduring commitments: preserving the bold sensory appeal of hibiscus flower juice, presenting it in refined modern bottles and glassware, and building a trustworthy experience for every customer.
                </p>
              </div>
            </div>

            <div className="lg:col-span-6 order-1 lg:order-2">
              <div className="h-full min-h-[300px] rounded-xl overflow-hidden bg-[#F8F4EB] border border-[#C6A15B]/55">
                <SafeImage
                  src="/src/assets/images/gallery_zobo_pour_1795815592266.jpg"
                  alt="Vibrant ruby hibiscus juice pouring from a glass pitcher into a chilled tumbler with ice"
                  fallbackTitle="GC ZOBO Chilled Pour"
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
            Our Commitment to Customer Experience
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="p-7 bg-white border border-[#E4DAC8] hover:border-[#C6A15B] rounded-xl transition-colors">
              <span className="block font-display text-2xl font-semibold text-[#A6823E] mb-3">01.</span>
              <h3 className="font-display text-2xl font-semibold text-[#4B1028] mb-2.5">
                Clarity &amp; Visual Appeal
              </h3>
              <p className="text-sm text-[#5A4E52] leading-relaxed">
                From deep crimson clarity to thoughtful bottle and glass presentation, GC ZOBO treats every serving as a visual and sensory highlight.
              </p>
            </div>

            <div className="p-7 bg-white border border-[#E4DAC8] hover:border-[#C6A15B] rounded-xl transition-colors">
              <span className="block font-display text-2xl font-semibold text-[#A6823E] mb-3">02.</span>
              <h3 className="font-display text-2xl font-semibold text-[#4B1028] mb-2.5">
                Transparent Bottle Sizing
              </h3>
              <p className="text-sm text-[#5A4E52] leading-relaxed">
                Clear, consistent South African Rand pricing across 200ml (R20.00), 350ml (R30.00), and 500ml (R50.00) bottles.
              </p>
            </div>

            <div className="p-7 bg-[#173D2B] text-[#F8F4EB] border border-[#C6A15B]/70 rounded-xl">
              <span className="block font-display text-2xl font-semibold text-[#E3C98F] mb-3">03.</span>
              <h3 className="font-display text-2xl font-semibold text-white mb-2.5">
                Direct WhatsApp Care
              </h3>
              <p className="text-sm text-[#F8F4EB]/85 leading-relaxed">
                Whether ordering for personal enjoyment or hosting an event, connect with us directly on WhatsApp ({brandConfig.whatsapp.displayNumber}).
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
