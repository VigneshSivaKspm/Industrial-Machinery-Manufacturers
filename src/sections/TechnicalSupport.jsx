import React from 'react';
import { ArrowUpRight, Wrench } from 'lucide-react';
import SectionHeading from '../components/SectionHeading';
import workshopImg from '../assets/services/workshop-maintenance.jpg';
import {
  MAINTENANCE_SERVICES,
  SPARE_PARTS_CATEGORIES,
} from '../data/services';

export default function TechnicalSupport() {
  return (
    <section
      id="support"
      className="py-16 md:py-24 lg:py-28 bg-[#101418] text-[#FFFFFF] border-b border-[#343E48]"
    >
      <div className="max-w-[1536px] mx-auto px-4 sm:px-6 lg:px-12 xl:px-20 space-y-12 md:space-y-14">
        <SectionHeading
          number="14A"
          eyebrow="Maintenance & Lifecycle Services"
          title="Built for the Machine's Entire Lifecycle."
          description="Demonstrating structured maintenance planning, mechanical and electrical inspection categories, spare parts organisation and long-term equipment documentation."
          surface="dark"
          align="split"
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left Workshop Imagery + Spare Parts Categories */}
          <div className="lg:col-span-5 space-y-6" data-aos="fade-up">
            <div className="rounded-[8px] border border-[#343E48] bg-[#1C232B] overflow-hidden">
              <div className="aspect-[16/10] overflow-hidden">
                <img
                  src={workshopImg}
                  alt="Illustrative industrial robotics and machinery technical support workshop"
                  loading="lazy"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="p-4 border-t border-[#343E48] flex items-center justify-between">
                <span className="font-display font-semibold text-[14px] text-[#FFFFFF]">
                  Equipment Diagnostics &amp; Service Concepts
                </span>
                <span className="font-mono-spec text-[11px] text-[#FF6B24]">
                  Illustrative
                </span>
              </div>
            </div>

            {/* Spare Parts Categories */}
            <div className="p-6 rounded-[8px] border border-[#343E48] bg-[#1C232B] space-y-4">
              <div className="flex items-center gap-2.5">
                <Wrench className="w-4 h-4 text-[#FF6B24]" strokeWidth={1.75} aria-hidden="true" />
                <h3 className="font-mono-spec text-[12px] uppercase tracking-[0.14em] text-[#FFFFFF] font-semibold">
                  Illustrative Spare Parts Categories
                </h3>
              </div>

              <div className="flex flex-wrap gap-2">
                {SPARE_PARTS_CATEGORIES.map((part) => (
                  <span
                    key={part}
                    className="px-3 py-1.5 rounded-[4px] bg-[#101418] border border-[#343E48] font-mono-spec text-[12px] text-[#F5F7F9]"
                  >
                    {part}
                  </span>
                ))}
              </div>

              <p className="font-mono-spec text-[11px] text-[#B8C2CC]/80 pt-2 border-t border-[#343E48]/70">
                Demonstration categories only — actual stock availability and service response times are not guaranteed.
              </p>
            </div>

            <a
              href="#contact"
              className="w-full min-h-[50px] px-6 py-3 rounded-[5px] bg-[#FF6B24] text-[#101418] font-display font-bold text-[15px] inline-flex items-center justify-center gap-2 hover:bg-[#e85d19] transition-colors"
            >
              <span>Discover Technical Support</span>
              <ArrowUpRight className="w-4 h-4" strokeWidth={2.25} aria-hidden="true" />
            </a>
          </div>

          {/* Right: 10 Service Catalogue Items */}
          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4">
            {MAINTENANCE_SERVICES.map((service, idx) => (
              <article
                key={service.number}
                data-aos="fade-up"
                data-aos-delay={Math.min((idx % 4) * 60, 180)}
                className="p-5 rounded-[6px] border border-[#343E48] bg-[#1C232B]/80"
              >
                <span className="font-mono-spec text-[12px] font-bold text-[#FF6B24]">
                  {service.number}.
                </span>
                <h3 className="font-display font-semibold text-[16px] text-[#FFFFFF] mt-1">
                  {service.title}
                </h3>
                <p className="text-[13px] md:text-[14px] leading-[1.6] text-[#B8C2CC] mt-1.5">
                  {service.description}
                </p>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
