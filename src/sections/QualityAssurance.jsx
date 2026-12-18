import React from 'react';
import { ClipboardCheck } from 'lucide-react';
import SectionHeading from '../components/SectionHeading';
import DemoNotice from '../components/DemoNotice';
import cmmImg from '../assets/quality/cmm-inspection.png';
import caliperImg from '../assets/quality/digital-caliper.jpg';
import { QUALITY_FRAMEWORK } from '../data/qualityProcesses';

export default function QualityAssurance() {
  return (
    <section
      id="quality"
      className="py-16 md:py-24 lg:py-28 bg-[#FFFFFF] border-b border-[#DCE2E8]"
    >
      <div className="max-w-[1536px] mx-auto px-4 sm:px-6 lg:px-12 xl:px-20 space-y-12 md:space-y-14">
        <div className="space-y-5">
          <SectionHeading
            number="09"
            eyebrow="Verification & Inspection Concepts"
            title="Quality Is an Engineering Requirement, Not an Afterthought."
            description="Structured inspection checkpoints across incoming materials, dimensional metrology, electrical integration and final pre-dispatch acceptance review."
            align="split"
          />
          <DemoNotice text="Illustrative quality inspection framework — no fabricated ISO, CE, BIS, ASME or TÜV certifications are claimed." />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left Visual Assets */}
          <div className="lg:col-span-5 space-y-5" data-aos="fade-up">
            <div className="rounded-[8px] border border-[#DCE2E8] bg-[#F5F7F9] overflow-hidden">
              <div className="aspect-[4/3] bg-[#101418] overflow-hidden">
                <img
                  src={cmmImg}
                  alt="Illustrative 5-axis coordinate measurement machine in a metrology inspection room"
                  loading="lazy"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="p-4 border-t border-[#DCE2E8]">
                <span className="font-mono-spec text-[11px] text-[#C74712] uppercase tracking-wider font-semibold">
                  Coordinate Metrology Concept
                </span>
                <p className="text-[13px] text-[#52616F] mt-1">
                  Illustrative coordinate measuring equipment used for multi-axis dimensional verification concepts.
                </p>
              </div>
            </div>

            <div className="rounded-[8px] border border-[#DCE2E8] bg-[#F5F7F9] overflow-hidden">
              <div className="aspect-[16/9] bg-[#FFFFFF] overflow-hidden">
                <img
                  src={caliperImg}
                  alt="Illustrative precision stainless digital vernier caliper inspection instrument"
                  loading="lazy"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="p-4 border-t border-[#DCE2E8]">
                <span className="font-mono-spec text-[11px] text-[#C74712] uppercase tracking-wider font-semibold">
                  Precision Inspection Instruments
                </span>
                <p className="text-[13px] text-[#52616F] mt-1">
                  Digital calipers, micrometers and gauge checks supporting in-process component verification.
                </p>
              </div>
            </div>
          </div>

          {/* Right: 8 Quality Assurance Steps */}
          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4">
            {QUALITY_FRAMEWORK.map((item, idx) => (
              <article
                key={item.step}
                data-aos="fade-up"
                data-aos-delay={Math.min((idx % 4) * 60, 180)}
                className="p-5 rounded-[6px] border border-[#DCE2E8] bg-[#F5F7F9] flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-3">
                    <span className="font-mono-spec text-[11px] font-bold px-2 py-0.5 rounded-[4px] bg-[#101418] text-[#FF6B24]">
                      {item.step}
                    </span>
                    <ClipboardCheck
                      className="w-4 h-4 text-[#52616F]"
                      strokeWidth={1.75}
                      aria-hidden="true"
                    />
                  </div>
                  <h3 className="font-display font-semibold text-[16px] text-[#18212A]">
                    {item.title}
                  </h3>
                  <p className="text-[13px] md:text-[14px] leading-[1.6] text-[#52616F] mt-1.5">
                    {item.description}
                  </p>
                </div>

                <div className="mt-4 pt-3 border-t border-[#DCE2E8] font-mono-spec text-[11px] text-[#18212A]">
                  {item.focus}
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
