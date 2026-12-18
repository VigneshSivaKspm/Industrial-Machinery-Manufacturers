import React from 'react';

export default function FacilityMapIllustration({
  facilities,
  selectedId,
  onSelect,
}) {
  const zones = [
    { id: 'design-studio', x: 30, y: 30, w: 170, h: 110, short: '01 DESIGN STUDIO' },
    { id: 'cnc-machining', x: 215, y: 30, w: 200, h: 110, short: '02 CNC MACHINING' },
    { id: 'fabrication-workshop', x: 430, y: 30, w: 200, h: 110, short: '03 FABRICATION' },
    { id: 'welding-area', x: 645, y: 30, w: 165, h: 110, short: '04 WELDING BAY' },
    { id: 'machine-assembly', x: 30, y: 160, w: 245, h: 120, short: '05 MACHINE ASSEMBLY' },
    { id: 'electrical-integration', x: 290, y: 160, w: 185, h: 120, short: '06 ELECTRICAL' },
    { id: 'quality-inspection', x: 490, y: 160, w: 155, h: 120, short: '07 QUALITY LAB' },
    { id: 'testing-validation', x: 660, y: 160, w: 150, h: 120, short: '08 TESTING BAY' },
    { id: 'spare-parts', x: 30, y: 300, w: 375, h: 85, short: '09 SPARE PARTS STORAGE' },
    { id: 'dispatch-area', x: 420, y: 300, w: 390, h: 85, short: '10 DISPATCH & LOGISTICS' },
  ];

  return (
    <div className="rounded-[8px] border border-[#DCE2E8] bg-[#101418] overflow-hidden shadow-md">
      <div className="px-4 sm:px-5 py-3 bg-[#1C232B] border-b border-[#343E48] flex flex-col sm:flex-row sm:items-center justify-between gap-2">
        <span className="font-mono-spec text-[11px] uppercase tracking-[0.14em] text-[#FF6B24] font-semibold">
          Interactive Conceptual Facility Floorplan
        </span>
        <span className="font-mono-spec text-[11px] text-[#E9B949]">
          Conceptual manufacturing infrastructure — demonstration content.
        </span>
      </div>

      <div className="p-4 sm:p-6 blueprint-grid-dark">
        <svg
          viewBox="0 0 840 415"
          className="w-full h-auto block"
          role="img"
          aria-label="Interactive conceptual manufacturing facility layout diagram"
        >
          <rect
            x="14"
            y="14"
            width="812"
            height="387"
            fill="none"
            stroke="#343E48"
            strokeWidth="1.5"
          />

          {zones.map((z) => {
            const isSelected = z.id === selectedId;
            const facility = facilities.find((f) => f.id === z.id);
            return (
              <g
                key={z.id}
                onClick={() => onSelect(z.id)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    onSelect(z.id);
                  }
                }}
                tabIndex={0}
                role="button"
                aria-label={`Select ${facility?.name || z.short}`}
                aria-pressed={isSelected}
                className="cursor-pointer focus:outline-none"
              >
                <rect
                  x={z.x}
                  y={z.y}
                  width={z.w}
                  height={z.h}
                  rx="4"
                  fill={isSelected ? '#FF6B24' : '#1C232B'}
                  fillOpacity={isSelected ? '0.18' : '0.9'}
                  stroke={isSelected ? '#FF6B24' : '#52616F'}
                  strokeWidth={isSelected ? '2' : '1.2'}
                />
                <text
                  x={z.x + 12}
                  y={z.y + 26}
                  fill={isSelected ? '#FF6B24' : '#B8C2CC'}
                  fontSize="11"
                  fontWeight="600"
                  fontFamily="IBM Plex Mono, monospace"
                >
                  {z.short}
                </text>
                <text
                  x={z.x + 12}
                  y={z.y + 48}
                  fill="#FFFFFF"
                  fontSize="12"
                  fontWeight="600"
                  fontFamily="Space Grotesk, sans-serif"
                >
                  {facility?.name}
                </text>
                <text
                  x={z.x + 12}
                  y={z.y + z.h - 14}
                  fill={isSelected ? '#FFFFFF' : '#B8C2CC'}
                  fillOpacity="0.8"
                  fontSize="10"
                  fontFamily="IBM Plex Mono, monospace"
                >
                  {isSelected ? 'ACTIVE SELECTION' : 'CLICK TO INSPECT'}
                </text>
              </g>
            );
          })}
        </svg>
      </div>
    </div>
  );
}
