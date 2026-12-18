import React from 'react';
import {
  DraftingCompass,
  Cog,
  Cpu,
  ClipboardCheck,
  Headset,
} from 'lucide-react';
import { CAPABILITY_STRIP_ITEMS } from '../data/capabilities';

const ICON_MAP = {
  DraftingCompass,
  Cog,
  Cpu,
  ClipboardCheck,
  Headset,
};

export default function CapabilityStrip() {
  return (
    <section
      aria-label="Core manufacturing capabilities overview"
      className="bg-[#FFFFFF] border-b border-[#DCE2E8]"
    >
      <div className="max-w-[1536px] mx-auto px-4 sm:px-6 lg:px-12 xl:px-20">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 divide-y sm:divide-y-0 sm:divide-x divide-[#DCE2E8]">
          {CAPABILITY_STRIP_ITEMS.map((item, idx) => {
            const Icon = ICON_MAP[item.icon] || Cog;
            return (
              <div
                key={item.id}
                data-aos="fade-up"
                data-aos-delay={idx * 60}
                className="py-6 lg:py-7 sm:px-5 first:sm:pl-0 last:sm:pr-0 flex items-start gap-3.5"
              >
                <div className="w-10 h-10 rounded-[5px] bg-[#F5F7F9] border border-[#DCE2E8] flex items-center justify-center shrink-0 text-[#C74712]">
                  <Icon className="w-5 h-5" strokeWidth={1.75} aria-hidden="true" />
                </div>
                <div>
                  <h2 className="font-display font-semibold text-[15px] text-[#18212A] leading-snug">
                    {item.title}
                  </h2>
                  <p className="text-[13px] leading-[1.5] text-[#52616F] mt-1">
                    {item.description}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
