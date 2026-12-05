import { useEffect, useState } from 'react';
import { ArrowUpRight, Github, Linkedin, Mail } from 'lucide-react';
import { Navbar } from './components/Navbar';
import { PixelDeskStudio } from './components/PixelDeskStudio';
import { ExperienceSection } from './components/ExperienceSection';
import { ProjectsSection } from './components/ProjectsSection';
import { AcademicsSkillsSection } from './components/AcademicsSkillsSection';
import { InterestsRibbon } from './components/InterestsRibbon';
import { Footer } from './components/Footer';
import { CvModal } from './components/CvModal';
import { SceneProvider } from './context/SceneContext';
import { PORTFOLIO_PROFILE } from './data/portfolioData';

export type ThemeMode = 'dark' | 'light';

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
  root.classList.add('theme-switching');
  root.classList.toggle('dark', theme === 'dark');
  void root.offsetHeight; // flush styles while transitions are off
  requestAnimationFrame(() => root.classList.remove('theme-switching'));
  try { localStorage.setItem('maisha-theme', theme); } catch {}
}, [theme]);

  const toggleTheme = () => {
    setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'));
  };

  return (
    <SceneProvider>
      <div
        id="top"
        className="min-h-screen bg-transparent text-[var(--text-primary)] flex flex-col transition-colors duration-200"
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
            className="mx-auto max-w-[1280px] px-4 py-8 sm:px-6 sm:py-12 lg:px-8 lg:py-16"
          >
            <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-2 lg:gap-12">
              {/* Left Column (50% — Intro & Metrics) */}
              <div className="flex flex-col items-start min-w-0">
                <p className="font-mono text-[11px] font-medium uppercase tracking-[0.14em] text-[var(--accent-cyan)]">
                  CSE Graduate · AI &amp; ML Enthusiast
                </p>

                <h1
                  id="hero-greeting"
                  className="mt-3 text-4xl font-bold tracking-[-0.03em] text-[var(--text-primary)] text-balance sm:text-5xl lg:text-[64px] lg:leading-[1.06]"
                >
                  Hi, I&apos;m Maisha :)
                </h1>

                <p className="mt-5 max-w-[54ch] text-base leading-relaxed text-[var(--text-secondary)] sm:text-[17px]">
                  Computer Science graduate from BRAC University (Highest Distinction), and former Product Intern at Grameenphone Skitto. I&apos;m passionate about machine learning, AI agents, and building creative things with code that turn interesting ideas into practical solutions.
                </p>

                {/* Primary CTAs */}
                <div className="mt-7 flex flex-wrap items-center gap-3">
                  <a
                    href="#projects"
                    className="inline-flex min-h-[44px] items-center gap-2 rounded-lg bg-[var(--accent-cyan)] px-5 py-2.5 text-sm font-semibold text-[var(--accent-cyan-ink)] hover:bg-[var(--accent-cyan-hover)] transition-colors whitespace-nowrap shrink-0"
                  >
                    <span>See my projects</span>
                    <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  </a>

                  <a
                    href="#contact"
                    className="inline-flex min-h-[44px] items-center gap-2 rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-surface)] px-5 py-2.5 text-sm font-semibold text-[var(--text-primary)] hover:border-[var(--accent-amber)] hover:text-[var(--accent-amber)] transition-colors whitespace-nowrap shrink-0 shadow-xs dark:shadow-none"
                  >
                    <Mail className="h-4 w-4" aria-hidden="true" />
                    <span>Say hi</span>
                  </a>
                </div>

              

                {/* 4-Stat Divider Row */}
                <dl className="mt-8 w-full border-t border-[var(--border-hairline)] pt-6 grid grid-cols-2 sm:grid-cols-4 gap-y-4 gap-x-4">
                  <div className="min-w-0">
                    <dt className="font-mono text-sm font-semibold text-[var(--text-primary)] tabular-nums">
                      3.97 CGPA
                    </dt>
                    <dd className="mt-0.5 text-xs text-[var(--text-muted)] leading-snug">
                      Highest Distinction
                    </dd>
                  </div>

                  <div className="min-w-0 sm:border-l sm:border-[var(--border-hairline)] sm:pl-4">
                    <dt className="font-mono text-sm font-semibold text-[var(--text-primary)] tabular-nums">
                      200+
                    </dt>
                    <dd className="mt-0.5 text-xs text-[var(--text-muted)] leading-snug">
                      brands reached at Skitto
                    </dd>
                  </div>

                  <div className="min-w-0 sm:border-l sm:border-[var(--border-hairline)] sm:pl-4">
                    <dt className="font-mono text-sm font-semibold text-[var(--text-primary)] tabular-nums">
                      #1 project
                    </dt>
                    <dd className="mt-0.5 text-xs text-[var(--text-muted)] leading-snug">
                      in CSE471 section
                    </dd>
                  </div>

                  <div className="min-w-0 sm:border-l sm:border-[var(--border-hairline)] sm:pl-4">
                    <dt className="font-mono text-sm font-semibold text-[var(--text-primary)] tabular-nums">
                      50+
                    </dt>
                    <dd className="mt-0.5 text-xs text-[var(--text-muted)] leading-snug">
                      students mentored
                    </dd>
                  </div>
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
