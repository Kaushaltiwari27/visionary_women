import React, { useEffect, useMemo, useState } from 'react';
import { createPortal } from 'react-dom';
import {
  X,
  CreditCard,
  CheckCircle2,
  Loader2,
  ShieldCheck,
  Mail,
  FileText,
  AlertCircle,
  ArrowRight,
  ArrowLeft,
  QrCode,
  Smartphone,
  MapPin,
  User,
  Phone,
  GraduationCap,
  Building2,
  Clock,
  Monitor,
  Video,
  BadgePercent,
  Lock,
  KeyRound,
  Globe,
  Receipt,
} from 'lucide-react';
import { CourseItem } from '../data/courses';

const WHATSAPP_COUNTRY_CODES = [
  { code: '+91', label: 'IN +91' },
  { code: '+1', label: 'US/CA +1' },
  { code: '+44', label: 'UK +44' },
  { code: '+971', label: 'UAE +971' },
  { code: '+65', label: 'SG +65' },
  { code: '+61', label: 'AU +61' },
  { code: '+49', label: 'DE +49' },
  { code: '+33', label: 'FR +33' },
  { code: '+31', label: 'NL +31' },
  { code: '+41', label: 'CH +41' },
  { code: '+966', label: 'SA +966' },
  { code: '+974', label: 'QA +974' },
  { code: '+965', label: 'KW +965' },
  { code: '+968', label: 'OM +968' },
  { code: '+973', label: 'BH +973' },
  { code: '+60', label: 'MY +60' },
  { code: '+81', label: 'JP +81' },
  { code: '+64', label: 'NZ +64' },
  { code: '+353', label: 'IE +353' },
  { code: '+27', label: 'ZA +27' },
  { code: '+852', label: 'HK +852' },
  { code: '+39', label: 'IT +39' },
  { code: '+34', label: 'ES +34' },
  { code: '+46', label: 'SE +46' },
  { code: '+47', label: 'NO +47' },
  { code: '+45', label: 'DK +45' },
  { code: '+358', label: 'FI +358' },
  { code: '+32', label: 'BE +32' },
  { code: '+43', label: 'AT +43' },
  { code: '+48', label: 'PL +48' },
  { code: '+351', label: 'PT +351' },
  { code: '+972', label: 'IL +972' },
  { code: '+82', label: 'KR +82' },
  { code: '+66', label: 'TH +66' },
  { code: '+62', label: 'ID +62' },
  { code: '+63', label: 'PH +63' },
  { code: '+84', label: 'VN +84' },
  { code: '+880', label: 'BD +880' },
  { code: '+94', label: 'LK +94' },
  { code: '+977', label: 'NP +977' },
  { code: '+254', label: 'KE +254' },
  { code: '+234', label: 'NG +234' },
  { code: '+55', label: 'BR +55' },
  { code: '+52', label: 'MX +52' },
];

const COUNTRIES = [
  'India',
  'United States',
  'United Kingdom',
  'United Arab Emirates',
  'Singapore',
  'Australia',
  'Canada',
  'Germany',
  'France',
  'Netherlands',
  'Switzerland',
  'Saudi Arabia',
  'Qatar',
  'Malaysia',
  'New Zealand',
  'Ireland',
  'Japan',
  'Other',
];

interface RazorpaySuccessResponse {
  razorpay_order_id: string;
  razorpay_payment_id: string;
  razorpay_signature: string;
}

interface RazorpayOptions {
  key: string;
  amount: number;
  currency: string;
  name: string;
  description: string;
  image?: string;
  order_id: string;
  prefill: {
    name: string;
    email: string;
    contact: string;
  };
  theme: {
    color: string;
  };
  handler: (response: RazorpaySuccessResponse) => void;
  modal?: {
    ondismiss?: () => void;
  };
}

declare global {
  interface Window {
    Razorpay?: new (options: RazorpayOptions) => {
      open: () => void;
    };
  }
}

interface BasePlan {
  id: string;
  label: string;
  amountInr: number;
}

function loadRazorpayScript(): Promise<boolean> {
  if (window.Razorpay) return Promise.resolve(true);

  return new Promise((resolve) => {
    const existing = document.querySelector<HTMLScriptElement>(
      'script[src="https://checkout.razorpay.com/v1/checkout.js"]'
    );
    if (existing) {
      existing.addEventListener('load', () => resolve(true));
      existing.addEventListener('error', () => resolve(false));
      return;
    }

    const script = document.createElement('script');
    script.src = 'https://checkout.razorpay.com/v1/checkout.js';
    script.async = true;
    script.onload = () => resolve(true);
    script.onerror = () => resolve(false);
    document.body.appendChild(script);
  });
}

function extractBasePlans(course: CourseItem | null): BasePlan[] {
  if (!course) return [];

  const matches = [...course.price.matchAll(/₹\s*([\d,]+)/g)];
  const amounts = matches
    .map((m) => Number(m[1].replace(/,/g, '')))
    .filter((n) => Number.isFinite(n) && n > 0);

  if (amounts.length === 0) {
    return [{ id: 'standard', label: 'Standard Enrollment', amountInr: 1099 }];
  }

  if (amounts.length === 1) {
    return [{ id: 'standard', label: 'Standard Enrollment', amountInr: amounts[0] }];
  }

  return amounts.map((amt, idx) => ({
    id: `level-${idx + 1}`,
    label: `Level ${idx + 1}`,
    amountInr: amt,
  }));
}

interface CoursePaymentModalProps {
  isOpen: boolean;
  course: CourseItem | null;
  onClose: () => void;
}

export const CoursePaymentModal: React.FC<CoursePaymentModalProps> = ({
  isOpen,
  course,
  onClose,
}) => {
  const basePlans = useMemo(() => extractBasePlans(course), [course]);
  const supportsMemberOffers = Boolean(
    course?.priceNote?.toLowerCase().includes('50% off') ||
      course?.priceNote?.toLowerCase().includes('wing')
  );

  const [step, setStep] = useState<'details' | 'payment' | 'success'>('details');
  const [selectedPlanId, setSelectedPlanId] = useState<string>('');
  const [memberOffer, setMemberOffer] = useState<'none' | 'skillbridge' | 'wing'>('none');

  // Student Details
  const [studentName, setStudentName] = useState('');
  const [studentEmail, setStudentEmail] = useState('');
  const [whatsappCode, setWhatsappCode] = useState('+91');
  const [studentPhone, setStudentPhone] = useState('');
  const [country, setCountry] = useState('India');
  const [gstin, setGstin] = useState('');
  const [gstStatus, setGstStatus] = useState<
    'idle' | 'loading' | 'fetched' | 'partial' | 'invalid'
  >('idle');
  const [gstMessage, setGstMessage] = useState('');
  const [studentAddress, setStudentAddress] = useState('');
  const [pinCode, setPinCode] = useState('');
  const [pinLookupStatus, setPinLookupStatus] = useState<
    'idle' | 'loading' | 'found' | 'not_found'
  >('idle');
  const [cityState, setCityState] = useState('');
  const [qualification, setQualification] = useState('');
  const [organization, setOrganization] = useState('');

  // Member Promo Verification (SkillBridge SB50 / Wing Member WM25)
  const [promoCode, setPromoCode] = useState('');
  const [promoVerified, setPromoVerified] = useState(false);
  const [verifyingCode, setVerifyingCode] = useState(false);
  const [codeError, setCodeError] = useState('');

  const [status, setStatus] = useState<'idle' | 'processing' | 'verifying'>('idle');
  const [errorMsg, setErrorMsg] = useState('');
  const [receiptInfo, setReceiptInfo] = useState<{
    invoiceNumber: string;
    paymentId: string;
    amountInr: number;
  } | null>(null);

  useEffect(() => {
    if (isOpen && basePlans.length > 0) {
      setSelectedPlanId(basePlans[0].id);
      setMemberOffer('none');
      setStep('details');
      setPromoCode('');
      setPromoVerified(false);
      setCodeError('');
      setStatus('idle');
      setErrorMsg('');
      setReceiptInfo(null);
    }
  }, [isOpen, basePlans]);

  useEffect(() => {
    if (country !== 'India') {
      setPinLookupStatus('idle');
      return;
    }
    const cleanedPin = pinCode.trim();
    if (!/^\d{6}$/.test(cleanedPin)) {
      setPinLookupStatus('idle');
      return;
    }

    const controller = new AbortController();
    setPinLookupStatus('loading');

    fetch(`https://api.postalpincode.in/pincode/${cleanedPin}`, {
      signal: controller.signal,
    })
      .then((res) => res.json())
      .then((data) => {
        const entry = Array.isArray(data) ? data[0] : null;
        const postOffice =
          entry?.Status === 'Success' && Array.isArray(entry.PostOffice)
            ? entry.PostOffice[0]
            : null;
        if (postOffice) {
          const city = postOffice.District || postOffice.Block || postOffice.Name || '';
          const state = postOffice.State || '';
          const formatted = [city, state].filter(Boolean).join(', ');
          if (formatted) {
            setCityState(formatted);
            setPinLookupStatus('found');
            return;
          }
        }
        setPinLookupStatus('not_found');
      })
      .catch((err) => {
        if (err?.name !== 'AbortError') {
          setPinLookupStatus('not_found');
        }
      });

    return () => controller.abort();
  }, [pinCode]);

  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && status === 'idle') {
        onClose();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen, status, onClose]);

  if (!isOpen || !course) return null;

  const activePlan = basePlans.find((p) => p.id === selectedPlanId) || basePlans[0];
  const originalInr = activePlan.amountInr;
  const discountRate =
    memberOffer === 'skillbridge' ? 0.5 : memberOffer === 'wing' ? 0.25 : 0;
  const finalInr =
    discountRate > 0 ? Math.ceil(originalInr * (1 - discountRate)) : originalInr;
  const tierId = memberOffer === 'none' ? activePlan.id : memberOffer;
  const tierLabel =
    memberOffer === 'skillbridge'
      ? `${activePlan.label} · SkillBridge (50% OFF)`
      : memberOffer === 'wing'
        ? `${activePlan.label} · Wing Member (25% OFF)`
        : activePlan.label;

  const verifyMemberPromoCode = async (): Promise<boolean> => {
    if (memberOffer === 'none') return true;
    const trimmed = promoCode.trim();
    if (!trimmed) {
      setCodeError(
        memberOffer === 'wing'
          ? 'Please enter your Wing Member promo code.'
          : 'Please enter your SkillBridge promo code.'
      );
      setPromoVerified(false);
      return false;
    }

    setVerifyingCode(true);
    setCodeError('');
    try {
      const res = await fetch('/api/verify-skillbridge', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ code: trimmed, offerType: memberOffer }),
      });
      const data = await res.json();
      if (!res.ok || !data.valid) {
        setPromoVerified(false);
        setCodeError(data.error || 'Invalid promo code.');
        return false;
      }
      setPromoVerified(true);
      setCodeError('');
      return true;
    } catch {
      setPromoVerified(false);
      setCodeError('Unable to verify code right now. Please try again.');
      return false;
    } finally {
      setVerifyingCode(false);
    }
  };

  const handleGstLookup = async (valueToCheck?: string) => {
    const code = (valueToCheck ?? gstin).trim().toUpperCase();
    if (!code) {
      setGstStatus('idle');
      setGstMessage('');
      return;
    }

    setGstStatus('loading');
    setGstMessage('');
    try {
      const res = await fetch('/api/gst-lookup', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ gstin: code }),
      });
      const data = await res.json();
      if (!res.ok || !data.valid) {
        setGstStatus('invalid');
        setGstMessage(data.error || 'Invalid GSTIN.');
        return;
      }

      if (data.autoFetched) {
        if (data.firmName) setOrganization(data.firmName);
        if (data.address) setStudentAddress(data.address);
        if (data.cityState) setCityState(data.cityState);
        if (data.pinCode) setPinCode(data.pinCode);
        setCountry('India');
        setGstStatus('fetched');
        setGstMessage('GST details fetched! You can still edit any field below.');
      } else {
        if (data.cityState && !cityState.trim()) setCityState(data.cityState);
        setGstStatus('partial');
        setGstMessage(
          data.message || 'GSTIN format verified. Please fill Firm Name & Address below.'
        );
      }
    } catch {
      setGstStatus('partial');
      setGstMessage('Could not auto-fetch GST details right now. Please enter details manually.');
    }
  };

  const fullWhatsappNumber = `${whatsappCode} ${studentPhone.trim()}`.trim();

  const handleContinueToPayment = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg('');

    const pinValid =
      country === 'India' ? /^\d{6}$/.test(pinCode.trim()) : pinCode.trim().length >= 3;

    if (
      !studentName.trim() ||
      !studentEmail.trim() ||
      !studentPhone.trim() ||
      !studentAddress.trim() ||
      !pinValid ||
      !cityState.trim() ||
      !qualification.trim()
    ) {
      setErrorMsg(
        country === 'India'
          ? 'Please complete all required (*) fields including a valid 6-digit PIN code.'
          : 'Please complete all required (*) fields including Postal/ZIP code.'
      );
      return;
    }

    if (memberOffer !== 'none' && !promoVerified) {
      const ok = await verifyMemberPromoCode();
      if (!ok) {
        setErrorMsg('Please verify your member code or select Standard Enrollment.');
        return;
      }
    }

    setStep('payment');
  };

  const handlePayWithRazorpay = async () => {
    setErrorMsg('');
    setStatus('processing');

    try {
      const sdkLoaded = await loadRazorpayScript();
      if (!sdkLoaded || !window.Razorpay) {
        throw new Error('Could not load Razorpay Checkout. Please check your internet connection.');
      }

      const orderRes = await fetch('/api/create-order', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          courseId: course.id,
          courseTitle: course.title,
          tierId,
          tierLabel,
          promoCode: memberOffer !== 'none' ? promoCode.trim() : '',
          amountInr: finalInr,
          studentName: studentName.trim(),
          studentEmail: studentEmail.trim(),
          studentPhone: fullWhatsappNumber,
          studentAddress: studentAddress.trim(),
          pinCode: pinCode.trim(),
          cityState: cityState.trim(),
          country,
          gstin: gstin.trim().toUpperCase(),
          qualification: qualification.trim(),
          organization: organization.trim(),
        }),
      });

      const orderData = await orderRes.json();
      if (!orderRes.ok) {
        throw new Error(orderData.error || 'Failed to initiate payment order.');
      }

      const rzp = new window.Razorpay({
        key: orderData.keyId || import.meta.env.VITE_RAZORPAY_KEY_ID,
        amount: orderData.amount,
        currency: orderData.currency || 'INR',
        name: 'Visionary Women™',
        description: `${course.title} (${tierLabel})`,
        image: '/assets/vw-logo-tm.png',
        order_id: orderData.orderId,
        prefill: {
          name: studentName.trim(),
          email: studentEmail.trim(),
          contact: fullWhatsappNumber,
        },
        theme: {
          color: '#172D55',
        },
        modal: {
          ondismiss: () => {
            setStatus('idle');
          },
        },
        handler: async (response: RazorpaySuccessResponse) => {
          setStatus('verifying');
          try {
            const verifyRes = await fetch('/api/verify-payment', {
              method: 'POST',
              headers: { 'Content-Type': 'application/json' },
              body: JSON.stringify({
                ...response,
                studentName: studentName.trim(),
                studentEmail: studentEmail.trim(),
                studentPhone: fullWhatsappNumber,
                studentAddress: studentAddress.trim(),
                pinCode: pinCode.trim(),
                cityState: cityState.trim(),
                country,
                gstin: gstin.trim().toUpperCase(),
                qualification: qualification.trim(),
                organization: organization.trim(),
                courseTitle: course.title,
                tierLabel,
              }),
            });

            const verifyData = await verifyRes.json();
            if (!verifyRes.ok) {
              throw new Error(verifyData.error || 'Payment verification failed.');
            }

            setReceiptInfo({
              invoiceNumber: verifyData.invoiceNumber,
              paymentId: verifyData.paymentId,
              amountInr: verifyData.amountInr,
            });
            setStatus('idle');
            setStep('success');
          } catch (err) {
            setErrorMsg(
              err instanceof Error
                ? err.message
                : 'Payment received, but receipt dispatch had an error. Please contact support with your payment ID.'
            );
            setStatus('idle');
          }
        },
      });

      rzp.open();
    } catch (err) {
      setErrorMsg(err instanceof Error ? err.message : 'Something went wrong.');
      setStatus('idle');
    }
  };

  const inputBase =
    'w-full pl-9 pr-3.5 py-2 rounded-xl border border-brand-border bg-white text-sm text-brand-text placeholder:text-brand-muted/55 focus:outline-none focus:ring-2 focus:ring-brand-navy/20 focus:border-brand-navy transition-all';
  const labelBase = 'block text-xs font-semibold text-brand-text mb-1';

  return createPortal(
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center p-2.5 sm:p-4 bg-brand-navy/70 backdrop-blur-md animate-fadeIn"
      role="dialog"
      aria-modal="true"
      aria-labelledby="course-payment-modal-title"
      onClick={() => {
        if (status === 'idle') onClose();
      }}
    >
      <div
        className="relative w-full max-w-xl lg:max-w-5xl max-h-[90vh] rounded-2xl bg-white text-brand-text border border-brand-border shadow-card-elevated flex flex-col lg:flex-row overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Close Button */}
        <button
          type="button"
          onClick={onClose}
          disabled={status !== 'idle'}
          aria-label="Close enrollment modal"
          className="absolute top-3 right-3 z-30 w-9 h-9 rounded-full bg-white/95 lg:bg-brand-bgAlt hover:bg-brand-border text-brand-navy flex items-center justify-center shadow-sm transition-colors disabled:opacity-50"
        >
          <X className="w-4 h-4" />
        </button>

        {/* COMPACT HEADER (below lg, never clips) */}
        <div className="lg:hidden flex-shrink-0 bg-navy-gradient text-white px-5 py-4 pr-14 border-b-2 border-brand-gold">
          <div className="flex items-center justify-between gap-3">
            <div className="flex items-center gap-3 min-w-0">
              <img
                src="/assets/vw-logo-tm.webp"
                alt="Visionary Women"
                className="w-9 h-9 rounded-lg bg-white p-0.5 object-contain flex-shrink-0"
              />
              <div className="min-w-0">
                <div className="text-[10px] font-bold tracking-wider uppercase text-brand-gold">
                  Visionary Women™ · Enrollment
                </div>
                <h2 className="text-sm sm:text-base font-bold text-white truncate">
                  {course.title}
                </h2>
              </div>
            </div>
            <div className="text-right flex-shrink-0 bg-white/10 px-3 py-1.5 rounded-xl border border-white/15">
              <div className="text-[10px] text-white/75 uppercase">Payable</div>
              <div className="text-sm sm:text-base font-extrabold text-brand-gold">
                ₹{finalInr.toLocaleString('en-IN')}
              </div>
            </div>
          </div>
        </div>

        {/* DESKTOP LEFT SIDEBAR (lg+) */}
        <aside className="hidden lg:flex lg:w-[35%] lg:flex-shrink-0 bg-navy-gradient text-white p-6 flex-col justify-between relative overflow-hidden">
          <div className="absolute -bottom-16 -right-16 w-48 h-48 rounded-full bg-brand-gold/10 pointer-events-none" />

          <div className="space-y-5 relative z-10">
            <div className="flex items-center gap-2.5">
              <img
                src="/assets/vw-logo-tm.webp"
                alt="Visionary Women"
                className="w-9 h-9 rounded-lg bg-white p-0.5 object-contain"
              />
              <div>
                <div className="text-xs font-bold tracking-wider uppercase text-brand-gold">
                  Visionary Women™
                </div>
                <div className="text-[11px] text-white/70">Official Course Enrollment</div>
              </div>
            </div>

            <div className="space-y-2.5 pt-3 border-t border-white/10">
              {course.badge && (
                <span className="inline-block px-2.5 py-0.5 rounded-full bg-brand-gold/20 border border-brand-gold/40 text-brand-gold text-[10px] font-bold uppercase tracking-wider">
                  {course.badge}
                </span>
              )}
              <h2
                id="course-payment-modal-title"
                className="text-lg font-bold leading-snug text-white"
              >
                {course.title}
              </h2>
              <div className="space-y-1.5 text-xs text-white/80">
                <div className="flex items-center gap-2">
                  <Clock className="w-3.5 h-3.5 text-brand-gold flex-shrink-0" />
                  <span>{course.duration}</span>
                </div>
                <div className="flex items-center gap-2">
                  <Monitor className="w-3.5 h-3.5 text-brand-gold flex-shrink-0" />
                  <span>{course.mode}</span>
                </div>
                <div className="flex items-center gap-2">
                  <Video className="w-3.5 h-3.5 text-brand-gold flex-shrink-0" />
                  <span>30-Day Recording Access Included</span>
                </div>
              </div>
            </div>

            {/* Fee Breakdown */}
            <div className="rounded-xl bg-white/10 border border-white/15 p-4 space-y-2">
              <div className="flex items-center justify-between text-xs text-white/80">
                <span>Selected Plan</span>
                <span className="font-semibold text-white text-right">{activePlan.label}</span>
              </div>
              {memberOffer !== 'none' && (
                <div className="flex items-center justify-between text-xs">
                  <span className="text-white/80">
                    {memberOffer === 'skillbridge'
                      ? 'SkillBridge (50% OFF)'
                      : 'Wing Member (25% OFF)'}
                  </span>
                  <span className="font-semibold text-emerald-300">
                    -₹{(originalInr - finalInr).toLocaleString('en-IN')}
                  </span>
                </div>
              )}
              <div className="pt-2 border-t border-white/15 flex items-baseline justify-between">
                <span className="text-xs font-semibold uppercase tracking-wider text-white/80">
                  Total Payable
                </span>
                <div className="text-right">
                  {memberOffer !== 'none' && (
                    <span className="text-xs line-through text-white/50 mr-2">
                      ₹{originalInr.toLocaleString('en-IN')}
                    </span>
                  )}
                  <span className="text-2xl font-extrabold text-brand-gold">
                    ₹{finalInr.toLocaleString('en-IN')}
                  </span>
                </div>
              </div>
            </div>
          </div>

          <div className="pt-5 mt-5 border-t border-white/10 space-y-2 text-xs text-white/80 relative z-10">
            <div className="flex items-center gap-2">
              <FileText className="w-3.5 h-3.5 text-brand-gold flex-shrink-0" />
              <span>Instant Visionary Women™ PDF Receipt</span>
            </div>
            <div className="flex items-center gap-2">
              <Lock className="w-3.5 h-3.5 text-brand-gold flex-shrink-0" />
              <span>256-bit Encrypted Razorpay Checkout</span>
            </div>
          </div>
        </aside>

        {/* RIGHT PANEL: Independently Scrollable Workspace */}
        <div className="flex-1 overflow-y-auto p-4 sm:p-5 lg:p-6 bg-white">
          {/* Progress Stepper */}
          <div className="flex items-center gap-2 lg:pr-8 mb-4 pb-3 border-b border-brand-border">
            {[
              { key: 'details', num: 1, label: 'Student Details' },
              { key: 'payment', num: 2, label: 'Payment' },
              { key: 'success', num: 3, label: 'Confirmed' },
            ].map((item, idx) => {
              const stepOrder = { details: 1, payment: 2, success: 3 };
              const currentNum = stepOrder[step];
              const isDone = currentNum > item.num;
              const isActive = currentNum === item.num;

              return (
                <React.Fragment key={item.key}>
                  <div className="flex items-center gap-1.5">
                    <span
                      className={`w-6 h-6 rounded-full text-[11px] font-bold flex items-center justify-center transition-colors ${
                        isDone
                          ? 'bg-emerald-600 text-white'
                          : isActive
                            ? 'bg-brand-navy text-white'
                            : 'bg-brand-bgAlt text-brand-muted border border-brand-border'
                      }`}
                    >
                      {isDone ? '✓' : item.num}
                    </span>
                    <span
                      className={`text-xs font-semibold ${
                        isActive ? 'text-brand-navy' : isDone ? 'text-emerald-700' : 'text-brand-muted'
                      }`}
                    >
                      {item.label}
                    </span>
                  </div>
                  {idx < 2 && <div className="flex-1 h-px bg-brand-border" />}
                </React.Fragment>
              );
            })}
          </div>

          {errorMsg && (
            <div className="mb-4 flex items-start gap-2.5 p-3 rounded-xl bg-red-50 border border-red-200 text-xs sm:text-sm text-red-800">
              <AlertCircle className="w-4 h-4 flex-shrink-0 mt-0.5 text-red-600" />
              <span>{errorMsg}</span>
            </div>
          )}

          {/* STEP 1: STUDENT DETAILS */}
          {step === 'details' && (
            <form onSubmit={handleContinueToPayment} className="space-y-3.5">
              {/* Plan Selector (if multi-level) */}
              {basePlans.length > 1 && (
                <div>
                  <span className="block text-[11px] font-bold uppercase tracking-wider text-brand-muted mb-2">
                    Select Course Level
                  </span>
                  <div className="grid grid-cols-2 gap-2.5">
                    {basePlans.map((plan) => {
                      const selected = selectedPlanId === plan.id;
                      const displayAmt =
                        discountRate > 0
                          ? Math.ceil(plan.amountInr * (1 - discountRate))
                          : plan.amountInr;
                      return (
                        <button
                          key={plan.id}
                          type="button"
                          onClick={() => setSelectedPlanId(plan.id)}
                          className={`p-3 rounded-xl border text-left transition-all ${
                            selected
                              ? 'border-brand-navy bg-brand-navy/[0.03] ring-2 ring-brand-navy/15'
                              : 'border-brand-border hover:border-brand-navy/40 bg-white'
                          }`}
                        >
                          <div className="flex items-center justify-between">
                            <span className="text-xs font-bold text-brand-text">
                              {plan.label}
                            </span>
                            <span
                              className={`w-4 h-4 rounded-full border flex items-center justify-center ${
                                selected
                                  ? 'border-brand-navy bg-brand-navy'
                                  : 'border-brand-borderDark'
                              }`}
                            >
                              {selected && <span className="w-1.5 h-1.5 rounded-full bg-white" />}
                            </span>
                          </div>
                          <div className="mt-1 flex items-baseline gap-1.5">
                            <span className="text-base font-extrabold text-brand-navy">
                              ₹{displayAmt.toLocaleString('en-IN')}
                            </span>
                            {discountRate > 0 && (
                              <span className="text-[11px] line-through text-brand-muted">
                                ₹{plan.amountInr.toLocaleString('en-IN')}
                              </span>
                            )}
                          </div>
                        </button>
                      );
                    })}
                  </div>
                </div>
              )}

              {/* Member Offers: Standard / SkillBridge (50% OFF) / Wing Member (25% OFF) */}
              {supportsMemberOffers && (
                <div className="rounded-xl border border-brand-gold/50 bg-brand-bgAlt p-3 space-y-2">
                  <div className="text-[11px] font-bold uppercase tracking-wider text-brand-navy">
                    Member Discount Offer (Optional)
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                    {[
                      {
                        id: 'none' as const,
                        title: 'Standard',
                        sub: `₹${originalInr.toLocaleString('en-IN')}`,
                        badge: '',
                      },
                      {
                        id: 'skillbridge' as const,
                        title: 'SkillBridge',
                        sub: `₹${Math.ceil(originalInr * 0.5).toLocaleString('en-IN')}`,
                        badge: '50% OFF',
                      },
                      {
                        id: 'wing' as const,
                        title: 'Wing Member',
                        sub: `₹${Math.ceil(originalInr * 0.75).toLocaleString('en-IN')}`,
                        badge: '25% OFF',
                      },
                    ].map((opt) => {
                      const active = memberOffer === opt.id;
                      return (
                        <button
                          key={opt.id}
                          type="button"
                          onClick={() => {
                            setMemberOffer(opt.id);
                            setPromoCode('');
                            setPromoVerified(false);
                            setCodeError('');
                            setErrorMsg('');
                          }}
                          className={`flex flex-col justify-between p-2.5 sm:p-3 rounded-xl border text-left transition-all ${
                            active
                              ? 'border-brand-navy bg-white ring-2 ring-brand-navy/15 shadow-sm'
                              : 'border-brand-border bg-white/70 hover:border-brand-navy/40'
                          }`}
                        >
                          <div className="flex items-center justify-between gap-1.5 w-full">
                            <span className="text-xs font-bold text-brand-navy whitespace-nowrap">
                              {opt.title}
                            </span>
                            {opt.badge && (
                              <span className="inline-flex items-center gap-0.5 px-1.5 py-0.5 rounded-full bg-emerald-100 text-emerald-800 text-[9px] font-extrabold whitespace-nowrap flex-shrink-0">
                                <BadgePercent className="w-2.5 h-2.5 flex-shrink-0" />
                                {opt.badge}
                              </span>
                            )}
                          </div>
                          <div className="text-sm font-extrabold text-brand-text mt-1.5">
                            {opt.sub}
                          </div>
                        </button>
                      );
                    })}
                  </div>

                  {memberOffer !== 'none' && (
                    <div className="pt-2 border-t border-brand-border space-y-1.5">
                      <div className="flex items-center justify-between">
                        <label
                          htmlFor="member-promo-code-input"
                          className="text-xs font-bold text-brand-navy flex items-center gap-1.5"
                        >
                          <KeyRound className="w-3.5 h-3.5 text-brand-goldText" />
                          <span>
                            {memberOffer === 'wing'
                              ? 'Wing Member Code *'
                              : 'SkillBridge Member Code *'}
                          </span>
                        </label>
                        {promoVerified && (
                          <span className="text-[11px] font-bold text-emerald-700 flex items-center gap-1">
                            <CheckCircle2 className="w-3.5 h-3.5" />
                            Verified
                          </span>
                        )}
                      </div>
                      <div className="flex gap-2">
                        <input
                          id="member-promo-code-input"
                          type="text"
                          value={promoCode}
                          onChange={(e) => {
                            setPromoCode(e.target.value.toUpperCase());
                            setPromoVerified(false);
                            setCodeError('');
                          }}
                          onKeyDown={(e) => {
                            if (e.key === 'Enter') {
                              e.preventDefault();
                              verifyMemberPromoCode();
                            }
                          }}
                          placeholder="Type your promo code"
                          className="flex-1 px-3 py-2 rounded-lg border border-brand-border bg-white text-sm font-mono uppercase focus:outline-none focus:ring-2 focus:ring-brand-navy/25"
                        />
                        <button
                          type="button"
                          onClick={verifyMemberPromoCode}
                          disabled={verifyingCode}
                          className="px-4 py-2 rounded-lg bg-brand-navy text-white text-xs font-bold hover:bg-brand-navy/90 transition-colors disabled:opacity-60 whitespace-nowrap"
                        >
                          {verifyingCode ? 'Checking...' : promoVerified ? 'Verified' : 'Verify'}
                        </button>
                      </div>
                      {codeError && (
                        <p className="text-xs font-semibold text-red-700">{codeError}</p>
                      )}
                    </div>
                  )}
                </div>
              )}

              {/* Student Details Form with Clear Top Labels */}
              <div className="space-y-2.5">
                <div>
                  <label htmlFor="pay-student-name" className={labelBase}>
                    Full Name as required in certificate *
                  </label>
                  <div className="relative">
                    <User className="w-4 h-4 text-brand-muted absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                    <input
                      id="pay-student-name"
                      type="text"
                      required
                      value={studentName}
                      onChange={(e) => setStudentName(e.target.value)}
                      placeholder="Priya Sharma"
                      className={inputBase}
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  <div>
                    <label htmlFor="pay-student-email" className={labelBase}>
                      Email Address (for Receipt) *
                    </label>
                    <div className="relative">
                      <Mail className="w-4 h-4 text-brand-muted absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                      <input
                        id="pay-student-email"
                        type="email"
                        required
                        value={studentEmail}
                        onChange={(e) => setStudentEmail(e.target.value)}
                        placeholder="priya@example.com"
                        className={inputBase}
                      />
                    </div>
                  </div>
                  <div>
                    <label htmlFor="pay-student-phone" className={labelBase}>
                      WhatsApp Number *
                    </label>
                    <div className="flex gap-1.5">
                      <select
                        aria-label="WhatsApp country code"
                        value={whatsappCode}
                        onChange={(e) => setWhatsappCode(e.target.value)}
                        className="w-[104px] px-2 py-2.5 rounded-xl border border-brand-border bg-white text-xs font-semibold text-brand-text focus:outline-none focus:ring-2 focus:ring-brand-navy/20 focus:border-brand-navy"
                      >
                        {WHATSAPP_COUNTRY_CODES.map((c) => (
                          <option key={`${c.code}-${c.label}`} value={c.code}>
                            {c.label}
                          </option>
                        ))}
                      </select>
                      <div className="relative flex-1">
                        <Phone className="w-4 h-4 text-brand-muted absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                        <input
                          id="pay-student-phone"
                          type="tel"
                          required
                          value={studentPhone}
                          onChange={(e) => setStudentPhone(e.target.value)}
                          placeholder="98765 43210"
                          className={inputBase}
                        />
                      </div>
                    </div>
                  </div>
                </div>

                {/* Optional GST Number Auto-Fetch Section */}
                <div className="rounded-xl border border-brand-border bg-brand-bgAlt/70 p-3 space-y-2">
                  <div className="flex items-center justify-between gap-2">
                    <label htmlFor="pay-student-gstin" className="text-xs font-semibold text-brand-navy flex items-center gap-1.5">
                      <Receipt className="w-3.5 h-3.5 text-brand-goldText" />
                      <span>Enter your GST Number (Optional)</span>
                    </label>
                    {(gstStatus === 'fetched' || gstStatus === 'partial') && (
                      <span className="text-[11px] font-bold text-emerald-700 flex items-center gap-1">
                        <CheckCircle2 className="w-3.5 h-3.5" />
                        {gstStatus === 'fetched' ? 'Auto-fetched' : 'Valid GSTIN'}
                      </span>
                    )}
                  </div>
                  <div className="flex gap-2">
                    <input
                      id="pay-student-gstin"
                      type="text"
                      maxLength={15}
                      value={gstin}
                      onChange={(e) => {
                        const val = e.target.value.toUpperCase().replace(/[^A-Z0-9]/g, '').slice(0, 15);
                        setGstin(val);
                        setGstStatus('idle');
                        setGstMessage('');
                        if (val.length === 15) {
                          handleGstLookup(val);
                        }
                      }}
                      placeholder="15-digit GSTIN (e.g. 24ABCDE1234F1Z5)"
                      className="flex-1 px-3 py-2 rounded-lg border border-brand-border bg-white text-xs sm:text-sm font-mono uppercase focus:outline-none focus:ring-2 focus:ring-brand-navy/20"
                    />
                    <button
                      type="button"
                      onClick={() => handleGstLookup()}
                      disabled={!gstin.trim() || gstStatus === 'loading'}
                      className="px-3.5 py-2 rounded-lg bg-brand-navy text-white text-xs font-bold hover:bg-brand-navy/90 transition-colors disabled:opacity-50 whitespace-nowrap"
                    >
                      {gstStatus === 'loading' ? 'Fetching...' : 'Fetch Details'}
                    </button>
                  </div>
                  {gstMessage && gstStatus !== 'partial' && (
                    <p
                      className={`text-[11px] font-medium ${
                        gstStatus === 'invalid' ? 'text-red-700' : 'text-emerald-700'
                      }`}
                    >
                      {gstMessage}
                    </p>
                  )}
                </div>

                <div>
                  <label htmlFor="pay-student-address" className={labelBase}>
                    Full Address *
                  </label>
                  <div className="relative">
                    <MapPin className="w-4 h-4 text-brand-muted absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                    <input
                      id="pay-student-address"
                      type="text"
                      required
                      value={studentAddress}
                      onChange={(e) => setStudentAddress(e.target.value)}
                      placeholder="Flat / House No., Street, Area"
                      className={inputBase}
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                  <div>
                    <label htmlFor="pay-student-country" className={labelBase}>
                      Country *
                    </label>
                    <div className="relative">
                      <Globe className="w-4 h-4 text-brand-muted absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                      <select
                        id="pay-student-country"
                        value={country}
                        onChange={(e) => {
                          setCountry(e.target.value);
                          setPinLookupStatus('idle');
                        }}
                        className={inputBase}
                      >
                        {COUNTRIES.map((c) => (
                          <option key={c} value={c}>
                            {c}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>
                  <div>
                    <label htmlFor="pay-student-pincode" className={labelBase}>
                      {country === 'India' ? 'PIN Code *' : 'Postal / ZIP Code *'}
                    </label>
                    <div className="relative">
                      <MapPin className="w-4 h-4 text-brand-muted absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                      <input
                        id="pay-student-pincode"
                        type="text"
                        inputMode={country === 'India' ? 'numeric' : 'text'}
                        maxLength={country === 'India' ? 6 : 12}
                        pattern={country === 'India' ? '\\d{6}' : undefined}
                        required
                        value={pinCode}
                        onChange={(e) =>
                          setPinCode(
                            country === 'India'
                              ? e.target.value.replace(/\D/g, '').slice(0, 6)
                              : e.target.value.slice(0, 12)
                          )
                        }
                        placeholder={country === 'India' ? '395007' : '10001 / SW1A'}
                        className={`${inputBase} pr-9`}
                      />
                      {pinLookupStatus === 'loading' && (
                        <Loader2 className="w-4 h-4 text-brand-navy animate-spin absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                      )}
                      {pinLookupStatus === 'found' && (
                        <CheckCircle2 className="w-4 h-4 text-emerald-600 absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                      )}
                    </div>
                    {pinLookupStatus === 'found' && (
                      <p className="text-[11px] text-emerald-700 font-medium mt-1">
                        City &amp; State auto-fetched
                      </p>
                    )}
                    {pinLookupStatus === 'not_found' && (
                      <p className="text-[11px] text-amber-700 font-medium mt-1">
                        PIN not found — enter manually
                      </p>
                    )}
                  </div>
                  <div>
                    <label htmlFor="pay-student-city" className={labelBase}>
                      {country === 'India' ? 'City & State *' : 'City & Region *'}
                    </label>
                    <div className="relative">
                      <MapPin className="w-4 h-4 text-brand-muted absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                      <input
                        id="pay-student-city"
                        type="text"
                        required
                        value={cityState}
                        onChange={(e) => setCityState(e.target.value)}
                        placeholder={country === 'India' ? 'Surat, Gujarat' : 'London / New York'}
                        className={inputBase}
                      />
                    </div>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  <div>
                    <label htmlFor="pay-student-qual" className={labelBase}>
                      Qualification / Profession *
                    </label>
                    <div className="relative">
                      <GraduationCap className="w-4 h-4 text-brand-muted absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                      <input
                        id="pay-student-qual"
                        type="text"
                        required
                        value={qualification}
                        onChange={(e) => setQualification(e.target.value)}
                        placeholder="CA, CS, B.Com, Student"
                        className={inputBase}
                      />
                    </div>
                  </div>
                  <div>
                    <label htmlFor="pay-student-org" className={labelBase}>
                      Firm / Company / College (Optional)
                    </label>
                    <div className="relative">
                      <Building2 className="w-4 h-4 text-brand-muted absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                      <input
                        id="pay-student-org"
                        type="text"
                        value={organization}
                        onChange={(e) => setOrganization(e.target.value)}
                        placeholder="ABC & Associates"
                        className={inputBase}
                      />
                    </div>
                  </div>
                </div>
              </div>

              <button
                type="submit"
                className="w-full btn-gold py-3 px-5 inline-flex items-center justify-center gap-2 text-sm font-bold shadow-sm"
              >
                <span>Continue to Payment (₹{finalInr.toLocaleString('en-IN')})</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </form>
          )}

          {/* STEP 2: PAYMENT REVIEW & LAUNCH */}
          {step === 'payment' && (
            <div className="space-y-4">
              <div className="rounded-xl bg-brand-bgAlt border border-brand-border p-4 space-y-2.5 text-xs sm:text-sm">
                <div className="flex items-center justify-between border-b border-brand-border pb-2">
                  <span className="font-bold text-brand-navy">Billed To</span>
                  <button
                    type="button"
                    onClick={() => setStep('details')}
                    disabled={status !== 'idle'}
                    className="inline-flex items-center gap-1 text-xs font-semibold text-brand-navy hover:underline disabled:opacity-50"
                  >
                    <ArrowLeft className="w-3.5 h-3.5" />
                    <span>Edit Details</span>
                  </button>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-xs">
                  <div>
                    <span className="text-brand-muted block">Name</span>
                    <span className="font-semibold text-brand-text">{studentName}</span>
                  </div>
                  <div>
                    <span className="text-brand-muted block">Qualification</span>
                    <span className="font-semibold text-brand-text">
                      {qualification}
                      {organization ? ` · ${organization}` : ''}
                    </span>
                  </div>
                  <div>
                    <span className="text-brand-muted block">Email (Receipt)</span>
                    <span className="font-semibold text-brand-text">{studentEmail}</span>
                  </div>
                  <div>
                    <span className="text-brand-muted block">WhatsApp Number</span>
                    <span className="font-semibold text-brand-text">{fullWhatsappNumber}</span>
                  </div>
                  {gstin.trim() && (
                    <div>
                      <span className="text-brand-muted block">GSTIN</span>
                      <span className="font-mono font-semibold text-brand-text">
                        {gstin.trim().toUpperCase()}
                      </span>
                    </div>
                  )}
                  <div className="sm:col-span-2">
                    <span className="text-brand-muted block">Address</span>
                    <span className="font-semibold text-brand-text">
                      {studentAddress}, {cityState}
                      {pinCode ? ` - ${pinCode}` : ''}, {country}
                    </span>
                  </div>
                </div>
              </div>

              <div className="rounded-xl border border-brand-border p-4 space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold uppercase tracking-wider text-brand-navy">
                    Payment Modes via Razorpay
                  </span>
                  <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-emerald-700">
                    <ShieldCheck className="w-3.5 h-3.5" />
                    100% Secure
                  </span>
                </div>
                <div className="grid grid-cols-3 gap-2.5 text-center text-xs">
                  <div className="p-3 rounded-xl bg-brand-bgAlt border border-brand-border/80 flex flex-col items-center gap-1.5">
                    <QrCode className="w-5 h-5 text-brand-goldText" />
                    <span className="font-semibold text-brand-text leading-tight">
                      UPI / GPay QR
                    </span>
                  </div>
                  <div className="p-3 rounded-xl bg-brand-bgAlt border border-brand-border/80 flex flex-col items-center gap-1.5">
                    <CreditCard className="w-5 h-5 text-brand-navy" />
                    <span className="font-semibold text-brand-text leading-tight">
                      Debit / Credit Card
                    </span>
                  </div>
                  <div className="p-3 rounded-xl bg-brand-bgAlt border border-brand-border/80 flex flex-col items-center gap-1.5">
                    <Smartphone className="w-5 h-5 text-emerald-700" />
                    <span className="font-semibold text-brand-text leading-tight">
                      PhonePe / Netbanking
                    </span>
                  </div>
                </div>
              </div>

              <button
                type="button"
                onClick={handlePayWithRazorpay}
                disabled={status !== 'idle'}
                className="w-full btn-gold py-3.5 px-5 inline-flex items-center justify-center gap-2 text-sm font-bold disabled:opacity-60"
              >
                {status === 'processing' || status === 'verifying' ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin" />
                    <span>
                      {status === 'verifying'
                        ? 'Verifying & Generating Receipt...'
                        : 'Opening Razorpay Checkout...'}
                    </span>
                  </>
                ) : (
                  <>
                    <Lock className="w-4 h-4" />
                    <span>Pay ₹{finalInr.toLocaleString('en-IN')} Securely</span>
                  </>
                )}
              </button>
            </div>
          )}

          {/* STEP 3: SUCCESS RECEIPT */}
          {step === 'success' && receiptInfo && (
            <div className="text-center space-y-4 py-2">
              <div className="w-14 h-14 rounded-full bg-emerald-100 text-emerald-700 flex items-center justify-center mx-auto">
                <CheckCircle2 className="w-8 h-8" />
              </div>
              <div>
                <h3 className="text-xl font-bold text-brand-navy">
                  Enrollment Confirmed!
                </h3>
                <p className="text-sm text-brand-muted mt-1">
                  Welcome to <strong>{course.title}</strong>.
                </p>
              </div>

              <div className="bg-brand-bgAlt border border-brand-border rounded-xl p-4 text-left space-y-2 text-xs sm:text-sm">
                <div className="flex justify-between">
                  <span className="text-brand-muted">Amount Paid</span>
                  <span className="font-bold text-emerald-700">
                    ₹{receiptInfo.amountInr.toLocaleString('en-IN')}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-brand-muted">Payment ID</span>
                  <span className="font-mono text-xs text-brand-text">{receiptInfo.paymentId}</span>
                </div>
              </div>

              <div className="flex items-start gap-2.5 text-left bg-emerald-50 border border-emerald-200 rounded-xl p-3.5 text-xs text-emerald-900">
                <Mail className="w-4 h-4 flex-shrink-0 mt-0.5 text-emerald-700" />
                <span>
                  Your <strong>Visionary Women™ PDF Receipt</strong> has been emailed to{' '}
                  <strong>{studentEmail}</strong> and shared with our team for batch onboarding.
                </span>
              </div>

              <button
                type="button"
                onClick={onClose}
                className="w-full btn-gold py-3 text-sm font-bold"
              >
                Done
              </button>
            </div>
          )}
        </div>
      </div>
    </div>,
    document.body
  );
};
