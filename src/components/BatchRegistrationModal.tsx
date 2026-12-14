import React, { useEffect, useState } from 'react';
import {
  X,
  QrCode,
  Calendar,
  Clock,
  Users,
  BadgePercent,
  Sparkles,
  Image as ImageIcon,
  MessageCircle,
} from 'lucide-react';

interface BatchRegistrationModalProps {
  isOpen: boolean;
  onClose: () => void;
  onOpenContact?: (mode?: string, serviceTitle?: string) => void;
}

export const BatchRegistrationModal: React.FC<BatchRegistrationModalProps> = ({
  isOpen,
  onClose,
  onOpenContact,
}) => {
  const [showPoster, setShowPoster] = useState(false);

  useEffect(() => {
    if (!isOpen) {
      setShowPoster(false);
      return;
    }

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-brand-navy/65 backdrop-blur-sm animate-fadeIn"
      role="dialog"
      aria-modal="true"
      aria-labelledby="batch-qr-modal-title"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-lg max-h-[92vh] overflow-y-auto rounded-2xl bg-white text-brand-text border border-brand-border shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top Navy Header */}
        <div className="bg-gradient-to-r from-brand-navy via-[#1d3a6e] to-brand-navy text-white px-5 py-4 sm:px-6 sm:py-5 rounded-t-2xl relative">
          <button
            type="button"
            onClick={onClose}
            aria-label="Close registration scanner"
            className="absolute top-3.5 right-3.5 min-w-[40px] min-h-[40px] rounded-full bg-white/10 hover:bg-white/20 text-white flex items-center justify-center transition-colors"
          >
            <X className="w-4 h-4" />
          </button>

          <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-brand-gold/20 border border-brand-gold/40 text-brand-gold text-[11px] font-bold uppercase tracking-wider mb-2">
            <Sparkles className="w-3 h-3" />
            <span>Registrations Open · New Batch</span>
          </div>
          <h2
            id="batch-qr-modal-title"
            className="text-lg sm:text-xl font-bold text-white pr-8 leading-snug"
          >
            AI for Finance Professionals — Level 2
          </h2>
          <p className="text-xs sm:text-sm text-white/80 mt-1">
            Scan the QR code below to pay &amp; fill the registration form to join the batch.
          </p>
        </div>

        {/* Body */}
        <div className="p-5 sm:p-6 space-y-5">
          {showPoster ? (
            <div className="space-y-3">
              <div className="rounded-xl overflow-hidden border border-brand-border bg-brand-bgAlt">
                <img
                  src="/assets/ai-finance-level2-poster.jpg"
                  alt="AI for Finance Professionals Level 2 Course Poster"
                  className="w-full h-auto max-h-[55vh] object-contain mx-auto"
                />
              </div>
              <button
                type="button"
                onClick={() => setShowPoster(false)}
                className="w-full inline-flex items-center justify-center gap-2 py-2.5 px-4 rounded-xl bg-brand-navy text-white text-xs sm:text-sm font-semibold hover:bg-brand-navy/90 transition-colors"
              >
                <QrCode className="w-4 h-4 text-brand-gold" />
                <span>Back to Registration QR Scanner</span>
              </button>
            </div>
          ) : (
            <>
              {/* QR Scanner Card */}
              <div className="flex flex-col items-center text-center bg-brand-bgAlt rounded-2xl p-5 border border-brand-border">
                <span className="text-xs font-extrabold uppercase tracking-[0.14em] text-brand-navy mb-3">
                  Scan to Register · Pay &amp; Fill Form
                </span>
                <div className="bg-white p-3.5 rounded-2xl shadow-card border-2 border-brand-gold/60">
                  <img
                    src="/assets/ai-finance-level2-qr.png"
                    alt="QR Code Scanner to Pay and Fill Registration Form for AI for Finance Professionals Level 2"
                    className="w-48 h-48 sm:w-52 sm:h-52 object-contain"
                  />
                </div>
                <p className="text-xs text-brand-muted mt-3 font-medium">
                  Scan with your phone camera or any UPI / QR scanner app
                </p>

                <button
                  type="button"
                  onClick={() => setShowPoster(true)}
                  className="mt-3 inline-flex items-center gap-1.5 text-xs font-semibold text-brand-navy hover:text-brand-goldText underline underline-offset-4 transition-colors"
                >
                  <ImageIcon className="w-3.5 h-3.5" />
                  <span>View Full Course Poster</span>
                </button>
              </div>

              {/* Quick Batch Details */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-xs">
                <div className="flex items-start gap-2.5 p-3 rounded-xl bg-brand-bgAlt border border-brand-border/60">
                  <Calendar className="w-4 h-4 text-brand-gold flex-shrink-0 mt-0.5" />
                  <div>
                    <div className="font-bold text-brand-navy">Batch Dates</div>
                    <div className="text-brand-muted mt-0.5">
                      Dec 21, 22, 23, 28 &amp; 29, 2026
                    </div>
                  </div>
                </div>
                <div className="flex items-start gap-2.5 p-3 rounded-xl bg-brand-bgAlt border border-brand-border/60">
                  <Clock className="w-4 h-4 text-brand-gold flex-shrink-0 mt-0.5" />
                  <div>
                    <div className="font-bold text-brand-navy">Timings &amp; Seats</div>
                    <div className="text-brand-muted mt-0.5">
                      8:00 – 10:00 PM · Max 15 seats
                    </div>
                  </div>
                </div>
              </div>

              {/* Fee & Member Offers */}
              <div className="rounded-xl border border-emerald-200 bg-emerald-50/70 p-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                <div className="flex items-center gap-2.5">
                  <BadgePercent className="w-5 h-5 text-emerald-700 flex-shrink-0" />
                  <div className="text-xs">
                    <span className="font-bold text-brand-navy text-sm">Course Fee: ₹1,099/-</span>
                    <div className="text-emerald-800 font-medium mt-0.5">
                      50% OFF SkillBridge Members · 25% OFF Wing Members
                    </div>
                  </div>
                </div>
                <div className="inline-flex items-center gap-1 text-[11px] font-bold text-brand-navy bg-white px-2.5 py-1 rounded-full border border-emerald-200 self-start sm:self-center">
                  <Users className="w-3.5 h-3.5 text-brand-gold" />
                  <span>15 Seats Only</span>
                </div>
              </div>
            </>
          )}

          {/* Footer Actions */}
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-2.5 pt-2 border-t border-brand-border">
            <a
              href="https://wa.me/919408967987?text=Hello!%20I%20want%20to%20join%20the%20AI%20for%20Finance%20Professionals%20Level%202%20batch."
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl border border-brand-border text-xs font-semibold text-brand-navy hover:bg-brand-bgAlt transition-colors"
            >
              <MessageCircle className="w-4 h-4 text-[#25D366]" />
              <span>Need Help? WhatsApp Us</span>
            </a>

            {onOpenContact && (
              <button
                type="button"
                onClick={() => {
                  onClose();
                  onOpenContact('course', 'AI for Finance Professionals — Level 2');
                }}
                className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-brand-navy text-white text-xs font-semibold hover:bg-brand-navy/90 transition-colors"
              >
                <span>Or Enquire via Form</span>
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
