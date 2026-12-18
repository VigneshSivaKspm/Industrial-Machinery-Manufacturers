import React from 'react';
import { ArrowUpRight, ArrowRight } from 'lucide-react';
import bannerBgImg from '../assets/infrastructure/conversion-banner.jpg';

export default function ConversionBanner() {
  return (
    <section
      aria-label="Engineering project discussion banner"
      className="relative bg-[#101418] text-[#FFFFFF] overflow-hidden border-t border-b border-[#343E48]"
    >
      {/* Background Photo & Deep Graphite Overlay */}
      <div className="absolute inset-0 z-0">
        <img
          src={bannerBgImg}
          alt="Illustrative large-scale industrial manufacturing and warehouse infrastructure"
          loading="lazy"
          className="w-full h-full object-cover object-center opacity-35"
        />
        <div
          className="absolute inset-0 bg-gradient-to-r from-[#101418] via-[#101418]/92 to-[#101418]/70"
          aria-hidden="true"
        />
        <div
          className="absolute inset-0 blueprint-grid-dark opacity-50"
          aria-hidden="true"
        />
      </div>

      <div className="relative z-10 max-w-[1536px] mx-auto px-4 sm:px-6 lg:px-12 xl:px-20 py-20 md:py-28">
        <div className="max-w-3xl space-y-6" data-aos="fade-up">
          <div className="flex items-center gap-3">
            <span className="h-[2px] w-10 bg-[#FF6B24]" aria-hidden="true" />
            <span className="font-mono-spec text-[12px] uppercase tracking-[0.18em] text-[#FF6B24] font-semibold">
              Engineering Collaboration Showcase
            </span>
          </div>

          <h2 className="type-hero text-[#FFFFFF]">
            YOUR CHALLENGE.
            <br />
            OUR ENGINEERING
            <br />
            <span className="text-[#FF6B24]">PERSPECTIVE.</span>
          </h2>

          <p className="text-[16px] md:text-[18px] leading-[1.65] text-[#B8C2CC] max-w-2xl">
            Explore industrial machinery concepts, custom engineering
            capabilities and manufacturing solutions designed around the
            requirements of modern production environments.
          </p>

          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 pt-3">
            <a
              href="#contact"
              className="group min-h-[50px] px-7 py-3.5 rounded-[5px] bg-[#FF6B24] text-[#101418] font-display font-bold text-[15px] inline-flex items-center justify-center gap-2.5 hover:bg-[#e85d19] transition-colors"
            >
              <span>Discuss Your Engineering Project</span>
              <ArrowUpRight className="w-4 h-4 arrow-nudge" strokeWidth={2.25} aria-hidden="true" />
            </a>

            <a
              href="#machinery"
              className="group min-h-[50px] px-7 py-3.5 rounded-[5px] border border-[#B8C2CC]/45 text-[#FFFFFF] font-display font-semibold text-[15px] inline-flex items-center justify-center gap-2.5 hover:border-[#FF6B24] hover:bg-[#1C232B] transition-colors"
            >
              <span>Explore Industrial Machinery</span>
              <ArrowRight className="w-4 h-4 arrow-nudge-right" strokeWidth={2} aria-hidden="true" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
