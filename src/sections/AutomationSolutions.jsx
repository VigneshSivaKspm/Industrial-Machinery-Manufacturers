import React from 'react';
import {
  Cpu,
  Activity,
  Workflow,
  Boxes,
  Gauge,
  Cog,
  Layers,
  CircuitBoard,
} from 'lucide-react';
import SectionHeading from '../components/SectionHeading';
import AutomationPreview from '../components/AutomationPreview';
import roboticCellImg from '../assets/automation/robotic-cell.jpg';
import controlPanelImg from '../assets/automation/control-panel.jpg';
import { AUTOMATION_CATEGORIES } from '../data/automation';

const ICON_MAP = {
  Cpu,
  Activity,
  Workflow,
  Boxes,
  Gauge,
  Cog,
  Layers,
  CircuitBoard,
};

export default function AutomationSolutions() {
  return (
    <section
      id="automation"
      className="py-16 md:py-24 lg:py-28 bg-[#1C232B] text-[#FFFFFF] border-b border-[#343E48]"
    >
      <div className="max-w-[1536px] mx-auto px-4 sm:px-6 lg:px-12 xl:px-20 space-y-12 md:space-y-14">
        <SectionHeading
          number="07"
          eyebrow="Control Systems & Integration"
          title="Intelligent Systems. Smarter Production."
          description="Industrial automation can help coordinate manufacturing operations, improve process consistency and reduce repetitive manual intervention when appropriately engineered and integrated. Explore illustrative automation concepts designed around different industrial production requirements."
          surface="dark"
          align="split"
        />

        {/* Automation Imagery + Categories */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left Visual Column */}
          <div className="lg:col-span-5 space-y-5" data-aos="fade-up">
            <div className="rounded-[8px] border border-[#343E48] bg-[#101418] overflow-hidden">
              <div className="aspect-[16/10] overflow-hidden">
                <img
                  src={roboticCellImg}
                  alt="Illustrative multi-axis industrial robotic automation cell"
                  loading="lazy"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="p-4 border-t border-[#343E48] flex items-center justify-between">
                <span className="font-display font-semibold text-[14px] text-[#FFFFFF]">
                  Robotic &amp; Workcell Integration Concepts
                </span>
                <span className="font-mono-spec text-[11px] text-[#FF6B24]">
                  Illustrative
                </span>
              </div>
            </div>

            <div className="rounded-[8px] border border-[#343E48] bg-[#101418] overflow-hidden">
              <div className="aspect-[16/9] overflow-hidden">
                <img
                  src={controlPanelImg}
                  alt="Illustrative industrial operator control console and pushbuttons"
                  loading="lazy"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="p-4 border-t border-[#343E48] flex items-center justify-between">
                <span className="font-display font-semibold text-[14px] text-[#FFFFFF]">
                  Industrial Operator Control Enclosures
                </span>
                <span className="font-mono-spec text-[11px] text-[#FF6B24]">
                  Illustrative
                </span>
              </div>
            </div>
          </div>

          {/* Right: 8 Automation Solution Categories */}
          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4">
            {AUTOMATION_CATEGORIES.map((item, idx) => {
              const Icon = ICON_MAP[item.icon] || Cpu;
              return (
                <article
                  key={item.code}
                  data-aos="fade-up"
                  data-aos-delay={Math.min((idx % 4) * 60, 180)}
                  className="p-5 rounded-[6px] border border-[#343E48] bg-[#101418] hover:border-[#FF6B24]/70 transition-colors"
                >
                  <div className="flex items-center justify-between mb-3">
                    <div className="w-9 h-9 rounded-[5px] bg-[#1C232B] border border-[#343E48] flex items-center justify-center text-[#FF6B24]">
                      <Icon className="w-4 h-4" strokeWidth={1.75} aria-hidden="true" />
                    </div>
                    <span className="font-mono-spec text-[11px] text-[#B8C2CC]">
                      {item.code}
                    </span>
                  </div>
                  <h3 className="font-display font-semibold text-[16px] text-[#FFFFFF]">
                    {item.title}
                  </h3>
                  <p className="text-[13px] md:text-[14px] leading-[1.6] text-[#B8C2CC] mt-1.5">
                    {item.description}
                  </p>
                </article>
              );
            })}
          </div>
        </div>

        {/* Static Automation Interface Demonstration */}
        <div data-aos="fade-up">
          <AutomationPreview />
        </div>
      </div>
    </section>
  );
}
