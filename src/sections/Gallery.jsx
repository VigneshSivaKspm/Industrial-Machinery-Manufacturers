import React, { useRef, useState } from 'react';
import { Expand } from 'lucide-react';
import SectionHeading from '../components/SectionHeading';
import DemoNotice from '../components/DemoNotice';
import GalleryLightbox from '../components/GalleryLightbox';
import { GALLERY_ITEMS } from '../data/gallery';

export default function Gallery() {
  const [activeIndex, setActiveIndex] = useState(null);
  const triggerRefs = useRef([]);

  const handleOpen = (index) => {
    setActiveIndex(index);
  };

  const handleClose = () => {
    setActiveIndex(null);
  };

  const handlePrev = () => {
    setActiveIndex((prev) =>
      prev === null ? 0 : (prev - 1 + GALLERY_ITEMS.length) % GALLERY_ITEMS.length
    );
  };

  const handleNext = () => {
    setActiveIndex((prev) =>
      prev === null ? 0 : (prev + 1) % GALLERY_ITEMS.length
    );
  };

  const activeReturnRef =
    activeIndex !== null ? { current: triggerRefs.current[activeIndex] } : null;

  return (
    <section
      id="gallery"
      className="py-16 md:py-24 lg:py-28 bg-[#FFFFFF] border-t border-[#DCE2E8]"
    >
      <div className="max-w-[1536px] mx-auto px-4 sm:px-6 lg:px-12 xl:px-20 space-y-10 md:space-y-12">
        <div className="space-y-5">
          <SectionHeading
            number="15"
            eyebrow="Industrial Photography Showcase"
            title="Inside the World of Industrial Engineering."
            description="Twelve illustrative scenes spanning machining centres, forming presses, robotic automation cells, metrology instruments and logistics staging."
            align="split"
          />
          <DemoNotice text="Illustrative industrial photography — not verified LEO Industrial facilities. Select any photograph to open the accessible keyboard-navigable viewer." />
        </div>

        {/* Asymmetric Editorial Gallery */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-4 md:gap-5">
          {GALLERY_ITEMS.map((item, idx) => {
            // Deliberate asymmetric editorial span pattern across 12 items
            let colSpanClass = 'lg:col-span-4';
            let aspectClass = 'aspect-[4/3]';
            if (idx === 0) {
              colSpanClass = 'sm:col-span-2 lg:col-span-8';
              aspectClass = 'aspect-[16/9] lg:aspect-[16/10]';
            } else if (idx === 1) {
              colSpanClass = 'lg:col-span-4';
              aspectClass = 'aspect-[4/3] lg:aspect-auto lg:h-full';
            } else if (idx === 6 || idx === 11) {
              colSpanClass = 'sm:col-span-2 lg:col-span-6';
              aspectClass = 'aspect-[16/10]';
            } else if (idx === 7 || idx === 10) {
              colSpanClass = 'lg:col-span-6';
              aspectClass = 'aspect-[16/10]';
            }

            return (
              <div
                key={item.id}
                data-aos="zoom-in"
                data-aos-delay={Math.min((idx % 4) * 50, 150)}
                className={colSpanClass}
              >
                <button
                  ref={(el) => {
                    triggerRefs.current[idx] = el;
                  }}
                  type="button"
                  onClick={() => handleOpen(idx)}
                  className={`group relative w-full ${aspectClass} min-h-[220px] rounded-[8px] overflow-hidden bg-[#101418] border border-[#DCE2E8] text-left cursor-pointer block focus-visible:outline-2 focus-visible:outline-[#FF6B24]`}
                  aria-label={`Open gallery image ${idx + 1}: ${item.title}`}
                >
                  <img
                    src={item.image}
                    alt={item.alt}
                    loading="lazy"
                    className="w-full h-full object-cover industrial-img-zoom"
                  />
                  <div
                    className="absolute inset-0 bg-gradient-to-t from-[#101418]/85 via-[#101418]/15 to-transparent opacity-90 group-hover:opacity-100 transition-opacity pointer-events-none"
                    aria-hidden="true"
                  />
                  <div className="absolute top-3 right-3 w-9 h-9 rounded-[5px] bg-[#101418]/80 border border-[#343E48] text-[#FFFFFF] flex items-center justify-center opacity-85 group-hover:opacity-100 group-hover:border-[#FF6B24] transition-all">
                    <Expand className="w-4 h-4" strokeWidth={1.75} aria-hidden="true" />
                  </div>
                  <div className="absolute bottom-3.5 left-4 right-4">
                    <span className="font-mono-spec text-[10px] uppercase tracking-[0.14em] text-[#FF6B24] font-semibold">
                      {item.category}
                    </span>
                    <p className="font-display font-semibold text-[15px] md:text-[16px] text-[#FFFFFF] mt-0.5">
                      {item.title}
                    </p>
                  </div>
                </button>
              </div>
            );
          })}
        </div>
      </div>

      <GalleryLightbox
        items={GALLERY_ITEMS}
        activeIndex={activeIndex}
        onClose={handleClose}
        onPrev={handlePrev}
        onNext={handleNext}
        returnFocusRef={activeReturnRef}
      />
    </section>
  );
}
