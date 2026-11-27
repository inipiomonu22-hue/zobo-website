import React, { useMemo, useState } from 'react';
import {
  ArrowLeft,
  Check,
  Copy,
  Download,
  MessageCircle,
  Minus,
  Plus,
  ShoppingBag,
  Trash2,
} from 'lucide-react';
import { SafeImage } from '../components/SafeImage';
import { brandConfig } from '../config/brandConfig';
import { useCart } from '../context/CartContext';
import { usePageMeta, useRouter } from '../context/RouterContext';
import type { CustomerOrderDetails } from '../types';
import {
  buildWhatsAppOrderMessage,
  buildWhatsAppUrl,
  formatPrice,
  generateDraftOrderRef,
} from '../utils/whatsapp';

export const CheckoutPage: React.FC = () => {
  usePageMeta(
    'Checkout & WhatsApp Order – GC ZOBO',
    'Review your GC ZOBO bottle quantities, verify ZAR totals, and send your complete order via WhatsApp to +27 74 076 7068.'
  );

  const { items, subtotal, updateQuantity, removeItem, clearCart } = useCart();
  const { navigate } = useRouter();

  const [customer, setCustomer] = useState<CustomerOrderDetails>({
    fullName: '',
    phone: '',
    email: '',
    deliveryAddress: '',
    orderNotes: '',
  });
  const [errors, setErrors] = useState<Partial<Record<keyof CustomerOrderDetails, string>>>({});
  const [isReviewStep, setIsReviewStep] = useState(false);
  const [draftRef, setDraftRef] = useState(() => generateDraftOrderRef());
  const [copied, setCopied] = useState(false);

  const formattedMessage = useMemo(
    () => buildWhatsAppOrderMessage(items, customer, subtotal, draftRef),
    [items, customer, subtotal, draftRef]
  );

  const whatsappUrl = useMemo(
    () => buildWhatsAppUrl(formattedMessage),
    [formattedMessage]
  );

  const validateForm = (): boolean => {
    const nextErrors: Partial<Record<keyof CustomerOrderDetails, string>> = {};
    if (!customer.fullName.trim() || customer.fullName.trim().length < 2) {
      nextErrors.fullName = 'Please enter your full name.';
    }
    const phoneDigits = customer.phone.replace(/\D/g, '');
    if (phoneDigits.length < 7) {
      nextErrors.phone = 'Please enter a valid telephone number (at least 7 digits).';
    }
    if (
      customer.email.trim() &&
      !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(customer.email.trim())
    ) {
      nextErrors.email = 'Please enter a valid email address or leave blank.';
    }
    if (!customer.deliveryAddress.trim() || customer.deliveryAddress.trim().length < 8) {
      nextErrors.deliveryAddress = 'Please enter a complete delivery address.';
    }
    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleContinueToReview = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validateForm()) return;
    setDraftRef(generateDraftOrderRef());
    setIsReviewStep(true);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleCopyMessage = async () => {
    try {
      await navigator.clipboard.writeText(formattedMessage);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      // Clipboard blocked safely ignored
    }
  };

  const handleDownloadSummary = () => {
    const blob = new Blob([formattedMessage], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `${draftRef}-gc-zobo-order.txt`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  if (items.length === 0) {
    return (
      <div className="bg-[#F8F4EB] min-h-[70vh] flex items-center justify-center px-4 py-20">
        <div className="max-w-md w-full bg-white border border-[#C6A15B]/60 rounded-xl p-10 text-center">
          <div className="w-14 h-14 rounded-full bg-[#4B1028] text-[#E3C98F] flex items-center justify-center mx-auto mb-5">
            <ShoppingBag className="w-6 h-6" strokeWidth={1.7} />
          </div>
          <h1 className="font-display text-3xl font-semibold text-[#4B1028] mb-3">
            Your Shopping Cart Is Empty
          </h1>
          <p className="text-sm text-[#5A4E52] leading-relaxed mb-7">
            Add GC ZOBO hibiscus bottles in 200ml (R20.00), 350ml (R30.00), or 500ml (R50.00) before proceeding to checkout.
          </p>
          <button
            type="button"
            onClick={() => navigate('/products')}
            className="px-6 py-3 text-xs font-semibold uppercase tracking-[0.12em] text-[#F8F4EB] bg-[#4B1028] hover:bg-[#641B35] border border-[#C6A15B] rounded-md transition-colors cursor-pointer"
          >
            Browse Our Products
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-[#F8F4EB] min-h-[75vh]">
      <section className="bg-[#4B1028] text-[#F8F4EB] border-b-2 border-[#C6A15B]">
        <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-10 py-10 lg:py-14">
          <button
            type="button"
            onClick={() => navigate('/products')}
            className="inline-flex items-center gap-1.5 text-sm text-[#E3C98F] hover:text-white mb-4 cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Continue Browsing Products</span>
          </button>
          <h1 className="font-display text-4xl sm:text-5xl font-semibold text-white">
            {isReviewStep ? 'Review Your Order Summary' : 'Checkout & Delivery Details'}
          </h1>
          <p className="text-sm text-[#F8F4EB]/85 mt-2">
            Orders are sent directly to GC ZOBO Customer Care via WhatsApp ({brandConfig.whatsapp.displayNumber}). All prices in South African Rand (ZAR).
          </p>
        </div>
      </section>

      <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-10 py-10 lg:py-14">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          {/* Left Column: Customer Form OR Final WhatsApp Review */}
          <div className="lg:col-span-7">
            {!isReviewStep ? (
              <form
                onSubmit={handleContinueToReview}
                noValidate
                className="bg-white border border-[#C6A15B]/55 rounded-xl p-6 sm:p-8 space-y-5"
              >
                <h2 className="font-display text-2xl font-semibold text-[#4B1028]">
                  1. Customer &amp; Delivery Information
                </h2>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label htmlFor="checkout-name" className="block text-sm font-medium text-[#4B1028] mb-1.5">
                      Customer Name <span className="text-[#641B35]">*</span>
                    </label>
                    <input
                      id="checkout-name"
                      type="text"
                      value={customer.fullName}
                      onChange={(e) => setCustomer({ ...customer, fullName: e.target.value })}
                      className="w-full px-3.5 py-2.5 text-sm bg-[#F8F4EB] border border-[#E4DAC8] rounded-md text-[#1E171A] focus:outline-none focus:ring-2 focus:ring-[#C6A15B]"
                      placeholder="Full name"
                    />
                    {errors.fullName && <p className="text-xs text-[#641B35] mt-1">{errors.fullName}</p>}
                  </div>

                  <div>
                    <label htmlFor="checkout-phone" className="block text-sm font-medium text-[#4B1028] mb-1.5">
                      Telephone / WhatsApp Number <span className="text-[#641B35]">*</span>
                    </label>
                    <input
                      id="checkout-phone"
                      type="tel"
                      value={customer.phone}
                      onChange={(e) => setCustomer({ ...customer, phone: e.target.value })}
                      className="w-full px-3.5 py-2.5 text-sm bg-[#F8F4EB] border border-[#E4DAC8] rounded-md text-[#1E171A] focus:outline-none focus:ring-2 focus:ring-[#C6A15B]"
                      placeholder="+27 ..."
                    />
                    {errors.phone && <p className="text-xs text-[#641B35] mt-1">{errors.phone}</p>}
                  </div>
                </div>

                <div>
                  <label htmlFor="checkout-email" className="block text-sm font-medium text-[#4B1028] mb-1.5">
                    Email Address <span className="text-xs text-[#5A4E52] font-normal">(Optional)</span>
                  </label>
                  <input
                    id="checkout-email"
                    type="email"
                    value={customer.email}
                    onChange={(e) => setCustomer({ ...customer, email: e.target.value })}
                    className="w-full px-3.5 py-2.5 text-sm bg-[#F8F4EB] border border-[#E4DAC8] rounded-md text-[#1E171A] focus:outline-none focus:ring-2 focus:ring-[#C6A15B]"
                    placeholder="you@example.com"
                  />
                  {errors.email && <p className="text-xs text-[#641B35] mt-1">{errors.email}</p>}
                </div>

                <div>
                  <label htmlFor="checkout-address" className="block text-sm font-medium text-[#4B1028] mb-1.5">
                    Delivery Address <span className="text-[#641B35]">*</span>
                  </label>
                  <textarea
                    id="checkout-address"
                    rows={3}
                    value={customer.deliveryAddress}
                    onChange={(e) => setCustomer({ ...customer, deliveryAddress: e.target.value })}
                    className="w-full px-3.5 py-2.5 text-sm bg-[#F8F4EB] border border-[#E4DAC8] rounded-md text-[#1E171A] focus:outline-none focus:ring-2 focus:ring-[#C6A15B]"
                    placeholder="Street address, suburb, city"
                  />
                  {errors.deliveryAddress && (
                    <p className="text-xs text-[#641B35] mt-1">{errors.deliveryAddress}</p>
                  )}
                </div>

                <div>
                  <label htmlFor="checkout-notes" className="block text-sm font-medium text-[#4B1028] mb-1.5">
                    Order Notes <span className="text-xs text-[#5A4E52] font-normal">(Optional)</span>
                  </label>
                  <textarea
                    id="checkout-notes"
                    rows={2}
                    value={customer.orderNotes}
                    onChange={(e) => setCustomer({ ...customer, orderNotes: e.target.value })}
                    className="w-full px-3.5 py-2.5 text-sm bg-[#F8F4EB] border border-[#E4DAC8] rounded-md text-[#1E171A] focus:outline-none focus:ring-2 focus:ring-[#C6A15B]"
                    placeholder="Preferred delivery window or event instructions"
                  />
                </div>

                <div className="pt-2">
                  <button
                    type="submit"
                    className="w-full py-3.5 px-6 text-xs font-semibold uppercase tracking-[0.14em] text-[#F8F4EB] bg-[#4B1028] hover:bg-[#641B35] border border-[#C6A15B] rounded-md transition-colors cursor-pointer"
                  >
                    Review Order Before Sending
                  </button>
                </div>
              </form>
            ) : (
              <div className="bg-white border border-[#C6A15B]/60 rounded-xl p-6 sm:p-8 space-y-6">
                <div className="flex flex-wrap items-center justify-between gap-4 pb-4 border-b border-[#E4DAC8]">
                  <div>
                    <p className="text-xs uppercase tracking-[0.12em] text-[#5A4E52]">
                      Order Reference
                    </p>
                    <h2 className="font-display text-2xl font-semibold text-[#4B1028] tabular-nums">
                      {draftRef}
                    </h2>
                  </div>
                  <button
                    type="button"
                    onClick={() => setIsReviewStep(false)}
                    className="text-sm font-semibold text-[#4B1028] hover:underline decoration-[#C6A15B] cursor-pointer"
                  >
                    Edit Delivery Details
                  </button>
                </div>

                {/* Delivery Summary */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm bg-[#F8F4EB] p-4 rounded-lg border border-[#E4DAC8]">
                  <div>
                    <span className="block text-xs text-[#5A4E52]">Customer Name</span>
                    <span className="font-semibold text-[#1E171A]">{customer.fullName}</span>
                  </div>
                  <div>
                    <span className="block text-xs text-[#5A4E52]">Telephone</span>
                    <span className="font-semibold text-[#1E171A]">{customer.phone}</span>
                  </div>
                  {customer.email && (
                    <div>
                      <span className="block text-xs text-[#5A4E52]">Email</span>
                      <span className="font-semibold text-[#1E171A]">{customer.email}</span>
                    </div>
                  )}
                  <div className="sm:col-span-2">
                    <span className="block text-xs text-[#5A4E52]">Delivery Address</span>
                    <span className="font-semibold text-[#1E171A]">{customer.deliveryAddress}</span>
                  </div>
                  {customer.orderNotes && (
                    <div className="sm:col-span-2">
                      <span className="block text-xs text-[#5A4E52]">Order Notes</span>
                      <span className="text-[#1E171A]">{customer.orderNotes}</span>
                    </div>
                  )}
                </div>

                <div className="p-4 bg-[#E6EFE9] border border-[#173D2B]/30 rounded-lg text-sm text-[#1E171A]">
                  <strong className="font-semibold text-[#173D2B]">Ready to Send on WhatsApp:</strong>{' '}
                  Click &ldquo;Order via WhatsApp&rdquo; below to send your complete order directly to GC ZOBO ({brandConfig.whatsapp.displayNumber}). Payment &amp; delivery confirmation will be finalized directly with our customer care team.
                </div>

                {/* Formatted WhatsApp Message Preview */}
                <div>
                  <h3 className="text-xs font-semibold uppercase tracking-[0.12em] text-[#5A4E52] mb-2">
                    WhatsApp Order Message Preview
                  </h3>
                  <pre className="p-4 bg-[#F8F4EB] border border-[#E4DAC8] rounded-lg text-xs text-[#1E171A] whitespace-pre-wrap font-sans leading-relaxed max-h-64 overflow-y-auto">
                    {formattedMessage}
                  </pre>
                </div>

                {/* Action Buttons */}
                <div className="flex flex-wrap items-center gap-3 pt-2">
                  <a
                    href={whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 px-7 py-3.5 text-xs font-semibold uppercase tracking-[0.14em] text-[#F8F4EB] bg-[#173D2B] hover:bg-[#112E20] border border-[#C6A15B] rounded-md transition-colors"
                  >
                    <MessageCircle className="w-4 h-4 text-[#E3C98F]" />
                    <span>Order via WhatsApp</span>
                  </a>

                  <button
                    type="button"
                    onClick={handleCopyMessage}
                    className="inline-flex items-center gap-2 px-4 py-3 text-xs font-semibold uppercase tracking-wider text-[#4B1028] bg-[#F8F4EB] hover:bg-[#EFE8DA] border border-[#E4DAC8] rounded-md transition-colors cursor-pointer"
                  >
                    {copied ? <Check className="w-4 h-4 text-[#173D2B]" /> : <Copy className="w-4 h-4" />}
                    <span>{copied ? 'Copied Order Message' : 'Copy Order Message'}</span>
                  </button>

                  <button
                    type="button"
                    onClick={handleDownloadSummary}
                    className="inline-flex items-center gap-2 px-4 py-3 text-xs font-semibold uppercase tracking-wider text-[#4B1028] bg-white hover:bg-[#F8F4EB] border border-[#E4DAC8] rounded-md transition-colors cursor-pointer"
                  >
                    <Download className="w-4 h-4" />
                    <span>Download Summary</span>
                  </button>
                </div>
              </div>
            )}
          </div>

          {/* Right Column: Live Itemized Cart & ZAR Totals */}
          <div className="lg:col-span-5 bg-white border border-[#C6A15B]/60 rounded-xl p-6 sm:p-8 lg:sticky lg:top-28">
            <div className="flex items-center justify-between mb-5">
              <h2 className="font-display text-2xl font-semibold text-[#4B1028]">
                Selected Bottles
              </h2>
              <button
                type="button"
                onClick={clearCart}
                className="text-xs text-[#5A4E52] hover:text-[#4B1028] underline cursor-pointer"
              >
                Clear Cart
              </button>
            </div>

            <ul className="divide-y divide-[#E4DAC8]">
              {items.map((item) => (
                <li key={`${item.productId}-${item.optionId}`} className="py-4 first:pt-0">
                  <div className="flex gap-3.5">
                    <div className="w-16 h-16 rounded-md overflow-hidden bg-[#F8F4EB] border border-[#E4DAC8] shrink-0">
                      <SafeImage
                        src={item.productImage}
                        alt={item.productName}
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-start justify-between gap-2">
                        <p className="text-sm font-semibold text-[#4B1028]">
                          {item.productName}
                        </p>
                        <button
                          type="button"
                          onClick={() => removeItem(item.productId, item.optionId)}
                          aria-label={`Remove ${item.productName}`}
                          className="text-[#5A4E52] hover:text-[#4B1028] p-0.5 cursor-pointer"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                      <p className="text-xs text-[#5A4E52] mt-0.5">
                        {item.size} · {formatPrice(item.unitPrice)} each
                      </p>
                      <div className="mt-2.5 flex items-center justify-between">
                        <div className="inline-flex items-center border border-[#C6A15B]/50 rounded-md">
                          <button
                            type="button"
                            onClick={() =>
                              updateQuantity(item.productId, item.optionId, item.quantity - 1)
                            }
                            aria-label="Decrease quantity"
                            className="w-7 h-7 inline-flex items-center justify-center text-[#4B1028] hover:bg-[#F8F4EB] cursor-pointer"
                          >
                            <Minus className="w-3 h-3" />
                          </button>
                          <span className="w-7 text-center text-xs font-bold tabular-nums">
                            {item.quantity}
                          </span>
                          <button
                            type="button"
                            onClick={() =>
                              updateQuantity(item.productId, item.optionId, item.quantity + 1)
                            }
                            aria-label="Increase quantity"
                            className="w-7 h-7 inline-flex items-center justify-center text-[#4B1028] hover:bg-[#F8F4EB] cursor-pointer"
                          >
                            <Plus className="w-3 h-3" />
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

            <div className="mt-6 pt-5 border-t border-[#E4DAC8] space-y-2">
              <div className="flex items-center justify-between text-sm text-[#5A4E52]">
                <span>Bottles Subtotal (ZAR)</span>
                <span className="tabular-nums font-semibold text-[#1E171A]">
                  {formatPrice(subtotal)}
                </span>
              </div>
              <div className="flex items-center justify-between text-sm text-[#5A4E52]">
                <span>Delivery</span>
                <span>Confirmed via WhatsApp</span>
              </div>
              <div className="pt-3 border-t border-[#C6A15B]/45 flex items-center justify-between">
                <span className="text-base font-semibold text-[#4B1028]">Order Total</span>
                <span className="text-2xl font-bold tabular-nums text-[#4B1028]">
                  {formatPrice(subtotal)}
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
