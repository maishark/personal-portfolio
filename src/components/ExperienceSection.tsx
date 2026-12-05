import React, { useEffect, useState } from 'react';
import { ArrowUpRight, Briefcase, MapPin, X, Images } from 'lucide-react';
import { EXPERIENCES, ExperienceItem } from '../data/portfolioData';
import { PhotoGallerySlots } from './PhotoGallerySlots';

export const ExperienceSection: React.FC = () => {
  const [selectedExp, setSelectedExp] = useState<ExperienceItem | null>(null);
  const [brokenCovers, setBrokenCovers] = useState<Record<string, boolean>>({});

  useEffect(() => {
    if (!selectedExp) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSelectedExp(null);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [selectedExp]);

  return (
    <section
      id="experience"
      aria-labelledby="experience-heading"
      className="py-20 sm:py-24 border-t border-[var(--border-hairline)] transition-colors duration-200"
    >
      <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
        <div className="mb-12">
          <p className="font-mono text-xs text-[var(--accent-cyan)] mb-2">02. Experience</p>
          <h2
            id="experience-heading"
            className="text-2xl sm:text-3xl font-semibold tracking-tight text-[var(--text-primary)]"
          >
            Teaching &amp; Industry Product Work
          </h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {EXPERIENCES.map((exp, idx) => {
            const accentColor = idx === 0 ? 'text-[var(--accent-cyan)]' : 'text-[var(--accent-amber)]';
            const borderHover =
              idx === 0
                ? 'hover:border-[var(--accent-cyan)]/75'
                : 'hover:border-[var(--accent-amber)]/75';
            const showCover = Boolean(exp.coverPhoto) && !brokenCovers[exp.id];
            const insideCount = exp.gallerySlots.filter(
              (s) => Boolean(s.src) && s.src !== exp.coverPhoto,
            ).length;
            const totalUniquePhotos = (exp.coverPhoto ? 1 : 0) + insideCount;

            return (
              <button
                key={exp.id}
                type="button"
                onClick={() => setSelectedExp(exp)}
                className={`group text-left rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-6 sm:p-7 flex flex-col justify-between gap-6 transition-colors duration-150 shadow-sm dark:shadow-none ${borderHover} focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-cyan)]`}
              >
                <div className="space-y-4">
                  <div className="flex items-center justify-between gap-3">
                    <div className="flex flex-wrap items-center gap-2 font-mono text-xs text-[var(--text-muted)]">
                      <span className={accentColor}>{exp.period}</span>
                      <span aria-hidden="true">·</span>
                      <span>{exp.location}</span>
                    </div>
                    <ArrowUpRight
                      className="w-4 h-4 text-[var(--text-muted)] group-hover:text-[var(--text-primary)] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform duration-150 shrink-0"
                      aria-hidden="true"
                    />
                  </div>

                  {showCover && (
                    <div className="relative aspect-[16/9] w-full rounded-xl overflow-hidden border border-[var(--border-hairline)] bg-[var(--bg-subtle)]">
                      <img
                        src={exp.coverPhoto}
                        alt={`${exp.role} at ${exp.organization}`}
                        loading="lazy"
                        decoding="async"
                        referrerPolicy="no-referrer"
                        onError={() =>
                          setBrokenCovers((prev) => ({ ...prev, [exp.id]: true }))
                        }
                        className="w-full h-full object-cover object-center group-hover:scale-[1.02] transition-transform duration-200"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-slate-900/55 via-transparent to-transparent" />
                    </div>
                  )}

                  <div>
                    <h3 className="text-xl font-semibold text-[var(--text-primary)] tracking-tight">
                      {exp.role}
                    </h3>
                    <p className="mt-1 text-sm font-medium text-[var(--text-secondary)]">
                      {exp.organization}
                      <span className="text-[var(--text-muted)]"> — {exp.department}</span>
                    </p>
                  </div>

                  <p className="text-sm text-[var(--text-secondary)] leading-relaxed">
                    {exp.summary}
                  </p>
                </div>

                <div className="pt-4 border-t border-[var(--border-hairline)] flex flex-wrap items-center justify-between gap-3">
                  <span className="font-mono text-xs text-[var(--text-muted)] truncate">
                    {exp.focusAreas.join(' · ')}
                  </span>
                  <span className="inline-flex items-center gap-1.5 font-mono text-xs text-[var(--accent-cyan)] whitespace-nowrap shrink-0">
                    <Images className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>{totalUniquePhotos} Photos &amp; Details</span>
                  </span>
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {selectedExp && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/65 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          aria-labelledby="exp-modal-title"
          onClick={() => setSelectedExp(null)}
        >
          <div
            className="relative w-full max-w-2xl max-h-[90vh] overflow-y-auto rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="sticky top-0 z-10 flex items-start justify-between gap-4 px-6 py-5 border-b border-[var(--border-hairline)] bg-[var(--bg-surface)]">
              <div className="min-w-0">
                <div className="flex flex-wrap items-center gap-2 font-mono text-xs text-[var(--text-muted)] mb-1.5">
                  <span className="text-[var(--accent-cyan)]">{selectedExp.period}</span>
                  <span aria-hidden="true">·</span>
                  <span className="inline-flex items-center gap-1">
                    <MapPin className="w-3 h-3" aria-hidden="true" />
                    {selectedExp.location}
                  </span>
                </div>
                <h3
                  id="exp-modal-title"
                  className="text-xl font-semibold text-[var(--text-primary)] tracking-tight"
                >
                  {selectedExp.role}
                </h3>
                <p className="mt-0.5 text-sm text-[var(--text-secondary)] inline-flex items-center gap-1.5">
                  <Briefcase className="w-3.5 h-3.5 text-[var(--accent-amber)] shrink-0" aria-hidden="true" />
                  <span>
                    {selectedExp.organization} · {selectedExp.department}
                  </span>
                </p>
              </div>

              <button
                type="button"
                onClick={() => setSelectedExp(null)}
                aria-label="Close experience details"
                className="inline-flex items-center justify-center w-9 h-9 rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-subtle)] text-[var(--text-muted)] hover:text-[var(--text-primary)] transition-colors shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-cyan)]"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="p-6 space-y-6">
              <p className="text-sm sm:text-base text-[var(--text-secondary)] leading-relaxed">
                {selectedExp.summary}
              </p>

              <div className="space-y-2.5">
                <h4 className="font-mono text-xs text-[var(--accent-cyan)]">Key Contributions</h4>
                <ul className="space-y-2.5">
                  {selectedExp.highlights.map((item, idx) => (
                    <li
                      key={idx}
                      className="flex items-start gap-3 text-sm text-[var(--text-secondary)] leading-relaxed"
                    >
                      <span
                        aria-hidden="true"
                        className="mt-2 w-1.5 h-1.5 rounded-full bg-[var(--accent-cyan)] shrink-0"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="pt-4 border-t border-[var(--border-hairline)]">
                <p className="font-mono text-xs text-[var(--text-muted)] mb-4">
                  Focus Areas: {selectedExp.focusAreas.join(' · ')}
                </p>
                <PhotoGallerySlots slots={selectedExp.gallerySlots} />
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
