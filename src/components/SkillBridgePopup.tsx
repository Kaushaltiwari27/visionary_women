import React, { useEffect, useState } from 'react';
import { createPortal } from 'react-dom';
import { ArrowRight, Download, ExternalLink, FileText, X } from 'lucide-react';
import { SkillBridgeLogo } from './SkillBridgeLogo';

const POPUP_DELAY_MS = 10000;
const SKILLBRIDGE_BROCHURE_PDF = '/assets/skillbridge-network-brochure.pdf';

interface SkillBridgePopupProps {
  onOpenEnrollment: () => void;
}

export const SkillBridgePopup: React.FC<SkillBridgePopupProps> = ({ onOpenEnrollment }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [isBrochureOpen, setIsBrochureOpen] = useState(false);

  useEffect(() => {
    const timer = window.setTimeout(() => {
      setIsOpen(true);
    }, POPUP_DELAY_MS);

    return () => window.clearTimeout(timer);
  }, []);

  useEffect(() => {
    if (!isOpen && !isBrochureOpen) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        if (isBrochureOpen) {
          setIsBrochureOpen(false);
        } else {
          setIsOpen(false);
        }
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, isBrochureOpen]);

  return (
    <>
      {isOpen && (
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
              className="absolute top-3 right-3 min-w-[44px] min-h-[44px] rounded-full bg-white/10 hover:bg-white/20 text-white/80 hover:text-white flex items-center justify-center transition-colors"
            >
              <X className="w-4 h-4" />
            </button>

            {/* Logo & Badge */}
            <div className="flex items-center gap-3.5 mb-4 pr-10">
              <SkillBridgeLogo className="w-12 h-12" />
              <div className="flex flex-wrap items-center gap-2">
                <div>
                  <span className="text-sm font-bold text-brand-gold block leading-tight">
                    SkillBridge Network
                  </span>
                  <span className="text-[11px] text-white/70">Membership Program</span>
                </div>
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
              Get <span className="font-bold text-brand-gold">SkillBridge Membership till March 2027</span> for only{' '}
              <span className="font-bold text-white">₹2,360/- (including GST)</span> — unlock 50% OFF on eligible courses plus 30-day recordings.
            </p>

            {/* Responsive Aligned Actions */}
            <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-3">
              <button
                type="button"
                onClick={() => {
                  setIsOpen(false);
                  onOpenEnrollment();
                }}
                className="inline-flex items-center justify-center gap-2 px-4 py-3 rounded-xl bg-gradient-to-r from-brand-gold to-amber-400 hover:from-amber-400 hover:to-brand-gold text-brand-navy font-bold text-sm shadow-lg hover:shadow-xl transition-all duration-200 min-h-[46px] whitespace-nowrap"
              >
                <span>Click Here for 50% OFF</span>
                <ArrowRight className="w-4 h-4 flex-shrink-0" />
              </button>

              <button
                type="button"
                onClick={() => {
                  setIsOpen(false);
                  setIsBrochureOpen(true);
                }}
                className="inline-flex items-center justify-center gap-2 px-4 py-3 rounded-xl border border-white/25 bg-white/10 hover:bg-white/20 text-white font-semibold text-sm transition-colors min-h-[46px] whitespace-nowrap"
              >
                <FileText className="w-4 h-4 text-brand-gold flex-shrink-0" />
                <span>Program Brochure</span>
              </button>
            </div>
          </div>
        </div>
      )}

      {/* SkillBridge Program Brochure PDF Viewer & Download Modal */}
      {isBrochureOpen &&
        createPortal(
          <div
            className="fixed inset-0 z-[110] flex items-center justify-center p-2.5 sm:p-5 bg-brand-navy/75 backdrop-blur-md animate-fadeIn"
            role="dialog"
            aria-modal="true"
            aria-labelledby="skillbridge-brochure-title"
            onClick={() => setIsBrochureOpen(false)}
          >
            <div
              className="relative w-full max-w-4xl h-[90vh] rounded-2xl bg-white text-brand-text border border-brand-border shadow-2xl flex flex-col overflow-hidden"
              onClick={(e) => e.stopPropagation()}
            >
              {/* Top Bar */}
              <div className="flex flex-wrap items-center justify-between gap-3 px-4 sm:px-6 py-3.5 bg-navy-gradient text-white border-b-2 border-brand-gold flex-shrink-0">
                <div className="flex items-center gap-3 min-w-0">
                  <SkillBridgeLogo className="w-9 h-9" />
                  <div className="min-w-0">
                    <h3
                      id="skillbridge-brochure-title"
                      className="text-sm sm:text-base font-bold text-white truncate"
                    >
                      SkillBridge Network — Program Brochure
                    </h3>
                    <p className="text-[11px] text-white/75 truncate">
                      Read online or download the official brochure PDF
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-2 flex-wrap">
                  <a
                    href={SKILLBRIDGE_BROCHURE_PDF}
                    download="SkillBridge_Network_Brochure.pdf"
                    className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg bg-white/15 hover:bg-white/25 text-white text-xs font-semibold transition-colors"
                  >
                    <Download className="w-3.5 h-3.5 text-brand-gold" />
                    <span>Download PDF</span>
                  </a>
                  <a
                    href={SKILLBRIDGE_BROCHURE_PDF}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hidden sm:inline-flex items-center gap-1.5 px-3 py-2 rounded-lg border border-white/20 hover:bg-white/10 text-white text-xs font-semibold transition-colors"
                  >
                    <ExternalLink className="w-3.5 h-3.5" />
                    <span>Open Tab</span>
                  </a>
                  <button
                    type="button"
                    onClick={() => {
                      setIsBrochureOpen(false);
                      onOpenEnrollment();
                    }}
                    className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-brand-gold hover:bg-amber-400 text-brand-navy text-xs font-bold transition-colors"
                  >
                    <span>Enroll (50% OFF)</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                  <button
                    type="button"
                    onClick={() => setIsBrochureOpen(false)}
                    aria-label="Close brochure viewer"
                    className="w-8 h-8 rounded-full bg-white/10 hover:bg-white/20 text-white flex items-center justify-center transition-colors"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>
              </div>

              {/* PDF Viewer Body */}
              <div className="flex-1 bg-slate-100 relative min-h-0">
                <iframe
                  src={`${SKILLBRIDGE_BROCHURE_PDF}#view=FitH`}
                  title="SkillBridge Network Program Brochure PDF"
                  className="w-full h-full border-0"
                />
              </div>

              {/* Mobile-friendly Bottom Bar */}
              <div className="sm:hidden px-4 py-3 bg-white border-t border-brand-border flex items-center justify-between gap-2 flex-shrink-0">
                <a
                  href={SKILLBRIDGE_BROCHURE_PDF}
                  download="SkillBridge_Network_Brochure.pdf"
                  className="flex-1 inline-flex items-center justify-center gap-1.5 px-3 py-2.5 rounded-xl bg-brand-navy text-white text-xs font-semibold"
                >
                  <Download className="w-3.5 h-3.5" />
                  <span>Download PDF</span>
                </a>
                <a
                  href={SKILLBRIDGE_BROCHURE_PDF}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 inline-flex items-center justify-center gap-1.5 px-3 py-2.5 rounded-xl border border-brand-border text-brand-navy text-xs font-semibold"
                >
                  <ExternalLink className="w-3.5 h-3.5" />
                  <span>Open PDF</span>
                </a>
              </div>
            </div>
          </div>,
          document.body
        )}
    </>
  );
};
