import React from 'react';
import SectionHeading from '../components/SectionHeading';
import DemoNotice from '../components/DemoNotice';
import ComparisonTable from '../components/ComparisonTable';
import hp50Img from '../assets/hydraulic/hp-50.jpg';
import hp100Img from '../assets/hydraulic/hp-100.jpg';
import hp200Img from '../assets/hydraulic/hp-200.jpg';
import {
  COMPARISON_MODELS,
  COMPARISON_ROWS,
  SPECIFICATION_EXPLANATIONS,
} from '../data/specifications';
import { MACHINERY_CATALOGUE } from '../data/machinery';

export default function MachineryComparison({ onInspectModel }) {
  const thumbnails = {
    'hp-50': hp50Img,
    'hp-100': hp100Img,
    'hp-200': hp200Img,
  };

  const handleSelectModel = (modelId) => {
    const match =
      MACHINERY_CATALOGUE.find((m) => m.id === modelId) ||
      MACHINERY_CATALOGUE.find((m) => m.id === 'hp-100');
    if (match) {
      onInspectModel?.(match);
    }
  };

  return (
    <section
      id="comparison"
      className="py-16 md:py-24 lg:py-28 bg-[#E9EDF1] border-b border-[#DCE2E8]"
    >
      <div className="max-w-[1536px] mx-auto px-4 sm:px-6 lg:px-12 xl:px-20 space-y-10 md:space-y-12">
        <div className="space-y-5">
          <SectionHeading
            number="08"
            eyebrow="Technical Specification Matrix"
            title="Compare Capabilities. Understand the Engineering."
            description="Review illustrative hydraulic press configurations side by side. Actual machinery selection always depends on application-specific engineering assessment rather than nominal ratings alone."
            align="split"
          />
          <DemoNotice text="All comparison values are fictional demonstration specifications — not validated machine ratings or engineering recommendations." />
        </div>

        <div data-aos="fade-up">
          <ComparisonTable
            models={COMPARISON_MODELS}
            rows={COMPARISON_ROWS}
            thumbnails={thumbnails}
            onSelectModel={handleSelectModel}
          />
        </div>

        {/* Concise Technical Parameter Explanations */}
        <div className="pt-4 space-y-5">
          <h3 className="font-mono-spec text-[12px] uppercase tracking-[0.15em] text-[#18212A] font-semibold">
            Understanding Selection Parameters
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {SPECIFICATION_EXPLANATIONS.map((item) => (
              <div
                key={item.term}
                className="p-5 rounded-[6px] bg-[#FFFFFF] border border-[#DCE2E8]"
              >
                <h4 className="font-display font-semibold text-[15px] text-[#C74712] mb-1.5">
                  {item.term}
                </h4>
                <p className="text-[13px] md:text-[14px] leading-[1.6] text-[#52616F]">
                  {item.explanation}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
