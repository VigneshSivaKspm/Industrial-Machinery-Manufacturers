import React from 'react';

export default function TechnicalSpecification({ specifications = [] }) {
  return (
    <div className="rounded-[6px] border border-[#DCE2E8] bg-[#F5F7F9] overflow-hidden">
      <div className="px-4 py-2.5 bg-[#E9EDF1] border-b border-[#DCE2E8] flex items-center justify-between">
        <span className="font-mono-spec text-[11px] uppercase tracking-[0.14em] text-[#18212A] font-semibold">
          Illustrative Technical Parameters
        </span>
        <span className="font-mono-spec text-[11px] text-[#C74712]">
          Demonstration Content
        </span>
      </div>
      <dl className="divide-y divide-[#DCE2E8]">
        {specifications.map((spec) => (
          <div
            key={spec.label}
            className="px-4 py-3 flex flex-col sm:flex-row sm:items-center justify-between gap-1 sm:gap-4"
          >
            <dt className="text-[13px] font-medium text-[#52616F]">
              {spec.label}
            </dt>
            <dd className="font-mono-spec text-[13px] font-semibold text-[#18212A] sm:text-right">
              {spec.value}
            </dd>
          </div>
        ))}
      </dl>
    </div>
  );
}
