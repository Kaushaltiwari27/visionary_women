export interface CourseItem {
  id: string;
  title: string;
  subtitle: string;
  duration: string;
  mode: string;
  price: string;
  priceNote?: string;
  highlights: string[];
  certification: string;
  pdfUrl?: string;
  pdfFileName?: string;
  badge?: string;
  isNewBatch?: boolean;
  isLive?: boolean;
  /** ISO timestamp (e.g. 7:00 PM IST on batch start date) after which the batch becomes Pre-recorded */
  liveCutoffDate?: string;
  /** Clean duration label shown once the batch transitions to Pre-recorded (without dates) */
  recordedDuration?: string;
  registrationUrl?: string;
  posterUrl?: string;
  batchSchedule?: string;
}

/**
 * Returns true only while a course is marked live and its liveCutoffDate (7 PM on start date) has not passed.
 * Once liveCutoffDate passes, the course automatically transitions to Pre-recorded.
 */
export function isCourseLive(course: CourseItem): boolean {
  if (!course.isLive) return false;
  if (course.liveCutoffDate) {
    const cutoffMs = new Date(course.liveCutoffDate).getTime();
    if (!Number.isNaN(cutoffMs) && Date.now() >= cutoffMs) {
      return false;
    }
  }
  return true;
}

export interface CourseSectionGroup {
  id: string;
  label: string;
  title: string;
  description: string;
  courses: CourseItem[];
}

export const COURSE_SECTIONS: CourseSectionGroup[] = [
  {
    id: 'ai-automation',
    label: 'Track 01 · Future-Ready Finance',
    title: 'AI & Finance Automation',
    description:
      'Hands-on automation programs designed specifically for Chartered Accountants, finance teams, and accounting professionals to save hours on repetitive workflows.',
    courses: [
      {
        id: 'ai-finance-professionals-level-2',
        title: 'AI for Finance Professionals — Level 2',
        subtitle:
          'This is not theory-based AI. Hands-on workflow automation and real implementation for accountants, consultants, and finance teams.',
        duration: '5 Days · Dec 21–23 & 28–29, 2026 (8:00 – 10:00 PM)',
        mode: 'Online Live Batch · Limited to 15 Participants',
        price: '₹1,099/-',
        priceNote: '50% OFF SkillBridge · 25% OFF Wing Members',
        badge: 'New Batch · Dec 2026',
        isNewBatch: true,
        isLive: true,
        liveCutoffDate: '2026-12-21T19:00:00+05:30',
        recordedDuration: '10 Hours · Self-Paced',
        registrationUrl: 'https://forms.gle/RpC56F3YVjki3iZZ8',
        posterUrl: '/assets/ai-finance-level2-poster.jpg',
        batchSchedule: 'Dec 21 (Mon), 22 (Tue), 23 (Wed), 28 (Mon), 29 (Tue) · 8:00 – 10:00 PM',
        highlights: [
          'Creating PPTs directly from Excel data & Tally automations',
          'Vendor onboarding automation systems & Power Automate workflows',
          'Building offline finance apps & publishing them',
          'Creating Chrome Extensions & deploying apps using Google Workspace',
          'Python for finance automation & much more practical implementation',
        ],
        certification: 'Live practical implementation + Participation certificate',
        pdfUrl: '/courses/ai-for-finance-professionals.pdf',
        pdfFileName: 'Outline_AI_for_finance_professionals.pdf',
      },
      {
        id: 'ai-finance-professionals',
        title: 'AI for Finance Professionals (Level 1 & Level 2)',
        subtitle: 'From Basics to Day-to-Day Automations with Practical Examples',
        duration: 'Level 1: 8 Hrs | Level 2: 10 Hrs',
        mode: 'Online on Zoho Meetings',
        price: '₹799 (L1) / ₹1,099 (L2)',
        priceNote: 'SkillBridge Member (50% OFF): ₹400 (L1) / ₹550 (L2)',
        badge: 'Level 1 & 2',
        highlights: [
          'AI Foundations, Personalization & Prompt Engineering',
          'VBA Automations in Excel, Word & PPTs',
          'Tally Automations, Power Automate & Google Workspace Apps',
          'Building & publishing online/offline finance apps + Python intro',
        ],
        certification: 'Participation certificate awarded for live batch attendees',
        pdfUrl: '/courses/ai-for-finance-professionals.pdf',
        pdfFileName: 'Outline_AI_for_finance_professionals.pdf',
      },
      {
        id: 'claude-ai-finance',
        title: 'Claude AI for Finance Professionals',
        subtitle: 'Turn Everyday Finance Work into Smarter Workflows',
        duration: '8 Hours (4 × 2h or 2 × 4h)',
        mode: 'Online on Zoho Meetings',
        price: '₹5,000',
        priceNote: 'SkillBridge Member (50% OFF): ₹2,500',
        badge: 'Certificate Course',
        highlights: [
          'Build your own prompting engine for trial balances, GST & MIS',
          'Artifacts & Skills: reusable checklists, dashboards & calculators',
          'Claude Code: build and host a working finance web app online',
          'Live use cases: GST compliance, vendor invoices to Excel & custom cases',
        ],
        certification: 'Participation certificate awarded for live batch attendees',
        pdfUrl: '/courses/claude-ai-for-finance.pdf',
        pdfFileName: 'Course_Outline_Claude_AI.pdf',
      },
      {
        id: 'python-financial-automation',
        title: 'Python for Financial Automations: Level 1',
        subtitle: 'From Excel-Based Work to Intelligent Finance Automation',
        duration: '6 Hours (Standard / Weekend)',
        mode: 'Online on Zoho Meetings',
        price: '₹1,499',
        priceNote: 'SkillBridge Member (50% OFF): ₹750',
        badge: 'Level 1',
        highlights: [
          'Finance libraries: Pandas, NumPy, OpenPyXL, PDFPlumber, PyMuPDF & Streamlit',
          'Consolidating multiple Excel files (GST, TDS & branch data)',
          'Automated GST Nil Return filing & GSTR-2B download workflows',
          'Meeting Report Generator converting notes into structured PDFs',
        ],
        certification: 'Participation certificate awarded for live batch attendees',
        pdfUrl: '/courses/python-for-financial-automations.pdf',
        pdfFileName: 'Course_Outline_Python.pdf',
      },
    ],
  },
  {
    id: 'cloud-accounting',
    label: 'Track 02 · Global & Offshore Careers',
    title: 'Cloud Accounting Software',
    description:
      '100% practical, screen-sharing training on leading international cloud accounting platforms, opening doors to remote accounting roles in the US, UK, Europe, and Canada.',
    courses: [
      {
        id: 'us-taxation-individuals',
        title: 'U.S. Taxation for Individuals (Form 1040)',
        subtitle:
          'Learn to prepare US individual tax returns (Form 1040) hands-on on Intuit ProConnect – the software US firms use. No CA/accounting degree needed.',
        duration: '20 Hours · 4 – 15 Jan 2027 (Mon – Fri, 8:00 – 10:00 PM IST)',
        mode: 'Online Live Batch · 100% Practical on Intuit ProConnect',
        price: '₹12,000',
        priceNote: '50% OFF SkillBridge · 25% OFF Wing Members',
        badge: 'New Batch · Jan 2027',
        isNewBatch: true,
        isLive: true,
        liveCutoffDate: '2027-01-04T19:00:00+05:30',
        recordedDuration: '20 Hours · Self-Paced',
        posterUrl: '/assets/us-taxation-individuals-poster.jpg',
        batchSchedule: '4 – 15 Jan 2027 (Mon – Fri) · 8:00 – 10:00 PM IST · 20 Hours',
        highlights: [
          'End-to-end Form 1040 preparation & Intuit ProConnect client setup & navigation',
          'Source documents (W-2, 1099 series, 1098) & income reporting (Schedule C, D, E, F)',
          'Adjustments to income, standard/itemised deductions, tax credits & estimated taxes',
          '5–6 real-life tax simulations with workpapers & mentor review feedback',
          'Self-review, diagnostics, error correction & return finalization workflow',
        ],
        certification: 'Certificate of Participation + lifetime community support + career guidance',
      },
      {
        id: 'quickbooks-online',
        title: 'QuickBooks Online (QBO) Training',
        subtitle: 'From Basics to Business Automation with Practical Examples',
        duration: '6 Hours (Standard / Weekend / Fast Track)',
        mode: 'Online · 100% Practical',
        price: '₹2,500',
        priceNote: 'SkillBridge Member (50% OFF): ₹1,250',
        badge: 'Offshore Ready',
        highlights: [
          'Account setup, inventory/services & custom invoice styles',
          'Chart of Accounts management & Bank Reconciliation',
          'Customer invoicing, A/R, Vendor bills, A/P & credit card entries',
          'P&L, Balance Sheet, Cash Flows, A/R-A/P Aging & Intuit exam guidance',
        ],
        certification: 'Guidance on appearing for Intuit QuickBooks certification exam',
        pdfUrl: '/courses/quickbooks-online-training.pdf',
        pdfFileName: 'Course_Outline_QBO.pdf',
      },
      {
        id: 'mastering-xero',
        title: 'Mastering Xero Accounting Software',
        subtitle: 'From Basics to Business Automation with Practical Examples',
        duration: '6 Hours (Standard / Weekend / Fast Track)',
        mode: 'Online · 100% Practical',
        price: '₹2,500',
        priceNote: 'SkillBridge Member (50% OFF): ₹1,250',
        badge: 'Offshore Ready',
        highlights: [
          'Xero organization setup, user roles, Chart of Accounts & journals',
          'Sales invoices, repeating invoices, purchase orders & credit notes',
          'Bank feeds, bank rules automation & cash coding reconciliation',
          'Payrun, fixed assets, inventory, budgeting, VAT returns & exam prep',
        ],
        certification: 'Guidance on appearing for Xero Advisor certification exam',
        pdfUrl: '/courses/mastering-xero-accounting.pdf',
        pdfFileName: 'Course_Outline_Xero.pdf',
      },
      {
        id: 'us-accounting',
        title: 'Course on US Accounting',
        subtitle: 'Practical US GAAP Bookkeeping, Month-End Close & Reporting',
        duration: 'Online · Practical Training',
        mode: 'Online on Zoho Meetings',
        price: '₹3,500',
        priceNote: 'SkillBridge Member (50% OFF): ₹1,750',
        badge: 'Offshore Ready',
        highlights: [
          'US GAAP fundamentals, Chart of Accounts & accrual accounting',
          'Accounts Receivable, Accounts Payable, payroll & sales tax workflows',
          'Bank & credit card reconciliations and month-end close checklists',
          'US financial statements, reporting packages & offshore client readiness',
        ],
        certification: 'Certificate of participation from Team Visionary Women',
      },
    ],
  },
  {
    id: 'data-analytics',
    label: 'Track 03 · Data & Reporting',
    title: 'Data Analytics & Business Intelligence',
    description:
      'Bridge traditional accounting expertise with modern data analytics to transform raw financial data into dynamic, AI-enhanced executive dashboards.',
    courses: [
      {
        id: 'power-bi-mastery',
        title: 'Power BI Mastery',
        subtitle: 'Transform Financial Data into Powerful Business Insights',
        duration: '4 Hours (2 sessions × 2 hrs)',
        mode: 'Online · 2-Day Workshop',
        price: '₹499',
        priceNote: 'SkillBridge Member (50% OFF): ₹250',
        badge: '2-Day Workshop',
        highlights: [
          'Power BI Desktop navigation & BI role in modern CA practice',
          'Connecting Excel & SQL sources and cleaning data with Power Query',
          'Financial dashboarding, chart selection & compelling storytelling',
          'Built-in AI features (Q&A, Key Influencers) & financial automation tips',
        ],
        certification: '2-Day Intensive Workshop for CAs, CMAs, CSs & Finance Managers',
        pdfUrl: '/courses/power-bi-mastery.pdf',
        pdfFileName: 'Course_Outline_Power_BI.pdf',
      },
    ],
  },
  {
    id: 'accounting-tax',
    label: 'Track 04 · Core Practice & Compliance',
    title: 'Indian Accounting, GST & Direct Tax',
    description:
      'Practical, screen-sharing courses built for CA Inter students, B.Com/M.Com graduates, accountants, and practitioners to master end-to-end Indian compliance.',
    courses: [
      {
        id: 'accounts-finalization',
        title: 'Course on Accounts Finalization',
        subtitle: 'Ensure Compliance and Accuracy with Operational Efficiency',
        duration: '8 Hours (4 sessions × 2 hrs)',
        mode: 'Online · 100% Practical',
        price: '₹999',
        priceNote: 'SkillBridge Member (50% OFF): ₹500',
        badge: 'Certificate Course',
        highlights: [
          'Trading account check-up: GSTR-1 turnover match, ITC & closing stock',
          'P&L accuracy: accruals, prepayments, BRS, depreciation & suspense',
          'Balance sheet health: ageing, MSME Udhyam checks & deferred tax',
          'Schedule III Financial Statements, Cash Flow, Ratios & TDS/TCS recon',
        ],
        certification: 'Certificate of participation from Team Visionary Women',
        pdfUrl: '/courses/accounts-finalization.pdf',
        pdfFileName: 'Course_Outline_Accounts_Finalization.pdf',
      },
      {
        id: 'gst-essentials-3-days',
        title: 'GST Essentials: Registration, Return Filing & Reconciliations',
        subtitle: '3-Day Practical Course with Live GST Portal Walkthroughs',
        duration: '4.5 Hours (3 sessions × 1.5 hrs)',
        mode: 'Online · 100% Practical',
        price: '₹700',
        priceNote: 'SkillBridge Member (50% OFF): ₹350',
        badge: '3-Day Course',
        highlights: [
          'Day 1: GST thresholds, Regular/Composition/Casual & Sec 14A registration',
          'Day 2: Live GSTR-1 & GSTR-3B filing, JSON/offline tool & ITC',
          'Day 3: Cash/Credit/Liability ledgers & GSTR-2B vs Purchase Register recon',
          'Resolving mismatches & practical reconciliation workflow for CA firms',
        ],
        certification: 'Led by Qualified Chartered Accountants with live Q&A',
        pdfUrl: '/courses/gst-essentials-3-days.pdf',
        pdfFileName: 'Course_Outline_GST_3_Days.pdf',
      },
    ],
  },
];
