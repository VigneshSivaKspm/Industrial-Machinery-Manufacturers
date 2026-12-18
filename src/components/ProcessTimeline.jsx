import React from 'react';

export default function ProcessTimeline({ stages }) {
  return (
    <div className="relative">
      {/* Desktop Horizontal Scrollable / Grid Technical Timeline */}
      <div className="hidden lg:grid grid-cols-5 gap-x-5 gap-y-8 relative">
        {stages.map((stage, idx) => (
          <article
            key={stage.stage}
            data-aos="fade-up"
            data-aos-delay={Math.min((idx % 5) * 70, 280)}
            className="relative flex flex-col rounded-[6px] border border-[#343E48] bg-[#1C232B] overflow-hidden group"
          >
            {/* Blueprint connector line on top */}
            <div className="h-[3px] w-full bg-[#343E48] group-hover:bg-[#FF6B24] transition-colors" />

            <div className="aspect-[16/10] bg-[#090D11] overflow-hidden relative">
              <img
                src={stage.image}
                alt={stage.imageAlt}
                loading="lazy"
                className="w-full h-full object-cover industrial-img-zoom opacity-90"
              />
              <span className="absolute top-2.5 left-2.5 px-2 py-0.5 rounded-[4px] bg-[#101418]/90 border border-[#343E48] font-mono-spec text-[11px] font-semibold text-[#FF6B24]">
                Stage {stage.stage}
              </span>
            </div>

            <div className="p-4 flex-1 flex flex-col justify-between">
              <div>
                <h3 className="font-display font-semibold text-[16px] text-[#FFFFFF] mb-2">
                  {stage.title}
                </h3>
                <p className="text-[13px] leading-[1.6] text-[#B8C2CC]">
                  {stage.description}
                </p>
              </div>
              <div className="mt-4 pt-3 border-t border-[#343E48]/60 flex items-center justify-between font-mono-spec text-[10px] uppercase tracking-wider text-[#B8C2CC]/75">
                <span>Workflow Concept</span>
                <span>{stage.stage}/10</span>
              </div>
            </div>
          </article>
        ))}
      </div>

      {/* Mobile & Tablet Vertical Technical Timeline */}
      <div className="lg:hidden relative pl-6 border-l-2 border-[#343E48] space-y-6">
        {stages.map((stage) => (
          <article
            key={stage.stage}
            className="relative rounded-[6px] border border-[#343E48] bg-[#1C232B] overflow-hidden"
          >
            {/* Timeline node dot */}
            <span
              className="absolute -left-[31px] top-6 w-3 h-3 rounded-full bg-[#FF6B24] border-2 border-[#101418]"
              aria-hidden="true"
            />
            <div className="grid grid-cols-1 sm:grid-cols-12">
              <div className="sm:col-span-4 aspect-[16/10] sm:aspect-auto bg-[#090D11]">
                <img
                  src={stage.image}
                  alt={stage.imageAlt}
                  loading="lazy"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="sm:col-span-8 p-4 sm:p-5">
                <span className="font-mono-spec text-[11px] font-semibold text-[#FF6B24] uppercase tracking-wider">
                  Stage {stage.stage}
                </span>
                <h3 className="font-display font-semibold text-[17px] text-[#FFFFFF] mt-1 mb-2">
                  {stage.title}
                </h3>
                <p className="text-[14px] leading-[1.6] text-[#B8C2CC]">
                  {stage.description}
                </p>
              </div>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
