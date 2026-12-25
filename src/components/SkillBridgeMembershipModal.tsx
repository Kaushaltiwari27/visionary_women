import React, { useEffect, useState } from 'react';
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
  MapPin,
  User,
  Phone,
  GraduationCap,
  Building2,
  BadgePercent,
  Sparkles,
  Lock,
  Globe,
  Receipt,
  Copy,
  Check,
  CalendarCheck,
  Video,
} from 'lucide-react';
import {
  WHATSAPP_COUNTRY_CODES,
  COUNTRIES,
  getWhatsappPlaceholder,
} from '../data/countries';
import { SkillBridgeLogo } from './SkillBridgeLogo';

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

const COUNTRY_TO_DIAL_CODE: Record<string, string> = {
  India: '+91',
  'United States': '+1',
  Canada: '+1',
  'United Kingdom': '+44',
  'United Arab Emirates': '+971',
  Singapore: '+65',
  Australia: '+61',
  Germany: '+49',
  France: '+33',
  Netherlands: '+31',
  Switzerland: '+41',
  'Saudi Arabia': '+966',
  Qatar: '+974',
  Malaysia: '+60',
  'New Zealand': '+64',
  Ireland: '+353',
  Japan: '+81',
};

const DIAL_CODE_TO_COUNTRY: Record<string, string> = {
  '+91': 'India',
  '+1': 'United States',
  '+44': 'United Kingdom',
  '+971': 'United Arab Emirates',
  '+65': 'Singapore',
  '+61': 'Australia',
  '+49': 'Germany',
  '+33': 'France',
  '+31': 'Netherlands',
  '+41': 'Switzerland',
  '+966': 'Saudi Arabia',
  '+974': 'Qatar',
  '+60': 'Malaysia',
  '+64': 'New Zealand',
  '+353': 'Ireland',
  '+81': 'Japan',
};

const SKILLBRIDGE_BASE_INR = 2000;
const SKILLBRIDGE_GST_INR = 360;
const SKILLBRIDGE_TOTAL_INR = 2360;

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

interface SkillBridgeMembershipModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const SkillBridgeMembershipModal: React.FC<SkillBridgeMembershipModalProps> = ({
  isOpen,
  onClose,
}) => {
  const [step, setStep] = useState<'details' | 'payment' | 'success'>('details');

  // Member / Student Details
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

  const [status, setStatus] = useState<'idle' | 'processing' | 'verifying'>('idle');
  const [errorMsg, setErrorMsg] = useState('');
  const [copiedCode, setCopiedCode] = useState(false);
  const [receiptInfo, setReceiptInfo] = useState<{
    invoiceNumber: string;
    paymentId: string;
    amountInr: number;
    promoCode: string;
  } | null>(null);

  useEffect(() => {
    if (isOpen) {
      setStep('details');
      setStatus('idle');
      setErrorMsg('');
      setReceiptInfo(null);
      setCopiedCode(false);
    }
  }, [isOpen]);

  useEffect(() => {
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
            setCountry('India');
            setWhatsappCode('+91');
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

  if (!isOpen) return null;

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
        setWhatsappCode('+91');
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

  const handleContinueToPayment = (e: React.FormEvent) => {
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
          paymentType: 'skillbridge',
          courseId: 'skillbridge-membership',
          courseTitle: 'SkillBridge Membership (Valid till March 2027)',
          tierId: 'skillbridge-annual',
          tierLabel: 'Annual Membership · Incl. 18% GST',
          amountInr: SKILLBRIDGE_TOTAL_INR,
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
        key:
          orderData.keyId ||
          import.meta.env.VITE_SKILLBRIDGE_RAZORPAY_KEY_ID,
        amount: orderData.amount,
        currency: orderData.currency || 'INR',
        name: 'SkillBridge Network',
        description: 'Annual Membership till March 2027 (Incl. 18% GST)',
        image: '/assets/skillbridge-logo.png',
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
                paymentType: 'skillbridge',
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
                courseTitle: 'SkillBridge Membership (Valid till March 2027)',
                tierLabel: 'Annual Membership · Incl. 18% GST',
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
              promoCode: verifyData.promoCode || 'SB50',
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

  const handleCopyCode = () => {
    const code = receiptInfo?.promoCode || 'SB50';
    navigator.clipboard?.writeText(code);
    setCopiedCode(true);
    window.setTimeout(() => setCopiedCode(false), 2000);
  };

  const inputBase =
    'w-full pl-9 pr-3.5 py-2 rounded-xl border border-brand-border bg-white text-sm text-brand-text placeholder:text-brand-muted/55 focus:outline-none focus:ring-2 focus:ring-brand-navy/20 focus:border-brand-navy transition-all';
  const labelBase = 'block text-xs font-semibold text-brand-text mb-1';

  return createPortal(
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center p-2.5 sm:p-4 bg-brand-navy/70 backdrop-blur-md animate-fadeIn"
      role="dialog"
      aria-modal="true"
      aria-labelledby="skillbridge-modal-title"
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
          aria-label="Close SkillBridge enrollment modal"
          className="absolute top-3 right-3 z-30 w-9 h-9 rounded-full bg-white/95 lg:bg-brand-bgAlt hover:bg-brand-border text-brand-navy flex items-center justify-center shadow-sm transition-colors disabled:opacity-50"
        >
          <X className="w-4 h-4" />
        </button>

        {/* COMPACT HEADER (below lg) */}
        <div className="lg:hidden flex-shrink-0 bg-navy-gradient text-white px-5 py-4 pr-14 border-b-2 border-brand-gold">
          <div className="flex items-center justify-between gap-3">
            <div className="flex items-center gap-3 min-w-0">
              <SkillBridgeLogo className="w-10 h-10" />
              <div className="min-w-0">
                <div className="text-[10px] font-bold tracking-wider uppercase text-brand-gold">
                  SkillBridge Network · 50% OFF
                </div>
                <h2 className="text-sm sm:text-base font-bold text-white truncate">
                  Annual Membership (Till Mar 2027)
                </h2>
              </div>
            </div>
            <div className="text-right flex-shrink-0 bg-white/10 px-3 py-1.5 rounded-xl border border-white/15">
              <div className="text-[10px] text-white/75 uppercase">Incl. GST</div>
              <div className="text-sm sm:text-base font-extrabold text-brand-gold">
                ₹{SKILLBRIDGE_TOTAL_INR.toLocaleString('en-IN')}
              </div>
            </div>
          </div>
        </div>

        {/* DESKTOP LEFT SIDEBAR (lg+) */}
        <aside className="hidden lg:flex lg:w-[35%] lg:flex-shrink-0 bg-navy-gradient text-white p-6 flex-col justify-between relative overflow-hidden">
          <div className="absolute -bottom-16 -right-16 w-48 h-48 rounded-full bg-brand-gold/10 pointer-events-none" />

          <div className="space-y-5 relative z-10">
            {/* SkillBridge Logo & Title */}
            <div className="flex items-center gap-3">
              <SkillBridgeLogo className="w-12 h-12" />
              <div>
                <div className="text-xs font-extrabold tracking-wider uppercase text-brand-gold">
                  SKILLBRIDGE NETWORK
                </div>
                <div className="text-[11px] text-white/70">Marvwings Consultant Pvt. Ltd.</div>
              </div>
            </div>

            <div className="space-y-2.5 pt-3 border-t border-white/10">
              <span className="inline-block px-2.5 py-0.5 rounded-full bg-emerald-400 text-brand-navy text-[10px] font-extrabold uppercase tracking-wider">
                50% OFF ON ELIGIBLE COURSES
              </span>
              <h2
                id="skillbridge-modal-title"
                className="text-lg font-bold leading-snug text-white"
              >
                SkillBridge Annual Membership
              </h2>
              <div className="space-y-1.5 text-xs text-white/80">
                <div className="flex items-center gap-2">
                  <CalendarCheck className="w-3.5 h-3.5 text-brand-gold flex-shrink-0" />
                  <span>Valid till March 2027</span>
                </div>
                <div className="flex items-center gap-2">
                  <BadgePercent className="w-3.5 h-3.5 text-brand-gold flex-shrink-0" />
                  <span>Exclusive 50% OFF Member Promo Code</span>
                </div>
                <div className="flex items-center gap-2">
                  <Video className="w-3.5 h-3.5 text-brand-gold flex-shrink-0" />
                  <span>30-Day Live Recording Access</span>
                </div>
              </div>
            </div>

            {/* Fee Breakdown with 18% GST Included */}
            <div className="rounded-xl bg-white/10 border border-white/15 p-4 space-y-2">
              <div className="flex items-center justify-between text-xs text-white/80">
                <span>Membership Fee (Base)</span>
                <span className="font-semibold text-white">
                  ₹{SKILLBRIDGE_BASE_INR.toLocaleString('en-IN')}.00
                </span>
              </div>
              <div className="flex items-center justify-between text-xs text-white/80">
                <span>GST @ 18% (Included)</span>
                <span className="font-semibold text-emerald-300">
                  ₹{SKILLBRIDGE_GST_INR.toLocaleString('en-IN')}.00
                </span>
              </div>
              <div className="pt-2 border-t border-white/15 flex items-baseline justify-between">
                <span className="text-xs font-semibold uppercase tracking-wider text-white/80">
                  Total Payable
                </span>
                <span className="text-2xl font-extrabold text-brand-gold">
                  ₹{SKILLBRIDGE_TOTAL_INR.toLocaleString('en-IN')}
                </span>
              </div>
            </div>
          </div>

          <div className="pt-5 border-t border-white/10 space-y-2 text-xs text-white/75 relative z-10">
            <div className="flex items-center gap-2">
              <ShieldCheck className="w-4 h-4 text-emerald-400 flex-shrink-0" />
              <span>256-bit SSL Encrypted Razorpay Checkout</span>
            </div>
            <div className="flex items-center gap-2">
              <FileText className="w-4 h-4 text-brand-gold flex-shrink-0" />
              <span>Official SkillBridge Payment Receipt PDF + Member Code via Email</span>
            </div>
          </div>
        </aside>

        {/* RIGHT CONTENT AREA */}
        <div className="flex-1 flex flex-col min-h-0 overflow-hidden">
          {/* Step Progress Bar */}
          <div className="px-5 sm:px-6 pt-4 pb-3 border-b border-brand-border bg-brand-bgAlt/50 flex-shrink-0">
            <div className="flex items-center gap-2 text-xs font-semibold">
              <span
                className={`px-2.5 py-1 rounded-full ${
                  step === 'details'
                    ? 'bg-brand-navy text-white'
                    : 'bg-emerald-100 text-emerald-800'
                }`}
              >
                1. Member Details
              </span>
              <span className="text-brand-muted">→</span>
              <span
                className={`px-2.5 py-1 rounded-full ${
                  step === 'payment'
                    ? 'bg-brand-navy text-white'
                    : step === 'success'
                      ? 'bg-emerald-100 text-emerald-800'
                      : 'bg-brand-border/60 text-brand-muted'
                }`}
              >
                2. Payment (₹2,360)
              </span>
              <span className="text-brand-muted">→</span>
              <span
                className={`px-2.5 py-1 rounded-full ${
                  step === 'success'
                    ? 'bg-emerald-600 text-white'
                    : 'bg-brand-border/60 text-brand-muted'
                }`}
              >
                3. Code &amp; Receipt
              </span>
            </div>
          </div>

          {/* Scrollable Body */}
          <div className="flex-1 overflow-y-auto p-5 sm:p-6">
            {errorMsg && (
              <div className="mb-4 p-3 rounded-xl bg-red-50 border border-red-200 text-red-700 text-xs flex items-start gap-2">
                <AlertCircle className="w-4 h-4 flex-shrink-0 mt-0.5" />
                <span>{errorMsg}</span>
              </div>
            )}

            {/* STEP 1: MEMBER DETAILS */}
            {step === 'details' && (
              <form onSubmit={handleContinueToPayment} className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                  <div>
                    <label htmlFor="sb-name" className={labelBase}>
                      Full Name <span className="text-red-500">*</span>
                    </label>
                    <div className="relative">
                      <User className="w-4 h-4 text-brand-muted absolute left-3 top-2.5" />
                      <input
                        id="sb-name"
                        type="text"
                        required
                        value={studentName}
                        onChange={(e) => setStudentName(e.target.value)}
                        placeholder="e.g. Priya Sharma"
                        className={inputBase}
                      />
                    </div>
                  </div>

                  <div>
                    <label htmlFor="sb-email" className={labelBase}>
                      Email Address (For Receipt &amp; Code) <span className="text-red-500">*</span>
                    </label>
                    <div className="relative">
                      <Mail className="w-4 h-4 text-brand-muted absolute left-3 top-2.5" />
                      <input
                        id="sb-email"
                        type="email"
                        required
                        value={studentEmail}
                        onChange={(e) => setStudentEmail(e.target.value)}
                        placeholder="priya@example.com"
                        className={inputBase}
                      />
                    </div>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                  <div>
                    <label htmlFor="sb-phone" className={labelBase}>
                      WhatsApp Number <span className="text-red-500">*</span>
                    </label>
                    <div className="flex gap-2">
                      <select
                        aria-label="Country code"
                        value={whatsappCode}
                        onChange={(e) => {
                          const nextCode = e.target.value;
                          setWhatsappCode(nextCode);
                          const mappedCountry = DIAL_CODE_TO_COUNTRY[nextCode];
                          if (mappedCountry) {
                            if (!(nextCode === '+1' && country === 'Canada')) {
                              setCountry(mappedCountry);
                            }
                          } else {
                            setCountry('Other');
                          }
                        }}
                        className="w-[104px] px-2 py-2 rounded-xl border border-brand-border bg-white text-xs font-semibold text-brand-text focus:outline-none focus:ring-2 focus:ring-brand-navy/20"
                      >
                        {WHATSAPP_COUNTRY_CODES.map((c) => (
                          <option key={c.code} value={c.code}>
                            {c.label}
                          </option>
                        ))}
                      </select>
                      <div className="relative flex-1">
                        <Phone className="w-4 h-4 text-brand-muted absolute left-3 top-2.5" />
                        <input
                          id="sb-phone"
                          type="tel"
                          required
                          value={studentPhone}
                          onChange={(e) => setStudentPhone(e.target.value)}
                          placeholder={getWhatsappPlaceholder(whatsappCode)}
                          className={inputBase}
                        />
                      </div>
                    </div>
                  </div>

                  <div>
                    <label htmlFor="sb-country" className={labelBase}>
                      Country <span className="text-red-500">*</span>
                    </label>
                    <div className="relative">
                      <Globe className="w-4 h-4 text-brand-muted absolute left-3 top-2.5" />
                      <select
                        id="sb-country"
                        value={country}
                        onChange={(e) => {
                          const nextCountry = e.target.value;
                          setCountry(nextCountry);
                          const mappedCode = COUNTRY_TO_DIAL_CODE[nextCountry];
                          if (mappedCode) {
                            setWhatsappCode(mappedCode);
                          }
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
                </div>

                {/* GSTIN Auto-Fetch */}
                <div className="p-3.5 rounded-xl bg-brand-bgAlt/70 border border-brand-border space-y-2">
                  <div className="flex items-center justify-between gap-2">
                    <label htmlFor="sb-gstin" className="text-xs font-semibold text-brand-navy flex items-center gap-1.5">
                      <Receipt className="w-3.5 h-3.5 text-brand-gold" />
                      <span>GSTIN (Optional — Auto-fills Firm &amp; Billing Address)</span>
                    </label>
                  </div>
                  <div className="flex gap-2">
                    <input
                      id="sb-gstin"
                      type="text"
                      maxLength={15}
                      value={gstin}
                      onChange={(e) => {
                        const val = e.target.value.toUpperCase();
                        setGstin(val);
                        setGstStatus('idle');
                        setGstMessage('');
                        if (val.length === 15) {
                          handleGstLookup(val);
                        }
                      }}
                      placeholder="15-digit GSTIN (e.g. 24ABCDE1234F1Z5)"
                      className="flex-1 px-3 py-2 rounded-xl border border-brand-border bg-white text-xs sm:text-sm uppercase font-mono placeholder:normal-case placeholder:font-sans focus:outline-none focus:ring-2 focus:ring-brand-navy/20"
                    />
                    <button
                      type="button"
                      onClick={() => handleGstLookup()}
                      disabled={!gstin.trim() || gstStatus === 'loading'}
                      className="px-3.5 py-2 rounded-xl bg-brand-navy text-white text-xs font-semibold hover:bg-brand-navyLight disabled:opacity-50 transition-colors flex items-center gap-1.5"
                    >
                      {gstStatus === 'loading' ? (
                        <Loader2 className="w-3.5 h-3.5 animate-spin" />
                      ) : (
                        'Auto-Fetch'
                      )}
                    </button>
                  </div>
                  {gstMessage && (
                    <p
                      className={`text-[11px] font-medium ${
                        gstStatus === 'fetched'
                          ? 'text-emerald-700'
                          : gstStatus === 'invalid'
                            ? 'text-red-600'
                            : 'text-amber-700'
                      }`}
                    >
                      {gstMessage}
                    </p>
                  )}
                </div>

                {/* Address + PIN + City/State */}
                <div>
                  <label htmlFor="sb-address" className={labelBase}>
                    Billing / Street Address <span className="text-red-500">*</span>
                  </label>
                  <div className="relative">
                    <MapPin className="w-4 h-4 text-brand-muted absolute left-3 top-2.5" />
                    <input
                      id="sb-address"
                      type="text"
                      required
                      value={studentAddress}
                      onChange={(e) => setStudentAddress(e.target.value)}
                      placeholder="Flat / Office No., Building, Street, Area"
                      className={inputBase}
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                  <div>
                    <label htmlFor="sb-pin" className={labelBase}>
                      {country === 'India' ? 'PIN Code' : 'Postal / ZIP Code'}{' '}
                      <span className="text-red-500">*</span>
                    </label>
                    <div className="relative">
                      <MapPin className="w-4 h-4 text-brand-muted absolute left-3 top-2.5" />
                      <input
                        id="sb-pin"
                        type="text"
                        required
                        maxLength={country === 'India' ? 6 : 12}
                        value={pinCode}
                        onChange={(e) => setPinCode(e.target.value)}
                        placeholder={country === 'India' ? 'e.g. 395007' : 'Postal / ZIP'}
                        className={inputBase}
                      />
                    </div>
                    {pinLookupStatus === 'loading' && (
                      <p className="text-[11px] text-brand-muted mt-1">Looking up city &amp; state...</p>
                    )}
                    {pinLookupStatus === 'found' && (
                      <p className="text-[11px] text-emerald-700 mt-1">City &amp; state auto-filled</p>
                    )}
                  </div>

                  <div>
                    <label htmlFor="sb-city" className={labelBase}>
                      City &amp; State <span className="text-red-500">*</span>
                    </label>
                    <div className="relative">
                      <MapPin className="w-4 h-4 text-brand-muted absolute left-3 top-2.5" />
                      <input
                        id="sb-city"
                        type="text"
                        required
                        value={cityState}
                        onChange={(e) => setCityState(e.target.value)}
                        placeholder="e.g. Surat, Gujarat"
                        className={inputBase}
                      />
                    </div>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                  <div>
                    <label htmlFor="sb-qual" className={labelBase}>
                      Qualification / Profession <span className="text-red-500">*</span>
                    </label>
                    <div className="relative">
                      <GraduationCap className="w-4 h-4 text-brand-muted absolute left-3 top-2.5" />
                      <input
                        id="sb-qual"
                        type="text"
                        required
                        value={qualification}
                        onChange={(e) => setQualification(e.target.value)}
                        placeholder="e.g. CA, CS, B.Com, Entrepreneur"
                        className={inputBase}
                      />
                    </div>
                  </div>

                  <div>
                    <label htmlFor="sb-org" className={labelBase}>
                      Firm / Organization (Optional)
                    </label>
                    <div className="relative">
                      <Building2 className="w-4 h-4 text-brand-muted absolute left-3 top-2.5" />
                      <input
                        id="sb-org"
                        type="text"
                        value={organization}
                        onChange={(e) => setOrganization(e.target.value)}
                        placeholder="Company / Practice Name"
                        className={inputBase}
                      />
                    </div>
                  </div>
                </div>

                <div className="pt-2 flex justify-end">
                  <button
                    type="submit"
                    className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl bg-brand-navy hover:bg-brand-navyLight text-white font-semibold text-sm shadow-md hover:shadow-lg transition-all"
                  >
                    <span>Continue to Payment</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              </form>
            )}

            {/* STEP 2: PAYMENT */}
            {step === 'payment' && (
              <div className="space-y-5">
                <div className="rounded-2xl border border-brand-border bg-brand-bgAlt/60 p-4 sm:p-5 space-y-3">
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <span className="inline-block px-2.5 py-0.5 rounded-full bg-emerald-100 text-emerald-800 text-[11px] font-bold uppercase">
                        SkillBridge Membership
                      </span>
                      <h3 className="text-base sm:text-lg font-bold text-brand-navy mt-1">
                        Annual Membership (Valid till March 2027)
                      </h3>
                      <p className="text-xs text-brand-muted mt-0.5">
                        Includes your confidential 50% OFF member promo code (emailed after payment) &amp; 30-day session recordings.
                      </p>
                    </div>
                  </div>

                  <div className="pt-3 border-t border-brand-border space-y-1.5 text-sm">
                    <div className="flex justify-between text-brand-muted">
                      <span>Membership Base Fee</span>
                      <span>₹{SKILLBRIDGE_BASE_INR.toLocaleString('en-IN')}.00</span>
                    </div>
                    <div className="flex justify-between text-brand-muted">
                      <span>GST @ 18% (Included)</span>
                      <span>₹{SKILLBRIDGE_GST_INR.toLocaleString('en-IN')}.00</span>
                    </div>
                    <div className="pt-2 border-t border-brand-border flex justify-between items-baseline font-bold text-brand-navy">
                      <span>Total Payable (incl. 18% GST)</span>
                      <span className="text-xl text-brand-navy">
                        ₹{SKILLBRIDGE_TOTAL_INR.toLocaleString('en-IN')}.00
                      </span>
                    </div>
                  </div>
                </div>

                {/* Member Billing Summary */}
                <div className="rounded-xl border border-brand-border p-4 text-xs space-y-1.5 bg-white">
                  <div className="font-bold text-brand-navy uppercase tracking-wider text-[11px] mb-1">
                    Billing &amp; Receipt Recipient
                  </div>
                  <div className="text-brand-text font-semibold">{studentName}</div>
                  <div className="text-brand-muted">
                    {studentEmail} &bull; {fullWhatsappNumber}
                  </div>
                  <div className="text-brand-muted">
                    {[studentAddress, cityState, pinCode, country].filter(Boolean).join(', ')}
                  </div>
                  {gstin && (
                    <div className="text-brand-navy font-mono font-semibold">
                      GSTIN: {gstin.toUpperCase()}
                    </div>
                  )}
                </div>

                <div className="flex flex-col-reverse sm:flex-row items-stretch sm:items-center justify-between gap-3 pt-2">
                  <button
                    type="button"
                    onClick={() => setStep('details')}
                    disabled={status !== 'idle'}
                    className="inline-flex items-center justify-center gap-2 px-4 py-3 rounded-xl border border-brand-border text-brand-text hover:bg-brand-bgAlt text-sm font-medium transition-colors disabled:opacity-50"
                  >
                    <ArrowLeft className="w-4 h-4" />
                    <span>Edit Details</span>
                  </button>

                  <button
                    type="button"
                    onClick={handlePayWithRazorpay}
                    disabled={status !== 'idle'}
                    className="inline-flex items-center justify-center gap-2.5 px-6 py-3.5 rounded-xl bg-gradient-to-r from-brand-gold to-amber-400 hover:from-amber-400 hover:to-brand-gold text-brand-navy font-bold text-sm shadow-lg hover:shadow-xl transition-all disabled:opacity-60"
                  >
                    {status === 'processing' ? (
                      <>
                        <Loader2 className="w-4 h-4 animate-spin" />
                        <span>Opening Razorpay...</span>
                      </>
                    ) : status === 'verifying' ? (
                      <>
                        <Loader2 className="w-4 h-4 animate-spin" />
                        <span>Generating Receipt &amp; Sending Email...</span>
                      </>
                    ) : (
                      <>
                        <Lock className="w-4 h-4" />
                        <span>Pay ₹{SKILLBRIDGE_TOTAL_INR.toLocaleString('en-IN')} Securely</span>
                        <CreditCard className="w-4 h-4" />
                      </>
                    )}
                  </button>
                </div>
              </div>
            )}

            {/* STEP 3: SUCCESS */}
            {step === 'success' && receiptInfo && (
              <div className="text-center py-4 space-y-5">
                <div className="w-16 h-16 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center mx-auto shadow-sm">
                  <CheckCircle2 className="w-9 h-9" />
                </div>

                <div>
                  <h3 className="text-xl sm:text-2xl font-bold text-brand-navy">
                    Welcome to SkillBridge!
                  </h3>
                  <p className="text-sm text-brand-muted mt-1 max-w-md mx-auto">
                    Thank you for enrolling, <strong>{studentName}</strong>. Your Payment Receipt PDF and membership details have been emailed to{' '}
                    <strong>{studentEmail}</strong>.
                  </p>
                </div>

                {/* Exclusive Promo Code Box */}
                <div className="max-w-sm mx-auto rounded-2xl border-2 border-dashed border-brand-gold bg-amber-50/70 p-4 space-y-2">
                  <div className="text-[11px] font-bold uppercase tracking-wider text-amber-800">
                    Your Exclusive 50% OFF Promo Code
                  </div>
                  <div className="flex items-center justify-center gap-3">
                    <span className="text-3xl font-extrabold font-mono tracking-widest text-brand-navy">
                      {receiptInfo.promoCode}
                    </span>
                    <button
                      type="button"
                      onClick={handleCopyCode}
                      className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-brand-navy text-white text-xs font-semibold hover:bg-brand-navyLight transition-colors"
                    >
                      {copiedCode ? (
                        <>
                          <Check className="w-3.5 h-3.5" />
                          <span>Copied</span>
                        </>
                      ) : (
                        <>
                          <Copy className="w-3.5 h-3.5" />
                          <span>Copy</span>
                        </>
                      )}
                    </button>
                  </div>
                  <p className="text-xs text-brand-muted">
                    Use this code on eligible courses for 50% OFF till March 2027.
                  </p>
                </div>

                <div className="max-w-md mx-auto rounded-xl bg-brand-bgAlt border border-brand-border p-4 text-xs space-y-2 text-left">
                  <div className="flex justify-between">
                    <span className="text-brand-muted">Payment ID</span>
                    <span className="font-mono text-brand-text">{receiptInfo.paymentId}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-brand-muted">Amount Paid (incl. 18% GST)</span>
                    <span className="font-bold text-emerald-700">
                      ₹{receiptInfo.amountInr.toLocaleString('en-IN')}.00
                    </span>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={onClose}
                  className="inline-flex items-center justify-center px-6 py-2.5 rounded-xl bg-brand-navy hover:bg-brand-navyLight text-white font-semibold text-sm transition-colors"
                >
                  Done
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>,
    document.body
  );
};
