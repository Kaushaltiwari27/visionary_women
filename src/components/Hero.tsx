import React, { useEffect, useRef } from 'react';
import { ArrowRight } from 'lucide-react';
import gsap from 'gsap';

interface HeroProps {
  onOpenContact: (mode?: string) => void;
}

export const Hero: React.FC<HeroProps> = ({ onOpenContact }) => {
  const heroRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });
      tl.fromTo('.hero-label', { y: -16, opacity: 0 }, { y: 0, opacity: 1, duration: 0.7 })
        .fromTo('.hero-line', { y: 40, opacity: 0 }, { y: 0, opacity: 1, stagger: 0.12, duration: 0.9 }, '-=0.3')
        .fromTo('.hero-desc', { y: 20, opacity: 0 }, { y: 0, opacity: 1, duration: 0.7 }, '-=0.5')
        .fromTo('.hero-cta', { y: 16, opacity: 0 }, { y: 0, opacity: 1, stagger: 0.1, duration: 0.6 }, '-=0.4')
        .fromTo('.hero-image', { opacity: 0, scale: 0.97 }, { opacity: 1, scale: 1, duration: 1.1, ease: 'power2.out' }, 0.2);
    }, heroRef);
    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={heroRef}
      className="relative pt-24 pb-12 sm:pt-28 sm:pb-14 lg:pt-32 lg:pb-16 bg-white overflow-hidden flex items-center"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-8 items-center">

          {/* Left: Text */}
          <div className="lg:col-span-6 space-y-5 sm:space-y-6 text-center lg:text-left order-2 lg:order-1">

            {/* Label */}
            <div className="hero-label inline-flex items-center justify-center lg:justify-start space-x-2.5">
              <span className="w-6 sm:w-8 h-[2px] bg-brand-gold flex-shrink-0" />
              <span className="text-[11px] sm:text-xs font-semibold uppercase tracking-[0.12em] sm:tracking-[0.15em] text-brand-muted">
                Women-Led Professional Services · Surat &amp; Pune
              </span>
            </div>

            {/* Headline */}
            <h1 className="hero-display-heading">
              <span className="hero-line block">Professional Services.</span>
              <span className="hero-line block text-brand-goldDisplay">Built Around</span>
              <span className="hero-line block">People.</span>
            </h1>

            {/* Description */}
            <p className="hero-desc text-base lg:text-lg text-brand-muted leading-relaxed max-w-xl mx-auto lg:mx-0">
              Visionary Women provides accounting, taxation, compliance, and financial advisory
              services to businesses, while creating flexible professional opportunities for
              qualified women.
            </p>

            {/* CTAs */}
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-center lg:justify-start gap-3">
              <button
                onClick={() => onOpenContact('business')}
                className="hero-cta btn-gold flex items-center justify-center space-x-2 py-3.5 px-6 sm:px-7 text-sm sm:text-base"
              >
                <span>For Businesses</span>
                <ArrowRight className="w-4 h-4 flex-shrink-0" />
              </button>
              <button
                onClick={() => onOpenContact('professional')}
                className="hero-cta btn-navy-ghost flex items-center justify-center space-x-2 py-3.5 px-6 sm:px-7 text-sm sm:text-base"
              >
                <span>For Women Professionals</span>
              </button>
            </div>

            {/* Trust notes */}
            <div className="hero-cta flex flex-wrap items-center justify-center lg:justify-start gap-x-5 gap-y-2 pt-1">
              {['Community', 'Network', 'Upskill', 'Grow'].map((item) => (
                <div key={item} className="flex items-center space-x-1.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-brand-gold flex-shrink-0" />
                  <span className="text-xs sm:text-sm text-brand-navy font-medium">{item}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Right: Seamless Hero Video */}
          <div className="hero-image lg:col-span-6 flex justify-center items-center order-1 lg:order-2">
            <div className="relative w-full max-w-[290px] sm:max-w-[350px] md:max-w-[380px] lg:max-w-[400px] xl:max-w-[420px] aspect-[4/5] overflow-hidden mx-auto">
              <video
                src="/assets/hero-showcase.mp4"
                width={420}
                height={525}
                autoPlay
                loop
                muted
                playsInline
                preload="metadata"
                aria-label="Visionary Women women-led accounting, taxation, and advisory services showcase"
                className="w-full h-full object-cover object-[50%_62%] mix-blend-multiply"
              />
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};
