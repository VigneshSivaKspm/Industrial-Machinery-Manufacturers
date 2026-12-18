import React from 'react';
import SectionHeading from '../components/SectionHeading';
import DemoNotice from '../components/DemoNotice';
import { TEAM_PROFILES } from '../data/team';

function EngineerAvatarIllustration({ initials, code }) {
  return (
    <div className="relative h-44 bg-[#101418] border-b border-[#343E48] overflow-hidden flex items-center justify-center blueprint-grid-dark">
      <svg
        viewBox="0 0 240 160"
        className="w-full h-full"
        aria-hidden="true"
      >
        {/* Technical Reticle */}
        <circle
          cx="120"
          cy="78"
          r="52"
          fill="#1C232B"
          stroke="#343E48"
          strokeWidth="1.5"
        />
        <circle
          cx="120"
          cy="78"
          r="44"
          fill="none"
          stroke="#FF6B24"
          strokeWidth="1"
          strokeDasharray="4 4"
        />
        <line x1="50" y1="78" x2="72" y2="78" stroke="#52616F" strokeWidth="1" />
        <line x1="168" y1="78" x2="190" y2="78" stroke="#52616F" strokeWidth="1" />
        <text
          x="120"
          y="85"
          textAnchor="middle"
          fill="#FFFFFF"
          fontSize="24"
          fontWeight="700"
          fontFamily="Space Grotesk, sans-serif"
          letterSpacing="2"
        >
          {initials}
        </text>
      </svg>
      <span className="absolute top-3 left-3 px-2 py-0.5 rounded-[4px] bg-[#1C232B] border border-[#343E48] font-mono-spec text-[11px] text-[#FF6B24]">
        {code}
      </span>
      <span className="absolute bottom-2.5 right-3 font-mono-spec text-[10px] uppercase tracking-wider text-[#B8C2CC]/80">
        Illustrative Role Avatar
      </span>
    </div>
  );
}

export default function Team() {
  return (
    <section
      id="team"
      className="py-16 md:py-24 lg:py-28 bg-[#E9EDF1] border-t border-[#DCE2E8]"
    >
      <div className="max-w-[1536px] mx-auto px-4 sm:px-6 lg:px-12 xl:px-20 space-y-10 md:space-y-12">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <SectionHeading
            number="14"
            eyebrow="Engineering Leadership Concepts"
            title="Engineering Knowledge Behind Every Machine."
            description="Illustrative engineering coordination roles representing mechanical design, production planning, industrial automation and quality lifecycle management."
          />
          <DemoNotice text="Fictional demonstration team profiles." />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {TEAM_PROFILES.map((member, idx) => (
            <article
              key={member.id}
              data-aos="fade-up"
              data-aos-delay={idx * 70}
              className="rounded-[8px] border border-[#DCE2E8] bg-[#FFFFFF] overflow-hidden flex flex-col justify-between"
            >
              <div>
                <EngineerAvatarIllustration
                  initials={member.initials}
                  code={member.code}
                />
                <div className="p-6">
                  <p className="font-mono-spec text-[11px] uppercase tracking-[0.14em] text-[#C74712] font-semibold">
                    {member.role}
                  </p>
                  <h3 className="font-display font-bold text-[20px] text-[#18212A] mt-1">
                    {member.name}
                  </h3>
                  <p className="font-mono-spec text-[12px] text-[#52616F] mt-2 pb-3 border-b border-[#DCE2E8]">
                    {member.focus}
                  </p>
                  <p className="text-[14px] leading-[1.6] text-[#52616F] mt-3">
                    {member.description}
                  </p>
                </div>
              </div>

              <div className="px-6 py-3 bg-[#F5F7F9] border-t border-[#DCE2E8] font-mono-spec text-[11px] text-[#52616F]">
                Fictional Role Profile
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
