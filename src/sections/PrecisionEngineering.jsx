import React from 'react';
import SectionHeading from '../components/SectionHeading';
import cncCloseupImg from '../assets/manufacturing/cnc-closeup.jpg';
import cncLatheBoreImg from '../assets/manufacturing/cnc-lathe-bore.jpg';
import metalFabImg from '../assets/industries/metal-fabrication.jpg';
import { PRECISION_ENGINEERING_CAPABILITIES } from '../data/capabilities';

export default function PrecisionEngineering() {
  return (
    <section
      id="precision-engineering"
      className="py-16 md:py-24 lg:py-28 bg-[#FFFFFF] border-b border-[#DCE2E8]"
    >
      <div className="max-w-[1536px] mx-auto px-4 sm:px-6 lg:px-12 xl:px-20 space-y-12 md:space-y-14">
        <SectionHeading
          number="05"
          eyebrow="Production Craftsmanship"
          title="Precision Is Built Into the Process."
          description="Explore core manufacturing, machining, fabrication and sub-system integration concepts presented as educational capability categories."
          align="split"
        />

        {/* Visual Triptych of Close-Up Manufacturing */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5" data-aos="fade-up">
          {[
            {
              img: cncCloseupImg,
              alt: 'Illustrative precision carbide milling cutters for CNC machining',
              code: 'PROC-A',
              caption: 'Precision Tooling & Component Machining Concepts',
            },
            {
              img: cncLatheBoreImg,
              alt: 'Illustrative heavy hollow-spindle CNC turning lathe equipment',
              code: 'PROC-B',
              caption: 'Heavy Turning & Rotational Component Machining',
            },
            {
              img: metalFabImg,
              alt: 'Illustrative industrial structural welding and fabrication operation',
              code: 'PROC-C',
              caption: 'Structural Frame Fabrication & Industrial Joining',
            },
          ].map((media) => (
            <figure
              key={media.code}
              className="rounded-[8px] border border-[#DCE2E8] bg-[#F5F7F9] overflow-hidden"
            >
              <div className="aspect-[16/10] bg-[#101418] overflow-hidden">
                <img
                  src={media.img}
                  alt={media.alt}
                  loading="lazy"
                  className="w-full h-full object-cover"
                />
              </div>
              <figcaption className="px-4 py-3 flex items-center justify-between gap-3">
                <span className="font-display font-semibold text-[13px] text-[#18212A]">
                  {media.caption}
                </span>
                <span className="font-mono-spec text-[11px] text-[#C74712] shrink-0">
                  {media.code}
                </span>
              </figcaption>
            </figure>
          ))}
        </div>

        {/* 12 Technical Capability Catalogue */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
          {PRECISION_ENGINEERING_CAPABILITIES.map((cap, idx) => (
            <article
              key={cap.code}
              data-aos="fade-up"
              data-aos-delay={Math.min((idx % 4) * 60, 180)}
              className="p-5 rounded-[6px] border border-[#DCE2E8] bg-[#F5F7F9] hover:bg-[#FFFFFF] hover:border-[#343E48]/60 transition-colors flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between gap-2 mb-3">
                  <span className="font-mono-spec text-[11px] font-semibold text-[#C74712]">
                    {cap.code}
                  </span>
                  <span className="font-mono-spec text-[10px] uppercase tracking-wider px-2 py-0.5 rounded-[4px] bg-[#E9EDF1] text-[#52616F]">
                    {cap.tag}
                  </span>
                </div>
                <h3 className="font-display font-semibold text-[17px] text-[#18212A] mb-2">
                  {cap.title}
                </h3>
                <p className="text-[14px] leading-[1.6] text-[#52616F]">
                  {cap.description}
                </p>
              </div>
            </article>
          ))}
        </div>

        <p className="font-mono-spec text-[12px] text-[#52616F]">
          Note: Capabilities shown above are illustrative manufacturing concepts; specific machining tolerances, welding qualifications and material specifications depend on project engineering requirements.
        </p>
      </div>
    </section>
  );
}
