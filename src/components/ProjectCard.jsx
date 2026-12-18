import React from 'react';
import { ArrowUpRight } from 'lucide-react';

export default function ProjectCard({ project, index, onSelect }) {
  return (
    <article
      data-aos="fade-up"
      data-aos-delay={Math.min((index % 3) * 80, 160)}
      className="group rounded-[8px] border border-[#DCE2E8] bg-[#FFFFFF] overflow-hidden flex flex-col justify-between hover:border-[#343E48]/60 transition-colors"
    >
      <div>
        <div className="relative aspect-[16/10] bg-[#101418] overflow-hidden border-b border-[#DCE2E8]">
          <img
            src={project.image}
            alt={project.imageAlt}
            loading="lazy"
            className="w-full h-full object-cover industrial-img-zoom"
          />
          <div className="absolute top-3 left-3 flex items-center gap-2">
            <span className="px-2.5 py-1 rounded-[4px] bg-[#101418]/90 border border-[#343E48] font-mono-spec text-[11px] font-semibold text-[#FF6B24]">
              {project.code}
            </span>
            <span className="px-2.5 py-1 rounded-[4px] bg-[#FFFFFF]/92 font-mono-spec text-[11px] text-[#18212A] font-medium">
              {project.industry}
            </span>
          </div>
        </div>

        <div className="p-6 space-y-4">
          <h3 className="type-supporting-heading text-[#18212A]">
            {project.title}
          </h3>

          <div className="space-y-3 text-[14px] leading-[1.6]">
            <div>
              <span className="font-mono-spec text-[11px] uppercase tracking-[0.12em] text-[#C74712] font-semibold block mb-0.5">
                Business Challenge
              </span>
              <p className="text-[#52616F]">{project.challenge}</p>
            </div>
            <div>
              <span className="font-mono-spec text-[11px] uppercase tracking-[0.12em] text-[#18212A] font-semibold block mb-0.5">
                Engineering Concept
              </span>
              <p className="text-[#18212A]">{project.concept}</p>
            </div>
          </div>
        </div>
      </div>

      <div className="px-6 pb-6 pt-2">
        <button
          type="button"
          onClick={() => onSelect(project)}
          className="w-full min-h-[46px] px-4 py-2.5 rounded-[5px] border border-[#343E48]/35 bg-[#F5F7F9] text-[#18212A] font-display font-semibold text-[14px] inline-flex items-center justify-between hover:bg-[#101418] hover:text-[#FFFFFF] hover:border-[#101418] transition-colors cursor-pointer"
        >
          <span>View Project Overview</span>
          <ArrowUpRight className="w-4 h-4 text-[#FF6B24]" strokeWidth={2} aria-hidden="true" />
        </button>
      </div>
    </article>
  );
}
