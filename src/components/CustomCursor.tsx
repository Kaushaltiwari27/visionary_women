import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';

/**
 * CustomCursor & Mouse/Scroll Interactive Layer
 * - 60fps GSAP quickTo dot + trailing ring with SVG scroll-progress arc
 * - Scroll velocity stretch & top scroll progress indicator
 * - Magnetic pull on primary CTA buttons (.btn-gold, .btn-navy-ghost, [data-magnetic])
 * - Radial gold spotlight tracking (--mx, --my) on .card-hover cards
 * - Subtle 3D mouse parallax on .hero-image
 * - Click ripple burst
 * - Automatically disabled on touch devices, <1024px screens, or prefers-reduced-motion
 */
export const CustomCursor: React.FC = () => {
  const dotRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);
  const progressCircleRef = useRef<SVGCircleElement>(null);
  const topProgressRef = useRef<HTMLDivElement>(null);
  const labelRef = useRef<HTMLDivElement>(null);
  const rippleContainerRef = useRef<HTMLDivElement>(null);
  const [cursorLabel, setCursorLabel] = useState<string>('');

  useEffect(() => {
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    // Top scroll progress bar works on all devices (unless reduced motion)
    const updateTopBar = () => {
      if (!topProgressRef.current) return;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      const progress = docHeight > 0 ? Math.min(1, Math.max(0, window.scrollY / docHeight)) : 0;
      topProgressRef.current.style.transform = `scaleX(${progress})`;
    };

    updateTopBar();
    window.addEventListener('scroll', updateTopBar, { passive: true });
    window.addEventListener('resize', updateTopBar, { passive: true });

    // Skip pointer-based cursor effects on coarse/touch devices, small screens, or reduced motion
    const isDesktopFinePointer =
      !reducedMotion &&
      !window.matchMedia('(pointer: coarse)').matches &&
      window.matchMedia('(hover: hover)').matches &&
      window.innerWidth >= 1024;

    if (!isDesktopFinePointer) {
      return () => {
        window.removeEventListener('scroll', updateTopBar);
        window.removeEventListener('resize', updateTopBar);
      };
    }

    const dot = dotRef.current;
    const ring = ringRef.current;
    const progressCircle = progressCircleRef.current;
    const labelEl = labelRef.current;
    if (!dot || !ring) {
      return () => {
        window.removeEventListener('scroll', updateTopBar);
        window.removeEventListener('resize', updateTopBar);
      };
    }

    // SVG circle circumference (r = 17 => 2 * pi * 17 ≈ 106.81)
    const CIRCUMFERENCE = 2 * Math.PI * 17;
    if (progressCircle) {
      progressCircle.style.strokeDasharray = `${CIRCUMFERENCE}`;
      progressCircle.style.strokeDashoffset = `${CIRCUMFERENCE}`;
    }

    gsap.set([dot, ring], { opacity: 0, xPercent: -50, yPercent: -50 });
    if (labelEl) {
      gsap.set(labelEl, { opacity: 0, scale: 0.85 });
    }

    const mouse = { x: window.innerWidth / 2, y: window.innerHeight / 2 };
    let isVisible = false;
    let activeMagneticEl: HTMLElement | null = null;
    let lastScrollY = window.scrollY;
    let scrollVelocity = 0;
    let scrollTimeout: number | undefined;

    const setDotX = gsap.quickTo(dot, 'x', { duration: 0.08, ease: 'power3.out' });
    const setDotY = gsap.quickTo(dot, 'y', { duration: 0.08, ease: 'power3.out' });
    const setRingX = gsap.quickTo(ring, 'x', { duration: 0.28, ease: 'power2.out' });
    const setRingY = gsap.quickTo(ring, 'y', { duration: 0.28, ease: 'power2.out' });

    const heroImage = document.querySelector<HTMLElement>('.hero-image');
    const setHeroX = heroImage ? gsap.quickTo(heroImage, 'x', { duration: 0.6, ease: 'power2.out' }) : null;
    const setHeroY = heroImage ? gsap.quickTo(heroImage, 'y', { duration: 0.6, ease: 'power2.out' }) : null;

    const handleMouseMove = (e: MouseEvent) => {
      mouse.x = e.clientX;
      mouse.y = e.clientY;

      if (!isVisible) {
        isVisible = true;
        gsap.to([dot, ring], { opacity: 1, duration: 0.25, ease: 'power2.out' });
      }

      // Subtle hero parallax based on viewport mouse offset
      if (setHeroX && setHeroY && window.scrollY < window.innerHeight) {
        const nx = (e.clientX / window.innerWidth - 0.5) * 14;
        const ny = (e.clientY / window.innerHeight - 0.5) * 10;
        setHeroX(nx);
        setHeroY(ny);
      }

      // Update magnetic pull if hovering a magnetic element
      if (activeMagneticEl) {
        const rect = activeMagneticEl.getBoundingClientRect();
        const relX = e.clientX - (rect.left + rect.width / 2);
        const relY = e.clientY - (rect.top + rect.height / 2);
        gsap.to(activeMagneticEl, {
          x: relX * 0.18,
          y: relY * 0.22,
          duration: 0.3,
          ease: 'power2.out',
        });
      }

      // Update card spotlight (--mx, --my) if hovering a .card-hover
      const target = e.target as HTMLElement | null;
      const card = target?.closest('.card-hover') as HTMLElement | null;
      if (card) {
        const rect = card.getBoundingClientRect();
        card.style.setProperty('--mx', `${e.clientX - rect.left}px`);
        card.style.setProperty('--my', `${e.clientY - rect.top}px`);
      }
    };

    const handleMouseLeaveWindow = () => {
      isVisible = false;
      gsap.to([dot, ring], { opacity: 0, duration: 0.2 });
    };

    const handleMouseEnterWindow = () => {
      isVisible = true;
      gsap.to([dot, ring], { opacity: 1, duration: 0.2 });
    };

    // Scroll-linked progress arc + velocity stretch on trailing ring
    const handleScroll = () => {
      const currentY = window.scrollY;
      const delta = currentY - lastScrollY;
      lastScrollY = currentY;

      scrollVelocity = Math.min(Math.abs(delta) / 35, 0.35);

      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      const progress = docHeight > 0 ? Math.min(1, Math.max(0, currentY / docHeight)) : 0;

      if (progressCircle) {
        progressCircle.style.strokeDashoffset = `${CIRCUMFERENCE * (1 - progress)}`;
      }

      gsap.to(ring, {
        scaleY: 1 + scrollVelocity,
        scaleX: 1 - scrollVelocity * 0.45,
        duration: 0.18,
        ease: 'power2.out',
        overwrite: 'auto',
      });

      window.clearTimeout(scrollTimeout);
      scrollTimeout = window.setTimeout(() => {
        gsap.to(ring, {
          scaleX: 1,
          scaleY: 1,
          duration: 0.35,
          ease: 'elastic.out(1, 0.6)',
          overwrite: 'auto',
        });
      }, 110);
    };

    // Click ripple burst
    const handleMouseDown = (e: MouseEvent) => {
      gsap.to(dot, { scale: 0.65, duration: 0.12, ease: 'power2.out' });
      gsap.to(ring, { scale: 0.85, duration: 0.12, ease: 'power2.out' });

      if (rippleContainerRef.current) {
        const ripple = document.createElement('div');
        ripple.className =
          'fixed top-0 left-0 w-8 h-8 rounded-full border border-[#D9A62E]/70 pointer-events-none';
        ripple.style.transform = `translate3d(${e.clientX}px, ${e.clientY}px, 0) translate(-50%, -50%)`;
        rippleContainerRef.current.appendChild(ripple);

        gsap.fromTo(
          ripple,
          { scale: 0.6, opacity: 0.85 },
          {
            scale: 2.3,
            opacity: 0,
            duration: 0.55,
            ease: 'power2.out',
            onComplete: () => ripple.remove(),
          }
        );
      }
    };

    const handleMouseUp = () => {
      gsap.to(dot, { scale: 1, duration: 0.2, ease: 'power2.out' });
      gsap.to(ring, { scale: 1, duration: 0.25, ease: 'power2.out' });
    };

    const ticker = () => {
      setDotX(mouse.x);
      setDotY(mouse.y);
      setRingX(mouse.x);
      setRingY(mouse.y);
    };

    gsap.ticker.add(ticker);

    const handleMouseOver = (e: MouseEvent) => {
      const target = e.target as HTMLElement | null;
      if (!target) return;

      // Contextual data-cursor label
      const labeledEl = target.closest('[data-cursor]') as HTMLElement | null;
      if (labeledEl && labelEl) {
        const text = labeledEl.getAttribute('data-cursor') || '';
        setCursorLabel(text);
        gsap.to(labelEl, { opacity: 1, scale: 1, duration: 0.2, ease: 'power2.out' });
      }

      // Magnetic buttons
      const magnetic = target.closest('.btn-gold, .btn-navy-ghost, [data-magnetic]') as HTMLElement | null;
      if (magnetic) {
        activeMagneticEl = magnetic;
      }

      // Text input state
      if (target.closest('input, textarea, select')) {
        gsap.to(ring, {
          scale: 0.7,
          borderColor: 'rgba(23, 45, 85, 0.35)',
          backgroundColor: 'transparent',
          duration: 0.2,
        });
        gsap.to(dot, {
          scaleX: 0.35,
          scaleY: 1.8,
          borderRadius: '2px',
          backgroundColor: '#172D55',
          duration: 0.2,
        });
        return;
      }

      // Interactive clickable elements
      if (
        target.closest('a, button, [role="button"], .interactive-card, .card-hover')
      ) {
        gsap.to(ring, {
          scale: 1.65,
          borderColor: 'rgba(217, 166, 46, 0.85)',
          backgroundColor: 'rgba(217, 166, 46, 0.1)',
          duration: 0.25,
          ease: 'power2.out',
        });
        gsap.to(dot, {
          scale: 0.55,
          backgroundColor: '#D9A62E',
          duration: 0.25,
        });
      }
    };

    const handleMouseOut = (e: MouseEvent) => {
      const target = e.target as HTMLElement | null;
      if (!target) return;

      const labeledEl = target.closest('[data-cursor]') as HTMLElement | null;
      if (labeledEl && labelEl) {
        gsap.to(labelEl, {
          opacity: 0,
          scale: 0.85,
          duration: 0.15,
          onComplete: () => setCursorLabel(''),
        });
      }

      const magnetic = target.closest('.btn-gold, .btn-navy-ghost, [data-magnetic]') as HTMLElement | null;
      if (magnetic && activeMagneticEl === magnetic) {
        gsap.to(magnetic, {
          x: 0,
          y: 0,
          duration: 0.45,
          ease: 'elastic.out(1, 0.5)',
        });
        activeMagneticEl = null;
      }

      if (target.closest('input, textarea, select')) {
        gsap.to(ring, {
          scale: 1,
          borderColor: 'rgba(23, 45, 85, 0.35)',
          backgroundColor: 'transparent',
          duration: 0.2,
        });
        gsap.to(dot, {
          scaleX: 1,
          scaleY: 1,
          borderRadius: '9999px',
          backgroundColor: '#172D55',
          duration: 0.2,
        });
        return;
      }

      if (
        target.closest('a, button, [role="button"], .interactive-card, .card-hover')
      ) {
        gsap.to(ring, {
          scale: 1,
          borderColor: 'rgba(23, 45, 85, 0.35)',
          backgroundColor: 'transparent',
          duration: 0.25,
          ease: 'power2.out',
        });
        gsap.to(dot, {
          scale: 1,
          backgroundColor: '#172D55',
          duration: 0.25,
        });
      }
    };

    window.addEventListener('mousemove', handleMouseMove, { passive: true });
    window.addEventListener('scroll', handleScroll, { passive: true });
    window.addEventListener('mousedown', handleMouseDown);
    window.addEventListener('mouseup', handleMouseUp);
    document.documentElement.addEventListener('mouseleave', handleMouseLeaveWindow);
    document.documentElement.addEventListener('mouseenter', handleMouseEnterWindow);
    document.addEventListener('mouseover', handleMouseOver);
    document.addEventListener('mouseout', handleMouseOut);

    return () => {
      window.removeEventListener('scroll', updateTopBar);
      window.removeEventListener('resize', updateTopBar);
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('mousedown', handleMouseDown);
      window.removeEventListener('mouseup', handleMouseUp);
      document.documentElement.removeEventListener('mouseleave', handleMouseLeaveWindow);
      document.documentElement.removeEventListener('mouseenter', handleMouseEnterWindow);
      document.removeEventListener('mouseover', handleMouseOver);
      document.removeEventListener('mouseout', handleMouseOut);
      window.clearTimeout(scrollTimeout);
      gsap.ticker.remove(ticker);
    };
  }, []);

  return (
    <>
      {/* Top Scroll Progress Bar */}
      <div
        aria-hidden="true"
        className="fixed top-0 left-0 right-0 h-[3px] z-[60] pointer-events-none bg-transparent"
      >
        <div
          ref={topProgressRef}
          className="h-full w-full origin-left bg-gradient-to-r from-brand-navy via-brand-gold to-vwGold-light will-change-transform"
          style={{ transform: 'scaleX(0)' }}
        />
      </div>

      {/* Desktop Custom Cursor Layer */}
      <div
        aria-hidden="true"
        className="hidden lg:block pointer-events-none fixed inset-0 z-[10000]"
      >
        {/* Click Ripples */}
        <div ref={rippleContainerRef} className="fixed inset-0 pointer-events-none" />

        {/* Trailing Outer Ring + Scroll Progress Arc */}
        <div
          ref={ringRef}
          className="fixed top-0 left-0 w-9 h-9 rounded-full border border-[#172D55]/35 pointer-events-none flex items-center justify-center will-change-transform"
        >
          <svg
            className="w-full h-full -rotate-90 overflow-visible"
            viewBox="0 0 36 36"
          >
            <circle
              ref={progressCircleRef}
              cx="18"
              cy="18"
              r="17"
              fill="none"
              stroke="#D9A62E"
              strokeWidth="1.5"
              strokeLinecap="round"
            />
          </svg>

          {/* Optional contextual label */}
          <div
            ref={labelRef}
            className={`absolute left-11 px-2.5 py-1 rounded-full bg-brand-navy text-white text-[10px] font-semibold tracking-wider uppercase whitespace-nowrap shadow-md border border-brand-gold/40 ${
              cursorLabel ? 'block' : 'hidden'
            }`}
          >
            {cursorLabel}
          </div>
        </div>

        {/* Center Crisp Dot */}
        <div
          ref={dotRef}
          className="fixed top-0 left-0 w-2.5 h-2.5 rounded-full bg-[#172D55] pointer-events-none shadow-[0_0_8px_rgba(217,166,46,0.45)] will-change-transform"
        />
      </div>
    </>
  );
};
