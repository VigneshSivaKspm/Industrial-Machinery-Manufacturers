import React from 'react';
import { MapPin } from 'lucide-react';

export default function LocationIllustration() {
  return (
    <div className="rounded-[6px] border border-[#343E48] bg-[#090D11] overflow-hidden">
      <div className="px-4 py-2 bg-[#1C232B] border-b border-[#343E48] flex items-center justify-between">
        <span className="font-mono-spec text-[10px] uppercase tracking-[0.14em] text-[#B8C2CC]">
          Conceptual Industrial Corridor Map
        </span>
        <span className="font-mono-spec text-[10px] text-[#E9B949]">
          Demo Placeholder
        </span>
      </div>

      <div className="relative p-4 blueprint-grid-dark">
        <svg
          viewBox="0 0 460 170"
          className="w-full h-auto block"
          role="img"
          aria-label="Conceptual industrial estate map placeholder for Tamil Nadu, India"
        >
          {/* Industrial Grid Roads */}
          <line x1="20" y1="55" x2="440" y2="55" stroke="#343E48" strokeWidth="6" />
          <line x1="20" y1="125" x2="440" y2="125" stroke="#343E48" strokeWidth="4" />
          <line x1="120" y1="15" x2="120" y2="160" stroke="#343E48" strokeWidth="5" />
          <line x1="310" y1="15" x2="310" y2="160" stroke="#343E48" strokeWidth="4" />

          {/* Industrial Blocks */}
          <rect x="145" y="70" width="140" height="42" rx="3" fill="#1C232B" stroke="#52616F" strokeWidth="1" />
          <rect x="330" y="70" width="90" height="42" rx="3" fill="#1C232B" stroke="#52616F" strokeWidth="1" />
          <rect x="35" y="70" width="65" height="42" rx="3" fill="#1C232B" stroke="#52616F" strokeWidth="1" />

          {/* Target Pin */}
          <circle cx="215" cy="91" r="18" fill="#FF6B24" fillOpacity="0.2" />
          <circle cx="215" cy="91" r="6" fill="#FF6B24" />
          <text
            x="215"
            y="34"
            textAnchor="middle"
            fill="#FFFFFF"
            fontSize="11"
            fontFamily="IBM Plex Mono, monospace"
          >
            INDUSTRIAL AREA // TAMIL NADU (PLACEHOLDER)
          </text>
        </svg>

        <div className="mt-2 flex items-center gap-2 font-mono-spec text-[11px] text-[#B8C2CC]">
          <MapPin className="w-3.5 h-3.5 text-[#FF6B24] shrink-0" strokeWidth={1.75} aria-hidden="true" />
          <span>Illustrative location schematic — no live map API connected.</span>
        </div>
      </div>
    </div>
  );
}
