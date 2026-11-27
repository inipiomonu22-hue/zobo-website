import React, { useEffect, useState } from 'react';
import { ArrowLeft, Check, MessageCircle, Minus, Plus, ShoppingBag } from 'lucide-react';
import { ProductCard } from '../components/ProductCard';
import { SafeImage } from '../components/SafeImage';
import { useCart } from '../context/CartContext';
import { usePageMeta, useRouter } from '../context/RouterContext';
import { PRODUCTS } from '../data/products';
import { buildSingleProductWhatsAppUrl, formatPrice } from '../utils/whatsapp';

interface ProductDetailPageProps {
  slug: string;
}

export const ProductDetailPage: React.FC<ProductDetailPageProps> = ({ slug }) => {
  const { navigate } = useRouter();
  const { addToCart } = useCart();

  const product = PRODUCTS.find((p) => p.slug === slug);

  // Default to 350ml (index 1) or index 0
  const [selectedOptionId, setSelectedOptionId] = useState<string>(
    product?.options[1]?.id ?? product?.options[0]?.id ?? ''
  );
  const [selectedImageIdx, setSelectedImageIdx] = useState(0);
  const [quantity, setQuantity] = useState(1);
  const [justAdded, setJustAdded] = useState(false);

  useEffect(() => {
    if (product) {
      setSelectedOptionId(product.options[1]?.id ?? product.options[0]?.id ?? '');
      setSelectedImageIdx(0);
      setQuantity(1);
      setJustAdded(false);
    }
  }, [product]);

  usePageMeta(
    product ? `${product.name} – GC ZOBO` : 'Product Not Found – GC ZOBO',
    product
      ? `${product.shortDescription} Available in 200ml (R20.00), 350ml (R30.00), and 500ml (R50.00) bottles.`
      : 'Explore GC ZOBO hibiscus flower beverages in South African Rand.'
  );

  if (!product) {
    return (
      <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-10 py-24 text-center">
        <h1 className="font-display text-4xl font-semibold text-[#4B1028] mb-3">
          Beverage Not Found
        </h1>
        <p className="text-base text-[#5A4E52] mb-8">
          The requested GC ZOBO beverage could not be located in our catalogue.
        </p>
        <button
          type="button"
          onClick={() => navigate('/products')}
          className="px-6 py-3 text-xs font-semibold uppercase tracking-wider text-[#F8F4EB] bg-[#4B1028] hover:bg-[#641B35] border border-[#C6A15B] rounded-md transition-colors cursor-pointer"
        >
          Return to Our Products
        </button>
      </div>
    );
  }

  const activeOption =
    product.options.find((o) => o.id === selectedOptionId) ?? product.options[0];
  const activeImage = product.galleryImages[selectedImageIdx] ?? {
    src: product.image,
    alt: product.imageAlt,
  };
  const relatedProducts = PRODUCTS.filter((p) => p.id !== product.id).slice(0, 3);
  const directWhatsAppUrl = activeOption
    ? buildSingleProductWhatsAppUrl(product, activeOption, quantity)
    : '#';

  const handleAddToCart = () => {
    if (!activeOption) return;
    addToCart(product, activeOption, quantity);
    setJustAdded(true);
    setTimeout(() => setJustAdded(false), 2200);
  };

  return (
    <div className="bg-[#F8F4EB]">
      <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-10 py-10 lg:py-16">
        {/* Breadcrumb */}
        <div className="mb-8 flex items-center gap-2 text-sm text-[#5A4E52]">
          <button
            type="button"
            onClick={() => navigate('/products')}
            className="inline-flex items-center gap-1.5 text-[#4B1028] hover:text-[#641B35] font-medium transition-colors cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Our Products</span>
          </button>
          <span aria-hidden="true">/</span>
          <span>{product.category}</span>
        </div>

        {/* Contiguous PDP Split Module */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          {/* Sticky Visual Gallery Left */}
          <div className="lg:col-span-6 lg:sticky lg:top-28">
            <div className="aspect-[4/3] w-full rounded-xl overflow-hidden bg-white border border-[#C6A15B]/60 shadow-sm">
              <SafeImage
                src={activeImage.src}
                alt={activeImage.alt}
                loading="eager"
                fallbackTitle={product.name}
                className="w-full h-full object-cover"
              />
            </div>

            {product.galleryImages.length > 1 && (
              <div className="mt-4 grid grid-cols-4 gap-3">
                {product.galleryImages.map((img, idx) => (
                  <button
                    key={img.src + idx}
                    type="button"
                    onClick={() => setSelectedImageIdx(idx)}
                    aria-label={`View image ${idx + 1}`}
                    className={`aspect-[4/3] rounded-lg overflow-hidden border-2 transition-colors cursor-pointer ${
                      idx === selectedImageIdx
                        ? 'border-[#C6A15B]'
                        : 'border-[#E4DAC8] hover:border-[#4B1028]'
                    }`}
                  >
                    <SafeImage
                      src={img.src}
                      alt={img.alt}
                      className="w-full h-full object-cover"
                    />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Contiguous Purchase Module Right */}
          <div className="lg:col-span-6 bg-white border border-[#C6A15B]/55 rounded-xl p-6 sm:p-8 lg:p-10">
            <div className="flex items-center gap-2 text-xs text-[#5A4E52] mb-3">
              <span className="uppercase tracking-[0.14em] font-semibold text-[#173D2B]">
                {product.category}
              </span>
              <span aria-hidden="true">·</span>
              <span className="text-[#A6823E] font-medium">
                {activeOption?.availability ?? 'Available'}
              </span>
            </div>

            <h1 className="font-display text-3xl sm:text-4xl font-semibold text-[#4B1028] leading-tight mb-3">
              {product.name}
            </h1>

            <p className="text-sm font-medium text-[#173D2B] mb-5">
              {product.flavourNotes}
            </p>

            {activeOption && (
              <div className="pb-6 mb-6 border-b border-[#E4DAC8] flex items-baseline justify-between gap-3">
                <div>
                  <span className="text-3xl font-bold tabular-nums text-[#4B1028]">
                    {formatPrice(activeOption.price)}
                  </span>
                  <span className="ml-2 text-xs text-[#5A4E52]">
                    per {activeOption.size}
                  </span>
                </div>
                {quantity > 1 && (
                  <span className="text-sm font-semibold tabular-nums text-[#173D2B]">
                    Subtotal: {formatPrice(activeOption.price * quantity)}
                  </span>
                )}
              </div>
            )}

            <p className="text-base text-[#5A4E52] leading-relaxed mb-7">
              {product.fullDescription}
            </p>

            {/* Official Bottle Size Selector */}
            <div className="mb-7">
              <label className="block text-xs font-semibold uppercase tracking-[0.14em] text-[#4B1028] mb-3">
                Select Bottle Size
              </label>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                {product.options.map((option) => {
                  const selected = option.id === activeOption?.id;
                  return (
                    <button
                      key={option.id}
                      type="button"
                      onClick={() => setSelectedOptionId(option.id)}
                      className={`text-left p-3.5 rounded-lg border transition-colors cursor-pointer ${
                        selected
                          ? 'border-[#C6A15B] bg-[#4B1028] text-[#F8F4EB]'
                          : 'border-[#E4DAC8] bg-[#F8F4EB] text-[#1E171A] hover:border-[#C6A15B]'
                      }`}
                    >
                      <span
                        className={`block text-sm font-semibold ${
                          selected ? 'text-white' : 'text-[#4B1028]'
                        }`}
                      >
                        {option.size}
                      </span>
                      <span
                        className={`block text-base font-bold tabular-nums mt-1 ${
                          selected ? 'text-[#E3C98F]' : 'text-[#1E171A]'
                        }`}
                      >
                        {formatPrice(option.price)}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Quantity & Add to Cart */}
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5 mb-3">
              <div className="inline-flex items-center justify-between border border-[#C6A15B]/60 rounded-md bg-[#F8F4EB] px-2 h-12 sm:w-36">
                <button
                  type="button"
                  onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                  aria-label="Decrease quantity"
                  className="w-9 h-9 inline-flex items-center justify-center text-[#4B1028] hover:bg-[#EFE8DA] rounded cursor-pointer"
                >
                  <Minus className="w-4 h-4" />
                </button>
                <span className="text-sm font-bold tabular-nums text-[#1E171A]">
                  {quantity}
                </span>
                <button
                  type="button"
                  onClick={() => setQuantity((q) => Math.min(99, q + 1))}
                  aria-label="Increase quantity"
                  className="w-9 h-9 inline-flex items-center justify-center text-[#4B1028] hover:bg-[#EFE8DA] rounded cursor-pointer"
                >
                  <Plus className="w-4 h-4" />
                </button>
              </div>

              <button
                type="button"
                onClick={handleAddToCart}
                className="flex-1 h-12 inline-flex items-center justify-center gap-2 px-6 text-xs font-semibold uppercase tracking-[0.12em] text-[#4B1028] bg-[#E3C98F] hover:bg-[#C6A15B] rounded-md transition-colors cursor-pointer"
              >
                {justAdded ? (
                  <>
                    <Check className="w-4 h-4" />
                    <span>Added to Cart</span>
                  </>
                ) : (
                  <>
                    <ShoppingBag className="w-4 h-4" />
                    <span>Add to Cart</span>
                  </>
                )}
              </button>
            </div>

            {/* Direct WhatsApp Order CTA */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-6">
              <a
                href={directWhatsAppUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="h-12 inline-flex items-center justify-center gap-2 px-5 text-xs font-semibold uppercase tracking-[0.12em] text-[#F8F4EB] bg-[#4B1028] hover:bg-[#641B35] border border-[#C6A15B] rounded-md transition-colors"
              >
                <MessageCircle className="w-4 h-4 text-[#E3C98F]" />
                <span>Order on WhatsApp</span>
              </a>

              <button
                type="button"
                onClick={() => navigate('/checkout')}
                className="h-12 px-5 text-xs font-semibold uppercase tracking-[0.12em] text-[#4B1028] bg-[#F8F4EB] hover:bg-[#EFE8DA] border border-[#E4DAC8] rounded-md transition-colors cursor-pointer"
              >
                View Cart &amp; Checkout
              </button>
            </div>

            {/* Serving Inspiration */}
            <div className="mt-6 pt-6 border-t border-[#E4DAC8]">
              <h2 className="text-xs font-semibold uppercase tracking-[0.14em] text-[#173D2B] mb-1.5">
                Serving Inspiration
              </h2>
              <p className="text-sm text-[#5A4E52] leading-relaxed">
                {product.servingNotes}
              </p>
            </div>
          </div>
        </div>

        {/* Related Products */}
        <section className="mt-20 pt-14 border-t border-[#E4DAC8]">
          <h2 className="font-display text-3xl font-semibold text-[#4B1028] mb-8">
            Explore More GC ZOBO Blends
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-7">
            {relatedProducts.map((item) => (
              <ProductCard key={item.id} product={item} />
            ))}
          </div>
        </section>
      </div>
    </div>
  );
};
