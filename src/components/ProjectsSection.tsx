import React, { useCallback, useEffect, useRef, useState } from 'react';
import { ArrowLeft, ArrowRight, ArrowUpRight, ExternalLink, Figma, Github, Play, X } from 'lucide-react';
import { PORTFOLIO_PROFILE, PROJECTS, ProjectItem } from '../data/portfolioData';
import { usePrefersReducedMotion } from '../hooks/usePrefersReducedMotion';
import { useScrollVelocity } from '../hooks/useScrollVelocity';
import { PhotoGallerySlots } from './PhotoGallerySlots';
import { Section } from './Section';

const ProjectSchematic: React.FC<{ type: ProjectItem['diagramType'] }> = ({ type }) => {
  if (type === 'route') {
    return (
      <svg
        viewBox="0 0 320 120"
        className="w-full h-48 sm:h-52 rounded-xl bg-[var(--bg-subtle)] border border-[var(--border-hairline)]"
        aria-hidden="true"
      >
        <g stroke="var(--border-hairline)" strokeWidth="1" opacity="0.6">
          <line x1="0" y1="30" x2="320" y2="30" />
          <line x1="0" y1="60" x2="320" y2="60" />
          <line x1="0" y1="90" x2="320" y2="90" />
          <line x1="80" y1="0" x2="80" y2="120" />
          <line x1="160" y1="0" x2="160" y2="120" />
          <line x1="240" y1="0" x2="240" y2="120" />
        </g>
        <path d="M 36 88 L 110 88 L 165 62 L 284 62" fill="none" stroke="var(--text-muted)" strokeWidth="2" strokeDasharray="4 4" />
        <path d="M 36 88 L 76 42 L 178 32 L 246 46 L 284 62" fill="none" stroke="var(--accent-cyan)" strokeWidth="2.5" />
        <circle cx="36" cy="88" r="5" fill="var(--accent-amber)" />
        <circle cx="76" cy="42" r="4" fill="var(--accent-cyan)" />
        <circle cx="178" cy="32" r="4" fill="var(--accent-cyan)" />
        <circle cx="246" cy="46" r="4" fill="var(--accent-cyan)" />
        <circle cx="284" cy="62" r="5" fill="var(--accent-cyan)" />
      </svg>
    );
  }
  if (type === 'gaze') {
    return (
      <svg
        viewBox="0 0 320 120"
        className="w-full h-48 sm:h-52 rounded-xl bg-[var(--bg-subtle)] border border-[var(--border-hairline)]"
        aria-hidden="true"
      >
        <path d="M 54 60 Q 112 22 170 60 Q 112 98 54 60 Z" fill="none" stroke="var(--accent-amber)" strokeWidth="2" />
        <circle cx="112" cy="60" r="16" fill="var(--accent-amber)" fillOpacity="0.18" stroke="var(--accent-amber)" strokeWidth="1.5" />
        <circle cx="116" cy="58" r="6" fill="var(--accent-amber)" />
        <circle cx="118" cy="56" r="2" fill="var(--bg-subtle)" />
        <line x1="176" y1="60" x2="212" y2="42" stroke="var(--accent-cyan)" strokeWidth="1.5" strokeDasharray="3 3" />
        <rect x="216" y="24" width="76" height="22" rx="4" fill="var(--bg-surface)" stroke="var(--accent-cyan)" strokeWidth="1.5" />
        <rect x="216" y="54" width="76" height="18" rx="4" fill="var(--bg-surface)" stroke="var(--border-hairline)" strokeWidth="1" />
        <rect x="216" y="78" width="76" height="18" rx="4" fill="var(--bg-surface)" stroke="var(--border-hairline)" strokeWidth="1" />
      </svg>
    );
  }
  return (
    <svg
      viewBox="0 0 320 120"
      className="w-full h-48 sm:h-52 rounded-xl bg-[var(--bg-subtle)] border border-[var(--border-hairline)]"
      aria-hidden="true"
    >
      <rect x="34" y="22" width="64" height="76" rx="8" fill="var(--bg-surface)" stroke="var(--border-hairline)" />
      <rect x="128" y="18" width="64" height="84" rx="8" fill="var(--bg-surface)" stroke="var(--accent-cyan)" strokeWidth="1.5" />
      <rect x="222" y="22" width="64" height="76" rx="8" fill="var(--bg-surface)" stroke="var(--border-hairline)" />
      <path d="M 102 60 L 122 60" stroke="var(--accent-cyan)" strokeWidth="1.5" />
      <path d="M 198 60 L 218 60" stroke="var(--accent-amber)" strokeWidth="1.5" />
      <circle cx="160" cy="48" r="12" fill="var(--accent-cyan)" fillOpacity="0.22" stroke="var(--accent-cyan)" />
      <rect x="144" y="68" width="32" height="18" rx="4" fill="var(--accent-amber)" fillOpacity="0.22" stroke="var(--accent-amber)" />
    </svg>
  );
};

function getCoverObjectPosition(projectId: string): string {
  if (projectId === 'proj-safe-route') return 'object-[50%_54%]';
  if (projectId === 'proj-eye-chatbot') return 'object-[50%_62%]';
  if (projectId === 'proj-styleswap') return 'object-[50%_58%]';
  return 'object-center';
}

export const ProjectsSection: React.FC = () => {
  const outerRef = useRef<HTMLElement | null>(null);
  const trackRef = useRef<HTMLDivElement | null>(null);
  const mobileScrollRef = useRef<HTMLDivElement | null>(null);
  const progressBarRef = useRef<HTMLDivElement | null>(null);

  const maxShiftRef = useRef(0);
  const targetProgressRef = useRef(0);
  const renderedProgressRef = useRef(0);
  const lerpRafRef = useRef(0);

  const [activeIndex, setActiveIndex] = useState(0);
  const [maxShift, setMaxShift] = useState(0);
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);
  const [brokenCovers, setBrokenCovers] = useState<Record<string, boolean>>({});
  const [isDesktop, setIsDesktop] = useState(false);
  const reducedMotion = usePrefersReducedMotion();

  useEffect(() => {
    const mqDesktop = window.matchMedia('(min-width: 1024px)');
    const updateMedia = () => {
      setIsDesktop(mqDesktop.matches);
    };
    updateMedia();
    mqDesktop.addEventListener('change', updateMedia);
    return () => mqDesktop.removeEventListener('change', updateMedia);
  }, []);

  const applyProgress = useCallback((progress: number) => {
    const tr = trackRef.current;
    const bar = progressBarRef.current;
    const shift = progress * maxShiftRef.current;

    if (tr) {
      tr.style.transform = `translate3d(-${shift}px, 0, 0)`;

      // Determine active project card index from rendered horizontal offset
      let nextIdx = 0;
      let bestDist = Infinity;
      for (let i = 0; i < PROJECTS.length; i += 1) {
        const card = tr.children[i] as HTMLElement | undefined;
        if (!card) continue;
        const targetOffset = Math.min(maxShiftRef.current, card.offsetLeft);
        const dist = Math.abs(shift - targetOffset);
        if (dist < bestDist) {
          bestDist = dist;
          nextIdx = i;
        }
      }
      setActiveIndex((prev) => (prev === nextIdx ? prev : nextIdx));
    }

    if (bar) {
      bar.style.transform = `scaleX(${Math.max(0.04, Math.min(1, progress))})`;
    }
  }, []);

  const measure = useCallback(() => {
    const track = trackRef.current;
    if (!track || !track.parentElement) return;
    const overflow = Math.max(0, track.scrollWidth - track.parentElement.clientWidth);
    maxShiftRef.current = overflow;
    setMaxShift((prev) => (prev === overflow ? prev : overflow));
  }, []);

  useEffect(() => {
    measure();
    window.addEventListener('resize', measure);

    let observer: ResizeObserver | null = null;
    if (typeof ResizeObserver !== 'undefined' && trackRef.current) {
      observer = new ResizeObserver(() => measure());
      observer.observe(trackRef.current);
      if (trackRef.current.parentElement) {
        observer.observe(trackRef.current.parentElement);
      }
    }

    return () => {
      window.removeEventListener('resize', measure);
      observer?.disconnect();
    };
  }, [measure]);

  const computeTargetProgress = useCallback((): number => {
    const outer = outerRef.current;
    if (!outer) return 0;
    const rect = outer.getBoundingClientRect();
    const scrollable = outer.offsetHeight - window.innerHeight;
    if (scrollable <= 0) return 0;
    return Math.max(0, Math.min(1, -rect.top / scrollable));
  }, []);

  const stepLerp = useCallback(() => {
    const target = targetProgressRef.current;
    const current = renderedProgressRef.current;
    const diff = target - current;

    if (Math.abs(diff) < 0.0005) {
      renderedProgressRef.current = target;
      applyProgress(target);
      lerpRafRef.current = 0;
      return;
    }

    const next = current + diff * 0.12;
    renderedProgressRef.current = next;
    applyProgress(next);
    lerpRafRef.current = window.requestAnimationFrame(stepLerp);
  }, [applyProgress]);

  const startLerp = useCallback(() => {
    if (lerpRafRef.current !== 0) return;
    lerpRafRef.current = window.requestAnimationFrame(stepLerp);
  }, [stepLerp]);

  const desktopTrackActive = isDesktop && !reducedMotion;

  useEffect(() => {
    const tr = trackRef.current;
    if (!desktopTrackActive) {
      if (lerpRafRef.current !== 0) {
        window.cancelAnimationFrame(lerpRafRef.current);
        lerpRafRef.current = 0;
      }
      if (tr) tr.style.transform = 'translate3d(0px, 0, 0)';
      if (progressBarRef.current) {
        progressBarRef.current.style.transform = 'scaleX(0.08)';
      }
      return;
    }

    const initial = computeTargetProgress();
    targetProgressRef.current = initial;
    renderedProgressRef.current = initial;
    applyProgress(initial);

    return () => {
      if (lerpRafRef.current !== 0) {
        window.cancelAnimationFrame(lerpRafRef.current);
        lerpRafRef.current = 0;
      }
    };
  }, [desktopTrackActive, maxShift, computeTargetProgress, applyProgress]);

  // Driven by the single shared passive scroll listener
  useScrollVelocity(() => {
    if (!desktopTrackActive) return;
    targetProgressRef.current = computeTargetProgress();
    startLerp();
  }, desktopTrackActive);

  useEffect(() => {
    if (!selectedProject) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSelectedProject(null);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [selectedProject]);

  const handleMobileScroll = () => {
    if (desktopTrackActive) return;
    const scroller = mobileScrollRef.current;
    const tr = trackRef.current;
    if (!scroller || !tr) return;
    const maxScroll = Math.max(1, scroller.scrollWidth - scroller.clientWidth);
    const ratio = Math.max(0, Math.min(1, scroller.scrollLeft / maxScroll));
    if (progressBarRef.current) {
      progressBarRef.current.style.transform = `scaleX(${Math.max(0.08, ratio)})`;
    }
    let nextIdx = 0;
    let bestDist = Infinity;
    for (let i = 0; i < PROJECTS.length; i += 1) {
      const card = tr.children[i] as HTMLElement | undefined;
      if (!card) continue;
      const dist = Math.abs(scroller.scrollLeft - card.offsetLeft);
      if (dist < bestDist) {
        bestDist = dist;
        nextIdx = i;
      }
    }
    setActiveIndex((prev) => (prev === nextIdx ? prev : nextIdx));
  };

  const jumpToCard = (targetIdx: number) => {
    const clamped = Math.max(0, Math.min(PROJECTS.length - 1, targetIdx));
    setActiveIndex(clamped);

    const card = trackRef.current?.children[clamped] as HTMLElement | undefined;

    if (desktopTrackActive && outerRef.current) {
      const outer = outerRef.current;
      const outerTop = outer.getBoundingClientRect().top + window.scrollY;
      const scrollable = Math.max(1, outer.offsetHeight - window.innerHeight);
      const targetShift = card
        ? Math.min(maxShiftRef.current, card.offsetLeft)
        : (clamped / Math.max(1, PROJECTS.length - 1)) * maxShiftRef.current;
      const ratio = maxShiftRef.current > 0 ? targetShift / maxShiftRef.current : 0;

      window.scrollTo({
        top: outerTop + ratio * scrollable,
        behavior: 'smooth',
      });
    } else if (mobileScrollRef.current && card) {
      mobileScrollRef.current.scrollTo({
        left: card.offsetLeft,
        behavior: 'smooth',
      });
    }
  };

  return (
    <section
      id="projects"
      ref={outerRef}
      aria-labelledby="projects-heading"
      style={
        desktopTrackActive
          ? { height: `calc(100vh + ${maxShift}px)` }
          : undefined
      }
      className={`relative transition-colors duration-[4500ms] ease-in-out ${
        desktopTrackActive ? '' : 'py-20 sm:py-24'
      }`}
    >
      <div
        className={`${
          desktopTrackActive
            ? 'lg:sticky lg:top-16 lg:h-[calc(100vh-4rem)] lg:flex lg:flex-col lg:justify-center lg:py-4'
            : ''
        }`}
      >
        <Section
          as="div"
          compact
          eyebrow="03. Projects"
          title="Selected Systems & Research Builds"
          titleId="projects-heading"
          className="w-full"
          headerRight={
            <div className="flex items-center gap-3 shrink-0">
              <span className="font-mono text-xs text-[var(--text-muted)] tabular-nums">
                0{activeIndex + 1} / 0{PROJECTS.length}
              </span>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => jumpToCard(activeIndex - 1)}
                  disabled={activeIndex === 0}
                  aria-label="Previous project"
                  className="inline-flex items-center justify-center w-10 h-10 rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-surface)] text-[var(--text-primary)] hover:border-[var(--accent-cyan)] disabled:opacity-40 disabled:pointer-events-none transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-cyan)]"
                >
                  <ArrowLeft className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={() => jumpToCard(activeIndex + 1)}
                  disabled={activeIndex === PROJECTS.length - 1}
                  aria-label="Next project"
                  className="inline-flex items-center justify-center w-10 h-10 rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-surface)] text-[var(--text-primary)] hover:border-[var(--accent-cyan)] disabled:opacity-40 disabled:pointer-events-none transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-cyan)]"
                >
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          }
        >
          {/* Track progress bar synced to rendered lerp progress */}
          <div
            aria-hidden="true"
            className="h-[2px] w-full rounded-full bg-[var(--border-hairline)]/60 overflow-hidden mb-5 -mt-4"
          >
            <div
              ref={progressBarRef}
              className="h-full w-full origin-left bg-gradient-to-r from-[var(--accent-cyan)] to-[var(--accent-amber)] will-change-transform"
              style={{ transform: 'scaleX(0.08)' }}
            />
          </div>

          <div
            ref={mobileScrollRef}
            onScroll={handleMobileScroll}
            className={`${
              desktopTrackActive
                ? 'overflow-hidden'
                : 'overflow-x-auto no-scrollbar snap-x snap-mandatory pb-2'
            }`}
          >
            <div
              ref={trackRef}
              className="flex gap-5 sm:gap-6 will-change-transform items-stretch"
            >
              {PROJECTS.map((project, idx) => {
                const isCyan = project.accent === 'cyan';
                const hasCover = Boolean(project.coverPhoto) && !brokenCovers[project.id];
                const objectPosClass = getCoverObjectPosition(project.id);

                return (
                  <button
                    key={project.id}
                    type="button"
                    onClick={() => setSelectedProject(project)}
                    className={`group snap-start shrink-0 w-[calc(100vw-2.5rem)] max-w-[340px] sm:max-w-none sm:w-[440px] lg:w-[460px] min-w-0 overflow-hidden text-left rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-5 sm:p-6 flex flex-col justify-between gap-4 transition-colors duration-150 shadow-sm dark:shadow-none ${
                      isCyan
                        ? 'hover:border-[var(--accent-cyan)]/80'
                        : 'hover:border-[var(--accent-amber)]/80'
                    } focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-cyan)]`}
                  >
                    <div className="w-full min-w-0 space-y-4">
                      <div className="flex items-center justify-between gap-3 min-w-0">
                        <div className="flex items-center gap-2 font-mono text-xs text-[var(--text-muted)] min-w-0">
                          <span className={`shrink-0 ${isCyan ? 'text-[var(--accent-cyan)]' : 'text-[var(--accent-amber)]'}`}>
                            0{idx + 1}
                          </span>
                          <span aria-hidden="true" className="shrink-0">·</span>
                          <span className="truncate">{project.category}</span>
                          <span aria-hidden="true" className="shrink-0">·</span>
                          <span className="shrink-0">{project.year}</span>
                        </div>
                        <ArrowUpRight
                          className="w-4 h-4 text-[var(--text-muted)] group-hover:text-[var(--text-primary)] transition-colors shrink-0"
                          aria-hidden="true"
                        />
                      </div>

                      {hasCover ? (
                        <div className="relative aspect-[16/10] w-full rounded-xl overflow-hidden border border-[var(--border-hairline)] bg-[var(--bg-subtle)]">
                          <img
                            src={project.coverPhoto}
                            alt={project.title}
                            loading="lazy"
                            decoding="async"
                            referrerPolicy="no-referrer"
                            onLoad={measure}
                            onError={() =>
                              setBrokenCovers((prev) => ({ ...prev, [project.id]: true }))
                            }
                            className={`w-full h-full object-cover ${objectPosClass} group-hover:scale-[1.02] transition-transform duration-300`}
                          />
                        </div>
                      ) : (
                        <ProjectSchematic type={project.diagramType} />
                      )}

                      <div className="w-full min-w-0 space-y-2">
                        <h3 className="text-lg sm:text-xl font-bold text-[var(--text-primary)] tracking-tight leading-snug break-words">
                          {project.title}
                        </h3>
                        <p className="text-xs sm:text-sm text-[var(--text-secondary)] leading-relaxed line-clamp-2 break-words">
                          {project.tagline}
                        </p>
                      </div>
                    </div>

                    <div className="w-full min-w-0 pt-3.5 border-t border-[var(--border-hairline)] flex items-center justify-between gap-3">
                      <span className="font-mono text-xs text-[var(--text-muted)] truncate min-w-0">
                        {project.stack.slice(0, 3).join(' · ')}
                      </span>
                      <span
                        className={`font-mono text-xs whitespace-nowrap shrink-0 ${
                          isCyan ? 'text-[var(--accent-cyan)]' : 'text-[var(--accent-amber)]'
                        }`}
                      >
                        {project.liveUrl
                          ? 'Live Site & Details'
                          : project.repoUrl && project.demoUrl
                            ? 'Code, Video & Details'
                            : project.demoUrl
                              ? 'Video Demo & Details'
                              : project.repoUrl
                                ? 'Code & Details'
                                : 'Inspect Build'}
                      </span>
                    </div>
                  </button>
                );
              })}

              {/* End-of-track forward-looking card */}
              <div className="snap-start shrink-0 w-[calc(100vw-2.5rem)] max-w-[340px] sm:max-w-none sm:w-[340px] lg:w-[360px] min-w-0 overflow-hidden rounded-2xl border border-dashed border-[var(--border-hairline)] bg-[var(--bg-surface)]/55 p-6 flex flex-col justify-between gap-6">
                <div className="space-y-3 min-w-0">
                  <p className="font-mono text-xs text-[var(--accent-amber)]">
                    0{PROJECTS.length + 1} · Up Next
                  </p>
                  <h3 className="text-xl font-bold tracking-tight text-[var(--text-primary)]">
                    Next project in progress...
                  </h3>
                  <p className="text-sm text-[var(--text-secondary)] leading-relaxed">
                    Exploring applied AI systems, research prototypes, and full-stack product builds.
                  </p>
                </div>

                <div className="pt-4 border-t border-[var(--border-hairline)]/70 flex items-center justify-between">
                  <a
                    href={PORTFOLIO_PROFILE.socials.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 font-mono text-xs text-[var(--accent-cyan)] hover:text-[var(--accent-cyan-hover)] transition-colors"
                  >
                    <Github className="w-4 h-4 shrink-0" aria-hidden="true" />
                    <span>Follow updates on GitHub</span>
                    <ArrowUpRight className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                  </a>
                </div>
              </div>
            </div>
          </div>
        </Section>
      </div>

      {selectedProject && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/65 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-modal-title"
          onClick={() => setSelectedProject(null)}
        >
          <div
            className="relative w-full max-w-2xl max-h-[90vh] overflow-y-auto rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="sticky top-0 z-10 flex items-start justify-between gap-4 px-6 py-5 border-b border-[var(--border-hairline)] bg-[var(--bg-surface)]">
              <div>
                <div className="flex items-center gap-2 font-mono text-xs text-[var(--text-muted)] mb-1">
                  <span
                    className={
                      selectedProject.accent === 'cyan'
                        ? 'text-[var(--accent-cyan)]'
                        : 'text-[var(--accent-amber)]'
                    }
                  >
                    {selectedProject.category}
                  </span>
                  <span aria-hidden="true">·</span>
                  <span>{selectedProject.year}</span>
                </div>
                <h3
                  id="project-modal-title"
                  className="text-xl font-semibold text-[var(--text-primary)]"
                >
                  {selectedProject.title}
                </h3>
              </div>

              <button
                type="button"
                onClick={() => setSelectedProject(null)}
                aria-label="Close project modal"
                className="inline-flex items-center justify-center w-9 h-9 rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-subtle)] text-[var(--text-muted)] hover:text-[var(--text-primary)] shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-cyan)]"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="p-6 space-y-6">
              {!selectedProject.coverPhoto && (
                <ProjectSchematic type={selectedProject.diagramType} />
              )}

              {(selectedProject.liveUrl ||
                selectedProject.figmaUrl ||
                selectedProject.repoUrl ||
                selectedProject.demoUrl) && (
                <div className="flex flex-wrap items-center gap-3">
                  {selectedProject.liveUrl && (
                    <a
                      href={selectedProject.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 rounded-lg bg-[var(--accent-cyan)] px-4 py-2 font-mono text-xs font-semibold text-[var(--accent-cyan-ink)] hover:bg-[var(--accent-cyan-hover)] transition-colors whitespace-nowrap"
                    >
                      <span>Explore Live App</span>
                      <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                    </a>
                  )}
                  {selectedProject.figmaUrl && (
                    <a
                      href={selectedProject.figmaUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-subtle)] px-4 py-2 font-mono text-xs font-semibold text-[var(--text-primary)] hover:border-[var(--accent-cyan)] transition-colors whitespace-nowrap"
                    >
                      <Figma className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>Figma Prototype</span>
                      <ExternalLink className="w-3 h-3 opacity-75" aria-hidden="true" />
                    </a>
                  )}
                  {selectedProject.repoUrl && (
                    <a
                      href={selectedProject.repoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-subtle)] px-4 py-2 font-mono text-xs font-semibold text-[var(--text-primary)] hover:border-[var(--accent-cyan)] transition-colors whitespace-nowrap"
                    >
                      <Github className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>GitHub Repo</span>
                      <ExternalLink className="w-3 h-3 opacity-75" aria-hidden="true" />
                    </a>
                  )}
                  {selectedProject.demoUrl && (
                    <a
                      href={selectedProject.demoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 rounded-lg border border-[var(--accent-amber)] bg-[var(--accent-amber)]/10 px-4 py-2 font-mono text-xs font-semibold text-[var(--accent-amber)] hover:bg-[var(--accent-amber)]/20 transition-colors whitespace-nowrap"
                    >
                      <Play className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>Watch Video Demo</span>
                    </a>
                  )}
                </div>
              )}

              {selectedProject.problem && (
                <div className="rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-subtle)] px-4 py-3.5 space-y-1">
                  <span className="block font-mono text-xs text-[var(--accent-amber)]">
                    Problem
                  </span>
                  <p className="text-sm text-[var(--text-secondary)] leading-relaxed">
                    {selectedProject.problem}
                  </p>
                </div>
              )}

              <div className="space-y-1.5">
                <h4 className="font-mono text-xs text-[var(--accent-cyan)]">What I Built</h4>
                <p className="text-sm sm:text-base text-[var(--text-secondary)] leading-relaxed">
                  {selectedProject.description}
                </p>
              </div>

              {selectedProject.role && (
                <div className="space-y-1.5">
                  <h4 className="font-mono text-xs text-[var(--accent-cyan)]">My Role</h4>
                  <p className="text-sm text-[var(--text-secondary)] leading-relaxed">
                    {selectedProject.role}
                  </p>
                </div>
              )}

              <div className="space-y-2.5">
                <h4 className="font-mono text-xs text-[var(--accent-cyan)]">Key Technical Work</h4>
                <ul className="space-y-2">
                  {selectedProject.architecture.map((line, i) => (
                    <li
                      key={i}
                      className="flex items-start gap-3 text-sm text-[var(--text-secondary)] leading-relaxed"
                    >
                      <span
                        aria-hidden="true"
                        className="mt-2 w-1.5 h-1.5 rounded-full bg-[var(--accent-cyan)] shrink-0"
                      />
                      <span>{line}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {selectedProject.metrics && selectedProject.metrics.length > 0 && (
                <div className="rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-subtle)] px-4 py-3.5 space-y-2">
                  <span className="block font-mono text-xs text-[var(--accent-amber)]">
                    Numbers &amp; Highlights
                  </span>
                  <ul className="space-y-1.5">
                    {selectedProject.metrics.map((item, i) => (
                      <li
                        key={i}
                        className="flex items-start gap-2.5 text-sm text-[var(--text-primary)] leading-relaxed"
                      >
                        <span
                          aria-hidden="true"
                          className="mt-2 w-1.5 h-1.5 rounded-full bg-[var(--accent-amber)] shrink-0"
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {!selectedProject.metrics?.length && (
                <div className="rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-subtle)] px-4 py-3.5">
                  <span className="block font-mono text-xs text-[var(--accent-amber)] mb-1">
                    Outcome &amp; Impact
                  </span>
                  <p className="text-sm text-[var(--text-primary)] leading-relaxed">
                    {selectedProject.impact}
                  </p>
                </div>
              )}

              <div className="pt-2 border-t border-[var(--border-hairline)] space-y-4">
                <p className="font-mono text-xs text-[var(--text-muted)]">
                  Stack: {selectedProject.stack.join(' · ')}
                </p>
                {selectedProject.gallerySlots.length > 0 && (
                  <PhotoGallerySlots slots={selectedProject.gallerySlots} />
                )}
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
