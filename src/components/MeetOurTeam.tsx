import React, { useState } from 'react';
import {
  CheckCircle2,
  ExternalLink,
  Linkedin,
  MapPin,
  Plus,
  Minus,
  Quote
} from 'lucide-react';
import { BRAND_INFO, CO_FOUNDERS_DATA } from '../data/content';

interface TeamMember {
  id: string;
  name: string;
  initials: string;
  role: string;
  qualification: string;
  expertise: string;
  image?: string;
  location: string;
  linkedinUrl?: string;
  badges: string[];
  summary: string;
  quote?: string;
  visionQuote?: string;
  highlights: string[];
}

const TEAM_MEMBERS: TeamMember[] = [
  {
    id: 'crispee-morakhiya',
    name: BRAND_INFO.founder.name,
    initials: 'CM',
    role: 'Founder',
    qualification: 'Chartered Accountant (ICAI) & CS Qualification Background',
    expertise: 'Taxation, Financial Advisory, ICAI Mentorship & Tax Guru Author',
    image: BRAND_INFO.founder.image,
    location: 'Surat, India',
    linkedinUrl: BRAND_INFO.founder.linkedinUrl,
    badges: ['Chartered Accountant', 'ICAI Surat Mentor', 'Tax Guru Author'],
    summary: BRAND_INFO.founder.quote,
    quote: BRAND_INFO.founder.quote,
    visionQuote: BRAND_INFO.founder.visionQuote,
    highlights: BRAND_INFO.founder.bioDetails,
  },
  ...CO_FOUNDERS_DATA.map((person) => ({
    id: person.id,
    name: person.name,
    initials: person.initials,
    role: person.role,
    qualification: person.badges.slice(0, 2).join(' · '),
    expertise: person.focusArea,
    image: person.image,
    location: person.location,
    linkedinUrl: person.linkedinUrl,
    badges: person.badges,
    summary: person.summary,
    highlights: person.highlights,
  })),
];

export const MeetOurTeam: React.FC = () => {
  const [expandedId, setExpandedId] = useState<string | null>(null);

  const toggleMember = (id: string) => {
    setExpandedId((prev) => (prev === id ? null : id));
  };

  const founder = TEAM_MEMBERS[0];
  const coFounders = TEAM_MEMBERS.slice(1);

  const renderMemberCard = (member: TeamMember, isFounder: boolean = false) => {
    const isOpen = expandedId === member.id;
    return (
      <div
        key={member.id}
        className={`rounded-2xl border bg-white transition-all duration-300 ${
          isOpen
            ? 'border-brand-gold/60 shadow-card-hover'
            : 'border-brand-border hover:border-brand-navy/30 shadow-sm'
        } ${isFounder ? 'ring-1 ring-brand-gold/25' : ''}`}
      >
        {/* Member Summary Header */}
        <button
          type="button"
          onClick={() => toggleMember(member.id)}
          aria-expanded={isOpen}
          className="w-full p-4 sm:p-5 lg:p-6 flex items-center justify-between gap-4 text-left cursor-pointer group rounded-2xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-gold focus-visible:ring-inset"
        >
          <div className="flex flex-col sm:flex-row items-center sm:items-center gap-4 sm:gap-5 min-w-0 flex-1 text-center sm:text-left">
            {member.image ? (
              <img
                src={member.image}
                alt={`${member.name}, ${member.role} at Visionary Women (${member.location})`}
                width={128}
                height={128}
                loading="lazy"
                decoding="async"
                className="w-24 h-24 sm:w-28 sm:h-28 md:w-32 md:h-32 rounded-2xl object-cover object-top flex-shrink-0 border-2 border-brand-gold/40 bg-brand-bgAlt shadow-sm"
              />
            ) : (
              <div className="w-24 h-24 sm:w-28 sm:h-28 md:w-32 md:h-32 rounded-2xl bg-brand-navy text-white font-bold text-2xl sm:text-3xl flex items-center justify-center flex-shrink-0 border-2 border-brand-gold/40 shadow-sm">
                {member.initials}
              </div>
            )}

            <div className="min-w-0 flex-1 space-y-1.5">
              <div className="flex flex-wrap items-center justify-center sm:justify-start gap-2">
                <h3
                  className={`text-base sm:text-lg font-bold leading-snug transition-colors ${
                    isOpen ? 'text-brand-goldText' : 'text-brand-navy group-hover:text-brand-goldText'
                  }`}
                >
                  {member.name}
                </h3>
                <span className="px-2.5 py-0.5 rounded-full bg-brand-gold/15 text-brand-navy text-[11px] font-semibold">
                  {member.role}
                </span>
              </div>

              <div className="inline-flex items-center justify-center sm:justify-start space-x-1.5 text-xs font-semibold text-brand-navy">
                <MapPin className="w-3.5 h-3.5 text-brand-gold flex-shrink-0" />
                <span>{member.location}</span>
              </div>

              <p className="text-xs sm:text-sm font-medium text-brand-text">
                {member.qualification}
              </p>
              <p className="text-xs text-brand-muted line-clamp-2 sm:line-clamp-none">
                {member.expertise}
              </p>
            </div>
          </div>

          {/* Dropdown Toggle */}
          <span
            className={`w-8 h-8 sm:w-9 sm:h-9 rounded-full flex items-center justify-center flex-shrink-0 transition-all duration-200 self-start sm:self-center ${
              isOpen
                ? 'bg-brand-gold text-brand-navy'
                : 'bg-brand-bgAlt text-brand-navy group-hover:bg-brand-navy group-hover:text-white'
            }`}
          >
            {isOpen ? <Minus className="w-4 h-4" /> : <Plus className="w-4 h-4" />}
          </span>
        </button>

        {/* Dropdown Full Details (Smooth CSS Height Transition) */}
        <div
          aria-hidden={!isOpen}
          className={`grid transition-[grid-template-rows,opacity] duration-300 ease-out ${
            isOpen ? 'grid-rows-[1fr] opacity-100 visible' : 'grid-rows-[0fr] opacity-0 invisible'
          }`}
        >
          <div className="overflow-hidden">
            <div className="border-t border-brand-border px-4 sm:px-6 py-5 sm:py-6 space-y-5">
              {/* Badges */}
              <div className="flex flex-wrap gap-2">
                {member.badges.map((badge) => (
                  <span
                    key={badge}
                    className="px-3 py-1 rounded-full bg-brand-bgAlt border border-brand-border text-xs font-medium text-brand-navy"
                  >
                    {badge}
                  </span>
                ))}
              </div>

              {/* Quote or Summary */}
              {member.quote ? (
                <div className="space-y-3">
                  <div className="flex items-start gap-2.5">
                    <Quote className="w-5 h-5 text-brand-gold flex-shrink-0 mt-0.5 opacity-70" />
                    <blockquote className="text-sm text-brand-text leading-relaxed">
                      "{member.quote}"
                    </blockquote>
                  </div>
                  {member.visionQuote && (
                    <div className="bg-brand-bgAlt rounded-xl p-3.5 border border-brand-border text-xs sm:text-sm text-brand-muted">
                      <span className="font-semibold text-brand-navy">Vision: </span>
                      "{member.visionQuote}"
                    </div>
                  )}
                </div>
              ) : (
                <p className="text-sm text-brand-text leading-relaxed">
                  {member.summary}
                </p>
              )}

              {/* Profile & Expertise Highlights */}
              <div className="space-y-2.5">
                <h4 className="text-xs font-bold uppercase tracking-[0.12em] text-brand-muted">
                  Profile &amp; Expertise
                </h4>
                <div className="grid grid-cols-1 gap-2.5">
                  {member.highlights.map((item, idx) => (
                    <div
                      key={idx}
                      className="flex items-start space-x-2.5 p-3 bg-brand-bgAlt rounded-lg text-xs sm:text-sm text-brand-muted"
                    >
                      <CheckCircle2 className="w-4 h-4 text-brand-gold flex-shrink-0 mt-0.5" />
                      <span>{item}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Footer: Location + LinkedIn */}
              <div className="pt-3 border-t border-brand-border flex flex-wrap items-center justify-between gap-3">
                <span className="inline-flex items-center space-x-1.5 text-xs font-medium text-brand-navy">
                  <MapPin className="w-3.5 h-3.5 text-brand-gold" />
                  <span>{member.location}</span>
                </span>

                {member.linkedinUrl && (
                  <a
                    href={member.linkedinUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center space-x-1.5 min-h-[48px] px-4 py-2.5 rounded-lg bg-brand-navy text-white text-xs font-semibold hover:bg-brand-gold hover:text-brand-navy transition-colors"
                  >
                    <Linkedin className="w-3.5 h-3.5" />
                    <span>LinkedIn Profile</span>
                    <ExternalLink className="w-3 h-3" />
                  </a>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  };

  return (
    <section
      id="team"
      className="section-padding bg-brand-bgAlt scroll-mt-20 border-t border-brand-border"
    >
      <div className="section-container">
        {/* Header */}
        <div className="max-w-2xl mx-auto text-center mb-8 sm:mb-10 space-y-2.5">
          <span className="section-label">Our Leadership</span>
          <h2 className="section-heading">Meet Our Team</h2>
          <p className="text-sm sm:text-base text-brand-muted leading-relaxed">
            Click on any team member to view their full profile, qualifications, and areas of expertise.
          </p>
        </div>

        {/* Triangular Team Layout: Founder on top, Co-Founders below */}
        <div className="max-w-6xl mx-auto space-y-5 sm:space-y-6">
          {/* Top of Triangle: Founder */}
          <div className="max-w-2xl mx-auto">
            {renderMemberCard(founder, true)}
          </div>

          {/* Base of Triangle: Co-Founders */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5 sm:gap-6 items-start">
            {coFounders.map((person) => renderMemberCard(person, false))}
          </div>
        </div>
      </div>
    </section>
  );
};
