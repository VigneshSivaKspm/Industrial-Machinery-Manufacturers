import React from 'react';
import { AlertTriangle, ArrowUpRight } from 'lucide-react';
import SectionHeading from '../components/SectionHeading';
import riggingImg from '../assets/services/installation-rigging.jpg';
import {
  INSTALLATION_CONCEPTS,
  INSTALLATION_SAFETY_NOTICE,
} from '../data/services';

export default function Installation() {
  return (
    <section
      id="installation"
      className="py-16 md:py-24 lg:py-28 bg-[#FFFFFF] border-b border-[#DCE2E8]"
    >
      <div className="max-w-[1536px] mx-auto px-4 sm:px-6 lg:px-12 xl:px-20 space-y-12 md:space-y-14">
        <SectionHeading
          number="13"
          eyebrow="Site Deployment & Handover"
          title="Engineering Support Beyond Manufacturing."
          description="Structured installation and commissioning concepts designed to illustrate how machinery transitions safely from dispatch bay to operational readiness."
          align="split"
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left Visual & Safety Notice */}
          <div className="lg:col-span-5 space-y-5" data-aos="fade-up">
            <div className="rounded-[8px] border border-[#DCE2E8] bg-[#101418] overflow-hidden">
              <div className="aspect-[4/3] overflow-hidden">
                <img
                  src={riggingImg}
                  alt="Illustrative heavy overhead lifting and industrial equipment positioning bay"
                  loading="lazy"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="p-4 bg-[#101418] text-[#FFFFFF] flex items-center justify-between">
                <span className="font-display font-semibold text-[14px]">
                  Equipment Rigging &amp; Positioning Concept
                </span>
                <span className="font-mono-spec text-[11px] text-[#FF6B24]">
                  Illustrative
                </span>
              </div>
            </div>

            {/* Mandatory Safety Notice */}
            <div
              role="note"
              className="p-5 rounded-[6px] border-l-4 border-[#E9B949] bg-[#101418] text-[#F5F7F9] space-y-2"
            >
              <div className="flex items-center gap-2 font-mono-spec text-[11px] uppercase tracking-[0.14em] text-[#E9B949] font-semibold">
                <AlertTriangle className="w-4 h-4 shrink-0" strokeWidth={2} aria-hidden="true" />
                <span>Engineering &amp; Safety Notice</span>
              </div>
              <p className="text-[13px] md:text-[14px] leading-[1.6] text-[#B8C2CC]">
                {INSTALLATION_SAFETY_NOTICE}
              </p>
            </div>
          </div>

          {/* Right: 7 Commissioning Steps */}
          <div className="lg:col-span-7 space-y-5" data-aos="fade-up" data-aos-delay="80">
            <div className="rounded-[8px] border border-[#DCE2E8] bg-[#F5F7F9] divide-y divide-[#DCE2E8]">
              {INSTALLATION_CONCEPTS.map((item) => (
                <div
                  key={item.step}
                  className="p-5 flex items-start gap-4 hover:bg-[#FFFFFF] transition-colors"
                >
                  <span className="font-mono-spec text-[12px] font-bold px-2.5 py-1 rounded-[4px] bg-[#101418] text-[#FF6B24] shrink-0">
                    {item.step}
                  </span>
                  <div>
                    <h3 className="font-display font-semibold text-[16px] text-[#18212A]">
                      {item.title}
                    </h3>
                    <p className="text-[14px] leading-[1.6] text-[#52616F] mt-1">
                      {item.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            <a
              href="#contact"
              className="min-h-[48px] px-6 py-3 rounded-[5px] bg-[#FF6B24] text-[#101418] font-display font-bold text-[14px] sm:text-[15px] inline-flex items-center gap-2 hover:bg-[#e85d19] transition-colors"
            >
              <span>Explore Installation Support</span>
              <ArrowUpRight className="w-4 h-4" strokeWidth={2.25} aria-hidden="true" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
