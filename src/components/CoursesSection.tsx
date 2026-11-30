import React, { useState, useEffect } from 'react';
import {
  BookOpen,
  Clock,
  Monitor,
  FileText,
  Download,
  ExternalLink,
  X,
  CheckCircle2,
  Award,
  IndianRupee,
  Send,
} from 'lucide-react';
import { COURSE_SECTIONS, CourseItem } from '../data/courses';

interface CoursesSectionProps {
  onOpenContact: (mode?: string, serviceTitle?: string) => void;
}

export const CoursesSection: React.FC<CoursesSectionProps> = ({ onOpenContact }) => {
  const [selectedCourse, setSelectedCourse] = useState<CourseItem | null>(null);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setSelectedCourse(null);
      }
    };
    if (selectedCourse) {
      document.body.style.overflow = 'hidden';
      window.addEventListener('keydown', handleKeyDown);
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [selectedCourse]);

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

        {/* Separate Course Track Sub-sections */}
        <div className="space-y-16">
          {COURSE_SECTIONS.map((group) => (
            <div
              key={group.id}
              id={`course-track-${group.id}`}
              className="scroll-mt-24 pt-8 border-t border-brand-border first:pt-0 first:border-t-0"
            >
              {/* Track Header */}
              <div className="mb-8 flex flex-col md:flex-row md:items-end justify-between gap-4">
                <div className="max-w-2xl space-y-2">
                  <span className="text-xs font-semibold uppercase tracking-[0.14em] text-brand-gold block">
                    {group.label}
                  </span>
                  <h3 className="text-2xl sm:text-3xl font-bold text-brand-navy tracking-tight">
                    {group.title}
                  </h3>
                  <p className="text-sm text-brand-muted leading-relaxed">
                    {group.description}
                  </p>
                </div>
                <span className="text-xs font-semibold text-brand-muted bg-brand-bgAlt border border-brand-border px-3 py-1.5 rounded-full self-start md:self-auto">
                  {group.courses.length} {group.courses.length === 1 ? 'Course' : 'Courses'}
                </span>
              </div>

              {/* Courses Grid */}
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {group.courses.map((course) => (
                  <article
                    key={course.id}
                    className="card-base card-hover p-6 flex flex-col justify-between bg-white"
                  >
                    <div className="space-y-4">
                      {/* Top Row: Icon + Badge + Price */}
                      <div className="flex items-start justify-between gap-3">
                        <div className="w-10 h-10 rounded-lg bg-brand-navy/8 border border-brand-navy/12 text-brand-navy flex items-center justify-center flex-shrink-0">
                          <BookOpen className="w-5 h-5" />
                        </div>
                        <div className="flex flex-wrap items-center justify-end gap-2">
                          {course.badge && (
                            <span className="px-2.5 py-1 rounded-md text-[11px] font-semibold bg-brand-bgAlt text-brand-navy border border-brand-border">
                              {course.badge}
                            </span>
                          )}
                          <span className="inline-flex items-center space-x-1 px-2.5 py-1 rounded-md text-[11px] font-bold bg-brand-gold/15 text-brand-navy border border-brand-gold/30">
                            <IndianRupee className="w-3 h-3 text-brand-gold" />
                            <span>{course.price}</span>
                          </span>
                        </div>
                      </div>

                      {/* Title & Subtitle */}
                      <div>
                        <h4 className="text-lg font-bold text-brand-navy leading-snug">
                          {course.title}
                        </h4>
                        <p className="text-xs text-brand-muted mt-1 leading-relaxed">
                          {course.subtitle}
                        </p>
                      </div>

                      {/* Meta: Duration & Mode */}
                      <div className="space-y-1.5 bg-brand-bgAlt rounded-xl p-3 border border-brand-border/60">
                        <div className="flex items-center space-x-2 text-xs text-brand-text font-medium">
                          <Clock className="w-3.5 h-3.5 text-brand-gold flex-shrink-0" />
                          <span>{course.duration}</span>
                        </div>
                        <div className="flex items-center space-x-2 text-xs text-brand-muted">
                          <Monitor className="w-3.5 h-3.5 text-brand-navy flex-shrink-0" />
                          <span>{course.mode}</span>
                        </div>
                      </div>

                      {/* Highlights */}
                      <ul className="space-y-2 pt-1">
                        {course.highlights.map((item, idx) => (
                          <li
                            key={idx}
                            className="flex items-start space-x-2 text-xs text-brand-muted leading-relaxed"
                          >
                            <CheckCircle2 className="w-3.5 h-3.5 text-brand-gold flex-shrink-0 mt-0.5" />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    {/* Footer: Price Summary + Know More Button */}
                    <div className="mt-6 pt-4 border-t border-brand-border space-y-3">
                      <div className="flex items-center justify-between text-xs">
                        <span className="text-brand-muted font-medium">Course Fee</span>
                        <span className="font-bold text-brand-navy text-sm">{course.price}</span>
                      </div>

                      <div className="flex items-center gap-2.5">
                        <button
                          type="button"
                          onClick={() => setSelectedCourse(course)}
                          className="btn-gold flex-1 py-2.5 px-4 flex items-center justify-center space-x-2"
                        >
                          <FileText className="w-4 h-4" />
                          <span>Know More</span>
                        </button>
                        <button
                          type="button"
                          onClick={() => onOpenContact('business', `Course Enquiry: ${course.title}`)}
                          className="p-2.5 rounded-lg border border-brand-border bg-brand-bgAlt hover:border-brand-navy hover:bg-brand-navy hover:text-white text-brand-navy transition-colors"
                          title={`Enquire about ${course.title}`}
                          aria-label={`Enquire about ${course.title}`}
                        >
                          <Send className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                  </article>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Course PDF Viewer Modal */}
      {selectedCourse && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-brand-text/60 backdrop-blur-sm animate-fadeIn"
          onClick={(e) => {
            if (e.target === e.currentTarget) setSelectedCourse(null);
          }}
        >
          <div className="bg-white border border-brand-border rounded-2xl max-w-4xl w-full h-[90vh] flex flex-col shadow-card-elevated overflow-hidden">
            {/* Modal Header */}
            <div className="bg-white border-b border-brand-border px-4 sm:px-6 py-4 flex items-start sm:items-center justify-between gap-4">
              <div className="min-w-0">
                <div className="flex flex-wrap items-center gap-2 mb-1">
                  {selectedCourse.badge && (
                    <span className="px-2 py-0.5 rounded text-[11px] font-semibold bg-brand-bgAlt text-brand-navy border border-brand-border">
                      {selectedCourse.badge}
                    </span>
                  )}
                  <span className="px-2 py-0.5 rounded text-[11px] font-bold bg-brand-gold/15 text-brand-navy border border-brand-gold/30">
                    Fee: {selectedCourse.price}
                  </span>
                </div>
                <h3 className="text-base sm:text-lg font-bold text-brand-navy leading-tight truncate">
                  {selectedCourse.title}
                </h3>
                <p className="text-xs text-brand-muted mt-0.5">
                  {selectedCourse.duration} · {selectedCourse.mode}
                </p>
              </div>

              <button
                type="button"
                onClick={() => setSelectedCourse(null)}
                className="p-2 rounded-lg hover:bg-brand-bgAlt text-brand-muted hover:text-brand-text transition-colors flex-shrink-0"
                aria-label="Close course outline"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Embedded PDF Preview */}
            <div className="flex-1 bg-brand-bgAlt relative overflow-hidden">
              <iframe
                src={`${selectedCourse.pdfUrl}#view=FitH`}
                title={`${selectedCourse.title} Course Outline PDF`}
                className="w-full h-full border-0"
              />
            </div>

            {/* Modal Footer Actions */}
            <div className="bg-white border-t border-brand-border px-4 sm:px-6 py-3.5 flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3">
              <div className="flex items-center space-x-2 text-xs text-brand-muted">
                <Award className="w-4 h-4 text-brand-gold flex-shrink-0" />
                <span className="line-clamp-1">{selectedCourse.certification}</span>
              </div>

              <div className="flex flex-wrap items-center gap-2.5">
                <a
                  href={selectedCourse.pdfUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-navy-ghost py-2 px-3.5 text-xs flex items-center justify-center space-x-1.5"
                >
                  <ExternalLink className="w-3.5 h-3.5" />
                  <span>Open in New Tab</span>
                </a>
                <a
                  href={selectedCourse.pdfUrl}
                  download={selectedCourse.pdfFileName}
                  className="btn-navy-ghost py-2 px-3.5 text-xs flex items-center justify-center space-x-1.5"
                >
                  <Download className="w-3.5 h-3.5" />
                  <span>Download PDF</span>
                </a>
                <button
                  type="button"
                  onClick={() => {
                    const title = selectedCourse.title;
                    setSelectedCourse(null);
                    onOpenContact('business', `Course Enquiry: ${title}`);
                  }}
                  className="btn-gold py-2 px-4 text-xs flex items-center justify-center space-x-1.5"
                >
                  <Send className="w-3.5 h-3.5" />
                  <span>Enroll / Enquire</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
