import React, { useState } from 'react';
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
  Calculator
} from 'lucide-react';
import { COURSE_SECTIONS } from '../data/courses';

interface CoursesSectionProps {
  onOpenContact: (mode?: string, serviceTitle?: string) => void;
}

const getCourseIcon = (courseId: string) => {
  switch (courseId) {
    case 'claude-ai-finance':
      return (
        <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-lg bg-[#D97757]/12 border border-[#D97757]/30 flex items-center justify-center flex-shrink-0">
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

    case 'ai-finance-professionals':
      return (
        <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-lg bg-indigo-50 border border-indigo-200 text-indigo-600 flex items-center justify-center flex-shrink-0">
          <Sparkles className="w-4 h-4 sm:w-5 sm:h-5" />
        </div>
      );

    case 'python-financial-automation':
      return (
        <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-lg bg-[#3776AB]/10 border border-[#3776AB]/25 flex items-center justify-center flex-shrink-0">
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
        <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-[#2CA01C] text-white flex items-center justify-center flex-shrink-0 shadow-sm">
          <span className="text-xs sm:text-sm font-extrabold tracking-tight lowercase">qb</span>
        </div>
      );

    case 'mastering-xero':
      return (
        <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-[#13B5EA] text-white flex items-center justify-center flex-shrink-0 shadow-sm">
          <span className="text-[10px] sm:text-[11px] font-bold tracking-tight lowercase">xero</span>
        </div>
      );

    case 'power-bi-mastery':
      return (
        <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-lg bg-[#F2C811]/15 border border-[#E5A910]/35 flex items-center justify-center flex-shrink-0">
          <svg viewBox="0 0 24 24" className="w-5 h-5" fill="none" aria-hidden="true">
            <rect x="4" y="13" width="3.5" height="7" rx="1" fill="#C98A00" />
            <rect x="9.75" y="9" width="3.5" height="11" rx="1" fill="#E5A910" />
            <rect x="15.5" y="4.5" width="3.5" height="15.5" rx="1" fill="#F2C811" />
          </svg>
        </div>
      );

    case 'accounts-finalization':
      return (
        <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-lg bg-emerald-50 border border-emerald-200 text-emerald-700 flex items-center justify-center flex-shrink-0">
          <FileSpreadsheet className="w-4 h-4 sm:w-5 sm:h-5" />
        </div>
      );

    case 'computation-of-income':
      return (
        <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-lg bg-brand-navy/8 border border-brand-navy/20 text-brand-navy flex items-center justify-center flex-shrink-0">
          <Calculator className="w-4 h-4 sm:w-5 sm:h-5" />
        </div>
      );

    case 'gst-essentials-3-days':
      return (
        <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-lg bg-sky-50 border border-sky-200 text-brand-navy flex items-center justify-center flex-shrink-0">
          <span className="text-[10px] sm:text-[11px] font-extrabold tracking-tight text-brand-navy">GST</span>
        </div>
      );

    default:
      return (
        <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-lg bg-brand-navy/8 border border-brand-navy/15 text-brand-navy flex items-center justify-center flex-shrink-0">
          <FileSpreadsheet className="w-4 h-4 sm:w-5 sm:h-5" />
        </div>
      );
  }
};

export const CoursesSection: React.FC<CoursesSectionProps> = ({ onOpenContact }) => {
  const [expandedId, setExpandedId] = useState<string | null>(null);

  const toggleCourse = (id: string) => {
    setExpandedId((prev) => (prev === id ? null : id));
  };

  const scrollToTrack = (trackId: string) => {
    const el = document.getElementById(`course-track-${trackId}`);
    if (el) {
      const offset = el.getBoundingClientRect().top + window.pageYOffset - 88;
      window.scrollTo({ top: offset, behavior: 'smooth' });
    }
  };

  return (
    <section
      id="courses"
      className="section-padding bg-white scroll-mt-20 border-t border-brand-border"
    >
      <div className="section-container">
        {/* Section Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between mb-10 gap-6">
          <div className="max-w-2xl space-y-3">
            <span className="section-label">Skill Up &amp; Upskill</span>
            <h2 className="section-heading">
              Practical Courses &amp; Workshops
            </h2>
            <p className="text-brand-muted leading-relaxed text-sm sm:text-base">
              100% practical, online certificate courses designed for Chartered Accountants,
              finance professionals, students, and women restarting or scaling their careers.
            </p>
          </div>

          {/* Quick Track Jump Pills */}
          <div className="flex flex-wrap gap-2">
            {COURSE_SECTIONS.map((group) => (
              <button
                key={group.id}
                type="button"
                onClick={() => scrollToTrack(group.id)}
                className="px-3.5 py-2 rounded-lg text-xs font-semibold bg-brand-bgAlt text-brand-navy border border-brand-border hover:border-brand-gold hover:bg-brand-gold/10 transition-colors"
              >
                {group.title}
              </button>
            ))}
          </div>
        </div>

        {/* Course Tracks with Accordion Rows */}
        <div className="space-y-12">
          {COURSE_SECTIONS.map((group) => (
            <div
              key={group.id}
              id={`course-track-${group.id}`}
              className="scroll-mt-24 pt-8 border-t border-brand-border first:pt-0 first:border-t-0"
            >
              {/* Track Header */}
              <div className="mb-5 flex flex-col sm:flex-row sm:items-end justify-between gap-3">
                <div className="max-w-2xl space-y-1">
                  <span className="text-xs font-semibold uppercase tracking-[0.14em] text-brand-gold block">
                    {group.label}
                  </span>
                  <h3 className="text-xl sm:text-2xl font-bold text-brand-navy tracking-tight">
                    {group.title}
                  </h3>
                </div>
                <span className="text-xs font-semibold text-brand-muted bg-brand-bgAlt border border-brand-border px-3 py-1.5 rounded-full self-start sm:self-auto">
                  {group.courses.length} {group.courses.length === 1 ? 'Course' : 'Courses'}
                </span>
              </div>

              {/* Accordion List */}
              <div className="space-y-3">
                {group.courses.map((course) => {
                  const isOpen = expandedId === course.id;
                  return (
                    <div
                      key={course.id}
                      className={`rounded-xl border bg-white transition-all duration-300 ${
                        isOpen
                          ? 'border-brand-gold/60 shadow-card-hover'
                          : 'border-brand-border hover:border-brand-navy/30 shadow-sm'
                      }`}
                    >
                      {/* Row Header: Course Icon + Name + Price + Plus/Minus */}
                      <button
                        type="button"
                        onClick={() => toggleCourse(course.id)}
                        aria-expanded={isOpen}
                        className="w-full px-4 sm:px-6 py-4 sm:py-5 flex items-center justify-between gap-3 sm:gap-4 text-left cursor-pointer focus:outline-none"
                      >
                        <div className="flex items-center gap-3 sm:gap-4 min-w-0 flex-1">
                          {getCourseIcon(course.id)}
                          <div className="min-w-0">
                            <h4
                              className={`text-sm sm:text-base font-semibold leading-snug transition-colors duration-200 ${
                                isOpen ? 'text-brand-gold' : 'text-brand-navy'
                              }`}
                            >
                              {course.title}
                            </h4>
                            <div className="flex flex-wrap items-center gap-2 mt-1 sm:hidden">
                              <span className="inline-flex items-center px-2 py-0.5 rounded text-[11px] font-bold bg-brand-gold/15 text-brand-navy border border-brand-gold/30">
                                {course.price}
                              </span>
                            </div>
                          </div>
                        </div>

                        <div className="flex items-center gap-2.5 sm:gap-3 flex-shrink-0">
                          <span className="hidden sm:inline-flex items-center px-3 py-1 rounded-md text-xs font-bold bg-brand-gold/15 text-brand-navy border border-brand-gold/30 whitespace-nowrap">
                            {course.price}
                          </span>
                          <span
                            className={`flex-shrink-0 transition-colors duration-200 ${
                              isOpen ? 'text-brand-gold' : 'text-brand-muted'
                            }`}
                          >
                            {isOpen ? (
                              <Minus className="w-4 h-4 sm:w-5 sm:h-5" />
                            ) : (
                              <Plus className="w-4 h-4 sm:w-5 sm:h-5" />
                            )}
                          </span>
                        </div>
                      </button>

                      {/* Inline Expanded Details */}
                      {isOpen && (
                        <div className="border-t border-brand-border px-4 sm:px-6 py-5 sm:py-6 space-y-5 animate-fadeIn">
                          {/* Subtitle + SkillBridge Price Note */}
                          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                            <p className="text-sm text-brand-muted leading-relaxed">
                              {course.subtitle}
                            </p>
                            {course.priceNote && (
                              <span className="inline-flex items-center px-3 py-1.5 rounded-lg text-xs font-semibold bg-emerald-50 text-emerald-800 border border-emerald-200 self-start sm:self-auto whitespace-nowrap">
                                {course.priceNote}
                              </span>
                            )}
                          </div>

                          {/* Meta: Duration & Mode */}
                          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 bg-brand-bgAlt rounded-xl p-3.5 border border-brand-border/60">
                            <div className="flex items-center space-x-2 text-xs sm:text-sm text-brand-text font-medium">
                              <Clock className="w-4 h-4 text-brand-gold flex-shrink-0" />
                              <span>{course.duration}</span>
                            </div>
                            <div className="flex items-center space-x-2 text-xs sm:text-sm text-brand-muted">
                              <Monitor className="w-4 h-4 text-brand-navy flex-shrink-0" />
                              <span>{course.mode}</span>
                            </div>
                          </div>

                          {/* What You'll Learn */}
                          <div className="space-y-2.5">
                            <h5 className="text-xs font-bold uppercase tracking-[0.12em] text-brand-text">
                              What You&apos;ll Learn
                            </h5>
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

                          {/* Actions: Download Outline + Enroll */}
                          <div className="pt-3 border-t border-brand-border flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                            <a
                              href={course.pdfUrl}
                              download={course.pdfFileName}
                              className="inline-flex items-center justify-center space-x-2 px-4 py-2.5 rounded-lg text-xs sm:text-sm font-semibold border border-brand-border bg-white text-brand-navy hover:border-brand-navy hover:bg-brand-bgAlt transition-colors"
                            >
                              <Download className="w-4 h-4" />
                              <span>Download Outline (PDF)</span>
                            </a>
                            <button
                              type="button"
                              onClick={() => onOpenContact('course', course.title)}
                              className="btn-gold inline-flex items-center justify-center space-x-2 text-xs sm:text-sm py-2.5 px-5"
                            >
                              <Send className="w-4 h-4" />
                              <span>Enroll / Enquire Now</span>
                            </button>
                          </div>
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
