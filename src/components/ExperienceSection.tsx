import React, { useEffect, useState } from 'react';
import { ArrowUpRight, Briefcase, MapPin, X, Images } from 'lucide-react';
import { EXPERIENCES, ExperienceItem } from '../data/portfolioData';
import { PhotoGallerySlots } from './PhotoGallerySlots';
import { Section } from './Section';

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
    <>
      <Section
        id="experience"
        ariaLabelledBy="experience-heading"
        eyebrow="02. Experience"
        title="Teaching & Industry Product Work"
        titleId="experience-heading"
        tinted
      >

        <div className="relative pl-6 sm:pl-10 space-y-8 sm:space-y-10">
          <div
            aria-hidden="true"
            className="absolute left-[6px] sm:left-[10px] top-3 bottom-3 w-px bg-gradient-to-b from-[var(--accent-cyan)]/75 via-[var(--border-hairline)] to-[var(--accent-amber)]/75"
          />

          {EXPERIENCES.map((exp, idx) => {
            const isCyan = idx === 0;
            const accentColor = isCyan
              ? 'text-[var(--accent-cyan)]'
              : 'text-[var(--accent-amber)]';
            const dotClass = isCyan
              ? 'bg-[var(--accent-cyan)] shadow-[0_0_0_4px_var(--bg-canvas)]'
              : 'bg-[var(--accent-amber)] shadow-[0_0_0_4px_var(--bg-canvas)]';
            const showCover = Boolean(exp.coverPhoto) && !brokenCovers[exp.id];
            const insideCount = exp.gallerySlots.filter(
              (s) => Boolean(s.src) && s.src !== exp.coverPhoto,
            ).length;
            const totalUniquePhotos = (exp.coverPhoto ? 1 : 0) + insideCount;

            return (
              <div key={exp.id} className="relative">
                <span
                  aria-hidden="true"
                  className={`absolute -left-[24px] sm:-left-[36px] top-5 w-3 h-3 rounded-full ${dotClass}`}
                />

                <button
                  type="button"
                  onClick={() => setSelectedExp(exp)}
                  className="group w-full text-left rounded-xl p-4 sm:p-5 -m-2 sm:-m-3 hover:bg-[var(--bg-surface)]/60 transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-cyan)]"
                >
                  <div
                    className={`grid grid-cols-1 gap-5 items-center ${
                      showCover ? 'md:grid-cols-[1fr_240px] lg:grid-cols-[1fr_280px]' : ''
                    }`}
                  >
                    <div className="min-w-0 space-y-3">
                      <div className="flex flex-wrap items-center gap-2 font-mono text-xs text-[var(--text-muted)]">
                        <span className={accentColor}>{exp.period}</span>
                        <span aria-hidden="true">·</span>
                        <span>{exp.location}</span>
                      </div>

                      <div>
                        <div className="flex items-start justify-between gap-3">
                          <h3 className="text-lg sm:text-xl font-bold text-[var(--text-primary)] tracking-tight">
                            {exp.role}
                          </h3>
                          <ArrowUpRight
                            className="w-4 h-4 mt-1 text-[var(--text-muted)] group-hover:text-[var(--text-primary)] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform duration-150 shrink-0"
                            aria-hidden="true"
                          />
                        </div>
                        <p className="mt-0.5 text-sm font-medium text-[var(--text-secondary)]">
                          {exp.organization}
                          <span className="text-[var(--text-muted)]"> — {exp.department}</span>
                        </p>
                      </div>

                      <p className="text-sm text-[var(--text-secondary)] leading-relaxed max-w-2xl">
                        {exp.summary}
                      </p>

                      <div className="pt-1 flex flex-wrap items-center gap-x-4 gap-y-2">
                        <span className="font-mono text-xs text-[var(--text-muted)]">
                          {exp.focusAreas.join(' · ')}
                        </span>
                        <span className={`inline-flex items-center gap-1.5 font-mono text-xs whitespace-nowrap ${accentColor}`}>
                          <Images className="w-3.5 h-3.5" aria-hidden="true" />
                          <span>{totalUniquePhotos} Photos &amp; Details</span>
                        </span>
                      </div>
                    </div>

                    {showCover && (
                      <div className="relative aspect-[16/10] w-full rounded-xl overflow-hidden border border-[var(--border-hairline)] bg-[var(--bg-subtle)]">
                        <img
                          src={exp.coverPhoto}
                          alt={`${exp.role} at ${exp.organization}`}
                          loading="lazy"
                          decoding="async"
                          referrerPolicy="no-referrer"
                          onError={() =>
                            setBrokenCovers((prev) => ({ ...prev, [exp.id]: true }))
                          }
                          className="w-full h-full object-cover object-center group-hover:scale-[1.03] transition-transform duration-200"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-slate-900/45 via-transparent to-transparent" />
                      </div>
                    )}
                  </div>
                </button>
              </div>
            );
          })}
        </div>
      </Section>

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
    </>
  );
};
