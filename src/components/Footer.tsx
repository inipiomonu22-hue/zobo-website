import React from 'react';
import { Mail, MessageCircle } from 'lucide-react';
import { brandConfig } from '../config/brandConfig';
import { useRouter } from '../context/RouterContext';
import { buildWhatsAppUrl } from '../utils/whatsapp';
import { BrandLogo } from './BrandLogo';

export const Footer: React.FC = () => {
  const { navigate } = useRouter();
  const currentYear = new Date().getFullYear();
  const whatsappEnquiryUrl = buildWhatsAppUrl(brandConfig.whatsapp.generalEnquiryMessage);

  return (
    <footer className="bg-[#4B1028] text-[#F8F4EB] border-t-2 border-[#C6A15B]">
      <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-10 py-14 lg:py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-12">
          {/* Brand Summary */}
          <div className="lg:col-span-4">
            <a
              href="/"
              onClick={(e) => {
                e.preventDefault();
                navigate('/');
              }}
              className="inline-block mb-4 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E3C98F] rounded-sm"
            >
              <BrandLogo variant="light" size="md" />
            </a>
            <p className="font-display text-xl italic text-[#E3C98F] mb-3">
              &ldquo;{brandConfig.tagline}&rdquo;
            </p>
            <p className="text-sm text-[#F8F4EB]/85 leading-relaxed max-w-sm">
              Premium Hibiscus Fruit Infusion made from dried hibiscus calyces, red apple &amp; grape concentrates, date paste, and natural spices. Stay Refreshed Naturally.
            </p>
          </div>

          {/* Useful Links */}
          <div className="lg:col-span-3">
            <h3 className="text-xs font-semibold uppercase tracking-[0.16em] text-[#E3C98F] mb-4">
              Useful Links
            </h3>
            <ul className="space-y-2.5 text-sm">
              {[
                { label: 'Home', path: '/' },
                { label: 'About Us', path: '/about' },
                { label: 'Our Products', path: '/products' },
                { label: 'Gallery', path: '/gallery' },
                { label: 'Contact Us', path: '/contact' },
              ].map((link) => (
                <li key={link.label}>
                  <a
                    href={link.path}
                    onClick={(e) => {
                      e.preventDefault();
                      navigate(link.path);
                    }}
                    className="text-[#F8F4EB]/90 hover:text-[#E3C98F] transition-colors"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Official Bottle Pricing Reference */}
          <div className="lg:col-span-2">
            <h3 className="text-xs font-semibold uppercase tracking-[0.16em] text-[#E3C98F] mb-4">
              Bottle Sizes
            </h3>
            <ul className="space-y-2.5 text-sm text-[#F8F4EB]/90 tabular-nums">
              <li className="flex items-center justify-between border-b border-[#C6A15B]/25 pb-1.5">
                <span>200ml bottle</span>
                <span className="font-semibold text-[#E3C98F]">R20.00</span>
              </li>
              <li className="flex items-center justify-between border-b border-[#C6A15B]/25 pb-1.5">
                <span>350ml bottle</span>
                <span className="font-semibold text-[#E3C98F]">R30.00</span>
              </li>
              <li className="flex items-center justify-between pb-1">
                <span>500ml bottle</span>
                <span className="font-semibold text-[#E3C98F]">R50.00</span>
              </li>
            </ul>
          </div>

          {/* Customer Contact & WhatsApp Desk */}
          <div className="lg:col-span-3">
            <h3 className="text-xs font-semibold uppercase tracking-[0.16em] text-[#E3C98F] mb-4">
              Customer Contact
            </h3>
            <div className="p-5 bg-[#173D2B] border border-[#C6A15B]/60 rounded-xl space-y-3">
              <div>
                <p className="text-xs uppercase tracking-[0.12em] text-[#E3C98F] mb-0.5">
                  WhatsApp Ordering &amp; Care
                </p>
                <p className="text-base font-semibold text-white tabular-nums">
                  WhatsApp: {brandConfig.whatsapp.displayNumber}
                </p>
              </div>
              {brandConfig.contact.email && (
                <div className="flex items-center gap-2 text-xs text-[#F8F4EB]/90">
                  <Mail className="w-3.5 h-3.5 text-[#E3C98F] shrink-0" />
                  <a
                    href={`mailto:${brandConfig.contact.email}`}
                    className="hover:text-[#E3C98F] truncate"
                  >
                    {brandConfig.contact.email}
                  </a>
                </div>
              )}
              <a
                href={whatsappEnquiryUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 text-xs font-semibold uppercase tracking-[0.1em] text-[#4B1028] bg-[#E3C98F] hover:bg-[#C6A15B] rounded-md transition-colors"
              >
                <MessageCircle className="w-4 h-4" />
                <span>Order on WhatsApp</span>
              </a>
            </div>
          </div>
        </div>

        {/* Bottom Copyright */}
        <div className="mt-12 pt-7 border-t border-[#C6A15B]/30 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-[#F8F4EB]/75">
          <p>© {currentYear} {brandConfig.brandName}. All rights reserved.</p>
          <p>
            Official Prices in South African Rand (ZAR) · WhatsApp: {brandConfig.whatsapp.displayNumber}
          </p>
        </div>
      </div>
    </footer>
  );
};
