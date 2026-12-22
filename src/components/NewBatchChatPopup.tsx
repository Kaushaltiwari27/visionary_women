import React, { useEffect, useState } from 'react';
import {
  Sparkles,
  CreditCard,
  Calendar,
  ArrowUpRight,
  Users,
  X,
  Clock,
} from 'lucide-react';
import { COURSE_SECTIONS, CourseItem } from '../data/courses';
import { CoursePaymentModal } from './CoursePaymentModal';

// Active only until 4 Jan 2027, 7:00 PM (IST) — disappears completely from the site after that
const BATCH_END_MS = new Date('2027-01-04T19:00:00+05:30').getTime();

const US_TAX_COURSE: CourseItem | null =
  COURSE_SECTIONS.flatMap((g) => g.courses).find(
    (c) => c.id === 'us-taxation-individuals'
  ) || null;

interface TimeLeft {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
}

const getTimeLeft = (): TimeLeft | null => {
  const diff = BATCH_END_MS - Date.now();
  if (diff <= 0) return null;

  return {
    days: Math.floor(diff / (1000 * 60 * 60 * 24)),
    hours: Math.floor((diff / (1000 * 60 * 60)) % 24),
    minutes: Math.floor((diff / (1000 * 60)) % 60),
    seconds: Math.floor((diff / 1000) % 60),
  };
};

const pad2 = (n: number) => String(n).padStart(2, '0');

export const NewBatchChatPopup: React.FC = () => {
  const [timeLeft, setTimeLeft] = useState<TimeLeft | null>(() => getTimeLeft());
  const [isExpanded, setIsExpanded] = useState(false);
  const [isPaymentOpen, setIsPaymentOpen] = useState(false);

  // Auto-open gently after 2 seconds on initial visit
  useEffect(() => {
    if (!timeLeft) return;
    const openTimer = window.setTimeout(() => {
      setIsExpanded(true);
    }, 2000);
    return () => window.clearTimeout(openTimer);
  }, []);

  // Tick countdown every second until Dec 21, 2026 7:00 PM IST
  useEffect(() => {
    const interval = window.setInterval(() => {
      const next = getTimeLeft();
      setTimeLeft(next);
      if (!next) {
        window.clearInterval(interval);
      }
    }, 1000);

    return () => window.clearInterval(interval);
  }, []);

  // Hide completely after Dec 21, 2026 7:00 PM IST
  if (!timeLeft) return null;

  const handleViewCourse = () => {
    setIsExpanded(false);
    const el = document.getElementById('courses');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="fixed bottom-5 left-4 sm:bottom-6 sm:left-6 z-40 max-w-[calc(100vw-2rem)]">
      {isExpanded ? (
        <div
          className="relative w-[320px] sm:w-[348px] rounded-2xl bg-gradient-to-br from-[#0f1f3d] via-brand-navy to-[#1b3664] text-white border border-brand-gold/45 shadow-[0_20px_50px_-12px_rgba(15,31,61,0.55)] overflow-hidden animate-fadeIn"
          role="complementary"
          aria-label="New Batch Announcement"
        >
          {/* Subtle top gold accent line */}
          <div className="h-[3px] w-full bg-gradient-to-r from-brand-gold/40 via-brand-gold to-amber-300" />

          <div className="p-4 sm:p-5 space-y-3.5">
            {/* Top Status Row + Close */}
            <div className="flex items-center justify-between gap-2">
              <div className="inline-flex items-center gap-2">
                <span className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded-full bg-red-600 text-white text-[10px] font-extrabold uppercase tracking-wider shadow-sm">
                  <span className="relative flex h-2 w-2">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-white opacity-85" />
                    <span className="relative inline-flex rounded-full h-2 w-2 bg-white" />
                  </span>
                  <span>LIVE</span>
                </span>
                <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-white/[0.08] border border-white/10 text-[10px] font-bold uppercase tracking-[0.12em] text-brand-gold">
                  <span>New Batch · Jan 2027</span>
                </span>
              </div>

              <button
                type="button"
                onClick={() => setIsExpanded(false)}
                aria-label="Minimize batch popup"
                className="w-7 h-7 rounded-full bg-white/[0.08] hover:bg-white/20 text-white/75 hover:text-white flex items-center justify-center transition-colors"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            </div>

            {/* Title & Concise Copy */}
            <div>
              <h3 className="text-[15px] sm:text-base font-bold text-white leading-snug">
                U.S. Taxation for Individuals (Form 1040)
              </h3>
              <p className="text-xs text-white/75 mt-1 leading-relaxed">
                Hands-on Form 1040 on Intuit ProConnect with 5–6 real-life simulations &amp; mentor review. No CA/accounting degree needed.
              </p>
            </div>

            {/* Clean Hairline Meta Info */}
            <div className="border-y border-white/10 py-2.5 space-y-1.5 text-[11px]">
              <div className="flex items-center justify-between text-white/90">
                <span className="inline-flex items-center gap-1.5 font-medium">
                  <Calendar className="w-3.5 h-3.5 text-brand-gold" />
                  <span>4 – 15 Jan 2027 (Mon – Fri)</span>
                </span>
                <span className="text-white/75">8:00 – 10:00 PM IST</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="inline-flex items-center gap-1.5 text-white/75">
                  <Users className="w-3.5 h-3.5 text-brand-gold" />
                  <span>20 Hrs · Limited seats</span>
                </span>
                <span className="font-bold text-white">
                  ₹12,000{' '}
                  <span className="text-emerald-400 font-semibold">· 50% OFF SkillBridge</span>
                </span>
              </div>
            </div>

            {/* Sleek Countdown */}
            <div className="space-y-1.5">
              <div className="flex items-center justify-between text-[10px] font-semibold uppercase tracking-[0.12em]">
                <span className="inline-flex items-center gap-1 text-white/65">
                  <Clock className="w-3 h-3 text-brand-gold" />
                  <span>Batch Starts In</span>
                </span>
                <span className="text-brand-gold">Jan 4 · 7:00 PM IST</span>
              </div>

              <div className="grid grid-cols-4 gap-2 text-center">
                {[
                  { value: pad2(timeLeft.days), label: 'Days', accent: false },
                  { value: pad2(timeLeft.hours), label: 'Hrs', accent: false },
                  { value: pad2(timeLeft.minutes), label: 'Min', accent: false },
                  { value: pad2(timeLeft.seconds), label: 'Sec', accent: true },
                ].map((unit) => (
                  <div
                    key={unit.label}
                    className="rounded-xl bg-white/[0.07] border border-white/10 py-2 backdrop-blur-sm"
                  >
                    <div
                      className={`text-base font-extrabold leading-none tabular-nums ${
                        unit.accent ? 'text-brand-gold' : 'text-white'
                      }`}
                    >
                      {unit.value}
                    </div>
                    <div className="text-[9px] text-white/55 mt-1 uppercase tracking-wider font-medium">
                      {unit.label}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Actions */}
            <div className="flex items-center gap-2 pt-0.5">
              <button
                type="button"
                onClick={() => {
                  setIsExpanded(false);
                  setIsPaymentOpen(true);
                }}
                className="flex-1 inline-flex items-center justify-center gap-2 py-2.5 px-4 rounded-xl bg-gradient-to-r from-[#E6B840] via-brand-gold to-[#C8921E] hover:brightness-105 text-brand-navy font-bold text-xs shadow-lg shadow-brand-gold/20 transition-all cursor-pointer"
              >
                <CreditCard className="w-3.5 h-3.5" />
                <span>Apply &amp; Join Batch</span>
              </button>

              <button
                type="button"
                onClick={handleViewCourse}
                className="inline-flex items-center justify-center gap-1 py-2.5 px-3 rounded-xl bg-white/[0.08] hover:bg-white/[0.15] border border-white/10 text-white/90 hover:text-white font-semibold text-xs transition-colors"
              >
                <span>Details</span>
                <ArrowUpRight className="w-3.5 h-3.5 text-brand-gold" />
              </button>
            </div>
          </div>
        </div>
      ) : (
        /* Minimized Floating Pill */
        <button
          type="button"
          onClick={() => setIsExpanded(true)}
          className="group inline-flex items-center gap-2.5 pl-2.5 pr-4 py-2 rounded-full bg-gradient-to-r from-[#0f1f3d] to-brand-navy text-white border border-brand-gold/60 shadow-[0_12px_30px_-6px_rgba(15,31,61,0.5)] hover:scale-[1.03] transition-transform"
          aria-label="Open New Batch Countdown & Registration"
        >
          <span className="relative flex h-8 w-8 items-center justify-center rounded-full bg-gradient-to-br from-brand-gold to-amber-400 text-brand-navy shadow-sm">
            <Sparkles className="w-4 h-4" />
            <span className="animate-ping absolute -top-0.5 -right-0.5 w-2.5 h-2.5 rounded-full bg-red-500 opacity-85" />
            <span className="relative -top-0.5 -right-0.5 w-2.5 h-2.5 rounded-full bg-red-500 border-2 border-[#0f1f3d] hidden" />
          </span>
          <div className="text-left leading-tight">
            <div className="flex items-center gap-1.5 text-xs font-bold text-white group-hover:text-brand-gold transition-colors">
              <span className="inline-flex items-center gap-1 px-1.5 py-0.5 rounded-full bg-red-600 text-[9px] font-extrabold uppercase tracking-wider text-white">
                <span className="w-1.5 h-1.5 rounded-full bg-white animate-pulse" />
                LIVE
              </span>
              <span>U.S. Taxation · Jan Batch</span>
            </div>
            <div className="text-[10px] text-brand-gold font-semibold tabular-nums">
              Starts in {timeLeft.days}d {pad2(timeLeft.hours)}h {pad2(timeLeft.minutes)}m
            </div>
          </div>
        </button>
      )}

      <CoursePaymentModal
        isOpen={isPaymentOpen}
        course={US_TAX_COURSE}
        onClose={() => setIsPaymentOpen(false)}
      />
    </div>
  );
};
