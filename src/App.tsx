import React, { useEffect, useState } from 'react';
import { ArrowUpRight, Mail } from 'lucide-react';
import { Navbar } from './components/Navbar';
import { PixelDeskStudio } from './components/PixelDeskStudio';
import { ExperienceSection } from './components/ExperienceSection';
import { ProjectsSection } from './components/ProjectsSection';
import { AcademicsSkillsSection } from './components/AcademicsSkillsSection';
import { InterestsRibbon } from './components/InterestsRibbon';
import { Footer } from './components/Footer';
import { CvModal } from './components/CvModal';
import { SceneProvider } from './context/SceneContext';

export type ThemeMode = 'dark' | 'light';

const HERO_STATS: { value: string; label: string }[] = [
  { value: '3.97', label: 'CGPA · Highest Distinction' },
  { value: '200+', label: 'brands reached at Skitto' },
  { value: '#1', label: 'project in CSE471 section' },
  { value: '50+', label: 'students mentored' },
];

const Bold: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <strong className="font-semibold text-[var(--text-primary)]">{children}</strong>
);

export default function App() {
  const [cvOpen, setCvOpen] = useState(false);
  const [theme, setTheme] = useState<ThemeMode>(() => {
    if (typeof document !== 'undefined') {
      return document.documentElement.classList.contains('dark') ? 'dark' : 'light';
    }
    return 'dark';
  });

  useEffect(() => {
    const root = document.documentElement;
    // `theme-switching` (see index.css) turns every transition off for one
    // frame, so light/dark flips instantly. The slow fade is reserved for the
    // desk's night -> dawn scene changes.
    root.classList.add('theme-switching');
    root.classList.toggle('dark', theme === 'dark');
    void root.offsetHeight; // flush styles while transitions are off
    const raf = requestAnimationFrame(() => root.classList.remove('theme-switching'));
    try {
      localStorage.setItem('maisha-theme', theme);
    } catch {
      // Ignore storage failures in private/restricted contexts
    }
    return () => cancelAnimationFrame(raf);
  }, [theme]);

  const toggleTheme = () => {
    setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'));
  };

  return (
    <SceneProvider>
      <div
        id="top"
        className="min-h-screen bg-transparent text-[var(--text-primary)] flex flex-col"
      >
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-lg focus:bg-[var(--accent-cyan)] focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-[var(--accent-cyan-ink)]"
        >
          Skip to main content
        </a>

        <Navbar
          onDownloadCv={() => setCvOpen(true)}
          theme={theme}
          onToggleTheme={toggleTheme}
        />

        <main id="main-content" className="flex-1">
          {/* Interactive Hero Showcase: Balanced 50/50 Grid */}
          <section
            id="desk"
            aria-labelledby="hero-greeting"
            className="mx-auto max-w-[1280px] px-4 py-10 sm:px-6 sm:py-14 lg:px-8 lg:py-16"
          >
            <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-2 lg:gap-14">
              {/* Left Column (50% — Intro & Metrics) */}
              <div className="flex min-w-0 flex-col items-start">
                <p className="inline-flex items-center gap-2.5 font-mono text-xs font-medium uppercase tracking-[0.16em] text-[var(--accent-cyan)]">
                  <span
                    aria-hidden="true"
                    className="h-1.5 w-1.5 rounded-full bg-[var(--accent-amber)]"
                  />
                  CSE Graduate · AI &amp; ML Enthusiast
                </p>

                {/* Two deliberate lines, so the greeting never wraps awkwardly */}
                <h1
                  id="hero-greeting"
                  className="mt-5 text-[clamp(3.25rem,7.2vw,6rem)] font-bold leading-[0.98] tracking-[-0.04em] text-[var(--text-primary)]"
                >
                  <span className="mb-1 block text-[0.42em] font-semibold leading-tight tracking-[-0.02em] text-[var(--text-secondary)]">
                    Hi, I&apos;m
                  </span>
                  <span className="block">
                    <span className="text-[var(--accent-amber)]">Maisha</span>{' '}
                    <span className="font-medium text-[var(--text-muted)]">:)</span>
                  </span>
                </h1>

                <p className="mt-7 max-w-[34rem] text-[17px] leading-[1.75] text-[var(--text-secondary)] sm:text-lg">
                  Computer Science graduate from <Bold>BRAC University</Bold> (
                  <Bold>Highest Distinction</Bold>), and former Product Intern at{' '}
                  <Bold>Grameenphone Skitto</Bold>.
                </p>
                <p className="mt-3 max-w-[34rem] text-[17px] leading-[1.75] text-[var(--text-secondary)] sm:text-lg">
                  I&apos;m passionate about <Bold>machine learning</Bold>,{' '}
                  <Bold>AI agents</Bold>, and building creative things with code that turn
                  interesting ideas into practical solutions.
                </p>

                {/* Primary CTAs: amber is the single "pop" colour */}
                <div className="mt-8 flex flex-wrap items-center gap-3">
                  <a
                    href="#projects"
                    className="inline-flex h-12 shrink-0 items-center gap-2 whitespace-nowrap rounded-xl bg-[var(--accent-amber)] px-6 text-[15px] font-bold text-[var(--accent-amber-ink)] shadow-[0_12px_32px_-12px_var(--accent-amber)] transition-[filter,translate] duration-150 hover:-translate-y-0.5 hover:brightness-110"
                  >
                    <span>See my projects</span>
                    <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  </a>

                  <a
                    href="#contact"
                    className="inline-flex h-12 shrink-0 items-center gap-2 whitespace-nowrap rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-surface)]/60 px-6 text-[15px] font-semibold text-[var(--text-primary)] transition-colors duration-150 hover:border-[var(--accent-amber)] hover:text-[var(--accent-amber)]"
                  >
                    <Mail className="h-4 w-4" aria-hidden="true" />
                    <span>Say hi</span>
                  </a>
                </div>

                {/* 4-stat row */}
                <dl className="mt-11 grid w-full grid-cols-2 gap-x-6 gap-y-7 border-t border-[var(--border-hairline)] pt-7 sm:grid-cols-4 sm:gap-x-0">
                  {HERO_STATS.map((stat, i) => (
                    <div
                      key={stat.label}
                      className={`flex min-w-0 flex-col-reverse gap-2 ${
                        i > 0 ? 'sm:border-l sm:border-[var(--border-hairline)] sm:pl-5' : ''
                      }`}
                    >
                      <dt className="text-[13px] leading-snug text-[var(--text-muted)]">
                        {stat.label}
                      </dt>
                      <dd className="text-[1.75rem] font-bold leading-none tracking-[-0.03em] text-[var(--text-primary)] tabular-nums sm:text-[2rem]">
                        {stat.value}
                      </dd>
                    </div>
                  ))}
                </dl>
              </div>

              {/* Right Column (50% — Interactive Pixel Studio) */}
              <div className="min-w-0">
                <PixelDeskStudio />
              </div>
            </div>
          </section>

          <ExperienceSection />
          <ProjectsSection />
          <AcademicsSkillsSection />
          <InterestsRibbon />
        </main>

        <Footer />
        <CvModal open={cvOpen} onClose={() => setCvOpen(false)} />
      </div>
    </SceneProvider>
  );
}
