import React from 'react';

interface BrandLogoProps {
  variant?: 'dark' | 'light';
  size?: 'sm' | 'md' | 'lg';
}

/**
 * Luxury GC ZOBO wordmark paired with a maroon, gold, and dark forest green
 * hibiscus calyx mark suitable for headers, product packaging, and footer.
 */
export const BrandLogo: React.FC<BrandLogoProps> = ({
  variant = 'dark',
  size = 'md',
}) => {
  const textColor = variant === 'light' ? 'text-[#F8F4EB]' : 'text-[#4B1028]';
  const calyxStroke = variant === 'light' ? '#E3C98F' : '#4B1028';
  const goldAccent = '#C6A15B';
  const leafColor = variant === 'light' ? '#7BB08E' : '#173D2B';

  const iconSize = size === 'sm' ? 24 : size === 'lg' ? 34 : 28;
  const textClass =
    size === 'sm'
      ? 'text-lg tracking-[0.16em]'
      : size === 'lg'
        ? 'text-2xl sm:text-3xl tracking-[0.18em]'
        : 'text-xl tracking-[0.16em]';

  return (
    <span className="inline-flex items-center gap-2.5 whitespace-nowrap shrink-0 select-none">
      <svg
        width={iconSize}
        height={iconSize}
        viewBox="0 0 36 36"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        className="shrink-0"
      >
        {/* Outer Gold Frame Accent */}
        <circle cx="18" cy="18" r="16.5" stroke={goldAccent} strokeWidth="1" strokeOpacity="0.55" />
        {/* Hibiscus Calyx */}
        <path
          d="M18 5C14.7 9.9 11 13.3 11 18.2C11 22.5 14.1 26 18 26C21.9 26 25 22.5 25 18.2C25 13.3 21.3 9.9 18 5Z"
          stroke={calyxStroke}
          strokeWidth="1.75"
          strokeLinejoin="round"
        />
        <path
          d="M18 10C15.9 13.6 14 16.1 14 19C14 21.5 15.7 23.4 18 23.4C20.3 23.4 22 21.5 22 19C22 16.1 20.1 13.6 18 10Z"
          fill={goldAccent}
          fillOpacity="0.22"
        />
        <path
          d="M18 11.5V24"
          stroke={goldAccent}
          strokeWidth="1.5"
          strokeLinecap="round"
        />
        {/* Dark Forest Green Calyx Base */}
        <path
          d="M11.8 25.2C13.7 28 15.9 29.4 18 29.4C20.1 29.4 22.3 28 24.2 25.2"
          stroke={leafColor}
          strokeWidth="1.8"
          strokeLinecap="round"
        />
        <circle cx="18" cy="11.2" r="1.4" fill={goldAccent} />
      </svg>
      <span className={`font-display font-semibold uppercase leading-none ${textClass} ${textColor}`}>
        GC ZOBO
      </span>
    </span>
  );
};
