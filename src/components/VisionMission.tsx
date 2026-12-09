import React, { useEffect, useRef } from 'react';
import { Target, Eye } from 'lucide-react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export const VisionMission: React.FC = () => {
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.vm-card',
        { y: 40, opacity: 0 },
        {
          y: 0, opacity: 1, stagger: 0.2, duration: 0.9, ease: 'power3.out', immediateRender: false,
          scrollTrigger: { trigger: '.vm-grid', start: 'top 82%' }
        }
      );
      gsap.fromTo(
        '.vm-heading',
        { y: 30, opacity: 0 },
        {
          y: 0, opacity: 1, duration: 0.8, ease: 'power3.out', immediateRender: false,
          scrollTrigger: { trigger: '.vm-heading', start: 'top 85%' }
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="vision"
      className="section-padding bg-white scroll-mt-20 border-t border-brand-border"
    >
      <div className="section-container">

        {/* Header */}
        <div className="max-w-2xl mx-auto text-center mb-8 sm:mb-10 space-y-3">
          <span className="section-label">Our Purpose</span>
          <h2 className="vm-heading section-heading">
            Vision &amp; Mission
          </h2>
          <p className="text-sm sm:text-base text-brand-muted leading-relaxed">
            We exist to connect skilled women professionals with meaningful work,
            and to deliver reliable professional services to businesses that need them.
          </p>
        </div>

        {/* Two Cards */}
        <div className="vm-grid grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8 max-w-5xl mx-auto">

          {/* Mission */}
          <div className="vm-card card-base p-6 sm:p-8 flex flex-col space-y-5 hover:shadow-card-hover transition-all duration-300 h-full">
            <div className="w-11 h-11 sm:w-12 sm:h-12 rounded-xl bg-brand-navy text-white flex items-center justify-center flex-shrink-0">
              <Target className="w-5 h-5" />
            </div>
            <div className="space-y-1">
              <span className="text-xs font-semibold uppercase tracking-[0.12em] text-brand-muted">
                Our Mission
              </span>
              <h3 className="text-lg sm:text-xl font-bold text-brand-navy">
                Deliver professional services. Create opportunities.
              </h3>
            </div>
            <div className="accent-line" />
            <blockquote className="text-brand-muted leading-relaxed border-l-2 border-brand-gold pl-4 py-1 text-sm italic mt-auto">
              "To empower women professionals and deliver exceptional outsourced solutions to businesses through flexible, remote work opportunities."
            </blockquote>
          </div>

          {/* Vision */}
          <div className="vm-card card-base p-6 sm:p-8 flex flex-col space-y-5 hover:shadow-card-hover transition-all duration-300 h-full">
            <div className="w-11 h-11 sm:w-12 sm:h-12 rounded-xl bg-brand-gold text-white flex items-center justify-center flex-shrink-0">
              <Eye className="w-5 h-5" />
            </div>
            <div className="space-y-1">
              <span className="text-xs font-semibold uppercase tracking-[0.12em] text-brand-muted">
                Our Vision
              </span>
              <h3 className="text-lg sm:text-xl font-bold text-brand-navy">
                Flexible work. Uncompromising standards. Led by women.
              </h3>
            </div>
            <div className="accent-line" />
            <blockquote className="text-brand-muted leading-relaxed border-l-2 border-brand-navy pl-4 py-1 text-sm italic mt-auto">
              "To build a recognized, women-led platform where qualified professionals can access equal opportunities while balancing personal and professional responsibilities."
            </blockquote>
          </div>

        </div>
      </div>
    </section>
  );
};
