import React, { useState } from 'react';
import { Plus, Minus, ArrowRight, ShieldCheck, Calendar } from 'lucide-react';

interface FaqItem {
  id: string;
  question: string;
  answer: string;
  linkText: string;
  linkTarget: string;
}

const FAQ_ITEMS: FaqItem[] = [
  {
    id: 'faq-services',
    question: 'What professional services does Visionary Women provide to businesses?',
    answer:
      'Visionary Women provides six core business service verticals: cloud accounting and payroll operations, corporate and ROC secretarial governance, income tax and GST compliance with statutory auditing, Virtual CFO and financial modelling, RERA and FEMA legal support, and corporate branding. All engagements are led by qualified CAs, CSs, and CMAs across India.',
    linkText: 'Explore all 6 service verticals',
    linkTarget: 'services',
  },
  {
    id: 'faq-empowerment',
    question: 'How does Visionary Women empower qualified women CA, CS, and CMA professionals?',
    answer:
      'Visionary Women connects qualified women CAs, CSs, CMAs, and experienced accountants with flexible, remote-first client engagements in accounting, taxation, and corporate compliance. Members receive structured mentorship from ICAI and ICSI leaders, peer community support, and practical upskilling workshops so they can sustain or restart their careers without compromising personal responsibilities.',
    linkText: 'View flexible career opportunities',
    linkTarget: 'empowerment',
  },
  {
    id: 'faq-locations',
    question: 'Where is Visionary Women located, and do you serve clients outside Surat and Pune?',
    answer:
      'Visionary Women operates physical offices in Surat (Piplod, Gujarat) and Pune (Maharashtra), while serving businesses and offshore accounting practices pan-India and internationally through secure cloud workflows. Businesses anywhere in India can engage our team for Virtual CFO, GST, income tax, and ROC compliance services remotely.',
    linkText: 'Connect with our Surat & Pune team',
    linkTarget: 'contact',
  },
  {
    id: 'faq-skillbridge',
    question: 'What is SkillBridge Membership and what courses are included?',
    answer:
      'SkillBridge Membership offers 50% off eligible online certificate courses plus 30-day session recordings. Training tracks cover AI and Claude AI for Finance, Python for Financial Automations, QuickBooks Online, Xero Accounting, US Accounting, Power BI Mastery, Accounts Finalization, and GST Essentials, delivered live on Zoho Meetings.',
    linkText: 'Browse all 9 practical courses',
    linkTarget: 'courses',
  },
  {
    id: 'faq-contact',
    question: 'How can a business or woman professional contact Visionary Women?',
    answer:
      'Businesses seeking accounting or Virtual CFO support and women professionals looking to join our network can submit the online enquiry form on our website, call +91 9408967987 Monday to Saturday between 9:30 AM and 6:30 PM IST, or email visionarywomen1809@gmail.com for a response within 24 hours.',
    linkText: 'Open the enquiry form',
    linkTarget: 'contact',
  },
  {
    id: 'faq-networking-wings',
    question: 'What is Networking Wings, and who can join the community?',
    answer:
      'Networking Wings is Visionary Women’s structured professional networking community where women entrepreneurs, business owners, freelancers, consultants, and finance professionals connect, collaborate, and share genuine leads. You do not need an established practice to join—women starting their practice or exploring entrepreneurship are also welcome, subject to membership criteria.',
    linkText: 'Request Networking Wings details',
    linkTarget: 'contact',
  },
  {
    id: 'faq-networking-meetings',
    question: 'How do Networking Wings meetings and referrals work?',
    answer:
      'Meetings are held twice a month and include member introductions, feature presentations, knowledge-sharing sessions, guest interactions, and referral exchanges. Members also conduct one-to-one meetings to understand each other’s services and ideal clients, with introductions, referrals, and participation tracked on a monthly leaderboard. Location-specific leads are offered first to members in that city or region.',
    linkText: 'Connect with our team',
    linkTarget: 'contact',
  },
  {
    id: 'faq-networking-categories',
    question: 'How does category exclusivity work in Networking Wings?',
    answer:
      'To ensure fair opportunities, only two members are admitted per business or professional category on a first-come, first-served basis, and each member registers under and promotes one category only. Open categories include Virtual CFO, Direct & Indirect Taxes, Transfer Pricing, US & NRI Taxation, FEMA, Company Secretary, Internal Audit, Valuation, ESG, and more—and new niches can be requested if not listed.',
    linkText: 'Inquire about open categories',
    linkTarget: 'contact',
  },
  {
    id: 'faq-networking-guidelines',
    question: 'Can guests attend Networking Wings meetings, and what are the group guidelines?',
    answer:
      'Yes, members can invite guests to meetings subject to the group’s guest policy, helping prospective women professionals experience the community before joining. To keep the platform purposeful and productive, members are expected to keep their video camera on during meetings, join on time (within 10 minutes), and keep group messages strictly focused on networking and referrals.',
    linkText: 'Request a guest invite',
    linkTarget: 'contact',
  },
];

const COMPARISON_ROWS = [
  {
    dimension: 'Primary Audience',
    businesses: 'SMEs, Startups & CA Firms',
    professionals: 'Women CAs, CSs, CMAs & Accountants',
    learners: 'Finance Teams, Students & Returnees',
  },
  {
    dimension: 'Core Offering',
    businesses: 'Accounting, GST, ROC, Audit & Virtual CFO',
    professionals: 'Remote-First Client Projects & Mentorship',
    learners: 'AI, Python, QuickBooks, Xero & Power BI',
  },
  {
    dimension: 'Delivery Model',
    businesses: 'Dedicated Senior Lead · NDA-Backed',
    professionals: 'Flexible Hours · Work from Anywhere',
    learners: 'Live Zoho Meetings + 30-Day Recordings',
  },
  {
    dimension: 'Key Advantage',
    businesses: 'Pan-India & Offshore Cloud Execution',
    professionals: 'Career Continuity Without Compromise',
    learners: '50% OFF via SkillBridge Membership',
  },
];

export const FaqSection: React.FC = () => {
  const [openId, setOpenId] = useState<string | null>(FAQ_ITEMS[0].id);

  const scrollToSection = (targetId: string) => {
    const el = document.getElementById(targetId);
    if (el) {
      const offset = el.getBoundingClientRect().top + window.pageYOffset - 76;
      window.scrollTo({ top: offset, behavior: 'smooth' });
    }
  };

  return (
    <section
      id="faq"
      aria-labelledby="faq-heading"
      className="section-padding bg-white scroll-mt-20 border-t border-brand-border"
    >
      <div className="section-container">
        {/* Comparison Table for AEO/GEO Structured Extraction (kept in DOM for SEO, hidden visually) */}
        <div className="sr-only">
          <div className="max-w-2xl space-y-2.5">
            <span className="section-label">At a Glance</span>
            <h2 className="section-heading">
              How does Visionary Women serve businesses, professionals, and learners?
            </h2>
            <p className="text-base text-brand-muted leading-relaxed">
              Visionary Women operates a dual-impact model led by{' '}
              <strong className="text-brand-navy">CA Crispee Morakhiya</strong> (ICAI Surat Mentor &amp; TaxGuru Author),{' '}
              <strong className="text-brand-navy">Itisha Baid</strong> (CA, QuickBooks &amp; Xero Certified), and{' '}
              <strong className="text-brand-navy">CS Meenakshi Sharma</strong> (ACS, 11+ years corporate governance).
            </p>
          </div>

          <div className="overflow-x-auto rounded-2xl border border-brand-border shadow-card bg-white">
            <table className="w-full min-w-[600px] text-left border-collapse">
              <thead>
                <tr className="bg-brand-navy text-white text-xs uppercase tracking-wider">
                  <th scope="col" className="px-4 py-3.5 font-semibold">Feature</th>
                  <th scope="col" className="px-4 py-3.5 font-semibold">For Businesses</th>
                  <th scope="col" className="px-4 py-3.5 font-semibold">For Women Professionals</th>
                  <th scope="col" className="px-4 py-3.5 font-semibold">Practical Courses</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-brand-border text-sm">
                {COMPARISON_ROWS.map((row) => (
                  <tr key={row.dimension} className="hover:bg-brand-bgAlt/60 transition-colors">
                    <th scope="row" className="px-4 py-3.5 font-semibold text-brand-navy whitespace-nowrap">
                      {row.dimension}
                    </th>
                    <td className="px-4 py-3.5 text-brand-text">{row.businesses}</td>
                    <td className="px-4 py-3.5 text-brand-text">{row.professionals}</td>
                    <td className="px-4 py-3.5 text-brand-text">{row.learners}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Dedicated FAQ Accordion */}
        <div className="max-w-4xl mx-auto space-y-6">
          <div className="text-center space-y-2.5">
            <span className="section-label">Answers &amp; Guidance</span>
            <h2 id="faq-heading" className="section-heading">
              Frequently Asked Questions
            </h2>
            <p className="text-base text-brand-muted leading-relaxed">
              Clear, direct answers about our accounting services, women&apos;s network, and practical training programs.
            </p>
          </div>

          <div className="space-y-3">
            {FAQ_ITEMS.map((item) => {
              const isOpen = openId === item.id;
              return (
                <article
                  key={item.id}
                  className={`rounded-xl border bg-white transition-all duration-200 ${
                    isOpen
                      ? 'border-brand-gold/60 shadow-card-hover'
                      : 'border-brand-border hover:border-brand-navy/30 shadow-sm'
                  }`}
                >
                  <h3>
                    <button
                      type="button"
                      onClick={() => setOpenId(isOpen ? null : item.id)}
                      aria-expanded={isOpen}
                      aria-controls={`${item.id}-panel`}
                      className="w-full min-h-[48px] px-4 sm:px-6 py-4 flex items-center justify-between gap-4 text-left cursor-pointer rounded-xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-gold focus-visible:ring-inset"
                    >
                      <span className="text-base font-semibold text-brand-navy leading-snug">
                        {item.question}
                      </span>
                      <span
                        className={`w-9 h-9 rounded-full flex items-center justify-center flex-shrink-0 transition-colors ${
                          isOpen
                            ? 'bg-brand-gold text-brand-navy'
                            : 'bg-brand-bgAlt text-brand-navy'
                        }`}
                      >
                        {isOpen ? <Minus className="w-4 h-4" /> : <Plus className="w-4 h-4" />}
                      </span>
                    </button>
                  </h3>

                  <div
                    id={`${item.id}-panel`}
                    hidden={!isOpen}
                    className={`border-t border-brand-border px-4 sm:px-6 py-4 space-y-3 ${
                      isOpen ? 'block animate-fadeIn' : 'hidden'
                    }`}
                  >
                    <p className="text-base text-brand-muted leading-relaxed">
                      {item.answer}
                    </p>
                    <a
                      href={`#${item.linkTarget}`}
                      onClick={(e) => {
                        e.preventDefault();
                        scrollToSection(item.linkTarget);
                      }}
                      className="btn-link"
                    >
                      <span>{item.linkText}</span>
                      <ArrowRight className="w-4 h-4" />
                    </a>
                  </div>
                </article>
              );
            })}
          </div>

          {/* E-E-A-T Trust & Freshness Footer */}
          <div className="flex flex-col sm:flex-row items-center justify-between gap-3 pt-4 border-t border-brand-border text-xs text-brand-muted">
            <div className="flex items-center space-x-2">
              <ShieldCheck className="w-4 h-4 text-brand-gold flex-shrink-0" />
              <span>
                Reviewed by <strong className="text-brand-navy">CA Crispee Morakhiya</strong> · Rated{' '}
                <strong className="text-brand-navy">4.9★</strong> across 108 Google Reviews
              </span>
            </div>
            <div className="flex items-center space-x-1.5">
              <Calendar className="w-3.5 h-3.5 text-brand-gold flex-shrink-0" />
              <time dateTime="2026-12-02">Last updated: December 2, 2026</time>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
