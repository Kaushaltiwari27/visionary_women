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

export interface ChatAction {
  label: string;
  targetSection?: string;
  url?: string;
  contactMode?: 'business' | 'professional';
}

export interface ChatResponse {
  text: string;
  sourceLabel?: string;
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

const STOP_WORDS = new Set([
  'a', 'an', 'the', 'is', 'are', 'was', 'were', 'in', 'on', 'at', 'to', 'for',
  'of', 'and', 'or', 'with', 'about', 'me', 'my', 'i', 'you', 'we', 'they',
  'what', 'which', 'who', 'where', 'when', 'how', 'why', 'can', 'do', 'does',
  'tell', 'give', 'show', 'please', 'pls', 'hai', 'hain', 'kya', 'kaun',
  'kahan', 'kaise', 'ke', 'ki', 'ka', 'ko', 'se', 'me', 'batao', 'bataiye',
  'chahiye', 'chahie', 'mujhe', 'hume', 'details', 'detail', 'info', 'information',
  'visionary', 'women', 'website', 'site',
]);

function normalize(text: string): string {
  return text
    .toLowerCase()
    .replace(/[^\w\s₹+]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

function tokenize(text: string): string[] {
  return normalize(text)
    .split(' ')
    .filter((w) => w.length > 1 && !STOP_WORDS.has(w));
}

function buildKnowledgeBase(): KnowledgeEntry[] {
  const entries: KnowledgeEntry[] = [];

  // 1. Overview / About Visionary Women
  entries.push({
    id: 'about-overview',
    title: 'About Visionary Women',
    sourceLabel: 'Brand Overview',
    keywords: [
      'about', 'overview', 'company', 'firm', 'platform', 'tagline', 'rise',
      'lifting', 'who', 'what', 'intro', 'introduction', 'surat', 'pune',
      'india', 'ca', 'cs', 'cma', 'women-led', 'remote', 'outsourcing',
    ],
    boostPhrases: [
      'what is visionary women',
      'about visionary women',
      'who are you',
      'tell me about visionary women',
      'visionary women kya hai',
    ],
    answer:
      `**${BRAND_INFO.name}** ("*${BRAND_INFO.tagline}*") is a women-led professional services and empowerment platform founded by **${BRAND_INFO.founder.name}**.\n\n` +
      `• **For Businesses:** Delivers end-to-end Accounting, Secretarial (ROC), GST & Income Tax, Auditing, Virtual CFO, RERA/FEMA Legal, and Corporate Branding services.\n` +
      `• **For Women Professionals:** Connects qualified women CAs, CSs, CMAs, and accountants with flexible, remote-first projects, mentorship, and practical upskilling.\n` +
      `• **Locations:** Physical offices in **${BRAND_INFO.locations.join(' & ')}**, serving clients pan-India and globally.\n` +
      `• **Rating:** **${GOOGLE_REVIEWS_META.rating}★** across ${GOOGLE_REVIEWS_META.totalReviews} Google Reviews.`,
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
      'founder', 'crispee', 'morakhiya', 'owner', 'started', 'leader',
      'icai', 'surat', 'tax guru', 'chartered accountant', 'cs', 'ceo',
    ],
    boostPhrases: [
      'who is the founder',
      'crispee morakhiya',
      'founder kaun',
      'about founder',
    ],
    answer:
      `**${BRAND_INFO.founder.name}** — *${BRAND_INFO.founder.title}*\n\n` +
      `"${BRAND_INFO.founder.quote}"\n\n` +
      `**Key Highlights:**\n` +
      BRAND_INFO.founder.bioDetails.map((b) => `• ${b}`).join('\n') +
      `\n\n**Vision:** *${BRAND_INFO.founder.visionQuote}*`,
    actions: [
      { label: 'View Team Section', targetSection: 'team' },
      { label: 'LinkedIn Profile', url: BRAND_INFO.founder.linkedinUrl },
    ],
    followUps: ['Who are the co-founders?', 'What is your Vision & Mission?'],
  });

  // 3. Co-Founders (Combined + Individual)
  entries.push({
    id: 'cofounders-all',
    title: 'Leadership & Co-Founders',
    sourceLabel: 'Meet Our Team',
    keywords: [
      'team', 'cofounder', 'co-founder', 'cofounders', 'co-founders',
      'leadership', 'itisha', 'baid', 'meenakshi', 'sharma', 'members',
    ],
    boostPhrases: ['meet our team', 'who are the co-founders', 'team members', 'leadership team'],
    answer:
      `Visionary Women is led by **${BRAND_INFO.founder.name}** (Founder, Surat) along with two Co-Founders:\n\n` +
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
        ...cf.name.toLowerCase().split(' '),
        cf.location.toLowerCase(),
        ...cf.badges.join(' ').toLowerCase().split(/\W+/),
        ...cf.focusArea.toLowerCase().split(/\W+/),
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

  // 4. All Services Overview + Individual Service Verticals
  entries.push({
    id: 'services-all',
    title: 'All Business Services',
    sourceLabel: 'Services Showcase',
    keywords: [
      'service', 'services', 'business', 'businesses', 'offer', 'offerings',
      'accounting', 'tax', 'gst', 'audit', 'roc', 'legal', 'rera', 'fema',
      'virtual cfo', 'branding', 'digital', 'payroll', 'bookkeeping', 'itr',
    ],
    boostPhrases: [
      'what services',
      'all services',
      'services offered',
      'services kya hai',
      'business services',
    ],
    answer:
      `Visionary Women offers **6 core business service verticals** led by qualified CAs, CSs, and CMAs:\n\n` +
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
        ...s.title.toLowerCase().split(/\W+/),
        ...s.category.toLowerCase().split(/\W+/),
        ...s.features.join(' ').toLowerCase().split(/\W+/),
        ...s.deliverables.join(' ').toLowerCase().split(/\W+/),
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
    title: 'Training & Certificate Courses',
    sourceLabel: 'Courses & Training',
    keywords: [
      'course', 'courses', 'training', 'workshop', 'workshops', 'learn',
      'certificate', 'fees', 'price', 'pricing', 'batch', 'zoho', 'online',
      'ai', 'claude', 'python', 'quickbooks', 'xero', 'us accounting',
      'power bi', 'gst', 'accounts finalization',
    ],
    boostPhrases: [
      'what courses',
      'all courses',
      'courses and fees',
      'training programs',
      'courses kya hai',
      'course fees',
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
        ...c.title.toLowerCase().split(/\W+/),
        ...c.subtitle.toLowerCase().split(/\W+/),
        ...c.highlights.join(' ').toLowerCase().split(/\W+/),
        ...(c.isNewBatch ? ['new', 'batch', 'december', 'dec', '2026', 'upcoming', 'latest', 'level 2'] : []),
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
    title: 'SkillBridge Membership',
    sourceLabel: 'SkillBridge Membership',
    keywords: [
      'skillbridge', 'skill', 'bridge', 'discount', '50%', 'membership',
      'member', 'recordings', '30-day', 'offer', 'off',
    ],
    boostPhrases: ['skillbridge', 'skillbridge membership', '50% off', '50% discount'],
    answer:
      `**SkillBridge Membership** gives finance professionals & learners:\n\n` +
      `• **50% OFF** on all eligible online certificate courses (e.g., AI for Finance L1 at ₹400 / L2 at ₹550, Claude AI at ₹2,500, Python at ₹750, QuickBooks/Xero at ₹1,250, Power BI at ₹250, GST at ₹350)\n` +
      `• **30-day access** to live session recordings on Zoho Meetings\n` +
      `• Ongoing upskilling & community support from Team Visionary Women.`,
    actions: [
      { label: 'View Courses & Prices', targetSection: 'courses' },
      { label: 'Join / Enquire', targetSection: 'contact', contactMode: 'professional' },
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
      'leads', 'meetings', 'category', 'exclusivity', 'guest', 'leaderboard',
      '25%', 'entrepreneur', 'freelancer',
    ],
    boostPhrases: ['networking wings', 'wings membership', 'networking meetings', 'category exclusivity'],
    answer:
      `**Networking Wings** is Visionary Women’s structured professional networking community for women entrepreneurs, freelancers, consultants, and finance professionals.\n\n` +
      `• **Meetings:** Held **twice a month** (member intros, feature presentations, knowledge sharing, guest interactions & referral exchanges) plus 1-to-1s.\n` +
      `• **Category Exclusivity:** Maximum **2 members per business/professional category** (first-come, first-served; one category per member).\n` +
      `• **Lead Priority:** Location-specific leads are offered first to members in that city/region, tracked on a monthly leaderboard.\n` +
      `• **Guests & Perks:** Members can invite guests (subject to guest policy) and Wing Members also get **25% OFF** on eligible batches like AI for Finance Level 2.`,
    actions: [
      { label: 'Read Networking FAQs', targetSection: 'faq' },
      { label: 'Request Wings Details', targetSection: 'contact', contactMode: 'professional' },
    ],
    followUps: ['How can women professionals join?', 'What is SkillBridge Membership?'],
  });

  // 8. Women Empowerment & Career Opportunities
  entries.push({
    id: 'women-empowerment',
    title: 'For Women Professionals (Remote Careers)',
    sourceLabel: 'Women Empowerment',
    keywords: [
      'empowerment', 'career', 'job', 'jobs', 'work', 'flexible', 'remote',
      'restart', 'returnee', 'break', 'join', 'professional', 'freelance',
      'mentorship', 'community', 'opportunity', 'opportunities',
    ],
    boostPhrases: [
      'how to join',
      'join visionary women',
      'career opportunities',
      'remote work',
      'women professionals',
      'work from home',
    ],
    answer:
      `**Continue your career on your own terms** with Visionary Women:\n\n` +
      `• **Flexible Work Hours:** Work remotely on your schedule without compromising personal responsibilities.\n` +
      `• **Meaningful Projects:** Real accounting, taxation, and corporate compliance work for Indian & offshore businesses.\n` +
      `• **Mentorship & Growth:** Guidance from CA Crispee Morakhiya and ICAI/ICSI leaders.\n` +
      `• **Supportive Community:** Join qualified women CAs, CSs, CMAs, and experienced accountants across India—ideal for both practicing professionals and career returnees.`,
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
    title: 'Vision, Mission & Future Plan',
    sourceLabel: 'Vision, Mission & Goals',
    keywords: [
      'vision', 'mission', 'purpose', 'goal', 'goals', 'future', 'plan',
      'roadmap', 'why', 'values', 'nda', 'confidential', 'secure',
    ],
    boostPhrases: ['vision and mission', 'our mission', 'our vision', 'future plan', 'why choose us'],
    answer:
      `**Mission:** *"To empower women professionals and deliver exceptional outsourced solutions to businesses through flexible, remote work opportunities."*\n\n` +
      `**Vision:** *"To build a recognized, women-led platform where qualified professionals can access equal opportunities while balancing personal and professional responsibilities."*\n\n` +
      `**Core Goals & Roadmap:**\n` +
      GOALS_DATA.map((g) => `• **${g.title}:** ${g.highlight}`).join('\n') +
      `\n\n**Future Plan:**\n` +
      FUTURE_PLAN_DATA.map((f) => `• **${f.title}** (${f.tag})`).join('\n') +
      `\n\n**Why Clients Trust Us:** ${BENEFITS_DATA.slice(0, 4).map((b) => b.title).join(' · ')}, plus strict NDA-backed confidentiality.`,
    actions: [{ label: 'View Vision & Mission', targetSection: 'vision' }],
    followUps: ['Who is the founder?', 'What services do you offer?'],
  });

  // 10. Reviews & Testimonials
  entries.push({
    id: 'reviews-testimonials',
    title: 'Client & Member Reviews',
    sourceLabel: 'Google Reviews',
    keywords: [
      'review', 'reviews', 'rating', 'ratings', 'testimonial', 'testimonials',
      'feedback', 'google', 'trust', 'client', 'clients', '4.9', 'stars',
    ],
    boostPhrases: ['google reviews', 'client reviews', 'what do clients say', 'ratings'],
    answer:
      `Visionary Women holds a **${GOOGLE_REVIEWS_META.rating}★ rating** across **${GOOGLE_REVIEWS_META.totalReviews} Google Reviews**!\n\n` +
      `**Recent Highlights:**\n` +
      GOOGLE_REVIEWS.slice(0, 3)
        .map((r) => `• **${r.author}** (${r.rating}★): "${r.text.slice(0, 140)}..."`)
        .join('\n'),
    actions: [
      { label: 'Read Reviews', targetSection: 'reviews' },
      { label: 'View on Google', url: GOOGLE_REVIEWS_META.googleUrl },
    ],
    followUps: ['What services do you offer?', 'How can I contact you?'],
  });

  // 11. Contact, Offices, Timings & Social Links
  entries.push({
    id: 'contact-offices',
    title: 'Contact & Office Locations',
    sourceLabel: 'Contact & Footer',
    keywords: [
      'contact', 'phone', 'number', 'call', 'email', 'mail', 'address',
      'office', 'offices', 'location', 'locations', 'surat', 'pune',
      'piplod', 'homeland', 'timings', 'hours', 'whatsapp', 'youtube',
      'linkedin', 'reach', 'connect',
    ],
    boostPhrases: [
      'contact details',
      'phone number',
      'office address',
      'where is office',
      'office kahan',
      'contact number',
      'email address',
    ],
    answer:
      `**Contact Visionary Women:**\n\n` +
      `• **Phone / WhatsApp:** [${BRAND_INFO.phone}](tel:+919408967987) *(Mon–Sat, 9:30 AM – 6:30 PM IST)*\n` +
      `• **Email:** ${BRAND_INFO.email} *(24-hour response)*\n` +
      `• **Surat Office:** ${BRAND_INFO.address}\n` +
      `• **Presence:** Physical offices in **${BRAND_INFO.locations.join(' & ')}**, serving clients pan-India & globally.\n` +
      `• **Channels:** ${SOCIAL_LINKS.map((s) => s.label).join(' · ')}`,
    actions: [
      { label: 'Open Contact Form', targetSection: 'contact' },
      { label: 'YouTube Channel', url: SOCIAL_LINKS.find((s) => s.id === 'youtube')?.url },
    ],
    followUps: ['What services do you offer?', 'What courses are available?'],
  });

  return entries;
}

const KNOWLEDGE_BASE = buildKnowledgeBase();

const GREETINGS = new Set(['hi', 'hello', 'hey', 'namaste', 'hii', 'hlo', 'good morning', 'good afternoon', 'good evening']);
const THANKS = new Set(['thanks', 'thank you', 'thx', 'shukriya', 'dhanyawad', 'ok', 'okay', 'cool', 'great']);

export function getChatbotReply(rawQuery: string): ChatResponse {
  const normalized = normalize(rawQuery);

  if (!normalized) {
    return {
      text: 'Please type a question about Visionary Women—such as our services, courses, fees, founder, SkillBridge, Networking Wings, or contact details.',
      followUps: ['What services do you offer?', 'Show all courses & fees', 'Who is the founder?'],
    };
  }

  if (GREETINGS.has(normalized)) {
    return {
      text:
        `Hello! Welcome to **${BRAND_INFO.name}** (*${BRAND_INFO.tagline}*). 👋\n\n` +
        `I can help you find anything from this website—services, practical AI & finance courses, SkillBridge discounts, Networking Wings, our leadership team, or contact details. What would you like to know?`,
      followUps: [
        'What services do you offer?',
        'Courses & fees?',
        'New Dec 2026 Batch details',
        'How to join as a woman professional?',
      ],
    };
  }

  if (THANKS.has(normalized)) {
    return {
      text: `You're welcome! Let me know if you need any other details about Visionary Women, or feel free to reach us at **${BRAND_INFO.phone}**.`,
      actions: [{ label: 'Contact Us', targetSection: 'contact' }],
    };
  }

  const queryTokens = tokenize(rawQuery);

  let bestEntry: KnowledgeEntry | null = null;
  let bestScore = 0;

  for (const entry of KNOWLEDGE_BASE) {
    let score = 0;

    // Exact boost phrase match
    for (const phrase of entry.boostPhrases) {
      if (normalized.includes(phrase)) {
        score += 12;
      }
    }

    // Token matches against keywords & title
    const titleLower = entry.title.toLowerCase();
    for (const token of queryTokens) {
      if (titleLower.includes(token)) {
        score += 5;
      }
      for (const kw of entry.keywords) {
        if (kw === token) {
          score += 4;
        } else if (token.length >= 4 && (kw.includes(token) || token.includes(kw))) {
          score += 2;
        }
      }
    }

    if (score > bestScore) {
      bestScore = score;
      bestEntry = entry;
    }
  }

  if (bestEntry && bestScore >= 4) {
    return {
      text: bestEntry.answer,
      sourceLabel: bestEntry.sourceLabel,
      actions: bestEntry.actions,
      followUps: bestEntry.followUps,
    };
  }

  // Fallback when no strong match is found
  return {
    text:
      `I couldn't find an exact match for *"${rawQuery.trim()}"* on the website, but here is what I can help you with:\n\n` +
      `• **Services:** Accounting, GST & Tax, ROC Compliance, Virtual CFO, Legal/RERA, Branding\n` +
      `• **Courses:** AI for Finance, Claude AI, Python, QuickBooks, Xero, US Accounting, Power BI, GST\n` +
      `• **Community:** SkillBridge (50% OFF), Networking Wings, Remote Women Careers\n` +
      `• **Team & Contact:** CA Crispee Morakhiya, Co-Founders, Surat & Pune offices (${BRAND_INFO.phone})`,
    sourceLabel: 'Website Directory',
    actions: [
      { label: 'Explore Services', targetSection: 'services' },
      { label: 'Browse Courses', targetSection: 'courses' },
      { label: 'Contact Team', targetSection: 'contact' },
    ],
    followUps: ['What services do you offer?', 'Show all courses & fees', 'Contact & office address'],
  };
}
