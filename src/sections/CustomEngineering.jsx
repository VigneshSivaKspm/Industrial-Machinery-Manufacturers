import React from 'react';
import { ArrowUpRight } from 'lucide-react';
import SectionHeading from '../components/SectionHeading';
import CadBlueprintIllustration from '../components/CadBlueprintIllustration';
import spmAssembledImg from '../assets/machinery/spm-x.jpg';
import { CUSTOM_ENGINEERING_CAPABILITIES } from '../data/capabilities';

export default function CustomEngineering() {
  return (
    <section
      id="custom-engineering"
      className="py-16 md:py-24 lg:py-28 bg-[#101418] text-[#FFFFFF] border-b border-[#343E48]"
    >
      <div className="max-w-[1536px] mx-auto px-4 sm:px-6 lg:px-12 xl:px-20 space-y-12 md:space-y-14">
        <SectionHeading
          number="03"
          eyebrow="Bespoke Machine Design Studio"
          title="When Standard Machinery Isn't Enough."
          description="Every manufacturing environment has unique requirements. Production volume, material characteristics, available floor space, process integration and operational objectives can influence the machinery configuration."
          surface="dark"
          align="split"
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left Visual Composition: CAD Drawing + Assembled Machine Photo */}
          <div className="lg:col-span-7 space-y-6" data-aos="fade-up">
            <CadBlueprintIllustration />

            <div className="grid grid-cols-1 sm:grid-cols-12 gap-5 items-center rounded-[8px] border border-[#343E48] bg-[#1C232B] p-5">
              <div className="sm:col-span-5 rounded-[5px] overflow-hidden border border-[#343E48] bg-[#090D11]">
                <img
                  src={spmAssembledImg}
                  alt="Illustrative assembled custom industrial machine configuration"
                  loading="lazy"
                  className="w-full aspect-[16/10] object-cover"
                />
              </div>
              <div className="sm:col-span-7 space-y-2.5">
                <span className="font-mono-spec text-[11px] uppercase tracking-[0.14em] text-[#FF6B24]">
                  Application-Led Development
                </span>
                <p className="text-[14px] md:text-[15px] leading-[1.65] text-[#F5F7F9]">
                  LEO Industrial demonstrates an engineering-led approach to
                  custom machinery development, from understanding application
                  requirements to presenting a suitable equipment concept.
                </p>
                <p className="font-mono-spec text-[11px] text-[#B8C2CC]">
                  Conceptual illustrations only — not fabrication-ready drawings
                  or verified design performance commitments.
                </p>
              </div>
            </div>
          </div>

          {/* Right: Numbered Engineering Capability List */}
          <div className="lg:col-span-5 space-y-4" data-aos="fade-up" data-aos-delay="90">
            <div className="rounded-[8px] border border-[#343E48] bg-[#1C232B]/70 divide-y divide-[#343E48]">
              {CUSTOM_ENGINEERING_CAPABILITIES.map((cap) => (
                <div key={cap.number} className="p-4 sm:p-5 flex items-start gap-4">
                  <span className="font-mono-spec text-[12px] font-bold text-[#FF6B24] px-2 py-0.5 rounded-[4px] bg-[#101418] border border-[#343E48] shrink-0 mt-0.5">
                    {cap.number}
                  </span>
                  <div>
                    <h3 className="font-display font-semibold text-[16px] text-[#FFFFFF]">
                      {cap.title}
                    </h3>
                    <p className="text-[13px] md:text-[14px] leading-[1.55] text-[#B8C2CC] mt-1">
                      {cap.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            <a
              href="#contact"
              className="w-full min-h-[50px] px-6 py-3 rounded-[5px] bg-[#FF6B24] text-[#101418] font-display font-bold text-[15px] inline-flex items-center justify-center gap-2 hover:bg-[#e85d19] transition-colors"
            >
              <span>Explore Custom Engineering</span>
              <ArrowUpRight className="w-4 h-4" strokeWidth={2.25} aria-hidden="true" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
