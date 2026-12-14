import React, { useEffect, useState } from 'react';
import {
  Sparkles,
  QrCode,
  Clock,
  ChevronDown,
  MessageSquare,
  Calendar,
  ArrowRight,
  Users,
} from 'lucide-react';

interface NewBatchChatPopupProps {
  onOpenScanner: () => void;
}

// Active only until 21 Dec 2026, 7:00 PM (IST) — disappears completely from the site after that
const BATCH_END_MS = new Date('2026-12-21T19:00:00+05:30').getTime();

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

export const NewBatchChatPopup: React.FC<NewBatchChatPopupProps> = ({
  onOpenScanner,
}) => {
  const [timeLeft, setTimeLeft] = useState<TimeLeft | null>(() => getTimeLeft());
  const [isExpanded, setIsExpanded] = useState(false);

  // Auto-open chat popup gently after 2 seconds on initial visit
  useEffect(() => {
    if (!timeLeft) return;
    const openTimer = window.setTimeout(() => {
      setIsExpanded(true);
    }, 2000);
    return () => window.clearTimeout(openTimer);
  }, []);

  // Tick countdown every second until Dec 29, 2026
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

  // Hide completely after Dec 29, 2026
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
          className="w-[330px] sm:w-[360px] rounded-2xl bg-white border border-brand-border shadow-2xl overflow-hidden animate-fadeIn"
          role="complementary"
          aria-label="New Batch Announcement"
        >
          {/* Chat Header */}
          <div className="bg-gradient-to-r from-brand-navy via-[#1d3a6e] to-brand-navy text-white px-4 py-3 flex items-center justify-between gap-2">
            <div className="flex items-center gap-2.5 min-w-0">
              <div className="relative w-9 h-9 rounded-full bg-brand-gold text-brand-navy flex items-center justify-center flex-shrink-0 shadow-sm">
                <Sparkles className="w-4 h-4" />
                <span
                  className="absolute -bottom-0.5 -right-0.5 w-3 h-3 rounded-full bg-emerald-400 border-2 border-brand-navy animate-pulse"
                  aria-hidden="true"
                />
              </div>
              <div className="min-w-0">
                <div className="text-xs font-bold text-white truncate">
                  New Batch Starting!
                </div>
                <div className="text-[11px] text-brand-gold font-medium truncate">
                  AI for Finance Professionals · L2
                </div>
              </div>
            </div>

            <button
              type="button"
              onClick={() => setIsExpanded(false)}
              aria-label="Minimize batch chat popup"
              className="w-8 h-8 rounded-full bg-white/10 hover:bg-white/20 text-white flex items-center justify-center transition-colors flex-shrink-0"
            >
              <ChevronDown className="w-4 h-4" />
            </button>
          </div>

          {/* Chat Body */}
          <div className="p-3.5 bg-brand-bgAlt/70 space-y-2.5">
            {/* Chat Bubble 1 */}
            <div className="bg-white rounded-2xl rounded-tl-sm p-3 border border-brand-border/80 shadow-sm text-xs text-brand-text leading-relaxed">
              <p className="font-semibold text-brand-navy">
                Practical AI Automations — Not Theory!
              </p>
              <p className="text-brand-muted mt-1">
                Learn Excel-to-PPT, Tally automations, Power Automate, Chrome Extensions, offline finance apps &amp; Python in a live hands-on batch.
              </p>
            </div>

            {/* Chat Bubble 2: Schedule & Fee */}
            <div className="bg-white rounded-2xl rounded-tl-sm p-3 border border-brand-border/80 shadow-sm text-xs space-y-1.5">
              <div className="flex items-center gap-2 text-brand-navy font-semibold">
                <Calendar className="w-3.5 h-3.5 text-brand-gold flex-shrink-0" />
                <span>Dec 21, 22, 23, 28 &amp; 29 · 8:00–10:00 PM</span>
              </div>
              <div className="flex items-center justify-between text-brand-muted">
                <span className="inline-flex items-center gap-1.5">
                  <Users className="w-3.5 h-3.5 text-brand-gold" />
                  <span>Only 15 seats</span>
                </span>
                <span className="font-bold text-brand-navy">
                  ₹1,099/- <span className="text-emerald-700 font-semibold">(50% OFF SkillBridge)</span>
                </span>
              </div>
            </div>

            {/* Live Countdown Strip */}
            <div className="rounded-xl bg-brand-navy text-white px-3 py-2.5">
              <div className="flex items-center justify-between text-[10px] uppercase tracking-wider text-brand-gold font-bold mb-1.5">
                <span className="inline-flex items-center gap-1">
                  <Clock className="w-3 h-3" />
                  <span>Batch Countdown</span>
                </span>
                <span>Starts Dec 21 · 7:00 PM</span>
              </div>
              <div className="grid grid-cols-4 gap-1.5 text-center">
                <div className="bg-white/10 rounded-lg py-1">
                  <div className="text-sm font-extrabold leading-none">{pad2(timeLeft.days)}</div>
                  <div className="text-[9px] text-white/70 mt-0.5 uppercase">Days</div>
                </div>
                <div className="bg-white/10 rounded-lg py-1">
                  <div className="text-sm font-extrabold leading-none">{pad2(timeLeft.hours)}</div>
                  <div className="text-[9px] text-white/70 mt-0.5 uppercase">Hrs</div>
                </div>
                <div className="bg-white/10 rounded-lg py-1">
                  <div className="text-sm font-extrabold leading-none">{pad2(timeLeft.minutes)}</div>
                  <div className="text-[9px] text-white/70 mt-0.5 uppercase">Min</div>
                </div>
                <div className="bg-white/10 rounded-lg py-1">
                  <div className="text-sm font-extrabold leading-none text-brand-gold">{pad2(timeLeft.seconds)}</div>
                  <div className="text-[9px] text-white/70 mt-0.5 uppercase">Sec</div>
                </div>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex items-center gap-2 pt-0.5">
              <button
                type="button"
                onClick={onOpenScanner}
                className="flex-1 inline-flex items-center justify-center gap-1.5 py-2.5 px-3 rounded-xl bg-gradient-to-r from-brand-gold to-amber-400 hover:from-amber-400 hover:to-brand-gold text-brand-navy font-bold text-xs shadow-md transition-all cursor-pointer"
              >
                <QrCode className="w-4 h-4" />
                <span>Apply &amp; Join Batch</span>
              </button>

              <button
                type="button"
                onClick={handleViewCourse}
                className="inline-flex items-center justify-center gap-1 py-2.5 px-3 rounded-xl border border-brand-border bg-white hover:bg-brand-bgAlt text-brand-navy font-semibold text-xs transition-colors"
                title="See in Courses section"
              >
                <span>Details</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        </div>
      ) : (
        /* Minimized Floating Chat Pill */
        <button
          type="button"
          onClick={() => setIsExpanded(true)}
          className="group inline-flex items-center gap-2.5 pl-3 pr-4 py-2.5 rounded-full bg-brand-navy text-white border-2 border-brand-gold shadow-card-elevated hover:scale-[1.03] transition-transform"
          aria-label="Open New Batch Countdown & Registration"
        >
          <span className="relative flex h-8 w-8 items-center justify-center rounded-full bg-brand-gold text-brand-navy">
            <MessageSquare className="w-4 h-4" />
            <span className="absolute -top-0.5 -right-0.5 w-2.5 h-2.5 rounded-full bg-emerald-400 animate-ping" />
            <span className="absolute -top-0.5 -right-0.5 w-2.5 h-2.5 rounded-full bg-emerald-400" />
          </span>
          <div className="text-left leading-tight">
            <div className="text-xs font-bold text-white group-hover:text-brand-gold transition-colors">
              New Batch · AI Finance L2
            </div>
            <div className="text-[11px] text-brand-gold font-semibold">
              {timeLeft.days}d {pad2(timeLeft.hours)}h {pad2(timeLeft.minutes)}m left
            </div>
          </div>
        </button>
      )}
    </div>
  );
};
