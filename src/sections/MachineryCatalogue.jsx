import React, { useMemo, useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import SectionHeading from '../components/SectionHeading';
import DemoNotice from '../components/DemoNotice';
import MachineryCard from '../components/MachineryCard';
import MachineryDetails from '../components/MachineryDetails';
import {
  MACHINERY_CATEGORIES,
  MACHINERY_CATALOGUE,
} from '../data/machinery';

export default function MachineryCatalogue({
  selectedMachineExternal,
  onClearExternalMachine,
}) {
  const [activeCategory, setActiveCategory] = useState('All Machinery');
  const [selectedMachine, setSelectedMachine] = useState(null);

  const flagship = useMemo(
    () => MACHINERY_CATALOGUE.find((m) => m.featured) || MACHINERY_CATALOGUE[0],
    []
  );

  const filteredMachines = useMemo(() => {
    if (activeCategory === 'All Machinery') {
      return MACHINERY_CATALOGUE;
    }
    return MACHINERY_CATALOGUE.filter(
      (item) => item.filterCategory === activeCategory
    );
  }, [activeCategory]);

  const activeModalMachine = selectedMachineExternal || selectedMachine;

  const handleCloseModal = () => {
    setSelectedMachine(null);
    onClearExternalMachine?.();
  };

  return (
    <section
      id="machinery"
      className="py-16 md:py-24 lg:py-28 bg-[#F5F7F9] border-b border-[#DCE2E8]"
    >
      <div className="max-w-[1536px] mx-auto px-4 sm:px-6 lg:px-12 xl:px-20 space-y-12 md:space-y-14">
        {/* Heading + Demo Notice */}
        <div className="space-y-5">
          <SectionHeading
            number="01"
            eyebrow="Demonstration Machinery Portfolio"
            title="Machinery Designed Around Real Industrial Requirements."
            description="Explore a comprehensive demonstration portfolio of industrial machinery and production equipment designed around different manufacturing applications, operational requirements and engineering configurations."
            align="split"
          />
          <DemoNotice text="Fictional demonstration models and illustrative specifications — not presented as actual manufactured products, verified engineering designs or currently available inventory." />
        </div>

        {/* Flagship Machinery Presentation */}
        <div
          data-aos="fade-up"
          className="rounded-[10px] bg-[#101418] text-[#FFFFFF] border border-[#343E48] overflow-hidden shadow-xl"
        >
          <div className="grid grid-cols-1 lg:grid-cols-12">
            {/* Flagship Image */}
            <div className="lg:col-span-7 relative min-h-[280px] sm:min-h-[360px] bg-[#090D11] overflow-hidden border-b lg:border-b-0 lg:border-r border-[#343E48]">
              <img
                src={flagship.image}
                alt={flagship.imageAlt}
                loading="lazy"
                className="w-full h-full object-cover object-center"
              />
              <div
                className="absolute inset-0 bg-gradient-to-t from-[#101418]/80 via-transparent to-transparent pointer-events-none"
                aria-hidden="true"
              />
              <div className="absolute top-4 left-4 flex items-center gap-2">
                <span className="px-3 py-1 rounded-[4px] bg-[#FF6B24] text-[#101418] font-mono-spec text-[11px] font-bold uppercase tracking-wider">
                  Flagship Demo Showcase
                </span>
                <span className="px-3 py-1 rounded-[4px] bg-[#101418]/90 border border-[#343E48] font-mono-spec text-[11px] text-[#F5F7F9]">
                  {flagship.category}
                </span>
              </div>
              {/* Oversized Model Number Watermark */}
              <div
                className="hidden sm:block absolute bottom-4 left-5 font-display font-bold text-[52px] xl:text-[68px] leading-none text-[#FFFFFF]/15 select-none pointer-events-none tracking-tight"
                aria-hidden="true"
              >
                {flagship.modelShort}
              </div>
            </div>

            {/* Flagship Technical Details */}
            <div className="lg:col-span-5 p-6 sm:p-8 lg:p-10 flex flex-col justify-between blueprint-grid-dark relative">
              <div className="space-y-5">
                <div className="flex items-center justify-between gap-3">
                  <span className="font-mono-spec text-[12px] uppercase tracking-[0.16em] text-[#FF6B24] font-semibold">
                    {flagship.model}
                  </span>
                  <span className="font-mono-spec text-[11px] text-[#B8C2CC]">
                    REF // 001
                  </span>
                </div>

                <div>
                  <h3 className="type-product-heading text-[#FFFFFF]">
                    {flagship.name}
                  </h3>
                  <p className="text-[15px] leading-[1.65] text-[#B8C2CC] mt-3">
                    {flagship.description}
                  </p>
                </div>

                <div className="rounded-[6px] border border-[#343E48] bg-[#1C232B]/90 divide-y divide-[#343E48]">
                  {flagship.specifications.slice(0, 4).map((spec) => (
                    <div
                      key={spec.label}
                      className="px-4 py-2.5 flex items-center justify-between gap-3 text-[13px]"
                    >
                      <span className="text-[#B8C2CC]">{spec.label}</span>
                      <span className="font-mono-spec font-semibold text-[#FFFFFF] text-right">
                        {spec.value}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="pt-6">
                <button
                  type="button"
                  onClick={() => setSelectedMachine(flagship)}
                  className="w-full min-h-[48px] px-6 py-3 rounded-[5px] bg-[#FF6B24] text-[#101418] font-display font-bold text-[15px] inline-flex items-center justify-center gap-2 hover:bg-[#e85d19] transition-colors cursor-pointer"
                >
                  <span>View Technical Specifications</span>
                  <ArrowUpRight className="w-4 h-4" strokeWidth={2.25} aria-hidden="true" />
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Category Filter Tabs */}
        <div className="space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <h3 className="font-mono-spec text-[12px] uppercase tracking-[0.14em] text-[#52616F] font-semibold">
              Filter Demonstration Machinery ({filteredMachines.length} models shown)
            </h3>
          </div>

          <div
            role="tablist"
            aria-label="Filter machinery by category"
            className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-1"
          >
            {MACHINERY_CATEGORIES.map((category) => {
              const isSelected = activeCategory === category;
              return (
                <button
                  key={category}
                  role="tab"
                  aria-selected={isSelected}
                  type="button"
                  onClick={() => setActiveCategory(category)}
                  className={`shrink-0 min-h-[44px] px-4 py-2 rounded-[5px] font-display font-semibold text-[13px] md:text-[14px] border transition-colors cursor-pointer ${
                    isSelected
                      ? 'bg-[#101418] border-[#101418] text-[#FFFFFF]'
                      : 'bg-[#FFFFFF] border-[#DCE2E8] text-[#18212A] hover:border-[#343E48]/60 hover:bg-[#E9EDF1]'
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>
        </div>

        {/* Machinery Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
          {filteredMachines.map((machine, index) => (
            <MachineryCard
              key={machine.id}
              machine={machine}
              index={index}
              onSelect={setSelectedMachine}
            />
          ))}
        </div>
      </div>

      {/* Specification Modal */}
      <MachineryDetails
        machine={activeModalMachine}
        onClose={handleCloseModal}
      />
    </section>
  );
}
