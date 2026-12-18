import React, { useState } from 'react';
import { Plus, Minus } from 'lucide-react';

export default function FAQAccordion({ items }) {
  const [openId, setOpenId] = useState(items[0]?.id || null);

  const toggleItem = (id) => {
    setOpenId((prev) => (prev === id ? null : id));
  };

  return (
    <div className="divide-y divide-[#DCE2E8] border-t border-b border-[#DCE2E8]">
      {items.map((item, idx) => {
        const isOpen = openId === item.id;
        const panelId = `${item.id}-panel`;
        const buttonId = `${item.id}-button`;

        return (
          <div key={item.id} className="bg-transparent">
            <h3 className="m-0">
              <button
                id={buttonId}
                type="button"
                aria-expanded={isOpen}
                aria-controls={panelId}
                onClick={() => toggleItem(item.id)}
                className="w-full min-h-[60px] py-5 px-1 flex items-start justify-between gap-4 text-left cursor-pointer group focus-visible:outline-2 focus-visible:outline-[#FF6B24]"
              >
                <div className="flex items-start gap-4">
                  <span className="font-mono-spec text-[12px] font-semibold text-[#C74712] mt-1 shrink-0">
                    {String(idx + 1).padStart(2, '0')}
                  </span>
                  <span className="font-display font-semibold text-[16px] md:text-[18px] text-[#18212A] group-hover:text-[#C74712] transition-colors leading-[1.4]">
                    {item.question}
                  </span>
                </div>

                <span
                  className={`shrink-0 w-9 h-9 rounded-[4px] border flex items-center justify-center transition-colors ${
                    isOpen
                      ? 'bg-[#101418] border-[#101418] text-[#FF6B24]'
                      : 'bg-[#FFFFFF] border-[#DCE2E8] text-[#18212A] group-hover:border-[#101418]'
                  }`}
                  aria-hidden="true"
                >
                  {isOpen ? (
                    <Minus className="w-4 h-4" strokeWidth={2} />
                  ) : (
                    <Plus className="w-4 h-4" strokeWidth={2} />
                  )}
                </span>
              </button>
            </h3>

            <div
              id={panelId}
              role="region"
              aria-labelledby={buttonId}
              hidden={!isOpen}
              className="pb-6 pl-9 pr-4 md:pr-12"
            >
              <p className="text-[15px] md:text-[16px] leading-[1.7] text-[#52616F]">
                {item.answer}
              </p>
            </div>
          </div>
        );
      })}
    </div>
  );
}
