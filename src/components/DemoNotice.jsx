import React from 'react';
import { Info } from 'lucide-react';

export default function DemoNotice({
  text,
  surface = 'light',
  className = '',
}) {
  const isDark = surface === 'dark';

  return (
    <div
      role="note"
      className={`inline-flex items-start sm:items-center gap-2.5 px-3.5 py-2.5 rounded-[5px] border text-[12px] md:text-[13px] font-mono-spec ${
        isDark
          ? 'bg-[#1C232B]/90 border-[#343E48] text-[#B8C2CC]'
          : 'bg-[#FFFFFF] border-[#DCE2E8] text-[#52616F]'
      } ${className}`}
    >
      <Info
        className="w-4 h-4 shrink-0 text-[#E9B949] mt-0.5 sm:mt-0"
        strokeWidth={1.75}
        aria-hidden="true"
      />
      <span>{text}</span>
    </div>
  );
}
