import React, { useState } from 'react';
import { Menu, ShoppingBag, X } from 'lucide-react';
import { brandConfig } from '../config/brandConfig';
import { useCart } from '../context/CartContext';
import { useRouter } from '../context/RouterContext';
import { BrandLogo } from './BrandLogo';

interface NavItem {
  label: string;
  path: string;
  hash?: string;
}

const NAV_ITEMS: NavItem[] = [
  { label: 'Home', path: '/' },
  { label: 'About Us', path: '/about' },
  { label: 'Our Products', path: '/products' },
  { label: 'Why GC ZOBO', path: '/', hash: 'why-gc-zobo' },
  { label: 'Gallery', path: '/gallery' },
  { label: 'Contact', path: '/contact' },
];

export const Header: React.FC = () => {
  const { pathname, navigate } = useRouter();
  const { totalItems, openDrawer } = useCart();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleNavClick = (item: NavItem) => {
    setMobileMenuOpen(false);
    navigate(item.path, item.hash ? { hash: item.hash } : undefined);
  };

  const isItemActive = (item: NavItem) => {
    if (item.hash) return false;
    if (item.path === '/') return pathname === '/';
    return pathname === item.path || pathname.startsWith(`${item.path}/`);
  };

  return (
    <header className="sticky top-0 z-40 w-full bg-[#F8F4EB]/95 backdrop-blur-md border-b border-[#C6A15B]/35">
      <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-10 h-16 lg:h-20 flex items-center justify-between gap-8">
        {/* Zone 1: Brand Wordmark */}
        <a
          href="/"
          onClick={(e) => {
            e.preventDefault();
            handleNavClick({ label: 'Home', path: '/' });
          }}
          className="focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C6A15B] rounded-sm shrink-0"
          aria-label="GC ZOBO Home"
        >
          <BrandLogo variant="dark" size="md" />
        </a>

        {/* Zone 2: Clean Single-Line Navigation Links */}
        <nav aria-label="Main navigation" className="hidden lg:flex items-center gap-7">
          {NAV_ITEMS.map((item) => {
            const active = isItemActive(item);
            return (
              <a
                key={`${item.path}-${item.label}`}
                href={item.hash ? `${item.path}#${item.hash}` : item.path}
                onClick={(e) => {
                  e.preventDefault();
                  handleNavClick(item);
                }}
                className={`relative py-1 text-sm font-medium transition-colors duration-200 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C6A15B] rounded-sm ${
                  active
                    ? 'text-[#4B1028] font-semibold'
                    : 'text-[#5A4E52] hover:text-[#4B1028]'
                }`}
              >
                {item.label}
                {active && (
                  <span
                    aria-hidden="true"
                    className="absolute left-0 right-0 -bottom-0.5 h-[2px] bg-[#C6A15B]"
                  />
                )}
              </a>
            );
          })}
        </nav>

        {/* Zone 3: Cart Trigger & Direct WhatsApp Order Now CTA */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={openDrawer}
            aria-label={`Open shopping cart (${totalItems} items)`}
            className="relative inline-flex items-center justify-center min-w-[44px] min-h-[44px] px-2.5 text-[#4B1028] hover:text-[#641B35] transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C6A15B] rounded-md cursor-pointer"
          >
            <ShoppingBag className="w-5 h-5" strokeWidth={1.85} />
            {totalItems > 0 && (
              <span className="ml-1.5 text-xs font-semibold tabular-nums text-[#4B1028]">
                ({totalItems})
              </span>
            )}
          </button>

          <a
            href={brandConfig.whatsapp.directUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden sm:inline-flex items-center justify-center px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.12em] text-[#F8F4EB] bg-[#4B1028] hover:bg-[#641B35] border border-[#C6A15B] rounded-md transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C6A15B]"
          >
            Order Now
          </a>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileMenuOpen}
            className="lg:hidden inline-flex items-center justify-center min-w-[44px] min-h-[44px] text-[#4B1028] hover:text-[#641B35] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C6A15B] rounded-md cursor-pointer"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileMenuOpen && (
        <div className="lg:hidden border-t border-[#C6A15B]/30 bg-[#F8F4EB] px-4 py-5">
          <nav aria-label="Mobile navigation" className="flex flex-col gap-1">
            {NAV_ITEMS.map((item) => {
              const active = isItemActive(item);
              return (
                <a
                  key={`mobile-${item.path}-${item.label}`}
                  href={item.hash ? `${item.path}#${item.hash}` : item.path}
                  onClick={(e) => {
                    e.preventDefault();
                    handleNavClick(item);
                  }}
                  className={`px-3 py-3 text-base font-medium rounded-md transition-colors ${
                    active
                      ? 'bg-[#4B1028] text-[#E3C98F]'
                      : 'text-[#1E171A] hover:bg-[#EFE8DA]'
                  }`}
                >
                  {item.label}
                </a>
              );
            })}
            <div className="pt-3 mt-2 border-t border-[#E4DAC8] flex flex-col gap-2">
              <a
                href={brandConfig.whatsapp.directUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setMobileMenuOpen(false)}
                className="w-full py-3 px-4 text-center text-xs font-semibold uppercase tracking-[0.12em] text-[#F8F4EB] bg-[#4B1028] border border-[#C6A15B] rounded-md transition-colors"
              >
                Order Now on WhatsApp
              </a>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
};
