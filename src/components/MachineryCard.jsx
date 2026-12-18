import React from 'react';
import { ArrowUpRight } from 'lucide-react';

export default function MachineryCard({
  machine,
  index,
  onSelect,
}) {
  const isAlternate = index % 2 === 1;

  return (
    <article
      data-aos="fade-up"
      data-aos-delay={Math.min((index % 3) * 80, 160)}
      className="group rounded-[8px] border border-[#DCE2E8] bg-[#FFFFFF] overflow-hidden hover:border-[#343E48]/60 transition-colors duration-200 flex flex-col justify-between"
    >
      <div>
        {/* Image & Technical Overlay Bar */}
        <div className="relative aspect-[16/10] bg-[#101418] overflow-hidden border-b border-[#DCE2E8]">
          <img
            src={machine.image}
            alt={machine.imageAlt}
            loading="lazy"
            width="800"
            height="500"
            className="w-full h-full object-cover industrial-img-zoom"
          />
          <div
            className="absolute inset-0 bg-gradient-to-t from-[#101418]/75 via-transparent to-transparent pointer-events-none"
            aria-hidden="true"
          />
          <div className="absolute top-3 left-3 flex items-center gap-2">
            <span className="px-2.5 py-1 rounded-[4px] bg-[#101418]/90 border border-[#343E48] font-mono-spec text-[11px] font-semibold text-[#FF6B24] tracking-wider">
              {machine.modelShort}
            </span>
            <span className="px-2.5 py-1 rounded-[4px] bg-[#FFFFFF]/92 font-mono-spec text-[11px] text-[#18212A] font-medium">
              {machine.category}
            </span>
          </div>
          <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between text-[#FFFFFF] font-mono-spec text-[11px]">
            <span className="bg-[#101418]/85 px-2.5 py-1 rounded-[4px] border border-[#343E48]/80">
              Illustrative Demo Model
            </span>
            {isAlternate && (
              <span className="text-[#E9B949] bg-[#101418]/85 px-2 py-1 rounded-[4px]">
                Configurable Concept
              </span>
            )}
          </div>
        </div>

        {/* Content */}
        <div className="p-6">
          <div className="font-mono-spec text-[11px] uppercase tracking-[0.14em] text-[#C74712] font-semibold mb-1.5">
            {machine.model}
          </div>
          <h3 className="type-supporting-heading text-[#18212A] mb-2.5">
            {machine.name}
          </h3>
          <p className="text-[15px] leading-[1.6] text-[#52616F] mb-5">
            {machine.description}
          </p>

          {/* Specification Strip */}
          <div className="p-3.5 rounded-[5px] bg-[#F5F7F9] border border-[#DCE2E8] space-y-2">
            <div className="flex items-center justify-between gap-2 text-[13px]">
              <span className="text-[#52616F]">Illustrative Spec</span>
              <span className="font-mono-spec font-semibold text-[#18212A] text-right">
                {machine.illustrativeSpec}
              </span>
            </div>
            <div className="flex items-center justify-between gap-2 text-[13px] pt-2 border-t border-[#DCE2E8]">
              <span className="text-[#52616F]">Intended Application</span>
              <span className="font-medium text-[#18212A] text-right truncate max-w-[60%]">
                {machine.intendedApplicationShort}
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Footer CTA */}
      <div className="px-6 pb-6 pt-1">
        <button
          type="button"
          onClick={() => onSelect(machine)}
          className="w-full min-h-[46px] px-4 py-2.5 rounded-[5px] border border-[#343E48]/35 bg-[#F5F7F9] text-[#18212A] font-display font-semibold text-[14px] inline-flex items-center justify-between hover:bg-[#101418] hover:text-[#FFFFFF] hover:border-[#101418] transition-colors cursor-pointer"
        >
          <span>View Technical Specifications</span>
          <ArrowUpRight className="w-4 h-4 text-[#FF6B24]" strokeWidth={2} aria-hidden="true" />
        </button>
      </div>
    </article>
  );
}
