import React, { useEffect, useRef, useState } from 'react';
import { ArrowUpRight, ExternalLink, X } from 'lucide-react';
import { INTERESTS_ITEMS, InterestItem } from '../data/portfolioData';
import { PhotoGallerySlots } from './PhotoGallerySlots';

const InterestMotif: React.FC<{ motif: InterestItem['motif'] }> = ({ motif }) => {
  switch (motif) {
    case 'robotics':
      return (
        <svg viewBox="0 0 80 48" className="w-16 h-10 shrink-0" aria-hidden="true">
          <rect x="18" y="14" width="44" height="22" rx="4" fill="var(--bg-subtle)" stroke="var(--accent-cyan)" strokeWidth="1.5" />
          <circle cx="32" cy="24" r="3" fill="var(--accent-cyan)" />
          <circle cx="48" cy="24" r="3" fill="var(--accent-cyan)" />
          <line x1="40" y1="6" x2="40" y2="14" stroke="var(--text-muted)" strokeWidth="1.5" />
          <circle cx="40" cy="5" r="2" fill="var(--accent-amber)" />
          <rect x="14" y="36" width="14" height="6" rx="2" fill="var(--border-hairline)" />
          <rect x="52" y="36" width="14" height="6" rx="2" fill="var(--border-hairline)" />
        </svg>
      );
    case 'glass':
      return (
        <svg viewBox="0 0 80 48" className="w-16 h-10 shrink-0" aria-hidden="true">
          <rect x="16" y="6" width="48" height="36" rx="4" fill="var(--bg-subtle)" stroke="var(--accent-amber)" strokeWidth="1.5" />
          <path d="M 24 36 C 32 22 38 16 56 14" fill="none" stroke="var(--accent-cyan)" strokeWidth="1.5" />
          <circle cx="36" cy="24" r="5" fill="var(--accent-amber)" fillOpacity="0.35" stroke="var(--accent-amber)" />
          <circle cx="50" cy="20" r="4" fill="var(--accent-cyan)" fillOpacity="0.35" stroke="var(--accent-cyan)" />
        </svg>
      );
    case 'crochet':
      return (
        <svg viewBox="0 0 80 48" className="w-16 h-10 shrink-0" aria-hidden="true">
          <circle cx="34" cy="24" r="14" fill="var(--accent-amber)" fillOpacity="0.16" stroke="var(--accent-amber)" strokeWidth="1.5" />
          <path d="M 23 19 Q 34 26 45 18 M 22 26 Q 34 33 46 25 M 27 14 Q 37 24 31 36" fill="none" stroke="var(--accent-amber)" strokeWidth="1.3" />
          <line x1="42" y1="36" x2="64" y2="10" stroke="var(--accent-cyan)" strokeWidth="2" strokeLinecap="round" />
          <path d="M 62 11 C 64 8 67 10 64 13" fill="none" stroke="var(--accent-cyan)" strokeWidth="1.5" />
        </svg>
      );
    case 'debate':
      return (
        <svg viewBox="0 0 80 48" className="w-16 h-10 shrink-0" aria-hidden="true">
          <rect x="26" y="28" width="28" height="14" rx="2" fill="var(--bg-subtle)" stroke="var(--accent-cyan)" strokeWidth="1.5" />
          <line x1="40" y1="16" x2="40" y2="28" stroke="var(--text-muted)" strokeWidth="1.5" />
          <circle cx="40" cy="13" r="4.5" fill="var(--accent-cyan)" fillOpacity="0.25" stroke="var(--accent-cyan)" strokeWidth="1.5" />
          <path d="M 21 12 Q 16 18 21 24 M 59 12 Q 64 18 59 24" fill="none" stroke="var(--accent-amber)" strokeWidth="1.5" strokeLinecap="round" />
        </svg>
      );
    case 'science':
      return (
        <svg viewBox="0 0 80 48" className="w-16 h-10 shrink-0" aria-hidden="true">
          <circle cx="26" cy="14" r="6" fill="var(--accent-amber)" fillOpacity="0.28" stroke="var(--accent-amber)" strokeWidth="1.5" />
          <path d="M 26 4 V 6 M 26 22 V 24 M 16 14 H 18 M 34 14 H 36 M 19 7 L 21 9 M 31 19 L 33 21" stroke="var(--accent-amber)" strokeWidth="1.3" strokeLinecap="round" />
          <polygon points="32,38 48,20 64,38" fill="var(--bg-subtle)" stroke="var(--accent-cyan)" strokeWidth="1.5" strokeLinejoin="round" />
          <line x1="42" y1="30" x2="54" y2="30" stroke="var(--accent-cyan)" strokeWidth="1.3" />
          <circle cx="58" cy="15" r="3" fill="var(--accent-cyan)" />
        </svg>
      );
    case 'travel':
      return (
        <svg viewBox="0 0 80 48" className="w-16 h-10 shrink-0" aria-hidden="true">
          <circle cx="40" cy="24" r="15" fill="var(--bg-subtle)" stroke="var(--accent-cyan)" strokeWidth="1.5" />
          <ellipse cx="40" cy="24" rx="7" ry="15" fill="none" stroke="var(--accent-cyan)" strokeOpacity="0.55" strokeWidth="1.2" />
          <line x1="25" y1="24" x2="55" y2="24" stroke="var(--accent-cyan)" strokeOpacity="0.55" strokeWidth="1.2" />
          <path d="M 16 32 Q 40 8 64 16" fill="none" stroke="var(--accent-amber)" strokeWidth="1.5" strokeDasharray="3 2" />
          <circle cx="64" cy="16" r="2.5" fill="var(--accent-amber)" />
        </svg>
      );
  }
};

export const InterestsRibbon: React.FC = () => {
  const row1Ref = useRef<HTMLDivElement | null>(null);
  const row2Ref = useRef<HTMLDivElement | null>(null);
  const sectionRef = useRef<HTMLElement | null>(null);

  const offset1Ref = useRef(0);
  const offset2Ref = useRef(0);
  const scrollBoostRef = useRef(0);
  const mouseBoostRef = useRef(0);
  const pausedRowRef = useRef<1 | 2 | null>(null);
  const lastScrollYRef = useRef(0);
  const lastMouseXRef = useRef<number | null>(null);

  const [selectedInterest, setSelectedInterest] = useState<InterestItem | null>(null);
  const [brokenPhotos, setBrokenPhotos] = useState<Record<string, boolean>>({});
  const [reducedMotion, setReducedMotion] = useState(false);

  const row1Items = INTERESTS_ITEMS.slice(0, 3);
  const row2Items = INTERESTS_ITEMS.slice(3, 6);

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    setReducedMotion(mq.matches);
    const onChange = (e: MediaQueryListEvent) => setReducedMotion(e.matches);
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, []);

  useEffect(() => {
    if (reducedMotion) return;

    lastScrollYRef.current = window.scrollY;
    const onScroll = () => {
      const dy = window.scrollY - lastScrollYRef.current;
      lastScrollYRef.current = window.scrollY;
      scrollBoostRef.current = Math.max(-4.5, Math.min(4.5, scrollBoostRef.current + dy * 0.04));
    };

    window.addEventListener('scroll', onScroll, { passive: true });

    let rafId = 0;
    let lastTime = performance.now();

    const tick = (now: number) => {
      const dt = Math.min(0.05, (now - lastTime) / 1000);
      lastTime = now;

      scrollBoostRef.current *= 0.92;
      mouseBoostRef.current *= 0.92;

      const r1 = row1Ref.current;
      const r2 = row2Ref.current;

      if (r1) {
        const loopW1 = r1.scrollWidth / 3;
        if (loopW1 > 0) {
          const speed1 =
            pausedRowRef.current === 1
              ? 0
              : 28 + scrollBoostRef.current * 24 + mouseBoostRef.current * 20;
          offset1Ref.current = (offset1Ref.current + speed1 * dt) % loopW1;
          if (offset1Ref.current < 0) offset1Ref.current += loopW1;
          r1.style.transform = `translate3d(-${offset1Ref.current}px, 0, 0)`;
        }
      }

      if (r2) {
        const loopW2 = r2.scrollWidth / 3;
        if (loopW2 > 0) {
          const speed2 =
            pausedRowRef.current === 2
              ? 0
              : 24 + scrollBoostRef.current * 20 - mouseBoostRef.current * 20;
          offset2Ref.current = (offset2Ref.current - speed2 * dt) % loopW2;
          if (offset2Ref.current < 0) offset2Ref.current += loopW2;
          r2.style.transform = `translate3d(-${offset2Ref.current}px, 0, 0)`;
        }
      }

      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);
    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', onScroll);
    };
  }, [reducedMotion]);

  useEffect(() => {
    if (!selectedInterest) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSelectedInterest(null);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [selectedInterest]);

  const handleMouseMove = (e: React.MouseEvent<HTMLElement>) => {
    if (reducedMotion) return;
    if (lastMouseXRef.current !== null) {
      const dx = e.clientX - lastMouseXRef.current;
      mouseBoostRef.current = Math.max(-3.5, Math.min(3.5, mouseBoostRef.current + dx * 0.03));
    }
    lastMouseXRef.current = e.clientX;
  };

  const handleMouseLeave = () => {
    lastMouseXRef.current = null;
    pausedRowRef.current = null;
  };

  const renderCard = (item: InterestItem, key: string) => {
    const isCyan = item.accent === 'cyan';
    const isExternal = Boolean(item.externalUrl);
    const thumb = item.photos?.[0]?.src;
    const showThumb = Boolean(thumb) && !brokenPhotos[item.id];

    const cardBody = (
      <div className="flex items-start justify-between gap-4">
        <div className="space-y-2 min-w-0">
          <div className="flex items-center gap-2 font-mono text-[11px] text-[var(--text-muted)]">
            <span className={isCyan ? 'text-[var(--accent-cyan)]' : 'text-[var(--accent-amber)]'}>
              {item.subtitle}
            </span>
          </div>
          <h3 className="text-base sm:text-lg font-semibold text-[var(--text-primary)] truncate">
            {item.title}
          </h3>
          <p className="text-xs sm:text-sm text-[var(--text-secondary)] line-clamp-2 leading-relaxed">
            {item.description}
          </p>
          {isExternal && (
            <span className="inline-flex items-center gap-1.5 pt-1 font-mono text-xs text-[var(--accent-amber)]">
              <span>{item.ctaLabel ?? 'Open Journal'}</span>
              <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
            </span>
          )}
        </div>
        <div className="flex flex-col items-end justify-between gap-3 shrink-0">
          {showThumb && thumb ? (
            <img
              src={thumb}
              alt={item.title}
              loading="lazy"
              decoding="async"
              referrerPolicy="no-referrer"
              onError={() => setBrokenPhotos((prev) => ({ ...prev, [item.id]: true }))}
              className="w-16 h-16 rounded-lg object-cover border border-[var(--border-hairline)]"
            />
          ) : (
            <InterestMotif motif={item.motif} />
          )}
          {!isExternal && (
            <ArrowUpRight className="w-4 h-4 text-[var(--text-muted)]" aria-hidden="true" />
          )}
        </div>
      </div>
    );

    const sharedClass = `shrink-0 w-[330px] sm:w-[400px] rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-5 text-left transition-colors duration-150 shadow-sm dark:shadow-none ${
      isCyan ? 'hover:border-[var(--accent-cyan)]/75' : 'hover:border-[var(--accent-amber)]/75'
    } focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-cyan)]`;

    if (isExternal && item.externalUrl) {
      return (
        <a
          key={key}
          href={item.externalUrl}
          target="_blank"
          rel="noopener noreferrer"
          className={sharedClass}
        >
          {cardBody}
        </a>
      );
    }

    return (
      <button
        key={key}
        type="button"
        onClick={() => setSelectedInterest(item)}
        className={sharedClass}
      >
        {cardBody}
      </button>
    );
  };

  return (
    <section
      id="interests"
      ref={sectionRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      aria-labelledby="interests-heading"
      className="py-20 sm:py-24 border-t border-[var(--border-hairline)] overflow-hidden transition-colors duration-200"
    >
      <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8 mb-10">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div>
            <p className="font-mono text-xs text-[var(--accent-amber)] mb-2">
              05. Interests &amp; Creative Life
            </p>
            <h2
              id="interests-heading"
              className="text-2xl sm:text-3xl font-semibold tracking-tight text-[var(--text-primary)]"
            >
              Beyond the Terminal
            </h2>
          </div>
          <p className="text-sm text-[var(--text-muted)] max-w-md">
            My interests and what I&apos;m up to beyond code.
          </p>
        </div>
      </div>

      <div className="space-y-5">
        <div
          className="relative w-full overflow-hidden"
          onMouseEnter={() => (pausedRowRef.current = 1)}
          onMouseLeave={() => (pausedRowRef.current = null)}
        >
          <div
            ref={row1Ref}
            className={`flex gap-5 w-max px-4 will-change-transform ${
              reducedMotion ? 'flex-wrap w-full justify-center' : ''
            }`}
          >
            {(reducedMotion
              ? row1Items
              : [...row1Items, ...row1Items, ...row1Items]
            ).map((item, idx) => renderCard(item, `r1-${item.id}-${idx}`))}
          </div>
        </div>

        <div
          className="relative w-full overflow-hidden"
          onMouseEnter={() => (pausedRowRef.current = 2)}
          onMouseLeave={() => (pausedRowRef.current = null)}
        >
          <div
            ref={row2Ref}
            className={`flex gap-5 w-max px-4 will-change-transform ${
              reducedMotion ? 'flex-wrap w-full justify-center' : ''
            }`}
          >
            {(reducedMotion
              ? row2Items
              : [...row2Items, ...row2Items, ...row2Items]
            ).map((item, idx) => renderCard(item, `r2-${item.id}-${idx}`))}
          </div>
        </div>
      </div>

      {selectedInterest && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/65 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          aria-labelledby="interest-modal-title"
          onClick={() => setSelectedInterest(null)}
        >
          <div
            className="relative w-full max-w-2xl max-h-[90vh] overflow-y-auto rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-6 shadow-2xl space-y-5"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="font-mono text-xs text-[var(--accent-amber)] mb-1">
                  {selectedInterest.subtitle}
                </p>
                <h3
                  id="interest-modal-title"
                  className="text-xl font-semibold text-[var(--text-primary)]"
                >
                  {selectedInterest.title}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setSelectedInterest(null)}
                aria-label="Close interest detail"
                className="inline-flex items-center justify-center w-9 h-9 rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-subtle)] text-[var(--text-muted)] hover:text-[var(--text-primary)] shrink-0"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {selectedInterest.photos && selectedInterest.photos.length > 0 ? (
              <PhotoGallerySlots slots={selectedInterest.photos} />
            ) : (
              <div className="rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-subtle)] p-6 flex items-center justify-center">
                <InterestMotif motif={selectedInterest.motif} />
              </div>
            )}

            <p className="text-sm sm:text-base text-[var(--text-secondary)] leading-relaxed">
              {selectedInterest.description}
            </p>
          </div>
        </div>
      )}
    </section>
  );
};
