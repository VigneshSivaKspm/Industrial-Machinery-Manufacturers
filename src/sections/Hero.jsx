import React from 'react';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import heroFactoryImg from '../assets/infrastructure/hero-factory.jpg';

const HERO_BOTTOM_STRIP = [
  { label: 'Engineering', value: 'Concept to Manufacturing' },
  { label: 'Machinery', value: 'Standard & Custom Solutions' },
  { label: 'Automation', value: 'Integrated Production Concepts' },
  { label: 'Support', value: 'Installation & Lifecycle Services' },
];

export default function Hero() {
  return (
    <section
      id="home"
      className="relative bg-[#101418] text-[#FFFFFF] overflow-hidden border-b border-[#343E48]"
    >
      {/* Main Asymmetric Architectural Composition */}
      <div className="max-w-[1536px] mx-auto relative">
        <div className="grid grid-cols-1 lg:grid-cols-12 min-h-[580px] lg:min-h-[680px]">
          {/* Left Composition (~42% on desktop -> 5 cols) */}
          <div className="lg:col-span-5 relative z-20 px-4 sm:px-6 lg:pl-12 xl:pl-20 lg:pr-6 py-12 sm:py-16 lg:py-20 flex flex-col justify-center bg-[#101418]">
            {/* Diagonal architectural transition wedge on desktop */}
            <div
              className="hidden lg:block absolute top-0 bottom-0 -right-14 w-28 bg-[#101418] transform -skew-x-6 pointer-events-none z-10 border-r border-[#FF6B24]/40"
              aria-hidden="true"
            />

            <div className="relative z-20 space-y-6">
              {/* Model / Eyebrow Identifier */}
              <div className="hero-reveal-1 flex flex-wrap items-center gap-3">
                <span className="h-[2px] w-7 bg-[#FF6B24]" aria-hidden="true" />
                <span className="font-mono-spec text-[11px] sm:text-[12px] uppercase tracking-[0.18em] text-[#FF6B24] font-semibold">
                  PRECISION ENGINEERING. INDUSTRIAL INNOVATION.
                </span>
              </div>

              {/* Primary H1 */}
              <h1 className="hero-reveal-1 type-hero text-[#FFFFFF] tracking-tight">
                ENGINEERING
                <br />
                THE FUTURE OF
                <br />
                <span className="text-[#FF6B24]">MANUFACTURING.</span>
              </h1>

              {/* Supporting Description */}
              <div className="hero-reveal-2 space-y-3 max-w-xl text-[15px] sm:text-[16px] lg:text-[17px] leading-[1.65] text-[#B8C2CC]">
                <p>
                  Discover industrial machinery, precision-engineered equipment
                  and custom manufacturing solutions designed around the evolving
                  requirements of modern production environments.
                </p>
                <p>
                  From mechanical design and fabrication to automation, assembly
                  and technical support, LEO Industrial demonstrates a complete
                  engineering-focused manufacturing experience.
                </p>
              </div>

              {/* Primary & Secondary CTAs */}
              <div className="hero-reveal-3 flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5 pt-2">
                <a
                  href="#machinery"
                  className="group min-h-[50px] px-6 py-3 rounded-[5px] bg-[#FF6B24] text-[#101418] font-display font-bold text-[14px] sm:text-[15px] inline-flex items-center justify-center gap-2.5 hover:bg-[#e85d19] transition-colors"
                >
                  <span>Explore Our Machinery</span>
                  <ArrowUpRight className="w-4 h-4 arrow-nudge" strokeWidth={2.25} aria-hidden="true" />
                </a>

                <a
                  href="#capabilities"
                  className="group min-h-[50px] px-6 py-3 rounded-[5px] border border-[#B8C2CC]/45 text-[#FFFFFF] font-display font-semibold text-[14px] sm:text-[15px] inline-flex items-center justify-center gap-2.5 hover:border-[#FF6B24] hover:bg-[#1C232B] transition-colors"
                >
                  <span>Discover Manufacturing Capabilities</span>
                  <ArrowRight className="w-4 h-4 arrow-nudge-right" strokeWidth={2} aria-hidden="true" />
                </a>
              </div>
            </div>
          </div>

          {/* Right Composition (~58% on desktop -> 7 cols) */}
          <div className="lg:col-span-7 relative min-h-[300px] sm:min-h-[380px] lg:min-h-full bg-[#090D11] overflow-hidden hero-reveal-4">
            <img
              src={heroFactoryImg}
              alt="Illustrative modern industrial manufacturing facility and precision machining machinery"
              fetchPriority="high"
              className="w-full h-full object-cover object-center opacity-90"
            />

            {/* Controlled Graphite & Blueprint Overlay */}
            <div
              className="absolute inset-0 bg-gradient-to-r from-[#101418]/75 via-[#101418]/20 to-[#101418]/35 pointer-events-none"
              aria-hidden="true"
            />
            <div
              className="hidden lg:block absolute inset-0 blueprint-grid-dark opacity-45 pointer-events-none"
              aria-hidden="true"
            />

            {/* Engineering Model Identifier Badge */}
            <div className="hidden sm:flex absolute top-6 right-6 z-20 items-center gap-2.5 px-3.5 py-2 rounded-[5px] bg-[#101418]/90 border border-[#343E48] backdrop-blur-xs">
              <span className="w-2 h-2 rounded-full bg-[#FF6B24]" aria-hidden="true" />
              <span className="font-mono-spec text-[11px] uppercase tracking-[0.14em] text-[#F5F7F9]">
                FORGE ARCH // DEMO SYSTEM 01
              </span>
            </div>

            {/* Restrained Technical Annotations (hidden on compact mobile to prevent visual clutter) */}
            <div
              className="hidden lg:grid grid-cols-2 gap-2.5 absolute bottom-6 right-6 left-16 z-20 pointer-events-none"
              aria-hidden="true"
            >
              {[
                'Precision Engineering',
                'Custom Machine Development',
                'Industrial Automation',
                'Production Equipment',
              ].map((note, idx) => (
                <div
                  key={note}
                  className="px-3 py-2 rounded-[4px] bg-[#101418]/85 border border-[#343E48]/90 backdrop-blur-xs flex items-center justify-between"
                >
                  <span className="font-mono-spec text-[11px] text-[#F5F7F9]">
                    {note}
                  </span>
                  <span className="font-mono-spec text-[10px] text-[#FF6B24]">
                    0{idx + 1}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Integrated Hero Bottom Technical Strip */}
      <div className="bg-[#090D11] border-t border-[#343E48]">
        <div className="max-w-[1536px] mx-auto px-4 sm:px-6 lg:px-12 xl:px-20">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 divide-y sm:divide-y-0 sm:divide-x divide-[#343E48]/70">
            {HERO_BOTTOM_STRIP.map((item) => (
              <div key={item.label} className="py-4 sm:px-5 first:sm:pl-0 last:sm:pr-0">
                <span className="font-mono-spec text-[11px] uppercase tracking-[0.16em] text-[#FF6B24] block">
                  {item.label}
                </span>
                <span className="font-display font-semibold text-[14px] md:text-[15px] text-[#F5F7F9] mt-0.5 block">
                  {item.value}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
