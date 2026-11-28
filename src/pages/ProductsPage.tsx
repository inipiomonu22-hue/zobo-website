import React, { useMemo, useState } from 'react';
import { Search, SlidersHorizontal, X } from 'lucide-react';
import { ProductCard } from '../components/ProductCard';
import { SafeImage } from '../components/SafeImage';
import { OFFICIAL_BOTTLE_TIERS } from '../config/brandConfig';
import { usePageMeta } from '../context/RouterContext';
import { PRODUCTS } from '../data/products';
import type { ProductCategory } from '../types';
import { formatPrice } from '../utils/whatsapp';

type CategoryFilter = 'All' | ProductCategory;
type SortOption = 'featured' | 'name-asc';

const CATEGORIES: CategoryFilter[] = [
  'All',
  'Classic Hibiscus',
  'Botanical & Citrus',
  'Spiced Infusions',
  'Reserve Collection',
];

export const ProductsPage: React.FC = () => {
  usePageMeta(
    'Our Products – GC ZOBO Branded Bottles & ZAR Pricing',
    'Browse GC ZOBO branded bottles in 200ml (R20.00), 350ml (R30.00), and 500ml (R50.00). Add to cart or order directly via WhatsApp.'
  );

  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<CategoryFilter>('All');
  const [sortBy, setSortBy] = useState<SortOption>('featured');

  const filteredProducts = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();

    const matched = PRODUCTS.filter((product) => {
      const matchesCategory =
        selectedCategory === 'All' || product.category === selectedCategory;
      const matchesSearch =
        !q ||
        product.name.toLowerCase().includes(q) ||
        product.shortDescription.toLowerCase().includes(q) ||
        product.flavourNotes.toLowerCase().includes(q) ||
        product.category.toLowerCase().includes(q);
      return matchesCategory && matchesSearch;
    });

    if (sortBy === 'name-asc') {
      return [...matched].sort((a, b) => a.name.localeCompare(b.name));
    }
    return matched;
  }, [searchQuery, selectedCategory, sortBy]);

  return (
    <div className="bg-[#F8F4EB] min-h-[70vh]">
      {/* Deep Maroon Header Band with Bottle Lineup Comparison */}
      <section className="bg-[#4B1028] text-[#F8F4EB] border-b-2 border-[#C6A15B]">
        <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-10 py-12 lg:py-16">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-7">
              <div className="flex items-center gap-3 mb-2">
                <span className="h-[1px] w-7 bg-[#C6A15B]" aria-hidden="true" />
                <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#E3C98F]">
                  GC ZOBO Catalogue
                </p>
              </div>
              <h1 className="font-display text-4xl sm:text-5xl font-semibold text-white leading-tight mb-4">
                Official Branded Bottles &amp; Blends
              </h1>
              <p className="text-base text-[#F8F4EB]/90 max-w-2xl leading-relaxed mb-7">
                Every bottle carries the official GC ZOBO burgundy and gold label. Select your preferred bottle size to add to your cart or order directly via WhatsApp.
              </p>

              {/* Fixed Official Bottle Tier Summary */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5 max-w-2xl">
                <div className="p-4 bg-[#641B35] border border-[#C6A15B]/65 rounded-lg flex items-center justify-between">
                  <span className="text-sm font-medium text-[#F8F4EB]">200ml bottle</span>
                  <span className="text-lg font-bold tabular-nums text-[#E3C98F]">
                    {formatPrice(OFFICIAL_BOTTLE_TIERS.SMALL_200ML.price)}
                  </span>
                </div>
                <div className="p-4 bg-[#641B35] border border-[#C6A15B]/65 rounded-lg flex items-center justify-between">
                  <span className="text-sm font-medium text-[#F8F4EB]">350ml bottle</span>
                  <span className="text-lg font-bold tabular-nums text-[#E3C98F]">
                    {formatPrice(OFFICIAL_BOTTLE_TIERS.MEDIUM_350ML.price)}
                  </span>
                </div>
                <div className="p-4 bg-[#641B35] border border-[#C6A15B]/65 rounded-lg flex items-center justify-between">
                  <span className="text-sm font-medium text-[#F8F4EB]">500ml bottle</span>
                  <span className="text-lg font-bold tabular-nums text-[#E3C98F]">
                    {formatPrice(OFFICIAL_BOTTLE_TIERS.LARGE_500ML.price)}
                  </span>
                </div>
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="aspect-[4/3] rounded-xl overflow-hidden border border-[#C6A15B]/75 bg-[#330819] shadow-lg">
                <SafeImage
                  src="/src/assets/images/zobo_bottle_lineup_1795852165506.jpg"
                  alt="GC ZOBO 200ml, 350ml, and 500ml sealed branded bottles side by side"
                  loading="eager"
                  fallbackTitle="200ml · 350ml · 500ml GC ZOBO Bottles"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Search & Filters Toolbar */}
      <section className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-10 pt-8 pb-4">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 pb-6 border-b border-[#E4DAC8]">
          {/* Category Filter Tabs */}
          <div
            role="tablist"
            aria-label="Filter beverages by category"
            className="flex flex-wrap items-center gap-1.5 p-1.5 bg-[#EFE8DA] border border-[#E4DAC8] rounded-lg"
          >
            {CATEGORIES.map((category) => {
              const active = selectedCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setSelectedCategory(category)}
                  className={`px-3.5 py-2 text-xs font-semibold rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    active
                      ? 'bg-[#4B1028] text-[#E3C98F] shadow-sm'
                      : 'text-[#5A4E52] hover:text-[#4B1028]'
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>

          {/* Search & Sort Controls */}
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
            <div className="relative">
              <Search className="w-4 h-4 text-[#5A4E52] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search blends or flavours..."
                aria-label="Search GC ZOBO products"
                className="w-full sm:w-64 pl-9 pr-8 py-2 text-sm bg-white border border-[#E4DAC8] rounded-md text-[#1E171A] placeholder:text-[#8E7F84] focus:outline-none focus:ring-2 focus:ring-[#C6A15B]"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery('')}
                  aria-label="Clear search"
                  className="absolute right-2.5 top-1/2 -translate-y-1/2 text-[#5A4E52] hover:text-[#4B1028] cursor-pointer"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              )}
            </div>

            <div className="flex items-center gap-2">
              <SlidersHorizontal className="w-4 h-4 text-[#4B1028] shrink-0" />
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value as SortOption)}
                aria-label="Sort products"
                className="py-2 pl-3 pr-8 text-sm bg-white border border-[#E4DAC8] rounded-md text-[#1E171A] focus:outline-none focus:ring-2 focus:ring-[#C6A15B]"
              >
                <option value="featured">Featured Collection</option>
                <option value="name-asc">Alphabetical (A–Z)</option>
              </select>
            </div>
          </div>
        </div>
      </section>

      {/* Product Grid */}
      <section className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-10 py-8 pb-20">
        {filteredProducts.length === 0 ? (
          <div className="p-12 text-center bg-white border border-[#E4DAC8] rounded-xl">
            <h2 className="font-display text-2xl font-semibold text-[#4B1028] mb-2">
              No matching beverages found
            </h2>
            <p className="text-sm text-[#5A4E52] mb-6">
              Try adjusting your search keywords or selecting a different category.
            </p>
            <button
              type="button"
              onClick={() => {
                setSearchQuery('');
                setSelectedCategory('All');
              }}
              className="px-5 py-2.5 text-xs font-semibold uppercase tracking-wider text-[#F8F4EB] bg-[#4B1028] hover:bg-[#641B35] border border-[#C6A15B] rounded-md transition-colors cursor-pointer"
            >
              Reset Filters
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
            {filteredProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        )}
      </section>
    </div>
  );
};
