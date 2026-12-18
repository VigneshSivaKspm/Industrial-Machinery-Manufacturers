import React, { useEffect, useRef } from 'react';
import { X, Info, CheckCircle2, ArrowUpRight } from 'lucide-react';

export default function ProjectDetails({ project, onClose }) {
  const closeBtnRef = useRef(null);

  useEffect(() => {
    if (!project) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const timer = setTimeout(() => closeBtnRef.current?.focus(), 40);

    const handleKey = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);

    return () => {
      clearTimeout(timer);
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleKey);
    };
  }, [project, onClose]);

  if (!project) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-[#090D11]/85 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-labelledby="project-modal-title"
    >
      <div className="w-full max-w-3xl max-h-[90vh] bg-[#FFFFFF] border border-[#DCE2E8] rounded-[8px] overflow-hidden shadow-2xl flex flex-col">
        <div className="bg-[#101418] text-[#FFFFFF] px-5 sm:px-7 py-4 border-b border-[#343E48] flex items-center justify-between gap-4 shrink-0">
          <div>
            <div className="flex items-center gap-2.5">
              <span className="font-mono-spec text-[11px] px-2 py-0.5 rounded-[4px] bg-[#1C232B] border border-[#343E48] text-[#FF6B24]">
                {project.code}
              </span>
              <span className="font-mono-spec text-[11px] text-[#B8C2CC] uppercase tracking-wider">
                {project.industry}
              </span>
            </div>
            <h3
              id="project-modal-title"
              className="font-display font-bold text-[20px] sm:text-[23px] mt-1"
            >
              {project.title}
            </h3>
          </div>

          <button
            ref={closeBtnRef}
            type="button"
            onClick={onClose}
            className="min-w-[44px] min-h-[44px] inline-flex items-center justify-center rounded-[5px] border border-[#343E48] bg-[#1C232B] text-[#FFFFFF] hover:border-[#FF6B24] transition-colors cursor-pointer shrink-0"
            aria-label="Close project overview panel"
          >
            <X className="w-5 h-5" strokeWidth={1.75} aria-hidden="true" />
          </button>
        </div>

        <div className="p-5 sm:p-7 overflow-y-auto space-y-6">
          <div className="flex items-start gap-2.5 p-3.5 rounded-[5px] bg-[#F5F7F9] border border-[#DCE2E8] text-[13px] text-[#52616F]">
            <Info className="w-4 h-4 text-[#C74712] shrink-0 mt-0.5" strokeWidth={1.75} aria-hidden="true" />
            <span>
              Fictional engineering case study created for demonstration purposes.
              No verified customer outcomes or production metrics are implied.
            </span>
          </div>

          <div className="rounded-[6px] overflow-hidden border border-[#DCE2E8] bg-[#101418]">
            <img
              src={project.image}
              alt={project.imageAlt}
              className="w-full aspect-[16/9] object-cover"
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            <div className="p-4 rounded-[6px] bg-[#F5F7F9] border border-[#DCE2E8]">
              <h4 className="font-mono-spec text-[11px] uppercase tracking-[0.14em] text-[#C74712] font-semibold mb-2">
                Business Challenge
              </h4>
              <p className="text-[14px] leading-[1.65] text-[#18212A]">
                {project.challenge}
              </p>
            </div>
            <div className="p-4 rounded-[6px] bg-[#F5F7F9] border border-[#DCE2E8]">
              <h4 className="font-mono-spec text-[11px] uppercase tracking-[0.14em] text-[#18212A] font-semibold mb-2">
                Engineering Concept
              </h4>
              <p className="text-[14px] leading-[1.65] text-[#18212A]">
                {project.concept}
              </p>
            </div>
          </div>

          <div>
            <h4 className="font-mono-spec text-[11px] uppercase tracking-[0.14em] text-[#18212A] font-semibold mb-3">
              Key Configuration Considerations
            </h4>
            <ul className="space-y-2">
              {project.considerations.map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-2.5 p-3 rounded-[5px] bg-[#F5F7F9] border border-[#DCE2E8] text-[14px] text-[#18212A]"
                >
                  <CheckCircle2
                    className="w-4 h-4 text-[#FF6B24] shrink-0 mt-0.5"
                    strokeWidth={1.75}
                    aria-hidden="true"
                  />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="px-5 sm:px-7 py-4 bg-[#F5F7F9] border-t border-[#DCE2E8] flex flex-col sm:flex-row sm:items-center justify-between gap-3 shrink-0">
          <span className="font-mono-spec text-[12px] text-[#52616F]">
            Illustrative application concept only.
          </span>
          <a
            href="#contact"
            onClick={onClose}
            className="min-h-[44px] px-5 py-2.5 rounded-[5px] bg-[#FF6B24] text-[#101418] font-display font-bold text-[14px] inline-flex items-center justify-center gap-2 hover:bg-[#e85d19] transition-colors"
          >
            <span>Explore Similar Concept</span>
            <ArrowUpRight className="w-4 h-4" strokeWidth={2} aria-hidden="true" />
          </a>
        </div>
      </div>
    </div>
  );
}
