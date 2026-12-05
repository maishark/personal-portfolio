import React, { useState } from 'react';
import { Check, Copy, Github, Linkedin, Share2 } from 'lucide-react';
import { PORTFOLIO_PROFILE } from '../data/portfolioData';

export const Footer: React.FC = () => {
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PORTFOLIO_PROFILE.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      const input = document.createElement('input');
      input.value = PORTFOLIO_PROFILE.email;
      document.body.appendChild(input);
      input.select();
      document.execCommand('copy');
      document.body.removeChild(input);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    }
  };

  return (
    <footer
      id="contact"
      aria-labelledby="contact-heading"
      className="border-t border-[var(--border-hairline)] bg-[var(--bg-canvas)] py-16 sm:py-20 transition-colors duration-200"
    >
      <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
        <div className="rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-6 sm:p-10 flex flex-col lg:flex-row lg:items-center justify-between gap-8 shadow-sm dark:shadow-none">
          <div className="space-y-3 max-w-xl">
            <p className="font-mono text-xs text-[var(--accent-cyan)]">06. Contact</p>
            <h2
              id="contact-heading"
              className="text-2xl sm:text-3xl font-semibold tracking-tight text-[var(--text-primary)]"
            >
              Let&apos;s build something thoughtful.
            </h2>
            <p className="text-sm sm:text-base text-[var(--text-secondary)] leading-relaxed">
              Open to conversations around Product Management, Applied ML, Agentic AI, and Computer Science education.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row lg:flex-col items-stretch sm:items-center lg:items-end gap-4 shrink-0">
            <div className="relative">
              <button
                type="button"
                onClick={handleCopyEmail}
                className="inline-flex items-center justify-center gap-2.5 rounded-xl border border-[var(--accent-cyan)]/65 bg-[var(--bg-subtle)] px-5 py-3 font-mono text-xs sm:text-sm text-[var(--text-primary)] hover:border-[var(--accent-cyan)] hover:text-[var(--accent-cyan)] transition-colors duration-150 whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-cyan)]"
              >
                {copied ? (
                  <>
                    <Check className="w-4 h-4 text-[var(--accent-cyan)]" aria-hidden="true" />
                    <span className="text-[var(--accent-cyan)]">Copied!</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-4 h-4 text-[var(--accent-cyan)]" aria-hidden="true" />
                    <span>{PORTFOLIO_PROFILE.email}</span>
                  </>
                )}
              </button>

              {copied && (
                <div
                  role="status"
                  aria-live="polite"
                  className="absolute -top-10 right-0 rounded-md border border-[var(--accent-cyan)]/50 bg-[var(--bg-subtle)] px-3 py-1 font-mono text-xs text-[var(--accent-cyan)] shadow-lg whitespace-nowrap"
                >
                  Copied!
                </div>
              )}
            </div>

            <div className="flex items-center gap-3">
              <a
                href={PORTFOLIO_PROFILE.socials.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-subtle)] px-3.5 py-2 font-mono text-xs text-[var(--text-secondary)] hover:border-[var(--accent-cyan)] hover:text-[var(--accent-cyan)] transition-colors whitespace-nowrap"
              >
                <Linkedin className="w-3.5 h-3.5" aria-hidden="true" />
                <span>LinkedIn</span>
              </a>
              <a
                href={PORTFOLIO_PROFILE.socials.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-subtle)] px-3.5 py-2 font-mono text-xs text-[var(--text-secondary)] hover:border-[var(--accent-cyan)] hover:text-[var(--accent-cyan)] transition-colors whitespace-nowrap"
              >
                <Github className="w-3.5 h-3.5" aria-hidden="true" />
                <span>GitHub</span>
              </a>
              <a
                href={PORTFOLIO_PROFILE.socials.sns}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-subtle)] px-3.5 py-2 font-mono text-xs text-[var(--text-secondary)] hover:border-[var(--accent-amber)] hover:text-[var(--accent-amber)] transition-colors whitespace-nowrap"
              >
                <Share2 className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Facebook</span>
              </a>
            </div>
          </div>
        </div>

        <div className="mt-8 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-[var(--text-muted)]">
          <span>
            {PORTFOLIO_PROFILE.name} · {PORTFOLIO_PROFILE.location}
          </span>
          <span className="font-mono">© {new Date().getFullYear()} Maisha Tasnim</span>
        </div>
      </div>
    </footer>
  );
};
