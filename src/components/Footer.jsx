import React from 'react';
import {
  MapPin,
  Phone,
  Mail,
  Clock,
  Linkedin,
  Globe,
  Share2,
  ArrowUp,
} from 'lucide-react';
import { BRAND_CONFIG } from '../config/brand';
import BrandLogo from './BrandLogo';
import DeveloperCredit from './DeveloperCredit';

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-[#090D11] text-[#F5F7F9] border-t border-[#343E48]/60 relative">
      <div className="blueprint-grid-dark">
        <div className="max-w-[1536px] mx-auto px-4 sm:px-6 lg:px-12 xl:px-20 pt-16 pb-12">
          {/* Top Columns */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-8 pb-12 border-b border-[#343E48]/60">
            {/* Column 1 — Corporate Identity */}
            <div className="lg:col-span-4 space-y-5">
              <BrandLogo surface="dark" showDescriptor />
              <p className="font-display font-semibold text-[14px] text-[#FF6B24] tracking-wide">
                {BRAND_CONFIG.tagline}
              </p>
              <p className="text-[14px] leading-[1.65] text-[#B8C2CC] max-w-sm">
                Explore industrial machinery, precision engineering, custom
                manufacturing, automation and equipment lifecycle support through
                a modern industrial manufacturing demonstration experience.
              </p>

              <button
                type="button"
                onClick={scrollToTop}
                className="inline-flex items-center gap-2 min-h-[44px] px-4 py-2 rounded-[5px] border border-[#343E48] bg-[#101418] text-[13px] font-mono-spec text-[#F5F7F9] hover:border-[#FF6B24] hover:text-[#FF6B24] transition-colors cursor-pointer"
                aria-label="Back to top of page"
              >
                <ArrowUp className="w-4 h-4" strokeWidth={1.75} aria-hidden="true" />
                <span>Back to Top</span>
              </button>
            </div>

            {/* Column 2 — Industrial Machinery */}
            <div className="lg:col-span-2 space-y-4">
              <h3 className="font-mono-spec text-[12px] uppercase tracking-[0.15em] text-[#FFFFFF] font-semibold">
                Industrial Machinery
              </h3>
              <ul className="space-y-2.5 text-[14px] text-[#B8C2CC]">
                {[
                  'Hydraulic Machinery',
                  'CNC Machinery',
                  'Material Handling',
                  'Processing Equipment',
                  'Packaging Machinery',
                  'Special Purpose Machines',
                ].map((item) => (
                  <li key={item}>
                    <a
                      href="#machinery"
                      className="hover:text-[#FF6B24] transition-colors inline-block py-0.5"
                    >
                      {item}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Column 3 — Engineering Capabilities */}
            <div className="lg:col-span-2 space-y-4">
              <h3 className="font-mono-spec text-[12px] uppercase tracking-[0.15em] text-[#FFFFFF] font-semibold">
                Capabilities
              </h3>
              <ul className="space-y-2.5 text-[14px] text-[#B8C2CC]">
                {[
                  'Custom Engineering',
                  'Precision Machining',
                  'Industrial Fabrication',
                  'Mechanical Assembly',
                  'Industrial Automation',
                  'Quality Inspection',
                ].map((item) => (
                  <li key={item}>
                    <a
                      href="#capabilities"
                      className="hover:text-[#FF6B24] transition-colors inline-block py-0.5"
                    >
                      {item}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Column 4 — Industries */}
            <div className="lg:col-span-2 space-y-4">
              <h3 className="font-mono-spec text-[12px] uppercase tracking-[0.15em] text-[#FFFFFF] font-semibold">
                Industries
              </h3>
              <ul className="space-y-2.5 text-[14px] text-[#B8C2CC]">
                {[
                  'Automotive',
                  'Textile',
                  'Food Processing',
                  'Metal Fabrication',
                  'Packaging',
                  'Engineering and OEM',
                ].map((item) => (
                  <li key={item}>
                    <a
                      href="#industries"
                      className="hover:text-[#FF6B24] transition-colors inline-block py-0.5"
                    >
                      {item}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Column 5 — Corporate Contact */}
            <div className="lg:col-span-2 space-y-4">
              <h3 className="font-mono-spec text-[12px] uppercase tracking-[0.15em] text-[#FFFFFF] font-semibold">
                Corporate Contact
              </h3>
              <ul className="space-y-3 text-[13px] text-[#B8C2CC]">
                <li className="flex items-start gap-2.5">
                  <MapPin
                    className="w-4 h-4 text-[#FF6B24] shrink-0 mt-0.5"
                    strokeWidth={1.75}
                    aria-hidden="true"
                  />
                  <span>{BRAND_CONFIG.contact.address}</span>
                </li>
                <li className="flex items-center gap-2.5 font-mono-spec">
                  <Phone
                    className="w-4 h-4 text-[#FF6B24] shrink-0"
                    strokeWidth={1.75}
                    aria-hidden="true"
                  />
                  <span>{BRAND_CONFIG.contact.phone}</span>
                </li>
                <li className="flex items-center gap-2.5 font-mono-spec">
                  <Mail
                    className="w-4 h-4 text-[#FF6B24] shrink-0"
                    strokeWidth={1.75}
                    aria-hidden="true"
                  />
                  <span className="break-all">{BRAND_CONFIG.contact.email}</span>
                </li>
                <li className="flex items-start gap-2.5 font-mono-spec text-[12px]">
                  <Clock
                    className="w-4 h-4 text-[#FF6B24] shrink-0 mt-0.5"
                    strokeWidth={1.75}
                    aria-hidden="true"
                  />
                  <div>
                    <div>{BRAND_CONFIG.contact.hours}</div>
                    <div className="text-[#B8C2CC]/75">
                      {BRAND_CONFIG.contact.sundayHours}
                    </div>
                  </div>
                </li>
              </ul>

              <div className="pt-1">
                <p className="font-mono-spec text-[10px] uppercase tracking-[0.12em] text-[#B8C2CC]/80 mb-2">
                  Social Placeholders (Demo)
                </p>
                <div className="flex items-center gap-2">
                  {[
                    { icon: Linkedin, label: 'LinkedIn demonstration placeholder' },
                    { icon: Globe, label: 'Corporate portal demonstration placeholder' },
                    { icon: Share2, label: 'Industrial share demonstration placeholder' },
                  ].map(({ icon: Icon, label }) => (
                    <span
                      key={label}
                      title={label}
                      aria-label={label}
                      className="w-9 h-9 rounded-[5px] border border-[#343E48] bg-[#101418] inline-flex items-center justify-center text-[#B8C2CC]"
                    >
                      <Icon className="w-4 h-4" strokeWidth={1.75} aria-hidden="true" />
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Footer Bottom Legal & Demo Notice */}
          <div className="pt-8 pb-6 space-y-4">
            <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 text-[13px] text-[#B8C2CC]">
              <p className="font-mono-spec">
                Copyright © {new Date().getFullYear()} {BRAND_CONFIG.businessName}. Demonstration Portfolio Showcase.
              </p>
              <div className="flex flex-wrap items-center gap-5 font-mono-spec text-[12px]">
                <span className="text-[#B8C2CC]/85">
                  Privacy Policy (Demo Placeholder)
                </span>
                <span className="text-[#343E48]" aria-hidden="true">
                  |
                </span>
                <span className="text-[#B8C2CC]/85">
                  Terms &amp; Conditions (Demo Placeholder)
                </span>
                <span className="text-[#343E48]" aria-hidden="true">
                  |
                </span>
                <span className="text-[#E9B949]">
                  Frontend Demonstration Only
                </span>
              </div>
            </div>

            <p className="text-[12px] leading-[1.6] text-[#B8C2CC]/80 max-w-5xl">
              {BRAND_CONFIG.businessName} is a fictional demonstration website.
              Machinery models, technical specifications, manufacturing
              infrastructure, business statistics, engineering projects, team
              profiles and testimonials are illustrative.
            </p>
          </div>

          {/* Mandatory Legendary One Developer Attribution at absolute bottom */}
          <DeveloperCredit />
        </div>
      </div>
    </footer>
  );
}
