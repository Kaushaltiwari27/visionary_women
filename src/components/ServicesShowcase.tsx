import React, { useState, useRef, useEffect } from 'react';
import {
  Calculator,
  Building2,
  Scale,
  Briefcase,
  Gavel,
  Megaphone,
  ArrowRight,
  CheckCircle,
  Plus,
  Minus
} from 'lucide-react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { SERVICES_DATA } from '../data/content';

gsap.registerPlugin(ScrollTrigger);

interface ServicesShowcaseProps {
  onOpenContact: (mode?: string, serviceTitle?: string) => void;
}

const getServiceIcon = (name: string, className: string = 'w-5 h-5') => {
  switch (name) {
    case 'Calculator': return <Calculator className={className} />;
    case 'Building2': return <Building2 className={className} />;
    case 'Scale': return <Scale className={className} />;
    case 'Briefcase': return <Briefcase className={className} />;
    case 'Gavel': return <Gavel className={className} />;
    case 'Megaphone': return <Megaphone className={className} />;
    default: return <Briefcase className={className} />;
  }
};

export const ServicesShowcase: React.FC<ServicesShowcaseProps> = ({ onOpenContact }) => {
  const [expandedId, setExpandedId] = useState<string | null>(null);
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.service-row',
        { y: 20, opacity: 0 },
        {
          y: 0, opacity: 1, stagger: 0.07, duration: 0.7, ease: 'power3.out', immediateRender: false,
          scrollTrigger: { trigger: '.services-list', start: 'top 84%' }
        }
      );
    }, sectionRef);
    return () => ctx.revert();
  }, []);

  const toggleService = (id: string) => {
    setExpandedId((prev) => (prev === id ? null : id));
  };

  return (
    <section
      ref={sectionRef}
      id="services"
      className="section-padding bg-brand-bgAlt scroll-mt-20 border-t border-brand-border"
    >
      <div className="section-container">

        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-8 sm:mb-10 gap-6">
          <div className="max-w-xl space-y-3">
            <span className="section-label">What We Do</span>
            <h2 className="section-heading">
              Our Services
            </h2>
            <p className="text-brand-muted leading-relaxed text-sm sm:text-base">
              We help businesses manage their accounting, taxation, compliance, and advisory needs
              through experienced professionals.
            </p>
          </div>
          <button
            onClick={() => onOpenContact('business')}
            className="btn-gold flex items-center space-x-2 flex-shrink-0 self-start md:self-auto"
          >
            <span>Discuss Your Requirements</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>

        {/* Services Accordion List */}
        <div className="services-list space-y-3">
          {SERVICES_DATA.map((service) => {
            const isOpen = expandedId === service.id;
            return (
              <div
                key={service.id}
                className={`service-row rounded-xl border bg-white transition-all duration-300 ${
                  isOpen
                    ? 'border-brand-gold/60 shadow-card-hover'
                    : 'border-brand-border hover:border-brand-navy/30 shadow-sm'
                }`}
              >
                {/* Row Header: Small Logo + Service Name + Plus/Minus */}
                <button
                  type="button"
                  onClick={() => toggleService(service.id)}
                  aria-expanded={isOpen}
                  className="group w-full px-4 sm:px-6 py-4 sm:py-5 flex items-center justify-between gap-4 text-left cursor-pointer rounded-xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-gold focus-visible:ring-inset"
                >
                  <div className="flex items-center gap-3.5 sm:gap-4 min-w-0">
                    <div
                      className={`w-9 h-9 sm:w-10 sm:h-10 rounded-lg flex items-center justify-center flex-shrink-0 transition-colors duration-300 ${
                        isOpen
                          ? 'bg-brand-navy text-white'
                          : 'bg-brand-navy/8 border border-brand-navy/12 text-brand-navy'
                      }`}
                    >
                      {getServiceIcon(service.iconName, 'w-4 h-4 sm:w-5 sm:h-5')}
                    </div>
                    <h3
                      className={`text-sm sm:text-base font-semibold leading-snug transition-colors duration-200 ${
                        isOpen ? 'text-brand-goldText' : 'text-brand-navy group-hover:text-brand-goldText'
                      }`}
                    >
                      {service.title}
                    </h3>
                  </div>

                  <span
                    className={`w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 transition-all duration-200 ${
                      isOpen
                        ? 'bg-brand-gold text-brand-navy'
                        : 'bg-brand-bgAlt text-brand-navy group-hover:bg-brand-navy group-hover:text-white'
                    }`}
                  >
                    {isOpen ? (
                      <Minus className="w-4 h-4" />
                    ) : (
                      <Plus className="w-4 h-4" />
                    )}
                  </span>
                </button>

                {/* Inline Expanded Details (Smooth CSS Height Transition) */}
                <div
                  aria-hidden={!isOpen}
                  className={`grid transition-[grid-template-rows,opacity] duration-300 ease-out ${
                    isOpen ? 'grid-rows-[1fr] opacity-100 visible' : 'grid-rows-[0fr] opacity-0 invisible'
                  }`}
                >
                  <div className="overflow-hidden">
                    <div className="border-t border-brand-border px-4 sm:px-6 py-5 sm:py-6 space-y-5">
                      <p className="text-sm text-brand-muted leading-relaxed">
                        {service.shortDesc}
                      </p>

                      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                        {/* Scope of Services */}
                        <div className="space-y-2.5">
                          <h4 className="text-xs font-bold uppercase tracking-[0.12em] text-brand-text">
                            Scope of Services
                          </h4>
                          <div className="space-y-2">
                            {service.features.map((item, idx) => (
                              <div
                                key={idx}
                                className="flex items-start space-x-2.5 p-2.5 bg-brand-bgAlt rounded-lg text-xs sm:text-sm text-brand-muted"
                              >
                                <CheckCircle className="w-4 h-4 text-brand-gold flex-shrink-0 mt-0.5" />
                                <span>{item}</span>
                              </div>
                            ))}
                          </div>
                        </div>

                        {/* Deliverables */}
                        <div className="space-y-2.5">
                          <h4 className="text-xs font-bold uppercase tracking-[0.12em] text-brand-text">
                            What We Deliver
                          </h4>
                          <div className="space-y-2">
                            {service.deliverables.map((item, idx) => (
                              <div
                                key={idx}
                                className="flex items-start space-x-2.5 p-2.5 bg-brand-bgAlt rounded-lg text-xs sm:text-sm text-brand-muted"
                              >
                                <span className="w-1.5 h-1.5 rounded-full bg-brand-navy flex-shrink-0 mt-2" />
                                <span>{item}</span>
                              </div>
                            ))}
                          </div>
                        </div>
                      </div>

                      {/* Inline CTA */}
                      <div className="pt-3 border-t border-brand-border flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                        <span className="text-xs text-brand-muted">
                          Need help with {service.title}?
                        </span>
                        <button
                          type="button"
                          onClick={() => onOpenContact('business', service.title)}
                          className="btn-gold inline-flex items-center justify-center space-x-2 text-xs sm:text-sm py-2.5 px-5 w-full sm:w-auto"
                        >
                          <span>Enquire About This Service</span>
                          <ArrowRight className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
};
