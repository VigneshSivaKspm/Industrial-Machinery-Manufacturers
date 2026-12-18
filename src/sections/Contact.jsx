import React, { useState } from 'react';
import {
  MapPin,
  Phone,
  Mail,
  Clock,
  Info,
  ArrowUpRight,
} from 'lucide-react';
import { BRAND_CONFIG } from '../config/brand';
import SectionHeading from '../components/SectionHeading';
import BrandLogo from '../components/BrandLogo';
import LocationIllustration from '../components/LocationIllustration';

const INDUSTRY_OPTIONS = [
  'Automotive',
  'Textile',
  'Food Processing',
  'Metal Fabrication',
  'Packaging',
  'Warehousing and Logistics',
  'Engineering and OEM',
  'Chemical and Process Industry',
  'Other Industrial Applications',
];

const MACHINERY_OPTIONS = [
  'Hydraulic Machinery',
  'CNC and Precision Machinery',
  'Material Handling System',
  'Processing Equipment',
  'Packaging Machinery',
  'Industrial Automation',
  'Special Purpose Machine',
  'Custom Engineering',
  'Machinery Maintenance',
  'Spare Parts',
  'General Technical Discussion',
];

const PROJECT_TYPE_OPTIONS = [
  'New Machinery Requirement',
  'Production Line Expansion',
  'Custom Machinery Development',
  'Automation Integration',
  'Equipment Modification',
  'Maintenance and Service',
  'General Engineering Discussion',
];

export default function Contact() {
  const [selectedIndustry, setSelectedIndustry] = useState(INDUSTRY_OPTIONS[0]);
  const [selectedMachinery, setSelectedMachinery] = useState(MACHINERY_OPTIONS[0]);
  const [selectedProjectType, setSelectedProjectType] = useState(
    PROJECT_TYPE_OPTIONS[0]
  );

  const handlePreventSubmit = (e) => {
    e.preventDefault();
  };

  return (
    <section
      id="contact"
      className="py-16 md:py-24 lg:py-28 bg-[#F5F7F9]"
    >
      <div className="max-w-[1536px] mx-auto px-4 sm:px-6 lg:px-12 xl:px-20 space-y-12">
        <SectionHeading
          number="18"
          eyebrow="Demonstration Project Enquiry"
          title="Let's Engineer the Next Possibility."
          description="Presentation-only corporate contact layout and non-submitting demonstration enquiry interface illustrating how B2B industrial requirements can be structured."
          align="split"
        />

        <div
          data-aos="fade-up"
          className="grid grid-cols-1 lg:grid-cols-12 rounded-[10px] overflow-hidden border border-[#DCE2E8] shadow-lg"
        >
          {/* Left Column: Graphite-Black Corporate Information Panel */}
          <div className="lg:col-span-5 bg-[#101418] text-[#F5F7F9] p-6 sm:p-8 lg:p-10 flex flex-col justify-between gap-8 border-b lg:border-b-0 lg:border-r border-[#343E48]">
            <div className="space-y-6">
              <BrandLogo surface="dark" showDescriptor />

              <div>
                <p className="font-display font-semibold text-[15px] text-[#FF6B24]">
                  {BRAND_CONFIG.tagline}
                </p>
                <p className="text-[14px] leading-[1.65] text-[#B8C2CC] mt-2">
                  Explore how LEO Industrial presents machinery engineering,
                  production automation and lifecycle maintenance capabilities
                  for B2B manufacturing evaluation.
                </p>
              </div>

              <div className="pt-4 border-t border-[#343E48] space-y-4 text-[14px]">
                <p className="font-mono-spec text-[11px] uppercase tracking-[0.14em] text-[#E9B949]">
                  Corporate Placeholders (Demonstration Only)
                </p>

                <div className="flex items-start gap-3">
                  <MapPin
                    className="w-4 h-4 text-[#FF6B24] shrink-0 mt-1"
                    strokeWidth={1.75}
                    aria-hidden="true"
                  />
                  <div>
                    <span className="font-mono-spec text-[11px] text-[#B8C2CC] block">
                      Facility Address Placeholder
                    </span>
                    <span className="text-[#FFFFFF]">
                      {BRAND_CONFIG.contact.address}
                    </span>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Phone
                    className="w-4 h-4 text-[#FF6B24] shrink-0 mt-1"
                    strokeWidth={1.75}
                    aria-hidden="true"
                  />
                  <div>
                    <span className="font-mono-spec text-[11px] text-[#B8C2CC] block">
                      Telephone Placeholder
                    </span>
                    <span className="font-mono-spec text-[#FFFFFF]">
                      {BRAND_CONFIG.contact.phone}
                    </span>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Mail
                    className="w-4 h-4 text-[#FF6B24] shrink-0 mt-1"
                    strokeWidth={1.75}
                    aria-hidden="true"
                  />
                  <div>
                    <span className="font-mono-spec text-[11px] text-[#B8C2CC] block">
                      Email Placeholder
                    </span>
                    <span className="font-mono-spec text-[#FFFFFF]">
                      {BRAND_CONFIG.contact.email}
                    </span>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Clock
                    className="w-4 h-4 text-[#FF6B24] shrink-0 mt-1"
                    strokeWidth={1.75}
                    aria-hidden="true"
                  />
                  <div>
                    <span className="font-mono-spec text-[11px] text-[#B8C2CC] block">
                      Business Hours (Demonstration)
                    </span>
                    <span className="text-[#FFFFFF] block">
                      Monday–Saturday, 9 AM–6 PM
                    </span>
                    <span className="font-mono-spec text-[12px] text-[#B8C2CC]">
                      {BRAND_CONFIG.contact.sundayHours}
                    </span>
                  </div>
                </div>
              </div>
            </div>

            <LocationIllustration />
          </div>

          {/* Right Column: Clean Titanium-White Demonstration Project Enquiry Interface */}
          <div className="lg:col-span-7 bg-[#FFFFFF] p-6 sm:p-8 lg:p-10 space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b border-[#DCE2E8]">
              <div>
                <span className="font-mono-spec text-[11px] uppercase tracking-[0.14em] text-[#C74712] font-semibold">
                  Interface Layout Preview
                </span>
                <h3 className="font-display font-bold text-[22px] text-[#18212A]">
                  Demonstration project enquiry
                </h3>
              </div>
              <span className="px-3 py-1 rounded-[4px] bg-[#E9EDF1] border border-[#DCE2E8] font-mono-spec text-[11px] text-[#18212A] font-medium self-start sm:self-center">
                Read-Only Presentation
              </span>
            </div>

            {/* Prominent Non-Collection Notice */}
            <div
              role="note"
              className="p-4 rounded-[6px] bg-[#101418] text-[#FFFFFF] border-l-4 border-[#FF6B24] flex items-start gap-3"
            >
              <Info
                className="w-5 h-5 text-[#FF6B24] shrink-0 mt-0.5"
                strokeWidth={2}
                aria-hidden="true"
              />
              <div className="text-[13px] md:text-[14px] leading-[1.55]">
                <strong className="font-display font-semibold block">
                  This is a demonstration website. Project enquiries are not
                  collected or submitted.
                </strong>
                <span className="text-[#B8C2CC]">
                  Personal and company fields below are read-only demonstration
                  placeholders. No data is stored or transmitted.
                </span>
              </div>
            </div>

            <form
              onSubmit={handlePreventSubmit}
              aria-label="Demonstration project enquiry interface"
              className="space-y-5"
            >
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label
                    htmlFor="demo-full-name"
                    className="block font-display font-semibold text-[13px] text-[#18212A] mb-1.5"
                  >
                    Full Name
                  </label>
                  <input
                    id="demo-full-name"
                    type="text"
                    readOnly
                    disabled
                    value="Demonstration Contact Name"
                    className="w-full min-h-[44px] px-3.5 py-2.5 rounded-[5px] border border-[#DCE2E8] bg-[#F5F7F9] text-[#52616F] text-[14px] cursor-not-allowed"
                  />
                </div>

                <div>
                  <label
                    htmlFor="demo-company-name"
                    className="block font-display font-semibold text-[13px] text-[#18212A] mb-1.5"
                  >
                    Company Name
                  </label>
                  <input
                    id="demo-company-name"
                    type="text"
                    readOnly
                    disabled
                    value="Example Manufacturing Co. (Demo)"
                    className="w-full min-h-[44px] px-3.5 py-2.5 rounded-[5px] border border-[#DCE2E8] bg-[#F5F7F9] text-[#52616F] text-[14px] cursor-not-allowed"
                  />
                </div>

                <div>
                  <label
                    htmlFor="demo-business-email"
                    className="block font-display font-semibold text-[13px] text-[#18212A] mb-1.5"
                  >
                    Business Email
                  </label>
                  <input
                    id="demo-business-email"
                    type="email"
                    readOnly
                    disabled
                    value="engineering@example.com"
                    className="w-full min-h-[44px] px-3.5 py-2.5 rounded-[5px] border border-[#DCE2E8] bg-[#F5F7F9] text-[#52616F] font-mono-spec text-[13px] cursor-not-allowed"
                  />
                </div>

                <div>
                  <label
                    htmlFor="demo-mobile"
                    className="block font-display font-semibold text-[13px] text-[#18212A] mb-1.5"
                  >
                    Mobile Number
                  </label>
                  <input
                    id="demo-mobile"
                    type="tel"
                    readOnly
                    disabled
                    value="+91 XXXXX XXXXX"
                    className="w-full min-h-[44px] px-3.5 py-2.5 rounded-[5px] border border-[#DCE2E8] bg-[#F5F7F9] text-[#52616F] font-mono-spec text-[13px] cursor-not-allowed"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div>
                  <label
                    htmlFor="demo-industry"
                    className="block font-display font-semibold text-[13px] text-[#18212A] mb-1.5"
                  >
                    Industry Category
                  </label>
                  <select
                    id="demo-industry"
                    value={selectedIndustry}
                    onChange={(e) => setSelectedIndustry(e.target.value)}
                    className="w-full min-h-[44px] px-3 py-2.5 rounded-[5px] border border-[#DCE2E8] bg-[#FFFFFF] text-[#18212A] text-[13px]"
                  >
                    {INDUSTRY_OPTIONS.map((opt) => (
                      <option key={opt} value={opt}>
                        {opt}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="demo-machinery"
                    className="block font-display font-semibold text-[13px] text-[#18212A] mb-1.5"
                  >
                    Machinery Requirement
                  </label>
                  <select
                    id="demo-machinery"
                    value={selectedMachinery}
                    onChange={(e) => setSelectedMachinery(e.target.value)}
                    className="w-full min-h-[44px] px-3 py-2.5 rounded-[5px] border border-[#DCE2E8] bg-[#FFFFFF] text-[#18212A] text-[13px]"
                  >
                    {MACHINERY_OPTIONS.map((opt) => (
                      <option key={opt} value={opt}>
                        {opt}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="demo-project-type"
                    className="block font-display font-semibold text-[13px] text-[#18212A] mb-1.5"
                  >
                    Project Type
                  </label>
                  <select
                    id="demo-project-type"
                    value={selectedProjectType}
                    onChange={(e) => setSelectedProjectType(e.target.value)}
                    className="w-full min-h-[44px] px-3 py-2.5 rounded-[5px] border border-[#DCE2E8] bg-[#FFFFFF] text-[#18212A] text-[13px]"
                  >
                    {PROJECT_TYPE_OPTIONS.map((opt) => (
                      <option key={opt} value={opt}>
                        {opt}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div>
                <label
                  htmlFor="demo-production-req"
                  className="block font-display font-semibold text-[13px] text-[#18212A] mb-1.5"
                >
                  Approximate Production Requirement
                </label>
                <input
                  id="demo-production-req"
                  type="text"
                  readOnly
                  disabled
                  value="Illustrative target volume / cycle rate placeholder"
                  className="w-full min-h-[44px] px-3.5 py-2.5 rounded-[5px] border border-[#DCE2E8] bg-[#F5F7F9] text-[#52616F] text-[14px] cursor-not-allowed"
                />
              </div>

              <div>
                <label
                  htmlFor="demo-description"
                  className="block font-display font-semibold text-[13px] text-[#18212A] mb-1.5"
                >
                  Project Description
                </label>
                <textarea
                  id="demo-description"
                  rows={3}
                  readOnly
                  disabled
                  value={`Illustrative project outline preview for ${selectedIndustry} — ${selectedMachinery} (${selectedProjectType}). Demonstration interface only; no confidential requirements collected.`}
                  className="w-full px-3.5 py-2.5 rounded-[5px] border border-[#DCE2E8] bg-[#F5F7F9] text-[#52616F] text-[14px] leading-[1.6] cursor-not-allowed resize-none"
                />
              </div>

              <div className="pt-2 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <button
                  type="button"
                  disabled
                  aria-disabled="true"
                  className="min-h-[48px] px-6 py-3 rounded-[5px] bg-[#FF6B24]/60 text-[#101418] font-display font-bold text-[14px] sm:text-[15px] inline-flex items-center justify-center gap-2 cursor-not-allowed"
                >
                  <span>Request Engineering Discussion (Demo Only)</span>
                  <ArrowUpRight className="w-4 h-4" strokeWidth={2} aria-hidden="true" />
                </button>
                <span className="font-mono-spec text-[11px] text-[#52616F]">
                  Submission disabled — frontend demonstration only
                </span>
              </div>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
