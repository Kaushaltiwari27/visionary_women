import React, { useState, useEffect } from 'react';
import { Send, CheckCircle2, Building2, UserCheck, ShieldCheck, Loader2, Receipt } from 'lucide-react';
import {
  WHATSAPP_COUNTRY_CODES,
  COUNTRIES,
  getWhatsappPlaceholder,
} from '../data/countries';

interface ContactSectionProps {
  initialMode?: string;
  initialService?: string;
  triggerKey?: number;
}

type FormData = {
  name: string; email: string; whatsappCode: string; phone: string; country: string; gstin: string; address: string; company: string;
  qualification: string; expertise: string; service: string; message: string;
};

const DEFAULT_GOOGLE_SHEETS_URL =
  'https://script.google.com/macros/s/AKfycbzCf7BB-S7_VO3A_39RRlakB_FBfGCW_cahC8v_Oa-An1Xi3i6gkS691kEjgaNMbqvy/exec';

export const ContactSection: React.FC<ContactSectionProps> = ({ initialMode = 'business', initialService = '', triggerKey = 0 }) => {
  const [formType, setFormType] = useState<string>(initialMode);
  const [formData, setFormData] = useState<FormData>({
    name: '', email: '', whatsappCode: '+91', phone: '', country: 'India', gstin: '', address: '', company: '',
    qualification: '', expertise: '', service: initialService || '', message: '',
  });
  const [gstStatus, setGstStatus] = useState<
    'idle' | 'loading' | 'fetched' | 'partial' | 'invalid'
  >('idle');
  const [gstMessage, setGstMessage] = useState('');
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [submissionMeta, setSubmissionMeta] = useState<{
    submissionId?: string;
    sheetName?: string;
    emailSent?: boolean;
  } | null>(null);

  useEffect(() => {
    if (initialMode) setFormType(initialMode);
    if (triggerKey > 0) {
      setIsSubmitted(false);
      setSubmitError(null);
    }
    if (initialService) {
      setFormData((prev) => ({ ...prev, message: `I would like to enquire about: ${initialService}`, service: initialService }));
    }
  }, [initialMode, initialService, triggerKey]);

  const updateField = (field: keyof FormData, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => {
        const next = { ...prev };
        delete next[field];
        return next;
      });
    }
  };

  const handleGstLookup = async (valueToCheck?: string) => {
    const code = (valueToCheck ?? formData.gstin).trim().toUpperCase();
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
        const fetchedAddress = [data.address, data.cityState, data.pinCode]
          .filter(Boolean)
          .join(', ');
        setFormData((prev) => ({
          ...prev,
          country: 'India',
          company: data.firmName || prev.company,
          address: fetchedAddress || prev.address,
        }));
        setGstStatus('fetched');
        setGstMessage('GST details fetched! You can still edit any field below.');
      } else {
        setGstStatus('partial');
        setGstMessage('');
      }
    } catch {
      setGstStatus('partial');
      setGstMessage('');
    }
  };

  const validate = () => {
    const errs: Record<string, string> = {};
    if (!formData.name.trim()) errs.name = 'Name is required';
    if (!formData.email.trim() || !/\S+@\S+\.\S+/.test(formData.email)) errs.email = 'Valid email required';
    if (!formData.phone.trim() || !/^[0-9() \-]{7,18}$/.test(formData.phone.trim())) errs.phone = 'Valid WhatsApp number required';
    if (formType === 'business') {
      if (!formData.service.trim()) errs.service = 'Please select a service';
    } else {
      if (!formData.qualification.trim()) errs.qualification = 'Qualification is required';
      if (!formData.expertise.trim()) errs.expertise = 'Please select a community or program';
    }
    setErrors(errs);
    const errorKeys = Object.keys(errs);
    if (errorKeys.length > 0) {
      const fieldIdMap: Record<string, string> = {
        name: 'contact-name',
        email: 'contact-email',
        phone: 'contact-phone',
        qualification: 'contact-qualification',
        service: 'contact-service',
        expertise: 'contact-program',
      };
      const firstInvalidEl = document.getElementById(fieldIdMap[errorKeys[0]]);
      if (firstInvalidEl) {
        firstInvalidEl.focus({ preventScroll: true });
        firstInvalidEl.scrollIntoView({ behavior: 'smooth', block: 'center' });
      }
      return false;
    }
    return true;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    const rawEnvUrl = import.meta.env.VITE_GOOGLE_SHEETS_URL?.trim() || '';
    const sheetsUrl = rawEnvUrl.startsWith('https://')
      ? rawEnvUrl
      : rawEnvUrl && !rawEnvUrl.includes('/')
      ? `https://script.google.com/macros/s/${rawEnvUrl}/exec`
      : DEFAULT_GOOGLE_SHEETS_URL;

    setIsSubmitting(true);
    setSubmitError(null);

    try {
      const response = await fetch(sheetsUrl, {
        method: 'POST',
        credentials: 'omit',
        headers: { 'Content-Type': 'text/plain;charset=utf-8' },
        body: JSON.stringify({
          formType,
          name: formData.name.trim(),
          email: formData.email.trim(),
          phone: `${formData.whatsappCode} ${formData.phone.trim()}`.trim(),
          country: formData.country,
          company: formType === 'business' ? formData.company.trim() : '',
          service: formType === 'business' ? formData.service.trim() : '',
          qualification: formType === 'professional' ? formData.qualification.trim() : '',
          expertise: formType === 'professional' ? formData.expertise.trim() : '',
          message: [
            `Country: ${formData.country}`,
            formData.gstin.trim() ? `GSTIN: ${formData.gstin.trim().toUpperCase()}` : '',
            formData.address.trim() ? `Address: ${formData.address.trim()}` : '',
            formData.company.trim() && formType === 'professional' ? `Firm: ${formData.company.trim()}` : '',
            formData.message.trim(),
          ]
            .filter(Boolean)
            .join(' | '),
        }),
      });

      const result = await response.json().catch(() => null);
      if (!response.ok || (result && result.ok === false)) {
        throw new Error(
          result?.error || `Could not save your submission (HTTP ${response.status}). Please try again.`
        );
      }

      let emailSent = false;
      try {
        const emailRes = await fetch('/api/send-enquiry-emails', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            formType,
            submissionId: result?.submissionId,
            submittedAt: result?.submittedAt,
            name: formData.name.trim(),
            email: formData.email.trim(),
            phone: `${formData.whatsappCode} ${formData.phone.trim()}`.trim(),
            country: formData.country,
            gstin: formData.gstin.trim().toUpperCase(),
            address: formData.address.trim(),
            company: formData.company.trim(),
            service: formType === 'business' ? formData.service.trim() : '',
            qualification: formType === 'professional' ? formData.qualification.trim() : '',
            expertise: formType === 'professional' ? formData.expertise.trim() : '',
            message: formData.message.trim(),
          }),
        });
        emailSent = emailRes.ok;
      } catch {
        emailSent = false;
      }

      setSubmissionMeta({
        submissionId: result?.submissionId,
        sheetName: result?.sheetName,
        emailSent,
      });
      setIsSubmitted(true);
    } catch (err) {
      setSubmitError(
        err instanceof Error
          ? err.message
          : 'Network error while saving your submission. Please try again.'
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  const resetForm = () => {
    setIsSubmitted(false);
    setSubmitError(null);
    setSubmissionMeta(null);
    setFormData({ name: '', email: '', whatsappCode: '+91', phone: '', country: 'India', gstin: '', address: '', company: '', qualification: '', expertise: '', service: '', message: '' });
    setGstStatus('idle');
    setGstMessage('');
    setErrors({});
  };

  const ic = (field: string) =>
    `w-full min-h-[48px] border rounded-lg px-3.5 sm:px-4 py-2.5 text-base sm:text-sm text-brand-text placeholder-brand-muted/50 focus:outline-none focus:ring-2 transition-all bg-white ${
      errors[field] ? 'border-red-400 focus:ring-red-200' : 'border-brand-border focus:border-brand-navy focus:ring-brand-navy/10'
    }`;
  const lc = 'block text-xs font-semibold text-brand-text mb-1.5 uppercase tracking-[0.08em]';

  return (
    <section id="contact" className="section-padding bg-brand-bgAlt scroll-mt-20 border-t border-brand-border">
      <div className="section-container">

        <div className="max-w-2xl mx-auto text-center mb-8 sm:mb-10 space-y-3">
          <span className="section-label">Get In Touch</span>
          <h2 className="section-heading">Let's start a conversation</h2>
          <p className="text-sm sm:text-base text-brand-muted leading-relaxed">
            Whether you need professional services for your business or would like to join our professional network, we'd love to hear from you.
          </p>
        </div>

        {/* Tab Switcher */}
        <div className="flex justify-center mb-8 sm:mb-10 px-2">
          <div
            role="tablist"
            aria-label="Enquiry type"
            className="bg-white border border-brand-border rounded-xl p-1 inline-flex shadow-card w-full max-w-sm sm:w-auto"
          >
            <button
              type="button"
              role="tab"
              aria-selected={formType === 'business'}
              onClick={() => { setFormType('business'); setSubmitError(null); setErrors({}); }}
              className={`min-h-[48px] flex items-center justify-center space-x-1.5 sm:space-x-2 px-3 sm:px-5 py-2.5 rounded-lg text-xs sm:text-sm font-semibold transition-all flex-1 sm:flex-none whitespace-nowrap ${
                formType === 'business' ? 'bg-brand-navy text-white shadow-sm' : 'text-brand-muted hover:text-brand-text'
              }`}
            >
              <Building2 className="w-3.5 h-3.5 sm:w-4 sm:h-4 flex-shrink-0" />
              <span>Business Enquiry</span>
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={formType === 'professional'}
              onClick={() => { setFormType('professional'); setSubmitError(null); setErrors({}); }}
              className={`min-h-[48px] flex items-center justify-center space-x-1.5 sm:space-x-2 px-3 sm:px-5 py-2.5 rounded-lg text-xs sm:text-sm font-bold transition-all flex-1 sm:flex-none whitespace-nowrap ${
                formType === 'professional' ? 'bg-brand-gold text-brand-navy shadow-sm' : 'text-brand-muted hover:text-brand-text'
              }`}
            >
              <UserCheck className="w-3.5 h-3.5 sm:w-4 sm:h-4 flex-shrink-0" />
              <span>Join Our Network</span>
            </button>
          </div>
        </div>

        {/* Form */}
        <div className="w-full card-base p-5 sm:p-7 lg:p-8">
            {isSubmitted ? (
              <div className="py-10 sm:py-12 text-center space-y-5">
                <div className="w-14 h-14 rounded-full bg-brand-gold/10 border border-brand-gold/20 text-brand-gold flex items-center justify-center mx-auto">
                  <CheckCircle2 className="w-8 h-8" />
                </div>
                <div>
                  <h3 className="text-xl font-bold text-brand-navy">
                    {formType === 'business' ? 'Business Enquiry Submitted!' : 'Application Submitted!'}
                  </h3>
                  <p className="text-sm text-brand-muted mt-2 max-w-md mx-auto">
                    Thank you, <span className="font-semibold text-brand-text">{formData.name}</span>. Your details have been submitted successfully
                    {submissionMeta?.submissionId ? ` (Ref: ${submissionMeta.submissionId})` : ''}. Our team will connect with you soon.
                  </p>
                  {submissionMeta?.emailSent && (
                    <p className="text-xs text-brand-muted mt-2 max-w-md mx-auto">
                      A confirmation email has been sent to <span className="font-medium text-brand-text">{formData.email}</span>.
                    </p>
                  )}
                </div>
                <button onClick={resetForm} className="btn-navy-ghost text-xs">
                  Submit Another Response
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4 sm:space-y-5">
                <div className="pb-3 sm:pb-4 border-b border-brand-border">
                  <h3 className="text-sm sm:text-base font-bold text-brand-navy">
                    {formType === 'business' ? 'Business Enquiry Form' : 'Professional Network Application'}
                  </h3>
                  <p className="text-xs text-brand-muted mt-1">
                    {formType === 'business'
                      ? 'Tell us about your business and what services you need.'
                      : 'Tell us about your qualifications and what kind of work you are looking for.'}
                  </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-5">
                  <div>
                    <label htmlFor="contact-name" className={lc}>Full Name *</label>
                    <input
                      id="contact-name"
                      type="text"
                      autoComplete="name"
                      value={formData.name}
                      onChange={(e) => updateField('name', e.target.value)}
                      placeholder="Your full name"
                      aria-invalid={Boolean(errors.name)}
                      aria-describedby={errors.name ? 'contact-name-error' : undefined}
                      className={ic('name')}
                    />
                    {errors.name && <p id="contact-name-error" className="text-xs text-red-600 mt-1">{errors.name}</p>}
                  </div>
                  <div>
                    <label htmlFor="contact-email" className={lc}>Email Address *</label>
                    <input
                      id="contact-email"
                      type="email"
                      autoComplete="email"
                      value={formData.email}
                      onChange={(e) => updateField('email', e.target.value)}
                      placeholder="your@email.com"
                      aria-invalid={Boolean(errors.email)}
                      aria-describedby={errors.email ? 'contact-email-error' : undefined}
                      className={ic('email')}
                    />
                    {errors.email && <p id="contact-email-error" className="text-xs text-red-600 mt-1">{errors.email}</p>}
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-5">
                  <div>
                    <label htmlFor="contact-phone" className={lc}>WhatsApp Number *</label>
                    <div className="flex gap-2">
                      <select
                        aria-label="WhatsApp country code"
                        value={formData.whatsappCode}
                        onChange={(e) => updateField('whatsappCode', e.target.value)}
                        className="w-[112px] min-h-[48px] border border-brand-border rounded-lg px-2 py-2.5 text-xs font-semibold text-brand-text bg-white focus:outline-none focus:ring-2 focus:border-brand-navy focus:ring-brand-navy/10"
                      >
                        {WHATSAPP_COUNTRY_CODES.map((c) => (
                          <option key={`${c.code}-${c.label}`} value={c.code}>
                            {c.label}
                          </option>
                        ))}
                      </select>
                      <input
                        id="contact-phone"
                        type="tel"
                        autoComplete="tel"
                        value={formData.phone}
                        onChange={(e) => updateField('phone', e.target.value)}
                        placeholder={getWhatsappPlaceholder(formData.whatsappCode)}
                        aria-invalid={Boolean(errors.phone)}
                        aria-describedby={errors.phone ? 'contact-phone-error' : undefined}
                        className={ic('phone')}
                      />
                    </div>
                    {errors.phone && <p id="contact-phone-error" className="text-xs text-red-600 mt-1">{errors.phone}</p>}
                  </div>
                  <div>
                    <label htmlFor="contact-country" className={lc}>Country *</label>
                    <select
                      id="contact-country"
                      value={formData.country}
                      onChange={(e) => updateField('country', e.target.value)}
                      className={ic('country')}
                    >
                      {COUNTRIES.map((c) => (
                        <option key={c} value={c}>
                          {c}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                {/* Optional GST Number Auto-Fetch Section */}
                <div className="rounded-xl border border-brand-border bg-brand-bgAlt/70 p-3.5 space-y-2">
                  <div className="flex items-center justify-between gap-2">
                    <label htmlFor="contact-gstin" className="text-xs font-semibold text-brand-navy flex items-center gap-1.5 uppercase tracking-[0.06em]">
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
                      id="contact-gstin"
                      type="text"
                      maxLength={15}
                      value={formData.gstin}
                      onChange={(e) => {
                        const val = e.target.value.toUpperCase().replace(/[^A-Z0-9]/g, '').slice(0, 15);
                        updateField('gstin', val);
                        setGstStatus('idle');
                        setGstMessage('');
                        if (val.length === 15) {
                          handleGstLookup(val);
                        }
                      }}
                      placeholder="15-digit GSTIN (e.g. 24ABCDE1234F1Z5)"
                      className="flex-1 min-h-[44px] px-3 py-2 rounded-lg border border-brand-border bg-white text-xs sm:text-sm font-mono uppercase focus:outline-none focus:ring-2 focus:ring-brand-navy/15"
                    />
                    <button
                      type="button"
                      onClick={() => handleGstLookup()}
                      disabled={!formData.gstin.trim() || gstStatus === 'loading'}
                      className="px-4 py-2 rounded-lg bg-brand-navy text-white text-xs font-bold hover:bg-brand-navy/90 transition-colors disabled:opacity-50 whitespace-nowrap"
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

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-5">
                  <div>
                    <label htmlFor="contact-company" className={lc}>Company / Firm Name</label>
                    <input id="contact-company" type="text" autoComplete="organization" value={formData.company} onChange={(e) => updateField('company', e.target.value)} placeholder="Your company / firm name" className={ic('company')} />
                  </div>
                  <div>
                    <label htmlFor="contact-address" className={lc}>Address (Optional)</label>
                    <input id="contact-address" type="text" autoComplete="street-address" value={formData.address} onChange={(e) => updateField('address', e.target.value)} placeholder="Office / residential address" className={ic('address')} />
                  </div>
                </div>

                {formType === 'professional' && (
                  <div>
                    <label htmlFor="contact-qualification" className={lc}>Qualification *</label>
                    <input
                      id="contact-qualification"
                      type="text"
                      value={formData.qualification}
                      onChange={(e) => updateField('qualification', e.target.value)}
                      placeholder="e.g. CA / CS / CMA"
                      aria-invalid={Boolean(errors.qualification)}
                      aria-describedby={errors.qualification ? 'contact-qualification-error' : undefined}
                      className={ic('qualification')}
                    />
                    {errors.qualification && <p id="contact-qualification-error" className="text-xs text-red-600 mt-1">{errors.qualification}</p>}
                  </div>
                )}

                {formType === 'business' ? (
                  <div>
                    <label htmlFor="contact-service" className={lc}>Service Required *</label>
                    <select
                      id="contact-service"
                      value={formData.service}
                      onChange={(e) => updateField('service', e.target.value)}
                      aria-invalid={Boolean(errors.service)}
                      aria-describedby={errors.service ? 'contact-service-error' : undefined}
                      className={ic('service')}
                    >
                      <option value="">Select a service...</option>
                      {['Accounting & Bookkeeping', 'Taxation & GST', 'Corporate Compliance', 'Auditing', 'Financial Advisory / Virtual CFO', 'Legal & Regulatory', 'Branding & Digital', 'Multiple Services', 'Other'].map((s) => (
                        <option key={s} value={s}>{s}</option>
                      ))}
                    </select>
                    {errors.service && <p id="contact-service-error" className="text-xs text-red-600 mt-1">{errors.service}</p>}
                  </div>
                ) : (
                  <div>
                    <label htmlFor="contact-program" className={lc}>Community / Program *</label>
                    <select
                      id="contact-program"
                      value={formData.expertise}
                      onChange={(e) => updateField('expertise', e.target.value)}
                      aria-invalid={Boolean(errors.expertise)}
                      aria-describedby={errors.expertise ? 'contact-program-error' : undefined}
                      className={ic('expertise')}
                    >
                      <option value="">Select an option...</option>
                      {[
                        'WhatsApp Community (Free for females: verified member entry only)',
                        'Network Wings (Females, Request Details)',
                        'SkillBridge (All, Request Details)',
                        'LeadHer (Free: for women entrepreneurs)',
                        'Courses Update (Free for All)',
                        'Semi Qualified Females (Free)',
                      ].map((opt) => (
                        <option key={opt} value={opt}>{opt}</option>
                      ))}
                    </select>
                    {errors.expertise && <p id="contact-program-error" className="text-xs text-red-600 mt-1">{errors.expertise}</p>}
                  </div>
                )}

                <div>
                  <label htmlFor="contact-message" className={lc}>Message</label>
                  <textarea
                    id="contact-message"
                    rows={4}
                    value={formData.message}
                    onChange={(e) => updateField('message', e.target.value)}
                    placeholder={formType === 'business' ? 'Briefly describe what you need help with (optional)...' : 'Tell us about your background and what kind of work you are looking for (optional)...'}
                    className={ic('message')}
                  />
                </div>

                {submitError && (
                  <div className="rounded-lg border border-red-200 bg-red-50 px-3.5 py-2.5 text-xs text-red-700" role="alert">
                    {submitError}
                  </div>
                )}

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className={`w-full py-3 sm:py-3.5 rounded-lg font-bold text-sm flex items-center justify-center space-x-2 transition-all ${
                    formType === 'business' ? 'bg-brand-navy hover:bg-brand-navy/90 text-white' : 'bg-brand-gold hover:bg-vwGold-light text-brand-navy'
                  } disabled:opacity-60 disabled:cursor-not-allowed`}
                >
                  {isSubmitting ? (
                    <>
                      <Loader2 className="w-4 h-4 animate-spin" />
                      <span>Sending...</span>
                    </>
                  ) : (
                    <>
                      <span>{formType === 'business' ? 'Submit Business Enquiry' : 'Join Our Network'}</span>
                      <Send className="w-4 h-4" />
                    </>
                  )}
                </button>

                <div className="flex items-center justify-center space-x-2 text-xs text-brand-muted">
                  <ShieldCheck className="w-3.5 h-3.5 text-brand-gold flex-shrink-0" />
                  <span>Your information is kept strictly confidential.</span>
                </div>
              </form>
          )}
        </div>
      </div>
    </section>
  );
};
