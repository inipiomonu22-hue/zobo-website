import React, { useState } from 'react';
import { ArrowRight, MessageCircle, ShoppingBag } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { useRouter } from '../context/RouterContext';
import type { Product } from '../types';
import { buildSingleProductWhatsAppUrl, formatPrice } from '../utils/whatsapp';
import { SafeImage } from './SafeImage';

interface ProductCardProps {
  product: Product;
}

export const ProductCard: React.FC<ProductCardProps> = ({ product }) => {
  const { navigate } = useRouter();
  const { addToCart } = useCart();

  // Default to 350ml bottle (index 1) or first available option
  const defaultIdx = product.options.length > 1 ? 1 : 0;
  const [selectedIdx, setSelectedIdx] = useState(defaultIdx);

  const selectedOption = product.options[selectedIdx] ?? product.options[0];
  const whatsappOrderUrl = selectedOption
    ? buildSingleProductWhatsAppUrl(product, selectedOption, 1)
    : '#';

  return (
    <article className="group flex flex-col bg-white border border-[#E4DAC8] hover:border-[#C6A15B] rounded-xl overflow-hidden transition-all duration-200 hover:-translate-y-0.5 hover:shadow-lg">
      {/* Product Photography (4:3) */}
      <a
        href={`/products/${product.slug}`}
        onClick={(e) => {
          e.preventDefault();
          navigate(`/products/${product.slug}`);
        }}
        className="relative block aspect-[4/3] w-full overflow-hidden bg-[#F8F4EB] border-b border-[#C6A15B]/25 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C6A15B]"
      >
        <SafeImage
          src={product.image}
          alt={product.imageAlt}
          fallbackTitle={product.name}
          className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
        />
      </a>

      {/* Uniform Card Content */}
      <div className="flex flex-col flex-1 p-6">
        <div className="flex items-center justify-between gap-2 text-xs text-[#5A4E52] mb-2">
          <span className="uppercase tracking-[0.12em] font-semibold text-[#173D2B]">
            {product.category}
          </span>
          <span className="text-[#A6823E] font-medium">Chilled Hibiscus</span>
        </div>

        <h3 className="font-display text-2xl font-semibold text-[#4B1028] leading-snug mb-2">
          <a
            href={`/products/${product.slug}`}
            onClick={(e) => {
              e.preventDefault();
              navigate(`/products/${product.slug}`);
            }}
            className="hover:text-[#641B35] transition-colors focus-visible:outline-none focus-visible:underline"
          >
            {product.name}
          </a>
        </h3>

        <p className="text-sm text-[#5A4E52] leading-relaxed line-clamp-2 mb-5 flex-1">
          {product.shortDescription}
        </p>

        {/* Interactive Bottle Size & ZAR Price Selector */}
        <div className="mb-5 pt-4 border-t border-[#E4DAC8]">
          <div className="flex items-center justify-between mb-2.5">
            <span className="text-xs font-medium text-[#5A4E52]">Select Bottle Size</span>
            {selectedOption && (
              <span className="text-lg font-bold tabular-nums text-[#4B1028]">
                {formatPrice(selectedOption.price)}
              </span>
            )}
          </div>

          <div className="grid grid-cols-3 gap-1.5" role="group" aria-label={`Bottle sizes for ${product.name}`}>
            {product.options.map((opt, idx) => {
              const active = idx === selectedIdx;
              const shortLabel = opt.size.replace(' bottle', '');
              return (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => setSelectedIdx(idx)}
                  aria-pressed={active}
                  className={`py-1.5 px-2 rounded-md text-center border transition-colors cursor-pointer ${
                    active
                      ? 'bg-[#4B1028] text-[#E3C98F] border-[#C6A15B]'
                      : 'bg-[#F8F4EB] text-[#1E171A] border-[#E4DAC8] hover:border-[#C6A15B]'
                  }`}
                >
                  <span className="block text-xs font-semibold whitespace-nowrap">{shortLabel}</span>
                  <span
                    className={`block text-[11px] tabular-nums ${
                      active ? 'text-[#F8F4EB]' : 'text-[#5A4E52]'
                    }`}
                  >
                    {formatPrice(opt.price)}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Actions: Details, Add to Cart, Direct WhatsApp Order */}
        <div className="space-y-2">
          <div className="grid grid-cols-2 gap-2">
            <button
              type="button"
              onClick={() => navigate(`/products/${product.slug}`)}
              className="inline-flex items-center justify-center gap-1.5 px-3 py-2.5 text-xs font-semibold uppercase tracking-wider text-[#4B1028] bg-[#F8F4EB] hover:bg-[#EFE8DA] border border-[#E4DAC8] rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <span>Details</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>

            {selectedOption && (
              <button
                type="button"
                onClick={() => addToCart(product, selectedOption, 1)}
                className="inline-flex items-center justify-center gap-1.5 px-3 py-2.5 text-xs font-semibold uppercase tracking-wider text-[#4B1028] bg-[#E3C98F] hover:bg-[#D5B676] rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                <ShoppingBag className="w-3.5 h-3.5" />
                <span>Add to Cart</span>
              </button>
            )}
          </div>

          {selectedOption && (
            <a
              href={whatsappOrderUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 text-xs font-semibold uppercase tracking-[0.1em] text-[#F8F4EB] bg-[#4B1028] hover:bg-[#641B35] border border-[#C6A15B] rounded-md transition-colors whitespace-nowrap"
            >
              <MessageCircle className="w-3.5 h-3.5 text-[#E3C98F]" />
              <span>Order on WhatsApp</span>
            </a>
          )}
        </div>
      </div>
    </article>
  );
};
