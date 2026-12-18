import React from 'react';
import SectionHeading from '../components/SectionHeading';
import DemoNotice from '../components/DemoNotice';
import {
  BUSINESS_STATISTICS,
  WHY_CHOOSE_ITEMS,
} from '../data/capabilities';

export default function ManufacturingCapabilities() {
  return (
    <section
      id="trust-indicators"
      className="py-16 md:py-24 lg:py-28 bg-[#101418] text-[#FFFFFF] border-b border-[#343E48]"
    >
      <div className="max-w-[1536px] mx-auto px-4 sm:px-6 lg:px-12 xl:px-20 space-y-14 md:space-y-16">
        {/* Sample Business Statistics Band */}
        <div className="space-y-8">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <SectionHeading
              number="11"
              eyebrow="Illustrative Scale & Readiness"
              title="Engineering Depth Across Every Stage."
              surface="dark"
            />
            <DemoNotice
              text="Sample business statistics — fictional demonstration content."
              surface="dark"
            />
          </div>

          <div
            data-aos="fade-up"
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 border border-[#343E48] rounded-[8px] overflow-hidden bg-[#1C232B] divide-y sm:divide-y-0 sm:divide-x divide-[#343E48]"
          >
            {BUSINESS_STATISTICS.map((stat, idx) => (
              <div
                key={stat.label}
                className={`p-7 sm:p-8 flex flex-col justify-between ${
                  idx >= 3 ? 'lg:border-t lg:border-[#343E48]' : ''
                }`}
              >
                <div className="flex items-baseline gap-2">
                  <span className="type-stat-number text-[#FFFFFF]">
                    {stat.value}
                  </span>
                  {stat.unit && (
                    <span className="font-mono-spec text-[14px] text-[#FF6B24] font-semibold">
                      {stat.unit}
                    </span>
                  )}
                </div>
                <div className="mt-4 pt-3 border-t border-[#FF6B24]/35">
                  <p className="font-display font-medium text-[15px] text-[#B8C2CC]">
                    {stat.label}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Why Choose LEO Industrial — Numbered Editorial Layout */}
        <div className="space-y-8 pt-4">
          <div className="border-b border-[#343E48] pb-5 flex flex-col sm:flex-row sm:items-end justify-between gap-3">
            <div>
              <span className="font-mono-spec text-[12px] uppercase tracking-[0.16em] text-[#FF6B24]">
                Engineering Principles
              </span>
              <h3 className="type-product-heading text-[#FFFFFF] mt-1">
                Why Choose LEO Industrial
              </h3>
            </div>
            <span className="font-mono-spec text-[12px] text-[#B8C2CC]">
              08 Core Demonstration Pillars
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-x-10 gap-y-2 divide-y divide-[#343E48]/60 md:divide-y-0">
            {WHY_CHOOSE_ITEMS.map((item, idx) => (
              <article
                key={item.number}
                data-aos="fade-up"
                data-aos-delay={Math.min((idx % 4) * 60, 180)}
                className="py-5 md:border-b md:border-[#343E48]/60 flex items-start gap-5"
              >
                <span className="font-mono-spec text-[14px] font-bold text-[#FF6B24] pt-0.5 shrink-0">
                  {item.number}
                </span>
                <div>
                  <h4 className="font-display font-semibold text-[18px] text-[#FFFFFF]">
                    {item.title}
                  </h4>
                  <p className="text-[14px] md:text-[15px] leading-[1.65] text-[#B8C2CC] mt-1.5">
                    {item.description}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
