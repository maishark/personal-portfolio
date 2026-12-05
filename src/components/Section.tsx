import React, { useEffect, useRef, useState } from 'react';
import { usePrefersReducedMotion } from '../hooks/usePrefersReducedMotion';

interface SectionProps {
  id?: string;
  as?: 'section' | 'footer' | 'div';
  ariaLabelledBy?: string;
  eyebrow?: string;
  eyebrowAccent?: 'cyan' | 'amber';
  title?: string;
  titleId?: string;
  subtitle?: React.ReactNode;
  headerRight?: React.ReactNode;
  tinted?: boolean;
  compact?: boolean;
  fullBleed?: boolean;
  className?: string;
  innerClassName?: string;
  onMouseMove?: React.MouseEventHandler<HTMLElement>;
  onMouseLeave?: React.MouseEventHandler<HTMLElement>;
  children: React.ReactNode;
}

export const Section: React.FC<SectionProps> = ({
  id,
  as = 'section',
  ariaLabelledBy,
  eyebrow,
  eyebrowAccent = 'cyan',
  title,
  titleId,
  subtitle,
  headerRight,
  tinted = false,
  compact = false,
  fullBleed = false,
  className = '',
  innerClassName = '',
  onMouseMove,
  onMouseLeave,
  children,
}) => {
  const reducedMotion = usePrefersReducedMotion();
  const ref = useRef<HTMLElement | null>(null);
  const [revealed, setRevealed] = useState(false);

  useEffect(() => {
    if (reducedMotion || revealed) {
      setRevealed(true);
      return;
    }

    const node = ref.current;
    if (!node || typeof IntersectionObserver === 'undefined') {
      setRevealed(true);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setRevealed(true);
            observer.disconnect();
            break;
          }
        }
      },
      {
        threshold: 0.08,
        rootMargin: '0px 0px -36px 0px',
      },
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, [reducedMotion, revealed]);

  const isVisible = reducedMotion || revealed;
  const paddingClass = compact ? '' : 'py-20 sm:py-24';
  const tintClass = tinted ? 'bg-[var(--section-tint)]' : '';
  const revealStyleClass = reducedMotion
    ? 'opacity-100'
    : `transition-[opacity,transform] duration-600 ease-out ${
        isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-5'
      }`;

  const headerBlock =
    eyebrow || title || subtitle || headerRight ? (
      <div
        className={`flex flex-col md:flex-row md:items-end justify-between gap-4 ${
          compact ? 'mb-10' : 'mb-12'
        }`}
      >
        <div>
          {eyebrow && (
            <p
              className={`font-mono text-[11px] uppercase tracking-[0.14em] mb-2 ${
                eyebrowAccent === 'amber'
                  ? 'text-[var(--accent-amber)]'
                  : 'text-[var(--accent-cyan)]'
              }`}
            >
              {eyebrow}
            </p>
          )}
          {title && (
            <h2
              id={titleId}
              className="text-2xl sm:text-3xl lg:text-[34px] font-bold tracking-[-0.03em] text-[var(--text-primary)]"
            >
              {title}
            </h2>
          )}
        </div>
        {subtitle && (
          <p className="text-sm text-[var(--text-muted)] max-w-md">{subtitle}</p>
        )}
        {headerRight}
      </div>
    ) : null;

  const content = fullBleed ? (
    <>
      <div className={`mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8 ${revealStyleClass}`}>
        {headerBlock}
      </div>
      <div className={revealStyleClass}>{children}</div>
    </>
  ) : (
    <div
      className={`mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8 ${revealStyleClass} ${innerClassName}`}
    >
      {headerBlock}
      {children}
    </div>
  );

  const sharedProps = {
    id,
    'aria-labelledby': ariaLabelledBy,
    onMouseMove,
    onMouseLeave,
    className: `${paddingClass} ${tintClass} transition-colors duration-[4500ms] ease-in-out ${className}`.trim(),
  };

  if (as === 'footer') {
    return (
      <footer ref={ref as React.RefObject<HTMLElement>} {...sharedProps}>
        {content}
      </footer>
    );
  }

  if (as === 'div') {
    return (
      <div ref={ref as React.RefObject<HTMLDivElement>} {...sharedProps}>
        {content}
      </div>
    );
  }

  return (
    <section ref={ref as React.RefObject<HTMLElement>} {...sharedProps}>
      {content}
    </section>
  );
};
