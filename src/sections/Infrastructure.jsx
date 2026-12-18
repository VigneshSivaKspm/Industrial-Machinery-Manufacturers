import React, { useState } from 'react';
import SectionHeading from '../components/SectionHeading';
import DemoNotice from '../components/DemoNotice';
import FacilityMapIllustration from '../components/FacilityMapIllustration';
import {
  INFRASTRUCTURE_AREAS,
  INFRASTRUCTURE_PANELS,
  INFRASTRUCTURE_STATISTICS,
} from '../data/infrastructure';

export default function Infrastructure() {
  const [selectedAreaId, setSelectedAreaId] = useState(INFRASTRUCTURE_AREAS[0].id);
  const selectedArea =
    INFRASTRUCTURE_AREAS.find((area) => area.id === selectedAreaId) ||
    INFRASTRUCTURE_AREAS[0];

  const mainPanorama = INFRASTRUCTURE_PANELS[0];
  const supportingPanels = INFRASTRUCTURE_PANELS.slice(1);

  return (
    <section
      id="capabilities"
      className="py-16 md:py-24 lg:py-28 bg-[#F5F7F9] border-b border-[#DCE2E8]"
    >
      <div className="max-w-[1536px] mx-auto px-4 sm:px-6 lg:px-12 xl:px-20 space-y-12 md:space-y-14">
        <div className="space-y-5">
          <SectionHeading
            number="04"
            eyebrow="Conceptual Facility Showcase"
            title="Infrastructure Built Around Engineering Excellence."
            description="An architectural overview of how a structured industrial machinery manufacturing plant organises design, machining, fabrication, assembly, testing and dispatch."
            align="split"
          />
          <DemoNotice text="Conceptual manufacturing infrastructure — demonstration content. All facility metrics below are fictional demonstration statistics." />
        </div>

        {/* Sample Infrastructure Statistics */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {INFRASTRUCTURE_STATISTICS.map((stat, idx) => (
            <div
              key={stat.label}
              data-aos="fade-up"
              data-aos-delay={idx * 60}
              className="p-6 rounded-[8px] bg-[#FFFFFF] border border-[#DCE2E8]"
            >
              <div className="font-display font-bold text-[30px] sm:text-[34px] text-[#18212A] leading-none">
                {stat.value}
              </div>
              <p className="font-mono-spec text-[12px] text-[#52616F] mt-2.5">
                {stat.label}
              </p>
            </div>
          ))}
        </div>

        {/* Factory Panorama + Supporting Panels */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5" data-aos="fade-up">
          <div className="lg:col-span-7 rounded-[8px] border border-[#DCE2E8] bg-[#101418] overflow-hidden relative min-h-[280px] sm:min-h-[380px]">
            <img
              src={mainPanorama.image}
              alt={mainPanorama.alt}
              loading="lazy"
              className="w-full h-full object-cover"
            />
            <div
              className="absolute inset-0 bg-gradient-to-t from-[#101418]/85 via-transparent to-transparent pointer-events-none"
              aria-hidden="true"
            />
            <div className="absolute bottom-4 left-5 right-5 text-[#FFFFFF]">
              <span className="font-mono-spec text-[11px] uppercase tracking-[0.14em] text-[#FF6B24]">
                Illustrative Panorama
              </span>
              <h3 className="font-display font-bold text-[20px] mt-0.5">
                {mainPanorama.title}
              </h3>
              <p className="text-[13px] text-[#B8C2CC] mt-0.5">
                {mainPanorama.caption}
              </p>
            </div>
          </div>

          <div className="lg:col-span-5 grid grid-cols-1 sm:grid-cols-3 lg:grid-cols-1 gap-4">
            {supportingPanels.map((panel) => (
              <div
                key={panel.title}
                className="rounded-[8px] border border-[#DCE2E8] bg-[#FFFFFF] overflow-hidden grid grid-cols-12"
              >
                <div className="col-span-5 bg-[#101418] min-h-[104px]">
                  <img
                    src={panel.image}
                    alt={panel.alt}
                    loading="lazy"
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="col-span-7 p-4 flex flex-col justify-center">
                  <h3 className="font-display font-semibold text-[15px] text-[#18212A]">
                    {panel.title}
                  </h3>
                  <p className="text-[12px] leading-[1.5] text-[#52616F] mt-1">
                    {panel.caption}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Interactive Facility Floorplan + Area Selector */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-7">
            <FacilityMapIllustration
              facilities={INFRASTRUCTURE_AREAS}
              selectedId={selectedAreaId}
              onSelect={setSelectedAreaId}
            />
          </div>

          <div className="lg:col-span-5 space-y-4">
            {/* Active Zone Detail Card */}
            <div className="p-6 rounded-[8px] bg-[#FFFFFF] border-2 border-[#101418] shadow-xs">
              <div className="flex items-center justify-between gap-2 mb-2">
                <span className="font-mono-spec text-[11px] font-semibold px-2.5 py-0.5 rounded-[4px] bg-[#101418] text-[#FF6B24]">
                  {selectedArea.code}
                </span>
                <span className="font-mono-spec text-[11px] text-[#52616F]">
                  Demo Zone Details
                </span>
              </div>
              <h3 className="type-supporting-heading text-[#18212A]">
                {selectedArea.name}
              </h3>
              <p className="font-mono-spec text-[12px] text-[#C74712] font-semibold mt-1">
                {selectedArea.capability}
              </p>
              <p className="text-[14px] leading-[1.65] text-[#52616F] mt-3">
                {selectedArea.details}
              </p>
            </div>

            {/* Zone Directory Selector List */}
            <div className="rounded-[8px] border border-[#DCE2E8] bg-[#FFFFFF] p-3 grid grid-cols-1 sm:grid-cols-2 gap-2">
              {INFRASTRUCTURE_AREAS.map((area) => {
                const isSelected = area.id === selectedAreaId;
                return (
                  <button
                    key={area.id}
                    type="button"
                    onClick={() => setSelectedAreaId(area.id)}
                    className={`min-h-[44px] px-3 py-2 rounded-[5px] text-left border transition-colors cursor-pointer ${
                      isSelected
                        ? 'bg-[#101418] border-[#101418] text-[#FFFFFF]'
                        : 'bg-[#F5F7F9] border-[#DCE2E8] text-[#18212A] hover:border-[#343E48]/60'
                    }`}
                  >
                    <span
                      className={`font-mono-spec text-[10px] block ${
                        isSelected ? 'text-[#FF6B24]' : 'text-[#52616F]'
                      }`}
                    >
                      {area.code}
                    </span>
                    <span className="font-display font-semibold text-[13px] block truncate">
                      {area.name}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
