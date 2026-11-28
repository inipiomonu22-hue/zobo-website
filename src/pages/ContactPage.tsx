import React, { useState } from 'react';
import { Check, Copy, Mail, MessageCircle } from 'lucide-react';
import { brandConfig } from '../config/brandConfig';
import { usePageMeta } from '../context/RouterContext';
import { buildWhatsAppUrl } from '../utils/whatsapp';

interface EnquiryFormState {
  name: string;
  phone: string;
  topic: 'General Enquiry' | 'Order & Delivery Question' | 'Wholesale & Events' | 'Share Customer Experience';
  message: string;
}

export const ContactPage: React.FC = () => {
  usePageMeta(
    'Contact GC ZOBO – Customer Care, Email & WhatsApp Enquiries',
    'Connect with GC ZOBO Customer Care on WhatsApp (+27 74 076 7068) or email supermeemikhaeel@gmail.com for orders and enquiries.'
  );

  const directChatUrl = buildWhatsAppUrl(brandConfig.whatsapp.generalEnquiryMessage);

  const [form, setForm] = useState<EnquiryFormState>({
    name: '',
    phone: '',
    topic: 'General Enquiry',
    message: '',
  });
  const [errors, setErrors] = useState<Partial<Record<keyof EnquiryFormState, string>>>({});
  const [preparedEnquiry, setPreparedEnquiry] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);

  const validate = (): boolean => {
    const nextErrors: Partial<Record<keyof EnquiryFormState, string>> = {};
    if (!form.name.trim() || form.name.trim().length < 2) {
      nextErrors.name = 'Please enter your full name.';
    }
    const digits = form.phone.replace(/\D/g, '');
    if (digits.length < 7) {
      nextErrors.phone = 'Please enter a valid contact phone or WhatsApp number.';
    }
    if (!form.message.trim() || form.message.trim().length < 10) {
      nextErrors.message = 'Please enter a message of at least 10 characters.';
    }
    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    const summary = [
      `Hello GC ZOBO — ${form.topic}`,
      `Name: ${form.name.trim()}`,
      `Phone: ${form.phone.trim()}`,
      '',
      form.message.trim(),
    ].join('\n');

    setPreparedEnquiry(summary);
  };

  const handleCopy = async () => {
    if (!preparedEnquiry) return;
    try {
      await navigator.clipboard.writeText(preparedEnquiry);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Clipboard blocked safely ignored
    }
  };

  const preparedWhatsAppUrl = preparedEnquiry ? buildWhatsAppUrl(preparedEnquiry) : directChatUrl;

  return (
    <div className="bg-[#F8F4EB] min-h-[70vh]">
      {/* Page Header */}
      <section className="bg-[#4B1028] text-[#F8F4EB] border-b-2 border-[#C6A15B]">
        <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-10 py-12 lg:py-16">
          <div className="flex items-center gap-3 mb-2">
            <span className="h-[1px] w-7 bg-[#C6A15B]" aria-hidden="true" />
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#E3C98F]">
              Connect With Us
            </p>
          </div>
          <h1 className="font-display text-4xl sm:text-5xl font-semibold text-white leading-tight mb-4">
            Contact &amp; Customer Care
          </h1>
          <p className="text-base text-[#F8F4EB]/90 max-w-2xl leading-relaxed">
            Reach our WhatsApp desk or email directly for bottle orders, bulk or event enquiries, or customer feedback.
          </p>
        </div>
      </section>

      <section className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-10 py-12 lg:py-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12">
          {/* Left Column: Prominent GC ZOBO CUSTOMER CARE WhatsApp & Sticker Email */}
          <div className="lg:col-span-5 space-y-6">
            <div className="bg-[#4B1028] text-[#F8F4EB] border-2 border-[#C6A15B] rounded-xl p-7 sm:p-9 shadow-lg">
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#E3C98F] mb-2">
                GC ZOBO CUSTOMER CARE
              </p>
              <h2 className="font-display text-3xl font-semibold text-white mb-4">
                Direct WhatsApp &amp; Email
              </h2>
              <p className="text-sm text-[#F8F4EB]/90 leading-relaxed mb-6">
                For fast bottle orders, product questions, and hospitality enquiries, chat directly with our team on WhatsApp or write to our official email.
              </p>

              <div className="space-y-3 mb-6">
                <div className="p-4 rounded-lg bg-[#330819] border border-[#C6A15B]/50">
                  <span className="block text-xs uppercase tracking-[0.12em] text-[#E3C98F] mb-1">
                    Official WhatsApp Number
                  </span>
                  <p className="text-xl font-bold text-white tabular-nums">
                    WhatsApp: {brandConfig.whatsapp.displayNumber}
                  </p>
                </div>

                {brandConfig.contact.email && (
                  <div className="p-4 rounded-lg bg-[#330819] border border-[#C6A15B]/50 flex items-center gap-3">
                    <Mail className="w-5 h-5 text-[#E3C98F] shrink-0" />
                    <div className="min-w-0">
                      <span className="block text-xs uppercase tracking-[0.12em] text-[#E3C98F]">
                        Official Email Address
                      </span>
                      <a
                        href={`mailto:${brandConfig.contact.email}`}
                        className="text-base font-semibold text-white hover:text-[#E3C98F] underline decoration-[#C6A15B]/60 underline-offset-4 break-all"
                      >
                        {brandConfig.contact.email}
                      </a>
                    </div>
                  </div>
                )}
              </div>

              <div className="space-y-3">
                <a
                  href={directChatUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full inline-flex items-center justify-center gap-2.5 px-6 py-4 text-xs font-semibold uppercase tracking-[0.14em] text-[#F8F4EB] bg-[#173D2B] hover:bg-[#112E20] border border-[#C6A15B] rounded-md transition-colors"
                >
                  <MessageCircle className="w-4 h-4 text-[#E3C98F]" />
                  <span>Chat With Us on WhatsApp</span>
                </a>

                {brandConfig.contact.email && (
                  <a
                    href={`mailto:${brandConfig.contact.email}?subject=${encodeURIComponent('GC ZOBO Enquiry')}`}
                    className="w-full inline-flex items-center justify-center gap-2.5 px-6 py-3.5 text-xs font-semibold uppercase tracking-[0.14em] text-[#4B1028] bg-[#E3C98F] hover:bg-[#C6A15B] border border-[#E3C98F] rounded-md transition-colors"
                  >
                    <Mail className="w-4 h-4" />
                    <span>Email {brandConfig.contact.email}</span>
                  </a>
                )}
              </div>
            </div>

            <div className="bg-white border border-[#E4DAC8] rounded-xl p-6 sm:p-7">
              <h3 className="font-display text-2xl font-semibold text-[#4B1028] mb-3">
                Bottle Sizes &amp; Official Prices
              </h3>
              <ul className="space-y-2.5 text-sm tabular-nums">
                <li className="flex items-center justify-between py-2 border-b border-[#E4DAC8]">
                  <span className="text-[#5A4E52]">200ml bottle</span>
                  <span className="font-bold text-[#4B1028]">R20.00</span>
                </li>
                <li className="flex items-center justify-between py-2 border-b border-[#E4DAC8]">
                  <span className="text-[#5A4E52]">350ml bottle</span>
                  <span className="font-bold text-[#4B1028]">R30.00</span>
                </li>
                <li className="flex items-center justify-between py-2">
                  <span className="text-[#5A4E52]">500ml bottle</span>
                  <span className="font-bold text-[#4B1028]">R50.00</span>
                </li>
              </ul>
            </div>
          </div>

          {/* Right Column: Enquiry & Feedback Form routed to WhatsApp */}
          <div className="lg:col-span-7 bg-white border border-[#C6A15B]/50 rounded-xl p-6 sm:p-8 lg:p-10">
            <h2 className="font-display text-3xl font-semibold text-[#4B1028] mb-2">
              Prepare a WhatsApp Enquiry or Feedback
            </h2>
            <p className="text-sm text-[#5A4E52] mb-7">
              Fill out the quick form below to generate a structured message and send it straight to GC ZOBO on WhatsApp.
            </p>

            {preparedEnquiry ? (
              <div className="space-y-5">
                <div className="p-4 bg-[#E6EFE9] border border-[#173D2B]/30 rounded-lg text-sm text-[#1E171A]">
                  <strong className="font-semibold text-[#173D2B]">Message Ready:</strong>{' '}
                  Click &ldquo;Send Enquiry on WhatsApp&rdquo; below to open WhatsApp with your formatted message pre-filled.
                </div>

                <pre className="p-4 bg-[#F8F4EB] border border-[#E4DAC8] rounded-lg text-xs text-[#1E171A] whitespace-pre-wrap font-sans leading-relaxed">
                  {preparedEnquiry}
                </pre>

                <div className="flex flex-wrap items-center gap-3">
                  <a
                    href={preparedWhatsAppUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-6 py-3 text-xs font-semibold uppercase tracking-[0.12em] text-[#F8F4EB] bg-[#173D2B] hover:bg-[#112E20] border border-[#C6A15B] rounded-md transition-colors"
                  >
                    <MessageCircle className="w-4 h-4 text-[#E3C98F]" />
                    <span>Send Enquiry on WhatsApp</span>
                  </a>

                  <button
                    type="button"
                    onClick={handleCopy}
                    className="inline-flex items-center gap-2 px-4 py-3 text-xs font-semibold uppercase tracking-wider text-[#4B1028] bg-[#F8F4EB] hover:bg-[#EFE8DA] border border-[#E4DAC8] rounded-md transition-colors cursor-pointer"
                  >
                    {copied ? <Check className="w-4 h-4 text-[#173D2B]" /> : <Copy className="w-4 h-4" />}
                    <span>{copied ? 'Copied' : 'Copy Message'}</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => setPreparedEnquiry(null)}
                    className="px-4 py-3 text-xs font-medium text-[#5A4E52] hover:text-[#4B1028] cursor-pointer"
                  >
                    Edit Message
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="space-y-5">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label htmlFor="contact-name" className="block text-sm font-medium text-[#4B1028] mb-1.5">
                      Full Name <span className="text-[#641B35]">*</span>
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      value={form.name}
                      onChange={(e) => setForm({ ...form, name: e.target.value })}
                      className="w-full px-3.5 py-2.5 text-sm bg-[#F8F4EB] border border-[#E4DAC8] rounded-md text-[#1E171A] focus:outline-none focus:ring-2 focus:ring-[#C6A15B]"
                      placeholder="Your full name"
                    />
                    {errors.name && <p className="text-xs text-[#641B35] mt-1">{errors.name}</p>}
                  </div>

                  <div>
                    <label htmlFor="contact-phone" className="block text-sm font-medium text-[#4B1028] mb-1.5">
                      Phone / WhatsApp Number <span className="text-[#641B35]">*</span>
                    </label>
                    <input
                      id="contact-phone"
                      type="tel"
                      value={form.phone}
                      onChange={(e) => setForm({ ...form, phone: e.target.value })}
                      className="w-full px-3.5 py-2.5 text-sm bg-[#F8F4EB] border border-[#E4DAC8] rounded-md text-[#1E171A] focus:outline-none focus:ring-2 focus:ring-[#C6A15B]"
                      placeholder="+27 ..."
                    />
                    {errors.phone && <p className="text-xs text-[#641B35] mt-1">{errors.phone}</p>}
                  </div>
                </div>

                <div>
                  <label htmlFor="contact-topic" className="block text-sm font-medium text-[#4B1028] mb-1.5">
                    Enquiry Topic
                  </label>
                  <select
                    id="contact-topic"
                    value={form.topic}
                    onChange={(e) =>
                      setForm({
                        ...form,
                        topic: e.target.value as EnquiryFormState['topic'],
                      })
                    }
                    className="w-full px-3.5 py-2.5 text-sm bg-[#F8F4EB] border border-[#E4DAC8] rounded-md text-[#1E171A] focus:outline-none focus:ring-2 focus:ring-[#C6A15B]"
                  >
                    <option value="General Enquiry">General Enquiry</option>
                    <option value="Order & Delivery Question">Order &amp; Delivery Question</option>
                    <option value="Wholesale & Events">Wholesale &amp; Events</option>
                    <option value="Share Customer Experience">Share Customer Experience</option>
                  </select>
                </div>

                <div>
                  <label htmlFor="contact-message" className="block text-sm font-medium text-[#4B1028] mb-1.5">
                    Message <span className="text-[#641B35]">*</span>
                  </label>
                  <textarea
                    id="contact-message"
                    rows={5}
                    value={form.message}
                    onChange={(e) => setForm({ ...form, message: e.target.value })}
                    className="w-full px-3.5 py-2.5 text-sm bg-[#F8F4EB] border border-[#E4DAC8] rounded-md text-[#1E171A] focus:outline-none focus:ring-2 focus:ring-[#C6A15B]"
                    placeholder="Tell us about your order enquiry, event request, or tasting experience..."
                  />
                  {errors.message && <p className="text-xs text-[#641B35] mt-1">{errors.message}</p>}
                </div>

                <button
                  type="submit"
                  className="px-7 py-3 text-xs font-semibold uppercase tracking-[0.12em] text-[#F8F4EB] bg-[#4B1028] hover:bg-[#641B35] border border-[#C6A15B] rounded-md transition-colors cursor-pointer"
                >
                  Prepare WhatsApp Message
                </button>
              </form>
            )}
          </div>
        </div>
      </section>
    </div>
  );
};
