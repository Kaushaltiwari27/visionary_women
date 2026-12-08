export interface MemoryPhoto {
  id: string;
  src: string;
  title: string;
  category: 'events' | 'community' | 'team' | 'workshops';
  location: string;
  caption: string;
  objectPosition?: string;
}

export const MEMORIES_PHOTOS: MemoryPhoto[] = [
  {
    id: "mem-1",
    src: "/assets/memories/vw-09.webp",
    title: "Tally MSME Honours 2025 Award Ceremony",
    category: "events",
    location: "Tally MSME Honours Stage",
    caption: "CA Crispee Morakhiya honored on stage at Tally MSME Honours 2025 representing Visionary Women, Surat.",
    objectPosition: "50% 28%"
  },
  {
    id: "mem-2",
    src: "/assets/memories/vw-04.webp",
    title: "ICAI AI Innovation Summit 2025 Delegation",
    category: "events",
    location: "ICAI Summit Convention",
    caption: "Visionary Women Chartered Accountants and delegates representing women-led finance leadership at ICAI AI Innovation Summit 2025.",
    objectPosition: "50% 28%"
  },
  {
    id: "mem-3",
    src: "/assets/memories/vw-13.webp",
    title: "Annual Community Dinner & Fellowship",
    category: "community",
    location: "Surat & Pune Chapter",
    caption: "Celebrating milestones, collaboration, and camaraderie across our expanding network of finance professionals.",
    objectPosition: "50% 40%"
  },
  {
    id: "mem-4",
    src: "/assets/memories/vw-15.webp",
    title: "Core Advisory Team Strategy Meet",
    category: "team",
    location: "Executive Lounge",
    caption: "Our leadership and advisory team aligning on client delivery, compliance excellence, and remote-first operations.",
    objectPosition: "50% 22%"
  },
  {
    id: "mem-5",
    src: "/assets/memories/vw-18.webp",
    title: "Keynote Address at Tally MSME Honours 2025",
    category: "events",
    location: "Main Auditorium",
    caption: "CA Crispee Morakhiya sharing the Visionary Women mission of empowering MSMEs and women finance professionals.",
    objectPosition: "50% 20%"
  },
  {
    id: "mem-6",
    src: "/assets/memories/vw-38.webp",
    title: "Executive Knowledge Exchange",
    category: "workshops",
    location: "Summit Concourse",
    caption: "Interactive dialogue on modern accounting workflows, advisory practice scaling, and compliance automation.",
    objectPosition: "50% 22%"
  },
  {
    id: "mem-7",
    src: "/assets/memories/vw-07.webp",
    title: "Tally MSME Honours 2025 Recognition",
    category: "events",
    location: "Awards Gala",
    caption: "Celebrating national recognition for impact and growth in the MSME financial advisory ecosystem.",
    objectPosition: "50% 15%"
  },
  {
    id: "mem-8",
    src: "/assets/memories/vw-39.webp",
    title: "Women Leadership Cohort",
    category: "team",
    location: "National Summit",
    caption: "Senior professionals and practice leads driving institutional-grade accounting and governance solutions.",
    objectPosition: "50% 22%"
  },
  {
    id: "mem-9",
    src: "/assets/memories/vw-01.webp",
    title: "ICAI Conference Delegate Fellowship",
    category: "events",
    location: "Conference Hall",
    caption: "Connecting with fellow Chartered Accountants and industry leaders at the national summit.",
    objectPosition: "50% 18%"
  },
  {
    id: "mem-10",
    src: "/assets/memories/vw-02.webp",
    title: "ICAI AI Innovation Summit Group Portrait",
    category: "events",
    location: "ICAI Summit Stage",
    caption: "Women CAs and finance specialists exploring AI-driven transformation in accounting and audit.",
    objectPosition: "50% 30%"
  },
  {
    id: "mem-11",
    src: "/assets/memories/vw-03.webp",
    title: "AI Innovation Summit Trio",
    category: "events",
    location: "ICAI Summit Pavilion",
    caption: "Representing Visionary Women at the forefront of AI adoption in Indian chartered accountancy.",
    objectPosition: "50% 35%"
  },
  {
    id: "mem-12",
    src: "/assets/memories/vw-05.webp",
    title: "Summit Sisterhood Selfie",
    category: "community",
    location: "ICAI AI Summit",
    caption: "Candid moments of joy and mentorship among women Chartered Accountants at the summit.",
    objectPosition: "50% 42%"
  },
  {
    id: "mem-13",
    src: "/assets/memories/vw-06.webp",
    title: "ICAI Summit Leadership Panel",
    category: "events",
    location: "ICAI Convention Center",
    caption: "Collaborating with fellow practitioners on future-ready financial advisory and technology.",
    objectPosition: "50% 30%"
  },
  {
    id: "mem-14",
    src: "/assets/memories/vw-08.webp",
    title: "FinTech & Accounting Tech Expo Visit",
    category: "community",
    location: "Exhibition Pavilion",
    caption: "Exploring cloud accounting tools and automated compliance platforms with our delegate group.",
    objectPosition: "50% 25%"
  },
  {
    id: "mem-15",
    src: "/assets/memories/vw-10.webp",
    title: "Shared Victory at Tally MSME Honours",
    category: "events",
    location: "Tally MSME Honours",
    caption: "Celebrating the award milestone together with colleagues and mentors.",
    objectPosition: "50% 18%"
  },
  {
    id: "mem-16",
    src: "/assets/memories/vw-11.webp",
    title: "Team Outreach & Chapter Representatives",
    category: "team",
    location: "Community Event",
    caption: "Dedicated chapter representatives championing flexible career opportunities for women in finance.",
    objectPosition: "50% 16%"
  },
  {
    id: "mem-17",
    src: "/assets/memories/vw-12.webp",
    title: "Office Collaboration & Mentorship",
    category: "team",
    location: "Surat Operations Hub",
    caption: "Building a supportive, high-trust work culture for remote and hybrid finance professionals.",
    objectPosition: "50% 20%"
  },
  {
    id: "mem-18",
    src: "/assets/memories/vw-14.webp",
    title: "ICAI CA Women Leadership Conclave",
    category: "events",
    location: "WIRC Conclave Hall",
    caption: "Participating in the ICAI Women Leadership Conclave — Aspire, Act & Shine.",
    objectPosition: "50% 28%"
  },
  {
    id: "mem-19",
    src: "/assets/memories/vw-16.webp",
    title: "Chai & Strategy Meetup",
    category: "community",
    location: "Surat Chapter",
    caption: "Informal peer-mentorship conversations over chai, sharing career and entrepreneurship insights.",
    objectPosition: "50% 18%"
  },
  {
    id: "mem-20",
    src: "/assets/memories/vw-17.webp",
    title: "Conference Delegates Circle",
    category: "community",
    location: "Convention Venue",
    caption: "Women finance leaders uniting across cities to strengthen our national professional network.",
    objectPosition: "50% 25%"
  },
  {
    id: "mem-21",
    src: "/assets/memories/vw-19.webp",
    title: "Client & Partner Field Meet",
    category: "community",
    location: "Pune Chapter",
    caption: "Connecting with business partners and advisors after a productive client review session.",
    objectPosition: "50% 20%"
  },
  {
    id: "mem-22",
    src: "/assets/memories/vw-20.webp",
    title: "Community Celebration Gathering",
    category: "community",
    location: "Annual Meetup",
    caption: "A full house of Visionary Women members, mentors, and partners celebrating shared growth.",
    objectPosition: "50% 42%"
  },
  {
    id: "mem-23",
    src: "/assets/memories/vw-21.webp",
    title: "Institutional Recognition & Appreciation",
    category: "events",
    location: "Executive Suite",
    caption: "Receiving a token of appreciation for contributions to professional mentorship and financial literacy.",
    objectPosition: "50% 20%"
  },
  {
    id: "mem-24",
    src: "/assets/memories/vw-22.webp",
    title: "Roundtable Coffee Session",
    category: "community",
    location: "Pune Networking Lounge",
    caption: "Interactive brainstorming on outsourced CFO services, taxation updates, and team scaling.",
    objectPosition: "50% 28%"
  },
  {
    id: "mem-25",
    src: "/assets/memories/vw-23.webp",
    title: "Leadership Conclave Partners",
    category: "events",
    location: "Summit Reception",
    caption: "Representing women-led financial entrepreneurship at national business forums.",
    objectPosition: "50% 16%"
  },
  {
    id: "mem-26",
    src: "/assets/memories/vw-24.webp",
    title: "Corporate Advisory Networking",
    category: "events",
    location: "Executive Forum",
    caption: "Engaging with industry executives and corporate leaders on governance and compliance.",
    objectPosition: "50% 25%"
  },
  {
    id: "mem-27",
    src: "/assets/memories/vw-25.webp",
    title: "Evening Networking & Fellowship",
    category: "community",
    location: "Leadership Mixer",
    caption: "Strengthening cross-functional bonds among entrepreneurs, CAs, and corporate advisors.",
    objectPosition: "50% 18%"
  },
  {
    id: "mem-28",
    src: "/assets/memories/vw-26.webp",
    title: "Surat Community Outreach",
    category: "community",
    location: "Surat City",
    caption: "Grassroots engagement with local business owners and MSME stakeholders.",
    objectPosition: "50% 20%"
  },
  {
    id: "mem-29",
    src: "/assets/memories/vw-27.webp",
    title: "Business Leaders Summit Lobby",
    category: "events",
    location: "Grand Convention Hall",
    caption: "Building strategic partnerships with founders and financial leaders across India.",
    objectPosition: "50% 22%"
  },
  {
    id: "mem-30",
    src: "/assets/memories/vw-28.webp",
    title: "Women Professionals Collective",
    category: "community",
    location: "Conference Hall",
    caption: "Qualified women CAs and CSs coming together to champion flexible, dignified careers.",
    objectPosition: "50% 25%"
  },
  {
    id: "mem-31",
    src: "/assets/memories/vw-29.webp",
    title: "Executive Summit Arrival",
    category: "community",
    location: "Hotel Concourse",
    caption: "Connecting with industry peers ahead of the national leadership sessions.",
    objectPosition: "50% 22%"
  },
  {
    id: "mem-32",
    src: "/assets/memories/vw-30.webp",
    title: "Annual Gala & Cultural Evening",
    category: "events",
    location: "Gala Venue",
    caption: "Celebrating tradition, professionalism, and sisterhood at the annual conference gala.",
    objectPosition: "50% 16%"
  },
  {
    id: "mem-33",
    src: "/assets/memories/vw-31.webp",
    title: "Conference Honors & Fellowship",
    category: "events",
    location: "Summit Ballroom",
    caption: "Warm camaraderie among women leaders at the national chartered accountants gathering.",
    objectPosition: "50% 15%"
  },
  {
    id: "mem-34",
    src: "/assets/memories/vw-32.webp",
    title: "Leadership Conclave Evening",
    category: "events",
    location: "Convention Ballroom",
    caption: "Sharing inspiring journeys of resilience and professional excellence.",
    objectPosition: "50% 16%"
  },
  {
    id: "mem-35",
    src: "/assets/memories/vw-33.webp",
    title: "Summit Delegates Portrait",
    category: "events",
    location: "ICAI Conference",
    caption: "Standing together in support of women's financial independence and career continuity.",
    objectPosition: "50% 15%"
  },
  {
    id: "mem-36",
    src: "/assets/memories/vw-34.webp",
    title: "We Rise by Lifting Others",
    category: "community",
    location: "National Summit",
    caption: "Embodying the core ethos of Visionary Women — mutual support and collective growth.",
    objectPosition: "50% 18%"
  },
  {
    id: "mem-37",
    src: "/assets/memories/vw-35.webp",
    title: "ICAI Delegate Spotlight",
    category: "events",
    location: "ICAI Conclave",
    caption: "Representing our community with pride at the national ICAI professional conclave.",
    objectPosition: "50% 15%"
  },
  {
    id: "mem-38",
    src: "/assets/memories/vw-36.webp",
    title: "Tally Solutions Tech Workshop",
    category: "workshops",
    location: "Tally Exhibition Booth",
    caption: "Hands-on exploration of Tally automation and digital accounting workflows for MSMEs.",
    objectPosition: "50% 25%"
  },
  {
    id: "mem-39",
    src: "/assets/memories/vw-37.webp",
    title: "Conference Trio & Mentors",
    category: "community",
    location: "Summit Hall",
    caption: "Three pillars of mentorship sharing insights on practice management and growth.",
    objectPosition: "50% 20%"
  },
  {
    id: "mem-40",
    src: "/assets/memories/vw-40.webp",
    title: "Mentorship & Sisterhood",
    category: "community",
    location: "Surat Chapter",
    caption: "Heartfelt conversations strengthening our community of women finance leaders.",
    objectPosition: "50% 16%"
  },
  {
    id: "mem-41",
    src: "/assets/memories/vw-41.webp",
    title: "CA Crispee Morakhiya — Founder",
    category: "team",
    location: "Executive Portrait",
    caption: "Founder CA Crispee Morakhiya leading Visionary Women toward becoming a top-tier women-led firm.",
    objectPosition: "50% 15%"
  },
  {
    id: "mem-42",
    src: "/assets/memories/vw-42.webp",
    title: "National Conference Delegation",
    category: "community",
    location: "Convention Center",
    caption: "Our growing delegation of women CAs, CSs, and finance specialists from across India.",
    objectPosition: "50% 22%"
  }
];
