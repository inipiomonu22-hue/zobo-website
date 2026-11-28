import React from 'react';

interface BrandLogoProps {
  variant?: 'dark' | 'light';
  size?: 'sm' | 'md' | 'lg';
}

/**
 * Official GC ZOBO wordmark featuring the interlocking GC monogram mark
 * matching the official GC ZOBO brand sticker.
 */
export const BrandLogo: React.FC<BrandLogoProps> = ({
  variant = 'dark',
  size = 'md',
}) => {
  const textColor = variant === 'light' ? 'text-[#F8F4EB]' : 'text-[#4B1028]';
  const badgeBg = variant === 'light' ? '#330819' : '#4B1028';
  const goldAccent = '#E3C98F';
  const goldStroke = '#C6A15B';

  const iconSize = size === 'sm' ? 28 : size === 'lg' ? 38 : 32;
  const textClass =
    size === 'sm'
      ? 'text-lg tracking-[0.16em]'
      : size === 'lg'
        ? 'text-2xl sm:text-3xl tracking-[0.18em]'
        : 'text-xl tracking-[0.16em]';

  return (
    <span className="inline-flex items-center gap-2.5 whitespace-nowrap shrink-0 select-none">
      {/* Official Interlocking GC Gold Monogram Emblem */}
      <svg
        width={iconSize}
        height={iconSize}
        viewBox="0 0 40 40"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        className="shrink-0"
      >
        <circle cx="20" cy="20" r="18.5" fill={badgeBg} stroke={goldStroke} strokeWidth="1.5" />
        {/* Stylized Serif G */}
        <path
          d="M19.5 13.5C15.4 13.5 12.2 16.4 12.2 20.3C12.2 24.2 15.2 26.8 19 26.8C20.9 26.8 22.3 26.1 22.3 26.1V21.3H18.4"
          stroke={goldAccent}
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        {/* Stylized Interlocking C */}
        <path
          d="M27.8 15.4C26.5 14.1 24.8 13.5 23 13.5C19.6 13.5 17.2 16.3 17.2 20.1C17.2 23.9 19.8 26.8 23.4 26.8C25.2 26.8 26.8 26 27.9 24.7"
          stroke={goldStroke}
          strokeWidth="2"
          strokeLinecap="round"
        />
      </svg>
      <span className={`font-display font-semibold uppercase leading-none ${textClass} ${textColor}`}>
        GC ZOBO
      </span>
    </span>
  );
};
