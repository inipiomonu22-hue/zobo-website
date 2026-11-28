import React from 'react';
import { MessageCircle, Play } from 'lucide-react';
import { brandConfig } from '../config/brandConfig';
import { VIDEO_ADS } from '../data/products';
import { buildWhatsAppUrl } from '../utils/whatsapp';

export const VideoAdsSection: React.FC = () => {
  const orderNowUrl = buildWhatsAppUrl(brandConfig.whatsapp.heroOrderMessage);

  return (
    <section className="bg-[#4B1028] text-[#F8F4EB] border-b-2 border-[#C6A15B]">
      <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-10 py-16 lg:py-22">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
          <div>
            <div className="flex items-center gap-3 mb-2">
              <span className="h-[1px] w-7 bg-[#C6A15B]" aria-hidden="true" />
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#E3C98F]">
                Motion Showcase · Commercial Reels
              </p>
            </div>
            <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-semibold text-white">
              Watch GC ZOBO in Motion
            </h2>
          </div>

          <a
            href={orderNowUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.12em] text-[#4B1028] bg-[#E3C98F] hover:bg-[#C6A15B] rounded-md transition-colors whitespace-nowrap shrink-0 w-fit"
          >
            <MessageCircle className="w-4 h-4" />
            <span>Order on WhatsApp</span>
          </a>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-7">
          {VIDEO_ADS.map((ad) => (
            <article
              key={ad.id}
              className="bg-[#330819] border border-[#C6A15B]/60 rounded-xl overflow-hidden flex flex-col"
            >
              <div className="relative aspect-video bg-black border-b border-[#C6A15B]/40">
                <video
                  controls
                  playsInline
                  muted
                  loop
                  preload="metadata"
                  poster={ad.posterSrc}
                  aria-label={ad.title}
                  className="w-full h-full object-cover"
                >
                  <source src={ad.videoSrc} type="video/mp4" />
                  Your browser does not support HTML5 video playback.
                </video>
              </div>
              <div className="p-5 flex-1 flex flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between gap-2 text-xs text-[#E3C98F] mb-1.5">
                    <span className="inline-flex items-center gap-1.5 font-medium">
                      <Play className="w-3 h-3" />
                      <span>{ad.durationLabel}</span>
                    </span>
                    <span className="text-[#F8F4EB]/70">{ad.subtitle}</span>
                  </div>
                  <h3 className="font-display text-2xl font-semibold text-white mb-2">
                    {ad.title}
                  </h3>
                  <p className="text-sm text-[#F8F4EB]/80 leading-relaxed">
                    {ad.caption}
                  </p>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};
