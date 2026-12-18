import React, { useState } from 'react';
import SectionHeading from '../components/SectionHeading';
import DemoNotice from '../components/DemoNotice';
import ProjectCard from '../components/ProjectCard';
import ProjectDetails from '../components/ProjectDetails';
import { PROJECTS_DATA } from '../data/projects';

export default function EngineeringProjects() {
  const [selectedProject, setSelectedProject] = useState(null);

  return (
    <section
      id="projects"
      className="py-16 md:py-24 lg:py-28 bg-[#F5F7F9] border-b border-[#DCE2E8]"
    >
      <div className="max-w-[1536px] mx-auto px-4 sm:px-6 lg:px-12 xl:px-20 space-y-12 md:space-y-14">
        <div className="space-y-5">
          <SectionHeading
            number="12"
            eyebrow="Illustrative Case Studies"
            title="Engineering Concepts. Real Industrial Applications."
            description="Six fictional engineering case studies demonstrating how industrial requirements translate into machinery architectures and configuration considerations."
            align="split"
          />
          <DemoNotice text="Fictional engineering case studies — created for demonstration purposes." />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {PROJECTS_DATA.map((project, idx) => (
            <ProjectCard
              key={project.id}
              project={project}
              index={idx}
              onSelect={setSelectedProject}
            />
          ))}
        </div>
      </div>

      <ProjectDetails
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </section>
  );
}
