import {
  BRAND_INFO,
  CO_FOUNDERS_DATA,
  SERVICES_DATA,
  GOALS_DATA,
  SOCIAL_LINKS,
  USEFUL_LINKS,
} from '../data/content';
import { COURSE_SECTIONS } from '../data/courses';
import { GOOGLE_REVIEWS_META } from '../data/reviews';

export interface ChatAction {
  label: string;
  targetSection?: string;
  url?: string;
  contactMode?: 'business' | 'professional';
}

export interface ChatAttachment {
  type: 'pdf';
  title: string;
  url: string;
  fileName?: string;
  subtitle?: string;
}

export interface ChatResponse {
  text: string;
  sourceLabel?: string;
  detectedLang?: string;
  attachments?: ChatAttachment[];
  actions?: ChatAction[];
  followUps?: string[];
}

interface KnowledgeEntry {
  id: string;
  title: string;
  sourceLabel: string;
  keywords: string[];
  boostPhrases: string[];
  answer: string;
  attachments?: ChatAttachment[];
  actions?: ChatAction[];
  followUps?: string[];
}

const SKILLBRIDGE_URL = 'https://untitled-ssqjogx.gamma.site/';

// Verified real PDFs present in public/courses/
const VERIFIED_COURSE_PDFS: ChatAttachment[] = [
  {
    type: 'pdf',
    title: 'AI for Finance Professionals (L1 & L2)',
    url: '/courses/ai-for-finance-professionals.pdf',
    fileName: 'Outline_AI_for_finance_professionals.pdf',
    subtitle: 'Course Outline PDF',
  },
  {
    type: 'pdf',
    title: 'Claude AI for Finance Professionals',
    url: '/courses/claude-ai-for-finance.pdf',
    fileName: 'Course_Outline_Claude_AI.pdf',
    subtitle: 'Course Outline PDF',
  },
  {
    type: 'pdf',
    title: 'Python for Financial Automations',
    url: '/courses/python-for-financial-automations.pdf',
    fileName: 'Course_Outline_Python.pdf',
    subtitle: 'Course Outline PDF',
  },
  {
    type: 'pdf',
    title: 'QuickBooks Online (QBO) Training',
    url: '/courses/quickbooks-online-training.pdf',
    fileName: 'Course_Outline_QBO.pdf',
    subtitle: 'Course Outline PDF',
  },
  {
    type: 'pdf',
    title: 'Mastering Xero Accounting Software',
    url: '/courses/mastering-xero-accounting.pdf',
    fileName: 'Course_Outline_Xero.pdf',
    subtitle: 'Course Outline PDF',
  },
  {
    type: 'pdf',
    title: 'Power BI Mastery',
    url: '/courses/power-bi-mastery.pdf',
    fileName: 'Course_Outline_Power_BI.pdf',
    subtitle: 'Course Outline PDF',
  },
  {
    type: 'pdf',
    title: 'Course on Accounts Finalization',
    url: '/courses/accounts-finalization.pdf',
    fileName: 'Course_Outline_Accounts_Finalization.pdf',
    subtitle: 'Course Outline PDF',
  },
  {
    type: 'pdf',
    title: 'GST Essentials (3-Day Course)',
    url: '/courses/gst-essentials-3-days.pdf',
    fileName: 'Course_Outline_GST_3_Days.pdf',
    subtitle: 'Course Outline PDF',
  },
  {
    type: 'pdf',
    title: 'Computation of Income',
    url: '/courses/computation-of-income.pdf',
    fileName: 'Course_Outline_Computation_of_Income.pdf',
    subtitle: 'Course Outline PDF',
  },
];

const STOP_WORDS = new Set([
  'a', 'an', 'the', 'is', 'are', 'was', 'were', 'in', 'on', 'at', 'to', 'for',
  'of', 'and', 'or', 'with', 'about', 'me', 'my', 'i', 'you', 'we', 'they',
  'what', 'which', 'who', 'where', 'when', 'how', 'why', 'can', 'do', 'does',
  'did', 'will', 'would', 'should', 'could', 'tell', 'give', 'show', 'please',
  'pls', 'know', 'want', 'need', 'get', 'find', 'any', 'some', 'from', 'this',
  'that', 'your', 'our', 'their', 'has', 'have', 'had', 'be', 'been', 'being',
  'visionary', 'women', 'website', 'site', 'page', 'details', 'detail', 'info',
  'information',
]);

const HINGLISH_MAP: Record<string, string[]> = {
  kaun: ['who'],
  kon: ['who'],
  kya: ['what'],
  kahan: ['where', 'location', 'address'],
  kaha: ['where', 'location', 'address'],
  kaise: ['how'],
  kab: ['when', 'schedule', 'date'],
  kitna: ['price', 'fee', 'cost'],
  kitni: ['price', 'fee', 'cost'],
  kitne: ['price', 'fee', 'cost'],
  paise: ['price', 'fee', 'cost'],
  rupaye: ['price', 'fee', 'cost'],
  fees: ['price', 'fee', 'cost'],
  batao: ['tell'],
  bataiye: ['tell'],
  btaiye: ['tell'],
  samjhao: ['explain'],
  chahiye: ['need'],
  chahie: ['need'],
  laake: ['give', 'get'],
  laka: ['give', 'get'],
  dedo: ['give'],
  do: ['give'],
  milega: ['available'],
  milta: ['available'],
  karna: ['join', 'register'],
  judna: ['join', 'community'],
  join: ['join', 'community', 'membership'],
  naukri: ['career', 'job', 'work', 'remote'],
  kaam: ['work', 'services', 'career'],
  vyapar: ['business', 'services'],
  mahila: ['women', 'empowerment'],
  shuru: ['start', 'batch'],
  naya: ['new', 'batch'],
  nayi: ['new', 'batch'],
  sampark: ['contact', 'phone', 'email'],
  pata: ['address', 'location', 'office'],
  jagah: ['location', 'office'],
  shiksha: ['courses', 'training'],
  padhai: ['courses', 'training'],
  sikhna: ['courses', 'training', 'learn'],
  seekhna: ['courses', 'training', 'learn'],
  chhoot: ['discount', '50%', 'skillbridge'],
  sasta: ['discount', 'price'],
  pdf: ['pdf', 'outline', 'syllabus', 'brochure', 'download'],
  syllabus: ['pdf', 'outline', 'syllabus'],
  outline: ['pdf', 'outline', 'syllabus'],
  brochure: ['pdf', 'outline', 'syllabus'],
};

function normalize(text: string): string {
  return text
    .toLowerCase()
    .replace(/[^\p{L}\p{N}\s₹%+]/gu, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

function tokenizeWithHinglish(text: string): string[] {
  const rawTokens = normalize(text)
    .split(' ')
    .filter((w) => w.length > 1 && !STOP_WORDS.has(w));

  const expanded: string[] = [];
  for (const t of rawTokens) {
    expanded.push(t);
    const mapped = HINGLISH_MAP[t];
    if (mapped) {
      expanded.push(...mapped);
    }
  }
  return Array.from(new Set(expanded));
}

function isPureLatinOrAscii(text: string): boolean {
  return /^[\x00-\x7F\u00C0-\u024F\s₹]+$/.test(text);
}

async function translateText(
  text: string,
  targetLang: string,
  sourceLang: string = 'auto'
): Promise<{ translated: string; detectedLang: string } | null> {
  try {
    const controller = new AbortController();
    const timeoutId = window.setTimeout(() => controller.abort(), 2500);
    const url = `https://translate.googleapis.com/translate_a/single?client=gtx&sl=${encodeURIComponent(
      sourceLang
    )}&tl=${encodeURIComponent(targetLang)}&dt=t&q=${encodeURIComponent(text)}`;

    const res = await fetch(url, { signal: controller.signal });
    window.clearTimeout(timeoutId);
    if (!res.ok) return null;

    const data = await res.json();
    if (!Array.isArray(data) || !Array.isArray(data[0])) return null;

    const translated = data[0]
      .map((chunk: unknown) => (Array.isArray(chunk) ? String(chunk[0] ?? '') : ''))
      .join('')
      .trim();
    const detectedLang = typeof data[2] === 'string' ? data[2] : sourceLang;

    if (!translated) return null;
    return { translated, detectedLang };
  } catch {
    return null;
  }
}

function buildKnowledgeBase(): KnowledgeEntry[] {
  const entries: KnowledgeEntry[] = [];

  // 1. Brand Overview
  entries.push({
    id: 'about-overview',
    title: 'About Visionary Women™',
    sourceLabel: 'About',
    keywords: [
      'about', 'overview', 'company', 'firm', 'platform', 'tagline', 'rise',
      'lifting', 'who', 'what', 'intro', 'introduction', 'purpose',
      'community', 'network', 'upskill', 'grow', 'women-led', 'people',
    ],
    boostPhrases: ['what is visionary women', 'about visionary women', 'who are you'],
    answer:
      `**${BRAND_INFO.name}** (*"${BRAND_INFO.tagline}"*) is a women-led professional services firm in **${BRAND_INFO.locations.join(' & ')}**, founded by **${BRAND_INFO.founder.name}**.\n\n` +
      `We deliver **Accounting, Taxation, ROC, Audit, Virtual CFO & Legal** services to businesses while providing flexible, remote-first work opportunities for qualified women CAs, CSs, and CMAs.`,
    actions: [
      { label: 'Go to About', targetSection: 'about' },
      { label: 'Explore Services', targetSection: 'services' },
    ],
    followUps: ['What services do you offer?', 'All course PDFs'],
  });

  // 2. Founder: CA Crispee Morakhiya
  entries.push({
    id: 'founder-crispee',
    title: BRAND_INFO.founder.name,
    sourceLabel: 'Founder',
    keywords: [
      'founder', 'crispee', 'morakhiya', 'owner', 'started', 'leader', 'ceo',
      'icai', 'surat', 'tax', 'guru', 'taxguru', 'chartered', 'accountant', 'cs', 'mentor',
    ],
    boostPhrases: ['who is the founder', 'crispee morakhiya', 'about founder'],
    answer:
      `**${BRAND_INFO.founder.name}** — *${BRAND_INFO.founder.title}* (Surat, India)\n\n` +
      `CA & CS qualification background, **ICAI Surat Mentor**, and published **Tax Guru** author leading Visionary Women’s remote-first empowerment platform.`,
    actions: [
      { label: 'View Team Section', targetSection: 'team' },
      { label: 'LinkedIn Profile', url: BRAND_INFO.founder.linkedinUrl },
    ],
    followUps: ['Who are the co-founders?', 'What is your Vision & Mission?'],
  });

  // 3. Co-Founders Overview + Individual Profiles
  entries.push({
    id: 'cofounders-all',
    title: 'Leadership & Co-Founders',
    sourceLabel: 'Team',
    keywords: [
      'team', 'cofounder', 'co-founder', 'cofounders', 'co-founders',
      'leadership', 'itisha', 'baid', 'meenakshi', 'sharma', 'members', 'leaders',
    ],
    boostPhrases: ['meet our team', 'who are the co-founders', 'team members', 'leadership team'],
    answer:
      `Led by **${BRAND_INFO.founder.name}** (Founder) and Co-Founders:\n` +
      CO_FOUNDERS_DATA.map((cf) => `• **${cf.name}** (${cf.location}) — ${cf.focusArea}`).join('\n'),
    actions: [{ label: 'Meet Our Team', targetSection: 'team' }],
    followUps: ['Tell me about Itisha Baid', 'Tell me about CS Meenakshi Sharma'],
  });

  CO_FOUNDERS_DATA.forEach((cf) => {
    entries.push({
      id: `cofounder-${cf.id}`,
      title: cf.name,
      sourceLabel: cf.role,
      keywords: [
        ...normalize(cf.name).split(' '),
        ...normalize(cf.location).split(' '),
        ...normalize(cf.badges.join(' ')).split(' '),
        ...normalize(cf.focusArea).split(' '),
      ],
      boostPhrases: [cf.name.toLowerCase()],
      answer:
        `**${cf.name}** — *${cf.role}* (${cf.location})\n` +
        `${cf.summary}`,
      actions: [
        { label: 'View in Team', targetSection: 'team' },
        { label: 'LinkedIn Profile', url: cf.linkedinUrl },
      ],
      followUps: ['Who is the founder?'],
    });
  });

  // 4. Services Overview + Individual Verticals
  entries.push({
    id: 'services-all',
    title: 'Business Services',
    sourceLabel: 'Services',
    keywords: [
      'service', 'services', 'business', 'businesses', 'offer', 'offerings',
      'solutions', 'outsource', 'outsourcing', 'verticals', 'support',
    ],
    boostPhrases: ['what services', 'all services', 'services offered', 'business services'],
    answer:
      `Visionary Women offers **6 core business service verticals** led by qualified CAs, CSs, and CMAs:\n` +
      SERVICES_DATA.map((s, idx) => `${idx + 1}. **${s.title}**`).join('\n'),
    actions: [
      { label: 'Explore Services Section', targetSection: 'services' },
      { label: 'Enquire for Business', targetSection: 'contact', contactMode: 'business' },
    ],
    followUps: ['Virtual CFO details', 'GST & Tax services'],
  });

  SERVICES_DATA.forEach((s) => {
    entries.push({
      id: `service-${s.id}`,
      title: s.title,
      sourceLabel: s.category,
      keywords: [
        ...normalize(s.title).split(' '),
        ...normalize(s.category).split(' '),
        ...normalize(s.shortDesc).split(' '),
        ...normalize(s.features.join(' ')).split(' '),
      ],
      boostPhrases: [s.title.toLowerCase(), s.category.toLowerCase()],
      answer:
        `**${s.title}** (*${s.category}*)\n` +
        `${s.shortDesc}\n\n` +
        `**Includes:** ${s.features.slice(0, 3).join(' · ')}.`,
      actions: [
        { label: 'View Service Details', targetSection: 'services' },
        { label: 'Request Service', targetSection: 'contact', contactMode: 'business' },
      ],
      followUps: ['See all 6 services'],
    });
  });

  // 5. All Course PDFs Directory
  entries.push({
    id: 'courses-pdfs-all',
    title: 'All Course Outline PDFs',
    sourceLabel: 'Course PDFs',
    keywords: ['pdf', 'pdfs', 'outline', 'syllabus', 'brochure', 'download', 'course', 'courses'],
    boostPhrases: ['all course pdf', 'all course pdfs', 'course pdf', 'course pdfs', 'syllabus pdf', 'download pdf'],
    answer: `Here are all **${VERIFIED_COURSE_PDFS.length} official course outline PDFs** — open or download directly:`,
    attachments: VERIFIED_COURSE_PDFS,
    actions: [{ label: 'Go to Courses Section', targetSection: 'courses' }],
    followUps: ['U.S. Taxation (Form 1040)', 'SkillBridge 50% OFF'],
  });

  // 6. All Courses Overview + Individual Courses
  const allCourses = COURSE_SECTIONS.flatMap((sec) =>
    sec.courses.map((c) => ({ ...c, trackTitle: sec.title }))
  );

  entries.push({
    id: 'courses-all',
    title: 'Training & Certificate Courses',
    sourceLabel: 'Courses',
    keywords: [
      'course', 'courses', 'training', 'workshop', 'workshops', 'learn',
      'certificate', 'fees', 'fee', 'price', 'pricing', 'cost', 'zoho', 'online',
      'program', 'programs', 'tracks',
    ],
    boostPhrases: ['what courses', 'all courses', 'courses and fees', 'training programs', 'course fees'],
    answer:
      `We offer **${allCourses.length} practical courses** including our **LIVE Jan 2027 Batch: U.S. Taxation for Individuals (Form 1040)**, AI Automation, Cloud Accounting (QBO/Xero/US), Power BI, Accounts Finalization & GST — with **50% OFF** for SkillBridge Members.`,
    actions: [
      { label: 'Browse All Courses', targetSection: 'courses' },
      { label: 'Register Form', url: USEFUL_LINKS[0]?.url },
    ],
    followUps: ['U.S. Taxation (Form 1040)', 'All course PDFs'],
  });

  allCourses.forEach((c) => {
    const attachments: ChatAttachment[] = c.pdfUrl
      ? [
          {
            type: 'pdf',
            title: `${c.title} — Outline`,
            url: c.pdfUrl,
            fileName: c.pdfFileName || `${c.id}.pdf`,
            subtitle: 'Official Course Outline PDF',
          },
        ]
      : [];

    const actions: ChatAction[] = [
      { label: 'View in Courses', targetSection: 'courses' },
      { label: 'Enquire / Register', targetSection: 'contact', contactMode: 'professional' },
    ];
    if (c.registrationUrl) {
      actions.push({ label: 'Apply & Join Batch', url: c.registrationUrl });
    }
    if (c.posterUrl) {
      actions.push({ label: 'Batch Poster', url: c.posterUrl });
    }

    const isForm1040 = c.id === 'us-taxation-individuals';
    const extraKeywords = isForm1040
      ? [
          '1040', 'form', 'proconnect', 'intuit', 'jan', 'january', '2027',
          'live', 'new', 'batch', 'latest', 'w-2', 'w2', '1099', '1098',
          'schedule', 'razorpay', 'simulations', 'individual', 'tax', 'taxation',
          'us', 'u.s.', 'usa', 'eligibility', 'degree', 'workpapers', 'mentor',
        ]
      : c.isNewBatch
      ? ['december', 'dec', '2026', 'level', '2', 'tally', 'chrome', 'extension', 'register']
      : [];

    const extraBoosts = isForm1040
      ? [
          'form 1040',
          'us taxation',
          'u.s. taxation',
          'intuit proconnect',
          'new batch',
          'new course',
          'live batch',
          'jan 2027 batch',
          'january batch',
          'naya course',
          'naya batch',
        ]
      : c.isNewBatch
      ? ['december batch', 'level 2 batch']
      : [];

    const answerText = isForm1040
      ? `**${c.title}** (*${c.badge} · LIVE*)\n` +
        `${c.subtitle}\n\n` +
        `• **Schedule:** ${c.batchSchedule || c.duration}\n` +
        `• **Mode:** ${c.mode}\n` +
        `• **Fee:** **${c.price}** (*${c.priceNote}* · online Razorpay checkout)\n` +
        `• **Curriculum:** ${c.highlights.join(' · ')}\n` +
        `• **Includes:** ${c.certification}`
      : `**${c.title}**\n` +
        `• **Fee:** **${c.price}**${c.priceNote ? ` (*${c.priceNote}*)` : ''}\n` +
        `• **Schedule / Mode:** ${c.duration} · ${c.mode}`;

    entries.push({
      id: `course-${c.id}`,
      title: c.title,
      sourceLabel: c.isLive ? `${c.trackTitle} · LIVE` : c.trackTitle,
      keywords: [
        ...normalize(c.title).split(' '),
        ...normalize(c.subtitle).split(' '),
        ...normalize(c.highlights.join(' ')).split(' '),
        ...normalize(c.price).split(' '),
        'course', 'fee', 'price', 'syllabus', 'outline', 'duration', 'certificate',
        ...(c.pdfUrl ? ['pdf', 'brochure', 'download'] : []),
        ...extraKeywords,
      ],
      boostPhrases: [c.title.toLowerCase(), ...extraBoosts],
      answer: answerText,
      attachments: attachments.length > 0 ? attachments : undefined,
      actions,
      followUps: isForm1040
        ? ['SkillBridge 50% OFF', 'All course PDFs']
        : ['U.S. Taxation (Form 1040)', 'All course PDFs'],
    });
  });

  // Extra verified PDF in public/courses/
  entries.push({
    id: 'course-computation-of-income',
    title: 'Course on Computation of Income',
    sourceLabel: 'Course PDF',
    keywords: ['computation', 'income', 'tax', 'itr', 'pdf', 'outline', 'syllabus', 'course'],
    boostPhrases: ['computation of income', 'computation of income pdf'],
    answer: `**Course on Computation of Income** — open or download the official outline PDF below:`,
    attachments: [
      {
        type: 'pdf',
        title: 'Computation of Income — Outline',
        url: '/courses/computation-of-income.pdf',
        fileName: 'Course_Outline_Computation_of_Income.pdf',
        subtitle: 'Official Course Outline PDF',
      },
    ],
    actions: [{ label: 'Go to Courses Section', targetSection: 'courses' }],
    followUps: ['All course PDFs'],
  });

  // 7. SkillBridge Membership
  entries.push({
    id: 'skillbridge',
    title: 'SkillBridge Membership (50% OFF)',
    sourceLabel: 'SkillBridge',
    keywords: ['skillbridge', 'skill', 'bridge', 'discount', '50%', 'membership', 'member', 'recordings', '30-day', 'offer', 'off'],
    boostPhrases: ['skillbridge', 'skillbridge membership', '50% off', '50% discount'],
    answer:
      `**SkillBridge Membership** gives **50% OFF** on all eligible certificate courses plus **30-day access** to live Zoho Meeting recordings.`,
    actions: [
      { label: 'Get 50% OFF (SkillBridge)', url: SKILLBRIDGE_URL },
      { label: 'View Courses & Prices', targetSection: 'courses' },
    ],
    followUps: ['All course PDFs'],
  });

  // 8. Networking Wings
  entries.push({
    id: 'networking-wings',
    title: 'Networking Wings Community',
    sourceLabel: 'Networking Wings',
    keywords: [
      'networking', 'wings', 'wing', 'community', 'referral', 'referrals',
      'leads', 'lead', 'meetings', 'meeting', 'category', 'exclusivity', 'guest',
      'leaderboard', '25%', 'entrepreneur', 'freelancer', 'esg', 'valuation', 'transfer',
    ],
    boostPhrases: ['networking wings', 'wings membership', 'networking meetings', 'category exclusivity'],
    answer:
      `**Networking Wings** is Visionary Women’s structured referral & networking community (twice-monthly meetings, max 2 members per category, city-priority leads, and 25% OFF on eligible batches).`,
    actions: [
      { label: 'Read Networking FAQs', targetSection: 'faq' },
      { label: 'Request Wings Details', targetSection: 'contact', contactMode: 'professional' },
    ],
    followUps: ['How to join as a woman professional?'],
  });

  // 9. Women Empowerment & Remote Careers
  entries.push({
    id: 'women-empowerment',
    title: 'For Women Professionals',
    sourceLabel: 'Empowerment',
    keywords: [
      'empowerment', 'career', 'job', 'jobs', 'work', 'flexible', 'remote',
      'restart', 'returnee', 'break', 'join', 'professional', 'freelance',
      'mentorship', 'opportunity', 'opportunities', 'home', 'wfh',
    ],
    boostPhrases: ['how to join', 'join visionary women', 'career opportunities', 'remote work', 'women professionals'],
    answer:
      `Visionary Women connects qualified women CAs, CSs, CMAs, and accountants with **flexible, remote-first projects**, ICAI/ICSI mentorship, and a supportive peer community.`,
    actions: [
      { label: 'Go to Empowerment Section', targetSection: 'empowerment' },
      { label: 'Join Our Network', targetSection: 'contact', contactMode: 'professional' },
      { label: 'WhatsApp Community', url: USEFUL_LINKS[1]?.url },
    ],
    followUps: ['What is Networking Wings?'],
  });

  // 10. Vision, Mission & Goals
  entries.push({
    id: 'vision-mission-goals',
    title: 'Vision, Mission & Goals',
    sourceLabel: 'Vision & Mission',
    keywords: ['vision', 'mission', 'purpose', 'goal', 'goals', 'future', 'plan', 'roadmap', 'values', 'icai', 'icsi', 'icwai'],
    boostPhrases: ['vision and mission', 'our mission', 'our vision', 'future plan', 'our goals'],
    answer:
      `**Mission:** Empower women professionals & deliver outsourced solutions via flexible remote work.\n` +
      `**Core Goals:** ${GOALS_DATA.map((g) => g.title).join(' · ')}.`,
    actions: [{ label: 'View Vision & Mission', targetSection: 'vision' }],
    followUps: ['Who is the founder?'],
  });

  // 11. Why Choose Us / NDA
  entries.push({
    id: 'why-choose-us-nda',
    title: 'Confidentiality & Why Choose Us',
    sourceLabel: 'Trust & NDA',
    keywords: ['why', 'choose', 'benefit', 'benefits', 'trust', 'confidential', 'confidentiality', 'nda', 'security', 'secure', 'privacy'],
    boostPhrases: ['why choose us', 'why visionary women', 'data security', 'nda', 'confidentiality'],
    answer:
      `All client data is protected by **strict NDA-backed confidentiality**, senior CA/CS/CMA oversight, and pan-India/offshore cloud delivery.`,
    actions: [
      { label: 'Explore Services', targetSection: 'services' },
      { label: 'Contact Us', targetSection: 'contact' },
    ],
  });

  // 12. Events, Awards & Gallery
  entries.push({
    id: 'events-awards-gallery',
    title: 'Awards, Events & Gallery',
    sourceLabel: 'Gallery',
    keywords: ['gallery', 'photos', 'events', 'event', 'award', 'awards', 'tally', 'msme', 'honours', '2025', 'icai', 'summit'],
    boostPhrases: ['tally msme honours', 'icai summit', 'awards and events', 'gallery'],
    answer:
      `Highlights include **Tally MSME Honours 2025**, **ICAI AI Innovation Summit 2025**, and our Surat & Pune community milestones.`,
    actions: [{ label: 'Open Gallery Section', targetSection: 'gallery' }],
  });

  // 13. Reviews
  entries.push({
    id: 'reviews-testimonials',
    title: 'Google Reviews & Testimonials',
    sourceLabel: 'Reviews',
    keywords: ['review', 'reviews', 'rating', 'ratings', 'testimonial', 'testimonials', 'feedback', 'google', '4.9', '108', 'stars'],
    boostPhrases: ['google reviews', 'client reviews', 'what do clients say', 'ratings'],
    answer:
      `Visionary Women is rated **${GOOGLE_REVIEWS_META.rating}★** across **${GOOGLE_REVIEWS_META.totalReviews} Google Reviews** by businesses, workshop attendees, and women professionals.`,
    actions: [
      { label: 'Read Reviews Section', targetSection: 'reviews' },
      { label: 'View on Google', url: GOOGLE_REVIEWS_META.googleUrl },
    ],
  });

  // 14. Contact & Offices
  entries.push({
    id: 'contact-offices',
    title: 'Contact & Office Locations',
    sourceLabel: 'Contact',
    keywords: [
      'contact', 'phone', 'number', 'call', 'email', 'mail', 'address',
      'office', 'offices', 'location', 'locations', 'surat', 'pune',
      'piplod', 'homeland', 'timings', 'hours', 'whatsapp', 'youtube', 'linkedin', '395007',
    ],
    boostPhrases: ['contact details', 'phone number', 'office address', 'where is office', 'contact number', 'email address', 'surat office', 'pune office'],
    answer:
      `• **Phone / WhatsApp:** [${BRAND_INFO.phone}](tel:+919408967987) (Mon–Sat, 9:30 AM – 6:30 PM IST)\n` +
      `• **Email:** ${BRAND_INFO.email}\n` +
      `• **Surat Office:** ${BRAND_INFO.address} (also serving from **Pune**)`,
    actions: [
      { label: 'Open Contact Form', targetSection: 'contact' },
      { label: 'YouTube', url: SOCIAL_LINKS.find((s) => s.id === 'youtube')?.url },
      { label: 'LinkedIn', url: SOCIAL_LINKS.find((s) => s.id === 'linkedin')?.url },
    ],
  });

  return entries;
}

const KNOWLEDGE_BASE = buildKnowledgeBase();

const DOC_FREQ = new Map<string, number>();
for (const entry of KNOWLEDGE_BASE) {
  const uniqueTerms = new Set([
    ...normalize(entry.title).split(' '),
    ...entry.keywords,
  ]);
  for (const term of uniqueTerms) {
    if (term.length > 1) {
      DOC_FREQ.set(term, (DOC_FREQ.get(term) ?? 0) + 1);
    }
  }
}

function getIdf(term: string): number {
  const df = DOC_FREQ.get(term) ?? 1;
  return Math.log(1 + KNOWLEDGE_BASE.length / df);
}

const GREETINGS = new Set([
  'hi', 'hello', 'hey', 'namaste', 'namaskar', 'hii', 'hlo',
  'good morning', 'good afternoon', 'good evening', 'hola', 'bonjour',
]);
const THANKS = new Set([
  'thanks', 'thank you', 'thx', 'shukriya', 'dhanyawad', 'ok', 'okay', 'cool', 'great', 'gracias', 'merci',
]);

function retrieveBestEntry(englishOrNormalizedQuery: string): { entry: KnowledgeEntry | null; score: number } {
  const normalized = normalize(englishOrNormalizedQuery);
  const queryTokens = tokenizeWithHinglish(englishOrNormalizedQuery);
  const wantsPdf = queryTokens.some((t) => ['pdf', 'pdfs', 'outline', 'syllabus', 'brochure', 'download'].includes(t));

  let bestEntry: KnowledgeEntry | null = null;
  let bestScore = 0;

  for (const entry of KNOWLEDGE_BASE) {
    let score = 0;

    for (const phrase of entry.boostPhrases) {
      if (normalized.includes(phrase)) {
        score += 18;
      }
    }

    if (wantsPdf && entry.attachments?.some((a) => a.type === 'pdf')) {
      score += 6;
    }

    const titleNorm = normalize(entry.title);
    const titleTokens = new Set(titleNorm.split(' '));
    const kwSet = new Set(entry.keywords);

    for (const token of queryTokens) {
      const idf = getIdf(token);
      if (titleTokens.has(token)) {
        score += 5.5 * idf;
      } else if (token.length >= 3 && titleNorm.includes(token)) {
        score += 3 * idf;
      }

      if (kwSet.has(token)) {
        score += 3.5 * idf;
      } else if (token.length >= 4) {
        for (const kw of kwSet) {
          if (kw.includes(token) || token.includes(kw)) {
            score += 1.5 * idf;
            break;
          }
        }
      }
    }

    if (score > bestScore) {
      bestScore = score;
      bestEntry = entry;
    }
  }

  return { entry: bestEntry, score: bestScore };
}

export async function getChatbotReply(rawQuery: string): Promise<ChatResponse> {
  const trimmed = rawQuery.trim();
  const normalizedRaw = normalize(trimmed);

  if (!normalizedRaw) {
    return {
      text: 'Ask about any Visionary Women service, course PDF, team member, or office detail.',
      followUps: ['All course PDFs', 'What services do you offer?'],
    };
  }

  if (GREETINGS.has(normalizedRaw)) {
    return {
      text: `Hello! Ask me anything in **any language**—I'll bring you the exact answer, course PDF, or direct section link.`,
      followUps: ['U.S. Taxation (Form 1040)', 'All course PDFs', 'What services do you offer?'],
    };
  }

  if (THANKS.has(normalizedRaw)) {
    return {
      text: `You're welcome! Need anything else?`,
      actions: [{ label: 'Contact Us', targetSection: 'contact' }],
    };
  }

  let queryForRetrieval = trimmed;
  let userLang = 'en';

  const shouldTryTranslate = !isPureLatinOrAscii(trimmed) || trimmed.split(/\s+/).length >= 2;
  if (shouldTryTranslate) {
    const tr = await translateText(trimmed, 'en', 'auto');
    if (tr) {
      userLang = tr.detectedLang || 'en';
      if (userLang !== 'en') {
        queryForRetrieval = `${tr.translated} ${trimmed}`;
      }
    }
  }

  const { entry, score } = retrieveBestEntry(queryForRetrieval);

  let response: ChatResponse;

  if (entry && score >= 4.2) {
    response = {
      text: entry.answer,
      sourceLabel: entry.sourceLabel,
      detectedLang: userLang,
      attachments: entry.attachments,
      actions: entry.actions,
      followUps: entry.followUps,
    };
  } else {
    response = {
      text: `I couldn't find an exact match for *"${trimmed}"*. Jump directly to a section below:`,
      sourceLabel: 'Quick Redirects',
      detectedLang: userLang,
      actions: [
        { label: 'Services', targetSection: 'services' },
        { label: 'Courses', targetSection: 'courses' },
        { label: 'Team', targetSection: 'team' },
        { label: 'Contact', targetSection: 'contact' },
      ],
      followUps: ['All course PDFs', 'Contact details'],
    };
  }

  if (userLang !== 'en' && !isPureLatinOrAscii(trimmed)) {
    const translatedBack = await translateText(response.text, userLang, 'en');
    if (translatedBack?.translated) {
      response.text = translatedBack.translated;
    }
  }

  return response;
}
