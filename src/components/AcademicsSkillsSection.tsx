import React, { useEffect, useState } from 'react';
import { Award, GraduationCap, Images, Users, X } from 'lucide-react';
import { ACADEMICS_AND_AWARDS, AcademicItem, SKILL_CATEGORIES } from '../data/portfolioData';
import { PhotoGallerySlots } from './PhotoGallerySlots';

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
    <section
      id="academics"
      aria-labelledby="academics-heading"
      className="py-20 sm:py-24 border-t border-[var(--border-hairline)] transition-colors duration-200"
    >
      <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8 space-y-16">
        <div className="space-y-10">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div>
              <p className="font-mono text-xs text-[var(--accent-cyan)] mb-2">
                04. Academics &amp; Skills
              </p>
              <h2
                id="academics-heading"
                className="text-2xl sm:text-3xl font-semibold tracking-tight text-[var(--text-primary)]"
              >
                Education, Honors &amp; Technical Stack
              </h2>
            </div>
            <p className="text-sm text-[var(--text-muted)] max-w-md">
              Academic milestones, competitive programming honors, and peer mentorship at BRAC University.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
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

              const cardContent = (
                <>
                  <div className="space-y-3">
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-mono text-xs text-[var(--text-muted)] tabular-nums">
                        {item.kind} · {item.period}
                      </span>
                      <Icon
                        className={`w-4 h-4 shrink-0 ${
                          item.kind === 'Award'
                            ? 'text-[var(--accent-amber)]'
                            : 'text-[var(--accent-cyan)]'
                        }`}
                        aria-hidden="true"
                      />
                    </div>

                    {showThumb && firstPhoto?.src && (
                      <div className="relative aspect-[16/10] w-full rounded-xl overflow-hidden border border-[var(--border-hairline)] bg-[var(--bg-subtle)]">
                        <img
                          src={firstPhoto.src}
                          alt={firstPhoto.caption}
                          loading="lazy"
                          decoding="async"
                          referrerPolicy="no-referrer"
                          onError={() =>
                            setBrokenThumbs((prev) => ({ ...prev, [item.id]: true }))
                          }
                          className="w-full h-full object-cover object-center group-hover:scale-[1.02] transition-transform duration-200"
                        />
                      </div>
                    )}

                    <div>
                      <h3 className="text-base sm:text-lg font-semibold text-[var(--text-primary)] leading-snug">
                        {item.title}
                      </h3>
                      <p className="mt-1 text-sm text-[var(--text-secondary)]">
                        {item.institution}
                      </p>
                    </div>

                    <p className="text-sm text-[var(--text-muted)] leading-relaxed">
                      {item.details}
                    </p>
                  </div>

                  {(item.distinction || hasPhotos) && (
                    <div className="pt-3 border-t border-[var(--border-hairline)] flex items-center justify-between gap-2">
                      <span
                        className={`font-mono text-xs truncate tabular-nums ${
                          item.kind === 'Award'
                            ? 'text-[var(--accent-amber)]'
                            : 'text-[var(--accent-cyan)]'
                        }`}
                      >
                        {item.distinction ?? item.period}
                      </span>
                      {hasPhotos && item.photos && (
                        <span className="inline-flex items-center gap-1 font-mono text-[11px] text-[var(--text-muted)] group-hover:text-[var(--text-primary)] whitespace-nowrap shrink-0">
                          <Images className="w-3.5 h-3.5" aria-hidden="true" />
                          <span>
                            {item.photos.length} {item.photos.length === 1 ? 'Photo' : 'Photos'}
                          </span>
                        </span>
                      )}
                    </div>
                  )}
                </>
              );

              if (hasPhotos) {
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setSelectedItem(item)}
                    className="group text-left rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-6 flex flex-col justify-between gap-4 hover:border-[var(--accent-cyan)]/75 transition-colors duration-150 shadow-sm dark:shadow-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-cyan)]"
                  >
                    {cardContent}
                  </button>
                );
              }

              return (
                <article
                  key={item.id}
                  className="rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-6 flex flex-col justify-between gap-4 shadow-sm dark:shadow-none"
                >
                  {cardContent}
                </article>
              );
            })}
          </div>
        </div>

        <div className="pt-10 border-t border-[var(--border-hairline)]">
          <h3 className="text-lg font-semibold text-[var(--text-primary)] mb-6">
            Core Capabilities &amp; Tools
          </h3>
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {SKILL_CATEGORIES.map((category, idx) => (
              <div
                key={category.id}
                className="rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-6 space-y-4 shadow-sm dark:shadow-none"
              >
                <h4
                  className={`font-mono text-xs font-medium ${
                    idx === 1 ? 'text-[var(--accent-amber)]' : 'text-[var(--accent-cyan)]'
                  }`}
                >
                  {category.name}
                </h4>
                <div className="flex flex-wrap gap-2">
                  {category.skills.map((skill) => (
                    <span
                      key={skill}
                      className="inline-flex items-center rounded-md border border-[var(--border-hairline)] bg-[var(--bg-subtle)] px-2.5 py-1 font-mono text-xs text-[var(--text-secondary)]"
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
    </section>
  );
};
