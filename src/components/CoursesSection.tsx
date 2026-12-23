import React, { useEffect, useState } from 'react';
import {
  Clock,
  Monitor,
  Download,
  CheckCircle2,
  Award,
  Send,
  Plus,
  Minus,
  Sparkles,
  FileSpreadsheet,
  Video,
  BadgePercent,
  ExternalLink,
  Search,
  X,
  ChevronsUpDown,
  CreditCard
} from 'lucide-react';
import { COURSE_SECTIONS, CourseItem } from '../data/courses';
import { CoursePaymentModal } from './CoursePaymentModal';

interface CoursesSectionProps {
  onOpenContact: (mode?: string, serviceTitle?: string) => void;
}

const getCourseIcon = (courseId: string) => {
  switch (courseId) {
    case 'claude-ai-finance':
      return (
        <div className="w-10 h-10 sm:w-11 sm:h-11 rounded-xl bg-[#D97757]/12 border border-[#D97757]/30 flex items-center justify-center flex-shrink-0">
          <svg viewBox="0 0 24 24" className="w-5 h-5" fill="none" aria-hidden="true">
            <path
              d="M12 2.5V7.5M12 16.5V21.5M2.5 12H7.5M16.5 12H21.5M5.28 5.28L8.82 8.82M15.18 15.18L18.72 18.72M18.72 5.28L15.18 8.82M8.82 15.18L5.28 18.72"
              stroke="#C96442"
              strokeWidth="2.2"
              strokeLinecap="round"
            />
            <circle cx="12" cy="12" r="2.1" fill="#C96442" />
          </svg>
        </div>
      );

    case 'ai-finance-professionals-level-2':
      return (
        <div className="w-10 h-10 sm:w-11 sm:h-11 rounded-xl bg-gradient-to-br from-brand-navy to-[#1d3a6e] border border-brand-gold/60 text-brand-gold flex items-center justify-center flex-shrink-0 shadow-sm">
          <Sparkles className="w-5 h-5" />
        </div>
      );

    case 'ai-finance-professionals':
      return (
        <div className="w-10 h-10 sm:w-11 sm:h-11 rounded-xl bg-indigo-50 border border-indigo-200 text-indigo-600 flex items-center justify-center flex-shrink-0">
          <Sparkles className="w-5 h-5" />
        </div>
      );

    case 'python-financial-automation':
      return (
        <div className="w-10 h-10 sm:w-11 sm:h-11 rounded-xl bg-[#3776AB]/10 border border-[#3776AB]/25 flex items-center justify-center flex-shrink-0">
          <svg viewBox="0 0 24 24" className="w-5 h-5" fill="none" aria-hidden="true">
            <path
              d="M11.9 3C8.9 3 9.1 4.3 9.1 4.3L9.1 6.4H12.1V7.1H7.1C7.1 7.1 4.5 6.8 4.5 10C4.5 13.2 6.8 13 6.8 13H8.3V11.3C8.3 11.3 8.2 9.2 10.4 9.2H13.7C13.7 9.2 15.5 9.2 15.5 7.4V4.7C15.5 4.7 15.8 3 11.9 3ZM10.4 4.1C10.8 4.1 11.1 4.4 11.1 4.8C11.1 5.2 10.8 5.5 10.4 5.5C10 5.5 9.7 5.2 9.7 4.8C9.7 4.4 10 4.1 10.4 4.1Z"
              fill="#3776AB"
            />
            <path
              d="M12.1 21C15.1 21 14.9 19.7 14.9 19.7L14.9 17.6H11.9V16.9H16.9C16.9 16.9 19.5 17.2 19.5 14C19.5 10.8 17.2 11 17.2 11H15.7V12.7C15.7 12.7 15.8 14.8 13.6 14.8H10.3C10.3 14.8 8.5 14.8 8.5 16.6V19.3C8.5 19.3 8.2 21 12.1 21ZM13.6 19.9C13.2 19.9 12.9 19.6 12.9 19.2C12.9 18.8 13.2 18.5 13.6 18.5C14 18.5 14.3 18.8 14.3 19.2C14.3 19.6 14 19.9 13.6 19.9Z"
              fill="#E5A910"
            />
          </svg>
        </div>
      );

    case 'quickbooks-online':
      return (
        <div className="w-10 h-10 sm:w-11 sm:h-11 rounded-full bg-[#2CA01C] text-white flex items-center justify-center flex-shrink-0 shadow-sm">
          <span className="text-xs sm:text-sm font-extrabold tracking-tight lowercase">qb</span>
        </div>
      );

    case 'mastering-xero':
      return (
        <div className="w-10 h-10 sm:w-11 sm:h-11 rounded-full bg-[#13B5EA] text-white flex items-center justify-center flex-shrink-0 shadow-sm">
          <span className="text-[10px] sm:text-[11px] font-bold tracking-tight lowercase">xero</span>
        </div>
      );

    case 'power-bi-mastery':
      return (
        <div className="w-10 h-10 sm:w-11 sm:h-11 rounded-xl bg-[#F2C811]/15 border border-[#E5A910]/35 flex items-center justify-center flex-shrink-0">
          <svg viewBox="0 0 24 24" className="w-5 h-5" fill="none" aria-hidden="true">
            <rect x="4" y="13" width="3.5" height="7" rx="1" fill="#C98A00" />
            <rect x="9.75" y="9" width="3.5" height="11" rx="1" fill="#E5A910" />
            <rect x="15.5" y="4.5" width="3.5" height="15.5" rx="1" fill="#F2C811" />
          </svg>
        </div>
      );

    case 'accounts-finalization':
      return (
        <div className="w-10 h-10 sm:w-11 sm:h-11 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-700 flex items-center justify-center flex-shrink-0">
          <FileSpreadsheet className="w-5 h-5" />
        </div>
      );

    case 'us-taxation-individuals':
      return (
        <div className="w-10 h-10 sm:w-11 sm:h-11 rounded-xl bg-gradient-to-br from-brand-navy to-[#1d3a6e] border border-brand-gold/60 text-brand-gold flex items-center justify-center flex-shrink-0 shadow-sm">
          <span className="text-[11px] font-extrabold tracking-tight">1040</span>
        </div>
      );

    case 'us-accounting':
      return (
        <div className="w-10 h-10 sm:w-11 sm:h-11 rounded-xl bg-sky-50 border border-sky-200 text-brand-navy flex items-center justify-center flex-shrink-0">
          <span className="text-[11px] font-extrabold tracking-tight text-brand-navy">US</span>
        </div>
      );

    case 'gst-essentials-3-days':
      return (
        <div className="w-10 h-10 sm:w-11 sm:h-11 rounded-xl bg-sky-50 border border-sky-200 text-brand-navy flex items-center justify-center flex-shrink-0">
          <span className="text-[11px] font-extrabold tracking-tight text-brand-navy">GST</span>
        </div>
      );

    default:
      return (
        <div className="w-10 h-10 sm:w-11 sm:h-11 rounded-xl bg-brand-navy/8 border border-brand-navy/15 text-brand-navy flex items-center justify-center flex-shrink-0">
          <FileSpreadsheet className="w-5 h-5" />
        </div>
      );
  }
};

interface CourseWithTrack extends CourseItem {
  trackTitle: string;
}

export const CoursesSection: React.FC<CoursesSectionProps> = ({
  onOpenContact,
}) => {
  const [activeTrack, setActiveTrack] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [expandedIds, setExpandedIds] = useState<string[]>([
    'us-taxation-individuals',
    'ai-finance-professionals-level-2',
  ]);
  const [payingCourse, setPayingCourse] = useState<CourseItem | null>(null);

  // Open enrollment modal directly when visited with ?enroll=<course-id> or #enroll-<course-id>
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const hashMatch = window.location.hash.match(/^#enroll-(.+)$/);
    const targetId = (params.get('enroll') || params.get('course') || hashMatch?.[1] || '').trim();
    if (!targetId) return;

    const matched = COURSE_SECTIONS.flatMap((g) => g.courses).find((c) => c.id === targetId);
    if (!matched) return;

    setExpandedIds((prev) => (prev.includes(matched.id) ? prev : [...prev, matched.id]));
    setPayingCourse(matched);
    document.getElementById('courses')?.scrollIntoView({ behavior: 'auto' });
  }, []);

  const rawCourses: CourseWithTrack[] = COURSE_SECTIONS.flatMap((group) =>
    group.courses.map((course) => ({ ...course, trackTitle: group.title }))
  );

  // Surface live batches first in the "All Courses" view
  const allCourses: CourseWithTrack[] = [
    ...rawCourses.filter((c) => c.isLive),
    ...rawCourses.filter((c) => !c.isLive),
  ];

  const trackFilteredCourses =
    activeTrack === 'all'
      ? allCourses
      : allCourses.filter((c) => {
          const group = COURSE_SECTIONS.find((g) => g.id === activeTrack);
          return group?.courses.some((gc) => gc.id === c.id);
        });

  const normalizedQuery = searchQuery.trim().toLowerCase();
  const visibleCourses = normalizedQuery
    ? trackFilteredCourses.filter(
        (c) =>
          c.title.toLowerCase().includes(normalizedQuery) ||
          c.subtitle.toLowerCase().includes(normalizedQuery) ||
          c.trackTitle.toLowerCase().includes(normalizedQuery)
      )
    : trackFilteredCourses;

  const allVisibleExpanded =
    visibleCourses.length > 0 && visibleCourses.every((c) => expandedIds.includes(c.id));

  const toggleCourse = (id: string) => {
    setExpandedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const toggleExpandAll = () => {
    if (allVisibleExpanded) {
      setExpandedIds([]);
    } else {
      setExpandedIds(visibleCourses.map((c) => c.id));
    }
  };

  return (
    <section
      id="courses"
      className="section-padding bg-white scroll-mt-20 border-t border-brand-border"
    >
      <div className="section-container">
        {/* Clean Centered / Balanced Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-8">
          <div className="max-w-2xl space-y-3">
            <span className="section-label">Skill Up &amp; Upskill</span>
            <h2 className="section-heading">
              Practical Courses &amp; Workshops
            </h2>
            <p className="text-brand-muted leading-relaxed text-sm sm:text-base">
              100% practical, online and pre-recorded certificate courses designed for Chartered Accountants,
              finance professionals, students, and women restarting or scaling their careers.
            </p>
          </div>

          {/* SkillBridge Value Callout */}
          <a
            href="https://untitled-ssqjogx.gamma.site/"
            target="_blank"
            rel="noopener noreferrer"
            className="relative inline-flex items-center gap-3.5 px-4 sm:px-5 py-3.5 rounded-2xl bg-gradient-to-r from-brand-navy via-[#1d3a6e] to-brand-navy text-white border-2 border-brand-gold shadow-lg hover:shadow-xl hover:-translate-y-0.5 transition-all duration-300 w-full sm:w-auto self-start lg:self-auto group overflow-hidden min-h-[56px]"
          >
            <div className="relative w-11 h-11 rounded-xl bg-gradient-to-br from-brand-gold to-amber-400 text-brand-navy flex items-center justify-center flex-shrink-0 shadow-md group-hover:scale-105 transition-transform">
              <BadgePercent className="w-6 h-6 stroke-[2.25]" />
              <span className="absolute -top-1.5 -right-1.5 w-5 h-5 rounded-full bg-emerald-400 text-brand-navy flex items-center justify-center shadow-sm">
                <Sparkles className="w-3 h-3" />
              </span>
            </div>
            <div className="text-xs leading-snug">
              <div className="flex flex-wrap items-center gap-2">
                <span className="font-bold text-white group-hover:text-brand-gold transition-colors inline-flex items-center gap-1.5 text-sm">
                  <span>SkillBridge Membership</span>
                  <ExternalLink className="w-3.5 h-3.5 opacity-80 group-hover:opacity-100" />
                </span>
                <span className="px-2 py-0.5 rounded-full bg-emerald-400 text-brand-navy text-[10px] font-extrabold uppercase tracking-wider shadow-sm">
                  50% OFF
                </span>
                <span className="px-2 py-0.5 rounded-full bg-brand-gold/20 border border-brand-gold/40 text-brand-gold text-[10px] font-bold">
                  ₹2,360/- (incl. GST) · Till Mar 2027
                </span>
              </div>
              <div className="text-white/80 mt-0.5">Till March 2027 · 50% OFF on eligible courses · 30-day recordings</div>
            </div>
          </a>
        </div>

        {/* Clean Segmented Filter Tabs */}
        <div
          role="tablist"
          aria-label="Course tracks"
          className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-2 mb-4 border-b border-brand-border"
        >
          <button
            type="button"
            role="tab"
            aria-selected={activeTrack === 'all'}
            onClick={() => {
              setActiveTrack('all');
              setExpandedIds([]);
            }}
            className={`min-h-[48px] px-4 py-2.5 rounded-lg text-xs sm:text-sm font-semibold whitespace-nowrap transition-all ${
              activeTrack === 'all'
                ? 'bg-brand-navy text-white shadow-sm'
                : 'text-brand-muted hover:text-brand-navy hover:bg-brand-bgAlt'
            }`}
          >
            All Courses ({allCourses.length})
          </button>
          {COURSE_SECTIONS.map((group) => (
            <button
              key={group.id}
              type="button"
              role="tab"
              aria-selected={activeTrack === group.id}
              onClick={() => {
                setActiveTrack(group.id);
                setExpandedIds([]);
              }}
              className={`min-h-[48px] px-4 py-2.5 rounded-lg text-xs sm:text-sm font-semibold whitespace-nowrap transition-all ${
                activeTrack === group.id
                  ? 'bg-brand-navy text-white shadow-sm'
                  : 'text-brand-muted hover:text-brand-navy hover:bg-brand-bgAlt'
              }`}
            >
              {group.title} ({group.courses.length})
            </button>
          ))}
        </div>

        {/* Quick Search + Expand/Collapse All Bar */}
        <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3 mb-6">
          <div className="relative flex-1 max-w-md">
            <Search className="w-4 h-4 text-brand-muted absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search courses (e.g. GST, QuickBooks, AI, Python)..."
              aria-label="Search courses"
              className="w-full min-h-[44px] pl-10 pr-10 py-2 rounded-xl border border-brand-border bg-brand-bgAlt/60 text-sm text-brand-text placeholder-brand-muted/70 focus:bg-white focus:border-brand-navy focus:outline-none focus:ring-2 focus:ring-brand-navy/10 transition-all"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => setSearchQuery('')}
                aria-label="Clear search"
                className="absolute right-1.5 top-1/2 -translate-y-1/2 min-w-[36px] min-h-[36px] flex items-center justify-center rounded-lg text-brand-muted hover:text-brand-navy hover:bg-brand-border/40 transition-colors"
              >
                <X className="w-4 h-4" />
              </button>
            )}
          </div>

          <div className="flex items-center justify-between sm:justify-end gap-3">
            <span className="text-xs text-brand-muted font-medium">
              Showing {visibleCourses.length} of {trackFilteredCourses.length}
            </span>
            {visibleCourses.length > 0 && (
              <button
                type="button"
                onClick={toggleExpandAll}
                className="inline-flex items-center space-x-1.5 min-h-[44px] px-3.5 py-2 rounded-xl border border-brand-border bg-white text-xs font-semibold text-brand-navy hover:border-brand-navy hover:bg-brand-bgAlt transition-colors whitespace-nowrap"
              >
                <ChevronsUpDown className="w-3.5 h-3.5 text-brand-goldText" />
                <span>{allVisibleExpanded ? 'Collapse All' : 'Expand All'}</span>
              </button>
            )}
          </div>
        </div>

        {/* Courses Accordion List */}
        {visibleCourses.length === 0 ? (
          <div className="text-center py-12 px-4 rounded-2xl border border-dashed border-brand-border bg-brand-bgAlt/50 space-y-3">
            <Search className="w-7 h-7 mx-auto text-brand-muted/50" />
            <p className="text-sm font-medium text-brand-text">
              No courses found matching &ldquo;{searchQuery}&rdquo;
            </p>
            <button
              type="button"
              onClick={() => { setSearchQuery(''); setActiveTrack('all'); }}
              className="btn-navy-ghost text-xs py-2 px-4"
            >
              Reset Filters
            </button>
          </div>
        ) : (
        <div className="space-y-3">
          {visibleCourses.map((course) => {
            const isOpen = expandedIds.includes(course.id);
            const isPriceOnRequest = course.price.toLowerCase().includes('request');

            return (
              <div
                key={course.id}
                className={`rounded-xl border bg-white transition-all duration-300 ${
                  isOpen
                    ? 'border-brand-gold/60 shadow-card-hover'
                    : 'border-brand-border hover:border-brand-navy/30 shadow-sm'
                }`}
              >
                {/* Row Header */}
                <button
                  type="button"
                  onClick={() => toggleCourse(course.id)}
                  aria-expanded={isOpen}
                  className="w-full px-4 sm:px-6 py-4 sm:py-5 flex items-center justify-between gap-3 sm:gap-5 text-left cursor-pointer group rounded-xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-gold focus-visible:ring-inset"
                >
                  {/* Left: Course Icon + Title + Quick Meta */}
                  <div className="flex items-center gap-3.5 sm:gap-4 min-w-0 flex-1">
                    {getCourseIcon(course.id)}
                    <div className="min-w-0 flex-1">
                      <div className="flex flex-wrap items-center gap-2">
                        {course.isLive ? (
                          <span
                            className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded-full bg-red-600 text-white text-[10px] font-extrabold uppercase tracking-wider shadow-sm flex-shrink-0 animate-[pulse_1.2s_ease-in-out_infinite]"
                            aria-label="Live Batch"
                          >
                            <span className="relative flex h-2 w-2">
                              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-white opacity-85" />
                              <span className="relative inline-flex rounded-full h-2 w-2 bg-white" />
                            </span>
                            <span>LIVE</span>
                          </span>
                        ) : (
                          <span
                            className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-slate-100 border border-slate-200 text-slate-700 text-[10px] font-bold uppercase tracking-wider flex-shrink-0"
                            aria-label="Pre-Recorded Course"
                          >
                            <Video className="w-2.5 h-2.5 text-brand-navy/70" />
                            <span>Pre-Recorded</span>
                          </span>
                        )}
                        <h3
                          className={`text-sm sm:text-base font-semibold leading-snug transition-colors duration-200 ${
                            isOpen ? 'text-brand-goldText' : 'text-brand-navy group-hover:text-brand-goldText'
                          }`}
                        >
                          {course.title}
                        </h3>
                        {course.isNewBatch && (
                          <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-gradient-to-r from-brand-gold to-amber-400 text-brand-navy text-[10px] font-extrabold uppercase tracking-wider shadow-sm">
                            <Sparkles className="w-2.5 h-2.5" />
                            <span>{course.badge || 'New Batch'}</span>
                          </span>
                        )}
                      </div>
                      <div className="flex flex-wrap items-center gap-x-3 gap-y-1 mt-1 text-xs text-brand-muted">
                        <span className="inline-flex items-center gap-1">
                          <Clock className="w-3 h-3 text-brand-gold flex-shrink-0" />
                          <span>{course.duration}</span>
                        </span>
                        <span className="hidden md:inline text-brand-border">•</span>
                        <span className="hidden md:inline">{course.trackTitle}</span>
                      </div>

                      {/* Mobile Price Row */}
                      <div className="flex flex-wrap items-center gap-2 mt-2 sm:hidden">
                        <span
                          className={`inline-flex items-center px-2.5 py-0.5 rounded-md text-[11px] font-bold ${
                            isPriceOnRequest
                              ? 'bg-brand-bgAlt text-brand-muted border border-brand-border'
                              : 'bg-brand-navy text-white'
                          }`}
                        >
                          {course.price}
                        </span>
                        {course.priceNote && (
                          <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-emerald-50 border border-emerald-200 text-[11px] font-bold text-emerald-700">
                            <BadgePercent className="w-3 h-3" />
                            <span>50% OFF SkillBridge</span>
                          </span>
                        )}
                      </div>
                    </div>
                  </div>

                  {/* Right: Desktop Price + Circular Toggle */}
                  <div className="flex items-center gap-3 sm:gap-4 flex-shrink-0">
                    <div className="hidden sm:flex flex-col items-end">
                      <span
                        className={`inline-flex items-center px-3 py-1 rounded-md text-xs font-bold whitespace-nowrap ${
                          isPriceOnRequest
                            ? 'bg-brand-bgAlt text-brand-muted border border-brand-border'
                            : 'bg-brand-navy text-white'
                        }`}
                      >
                        {course.price}
                      </span>
                      {course.priceNote && (
                        <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-emerald-50 border border-emerald-200 text-[11px] font-bold text-emerald-700 mt-1.5 whitespace-nowrap">
                          <BadgePercent className="w-3 h-3 flex-shrink-0" />
                          <span>{course.priceNote}</span>
                        </span>
                      )}
                    </div>

                    <span
                      className={`w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 transition-all duration-200 ${
                        isOpen
                          ? 'bg-brand-gold text-brand-navy'
                          : 'bg-brand-bgAlt text-brand-navy group-hover:bg-brand-navy group-hover:text-white'
                      }`}
                    >
                      {isOpen ? <Minus className="w-4 h-4" /> : <Plus className="w-4 h-4" />}
                    </span>
                  </div>
                </button>

                {/* Inline Expanded Details (Smooth CSS Height Transition) */}
                <div
                  aria-hidden={!isOpen}
                  className={`grid transition-[grid-template-rows,opacity] duration-300 ease-out ${
                    isOpen ? 'grid-rows-[1fr] opacity-100 visible' : 'grid-rows-[0fr] opacity-0 invisible'
                  }`}
                >
                  <div className="overflow-hidden">
                    <div className="border-t border-brand-border px-4 sm:px-6 py-5 sm:py-6 space-y-5">
                      {/* Subtitle + Mobile SkillBridge Note */}
                      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                        <p className="text-sm text-brand-muted leading-relaxed">
                          {course.subtitle}
                        </p>
                        {course.priceNote && (
                          <span className="inline-flex items-center px-3 py-1.5 rounded-lg text-xs font-semibold bg-emerald-50 text-emerald-800 border border-emerald-200 self-start sm:self-auto whitespace-nowrap sm:hidden">
                            {course.priceNote}
                          </span>
                        )}
                      </div>

                      {/* Meta: Duration, Mode, Recordings */}
                      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 bg-brand-bgAlt rounded-xl p-3.5 border border-brand-border/60">
                        <div className="flex items-center space-x-2 text-xs sm:text-sm text-brand-text font-medium">
                          <Clock className="w-4 h-4 text-brand-gold flex-shrink-0" />
                          <span>{course.duration}</span>
                        </div>
                        <div className="flex items-center space-x-2 text-xs sm:text-sm text-brand-muted">
                          <Monitor className="w-4 h-4 text-brand-navy flex-shrink-0" />
                          <span>{course.mode}</span>
                        </div>
                        <div className="flex items-center space-x-2 text-xs sm:text-sm text-brand-muted">
                          <Video className="w-4 h-4 text-brand-gold flex-shrink-0" />
                          <span>30-Day Recording Access</span>
                        </div>
                      </div>

                      {/* What You'll Learn */}
                      <div className="space-y-2.5">
                        <h4 className="text-xs font-bold uppercase tracking-[0.12em] text-brand-text">
                          What You&apos;ll Learn
                        </h4>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-2.5">
                          {course.highlights.map((item, idx) => (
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

                      {/* Certification */}
                      <div className="flex items-center space-x-2.5 text-xs sm:text-sm text-brand-muted bg-brand-bgAlt px-3.5 py-2.5 rounded-lg border border-brand-border/60">
                        <Award className="w-4 h-4 text-brand-gold flex-shrink-0" />
                        <span>{course.certification}</span>
                      </div>

                      {/* Actions */}
                      <div className="pt-3 border-t border-brand-border flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                        {course.pdfUrl ? (
                          <a
                            href={course.pdfUrl}
                            download={course.pdfFileName}
                            className="inline-flex items-center justify-center space-x-2 min-h-[48px] px-4 py-2.5 rounded-lg text-xs sm:text-sm font-semibold border border-brand-border bg-white text-brand-navy hover:border-brand-navy hover:bg-brand-bgAlt transition-colors w-full sm:w-auto"
                          >
                            <Download className="w-4 h-4" />
                            <span>Download Outline (PDF)</span>
                          </a>
                        ) : (
                          <span />
                        )}
                        <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2.5 w-full sm:w-auto">
                          <button
                            type="button"
                            onClick={() => setPayingCourse(course)}
                            className="btn-gold inline-flex items-center justify-center space-x-2 text-xs sm:text-sm py-2.5 px-5 w-full sm:w-auto"
                          >
                            <CreditCard className="w-4 h-4" />
                            <span>Enroll Now</span>
                          </button>
                          <button
                            type="button"
                            onClick={() => onOpenContact('course', course.title)}
                            className="inline-flex items-center justify-center space-x-2 min-h-[48px] px-4 py-2.5 rounded-lg text-xs sm:text-sm font-semibold border border-brand-navy text-brand-navy hover:bg-brand-navy hover:text-white transition-colors w-full sm:w-auto"
                          >
                            <Send className="w-4 h-4" />
                            <span>Enquire First</span>
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
        )}
      </div>

      <CoursePaymentModal
        isOpen={Boolean(payingCourse)}
        course={payingCourse}
        onClose={() => {
          setPayingCourse(null);
          const url = new URL(window.location.href);
          let changed = false;
          if (url.searchParams.has('enroll')) {
            url.searchParams.delete('enroll');
            changed = true;
          }
          if (url.searchParams.has('course')) {
            url.searchParams.delete('course');
            changed = true;
          }
          if (url.hash.startsWith('#enroll-')) {
            url.hash = '#courses';
            changed = true;
          }
          if (changed) {
            window.history.replaceState({}, '', url.pathname + url.search + url.hash);
          }
        }}
      />
    </section>
  );
};
