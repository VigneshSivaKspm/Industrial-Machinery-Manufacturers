import React from 'react';

export default function SectionHeading({
  number,
  eyebrow,
  title,
  description,
  surface = 'light',
  align = 'left',
  className = '',
}) {
  const isDark = surface === 'dark';

  return (
    <div
      className={`${
        align === 'split'
          ? 'grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-12 items-end'
          : 'max-w-3xl'
      } ${className}`}
    >
      <div className={align === 'split' ? 'lg:col-span-7' : ''}>
        <div className="flex items-center gap-3 mb-4">
          {number && (
            <span
              className={`font-mono-spec text-[12px] font-semibold px-2 py-0.5 rounded-[4px] border ${
                isDark
                  ? 'border-[#343E48] bg-[#1C232B] text-[#FF6B24]'
                  : 'border-[#DCE2E8] bg-[#FFFFFF] text-[#C74712]'
              }`}
            >
              {number}
            </span>
          )}
          <span
            className={`h-[1px] w-8 ${
              isDark ? 'bg-[#FF6B24]' : 'bg-[#C74712]'
            }`}
            aria-hidden="true"
          />
          <span
            className={`font-mono-spec text-[12px] uppercase tracking-[0.16em] font-medium ${
              isDark ? 'text-[#B8C2CC]' : 'text-[#52616F]'
            }`}
          >
            {eyebrow}
          </span>
        </div>

        <h2
          className={`type-section-heading ${
            isDark ? 'text-[#FFFFFF]' : 'text-[#18212A]'
          }`}
        >
          {title}
        </h2>
      </div>

      {description && (
        <div className={align === 'split' ? 'lg:col-span-5' : 'mt-4'}>
          <p
            className={`text-[15px] md:text-[17px] leading-[1.65] ${
              isDark ? 'text-[#B8C2CC]' : 'text-[#52616F]'
            }`}
          >
            {description}
          </p>
        </div>
      )}
    </div>
  );
}
