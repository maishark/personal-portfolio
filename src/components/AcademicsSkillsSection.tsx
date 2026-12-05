import React, { useEffect, useState } from 'react';
import { Award, GraduationCap, Images, Users, X } from 'lucide-react';
import { ACADEMICS_AND_AWARDS, AcademicItem, SKILL_CATEGORIES } from '../data/portfolioData';
import { PhotoGallerySlots } from './PhotoGallerySlots';
import { Section } from './Section';

export const AcademicsSkillsSection: React.FC = () => {
  const [selectedItem, setSelectedItem] = useState<AcademicItem | null>(null);
  const [brokenThumbs, setBrokenThumbs] = useState<Record<string, boolean>>({});

  useEffect(() => {
    if (!selectedItem) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSelectedItem(null);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [selectedItem]);

  return (
    <>
      <Section
        id="academics"
        ariaLabelledBy="academics-heading"
        eyebrow="04. Academics & Skills"
        title="Education, Honors & Technical Stack"
        titleId="academics-heading"
        subtitle="Academic milestones, competitive programming honors, and peer mentorship at BRAC University."
        tinted
      >
        <div className="space-y-12">
          {/* Two-Column Editorial List / Table for Academics & Awards */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-x-10 border-t border-[var(--border-hairline)]">
            {ACADEMICS_AND_AWARDS.map((item) => {
              const Icon =
                item.kind === 'Award'
                  ? Award
                  : item.kind === 'Teaching'
                    ? Users
                    : GraduationCap;
              const hasPhotos = Boolean(item.photos && item.photos.length > 0);
              const firstPhoto = item.photos?.[0];
              const showThumb = Boolean(firstPhoto?.src) && !brokenThumbs[item.id];
              const accentClass =
                item.kind === 'Award'
                  ? 'text-[var(--accent-amber)]'
                  : 'text-[var(--accent-cyan)]';

              const rowBody = (
                <div className="flex items-start justify-between gap-4 w-full min-w-0">
                  <div className="min-w-0 flex-1 space-y-1.5">
                    <div className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.08em] text-[var(--text-muted)] tabular-nums">
                      <Icon className={`w-3.5 h-3.5 shrink-0 ${accentClass}`} aria-hidden="true" />
                      <span>{item.kind}</span>
                      <span aria-hidden="true">·</span>
                      <span>{item.period}</span>
                    </div>

                    <h3 className="text-base sm:text-lg font-bold text-[var(--text-primary)] leading-snug">
                      {item.title}
                    </h3>

                    <p className="text-sm text-[var(--text-secondary)]">
                      {item.institution}
                      {item.distinction && (
                        <>
                          <span aria-hidden="true" className="mx-1.5 text-[var(--text-muted)]">·</span>
                          <span className={`font-mono text-xs tabular-nums ${accentClass}`}>
                            {item.distinction}
                          </span>
                        </>
                      )}
                    </p>

                    <p className="text-xs sm:text-sm text-[var(--text-muted)] leading-relaxed">
                      {item.details}
                    </p>

                    {hasPhotos && item.photos && (
                      <div className="pt-1">
                        <span className="inline-flex items-center gap-1.5 font-mono text-xs text-[var(--accent-cyan)] group-hover:underline">
                          <Images className="w-3.5 h-3.5" aria-hidden="true" />
                          <span>
                            View {item.photos.length} {item.photos.length === 1 ? 'Photo' : 'Photos'}
                          </span>
                        </span>
                      </div>
                    )}
                  </div>

                  {showThumb && firstPhoto?.src && (
                    <div className="shrink-0 w-20 h-16 sm:w-24 sm:h-20 rounded-lg overflow-hidden border border-[var(--border-hairline)] bg-[var(--bg-subtle)] mt-1">
                      <img
                        src={firstPhoto.src}
                        alt={firstPhoto.caption}
                        loading="lazy"
                        decoding="async"
                        referrerPolicy="no-referrer"
                        onError={() =>
                          setBrokenThumbs((prev) => ({ ...prev, [item.id]: true }))
                        }
                        className="w-full h-full object-cover object-center group-hover:scale-[1.04] transition-transform duration-200"
                      />
                    </div>
                  )}
                </div>
              );

              if (hasPhotos) {
                return (
                  <div
                    key={item.id}
                    className="border-b border-[var(--border-hairline)] py-4"
                  >
                    <button
                      type="button"
                      onClick={() => setSelectedItem(item)}
                      className="group w-full text-left rounded-xl p-2 -m-2 hover:bg-[var(--bg-surface)]/55 transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-cyan)]"
                    >
                      {rowBody}
                    </button>
                  </div>
                );
              }

              return (
                <article
                  key={item.id}
                  className="border-b border-[var(--border-hairline)] py-5"
                >
                  {rowBody}
                </article>
              );
            })}
          </div>

          {/* Unboxed Inline Tag Groups for Skills */}
          <div className="pt-4">
            <h3 className="text-lg sm:text-xl font-bold tracking-[-0.02em] text-[var(--text-primary)] mb-5">
              Core Capabilities &amp; Tools
            </h3>
            <div className="divide-y divide-[var(--border-hairline)] border-t border-[var(--border-hairline)]">
              {SKILL_CATEGORIES.map((category, idx) => (
                <div
                  key={category.id}
                  className="py-5 grid grid-cols-1 md:grid-cols-[240px_1fr] gap-3 md:gap-8 items-baseline"
                >
                  <h4
                    className={`font-mono text-[11px] font-medium uppercase tracking-[0.12em] ${
                      idx === 1 ? 'text-[var(--accent-amber)]' : 'text-[var(--accent-cyan)]'
                    }`}
                  >
                    {category.name}
                  </h4>
                  <div className="flex flex-wrap gap-2">
                    {category.skills.map((skill) => (
                      <span
                        key={skill}
                        className="inline-flex items-center rounded-md border border-[var(--border-hairline)] bg-[var(--bg-surface)]/70 px-2.5 py-1 font-mono text-xs text-[var(--text-secondary)]"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </Section>

      {/* Academic / Award Photo Lightbox Modal (omits card cover image when multiple photos exist) */}
      {selectedItem && selectedItem.photos && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/65 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          aria-labelledby="acad-modal-title"
          onClick={() => setSelectedItem(null)}
        >
          <div
            className="relative w-full max-w-2xl max-h-[90vh] overflow-y-auto rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="sticky top-0 z-10 flex items-start justify-between gap-4 px-6 py-5 border-b border-[var(--border-hairline)] bg-[var(--bg-surface)]">
              <div>
                <p className="font-mono text-xs text-[var(--accent-cyan)] mb-1">
                  {selectedItem.kind} · {selectedItem.period}
                  {selectedItem.distinction ? ` · ${selectedItem.distinction}` : ''}
                </p>
                <h3 id="acad-modal-title" className="text-xl font-semibold text-[var(--text-primary)]">
                  {selectedItem.title}
                </h3>
                <p className="text-sm text-[var(--text-secondary)] mt-0.5">{selectedItem.institution}</p>
              </div>
              <button
                type="button"
                onClick={() => setSelectedItem(null)}
                aria-label="Close photo gallery"
                className="inline-flex items-center justify-center w-9 h-9 rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-subtle)] text-[var(--text-muted)] hover:text-[var(--text-primary)]"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <div className="p-6 space-y-5">
              <p className="text-sm text-[var(--text-secondary)] leading-relaxed">
                {selectedItem.details}
              </p>
              <PhotoGallerySlots
                slots={
                  selectedItem.photos.length > 1
                    ? selectedItem.photos.slice(1)
                    : selectedItem.photos
                }
              />
            </div>
          </div>
        </div>
      )}
    </>
  );
};
