import React from 'react';

export const BRAND_LOGO_SRC = '/assets/aistudio/1798442280631_317b8e9d.png';

interface BrandLogoProps {
  className?: string;
  alt?: string;
  variant?: 'plain' | 'sticker' | 'stamp';
}

/**
 * Reusable GECCKO GAME brand logo component pointing directly to the
 * uploaded local studio logo asset.
 */
export const BrandLogo: React.FC<BrandLogoProps> = ({
  className = 'h-10 w-auto',
  alt = 'GECCKO GAME',
  variant = 'plain',
}) => {
  if (variant === 'sticker') {
    return (
      <span className="inline-flex items-center justify-center rounded-xl bg-white border-2 border-[#5C3419] shadow-[0_2px_0_#5C3419] px-1.5 py-0.5 overflow-hidden select-none">
        <img
          src={BRAND_LOGO_SRC}
          alt={alt}
          draggable={false}
          className={`object-contain pointer-events-none ${className}`}
        />
      </span>
    );
  }

  if (variant === 'stamp') {
    return (
      <img
        src={BRAND_LOGO_SRC}
        alt={alt}
        draggable={false}
        className={`object-contain pointer-events-none select-none mix-blend-multiply ${className}`}
      />
    );
  }

  return (
    <img
      src={BRAND_LOGO_SRC}
      alt={alt}
      draggable={false}
      className={`object-contain pointer-events-none select-none ${className}`}
    />
  );
};
