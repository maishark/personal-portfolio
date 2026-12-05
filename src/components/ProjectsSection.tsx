import React, { useEffect, useRef, useState } from 'react';
import { ArrowLeft, ArrowRight, ArrowUpRight, ExternalLink, Figma, Github, Play, X } from 'lucide-react';
import { PROJECTS, ProjectItem } from '../data/portfolioData';
import { PhotoGallerySlots } from './PhotoGallerySlots';

const ProjectSchematic: React.FC<{ type: ProjectItem['diagramType'] }> = ({ type }) => {
  if (type === 'route') {
    return (
      <svg
        viewBox="0 0 320 120"
        className="w-full h-36 rounded-lg bg-[var(--bg-subtle)] border border-[var(--border-hairline)]"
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
        className="w-full h-36 rounded-lg bg-[var(--bg-subtle)] border border-[var(--border-hairline)]"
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
  if (type === 'style') {
    return (
      <svg
        viewBox="0 0 320 120"
        className="w-full h-36 rounded-lg bg-[var(--bg-subtle)] border border-[var(--border-hairline)]"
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
  }
  return (
    <svg
      viewBox="0 0 320 120"
      className="w-full h-36 rounded-lg bg-[var(--bg-subtle)] border border-[var(--border-hairline)]"
      aria-hidden="true"
    >
      <rect x="24" y="42" width="54" height="36" rx="6" fill="var(--bg-surface)" stroke="var(--accent-cyan)" />
      <rect x="108" y="20" width="68" height="30" rx="6" fill="var(--bg-surface)" stroke="var(--accent-amber)" />
      <rect x="108" y="70" width="68" height="30" rx="6" fill="var(--bg-surface)" stroke="var(--accent-cyan)" />
      <rect x="214" y="42" width="82" height="36" rx="6" fill="var(--bg-surface)" stroke="var(--accent-amber)" />
      <path d="M 78 56 L 108 35 M 78 64 L 108 85 M 176 35 L 214 56 M 176 85 L 214 64" stroke="var(--text-muted)" strokeWidth="1.5" />
      <circle cx="93" cy="45" r="2.5" fill="var(--accent-amber)" />
      <circle cx="195" cy="74" r="2.5" fill="var(--accent-cyan)" />
    </svg>
  );
};

export const ProjectsSection: React.FC = () => {
  const outerRef = useRef<HTMLElement | null>(null);
  const trackRef = useRef<HTMLDivElement | null>(null);
  const mobileScrollRef = useRef<HTMLDivElement | null>(null);

  const [activeIndex, setActiveIndex] = useState(0);
  const [maxShift, setMaxShift] = useState(0);
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);
  const [brokenCovers, setBrokenCovers] = useState<Record<string, boolean>>({});
  const [isDesktop, setIsDesktop] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);

  useEffect(() => {
    const mqDesktop = window.matchMedia('(min-width: 1024px)');
    const mqMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
    const updateMedia = () => {
      setIsDesktop(mqDesktop.matches);
      setReducedMotion(mqMotion.matches);
    };
    updateMedia();
    mqDesktop.addEventListener('change', updateMedia);
    mqMotion.addEventListener('change', updateMedia);
    return () => {
      mqDesktop.removeEventListener('change', updateMedia);
      mqMotion.removeEventListener('change', updateMedia);
    };
  }, []);

  useEffect(() => {
    const measure = () => {
      const track = trackRef.current;
      if (!track || !track.parentElement) return;
      const overflow = Math.max(0, track.scrollWidth - track.parentElement.clientWidth);
      setMaxShift(overflow);
    };
    measure();
    window.addEventListener('resize', measure);
    return () => window.removeEventListener('resize', measure);
  }, []);

  useEffect(() => {
    const track = trackRef.current;
    if (!isDesktop || reducedMotion) {
      if (track) track.style.transform = 'translate3d(0px, 0, 0)';
      return;
    }

    let raf = 0;
    const onScroll = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        const outer = outerRef.current;
        const tr = trackRef.current;
        if (!outer || !tr) return;
        const rect = outer.getBoundingClientRect();
        const scrollable = outer.offsetHeight - window.innerHeight;
        if (scrollable <= 0) return;
        const rawProgress = Math.max(0, Math.min(1, -rect.top / scrollable));
        const shift = rawProgress * maxShift;
        tr.style.transform = `translate3d(-${shift}px, 0, 0)`;
        const idx = Math.min(
          PROJECTS.length - 1,
          Math.round(rawProgress * (PROJECTS.length - 1)),
        );
        setActiveIndex((prev) => (prev === idx ? prev : idx));
      });
    };

    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('scroll', onScroll);
    };
  }, [isDesktop, reducedMotion, maxShift]);

  useEffect(() => {
    if (!selectedProject) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSelectedProject(null);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [selectedProject]);

  const jumpToCard = (targetIdx: number) => {
    const clamped = Math.max(0, Math.min(PROJECTS.length - 1, targetIdx));
    setActiveIndex(clamped);

    if (isDesktop && !reducedMotion && outerRef.current) {
      const outer = outerRef.current;
      const outerTop = outer.getBoundingClientRect().top + window.scrollY;
      const scrollable = Math.max(1, outer.offsetHeight - window.innerHeight);
      const ratio = clamped / (PROJECTS.length - 1);
      window.scrollTo({
        top: outerTop + ratio * scrollable,
        behavior: 'smooth',
      });
    } else if (mobileScrollRef.current) {
      const child = mobileScrollRef.current.children[clamped] as HTMLElement | undefined;
      if (child) {
        mobileScrollRef.current.scrollTo({
          left: child.offsetLeft,
          behavior: 'smooth',
        });
      }
    }
  };

  return (
    <section
      id="projects"
      ref={outerRef}
      aria-labelledby="projects-heading"
      className={`relative border-t border-[var(--border-hairline)] transition-colors duration-200 ${
        isDesktop && !reducedMotion ? 'lg:h-[185vh]' : 'py-20 sm:py-24'
      }`}
    >
      <div
        className={`${
          isDesktop && !reducedMotion
            ? 'lg:sticky lg:top-16 lg:h-[calc(100vh-4rem)] lg:flex lg:flex-col lg:justify-center lg:py-12'
            : ''
        }`}
      >
        <div className="mx-auto w-full max-w-[1280px] px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
            <div>
              <p className="font-mono text-xs text-[var(--accent-cyan)] mb-2">
                03. Projects
              </p>
              <h2
                id="projects-heading"
                className="text-2xl sm:text-3xl font-semibold tracking-tight text-[var(--text-primary)]"
              >
                Selected Systems &amp; Research Builds
              </h2>
            </div>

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
          </div>

          <div
            ref={mobileScrollRef}
            className={`${
              isDesktop && !reducedMotion
                ? 'overflow-hidden'
                : 'overflow-x-auto no-scrollbar snap-x snap-mandatory'
            }`}
          >
            <div
              ref={trackRef}
              className="flex gap-6 will-change-transform"
            >
              {PROJECTS.map((project, idx) => {
                const isCyan = project.accent === 'cyan';
                const hasCover = Boolean(project.coverPhoto) && !brokenCovers[project.id];

                return (
                  <button
                    key={project.id}
                    type="button"
                    onClick={() => setSelectedProject(project)}
                    className={`group snap-start shrink-0 w-[86vw] sm:w-[440px] lg:w-[470px] text-left rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-6 flex flex-col justify-between gap-5 transition-colors duration-150 shadow-sm dark:shadow-none ${
                      isCyan
                        ? 'hover:border-[var(--accent-cyan)]/80'
                        : 'hover:border-[var(--accent-amber)]/80'
                    } focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-cyan)]`}
                  >
                    <div className="space-y-4">
                      <div className="flex items-center justify-between gap-3">
                        <div className="flex items-center gap-2 font-mono text-xs text-[var(--text-muted)]">
                          <span className={isCyan ? 'text-[var(--accent-cyan)]' : 'text-[var(--accent-amber)]'}>
                            0{idx + 1}
                          </span>
                          <span aria-hidden="true">·</span>
                          <span>{project.category}</span>
                          <span aria-hidden="true">·</span>
                          <span>{project.year}</span>
                        </div>
                        <ArrowUpRight
                          className="w-4 h-4 text-[var(--text-muted)] group-hover:text-[var(--text-primary)] transition-colors shrink-0"
                          aria-hidden="true"
                        />
                      </div>

                      {hasCover ? (
                        <div className="relative h-40 w-full rounded-lg overflow-hidden border border-[var(--border-hairline)] bg-[var(--bg-subtle)]">
                          <img
                            src={project.coverPhoto}
                            alt={project.title}
                            loading="lazy"
                            decoding="async"
                            referrerPolicy="no-referrer"
                            onError={() =>
                              setBrokenCovers((prev) => ({ ...prev, [project.id]: true }))
                            }
                            className="w-full h-full object-cover object-center group-hover:scale-[1.02] transition-transform duration-200"
                          />
                        </div>
                      ) : (
                        <ProjectSchematic type={project.diagramType} />
                      )}

                      <div>
                        <h3 className="text-lg sm:text-xl font-semibold text-[var(--text-primary)] tracking-tight">
                          {project.title}
                        </h3>
                        <p className="mt-2 text-sm text-[var(--text-secondary)] leading-relaxed">
                          {project.tagline}
                        </p>
                      </div>
                    </div>

                    <div className="pt-4 border-t border-[var(--border-hairline)] flex items-center justify-between gap-3">
                      <span className="font-mono text-xs text-[var(--text-muted)] truncate">
                        {project.stack.slice(0, 4).join(' · ')}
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
            </div>
          </div>
        </div>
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
