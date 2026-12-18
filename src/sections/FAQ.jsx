import React from 'react';
import SectionHeading from '../components/SectionHeading';
import FAQAccordion from '../components/FAQAccordion';
import faqImage from '../assets/cnc/cnc-850.jpg';
import { FAQS_DATA } from '../data/faqs';

export default function FAQ() {
  return (
    <section
      id="faq"
      className="py-16 md:py-24 lg:py-28 bg-[#FFFFFF] border-t border-[#DCE2E8]"
    >
      <div className="max-w-[1536px] mx-auto px-4 sm:px-6 lg:px-12 xl:px-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          {/* Left Sticky Dark Industrial Panel */}
          <div className="lg:col-span-5 lg:sticky lg:top-28 space-y-6" data-aos="fade-up">
            <SectionHeading
              number="17"
              eyebrow="Engineering Reference"
              title="Technical Questions. Clear Answers."
              description="Practical explanations covering customisation, machinery selection criteria, quality verification and demonstration scope."
            />

            <div className="rounded-[8px] border border-[#343E48] bg-[#101418] overflow-hidden text-[#FFFFFF]">
              <div className="aspect-[16/10] bg-[#090D11] overflow-hidden">
                <img
                  src={faqImage}
                  alt="Illustrative CNC machining centre equipment inside a manufacturing bay"
                  loading="lazy"
                  className="w-full h-full object-cover opacity-90"
                />
              </div>
              <div className="p-5 space-y-2 border-t border-[#343E48]">
                <span className="font-mono-spec text-[11px] uppercase tracking-[0.14em] text-[#FF6B24] font-semibold">
                  Educational Information Notice
                </span>
                <p className="text-[13px] leading-[1.6] text-[#B8C2CC]">
                  Industrial machinery content on this site is educational and
                  illustrative, and does not replace qualified engineering
                  assessment, manufacturer documentation or applicable safety
                  requirements.
                </p>
              </div>
            </div>
          </div>

          {/* Right Accessible Accordion */}
          <div className="lg:col-span-7" data-aos="fade-up" data-aos-delay="80">
            <FAQAccordion items={FAQS_DATA} />
          </div>
        </div>
      </div>
    </section>
  );
}
