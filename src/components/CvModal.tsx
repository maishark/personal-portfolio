import React, { useEffect, useState } from 'react';
import { Download, ExternalLink, FileText, X } from 'lucide-react';
import { PORTFOLIO_PROFILE } from '../data/portfolioData';

interface CvModalProps {
  open: boolean;
  onClose: () => void;
}

export const CvModal: React.FC<CvModalProps> = ({ open, onClose }) => {
  const [downloading, setDownloading] = useState(false);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, onClose]);

  const handleDownloadPdf = async () => {
    if (downloading) return;
    setDownloading(true);
    try {
      const response = await fetch(PORTFOLIO_PROFILE.cvPdfPath);
      if (!response.ok) throw new Error('PDF fetch failed');
      const blob = await response.blob();
      const blobUrl = URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = blobUrl;
      link.download = 'Maisha_Tasnim_CV.pdf';
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      window.setTimeout(() => URL.revokeObjectURL(blobUrl), 1500);
    } catch {
      const fallback = document.createElement('a');
      fallback.href = PORTFOLIO_PROFILE.cvPdfPath;
      fallback.download = 'Maisha_Tasnim_CV.pdf';
      fallback.target = '_blank';
      fallback.rel = 'noopener noreferrer';
      document.body.appendChild(fallback);
      fallback.click();
      document.body.removeChild(fallback);
    } finally {
      setDownloading(false);
    }
  };

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/65 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-labelledby="cv-modal-title"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-4xl h-[90vh] flex flex-col rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] shadow-2xl overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between gap-4 px-5 sm:px-6 py-4 border-b border-[var(--border-hairline)] bg-[var(--bg-surface)] shrink-0">
          <div className="flex items-center gap-2.5 min-w-0">
            <FileText className="w-4 h-4 text-[var(--accent-cyan)] shrink-0" aria-hidden="true" />
            <h2
              id="cv-modal-title"
              className="text-base sm:text-lg font-semibold text-[var(--text-primary)] truncate"
            >
              {PORTFOLIO_PROFILE.name} — Curriculum Vitae
            </h2>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <a
              href={PORTFOLIO_PROFILE.cvPdfPath}
              target="_blank"
              rel="noopener noreferrer"
              className="hidden sm:inline-flex items-center gap-1.5 rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-subtle)] px-3 py-2 font-mono text-xs font-medium text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:border-[var(--accent-cyan)] transition-colors whitespace-nowrap"
            >
              <span>Open PDF</span>
              <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
            </a>
            <button
              type="button"
              onClick={handleDownloadPdf}
              disabled={downloading}
              className="inline-flex items-center gap-1.5 rounded-lg bg-[var(--accent-cyan)] px-3.5 py-2 font-mono text-xs font-semibold text-[var(--accent-cyan-ink)] hover:bg-[var(--accent-cyan-hover)] disabled:opacity-60 transition-colors whitespace-nowrap"
            >
              <Download className="w-3.5 h-3.5" aria-hidden="true" />
              <span>{downloading ? 'Downloading...' : 'Download PDF'}</span>
            </button>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close CV preview"
              className="inline-flex items-center justify-center w-9 h-9 rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-subtle)] text-[var(--text-muted)] hover:text-[var(--text-primary)] transition-colors"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        <div className="flex-1 overflow-y-auto bg-[var(--bg-subtle)] p-4 sm:p-6">
          <div className="mx-auto max-w-3xl space-y-5">
            {PORTFOLIO_PROFILE.cvPreviewPages.map((pageSrc, index) => (
              <div
                key={pageSrc}
                className="overflow-hidden rounded-xl border border-[var(--border-hairline)] bg-white shadow-md"
              >
                <img
                  src={pageSrc}
                  alt={`${PORTFOLIO_PROFILE.name} Curriculum Vitae — Page ${index + 1}`}
                  loading={index === 0 ? 'eager' : 'lazy'}
                  decoding="async"
                  className="w-full h-auto block"
                />
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
