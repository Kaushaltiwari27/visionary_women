import React from 'react';
import { Phone, Mail, MapPin, ArrowUp, ExternalLink, Linkedin, Youtube, MessageCircle, Star, Globe } from 'lucide-react';
import { BRAND_INFO, SERVICES_DATA, SOCIAL_LINKS, USEFUL_LINKS } from '../data/content';

interface FooterProps {
  onOpenContact?: (mode?: string) => void;
}

export const Footer: React.FC<FooterProps> = ({ onOpenContact }) => {
  const scrollToTop = () => window.scrollTo({ top: 0, behavior: 'smooth' });

  const scrollTo = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      const offset = el.getBoundingClientRect().top + window.pageYOffset - 80;
      window.scrollTo({ top: offset, behavior: 'smooth' });
    }
  };

  return (
    <footer className="bg-brand-navy text-white">

      {/* Main Footer */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-12 sm:pt-14 pb-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-8 lg:gap-10 pb-10 border-b border-white/10">

          {/* Brand Column */}
          <div className="lg:col-span-4 space-y-5">
            <div className="flex items-center space-x-3">
              <div className="w-11 h-11 rounded-xl bg-white p-1 flex-shrink-0 shadow-sm">
                <img
                  src="/assets/vw-logo-tm.webp"
                  alt="Visionary Women™ — Women-Led CA, Tax and Advisory Firm Logo"
                  width={44}
                  height={44}
                  loading="lazy"
                  decoding="async"
                  className="w-full h-full object-contain"
                />
              </div>
              <div>
                <div className="font-bold text-white tracking-wide text-sm flex items-start">
                  VISIONARY WOMEN<sup className="text-[9px] font-bold text-brand-gold ml-0.5 leading-none">™</sup>
                </div>
                <div className="text-xs text-brand-gold/90 mt-0.5 font-medium italic">
                  &ldquo;{BRAND_INFO.tagline}&rdquo;
                </div>
              </div>
            </div>

            <p className="text-sm text-white/80 leading-relaxed">
              A women-led professional services firm providing accounting, taxation, compliance,
              and financial advisory services to businesses, while creating flexible opportunities
              for qualified women professionals.
            </p>

            {/* Social Links */}
            <div className="flex flex-wrap items-center gap-2 pt-1">
              {SOCIAL_LINKS.map((item) => {
                const Icon =
                  item.platform === 'linkedin'
                    ? Linkedin
                    : item.platform === 'youtube'
                    ? Youtube
                    : item.platform === 'whatsapp'
                    ? MessageCircle
                    : item.platform === 'google'
                    ? Star
                    : Globe;
                return (
                  <a
                    key={item.id}
                    href={item.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    title={`${item.label}: ${item.description}`}
                    aria-label={item.label}
                    className="inline-flex items-center space-x-1.5 px-2.5 py-1.5 rounded-lg bg-white/10 hover:bg-brand-gold text-white/90 hover:text-brand-navy text-xs font-medium transition-all"
                  >
                    <Icon className="w-3.5 h-3.5 flex-shrink-0" />
                    <span>{item.label}</span>
                  </a>
                );
              })}
            </div>

            {/* Contact quick links */}
            <div className="space-y-2 pt-1">
              <a
                href={`tel:${BRAND_INFO.phone}`}
                className="flex items-center space-x-2 text-xs text-white/80 hover:text-brand-gold transition-colors"
              >
                <Phone className="w-3.5 h-3.5" />
                <span>{BRAND_INFO.phone}</span>
              </a>
              <a
                href={`mailto:${BRAND_INFO.email}`}
                className="flex items-center space-x-2 text-xs text-white/80 hover:text-brand-gold transition-colors"
              >
                <Mail className="w-3.5 h-3.5" />
                <span>{BRAND_INFO.email}</span>
              </a>
              <a
                href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(BRAND_INFO.address)}`}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-start space-x-2 text-xs text-white/75 hover:text-brand-gold transition-colors"
              >
                <MapPin className="w-3.5 h-3.5 mt-0.5 flex-shrink-0" />
                <span>Surat Office · {BRAND_INFO.address}</span>
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div className="lg:col-span-2 space-y-4">
            <h2 className="text-xs font-bold uppercase tracking-[0.15em] text-white/70">
              Quick Links
            </h2>
            <ul className="space-y-1 text-sm">
              {[
                { label: 'Home', id: '' },
                { label: 'About', id: 'about' },
                { label: 'Services', id: 'services' },
                { label: 'Courses', id: 'courses' },
                { label: 'For Women', id: 'empowerment' },
                { label: 'Our Team', id: 'team' },
                { label: 'Reviews', id: 'reviews' },
                { label: 'FAQ', id: 'faq' },
                { label: 'Contact', id: 'contact' },
              ].map((link) => (
                <li key={link.label}>
                  <button
                    onClick={() => link.id ? scrollTo(link.id) : scrollToTop()}
                    className="min-h-[48px] flex items-center text-white/80 hover:text-white transition-colors text-left text-sm"
                  >
                    {link.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div className="lg:col-span-3 space-y-4">
            <h2 className="text-xs font-bold uppercase tracking-[0.15em] text-white/70">
              Services
            </h2>
            <ul className="space-y-1 text-sm">
              {SERVICES_DATA.map((s) => (
                <li key={s.id}>
                  <button
                    onClick={() => scrollTo('services')}
                    className="min-h-[48px] flex items-center text-white/80 hover:text-white transition-colors text-left"
                  >
                    {s.category}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Community & Programs */}
          <div className="lg:col-span-3 space-y-4">
            <h2 className="text-xs font-bold uppercase tracking-[0.15em] text-white/70">
              Programs & Community
            </h2>
            <ul className="space-y-2.5 text-xs">
              {USEFUL_LINKS.map((link) => (
                <li key={link.id}>
                  <a
                    href={link.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center space-x-1.5 text-white/80 hover:text-brand-gold transition-colors"
                  >
                    <ExternalLink className="w-3 h-3 flex-shrink-0" />
                    <span>{link.label}</span>
                  </a>
                </li>
              ))}
            </ul>
            <div className="pt-2 space-y-2.5">
              <button
                type="button"
                onClick={() => onOpenContact?.('business')}
                className="w-full min-h-[48px] py-2.5 px-4 rounded-lg bg-brand-gold hover:bg-vwGold-light text-brand-navy text-xs font-bold transition-colors text-center"
              >
                Business Enquiry
              </button>
              <button
                type="button"
                onClick={() => onOpenContact?.('professional')}
                className="w-full min-h-[48px] py-2.5 px-4 rounded-lg border border-white/30 hover:border-white/60 text-white/85 hover:text-white text-xs font-semibold transition-all text-center"
              >
                Join Our Network
              </button>
            </div>
          </div>

        </div>

        {/* Bottom Bar */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-white/70">
          <div className="flex flex-wrap items-center justify-center sm:justify-start gap-x-3 gap-y-1">
            <span>© {new Date().getFullYear()} Visionary Women™. All rights reserved.</span>
            <span className="hidden sm:inline">·</span>
            <span>Founder: {BRAND_INFO.founder.name}</span>
          </div>
          <button
            type="button"
            onClick={scrollToTop}
            className="min-h-[48px] px-3.5 py-2 rounded-lg bg-white/10 hover:bg-white/20 text-white/80 hover:text-white transition-all flex items-center space-x-1.5 text-xs"
            title="Back to top"
          >
            <ArrowUp className="w-3.5 h-3.5" />
            <span>Back to top</span>
          </button>
        </div>
      </div>

    </footer>
  );
};
