import React, { useEffect, useRef, useState } from 'react';
import { Award, GraduationCap, Images, Users, X } from 'lucide-react';
import {
  ACADEMICS_AND_AWARDS,
  AcademicItem,
  PhotoSlot,
  SKILL_CATEGORIES,
} from '../data/portfolioData';
import { usePrefersReducedMotion } from '../hooks/usePrefersReducedMotion';
import { PhotoGallerySlots } from './PhotoGallerySlots';
import { Section } from './Section';

/* ----------------------------------------------------------------------------
   Small helpers
   -------------------------------------------------------------------------- */

/** True once the element has scrolled into view (and stays true). */
function useInViewOnce<T extends HTMLElement>(threshold = 0.15) {
  const ref = useRef<T | null>(null);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const node = ref.current;
    if (!node || inView) return;
    if (typeof IntersectionObserver === 'undefined') {
      setInView(true);
      return;
    }
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setInView(true);
          observer.disconnect();
        }
      },
      { threshold },
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, [inView, threshold]);

  return [ref, inView] as const;
}

/** Counts from 0 to `target` once `active` becomes true. */
function useCountUp(
  target: number,
  active: boolean,
  disabled: boolean,
  decimals: number,
  durationMs = 1500,
): string {
  const [value, setValue] = useState(disabled ? target : 0);

  useEffect(() => {
    if (disabled) {
      setValue(target);
      return;
    }
    if (!active) return;
    let raf = 0;
    const start = performance.now();
    const tick = (now: number) => {
      const t = Math.min(1, (now - start) / durationMs);
      const eased = 1 - Math.pow(1 - t, 3);
      setValue(target * eased);
      if (t < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [active, disabled, target, durationMs]);

  return value.toFixed(decimals);
}

function parseCgpa(distinction?: string): { score: number; scale: string } {
  const match = distinction?.match(/(\d\.\d+)\s*\/\s*(\d\.\d+)/);
  if (match) return { score: parseFloat(match[1]), scale: match[2] };
  return { score: 3.97, scale: '4.00' };
}

/** Where the faces sit in each portrait photo, so cards crop around people. */
function cropFor(itemId: string): string {
  if (itemId === 'award-ada') return 'object-[50%_68%]';
  if (itemId === 'acad-tutor') return 'object-[50%_40%]';
  return 'object-center';
}

/* ----------------------------------------------------------------------------
   Education feature: big crossfading photo + count-up CGPA
   -------------------------------------------------------------------------- */

interface DegreeFeatureProps {
  degree: AcademicItem;
  otherSchools: AcademicItem[];
  reducedMotion: boolean;
  onOpen: (item: AcademicItem) => void;
}

const DegreeFeature: React.FC<DegreeFeatureProps> = ({
  degree,
  otherSchools,
  reducedMotion,
  onOpen,
}) => {
  const [ref, inView] = useInViewOnce<HTMLDivElement>(0.2);
  const photos: PhotoSlot[] = (degree.photos ?? []).filter((p) => Boolean(p.src));
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const [broken, setBroken] = useState<Record<string, boolean>>({});

  const { score, scale } = parseCgpa(degree.distinction);
  const cgpa = useCountUp(score, inView, reducedMotion, 2);

  useEffect(() => {
    if (reducedMotion || paused || !inView || photos.length < 2) return;
    const id = window.setInterval(() => {
      setIndex((prev) => (prev + 1) % photos.length);
    }, 4600);
    return () => window.clearInterval(id);
  }, [reducedMotion, paused, inView, photos.length]);

  const reveal = reducedMotion
    ? ''
    : `transition-[opacity,translate] duration-700 ease-out ${
        inView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
      }`;

  return (
    <div
      ref={ref}
      className="grid grid-cols-1 items-center gap-8 lg:grid-cols-[1.15fr_1fr] lg:gap-14"
    >
      {/* Photo stage */}
      <div className={reveal}>
        <button
          type="button"
          onClick={() => onOpen(degree)}
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
          onFocus={() => setPaused(true)}
          onBlur={() => setPaused(false)}
          aria-label={`Open photos: ${degree.title}`}
          className="group relative block aspect-[4/3] w-full overflow-hidden rounded-3xl border border-[var(--border-hairline)] bg-[var(--bg-subtle)] text-left shadow-[0_30px_70px_-40px_rgba(0,0,0,0.6)]"
        >
          {photos.map((photo, i) => (
            <img
              key={photo.id}
              src={photo.src}
              alt={photo.caption}
              loading="lazy"
              decoding="async"
              referrerPolicy="no-referrer"
              onError={() => setBroken((prev) => ({ ...prev, [photo.id]: true }))}
              className={`absolute inset-0 h-full w-full object-cover transition-[opacity,scale] duration-[1400ms] ease-out ${
                i === index ? 'opacity-100 scale-105' : 'opacity-0 scale-100'
              } ${broken[photo.id] ? 'hidden' : ''}`}
            />
          ))}

          <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent" />

          <div className="absolute inset-x-5 bottom-5 flex items-end justify-between gap-4">
            <p className="max-w-[26rem] text-sm font-medium leading-snug text-white drop-shadow">
              {photos[index]?.caption ?? degree.institution}
            </p>
            <div className="flex shrink-0 items-center gap-3">
              {photos.length > 1 && (
                <div className="flex items-center gap-1.5" aria-hidden="true">
                  {photos.map((photo, i) => (
                    <span
                      key={photo.id}
                      className={`h-1.5 rounded-full bg-white transition-all duration-500 ${
                        i === index ? 'w-6 opacity-100' : 'w-1.5 opacity-50'
                      }`}
                    />
                  ))}
                </div>
              )}
              <span className="inline-flex items-center gap-1.5 rounded-full bg-black/45 px-3 py-1.5 font-mono text-[11px] text-white backdrop-blur-sm transition-colors group-hover:bg-black/65">
                <Images className="h-3.5 w-3.5" aria-hidden="true" />
                {photos.length} photos
              </span>
            </div>
          </div>
        </button>
      </div>

      {/* Degree details */}
      <div className={`min-w-0 ${reveal}`} style={reducedMotion ? undefined : { transitionDelay: '140ms' }}>
        <p className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.14em] text-[var(--accent-cyan)]">
          <GraduationCap className="h-3.5 w-3.5" aria-hidden="true" />
          Education · {degree.period}
        </p>

        <h3 className="mt-3 text-2xl font-bold leading-tight tracking-[-0.03em] text-[var(--text-primary)] sm:text-[1.9rem]">
          {degree.title}
        </h3>
        <p className="mt-1.5 text-base text-[var(--text-secondary)]">{degree.institution}</p>

        <div className="mt-7 flex flex-wrap items-end gap-x-4 gap-y-2">
          <span
            className="text-[4.5rem] font-bold leading-none tracking-[-0.05em] text-[var(--accent-amber)] tabular-nums sm:text-[5.5rem]"
            aria-label={`CGPA ${score} out of ${scale}`}
          >
            {cgpa}
          </span>
          <div className="pb-2">
            <p className="text-lg font-semibold text-[var(--text-primary)]">/ {scale} CGPA</p>
            <p className="font-mono text-xs uppercase tracking-[0.1em] text-[var(--accent-amber)]">
              Highest Distinction
            </p>
          </div>
        </div>

        <p className="mt-5 max-w-[34rem] text-sm leading-relaxed text-[var(--text-secondary)] sm:text-[15px]">
          {degree.details}
        </p>

        {otherSchools.length > 0 && (
          <ul className="mt-7 divide-y divide-[var(--border-hairline)] border-y border-[var(--border-hairline)]">
            {otherSchools.map((school) => (
              <li
                key={school.id}
                className="flex items-baseline justify-between gap-4 py-3 text-sm"
              >
                <div className="min-w-0">
                  <p className="truncate font-semibold text-[var(--text-primary)]">
                    {school.title}
                  </p>
                  <p className="truncate text-xs text-[var(--text-muted)]">{school.institution}</p>
                </div>
                <p className="shrink-0 text-right font-mono text-xs tabular-nums text-[var(--text-secondary)]">
                  {school.period}
                  {school.distinction ? ` · ${school.distinction}` : ''}
                </p>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
};

/* ----------------------------------------------------------------------------
   Honors + mentoring: big photo cards
   -------------------------------------------------------------------------- */

interface HonorCardProps {
  item: AcademicItem;
  index: number;
  inView: boolean;
  reducedMotion: boolean;
  onOpen: (item: AcademicItem) => void;
}

const HonorCard: React.FC<HonorCardProps> = ({ item, index, inView, reducedMotion, onOpen }) => {
  const [broken, setBroken] = useState(false);
  const photo = item.photos?.[0];
  const showImage = Boolean(photo?.src) && !broken;
  const isAward = item.kind === 'Award';
  const Icon = isAward ? Award : Users;
  const photoCount = item.photos?.length ?? 0;

  const reveal = reducedMotion
    ? ''
    : `transition-[opacity,translate] duration-700 ease-out ${
        inView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
      }`;

  return (
    <div className={reveal} style={reducedMotion ? undefined : { transitionDelay: `${index * 130}ms` }}>
      <button
        type="button"
        onClick={() => onOpen(item)}
        aria-label={`Open photos: ${item.title}`}
        className="group relative isolate block aspect-[4/5] w-full overflow-hidden rounded-3xl border border-[var(--border-hairline)] bg-gradient-to-br from-[var(--bg-subtle)] to-[var(--bg-surface)] text-left shadow-[0_24px_60px_-36px_rgba(0,0,0,0.65)] transition-[translate,box-shadow] duration-300 hover:-translate-y-1.5 hover:shadow-[0_34px_70px_-34px_rgba(0,0,0,0.75)]"
      >
        {showImage && photo?.src && (
          <img
            src={photo.src}
            alt={photo.caption}
            loading="lazy"
            decoding="async"
            referrerPolicy="no-referrer"
            onError={() => setBroken(true)}
            className={`absolute inset-0 h-full w-full object-cover ${cropFor(item.id)} transition-[scale] duration-700 ease-out group-hover:scale-105`}
          />
        )}

        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/85 via-black/25 to-transparent" />

        <div className="absolute inset-x-0 bottom-0 space-y-2 p-5 sm:p-6">
          <p
            className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 font-mono text-[11px] uppercase tracking-[0.1em] ${
              isAward
                ? 'bg-[var(--accent-amber)] text-[var(--accent-amber-ink)]'
                : 'bg-white/15 text-white backdrop-blur-sm'
            }`}
          >
            <Icon className="h-3.5 w-3.5" aria-hidden="true" />
            {item.kind} · {item.period}
          </p>
          <h4 className="text-lg font-bold leading-snug tracking-[-0.02em] text-white sm:text-xl">
            {item.title}
          </h4>
          {item.distinction && (
            <p className="font-mono text-xs text-white/80">{item.distinction}</p>
          )}
          {photoCount > 0 && (
            <p className="inline-flex translate-y-1 items-center gap-1.5 font-mono text-xs text-white/0 transition-all duration-300 group-hover:translate-y-0 group-hover:text-white">
              <Images className="h-3.5 w-3.5" aria-hidden="true" />
              View {photoCount} {photoCount === 1 ? 'photo' : 'photos'}
            </p>
          )}
        </div>
      </button>
    </div>
  );
};

/* ----------------------------------------------------------------------------
   Section
   -------------------------------------------------------------------------- */

export const AcademicsSkillsSection: React.FC = () => {
  const reducedMotion = usePrefersReducedMotion();
  const [selectedItem, setSelectedItem] = useState<AcademicItem | null>(null);
  const [honorsRef, honorsInView] = useInViewOnce<HTMLDivElement>(0.12);
  const [skillsRef, skillsInView] = useInViewOnce<HTMLDivElement>(0.12);

  useEffect(() => {
    if (!selectedItem) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSelectedItem(null);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [selectedItem]);

  const degree = ACADEMICS_AND_AWARDS.find((item) => item.id === 'acad-bracu');
  const otherSchools = ACADEMICS_AND_AWARDS.filter(
    (item) => item.kind === 'Education' && item.id !== 'acad-bracu',
  );
  const honors = ACADEMICS_AND_AWARDS.filter((item) => item.kind !== 'Education');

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
        <div className="space-y-20">
          {degree && (
            <DegreeFeature
              degree={degree}
              otherSchools={otherSchools}
              reducedMotion={reducedMotion}
              onOpen={setSelectedItem}
            />
          )}

          {/* Honors & mentoring */}
          <div ref={honorsRef}>
            <div className="mb-7 flex items-end justify-between gap-4">
              <h3 className="text-xl font-bold tracking-[-0.03em] text-[var(--text-primary)] sm:text-2xl">
                Honors &amp; Mentoring
              </h3>
              <p className="hidden font-mono text-xs text-[var(--text-muted)] sm:block">
                Tap a card for the photos
              </p>
            </div>
            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 lg:gap-6">
              {honors.map((item, i) => (
                <HonorCard
                  key={item.id}
                  item={item}
                  index={i}
                  inView={honorsInView}
                  reducedMotion={reducedMotion}
                  onOpen={setSelectedItem}
                />
              ))}
            </div>
          </div>

          {/* Skills */}
          <div ref={skillsRef}>
            <h3 className="mb-7 text-xl font-bold tracking-[-0.03em] text-[var(--text-primary)] sm:text-2xl">
              Core Capabilities &amp; Tools
            </h3>
            <div className="grid grid-cols-1 gap-x-10 gap-y-10 lg:grid-cols-3">
              {SKILL_CATEGORIES.map((category, catIdx) => {
                const accent = catIdx === 1 ? 'amber' : 'cyan';
                return (
                  <div
                    key={category.id}
                    className={`border-t-2 pt-5 ${
                      accent === 'amber'
                        ? 'border-[var(--accent-amber)]'
                        : 'border-[var(--accent-cyan)]'
                    }`}
                  >
                    <div className="mb-4 flex items-baseline justify-between gap-3">
                      <h4 className="text-[15px] font-bold tracking-[-0.01em] text-[var(--text-primary)]">
                        {category.name}
                      </h4>
                      <span
                        className={`font-mono text-xs tabular-nums ${
                          accent === 'amber'
                            ? 'text-[var(--accent-amber)]'
                            : 'text-[var(--accent-cyan)]'
                        }`}
                      >
                        {String(category.skills.length).padStart(2, '0')}
                      </span>
                    </div>
                    <div className="flex flex-wrap gap-2">
                      {category.skills.map((skill, i) => (
                        <span
                          key={skill}
                          style={
                            reducedMotion
                              ? undefined
                              : { transitionDelay: `${catIdx * 120 + i * 40}ms` }
                          }
                          className={`inline-flex cursor-default items-center rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-surface)]/70 px-3 py-1.5 text-[13px] text-[var(--text-secondary)] hover:border-[var(--accent-amber)] hover:text-[var(--text-primary)] ${
                            reducedMotion
                              ? ''
                              : `transition-[opacity,translate,color,border-color] duration-500 ease-out ${
                                  skillsInView
                                    ? 'opacity-100 translate-y-0'
                                    : 'opacity-0 translate-y-3'
                                }`
                          }`}
                        >
                          {skill}
                        </span>
                      ))}
                    </div>
                  </div>
                );
              })}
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
              <PhotoGallerySlots slots={selectedItem.photos} />
            </div>
          </div>
        </div>
      )}
    </>
  );
};
