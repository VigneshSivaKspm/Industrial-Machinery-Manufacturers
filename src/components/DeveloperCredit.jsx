import React from 'react';
import { BRAND_CONFIG } from '../config/brand';

export default function DeveloperCredit() {
  const { prefix, name, url } = BRAND_CONFIG.developerAttribution;

  return (
    <div className="w-full border-t border-[#343E48]/60 pt-5 pb-2 bg-[#090D11]">
      <p className="text-center text-[13px] md:text-[14px] leading-none whitespace-nowrap">
        <span className="text-[#B8C2CC] font-medium">{prefix} </span>
        <a
          href={url}
          target="_blank"
          rel="noopener noreferrer"
          className="legendary-one-credit-link inline-block font-display font-bold focus-visible:outline-2 focus-visible:outline-[#22C8F4] focus-visible:outline-offset-4 rounded-[3px]"
        >
          <span className="legendary-one-credit-text">{name}</span>
        </a>
      </p>
    </div>
  );
}
