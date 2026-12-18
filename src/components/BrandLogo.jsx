import React, { useState } from 'react';
import { BRAND_CONFIG } from '../config/brand';

export default function BrandLogo({
  surface = 'light',
  showDescriptor = false,
  compact = false,
  className = '',
}) {
  const [imgSrc, setImgSrc] = useState(
    BRAND_CONFIG.localLogoAsset || BRAND_CONFIG.officialLogoUrl
  );

  const handleImgError = () => {
    if (imgSrc !== BRAND_CONFIG.officialLogoUrl) {
      setImgSrc(BRAND_CONFIG.officialLogoUrl);
    }
  };

  const isDark = surface === 'dark';

  return (
    <div className={`inline-flex items-center gap-3 select-none ${className}`}>
      <div
        className={`shrink-0 flex items-center justify-center rounded-[5px] ${
          isDark
            ? 'bg-[#F5F7F9] px-1.5 py-1 border border-[#DCE2E8]/40'
            : 'bg-transparent'
        }`}
      >
        <img
          src={imgSrc}
          onError={handleImgError}
          alt={`${BRAND_CONFIG.businessName} official logo`}
          width="48"
          height="48"
          className={
            compact
              ? 'h-[36px] md:h-[44px] w-auto object-contain block'
              : 'h-[38px] md:h-[48px] w-auto object-contain block'
          }
        />
      </div>

      <div className="flex flex-col leading-none">
        <span
          className={`font-display font-bold tracking-tight ${
            compact ? 'text-[17px] md:text-[20px]' : 'text-[19px] md:text-[22px]'
          } ${isDark ? 'text-[#FFFFFF]' : 'text-[#18212A]'}`}
        >
          {BRAND_CONFIG.businessName}
        </span>
        {showDescriptor && (
          <span
            className={`mt-1 font-mono-spec text-[10px] md:text-[11px] uppercase tracking-[0.14em] ${
              isDark ? 'text-[#B8C2CC]' : 'text-[#52616F]'
            }`}
          >
            {BRAND_CONFIG.shortDescriptor}
          </span>
        )}
      </div>
    </div>
  );
}
