import React, { useEffect, useMemo, useState } from 'react';
import { ChevronLeft, ChevronRight, Maximize2, Play, X } from 'lucide-react';
import { SafeImage } from '../components/SafeImage';
import { usePageMeta } from '../context/RouterContext';
import { GALLERY_ITEMS, VIDEO_ADS } from '../data/products';

type GalleryFilter = 'All' | 'Bottles & Lineup' | 'Glass Servings' | 'Lifestyle & Fruit' | 'Video Ads';

const GALLERY_FILTERS: GalleryFilter[] = [
  'All',
  'Bottles & Lineup',
  'Glass Servings',
  'Lifestyle & Fruit',
  'Video Ads',
];

export const GalleryPage: React.FC = () => {
  usePageMeta(
    'Gallery & Video Ads – GC ZOBO Hibiscus Beverage Photography',
    'View official GC ZOBO branded bottles, logo-etched glass servings, lifestyle photography, and promotional video reels.'
  );

  const [activeFilter, setActiveFilter] = useState<GalleryFilter>('All');
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const filteredItems = useMemo(() => {
    if (activeFilter === 'Video Ads') return [];
    if (activeFilter === 'All') return GALLERY_ITEMS;
    return GALLERY_ITEMS.filter((item) => item.category === activeFilter);
  }, [activeFilter]);

  const showVideos = activeFilter === 'All' || activeFilter === 'Video Ads';

  useEffect(() => {
    if (lightboxIndex === null) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setLightboxIndex(null);
      } else if (e.key === 'ArrowRight') {
        setLightboxIndex((prev) =>
          prev === null ? null : (prev + 1) % filteredItems.length
        );
      } else if (e.key === 'ArrowLeft') {
        setLightboxIndex((prev) =>
          prev === null ? null : (prev - 1 + filteredItems.length) % filteredItems.length
        );
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [lightboxIndex, filteredItems.length]);

  const activeLightboxItem =
    lightboxIndex !== null ? filteredItems[lightboxIndex] ?? null : null;

  return (
    <div className="bg-[#F8F4EB] min-h-[70vh]">
      {/* Page Header */}
      <section className="bg-[#4B1028] text-[#F8F4EB] border-b-2 border-[#C6A15B]">
        <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-10 py-12 lg:py-16">
          <div className="flex items-center gap-3 mb-2">
            <span className="h-[1px] w-7 bg-[#C6A15B]" aria-hidden="true" />
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#E3C98F]">
              Visual Gallery &amp; Video Ads
            </p>
          </div>
          <h1 className="font-display text-4xl sm:text-5xl font-semibold text-white leading-tight mb-4">
            Branded Photography &amp; Motion Reels
          </h1>
          <p className="text-base text-[#F8F4EB]/90 max-w-2xl leading-relaxed">
            Explore official GC ZOBO branded bottles, gold-branded glass servings, fruit styling, and promotional short video ads.
          </p>
        </div>
      </section>

      {/* Filter Bar & Responsive Image/Video Grid */}
      <section className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-10 py-10 pb-20">
        <div className="flex flex-wrap items-center gap-1.5 p-1.5 bg-[#EFE8DA] border border-[#E4DAC8] rounded-lg w-fit mb-9">
          {GALLERY_FILTERS.map((filter) => {
            const active = activeFilter === filter;
            return (
              <button
                key={filter}
                type="button"
                onClick={() => {
                  setActiveFilter(filter);
                  setLightboxIndex(null);
                }}
                className={`px-4 py-2 text-xs font-semibold rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  active
                    ? 'bg-[#4B1028] text-[#E3C98F] shadow-sm'
                    : 'text-[#5A4E52] hover:text-[#4B1028]'
                }`}
              >
                {filter}
              </button>
            );
          })}
        </div>

        {/* Branded Photography Grid */}
        {filteredItems.length > 0 && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7 mb-14">
            {filteredItems.map((item, idx) => (
              <figure
                key={item.id}
                className="group bg-white border border-[#E4DAC8] hover:border-[#C6A15B] rounded-xl overflow-hidden flex flex-col transition-colors"
              >
                <button
                  type="button"
                  onClick={() => setLightboxIndex(idx)}
                  aria-label={`View larger photo: ${item.title}`}
                  className="relative aspect-[4/3] w-full overflow-hidden bg-[#EFE8DA] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C6A15B] cursor-pointer"
                >
                  <SafeImage
                    src={item.src}
                    alt={item.alt}
                    fallbackTitle={item.title}
                    className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                  />
                  <span className="absolute bottom-3 right-3 w-9 h-9 rounded-full bg-[#4B1028]/85 border border-[#C6A15B] text-[#E3C98F] flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-200">
                    <Maximize2 className="w-4 h-4" />
                  </span>
                </button>
                <figcaption className="p-5 flex-1 flex flex-col justify-between">
                  <div>
                    <p className="text-xs font-semibold text-[#173D2B] mb-1">
                      {item.category}
                    </p>
                    <h2 className="font-display text-2xl font-semibold text-[#4B1028] mb-1.5">
                      {item.title}
                    </h2>
                    <p className="text-sm text-[#5A4E52] leading-relaxed">
                      {item.caption}
                    </p>
                  </div>
                </figcaption>
              </figure>
            ))}
          </div>
        )}

        {/* Short Promotional Video Ads */}
        {showVideos && (
          <div>
            <div className="mb-7">
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#173D2B] mb-2">
                Promotional Video Ads
              </p>
              <h2 className="font-display text-3xl font-semibold text-[#4B1028]">
                GC ZOBO Short Commercial Reels
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-7">
              {VIDEO_ADS.map((ad) => (
                <article
                  key={ad.id}
                  className="bg-[#4B1028] text-[#F8F4EB] border border-[#C6A15B]/70 rounded-xl overflow-hidden flex flex-col"
                >
                  <div className="aspect-video bg-black border-b border-[#C6A15B]/45">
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
                  <div className="p-5">
                    <div className="flex items-center justify-between gap-2 text-xs text-[#E3C98F] mb-1.5">
                      <span className="inline-flex items-center gap-1.5 font-medium">
                        <Play className="w-3 h-3" />
                        <span>{ad.durationLabel}</span>
                      </span>
                      <span className="text-[#F8F4EB]/75">{ad.subtitle}</span>
                    </div>
                    <h3 className="font-display text-2xl font-semibold text-white mb-1.5">
                      {ad.title}
                    </h3>
                    <p className="text-sm text-[#F8F4EB]/85 leading-relaxed">
                      {ad.caption}
                    </p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        )}
      </section>

      {/* Lightbox Modal */}
      {activeLightboxItem && lightboxIndex !== null && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={activeLightboxItem.title}
          className="fixed inset-0 z-50 bg-[#330819]/94 flex items-center justify-center p-4 sm:p-8"
        >
          <button
            type="button"
            onClick={() => setLightboxIndex(null)}
            aria-label="Close image viewer"
            className="absolute top-5 right-5 w-11 h-11 rounded-full bg-[#4B1028] border border-[#C6A15B] text-[#E3C98F] hover:text-white flex items-center justify-center transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>

          {filteredItems.length > 1 && (
            <>
              <button
                type="button"
                onClick={() =>
                  setLightboxIndex(
                    (lightboxIndex - 1 + filteredItems.length) % filteredItems.length
                  )
                }
                aria-label="Previous image"
                className="absolute left-3 sm:left-6 top-1/2 -translate-y-1/2 w-11 h-11 rounded-full bg-[#4B1028] border border-[#C6A15B] text-[#E3C98F] hover:text-white flex items-center justify-center transition-colors cursor-pointer"
              >
                <ChevronLeft className="w-6 h-6" />
              </button>
              <button
                type="button"
                onClick={() =>
                  setLightboxIndex((lightboxIndex + 1) % filteredItems.length)
                }
                aria-label="Next image"
                className="absolute right-3 sm:right-6 top-1/2 -translate-y-1/2 w-11 h-11 rounded-full bg-[#4B1028] border border-[#C6A15B] text-[#E3C98F] hover:text-white flex items-center justify-center transition-colors cursor-pointer"
              >
                <ChevronRight className="w-6 h-6" />
              </button>
            </>
          )}

          <div className="max-w-4xl w-full flex flex-col items-center">
            <div className="w-full max-h-[75vh] aspect-[4/3] rounded-lg overflow-hidden bg-[#1E171A] border border-[#C6A15B]/60">
              <SafeImage
                src={activeLightboxItem.src}
                alt={activeLightboxItem.alt}
                loading="eager"
                className="w-full h-full object-contain"
              />
            </div>
            <div className="mt-4 text-center text-white max-w-xl">
              <p className="font-display text-2xl font-semibold text-[#E3C98F]">
                {activeLightboxItem.title}
              </p>
              <p className="text-sm text-[#F8F4EB]/85 mt-1">
                {activeLightboxItem.caption}
              </p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
