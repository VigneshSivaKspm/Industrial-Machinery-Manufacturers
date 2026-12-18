import React from 'react';

export default function IndustryTabs({ industries, activeId, onChange }) {
  return (
    <div
      role="tablist"
      aria-label="Industrial application sectors"
      className="flex lg:flex-col gap-2 overflow-x-auto no-scrollbar pb-2 lg:pb-0"
    >
      {industries.map((industry, idx) => {
        const isSelected = industry.id === activeId;
        return (
          <button
            key={industry.id}
            role="tab"
            id={`tab-${industry.id}`}
            aria-selected={isSelected}
            aria-controls={`panel-${industry.id}`}
            type="button"
            onClick={() => onChange(industry.id)}
            className={`shrink-0 lg:w-full min-h-[48px] px-4 py-3 rounded-[5px] border text-left transition-all cursor-pointer flex items-center justify-between gap-3 ${
              isSelected
                ? 'bg-[#101418] border-[#101418] text-[#FFFFFF] shadow-sm'
                : 'bg-[#FFFFFF] border-[#DCE2E8] text-[#18212A] hover:border-[#343E48]/60 hover:bg-[#F5F7F9]'
            }`}
          >
            <span className="font-display font-semibold text-[14px] md:text-[15px] whitespace-nowrap lg:whitespace-normal">
              {industry.name}
            </span>
            <span
              className={`font-mono-spec text-[11px] shrink-0 ${
                isSelected ? 'text-[#FF6B24]' : 'text-[#52616F]'
              }`}
            >
              {String(idx + 1).padStart(2, '0')}
            </span>
          </button>
        );
      })}
    </div>
  );
}
