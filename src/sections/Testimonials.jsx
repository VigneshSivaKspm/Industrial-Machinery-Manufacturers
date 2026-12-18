import React from 'react';
import { Quote } from 'lucide-react';
import SectionHeading from '../components/SectionHeading';
import DemoNotice from '../components/DemoNotice';
import { TESTIMONIALS_DATA } from '../data/testimonials';

export default function Testimonials() {
  const featured = TESTIMONIALS_DATA.find((t) => t.featured) || TESTIMONIALS_DATA[0];
  const supporting = TESTIMONIALS_DATA.filter((t) => t.id !== featured.id);

  return (
    <section
      id="testimonials"
      className="py-16 md:py-24 lg:py-28 bg-[#F5F7F9] border-t border-[#DCE2E8]"
    >
      <div className="max-w-[1536px] mx-auto px-4 sm:px-6 lg:px-12 xl:px-20 space-y-10 md:space-y-12">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <SectionHeading
            number="16"
            eyebrow="B2B Evaluation Perspectives"
            title="Engineering Relationships Built Around Understanding."
          />
          <DemoNotice text="Fictional demonstration testimonials — not verified client reviews." />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* Featured Quotation */}
          <article
            data-aos="fade-up"
            className="lg:col-span-7 rounded-[8px] bg-[#101418] text-[#FFFFFF] p-7 sm:p-10 border border-[#343E48] flex flex-col justify-between corner-brackets"
          >
            <div>
              <div className="flex items-center justify-between gap-4 mb-6">
                <div className="w-11 h-11 rounded-[5px] bg-[#1C232B] border border-[#343E48] flex items-center justify-center text-[#FF6B24]">
                  <Quote className="w-5 h-5" strokeWidth={1.75} aria-hidden="true" />
                </div>
                <span className="font-mono-spec text-[11px] uppercase tracking-[0.14em] text-[#E9B949]">
                  Sample Testimonial 01
                </span>
              </div>

              <blockquote className="font-display text-[20px] sm:text-[24px] lg:text-[26px] leading-[1.4] text-[#FFFFFF] font-medium">
                “{featured.quote}”
              </blockquote>
            </div>

            <footer className="mt-8 pt-6 border-t border-[#343E48] flex flex-col sm:flex-row sm:items-center justify-between gap-2">
              <div>
                <p className="font-display font-bold text-[16px] text-[#FFFFFF]">
                  {featured.author}
                </p>
                <p className="font-mono-spec text-[12px] text-[#FF6B24]">
                  {featured.role}
                </p>
              </div>
              <span className="font-mono-spec text-[11px] text-[#B8C2CC]">
                {featured.context}
              </span>
            </footer>
          </article>

          {/* Supporting Testimonials */}
          <div className="lg:col-span-5 flex flex-col gap-6">
            {supporting.map((item, idx) => (
              <article
                key={item.id}
                data-aos="fade-up"
                data-aos-delay={(idx + 1) * 80}
                className="flex-1 rounded-[8px] bg-[#FFFFFF] border border-[#DCE2E8] p-6 sm:p-7 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between gap-3 mb-4">
                    <span className="font-mono-spec text-[11px] uppercase tracking-[0.14em] text-[#C74712] font-semibold">
                      Sample Testimonial 0{idx + 2}
                    </span>
                    <Quote
                      className="w-4 h-4 text-[#52616F]"
                      strokeWidth={1.75}
                      aria-hidden="true"
                    />
                  </div>
                  <blockquote className="text-[15px] md:text-[16px] leading-[1.65] text-[#18212A]">
                    “{item.quote}”
                  </blockquote>
                </div>

                <footer className="mt-6 pt-4 border-t border-[#DCE2E8]">
                  <p className="font-display font-bold text-[15px] text-[#18212A]">
                    {item.author}
                  </p>
                  <p className="font-mono-spec text-[12px] text-[#52616F]">
                    {item.role} — {item.context}
                  </p>
                </footer>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
