import React, { useEffect, useState } from 'react';

interface SafeImageProps {
  src: string;
  alt: string;
  className?: string;
  loading?: 'lazy' | 'eager';
  fallbackTitle?: string;
}

/**
 * Resilient image component enforcing zero-broken-image fallback styling.
 */
export const SafeImage: React.FC<SafeImageProps> = ({
  src,
  alt,
  className = 'w-full h-full object-cover',
  loading = 'lazy',
  fallbackTitle = 'GC ZOBO Hibiscus Beverage',
}) => {
  const [hasError, setHasError] = useState(false);

  useEffect(() => {
    setHasError(false);
  }, [src]);

  if (hasError || !src) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex flex-col items-center justify-center bg-gradient-to-br from-[#4B1028] via-[#641B35] to-[#330819] p-6 text-center ${className}`}
      >
        <svg
          width="40"
          height="40"
          viewBox="0 0 36 36"
          fill="none"
          aria-hidden="true"
          className="mb-3 text-[#E3C98F]"
        >
          <path
            d="M18 4C14.5 9.2 10.5 12.8 10.5 18.2C10.5 22.8 13.8 26.5 18 26.5C22.2 26.5 25.5 22.8 25.5 18.2C25.5 12.8 21.5 9.2 18 4Z"
            stroke="currentColor"
            strokeWidth="1.6"
          />
          <path
            d="M11.5 25.5C13.5 28.5 15.8 30 18 30C20.2 30 22.5 28.5 24.5 25.5"
            stroke="#C6A15B"
            strokeWidth="1.6"
            strokeLinecap="round"
          />
        </svg>
        <span className="font-display text-lg font-semibold text-[#F8F4EB]">{fallbackTitle}</span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      loading={loading}
      referrerPolicy="no-referrer"
      onError={() => setHasError(true)}
      className={className}
    />
  );
};
