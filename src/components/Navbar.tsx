import React, { useState, useEffect } from 'react';
import { Menu, X, ArrowRight, Phone, Briefcase, GraduationCap, Send } from 'lucide-react';
import { BRAND_INFO } from '../data/content';

interface NavbarProps {
  onOpenContact: (mode?: string) => void;
}

export const Navbar: React.FC<NavbarProps> = ({ onOpenContact }) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState<string>('');

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Track active section for desktop nav highlight
  useEffect(() => {
    const sectionIds = ['about', 'services', 'courses', 'empowerment', 'team', 'reviews'];
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        });
      },
      { rootMargin: '-35% 0px -55% 0px' }
    );

    sectionIds.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  // Lock body scroll & handle Escape when mobile menu is open
  useEffect(() => {
    document.body.style.overflow = mobileMenuOpen ? 'hidden' : '';
    if (!mobileMenuOpen) return () => { document.body.style.overflow = ''; };

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileMenuOpen(false);
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [mobileMenuOpen]);

  const scrollToSection = (e: React.MouseEvent<HTMLAnchorElement | HTMLButtonElement>, targetId: string) => {
    e.preventDefault();
    setMobileMenuOpen(false);
    const targetEl = document.getElementById(targetId);
    if (targetEl) {
      const offset = targetEl.getBoundingClientRect().top + window.pageYOffset - 72;
      window.scrollTo({ top: offset, behavior: 'smooth' });
    }
  };

  const navLinks = [
    { name: 'About', id: 'about' },
    { name: 'Services', id: 'services' },
    { name: 'Courses', id: 'courses' },
    { name: 'For Women', id: 'empowerment' },
    { name: 'Our Team', id: 'team' },
    { name: 'Reviews', id: 'reviews' },
  ];

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 border-t-[3px] border-t-brand-gold ${
          isScrolled
            ? 'bg-white shadow-[0_1px_12px_rgba(23,32,51,0.08)] border-b border-brand-border'
            : 'bg-white/95 backdrop-blur-sm border-b border-transparent'
        }`}
      >
        <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16 lg:h-20">

            {/* Logo */}
            <a
              href="/"
              onClick={(e) => { e.preventDefault(); window.scrollTo({ top: 0, behavior: 'smooth' }); setMobileMenuOpen(false); }}
              className="flex items-center space-x-2.5 group flex-shrink-0 min-w-0 min-h-[48px]"
            >
              <img
                src="/assets/vw-logo-tm.webp"
                alt="Visionary Women™ — Women-Led CA, Tax and Advisory Firm Logo"
                width={48}
                height={48}
                fetchPriority="high"
                decoding="async"
                className="w-11 h-11 sm:w-12 sm:h-12 min-w-[44px] object-contain flex-shrink-0"
              />
              <div className="flex flex-col leading-none min-w-0">
                <span className="font-bold text-brand-navy text-xs sm:text-sm tracking-wide truncate flex items-start">
                  VISIONARY WOMEN<sup className="text-[9px] sm:text-[10px] font-bold text-brand-gold ml-0.5 leading-none">™</sup>
                </span>
                <span className="text-[9px] sm:text-[10px] text-brand-muted tracking-wider font-medium hidden sm:block mt-0.5">
                  Professional Services
                </span>
              </div>
            </a>

            {/* Desktop Nav Links */}
            <div className="hidden lg:flex items-center space-x-0.5 xl:space-x-1">
              {navLinks.map((link) => {
                const isActive = activeSection === link.id;
                return (
                  <a
                    key={link.name}
                    href={link.id ? `#${link.id}` : '/'}
                    onClick={(e) => link.id
                      ? scrollToSection(e, link.id)
                      : (e.preventDefault(), window.scrollTo({ top: 0, behavior: 'smooth' }))
                    }
                    className={`px-2.5 xl:px-3.5 py-2 text-[13px] xl:text-sm font-medium transition-colors rounded-lg whitespace-nowrap ${
                      isActive
                        ? 'text-brand-navy bg-brand-bgAlt font-semibold'
                        : 'text-brand-muted hover:text-brand-navy hover:bg-brand-bgAlt'
                    }`}
                  >
                    {link.name}
                  </a>
                );
              })}
            </div>

            {/* Desktop CTA */}
            <div className="hidden lg:flex items-center space-x-3 flex-shrink-0">
              <a
                href={`tel:${BRAND_INFO.phone}`}
                className="text-sm text-brand-muted hover:text-brand-navy transition-colors flex items-center space-x-1.5 font-medium"
              >
                <Phone className="w-3.5 h-3.5 flex-shrink-0" />
                <span className="hidden xl:inline">{BRAND_INFO.phone}</span>
              </a>
              <button
                onClick={() => onOpenContact('business')}
                className="btn-gold flex items-center space-x-2 whitespace-nowrap"
              >
                <span>Contact Us</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>

            {/* Mobile: Phone + Menu toggle (48x48px touch targets) */}
            <div className="lg:hidden flex items-center gap-2">
              <a
                href={`tel:${BRAND_INFO.phone}`}
                className="min-w-[48px] min-h-[48px] flex items-center justify-center rounded-xl text-brand-muted hover:text-brand-navy hover:bg-brand-bgAlt transition-colors"
                aria-label="Call us"
              >
                <Phone className="w-5 h-5" />
              </a>
              <button
                type="button"
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                className="min-w-[48px] min-h-[48px] flex items-center justify-center rounded-xl text-brand-text hover:bg-brand-bgAlt transition-colors"
                aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
                aria-expanded={mobileMenuOpen}
                aria-controls="mobile-menu"
              >
                {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
              </button>
            </div>
          </div>
        </nav>
      </header>

      {/* Mobile Menu — full overlay */}
      {mobileMenuOpen && (
        <div
          id="mobile-menu"
          role="dialog"
          aria-modal="true"
          aria-label="Mobile navigation"
          className="lg:hidden fixed inset-0 z-40 bg-white flex flex-col animate-fadeIn pt-16 pb-6"
        >
          <div className="flex-1 overflow-y-auto px-4 py-6 space-y-2">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.id ? `#${link.id}` : '/'}
                onClick={(e) => link.id
                  ? scrollToSection(e, link.id)
                  : (e.preventDefault(), window.scrollTo({ top: 0, behavior: 'smooth' }), setMobileMenuOpen(false))
                }
                className={`flex items-center min-h-[48px] px-4 py-3 text-base font-medium rounded-xl transition-colors border-b border-brand-border/50 last:border-0 ${
                  activeSection === link.id
                    ? 'bg-brand-bgAlt text-brand-navy font-semibold'
                    : 'text-brand-text hover:bg-brand-bgAlt'
                }`}
              >
                {link.name}
              </a>
            ))}
          </div>

          {/* Mobile CTA section */}
          <div className="px-4 pb-[calc(1rem+env(safe-area-inset-bottom))] pt-4 border-t border-brand-border space-y-3">
            <button
              type="button"
              onClick={() => { setMobileMenuOpen(false); onOpenContact('business'); }}
              className="w-full btn-gold text-center justify-center py-3.5 text-base"
            >
              For Businesses | Contact Us
            </button>
            <button
              type="button"
              onClick={() => { setMobileMenuOpen(false); onOpenContact('professional'); }}
              className="w-full btn-navy-ghost text-center justify-center py-3.5 text-base"
            >
              Join Our Network
            </button>
            <a
              href={`tel:${BRAND_INFO.phone}`}
              className="flex items-center justify-center space-x-2 min-h-[48px] text-base text-brand-muted py-2"
            >
              <Phone className="w-4 h-4" />
              <span>{BRAND_INFO.phone}</span>
            </a>
          </div>
        </div>
      )}

      {/* Mobile Thumb-Zone Bottom Navigation Bar with iOS Safe-Area Padding */}
      <nav
        aria-label="Mobile quick navigation"
        className="lg:hidden fixed bottom-0 left-0 right-0 z-40 bg-white/95 backdrop-blur-md border-t border-brand-border shadow-[0_-4px_20px_rgba(23,32,51,0.08)] pb-[env(safe-area-inset-bottom)]"
      >
        <div className="grid grid-cols-4 items-center px-2 py-1.5 gap-1">
          <button
            type="button"
            onClick={(e) => scrollToSection(e, 'services')}
            className={`min-h-[48px] flex flex-col items-center justify-center gap-0.5 rounded-xl text-[11px] font-medium transition-colors ${
              activeSection === 'services'
                ? 'text-brand-navy bg-brand-bgAlt font-semibold'
                : 'text-brand-muted hover:text-brand-navy'
            }`}
          >
            <Briefcase className="w-4 h-4" />
            <span>Services</span>
          </button>

          <button
            type="button"
            onClick={(e) => scrollToSection(e, 'courses')}
            className={`min-h-[48px] flex flex-col items-center justify-center gap-0.5 rounded-xl text-[11px] font-medium transition-colors ${
              activeSection === 'courses'
                ? 'text-brand-navy bg-brand-bgAlt font-semibold'
                : 'text-brand-muted hover:text-brand-navy'
            }`}
          >
            <GraduationCap className="w-4 h-4" />
            <span>Courses</span>
          </button>

          <button
            type="button"
            onClick={() => { setMobileMenuOpen(false); onOpenContact('business'); }}
            className="min-h-[48px] flex flex-col items-center justify-center gap-0.5 rounded-xl bg-brand-gold text-brand-navy text-[11px] font-bold shadow-sm active:scale-[0.98] transition-transform"
          >
            <Send className="w-4 h-4" />
            <span>Enquire</span>
          </button>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-expanded={mobileMenuOpen}
            aria-controls="mobile-menu"
            className={`min-h-[48px] flex flex-col items-center justify-center gap-0.5 rounded-xl text-[11px] font-medium transition-colors ${
              mobileMenuOpen
                ? 'text-brand-navy bg-brand-bgAlt font-semibold'
                : 'text-brand-muted hover:text-brand-navy'
            }`}
          >
            {mobileMenuOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
            <span>{mobileMenuOpen ? 'Close' : 'Menu'}</span>
          </button>
        </div>
      </nav>
    </>
  );
};
