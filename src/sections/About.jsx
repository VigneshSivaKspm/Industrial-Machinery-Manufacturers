import React from 'react';
import SectionHeading from '../components/SectionHeading';
import aboutFacilityImg from '../assets/infrastructure/factory-panorama.jpg';
import secondaryCncImg from '../assets/cnc/cnc-lathe.jpg';

export default function About() {
  return (
    <section
      id="about"
      className="py-16 md:py-24 lg:py-28 bg-[#F5F7F9] border-b border-[#DCE2E8] relative overflow-hidden"
    >
      <div className="max-w-[1536px] mx-auto px-4 sm:px-6 lg:px-12 xl:px-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          {/* Left Visual Editorial Stack */}
          <div className="lg:col-span-6 relative" data-aos="fade-up">
            {/* Oversized Vertical Section Number */}
            <div
              className="hidden xl:block absolute -left-10 top-6 font-display font-bold text-[120px] leading-none text-[#101418]/[0.06] select-none pointer-events-none"
              aria-hidden="true"
            >
              10
            </div>

            <div className="relative rounded-[10px] overflow-hidden border border-[#DCE2E8] bg-[#101418] shadow-md">
              <img
                src={aboutFacilityImg}
                alt="Illustrative industrial manufacturing facility interior"
                loading="lazy"
                className="w-full aspect-[4/3] object-cover"
              />
            </div>

            <div className="mt-5 sm:mt-0 sm:absolute sm:-bottom-8 sm:-right-4 sm:w-[58%] rounded-[8px] overflow-hidden border-2 border-[#FFFFFF] bg-[#101418] shadow-xl">
              <img
                src={secondaryCncImg}
                alt="Illustrative precision CNC turning and manufacturing environment"
                loading="lazy"
                className="w-full aspect-[16/10] object-cover"
              />
              <div className="px-3.5 py-2 bg-[#101418] text-[#B8C2CC] font-mono-spec text-[11px] flex items-center justify-between">
                <span>Engineering Concept Showcase</span>
                <span className="text-[#FF6B24]">Illustrative</span>
              </div>
            </div>
          </div>

          {/* Right Editorial Storytelling */}
          <div className="lg:col-span-6 space-y-7 pt-2 sm:pt-8 lg:pt-0" data-aos="fade-up" data-aos-delay="80">
            <SectionHeading
              number="10"
              eyebrow="Corporate Storytelling Concept"
              title="Driven by Engineering. Defined by Precision."
            />

            <div className="h-[3px] w-16 bg-[#FF6B24]" aria-hidden="true" />

            <div className="space-y-4 text-[15px] md:text-[17px] leading-[1.7] text-[#52616F]">
              <p className="text-[#18212A] font-medium">
                LEO Industrial is a demonstration industrial machinery
                manufacturing brand built around the principles of
                engineering-led development, precision manufacturing and
                application-specific equipment solutions.
              </p>
              <p>
                Our concept brings together industrial machinery, custom
                engineering, fabrication, precision machining, automation and
                technical support within one professionally organised
                manufacturing experience.
              </p>
              <p>
                We believe that effective industrial equipment begins with
                understanding the manufacturing process, operational
                requirements and practical challenges of the production
                environment.
              </p>
              <p>
                From individual machines to integrated production concepts, LEO
                Industrial demonstrates how modern industrial engineering
                businesses can communicate their capabilities with clarity,
                technical credibility and professional confidence.
              </p>
            </div>

            {/* Mission & Vision Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
              <div className="p-5 rounded-[6px] bg-[#FFFFFF] border border-[#DCE2E8]">
                <h3 className="font-mono-spec text-[11px] uppercase tracking-[0.15em] text-[#C74712] font-semibold mb-2">
                  Mission
                </h3>
                <p className="text-[14px] leading-[1.6] text-[#18212A]">
                  To demonstrate an engineering-focused approach to industrial
                  machinery development that prioritises application
                  requirements, manufacturing quality and long-term equipment
                  ownership.
                </p>
              </div>

              <div className="p-5 rounded-[6px] bg-[#FFFFFF] border border-[#DCE2E8]">
                <h3 className="font-mono-spec text-[11px] uppercase tracking-[0.15em] text-[#C74712] font-semibold mb-2">
                  Vision
                </h3>
                <p className="text-[14px] leading-[1.6] text-[#18212A]">
                  To represent a modern industrial manufacturing experience
                  where precision engineering, automation and customer-focused
                  technical collaboration come together.
                </p>
              </div>
            </div>

            {/* Corporate Philosophy */}
            <blockquote className="p-5 rounded-[6px] bg-[#101418] text-[#FFFFFF] border-l-4 border-[#FF6B24]">
              <p className="font-display text-[17px] md:text-[19px] font-medium leading-[1.5]">
                “Every machine begins with a purpose. Every engineering decision
                should serve it.”
              </p>
              <footer className="font-mono-spec text-[11px] uppercase tracking-[0.14em] text-[#B8C2CC] mt-2">
                LEO Industrial — Corporate Philosophy (Demonstration)
              </footer>
            </blockquote>
          </div>
        </div>
      </div>
    </section>
  );
}
