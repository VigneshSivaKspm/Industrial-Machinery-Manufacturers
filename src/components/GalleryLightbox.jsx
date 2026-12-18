import React, { useEffect, useRef } from 'react';
import { X, ChevronLeft, ChevronRight } from 'lucide-react';

export default function GalleryLightbox({
  items,
  activeIndex,
  onClose,
  onPrev,
  onNext,
  returnFocusRef,
}) {
  const closeBtnRef = useRef(null);

  useEffect(() => {
    if (activeIndex === null) return;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const timer = setTimeout(() => {
      closeBtnRef.current?.focus();
    }, 40);

    const handleKey = (e) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowLeft') onPrev();
      if (e.key === 'ArrowRight') onNext();
    };

    window.addEventListener('keydown', handleKey);
    return () => {
      clearTimeout(timer);
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleKey);
      returnFocusRef?.current?.focus();
    };
  }, [activeIndex, onClose, onPrev, onNext, returnFocusRef]);

  if (activeIndex === null || !items[activeIndex]) return null;
  const activeItem = items[activeIndex];

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-[#090D11]/92 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-label={`Industrial gallery image viewer: ${activeItem.title}`}
    >
      <div className="relative w-full max-w-5xl bg-[#101418] border border-[#343E48] rounded-[8px] overflow-hidden shadow-2xl">
        {/* Top Bar */}
        <div className="flex items-center justify-between gap-4 px-4 sm:px-6 py-3.5 border-b border-[#343E48] bg-[#1C232B]">
          <div className="flex items-center gap-3 min-w-0">
            <span className="font-mono-spec text-[11px] px-2 py-0.5 rounded-[4px] bg-[#101418] border border-[#343E48] text-[#FF6B24] shrink-0">
              {String(activeIndex + 1).padStart(2, '0')} /{' '}
              {String(items.length).padStart(2, '0')}
            </span>
            <p className="font-display font-semibold text-[15px] text-[#FFFFFF] truncate">
              {activeItem.title}
            </p>
          </div>

          <button
            ref={closeBtnRef}
            type="button"
            onClick={onClose}
            className="min-w-[44px] min-h-[44px] inline-flex items-center justify-center rounded-[5px] border border-[#343E48] bg-[#101418] text-[#FFFFFF] hover:border-[#FF6B24] transition-colors cursor-pointer shrink-0"
            aria-label="Close image lightbox"
          >
            <X className="w-5 h-5" strokeWidth={1.75} aria-hidden="true" />
          </button>
        </div>

        {/* Image Stage */}
        <div className="relative bg-[#090D11] flex items-center justify-center max-h-[68vh] min-h-[280px] overflow-hidden">
          <img
            src={activeItem.image}
            alt={activeItem.alt}
            className="w-full max-h-[68vh] object-contain"
          />
        </div>

        {/* Caption & Controls */}
        <div className="px-4 sm:px-6 py-4 bg-[#101418] border-t border-[#343E48] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <p className="text-[14px] text-[#F5F7F9]">{activeItem.caption}</p>
            <p className="font-mono-spec text-[11px] text-[#E9B949] mt-1">
              Illustrative industrial photography — not a verified LEO Industrial facility.
            </p>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={onPrev}
              className="min-w-[44px] min-h-[44px] px-3 inline-flex items-center justify-center gap-1.5 rounded-[5px] border border-[#343E48] bg-[#1C232B] text-[#FFFFFF] hover:border-[#FF6B24] transition-colors cursor-pointer font-mono-spec text-[12px]"
              aria-label="Previous gallery image"
            >
              <ChevronLeft className="w-4 h-4" strokeWidth={2} aria-hidden="true" />
              <span>Prev</span>
            </button>
            <button
              type="button"
              onClick={onNext}
              className="min-w-[44px] min-h-[44px] px-3 inline-flex items-center justify-center gap-1.5 rounded-[5px] border border-[#343E48] bg-[#1C232B] text-[#FFFFFF] hover:border-[#FF6B24] transition-colors cursor-pointer font-mono-spec text-[12px]"
              aria-label="Next gallery image"
            >
              <span>Next</span>
              <ChevronRight className="w-4 h-4" strokeWidth={2} aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
