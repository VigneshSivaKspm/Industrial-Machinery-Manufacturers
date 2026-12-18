import React, { useEffect, useRef } from 'react';
import { X, ArrowUpRight, Phone, Mail, MapPin, Clock } from 'lucide-react';
import { BRAND_CONFIG } from '../config/brand';
import BrandLogo from './BrandLogo';

export default function MobileNavigation({
  isOpen,
  onClose,
  activeSection,
  returnFocusRef,
}) {
  const closeButtonRef = useRef(null);

  useEffect(() => {
    if (!isOpen) return;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const focusTimer = setTimeout(() => {
      closeButtonRef.current?.focus();
    }, 50);

    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      clearTimeout(focusTimer);
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleKeyDown);
      returnFocusRef?.current?.focus();
    };
  }, [isOpen, onClose, returnFocusRef]);

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 lg:hidden"
      role="dialog"
      aria-modal="true"
      aria-label="Mobile navigation menu"
    >
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-[#090D11]/80 backdrop-blur-xs"
        onClick={onClose}
        aria-hidden="true"
      />

      {/* Dark Industrial Drawer */}
      <nav
        className="fixed top-0 right-0 bottom-0 w-full max-w-[380px] bg-[#101418] text-[#F5F7F9] border-l border-[#343E48] flex flex-col justify-between overflow-y-auto shadow-2xl"
        aria-label="Primary mobile navigation"
      >
        <div>
          {/* Top Bar */}
          <div className="flex items-center justify-between px-5 py-4 border-b border-[#343E48]">
            <a
              href="#home"
              onClick={onClose}
              aria-label={`${BRAND_CONFIG.businessName} home`}
            >
              <BrandLogo surface="dark" compact showDescriptor />
            </a>

            <button
              ref={closeButtonRef}
              type="button"
              onClick={onClose}
              className="min-w-[44px] min-h-[44px] inline-flex items-center justify-center rounded-[5px] border border-[#343E48] bg-[#1C232B] text-[#FFFFFF] hover:border-[#FF6B24] transition-colors cursor-pointer"
              aria-label="Close navigation menu"
            >
              <X className="w-5 h-5" strokeWidth={1.75} aria-hidden="true" />
            </button>
          </div>

          {/* Navigation Links */}
          <div className="px-5 py-6">
            <p className="font-mono-spec text-[11px] uppercase tracking-[0.16em] text-[#B8C2CC] mb-4">
              Navigation
            </p>
            <ul className="space-y-1.5">
              {BRAND_CONFIG.navigationLinks.map((item, idx) => {
                const isActive = activeSection === item.id;
                return (
                  <li key={item.id}>
                    <a
                      href={item.href}
                      onClick={onClose}
                      className={`flex items-center justify-between min-h-[48px] px-4 py-3 rounded-[5px] font-display text-[17px] font-semibold transition-colors ${
                        isActive
                          ? 'bg-[#1C232B] text-[#FF6B24] border-l-2 border-[#FF6B24]'
                          : 'text-[#F5F7F9] hover:bg-[#1C232B] hover:text-[#FFFFFF]'
                      }`}
                    >
                      <span>{item.label}</span>
                      <span className="font-mono-spec text-[11px] text-[#B8C2CC]">
                        0{idx + 1}
                      </span>
                    </a>
                  </li>
                );
              })}
            </ul>

            <div className="mt-6">
              <a
                href="#contact"
                onClick={onClose}
                className="w-full min-h-[48px] inline-flex items-center justify-center gap-2 px-5 py-3 rounded-[5px] bg-[#FF6B24] text-[#101418] font-display font-bold text-[15px] hover:bg-[#e85d19] transition-colors"
              >
                <span>Discuss Your Project</span>
                <ArrowUpRight className="w-4 h-4" strokeWidth={2} aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>

        {/* Demonstration Contact Information */}
        <div className="px-5 py-6 bg-[#090D11] border-t border-[#343E48] space-y-3 text-[13px] text-[#B8C2CC]">
          <p className="font-mono-spec text-[11px] uppercase tracking-[0.14em] text-[#E9B949]">
            Demonstration Contact Placeholders
          </p>
          <div className="flex items-start gap-2.5">
            <MapPin className="w-4 h-4 text-[#FF6B24] shrink-0 mt-0.5" strokeWidth={1.75} aria-hidden="true" />
            <span>{BRAND_CONFIG.contact.address}</span>
          </div>
          <div className="flex items-center gap-2.5 font-mono-spec">
            <Phone className="w-4 h-4 text-[#FF6B24] shrink-0" strokeWidth={1.75} aria-hidden="true" />
            <span>{BRAND_CONFIG.contact.phone}</span>
          </div>
          <div className="flex items-center gap-2.5 font-mono-spec">
            <Mail className="w-4 h-4 text-[#FF6B24] shrink-0" strokeWidth={1.75} aria-hidden="true" />
            <span>{BRAND_CONFIG.contact.email}</span>
          </div>
          <div className="flex items-center gap-2.5 font-mono-spec text-[12px]">
            <Clock className="w-4 h-4 text-[#FF6B24] shrink-0" strokeWidth={1.75} aria-hidden="true" />
            <span>{BRAND_CONFIG.contact.hours}</span>
          </div>
        </div>
      </nav>
    </div>
  );
}
