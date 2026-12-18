import React from 'react';
import { Clock, Mail, MapPin } from 'lucide-react';
import { BRAND_CONFIG } from '../config/brand';

export default function UtilityBar() {
  return (
    <div className="bg-[#101418] text-[#B8C2CC] border-b border-[#343E48]/50 text-[12px] hidden lg:block">
      <div className="max-w-[1536px] mx-auto px-12 xl:px-20 h-9 flex items-center justify-between gap-6">
        <p className="font-mono-spec tracking-[0.06em] uppercase text-[11px] text-[#B8C2CC]">
          {BRAND_CONFIG.utilityHighlight}
        </p>

        <div className="flex items-center gap-6 font-mono-spec text-[11px]">
          <span className="inline-flex items-center gap-1.5">
            <Clock className="w-3.5 h-3.5 text-[#FF6B24]" strokeWidth={1.75} aria-hidden="true" />
            <span>{BRAND_CONFIG.contact.hours} (Demo)</span>
          </span>
          <span className="h-3 w-[1px] bg-[#343E48]" aria-hidden="true" />
          <a
            href="#contact"
            className="inline-flex items-center gap-1.5 hover:text-[#FFFFFF] transition-colors"
          >
            <Mail className="w-3.5 h-3.5 text-[#FF6B24]" strokeWidth={1.75} aria-hidden="true" />
            <span>{BRAND_CONFIG.contact.email}</span>
          </a>
          <span className="h-3 w-[1px] bg-[#343E48]" aria-hidden="true" />
          <span className="inline-flex items-center gap-1.5">
            <MapPin className="w-3.5 h-3.5 text-[#FF6B24]" strokeWidth={1.75} aria-hidden="true" />
            <span>{BRAND_CONFIG.contact.locationShort}</span>
          </span>
        </div>
      </div>
    </div>
  );
}
