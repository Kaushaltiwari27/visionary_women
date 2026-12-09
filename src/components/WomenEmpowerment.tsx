import React, { useEffect, useRef } from 'react';
import { ArrowRight, Clock, Users, Award, ShieldCheck, ExternalLink, CalendarCheck } from 'lucide-react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { USEFUL_LINKS } from '../data/content';

gsap.registerPlugin(ScrollTrigger);

interface WomenEmpowermentProps {
  onOpenContact: (mode?: string) => void;
}

const PILLARS = [
  { icon: Clock, title: 'Flexible Work Hours', desc: 'Work on your schedule. Manage personal responsibilities without giving up your career.' },
  { icon: Award, title: 'Meaningful Projects', desc: 'Work on real accounting, taxation, and compliance projects for actual businesses.' },
  { icon: Users, title: 'Professional Community', desc: 'Join a network of qualified women professionals across India.' },
  { icon: ShieldCheck, title: 'Mentorship & Growth', desc: 'Guidance from CA Crispee Morakhiya and the team.' },
];

export const WomenEmpowerment: React.FC<WomenEmpowermentProps> = ({ onOpenContact }) => {
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const ctx = gsap.context(() => {
      gsap.fromTo('.emp-heading', { y: 30, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.8, ease: 'power3.out', immediateRender: false, scrollTrigger: { trigger: '.emp-heading', start: 'top 85%' } });
      gsap.fromTo('.emp-pillar', { y: 24, opacity: 0 },
        { y: 0, opacity: 1, stagger: 0.1, duration: 0.7, ease: 'power2.out', immediateRender: false, scrollTrigger: { trigger: '.emp-pillars', start: 'top 82%' } });
      gsap.fromTo('.emp-photo', { opacity: 0, scale: 0.97 },
        { opacity: 1, scale: 1, duration: 1.0, ease: 'power2.out', immediateRender: false, scrollTrigger: { trigger: '.emp-photo', start: 'top 85%' } });
    }, sectionRef);
    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} id="empowerment" className="section-padding bg-brand-bgAlt scroll-mt-20 border-t border-brand-border">
      <div className="section-container">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-12 xl:gap-16 items-center">

          {/* Photos — stack on mobile, left on desktop */}
          <div className="order-2 lg:order-1">
            <div className="emp-photo grid grid-cols-2 gap-2.5 sm:gap-3.5 max-w-md sm:max-w-xl lg:max-w-none mx-auto lg:mx-0">
              {/* Main photo */}
              <div className="col-span-2 h-44 sm:h-56 md:h-64 rounded-2xl overflow-hidden shadow-card">
                <img
                  src="/assets/memories/vw-09.webp"
                  alt="CA Crispee Morakhiya honored on stage at Tally MSME Honours 2025 representing Visionary Women"
                  width={1600}
                  height={1068}
                  loading="lazy"
                  decoding="async"
                  className="w-full h-full object-cover object-[50%_28%] hover:scale-105 transition-transform duration-700"
                  onError={(e) => { (e.target as HTMLImageElement).style.display = 'none'; }}
                />
              </div>
              {/* Secondary photos */}
              <div className="h-28 sm:h-36 md:h-44 rounded-xl overflow-hidden shadow-card">
                <img
                  src="/assets/memories/vw-15.webp"
                  alt="Visionary Women core advisory and leadership team in executive lounge"
                  width={1589}
                  height={1154}
                  loading="lazy"
                  decoding="async"
                  className="w-full h-full object-cover object-[50%_22%] hover:scale-105 transition-transform duration-700"
                  onError={(e) => { (e.target as HTMLImageElement).style.display = 'none'; }}
                />
              </div>
              <div className="h-28 sm:h-36 md:h-44 rounded-xl overflow-hidden shadow-card relative">
                <img
                  src="/assets/memories/vw-04.webp"
                  alt="Visionary Women Chartered Accountants and delegates at ICAI AI Innovation Summit 2025"
                  width={1600}
                  height={1200}
                  loading="lazy"
                  decoding="async"
                  className="w-full h-full object-cover object-[50%_25%] hover:scale-105 transition-transform duration-700"
                  onError={(e) => { (e.target as HTMLImageElement).style.display = 'none'; }}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-brand-navy/90 via-brand-navy/25 to-transparent flex items-end p-2.5 sm:p-3.5">
                  <span className="text-white text-xs font-semibold italic leading-snug">
                    "We Rise by Lifting Others"
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Text */}
          <div className="order-1 lg:order-2 space-y-5 sm:space-y-6">
            <div>
              <span className="section-label">For Women Professionals</span>
              <h2 className="emp-heading section-heading mt-2">
                Continue your career on your own terms.
              </h2>
            </div>
            <div className="accent-line" />
            <p className="text-sm sm:text-base text-brand-muted leading-relaxed">
              Visionary Women connects qualified women professionals with flexible work
              opportunities in accounting, taxation, compliance, and related professional
              services. Whether you are a CA, CS, CMA, or experienced accountant,
              your qualification has a place here.
            </p>
            <p className="text-xs sm:text-sm text-brand-muted leading-relaxed">
              We understand that many skilled women step back from their careers due to personal
              responsibilities. Our network makes it possible to continue working professionally
              without compromising on what matters to you.
            </p>

            {/* Four pillars */}
            <div className="emp-pillars grid-auto-cards gap-3">
              {PILLARS.map((pillar, idx) => (
                <div key={idx} className="emp-pillar card-base p-3.5 sm:p-4 flex items-start space-x-3 hover:shadow-card-hover transition-all duration-200 h-full">
                  <div className="w-8 h-8 sm:w-9 sm:h-9 rounded-lg bg-brand-gold/10 border border-brand-gold/20 text-brand-gold flex items-center justify-center flex-shrink-0">
                    <pillar.icon className="w-4 h-4" />
                  </div>
                  <div className="min-w-0">
                    <h3 className="text-xs sm:text-sm font-semibold text-brand-navy">{pillar.title}</h3>
                    <p className="text-[11px] sm:text-xs text-brand-muted mt-0.5 leading-relaxed">{pillar.desc}</p>
                  </div>
                </div>
              ))}
            </div>

            {/* CTAs */}
            <div className="flex flex-col sm:flex-row sm:flex-nowrap items-stretch sm:items-center gap-3 pt-1">
              <button
                onClick={() => onOpenContact('professional')}
                className="btn-gold flex items-center justify-center space-x-2 w-full sm:w-auto"
              >
                <span>Join Our Network</span>
                <ArrowRight className="w-4 h-4" />
              </button>
              <a
                href={USEFUL_LINKS[0].url}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-navy-ghost flex items-center justify-center space-x-2 w-full sm:w-auto"
              >
                <CalendarCheck className="w-4 h-4" />
                <span>Register for Sessions</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};
