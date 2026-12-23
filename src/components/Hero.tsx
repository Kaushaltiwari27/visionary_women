import React, { useEffect, useRef } from 'react';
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
      className="relative pt-20 pb-10 sm:pt-24 sm:pb-12 lg:pt-24 lg:pb-14 bg-white overflow-hidden flex items-center"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 items-center">

          {/* Left: Text */}
          <div className="lg:col-span-6 space-y-4 sm:space-y-5 text-center lg:text-left order-2 lg:order-1">

            {/* Label */}
            <div className="hero-label inline-flex items-center justify-center lg:justify-start">
              <span className="text-[11px] sm:text-xs font-semibold uppercase tracking-[0.12em] sm:tracking-[0.15em] text-brand-muted">
                Women-Led Professional Services
              </span>
            </div>

            {/* Headline */}
            <h1 className="font-bold text-brand-navy tracking-tight text-[2.65rem] sm:text-[3.35rem] lg:text-[4rem] xl:text-[4.4rem] leading-[1.06]">
              <span className="hero-line block text-brand-goldDisplay">Built Around</span>
              <span className="hero-line block">People.</span>
            </h1>

            {/* Description */}
            <p className="hero-desc text-base sm:text-[17px] lg:text-lg text-brand-muted leading-relaxed max-w-xl mx-auto lg:mx-0">
              We deliver reliable accounting, GST, income tax, ROC compliance, and Virtual CFO
              advisory for growing businesses, while opening flexible, remote-first career paths for
              qualified women CAs, CSs, CMAs, and finance professionals. Through practical training
              and an active peer network, we help women upskill, collaborate, and grow with
              confidence.
            </p>

            {/* CTAs */}
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-center lg:justify-start gap-3 pt-1">
              <button
                onClick={() => onOpenContact('business')}
                className="hero-cta btn-gold flex items-center justify-center py-3.5 px-7 text-sm sm:text-base font-bold"
              >
                <span>For Businesses</span>
              </button>
              <button
                onClick={() => onOpenContact('professional')}
                className="hero-cta btn-navy-ghost flex items-center justify-center py-3.5 px-7 text-sm sm:text-base font-bold"
              >
                <span>For Women Professionals</span>
              </button>
            </div>

            {/* Trust notes */}
            <div className="hero-cta flex flex-wrap items-center justify-center lg:justify-start gap-x-6 gap-y-2 pt-3 border-t border-brand-border/70 max-w-md mx-auto lg:mx-0">
              {['Community', 'Network', 'Upskill', 'Grow'].map((item) => (
                <div key={item} className="flex items-center space-x-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-brand-gold flex-shrink-0" />
                  <span className="text-xs sm:text-sm text-brand-navy font-semibold">{item}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Right: Seamless Hero Video */}
          <div className="hero-image lg:col-span-6 flex justify-center items-center order-1 lg:order-2">
            <div className="relative w-full max-w-[300px] sm:max-w-[360px] md:max-w-[390px] lg:max-w-[430px] xl:max-w-[460px] aspect-[4/5] overflow-hidden mx-auto">
              <video
                src="/assets/hero-showcase.mp4"
                width={460}
                height={575}
                autoPlay
                loop
                muted
                playsInline
                preload="metadata"
                aria-label="Visionary Women women-led accounting, taxation, and advisory showcase"
                className="w-full h-full object-cover object-[50%_62%] mix-blend-multiply"
              />
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};
