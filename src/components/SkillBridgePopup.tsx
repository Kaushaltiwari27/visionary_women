import React, { useEffect, useState } from 'react';
import { BadgePercent, ExternalLink, Sparkles, X } from 'lucide-react';

const SKILLBRIDGE_URL = 'https://untitled-ssqjogx.gamma.site/';
const INITIAL_DELAY_MS = 10000;
const LOOP_DELAY_MS = 40000;

export const SkillBridgePopup: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [hasShownInitial, setHasShownInitial] = useState(false);

  useEffect(() => {
    const timer = window.setTimeout(() => {
      setIsOpen(true);
      setHasShownInitial(true);
    }, INITIAL_DELAY_MS);

    return () => window.clearTimeout(timer);
  }, []);

  useEffect(() => {
    if (!hasShownInitial || isOpen) return;

    const loopTimer = window.setTimeout(() => {
      setIsOpen(true);
    }, LOOP_DELAY_MS);

    return () => window.clearTimeout(loopTimer);
  }, [hasShownInitial, isOpen]);

  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setIsOpen(false);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen]);

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-brand-navy/60 backdrop-blur-sm animate-fadeIn"
      role="dialog"
      aria-modal="true"
      aria-labelledby="skillbridge-popup-title"
      onClick={() => setIsOpen(false)}
    >
      <div
        className="relative w-full max-w-md rounded-2xl bg-gradient-to-br from-brand-navy via-[#1d3a6e] to-brand-navy text-white border-2 border-brand-gold shadow-2xl p-6 sm:p-7"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Close (Cut) Button */}
        <button
          type="button"
          onClick={() => setIsOpen(false)}
          aria-label="Close discount popup"
          className="absolute top-3 right-3 min-w-[48px] min-h-[48px] rounded-full bg-white/10 hover:bg-white/20 text-white/80 hover:text-white flex items-center justify-center transition-colors"
        >
          <X className="w-4 h-4" />
        </button>

        {/* Icon & Badge */}
        <div className="flex items-center gap-3.5 mb-4 pr-8">
          <div className="relative w-12 h-12 rounded-xl bg-gradient-to-br from-brand-gold to-amber-400 text-brand-navy flex items-center justify-center flex-shrink-0 shadow-md">
            <BadgePercent className="w-6 h-6 stroke-[2.25]" />
            <span className="absolute -top-1.5 -right-1.5 w-5 h-5 rounded-full bg-emerald-400 text-brand-navy flex items-center justify-center shadow-sm">
              <Sparkles className="w-3 h-3" />
            </span>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <span className="text-sm font-bold text-brand-gold">
              SkillBridge Membership
            </span>
            <span className="px-2.5 py-0.5 rounded-full bg-emerald-400 text-brand-navy text-[11px] font-extrabold uppercase tracking-wider shadow-sm">
              50% OFF
            </span>
          </div>
        </div>

        {/* Title & Copy */}
        <h2
          id="skillbridge-popup-title"
          className="text-xl sm:text-2xl font-bold text-white leading-snug"
        >
          Do you want 50% discount?
        </h2>
        <p className="text-sm text-white/80 mt-2 leading-relaxed">
          Click below to explore SkillBridge Membership — get 50% OFF on eligible courses plus 30-day recordings.
        </p>

        {/* Actions */}
        <div className="mt-6 flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
          <a
            href={SKILLBRIDGE_URL}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => setIsOpen(false)}
            className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-gradient-to-r from-brand-gold to-amber-400 hover:from-amber-400 hover:to-brand-gold text-brand-navy font-bold text-sm shadow-lg hover:shadow-xl transition-all duration-200 flex-1"
          >
            <span>Click Here for 50% OFF</span>
            <ExternalLink className="w-4 h-4" />
          </a>

          <button
            type="button"
            onClick={() => setIsOpen(false)}
            className="px-4 py-3 rounded-xl border border-white/20 text-white/80 hover:text-white hover:bg-white/10 text-sm font-medium transition-colors"
          >
            No, thanks
          </button>
        </div>
      </div>
    </div>
  );
};
