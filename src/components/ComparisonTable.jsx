import React from 'react';
import { ArrowUpRight } from 'lucide-react';

export default function ComparisonTable({
  models,
  rows,
  thumbnails,
  onSelectModel,
}) {
  return (
    <div className="space-y-6">
      {/* Desktop / Tablet Structured Comparison Table */}
      <div className="hidden md:block rounded-[8px] border border-[#DCE2E8] bg-[#FFFFFF] overflow-hidden shadow-xs">
        <table className="w-full border-collapse text-left">
          <thead>
            <tr className="border-b border-[#DCE2E8] bg-[#F5F7F9]">
              <th
                scope="col"
                className="w-[26%] p-6 align-bottom font-mono-spec text-[12px] uppercase tracking-[0.14em] text-[#52616F]"
              >
                Specification Parameter
                <span className="block mt-1 text-[11px] normal-case tracking-normal text-[#52616F]/80">
                  Illustrative demo values
                </span>
              </th>
              {models.map((m) => (
                <th
                  key={m.id}
                  scope="col"
                  className={`p-6 align-top border-l border-[#DCE2E8] ${
                    m.highlighted ? 'bg-[#101418] text-[#FFFFFF]' : 'bg-[#FFFFFF] text-[#18212A]'
                  }`}
                >
                  <div className="flex flex-col gap-3">
                    {thumbnails[m.id] && (
                      <div className="h-28 w-full rounded-[5px] overflow-hidden bg-[#1C232B] border border-[#343E48]/30">
                        <img
                          src={thumbnails[m.id]}
                          alt={`${m.model} illustrative thumbnail`}
                          loading="lazy"
                          className="w-full h-full object-cover"
                        />
                      </div>
                    )}
                    <div>
                      <span
                        className={`font-mono-spec text-[11px] uppercase tracking-[0.14em] ${
                          m.highlighted ? 'text-[#FF6B24]' : 'text-[#C74712]'
                        }`}
                      >
                        {m.category}
                      </span>
                      <div className="font-display font-bold text-[20px] mt-1">
                        {m.model}
                      </div>
                    </div>
                  </div>
                </th>
              ))}
            </tr>
          </thead>

          <tbody className="divide-y divide-[#DCE2E8]">
            {rows.map((row) => (
              <tr key={row.parameter} className="hover:bg-[#F5F7F9]/70 transition-colors">
                <th
                  scope="row"
                  className="p-5 font-display font-semibold text-[14px] text-[#18212A] bg-[#F5F7F9]/50"
                >
                  {row.parameter}
                </th>
                {row.values.map((val, idx) => {
                  const model = models[idx];
                  return (
                    <td
                      key={`${row.parameter}-${model.id}`}
                      className={`p-5 border-l border-[#DCE2E8] text-[14px] ${
                        row.isMono ? 'font-mono-spec font-medium' : 'font-body'
                      } ${
                        model.highlighted
                          ? 'bg-[#101418]/[0.03] text-[#18212A] font-semibold'
                          : 'text-[#52616F]'
                      }`}
                    >
                      {val}
                    </td>
                  );
                })}
              </tr>
            ))}

            {/* Action Row */}
            <tr className="bg-[#F5F7F9]">
              <th
                scope="row"
                className="p-5 font-mono-spec text-[12px] uppercase tracking-[0.12em] text-[#52616F]"
              >
                Reference Details
              </th>
              {models.map((m) => (
                <td key={`action-${m.id}`} className="p-5 border-l border-[#DCE2E8]">
                  <button
                    type="button"
                    onClick={() => onSelectModel?.(m.id)}
                    className={`w-full min-h-[44px] px-4 py-2.5 rounded-[5px] font-display font-semibold text-[13px] inline-flex items-center justify-center gap-2 transition-colors cursor-pointer ${
                      m.highlighted
                        ? 'bg-[#FF6B24] text-[#101418] hover:bg-[#e85d19]'
                        : 'border border-[#343E48]/40 text-[#18212A] hover:border-[#101418] hover:bg-[#E9EDF1]'
                    }`}
                  >
                    <span>View Model Details</span>
                    <ArrowUpRight className="w-4 h-4" strokeWidth={2} aria-hidden="true" />
                  </button>
                </td>
              ))}
            </tr>
          </tbody>
        </table>
      </div>

      {/* Mobile Stacked Technical Panels */}
      <div className="grid grid-cols-1 gap-5 md:hidden">
        {models.map((m, modelIdx) => (
          <div
            key={m.id}
            className={`rounded-[8px] border overflow-hidden ${
              m.highlighted
                ? 'border-[#101418] bg-[#FFFFFF] shadow-md'
                : 'border-[#DCE2E8] bg-[#FFFFFF]'
            }`}
          >
            <div
              className={`p-4 flex items-center gap-4 border-b ${
                m.highlighted
                  ? 'bg-[#101418] text-[#FFFFFF] border-[#343E48]'
                  : 'bg-[#F5F7F9] text-[#18212A] border-[#DCE2E8]'
              }`}
            >
              {thumbnails[m.id] && (
                <img
                  src={thumbnails[m.id]}
                  alt={`${m.model} illustrative thumbnail`}
                  loading="lazy"
                  className="w-20 h-16 rounded-[4px] object-cover shrink-0 border border-[#343E48]/30"
                />
              )}
              <div>
                <span
                  className={`font-mono-spec text-[11px] uppercase tracking-[0.12em] ${
                    m.highlighted ? 'text-[#FF6B24]' : 'text-[#C74712]'
                  }`}
                >
                  {m.category}
                </span>
                <h3 className="font-display font-bold text-[18px]">{m.model}</h3>
              </div>
            </div>

            <dl className="divide-y divide-[#DCE2E8]">
              {rows.map((row) => (
                <div
                  key={`${m.id}-${row.parameter}`}
                  className="px-4 py-3 flex items-center justify-between gap-4 text-[13px]"
                >
                  <dt className="font-medium text-[#52616F]">{row.parameter}</dt>
                  <dd
                    className={`text-right text-[#18212A] ${
                      row.isMono ? 'font-mono-spec font-semibold' : ''
                    }`}
                  >
                    {row.values[modelIdx]}
                  </dd>
                </div>
              ))}
            </dl>

            <div className="p-4 bg-[#F5F7F9] border-t border-[#DCE2E8]">
              <button
                type="button"
                onClick={() => onSelectModel?.(m.id)}
                className="w-full min-h-[44px] px-4 py-2.5 rounded-[5px] bg-[#FF6B24] text-[#101418] font-display font-bold text-[14px] inline-flex items-center justify-center gap-2 cursor-pointer"
              >
                <span>View Model Details</span>
                <ArrowUpRight className="w-4 h-4" strokeWidth={2} aria-hidden="true" />
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
