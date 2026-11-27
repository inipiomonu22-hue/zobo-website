import React, { useEffect, useMemo, useState } from 'react';
import { ChevronLeft, ChevronRight, Maximize2, X } from 'lucide-react';
import { SafeImage } from '../components/SafeImage';
import { usePageMeta } from '../context/RouterContext';
import { GALLERY_ITEMS } from '../data/products';

type GalleryFilter = 'All' | 'Glass Servings' | 'Bottles & Carafes' | 'Botanicals & Pouring';

const GALLERY_FILTERS: GalleryFilter[] = [
  'All',
  'Glass Servings',
  'Bottles & Carafes',
  'Botanicals & Pouring',
];

export const GalleryPage: React.FC = () => {
  usePageMeta(
    'Gallery – GC ZOBO Hibiscus Beverage Photography',
    'View hibiscus flowers, chilled Zobo glass servings, pouring scenes, and bottle presentation from GC ZOBO.'
  );

  const [activeFilter, setActiveFilter] = useState<GalleryFilter>('All');
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const filteredItems = useMemo(() => {
    if (activeFilter === 'All') return GALLERY_ITEMS;
    return GALLERY_ITEMS.filter((item) => item.category === activeFilter);
  }, [activeFilter]);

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
              Visual Gallery
            </p>
          </div>
          <h1 className="font-display text-4xl sm:text-5xl font-semibold text-white leading-tight mb-4">
            Hibiscus Colour, Craft &amp; Presentation
          </h1>
          <p className="text-base text-[#F8F4EB]/90 max-w-2xl leading-relaxed">
            Explore chilled hibiscus glass servings, botanical calyces, pouring scenes, and bottle styling celebrating the refined look of GC ZOBO.
          </p>
        </div>
      </section>

      {/* Filter Bar & Responsive Image Grid */}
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

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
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
