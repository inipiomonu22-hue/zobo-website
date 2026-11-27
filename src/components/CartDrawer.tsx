import React, { useEffect } from 'react';
import { MessageCircle, Minus, Plus, ShoppingBag, Trash2, X } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { useRouter } from '../context/RouterContext';
import { buildCartQuickWhatsAppMessage, buildWhatsAppUrl, formatPrice } from '../utils/whatsapp';
import { SafeImage } from './SafeImage';

export const CartDrawer: React.FC = () => {
  const { items, subtotal, isDrawerOpen, closeDrawer, updateQuantity, removeItem } = useCart();
  const { navigate } = useRouter();

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && isDrawerOpen) {
        closeDrawer();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isDrawerOpen, closeDrawer]);

  if (!isDrawerOpen) return null;

  const cartWhatsAppUrl =
    items.length > 0
      ? buildWhatsAppUrl(buildCartQuickWhatsAppMessage(items, subtotal))
      : '#';

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end"
      role="dialog"
      aria-modal="true"
      aria-label="Your GC ZOBO Shopping Cart"
    >
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-[#330819]/55 backdrop-blur-[2px] transition-opacity"
        onClick={closeDrawer}
      />

      {/* Slide-over Panel */}
      <div className="relative z-10 w-full max-w-md bg-[#F8F4EB] h-full flex flex-col border-l border-[#C6A15B]/50 shadow-2xl">
        <div className="px-6 py-5 bg-[#4B1028] text-[#F8F4EB] border-b border-[#C6A15B]/45 flex items-center justify-between">
          <div>
            <h2 className="font-display text-2xl font-semibold text-[#E3C98F]">
              Your GC ZOBO Cart
            </h2>
            <p className="text-xs text-[#F8F4EB]/80 mt-0.5">
              Official ZAR Pricing · Direct WhatsApp Ordering
            </p>
          </div>
          <button
            type="button"
            onClick={closeDrawer}
            aria-label="Close shopping cart"
            className="min-w-[40px] min-h-[40px] inline-flex items-center justify-center text-[#E3C98F] hover:text-white rounded-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C6A15B] cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Cart Items */}
        <div className="flex-1 overflow-y-auto px-6 py-5">
          {items.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center text-center py-12">
              <div className="w-14 h-14 rounded-full bg-white border border-[#C6A15B]/40 flex items-center justify-center text-[#4B1028] mb-4">
                <ShoppingBag className="w-6 h-6" strokeWidth={1.7} />
              </div>
              <h3 className="font-display text-2xl font-semibold text-[#4B1028] mb-2">
                Your cart is empty
              </h3>
              <p className="text-sm text-[#5A4E52] max-w-xs mb-6 leading-relaxed">
                Explore our hibiscus flower beverages in 200ml (R20.00), 350ml (R30.00), and 500ml (R50.00) bottles.
              </p>
              <button
                type="button"
                onClick={() => {
                  closeDrawer();
                  navigate('/products');
                }}
                className="px-6 py-2.5 text-xs font-semibold uppercase tracking-wider text-[#F8F4EB] bg-[#4B1028] hover:bg-[#641B35] border border-[#C6A15B] rounded-md transition-colors cursor-pointer"
              >
                Explore Our Products
              </button>
            </div>
          ) : (
            <ul className="divide-y divide-[#E4DAC8]">
              {items.map((item) => (
                <li key={`${item.productId}-${item.optionId}`} className="py-5 first:pt-0">
                  <div className="flex gap-4">
                    <div className="w-20 h-20 rounded-lg overflow-hidden bg-white shrink-0 border border-[#E4DAC8]">
                      <SafeImage
                        src={item.productImage}
                        alt={item.productName}
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-start justify-between gap-2">
                        <button
                          type="button"
                          onClick={() => {
                            closeDrawer();
                            navigate(`/products/${item.productSlug}`);
                          }}
                          className="text-left font-semibold text-sm text-[#4B1028] hover:text-[#641B35] transition-colors cursor-pointer"
                        >
                          {item.productName}
                        </button>
                        <button
                          type="button"
                          onClick={() => removeItem(item.productId, item.optionId)}
                          aria-label={`Remove ${item.productName}`}
                          className="text-[#5A4E52] hover:text-[#4B1028] p-1 cursor-pointer"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                      <p className="text-xs text-[#5A4E52] mt-1">
                        {item.size} · {formatPrice(item.unitPrice)} each
                      </p>
                      <div className="mt-3 flex items-center justify-between">
                        <div className="inline-flex items-center border border-[#C6A15B]/50 bg-white rounded-md">
                          <button
                            type="button"
                            onClick={() =>
                              updateQuantity(item.productId, item.optionId, item.quantity - 1)
                            }
                            aria-label="Decrease quantity"
                            className="w-8 h-8 inline-flex items-center justify-center text-[#4B1028] hover:bg-[#F8F4EB] cursor-pointer"
                          >
                            <Minus className="w-3.5 h-3.5" />
                          </button>
                          <span className="w-8 text-center text-xs font-semibold tabular-nums text-[#1E171A]">
                            {item.quantity}
                          </span>
                          <button
                            type="button"
                            onClick={() =>
                              updateQuantity(item.productId, item.optionId, item.quantity + 1)
                            }
                            aria-label="Increase quantity"
                            className="w-8 h-8 inline-flex items-center justify-center text-[#4B1028] hover:bg-[#F8F4EB] cursor-pointer"
                          >
                            <Plus className="w-3.5 h-3.5" />
                          </button>
                        </div>
                        <span className="text-sm font-bold tabular-nums text-[#4B1028]">
                          {formatPrice(item.unitPrice * item.quantity)}
                        </span>
                      </div>
                    </div>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>

        {/* Footer Actions */}
        {items.length > 0 && (
          <div className="p-6 border-t border-[#C6A15B]/40 bg-white">
            <div className="flex items-center justify-between mb-4">
              <span className="text-sm font-medium text-[#5A4E52]">Order Total (ZAR)</span>
              <span className="text-xl font-bold tabular-nums text-[#4B1028]">
                {formatPrice(subtotal)}
              </span>
            </div>
            <div className="flex flex-col gap-2.5">
              <a
                href={cartWhatsAppUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full inline-flex items-center justify-center gap-2 py-3 px-4 text-xs font-semibold uppercase tracking-[0.12em] text-[#F8F4EB] bg-[#173D2B] hover:bg-[#112E20] border border-[#C6A15B] rounded-md transition-colors"
              >
                <MessageCircle className="w-4 h-4 text-[#E3C98F]" />
                <span>Order via WhatsApp</span>
              </a>
              <button
                type="button"
                onClick={() => {
                  closeDrawer();
                  navigate('/checkout');
                }}
                className="w-full py-3 px-4 text-xs font-semibold uppercase tracking-[0.12em] text-[#F8F4EB] bg-[#4B1028] hover:bg-[#641B35] border border-[#C6A15B] rounded-md transition-colors cursor-pointer"
              >
                Checkout &amp; Delivery Details
              </button>
              <button
                type="button"
                onClick={closeDrawer}
                className="w-full py-2 px-4 text-xs font-medium text-[#5A4E52] hover:text-[#4B1028] transition-colors cursor-pointer"
              >
                Continue Browsing
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
