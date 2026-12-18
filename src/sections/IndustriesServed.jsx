import React, { useState } from 'react';
import { ArrowUpRight, Layers } from 'lucide-react';
import SectionHeading from '../components/SectionHeading';
import IndustryTabs from '../components/IndustryTabs';
import { INDUSTRIES_DATA } from '../data/industries';

export default function IndustriesServed() {
  const [activeId, setActiveId] = useState(INDUSTRIES_DATA[0].id);
  const activeIndustry =
    INDUSTRIES_DATA.find((ind) => ind.id === activeId) || INDUSTRIES_DATA[0];

  return (
    <section
      id="industries"
      className="py-16 md:py-24 lg:py-28 bg-[#FFFFFF] border-b border-[#DCE2E8]"
    >
      <div className="max-w-[1536px] mx-auto px-4 sm:px-6 lg:px-12 xl:px-20 space-y-10 md:space-y-14">
        <SectionHeading
          number="02"
          eyebrow="Sector Applications"
          title="Engineering Solutions Across Diverse Industries."
          description="Select an industry sector to review illustrative machinery categories, application alignment and production environment considerations."
          align="split"
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Selector Tabs */}
          <div className="lg:col-span-4">
            <IndustryTabs
              industries={INDUSTRIES_DATA}
              activeId={activeId}
              onChange={setActiveId}
            />
          </div>

          {/* Active Industry Presentation Panel */}
          <div
            role="tabpanel"
            id={`panel-${activeIndustry.id}`}
            aria-labelledby={`tab-${activeIndustry.id}`}
            className="lg:col-span-8 rounded-[10px] border border-[#DCE2E8] bg-[#F5F7F9] overflow-hidden"
          >
            <div className="relative aspect-[16/9] sm:aspect-[21/10] bg-[#101418] overflow-hidden border-b border-[#DCE2E8]">
              <img
                src={activeIndustry.image}
                alt={activeIndustry.imageAlt}
                className="w-full h-full object-cover"
              />
              <div
                className="absolute inset-0 bg-gradient-to-t from-[#101418]/80 via-[#101418]/20 to-transparent pointer-events-none"
                aria-hidden="true"
              />
              <div className="absolute bottom-4 left-5 right-5 flex flex-wrap items-end justify-between gap-3">
                <div>
                  <span className="font-mono-spec text-[11px] uppercase tracking-[0.16em] text-[#FF6B24] font-semibold">
                    {activeIndustry.code} // Illustrative Sector Concept
                  </span>
                  <h3 className="type-product-heading text-[#FFFFFF] mt-1">
                    {activeIndustry.name}
                  </h3>
                </div>
              </div>
            </div>

            <div className="p-6 sm:p-8 space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
                <div className="md:col-span-7 space-y-3">
                  <h4 className="font-mono-spec text-[11px] uppercase tracking-[0.14em] text-[#C74712] font-semibold">
                    Sector Overview
                  </h4>
                  <p className="text-[16px] leading-[1.65] text-[#18212A]">
                    {activeIndustry.description}
                  </p>
                  <p className="text-[14px] leading-[1.65] text-[#52616F]">
                    {activeIndustry.applicationFocus}
                  </p>
                </div>

                <div className="md:col-span-5 bg-[#FFFFFF] border border-[#DCE2E8] rounded-[6px] p-5">
                  <div className="flex items-center gap-2 mb-3">
                    <Layers className="w-4 h-4 text-[#FF6B24]" strokeWidth={1.75} aria-hidden="true" />
                    <h4 className="font-mono-spec text-[11px] uppercase tracking-[0.14em] text-[#18212A] font-semibold">
                      Relevant Equipment Categories
                    </h4>
                  </div>
                  <ul className="space-y-2">
                    {activeIndustry.equipmentCategories.map((cat) => (
                      <li
                        key={cat}
                        className="flex items-center gap-2.5 text-[14px] text-[#18212A]"
                      >
                        <span
                          className="w-1.5 h-1.5 rounded-full bg-[#FF6B24] shrink-0"
                          aria-hidden="true"
                        />
                        <span>{cat}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="pt-4 border-t border-[#DCE2E8] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <span className="font-mono-spec text-[12px] text-[#52616F]">
                  Illustrative sector concepts — subject to application engineering review.
                </span>
                <a
                  href="#machinery"
                  className="min-h-[46px] px-5 py-2.5 rounded-[5px] bg-[#FF6B24] text-[#101418] font-display font-bold text-[14px] inline-flex items-center justify-center gap-2 hover:bg-[#e85d19] transition-colors shrink-0"
                >
                  <span>Explore {activeIndustry.name.split(' ')[0]} Machinery</span>
                  <ArrowUpRight className="w-4 h-4" strokeWidth={2} aria-hidden="true" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
