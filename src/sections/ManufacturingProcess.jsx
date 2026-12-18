import React from 'react';
import SectionHeading from '../components/SectionHeading';
import ProcessTimeline from '../components/ProcessTimeline';
import { MANUFACTURING_PROCESS_STAGES } from '../data/manufacturingProcess';

export default function ManufacturingProcess() {
  return (
    <section
      id="process"
      className="py-16 md:py-24 lg:py-28 bg-[#101418] text-[#FFFFFF] border-b border-[#343E48]"
    >
      <div className="max-w-[1536px] mx-auto px-4 sm:px-6 lg:px-12 xl:px-20 space-y-12 md:space-y-14">
        <SectionHeading
          number="06"
          eyebrow="10-Stage Lifecycle Workflow"
          title="From Engineering Concept to Industrial Equipment."
          description="Follow a structured conceptual engineering and manufacturing progression—from initial application discovery through mechanical build, verification and lifecycle support."
          surface="dark"
          align="split"
        />

        <ProcessTimeline stages={MANUFACTURING_PROCESS_STAGES} />
      </div>
    </section>
  );
}
