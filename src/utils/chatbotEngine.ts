import {
  BRAND_INFO,
  CO_FOUNDERS_DATA,
  SERVICES_DATA,
  BENEFITS_DATA,
  GOALS_DATA,
  FUTURE_PLAN_DATA,
  SOCIAL_LINKS,
  USEFUL_LINKS,
} from '../data/content';
import { COURSE_SECTIONS } from '../data/courses';
import { GOOGLE_REVIEWS, GOOGLE_REVIEWS_META } from '../data/reviews';
import { MEMORIES_PHOTOS } from '../data/memories';

export interface ChatAction {
  label: string;
  targetSection?: string;
  url?: string;
  contactMode?: 'business' | 'professional';
}

export interface ChatResponse {
  text: string;
  sourceLabel?: string;
  detectedLang?: string;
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
  actions?: ChatAction[];
  followUps?: string[];
}

const SKILLBRIDGE_URL = 'https://untitled-ssqjogx.gamma.site/';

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

// Hinglish / romanized Indian language normalization to English concepts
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

// Free, zero-key public translation helper with fast timeout and graceful fallback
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

  // 1. Brand Overview & Hero Value Proposition
  entries.push({
    id: 'about-overview',
    title: 'About Visionary Women™',
    sourceLabel: 'Brand Overview & Hero',
    keywords: [
      'about', 'overview', 'company', 'firm', 'platform', 'tagline', 'rise',
      'lifting', 'who', 'what', 'intro', 'introduction', 'purpose', 'mission',
      'community', 'network', 'upskill', 'grow', 'women-led', 'people',
    ],
    boostPhrases: [
      'what is visionary women',
      'about visionary women',
      'who are you',
      'tell me about visionary women',
      'what does visionary women do',
    ],
    answer:
      `**${BRAND_INFO.name}** ("*${BRAND_INFO.tagline}*") is a women-led professional services firm and empowerment platform based in **${BRAND_INFO.locations.join(' & ')}**, led by **${BRAND_INFO.founder.name}**.\n\n` +
      `• **For Businesses:** Accounting, taxation, ROC compliance, auditing, Virtual CFO, RERA/FEMA legal, and corporate branding services.\n` +
      `• **For Women Professionals:** Flexible, remote-first work opportunities for qualified women CAs, CSs, CMAs, and accountants so they can grow without compromising personal responsibilities.\n` +
      `• **4 Core Pillars:** Community · Network · Upskill · Grow.\n` +
      `• **Google Rating:** **${GOOGLE_REVIEWS_META.rating}★** across ${GOOGLE_REVIEWS_META.totalReviews} reviews.`,
    actions: [
      { label: 'Explore Services', targetSection: 'services' },
      { label: 'Meet the Team', targetSection: 'team' },
    ],
    followUps: ['What services do you offer?', 'Who is the founder?', 'What courses are available?'],
  });

  // 2. Founder: CA Crispee Morakhiya
  entries.push({
    id: 'founder-crispee',
    title: BRAND_INFO.founder.name,
    sourceLabel: 'Meet Our Team · Founder',
    keywords: [
      'founder', 'crispee', 'morakhiya', 'owner', 'started', 'leader', 'ceo',
      'icai', 'surat', 'tax', 'guru', 'taxguru', 'chartered', 'accountant', 'cs',
      'top 4', 'mentor',
    ],
    boostPhrases: [
      'who is the founder',
      'crispee morakhiya',
      'about founder',
      'who started visionary women',
    ],
    answer:
      `**${BRAND_INFO.founder.name}** — *${BRAND_INFO.founder.title}* (Surat, India)\n\n` +
      `"${BRAND_INFO.founder.quote}"\n\n` +
      `**Credentials & Highlights:**\n` +
      BRAND_INFO.founder.bioDetails.map((b) => `• ${b}`).join('\n') +
      `\n\n**Vision:** *${BRAND_INFO.founder.visionQuote}*`,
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
    sourceLabel: 'Meet Our Team',
    keywords: [
      'team', 'cofounder', 'co-founder', 'cofounders', 'co-founders',
      'leadership', 'itisha', 'baid', 'meenakshi', 'sharma', 'members', 'leaders',
    ],
    boostPhrases: ['meet our team', 'who are the co-founders', 'team members', 'leadership team'],
    answer:
      `Visionary Women is led by **${BRAND_INFO.founder.name}** (Founder, Surat) and two Co-Founders:\n\n` +
      CO_FOUNDERS_DATA.map(
        (cf) =>
          `• **${cf.name}** (${cf.role} · ${cf.location})\n  *Focus:* ${cf.focusArea}\n  *Credentials:* ${cf.badges.join(', ')}`
      ).join('\n\n'),
    actions: [{ label: 'Meet Our Team', targetSection: 'team' }],
    followUps: ['Tell me about Itisha Baid', 'Tell me about CS Meenakshi Sharma'],
  });

  CO_FOUNDERS_DATA.forEach((cf) => {
    entries.push({
      id: `cofounder-${cf.id}`,
      title: cf.name,
      sourceLabel: `Meet Our Team · ${cf.role}`,
      keywords: [
        ...normalize(cf.name).split(' '),
        ...normalize(cf.location).split(' '),
        ...normalize(cf.badges.join(' ')).split(' '),
        ...normalize(cf.focusArea).split(' '),
        ...normalize(cf.summary).split(' '),
      ],
      boostPhrases: [cf.name.toLowerCase()],
      answer:
        `**${cf.name}** — *${cf.role}* (${cf.location})\n` +
        `**Focus:** ${cf.focusArea}\n\n` +
        `${cf.summary}\n\n` +
        `**Highlights:**\n` +
        cf.highlights.map((h) => `• ${h}`).join('\n'),
      actions: [
        { label: 'View Team', targetSection: 'team' },
        { label: 'LinkedIn', url: cf.linkedinUrl },
      ],
      followUps: ['Who is the founder?', 'What services do you offer?'],
    });
  });

  // 4. All Services Overview + Each Service Vertical
  entries.push({
    id: 'services-all',
    title: 'All 6 Business Service Verticals',
    sourceLabel: 'Services Showcase',
    keywords: [
      'service', 'services', 'business', 'businesses', 'offer', 'offerings',
      'solutions', 'outsource', 'outsourcing', 'verticals', 'support',
    ],
    boostPhrases: [
      'what services',
      'all services',
      'services offered',
      'business services',
      'how can you help my business',
    ],
    answer:
      `Visionary Women provides **6 core business service verticals** led by qualified CAs, CSs, and CMAs:\n\n` +
      SERVICES_DATA.map((s, idx) => `${idx + 1}. **${s.title}** (${s.category}) — ${s.shortDesc}`).join('\n'),
    actions: [
      { label: 'Explore Services', targetSection: 'services' },
      { label: 'Enquire for Business', targetSection: 'contact', contactMode: 'business' },
    ],
    followUps: ['Tell me about Virtual CFO', 'GST & Tax services?', 'Legal & RERA services?'],
  });

  SERVICES_DATA.forEach((s) => {
    entries.push({
      id: `service-${s.id}`,
      title: s.title,
      sourceLabel: `Services · ${s.category}`,
      keywords: [
        ...normalize(s.title).split(' '),
        ...normalize(s.category).split(' '),
        ...normalize(s.shortDesc).split(' '),
        ...normalize(s.features.join(' ')).split(' '),
        ...normalize(s.deliverables.join(' ')).split(' '),
      ],
      boostPhrases: [s.title.toLowerCase(), s.category.toLowerCase()],
      answer:
        `**${s.title}** (*${s.category}*)\n` +
        `${s.shortDesc}\n\n` +
        `**Key Capabilities:**\n` +
        s.features.map((f) => `• ${f}`).join('\n') +
        `\n\n**Deliverables:**\n` +
        s.deliverables.map((d) => `• ${d}`).join('\n'),
      actions: [
        { label: 'View in Services', targetSection: 'services' },
        { label: 'Request This Service', targetSection: 'contact', contactMode: 'business' },
      ],
      followUps: ['See all 6 services', 'How do I contact you?'],
    });
  });

  // 5. All Courses Overview + Individual Courses
  const allCourses = COURSE_SECTIONS.flatMap((sec) =>
    sec.courses.map((c) => ({ ...c, trackTitle: sec.title, trackLabel: sec.label }))
  );

  entries.push({
    id: 'courses-all',
    title: 'All Practical Training & Certificate Courses',
    sourceLabel: 'Courses & Training',
    keywords: [
      'course', 'courses', 'training', 'workshop', 'workshops', 'learn',
      'certificate', 'fees', 'fee', 'price', 'pricing', 'cost', 'zoho', 'online',
      'syllabus', 'program', 'programs', 'tracks',
    ],
    boostPhrases: [
      'what courses',
      'all courses',
      'courses and fees',
      'training programs',
      'course fees',
      'list of courses',
    ],
    answer:
      `Visionary Women offers **${allCourses.length} practical, screen-sharing courses** across 4 tracks (with **50% OFF** for SkillBridge Members):\n\n` +
      COURSE_SECTIONS.map(
        (sec) =>
          `**${sec.title}**\n` +
          sec.courses.map((c) => `• **${c.title}** — ${c.price} (${c.duration})`).join('\n')
      ).join('\n\n'),
    actions: [
      { label: 'Browse Courses', targetSection: 'courses' },
      { label: 'Register for Sessions', url: USEFUL_LINKS[0]?.url },
    ],
    followUps: ['Tell me about the New Dec 2026 Batch', 'What is SkillBridge Membership?', 'QuickBooks & Xero course details'],
  });

  allCourses.forEach((c) => {
    entries.push({
      id: `course-${c.id}`,
      title: c.title,
      sourceLabel: `Courses · ${c.trackTitle}`,
      keywords: [
        ...normalize(c.title).split(' '),
        ...normalize(c.subtitle).split(' '),
        ...normalize(c.highlights.join(' ')).split(' '),
        ...normalize(c.price).split(' '),
        'course', 'fee', 'price', 'syllabus', 'duration', 'certificate',
        ...(c.isNewBatch ? ['new', 'batch', 'december', 'dec', '2026', 'upcoming', 'latest', 'level', '2', 'tally', 'chrome', 'extension'] : []),
      ],
      boostPhrases: [
        c.title.toLowerCase(),
        ...(c.isNewBatch ? ['new batch', 'december batch', 'level 2 batch', 'upcoming batch'] : []),
      ],
      answer:
        `**${c.title}**${c.badge ? ` (${c.badge})` : ''}\n` +
        `${c.subtitle}\n\n` +
        `• **Duration:** ${c.duration}\n` +
        `• **Mode:** ${c.mode}\n` +
        `• **Fee:** **${c.price}**${c.priceNote ? ` — *${c.priceNote}*` : ''}\n` +
        (c.batchSchedule ? `• **Schedule:** ${c.batchSchedule}\n` : '') +
        `• **Certification:** ${c.certification}\n\n` +
        `**What You'll Learn:**\n` +
        c.highlights.map((h) => `• ${h}`).join('\n'),
      actions: [
        { label: 'View Course', targetSection: 'courses' },
        { label: 'Enquire / Register', targetSection: 'contact', contactMode: 'professional' },
      ],
      followUps: ['What is SkillBridge 50% OFF?', 'Show all courses'],
    });
  });

  // 6. SkillBridge Membership
  entries.push({
    id: 'skillbridge',
    title: 'SkillBridge Membership (50% OFF)',
    sourceLabel: 'SkillBridge Membership',
    keywords: [
      'skillbridge', 'skill', 'bridge', 'discount', '50%', 'membership',
      'member', 'recordings', '30-day', 'offer', 'off', 'half',
    ],
    boostPhrases: ['skillbridge', 'skillbridge membership', '50% off', '50% discount'],
    answer:
      `**SkillBridge Membership** offers:\n\n` +
      `• **Membership Fee:** Only **₹2,360/- (including GST)** — valid till **March 2027**\n` +
      `• **50% OFF** on all eligible online certificate courses (e.g., AI for Finance L1 at ₹400 / L2 at ₹550, Claude AI at ₹2,500, Python at ₹750, QuickBooks/Xero at ₹1,250, Power BI at ₹250, GST at ₹350)\n` +
      `• **30-day access** to live session recordings on Zoho Meetings\n` +
      `• Ongoing upskilling & community support from Team Visionary Women.`,
    actions: [
      { label: 'Get 50% OFF (SkillBridge)', url: SKILLBRIDGE_URL },
      { label: 'View Courses & Prices', targetSection: 'courses' },
    ],
    followUps: ['Show all courses & fees', 'What is Networking Wings?'],
  });

  // 7. Networking Wings
  entries.push({
    id: 'networking-wings',
    title: 'Networking Wings Community',
    sourceLabel: 'FAQ · Networking Wings',
    keywords: [
      'networking', 'wings', 'wing', 'community', 'referral', 'referrals',
      'leads', 'lead', 'meetings', 'meeting', 'category', 'exclusivity', 'guest',
      'leaderboard', '25%', 'entrepreneur', 'freelancer', 'esg', 'valuation', 'transfer',
    ],
    boostPhrases: ['networking wings', 'wings membership', 'networking meetings', 'category exclusivity'],
    answer:
      `**Networking Wings** is Visionary Women’s structured professional networking community for women entrepreneurs, freelancers, consultants, and finance professionals.\n\n` +
      `• **Meetings:** Held **twice a month** (member intros, feature presentations, knowledge sharing, guest interactions & referral exchanges) plus 1-to-1s.\n` +
      `• **Category Exclusivity:** Maximum **2 members per business/professional category** (first-come, first-served; one category per member).\n` +
      `• **Lead Priority:** Location-specific leads are offered first to members in that city/region, tracked on a monthly leaderboard.\n` +
      `• **Guests & Perks:** Members can invite guests (subject to guest policy) and Wing Members get **25% OFF** on eligible batches like AI for Finance Level 2.`,
    actions: [
      { label: 'Read Networking FAQs', targetSection: 'faq' },
      { label: 'Request Wings Details', targetSection: 'contact', contactMode: 'professional' },
    ],
    followUps: ['How can women professionals join?', 'What is SkillBridge Membership?'],
  });

  // 8. Women Empowerment & Remote Careers
  entries.push({
    id: 'women-empowerment',
    title: 'For Women Professionals (Remote Careers)',
    sourceLabel: 'Women Empowerment',
    keywords: [
      'empowerment', 'career', 'job', 'jobs', 'work', 'flexible', 'remote',
      'restart', 'returnee', 'break', 'join', 'professional', 'freelance',
      'mentorship', 'opportunity', 'opportunities', 'home', 'wfh',
    ],
    boostPhrases: [
      'how to join',
      'join visionary women',
      'career opportunities',
      'remote work',
      'women professionals',
      'work from home',
      'restart career',
    ],
    answer:
      `**Continue your career on your own terms** with Visionary Women:\n\n` +
      `• **Flexible Work Hours:** Work remotely on your schedule without compromising personal responsibilities.\n` +
      `• **Meaningful Projects:** Real accounting, taxation, and corporate compliance work for Indian & offshore businesses.\n` +
      `• **Mentorship & Growth:** Guidance from CA Crispee Morakhiya and ICAI/ICSI leaders.\n` +
      `• **Supportive Community:** Connect with qualified women CAs, CSs, CMAs, and accountants across India—ideal for both practicing professionals and career returnees.`,
    actions: [
      { label: 'Explore Empowerment', targetSection: 'empowerment' },
      { label: 'Join Our Network', targetSection: 'contact', contactMode: 'professional' },
      { label: 'WhatsApp Community', url: USEFUL_LINKS[1]?.url },
    ],
    followUps: ['What is Networking Wings?', 'What courses help me upskill?'],
  });

  // 9. Vision, Mission, Goals & Future Plan
  entries.push({
    id: 'vision-mission-goals',
    title: 'Vision, Mission, Goals & Future Plan',
    sourceLabel: 'Vision, Mission & Goals',
    keywords: [
      'vision', 'mission', 'purpose', 'goal', 'goals', 'future', 'plan',
      'roadmap', 'values', 'icai', 'icsi', 'icwai', 'global', 'cfo',
    ],
    boostPhrases: ['vision and mission', 'our mission', 'our vision', 'future plan', 'our goals'],
    answer:
      `**Mission:** *"To empower women professionals and deliver exceptional outsourced solutions to businesses through flexible, remote work opportunities."*\n\n` +
      `**Vision:** *"To build a recognized, women-led platform where qualified professionals can access equal opportunities while balancing personal and professional responsibilities."*\n\n` +
      `**Core Goals:**\n` +
      GOALS_DATA.map((g) => `• **${g.title}:** ${g.highlight}`).join('\n') +
      `\n\n**Future Plan:**\n` +
      FUTURE_PLAN_DATA.map((f) => `• **${f.title}** (${f.tag})`).join('\n'),
    actions: [{ label: 'View Vision & Mission', targetSection: 'vision' }],
    followUps: ['Who is the founder?', 'Why choose Visionary Women?'],
  });

  // 10. Why Choose Us / Confidentiality / NDA
  entries.push({
    id: 'why-choose-us-nda',
    title: 'Why Choose Visionary Women & Confidentiality',
    sourceLabel: 'Benefits & Trust',
    keywords: [
      'why', 'choose', 'benefit', 'benefits', 'trust', 'confidential', 'confidentiality',
      'nda', 'security', 'secure', 'privacy', 'accurate', 'accuracy', 'reliable',
      'personalized', 'standards',
    ],
    boostPhrases: ['why choose us', 'why visionary women', 'data security', 'nda', 'confidentiality'],
    answer:
      `**Why Businesses & Professionals Trust Visionary Women:**\n\n` +
      BENEFITS_DATA.map((b) => `• **${b.title}:** ${b.description}`).join('\n'),
    actions: [
      { label: 'Explore Services', targetSection: 'services' },
      { label: 'Contact Us', targetSection: 'contact' },
    ],
    followUps: ['What services do you offer?', 'Client reviews & ratings?'],
  });

  // 11. Events, Awards & Gallery Memories
  entries.push({
    id: 'events-awards-gallery',
    title: 'Awards, Events & Gallery Highlights',
    sourceLabel: 'Gallery & Milestones',
    keywords: [
      'gallery', 'photos', 'events', 'event', 'award', 'awards', 'tally',
      'msme', 'honours', '2025', 'icai', 'summit', 'innovation', 'dinner',
      'memories', 'recognition', 'achievements',
    ],
    boostPhrases: ['tally msme honours', 'icai summit', 'awards and events', 'gallery'],
    answer:
      `**Key Events & Milestones Featured in Our Gallery:**\n\n` +
      MEMORIES_PHOTOS.slice(0, 6)
        .map((m) => `• **${m.title}** (${m.location}): ${m.caption}`)
        .join('\n'),
    actions: [{ label: 'View Gallery', targetSection: 'gallery' }],
    followUps: ['Who is the founder?', 'Google reviews?'],
  });

  // 12. Reviews & Testimonials
  entries.push({
    id: 'reviews-testimonials',
    title: 'Google Reviews & Testimonials',
    sourceLabel: 'Google Reviews',
    keywords: [
      'review', 'reviews', 'rating', 'ratings', 'testimonial', 'testimonials',
      'feedback', 'google', 'client', 'clients', '4.9', '108', 'stars',
      'avani', 'khushboo', 'aparna', 'ronak', 'ladan', 'bhargavi', 'piyush', 'pooja',
    ],
    boostPhrases: ['google reviews', 'client reviews', 'what do clients say', 'ratings'],
    answer:
      `Visionary Women holds a **${GOOGLE_REVIEWS_META.rating}★ rating** across **${GOOGLE_REVIEWS_META.totalReviews} Google Reviews**!\n\n` +
      `**Client & Member Testimonials:**\n` +
      GOOGLE_REVIEWS.slice(0, 3)
        .map((r) => `• **${r.author}** (${r.rating}★): "${r.text.slice(0, 145)}..."`)
        .join('\n'),
    actions: [
      { label: 'Read Reviews', targetSection: 'reviews' },
      { label: 'View on Google', url: GOOGLE_REVIEWS_META.googleUrl },
    ],
    followUps: ['What services do you offer?', 'How can I contact you?'],
  });

  // 13. Contact, Offices, Timings & Social Links
  entries.push({
    id: 'contact-offices',
    title: 'Contact Details & Office Locations',
    sourceLabel: 'Contact & Footer',
    keywords: [
      'contact', 'phone', 'number', 'call', 'email', 'mail', 'address',
      'office', 'offices', 'location', 'locations', 'surat', 'pune',
      'piplod', 'homeland', 'timings', 'hours', 'whatsapp', 'youtube',
      'linkedin', 'reach', 'connect', '395007',
    ],
    boostPhrases: [
      'contact details',
      'phone number',
      'office address',
      'where is office',
      'contact number',
      'email address',
      'surat office',
      'pune office',
    ],
    answer:
      `**Contact Visionary Women:**\n\n` +
      `• **Phone / WhatsApp:** [${BRAND_INFO.phone}](tel:+919408967987) *(Mon–Sat, 9:30 AM – 6:30 PM IST)*\n` +
      `• **Email:** ${BRAND_INFO.email} *(24-hour response)*\n` +
      `• **Surat Office:** ${BRAND_INFO.address}\n` +
      `• **Presence:** Physical offices in **${BRAND_INFO.locations.join(' & ')}**, serving clients pan-India & globally.\n` +
      `• **Socials:** ${SOCIAL_LINKS.map((s) => s.label).join(' · ')}`,
    actions: [
      { label: 'Open Contact Form', targetSection: 'contact' },
      { label: 'YouTube Channel', url: SOCIAL_LINKS.find((s) => s.id === 'youtube')?.url },
    ],
    followUps: ['What services do you offer?', 'What courses are available?'],
  });

  return entries;
}

const KNOWLEDGE_BASE = buildKnowledgeBase();

// Precompute IDF weights across the crawled corpus so rare domain terms rank sharply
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

  let bestEntry: KnowledgeEntry | null = null;
  let bestScore = 0;

  for (const entry of KNOWLEDGE_BASE) {
    let score = 0;

    // 1. Exact phrase boost
    for (const phrase of entry.boostPhrases) {
      if (normalized.includes(phrase)) {
        score += 18;
      }
    }

    // 2. IDF-weighted token matching against title & keywords
    const titleNorm = normalize(entry.title);
    const titleTokens = new Set(titleNorm.split(' '));
    const kwSet = new Set(entry.keywords);

    for (const token of queryTokens) {
      const idf = getIdf(token);
      if (titleTokens.has(token)) {
        score += 5 * idf;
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
      text: 'Please type a question about Visionary Women—such as our services, courses, fees, founder, SkillBridge, Networking Wings, or contact details.',
      followUps: ['What services do you offer?', 'Show all courses & fees', 'Who is the founder?'],
    };
  }

  if (GREETINGS.has(normalizedRaw)) {
    return {
      text:
        `Hello! Welcome to **${BRAND_INFO.name}** (*${BRAND_INFO.tagline}*). 👋\n\n` +
        `I'm trained on the entire Visionary Women website and can understand **any language**. Ask me about our services, AI & finance courses, SkillBridge discounts, Networking Wings, leadership team, or contact details!`,
      followUps: [
        'What services do you offer?',
        'Courses & fees?',
        'New Dec 2026 Batch details',
        'How to join as a woman professional?',
      ],
    };
  }

  if (THANKS.has(normalizedRaw)) {
    return {
      text: `You're welcome! Let me know if you need any other details about Visionary Women, or reach us at **${BRAND_INFO.phone}**.`,
      actions: [{ label: 'Contact Us', targetSection: 'contact' }],
    };
  }

  // Multilingual step: detect & translate non-English input to English for accurate retrieval
  let queryForRetrieval = trimmed;
  let userLang = 'en';

  const shouldTryTranslate = !isPureLatinOrAscii(trimmed) || trimmed.split(/\s+/).length >= 2;
  if (shouldTryTranslate) {
    const tr = await translateText(trimmed, 'en', 'auto');
    if (tr) {
      // Only treat as foreign language if Google detects non-English AND it's not Hinglish
      // (Hinglish often gets detected as 'hi' or 'en'; if user wrote Latin script, keep Hinglish expansion too)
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
      actions: entry.actions,
      followUps: entry.followUps,
    };
  } else {
    response = {
      text:
        `I couldn't find an exact match for *"${trimmed}"* on the Visionary Women website, but here is what I can help you with:\n\n` +
        `• **Services:** Accounting, GST & Tax, ROC Compliance, Virtual CFO, Legal/RERA, Branding\n` +
        `• **Courses:** AI for Finance, Claude AI, Python, QuickBooks, Xero, US Accounting, Power BI, GST\n` +
        `• **Community:** SkillBridge (50% OFF), Networking Wings, Remote Women Careers\n` +
        `• **Team & Contact:** CA Crispee Morakhiya, Co-Founders, Surat & Pune offices (${BRAND_INFO.phone})`,
      sourceLabel: 'Website Directory',
      detectedLang: userLang,
      actions: [
        { label: 'Explore Services', targetSection: 'services' },
        { label: 'Browse Courses', targetSection: 'courses' },
        { label: 'Contact Team', targetSection: 'contact' },
      ],
      followUps: ['What services do you offer?', 'Show all courses & fees', 'Contact & office address'],
    };
  }

  // If the user asked in a non-English script/language (e.g. Hindi Devanagari, Gujarati, Spanish, French, etc.),
  // translate the grounded answer back into their language while keeping brand/proper nouns intact.
  if (userLang !== 'en' && !isPureLatinOrAscii(trimmed)) {
    const translatedBack = await translateText(response.text, userLang, 'en');
    if (translatedBack?.translated) {
      response.text = translatedBack.translated;
    }
  }

  return response;
}
