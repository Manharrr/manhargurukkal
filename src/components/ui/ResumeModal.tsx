import { useEffect, useRef } from 'react';
import { Download, ExternalLink, FileText, X } from 'lucide-react';
import { PERSONAL_PROFILE } from '../../data/profile';

interface ResumeModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export function ResumeModal({ isOpen, onClose }: ResumeModalProps) {
  const closeBtnRef = useRef<HTMLButtonElement | null>(null);

  useEffect(() => {
    if (!isOpen) return;

    closeBtnRef.current?.focus();
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-3 sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-labelledby="resume-modal-title"
      onClick={onClose}
    >
      <div
        className="flex h-[86vh] w-full max-w-4xl flex-col border border-[var(--border-subtle)] bg-[var(--bg-secondary)] text-[var(--text-primary)] shadow-2xl rounded-lg overflow-hidden"
        onClick={(event) => event.stopPropagation()}
      >
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-4 py-3 sm:px-6">
          <div className="flex items-center gap-2.5 min-w-0">
            <FileText className="h-4 w-4 shrink-0 text-[var(--accent-ink)]" aria-hidden="true" />
            <h2 id="resume-modal-title" className="font-display text-sm sm:text-base font-semibold truncate">
              {PERSONAL_PROFILE.resumeFilename}
            </h2>
          </div>

          <div className="flex items-center gap-2">
            <a
              href={PERSONAL_PROFILE.resumePath}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[38px] items-center gap-1.5 rounded-md border border-[var(--border-strong)] px-3 py-1.5 font-mono-tech text-xs text-[var(--text-primary)] hover:border-[var(--accent-ink)] transition-colors"
            >
              <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Open Tab</span>
            </a>

            <a
              href={PERSONAL_PROFILE.resumePath}
              download={PERSONAL_PROFILE.resumeFilename}
              className="inline-flex min-h-[38px] items-center gap-1.5 rounded-md bg-[var(--accent)] px-3 py-1.5 font-mono-tech text-xs font-medium text-[var(--accent-contrast)] hover:opacity-90 transition-opacity"
            >
              <Download className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Download PDF</span>
            </a>

            <button
              ref={closeBtnRef}
              type="button"
              onClick={onClose}
              aria-label="Close resume preview"
              className="inline-flex h-9 w-9 items-center justify-center rounded-md border border-[var(--border-subtle)] text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:border-[var(--border-strong)] transition-colors"
            >
              <X className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        </div>

        <div className="relative flex-1 bg-[var(--bg-main)] overflow-hidden">
          <iframe
            src={PERSONAL_PROFILE.resumePath}
            title="Manhar Gurukkal CK Resume PDF Preview"
            className="hidden h-full w-full border-0 sm:block"
          />
          <div className="flex h-full flex-col items-center justify-center p-6 text-center sm:hidden">
            <FileText className="mb-4 h-10 w-10 text-[var(--accent-ink)]" aria-hidden="true" />
            <p className="mb-2 font-display text-base font-semibold">
              Resume PDF Ready
            </p>
            <p className="mb-6 max-w-xs text-sm text-[var(--text-secondary)]">
              Mobile browsers render PDFs reliably in a dedicated tab or direct download.
            </p>
            <div className="flex flex-col gap-3 w-full max-w-xs">
              <a
                href={PERSONAL_PROFILE.resumePath}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-md border border-[var(--border-strong)] px-4 py-2.5 text-sm font-medium"
              >
                <ExternalLink className="h-4 w-4" aria-hidden="true" />
                <span>Open PDF in Browser</span>
              </a>
              <a
                href={PERSONAL_PROFILE.resumePath}
                download={PERSONAL_PROFILE.resumeFilename}
                className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-md bg-[var(--accent)] px-4 py-2.5 text-sm font-semibold text-[var(--accent-contrast)]"
              >
                <Download className="h-4 w-4" aria-hidden="true" />
                <span>Download Resume</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
