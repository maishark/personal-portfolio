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
    if (theme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    try {
      localStorage.setItem('maisha-theme', theme);
    } catch {
      // Ignore storage failures in private/restricted contexts
    }
  }, [theme]);

  const toggleTheme = () => {
    setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'));
  };

  return (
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
        {/* Interactive Hero Showcase: 42% Left Intro / 58% Right Pixel Studio */}
        <section
          id="desk"
          aria-labelledby="hero-greeting"
          className="mx-auto max-w-6xl px-4 py-8 sm:px-6 sm:py-12 lg:px-8 lg:py-14"
        >
          <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-[42fr_58fr] lg:gap-10">
            {/* Left Column (42% — Friendly Intro) */}
            <div className="flex flex-col items-start">
              <p className="font-mono text-xs font-medium tracking-wide text-[var(--accent-cyan)]">
                CS Grad · AI &amp; ML Builder
              </p>

              <h1
                id="hero-greeting"
                className="mt-3 text-4xl font-bold tracking-tight text-[var(--text-primary)] text-balance sm:text-5xl"
              >
                Hi, I&apos;m Maisha :)
              </h1>

              <p className="mt-5 max-w-prose text-base leading-relaxed text-[var(--text-secondary)] sm:text-[17px]">
                Computer Science grad &amp; AI enthusiast who loves building cool
                things with ML, agents, and code—usually fueled by coffee, good
                playlists, and a bit of daydreaming. Hover or tab around my desk
                to see what I&apos;m up to!
              </p>

              {/* Semantic Action Links / Buttons */}
              <div className="mt-7 flex flex-wrap items-center gap-3">
                <a
                  href="#projects"
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-lg bg-[var(--accent-cyan)] px-5 py-2.5 text-sm font-semibold text-[var(--accent-cyan-ink)] hover:bg-[var(--accent-cyan-hover)] transition-colors whitespace-nowrap shrink-0"
                >
                  <span>Explore Work</span>
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </a>

                <a
                  href="#contact"
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-surface)] px-5 py-2.5 text-sm font-semibold text-[var(--text-primary)] hover:border-[var(--accent-amber)] hover:text-[var(--accent-amber)] transition-colors whitespace-nowrap shrink-0 shadow-xs dark:shadow-none"
                >
                  <Mail className="h-4 w-4" aria-hidden="true" />
                  <span>Say Hi</span>
                </a>
              </div>

              {/* Accessible Social Icon Links */}
              <div
                aria-label="Social links"
                className="mt-7 flex items-center gap-3"
              >
                <a
                  href={PORTFOLIO_PROFILE.socials.github}
                  target="_blank"
                  rel="noreferrer"
                  aria-label="Maisha on GitHub"
                  className="inline-flex h-11 w-11 items-center justify-center rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-surface)] text-[var(--text-secondary)] hover:border-[var(--accent-cyan)] hover:text-[var(--accent-cyan)] transition-colors shadow-xs dark:shadow-none"
                >
                  <Github className="h-5 w-5" aria-hidden="true" />
                </a>

                <a
                  href={PORTFOLIO_PROFILE.socials.linkedin}
                  target="_blank"
                  rel="noreferrer"
                  aria-label="Maisha on LinkedIn"
                  className="inline-flex h-11 w-11 items-center justify-center rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-surface)] text-[var(--text-secondary)] hover:border-[var(--accent-cyan)] hover:text-[var(--accent-cyan)] transition-colors shadow-xs dark:shadow-none"
                >
                  <Linkedin className="h-5 w-5" aria-hidden="true" />
                </a>

                <a
                  href={`mailto:${PORTFOLIO_PROFILE.email}`}
                  aria-label={`Email Maisha at ${PORTFOLIO_PROFILE.email}`}
                  className="inline-flex h-11 w-11 items-center justify-center rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-surface)] text-[var(--text-secondary)] hover:border-[var(--accent-amber)] hover:text-[var(--accent-amber)] transition-colors shadow-xs dark:shadow-none"
                >
                  <Mail className="h-5 w-5" aria-hidden="true" />
                </a>
              </div>

              {/* Subtle unboxed keyboard tip */}
              <p className="mt-7 border-t border-[var(--border-hairline)] pt-4 font-mono text-xs text-[var(--text-muted)]">
                Tip: Hover or Tab to the coffee mug, phone, mouse, chair, notebook, or lamp.
              </p>
            </div>

            {/* Right Column (58% — Interactive Pixel Studio) */}
            <div>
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
  );
}
