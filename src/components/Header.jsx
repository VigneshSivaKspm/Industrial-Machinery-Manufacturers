import React, { useEffect, useRef, useState } from 'react';
import { Menu, ArrowUpRight } from 'lucide-react';
import { BRAND_CONFIG } from '../config/brand';
import UtilityBar from './UtilityBar';
import BrandLogo from './BrandLogo';
import MobileNavigation from './MobileNavigation';

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('home');
  const menuButtonRef = useRef(null);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 12);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const sectionIds = BRAND_CONFIG.navigationLinks.map((link) => link.id);
    const elements = sectionIds
      .map((id) => document.getElementById(id))
      .filter(Boolean);

    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        });
      },
      {
        rootMargin: '-30% 0px -55% 0px',
        threshold: 0.05,
      }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return (
    <header className="sticky top-0 z-40 w-full">
      <a href="#main-content" className="skip-to-content">
        Skip to main content
      </a>

      <UtilityBar />

      <div
        className={`bg-[#F5F7F9]/95 backdrop-blur-md border-b border-[#DCE2E8] transition-shadow duration-200 ${
          scrolled ? 'shadow-[0_6px_24px_rgba(16,20,24,0.08)]' : ''
        }`}
      >
        <div className="max-w-[1536px] mx-auto px-4 sm:px-6 lg:px-12 xl:px-20 h-[72px] lg:h-[80px] flex items-center justify-between gap-4">
          {/* Left: Official LEO Logo + Brand Lockup */}
          <a
            href="#home"
            className="shrink-0 rounded-[5px] focus-visible:outline-2 focus-visible:outline-[#FF6B24]"
            aria-label={`${BRAND_CONFIG.businessName} — Home`}
          >
            <BrandLogo surface="light" showDescriptor />
          </a>

          {/* Centre: Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-7 xl:gap-9" aria-label="Primary navigation">
            {BRAND_CONFIG.navigationLinks.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <a
                  key={item.id}
                  href={item.href}
                  className={`relative py-2 font-display text-[14px] xl:text-[15px] font-semibold tracking-[-0.01em] transition-colors ${
                    isActive
                      ? 'text-[#C74712]'
                      : 'text-[#18212A] hover:text-[#C74712]'
                  }`}
                >
                  <span>{item.label}</span>
                  <span
                    className={`absolute left-0 right-0 bottom-0 h-[2px] bg-[#FF6B24] transition-transform duration-200 origin-left ${
                      isActive ? 'scale-x-100' : 'scale-x-0'
                    }`}
                    aria-hidden="true"
                  />
                </a>
              );
            })}
          </nav>

          {/* Right: Primary CTA + Mobile Hamburger */}
          <div className="flex items-center gap-3">
            <a
              href="#contact"
              className="group hidden sm:inline-flex items-center gap-2 min-h-[44px] lg:min-h-[48px] px-4 lg:px-5 py-2.5 rounded-[5px] bg-[#FF6B24] text-[#101418] font-display font-bold text-[13px] lg:text-[14px] hover:bg-[#e85d19] transition-colors"
            >
              <span>Discuss Your Project</span>
              <ArrowUpRight className="w-4 h-4 arrow-nudge" strokeWidth={2} aria-hidden="true" />
            </a>

            <button
              ref={menuButtonRef}
              type="button"
              onClick={() => setMobileOpen(true)}
              className="lg:hidden min-w-[44px] min-h-[44px] inline-flex items-center justify-center rounded-[5px] border border-[#DCE2E8] bg-[#FFFFFF] text-[#18212A] hover:border-[#101418] transition-colors cursor-pointer"
              aria-label="Open navigation menu"
              aria-expanded={mobileOpen}
            >
              <Menu className="w-5 h-5" strokeWidth={1.75} aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>

      <MobileNavigation
        isOpen={mobileOpen}
        onClose={() => setMobileOpen(false)}
        activeSection={activeSection}
        returnFocusRef={menuButtonRef}
      />
    </header>
  );
}
