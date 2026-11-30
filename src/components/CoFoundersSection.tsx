import React, { useEffect, useRef } from 'react';
import { CheckCircle2, ExternalLink, Linkedin, MapPin } from 'lucide-react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { CO_FOUNDERS_DATA } from '../data/content';

gsap.registerPlugin(ScrollTrigger);

export const CoFoundersSection: React.FC = () => {
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.cofounder-card',
        { opacity: 0, y: 28 },
        {
          opacity: 1,
          y: 0,
          duration: 0.85,
          stagger: 0.16,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: '.cofounders-grid',
            start: 'top 85%',
          },
        }
      );
    }, sectionRef);
    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="co-founders"
      className="section-padding bg-brand-bgAlt scroll-mt-20"
    >
      <div className="section-container">
        {/* Header */}
        <div className="max-w-2xl mx-auto text-center mb-10 sm:mb-14 space-y-3">
          <span className="section-label">Co-Founding Leadership</span>
          <h2 className="section-heading">Meet Our Co-Founders</h2>
          <p className="text-sm sm:text-base text-brand-muted leading-relaxed">
            Driving online knowledge building and corporate law compliance with deep domain expertise.
          </p>
        </div>

        {/* Co-Founders Grid */}
        <div className="cofounders-grid max-w-5xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-6 sm:gap-8">
          {CO_FOUNDERS_DATA.map((person) => (
              <article
                key={person.id}
                className="cofounder-card card-base card-hover flex flex-col justify-between overflow-hidden"
              >
                {/* Top Navy Header Strip */}
                <div className="bg-brand-navy px-6 py-6 sm:px-7 sm:py-7 text-white relative overflow-hidden">
                  <div className="absolute top-0 right-0 w-32 h-32 bg-brand-gold/10 rounded-full -translate-y-1/2 translate-x-1/3 pointer-events-none" />
                  <div className="flex items-start gap-4 relative">
                    {person.image ? (
                      <img
                        src={person.image}
                        alt={person.name}
                        className="w-16 h-16 sm:w-20 sm:h-20 rounded-2xl object-cover object-top flex-shrink-0 shadow-btn ring-2 ring-brand-gold/60 bg-white"
                      />
                    ) : (
                      <div className="w-14 h-14 sm:w-16 sm:h-16 rounded-2xl bg-brand-gold text-white font-bold text-lg sm:text-xl flex items-center justify-center flex-shrink-0 shadow-btn ring-2 ring-white/20">
                        {person.initials}
                      </div>
                    )}
                    <div className="min-w-0 flex-1">
                      <div className="inline-flex items-center px-2.5 py-0.5 rounded-full bg-brand-gold/20 text-brand-gold text-[11px] font-semibold uppercase tracking-wider mb-1.5">
                        {person.role}
                      </div>
                      <h3 className="text-xl sm:text-2xl font-bold text-white leading-snug">
                        {person.name}
                      </h3>
                      <p className="text-xs sm:text-sm text-white/80 font-medium mt-1">
                        {person.focusArea}
                      </p>
                    </div>
                  </div>

                  {/* Badges */}
                  <div className="flex flex-wrap gap-2 mt-4">
                    {person.badges.map((badge) => (
                      <span
                        key={badge}
                        className="bg-white/10 text-white/90 text-[11px] font-medium px-2.5 py-1 rounded-full backdrop-blur-sm border border-white/10"
                      >
                        {badge}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Body */}
                <div className="p-6 sm:p-7 flex-1 flex flex-col justify-between space-y-5">
                  <div className="space-y-4">
                    <p className="text-xs sm:text-sm text-brand-text leading-relaxed">
                      {person.summary}
                    </p>

                    <div className="accent-line" />

                    <div className="space-y-2.5">
                      <div className="text-xs font-semibold uppercase tracking-[0.12em] text-brand-muted">
                        Profile & Expertise
                      </div>
                      {person.highlights.map((item, idx) => (
                        <div
                          key={idx}
                          className="flex items-start space-x-2.5 text-xs sm:text-sm text-brand-muted"
                        >
                          <CheckCircle2 className="w-4 h-4 text-brand-gold flex-shrink-0 mt-0.5" />
                          <span>{item}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Footer Location & LinkedIn */}
                  <div className="pt-4 border-t border-brand-border flex flex-wrap items-center justify-between gap-3">
                    <div className="flex flex-wrap items-center gap-x-4 gap-y-1.5 text-xs text-brand-muted">
                      <span className="inline-flex items-center space-x-1">
                        <MapPin className="w-3.5 h-3.5 text-brand-gold" />
                        <span>{person.location}</span>
                      </span>
                    </div>

                    <a
                      href={person.linkedinUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center space-x-1.5 px-3.5 py-2 rounded-lg bg-brand-navy text-white text-xs font-semibold hover:bg-brand-gold transition-colors"
                    >
                      <Linkedin className="w-3.5 h-3.5" />
                      <span>LinkedIn</span>
                      <ExternalLink className="w-3 h-3 opacity-80" />
                    </a>
                  </div>
                </div>
              </article>
          ))}
        </div>
      </div>
    </section>
  );
};
