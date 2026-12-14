import { useState } from 'react';
import { Check, Copy, Github, Linkedin, Mail, MapPin, Phone } from 'lucide-react';
import { PERSONAL_PROFILE } from '../../data/profile';

export function ContactInfoCard() {
  const [copiedEmail, setCopiedEmail] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PERSONAL_PROFILE.email);
      setCopiedEmail(true);
      setTimeout(() => setCopiedEmail(false), 2500);
    } catch {
      setCopiedEmail(false);
    }
  };

  return (
    <div className="rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-elevated)] p-5 sm:p-6 space-y-5">
      <div>
        <p className="font-mono-tech text-xs uppercase tracking-wider text-[var(--text-muted)]">
          Direct Email
        </p>
        <div className="mt-2 flex flex-wrap items-center justify-between gap-2">
          <a
            href={`mailto:${PERSONAL_PROFILE.email}`}
            className="inline-flex items-center gap-2 text-sm sm:text-base font-medium text-[var(--text-primary)] hover:text-[var(--accent-ink)] break-all"
          >
            <Mail className="h-4 w-4 shrink-0 text-[var(--accent-ink)]" aria-hidden="true" />
            <span>{PERSONAL_PROFILE.email}</span>
          </a>
          <button
            type="button"
            onClick={handleCopyEmail}
            aria-label="Copy email address"
            className="inline-flex min-h-[34px] items-center gap-1.5 rounded border border-[var(--border-subtle)] px-2.5 py-1 font-mono-tech text-[11px] text-[var(--text-secondary)] hover:border-[var(--border-strong)] hover:text-[var(--text-primary)] transition-colors"
          >
            {copiedEmail ? (
              <>
                <Check className="h-3.5 w-3.5 text-[var(--success)]" aria-hidden="true" />
                <span>Copied</span>
              </>
            ) : (
              <>
                <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Copy</span>
              </>
            )}
          </button>
        </div>
      </div>

      <div className="border-t border-[var(--border-subtle)] pt-4">
        <p className="font-mono-tech text-xs uppercase tracking-wider text-[var(--text-muted)]">
          Phone
        </p>
        <a
          href={PERSONAL_PROFILE.phoneHref}
          className="mt-2 inline-flex items-center gap-2 text-sm sm:text-base text-[var(--text-primary)] hover:text-[var(--accent-ink)]"
        >
          <Phone className="h-4 w-4 shrink-0 text-[var(--accent-ink)]" aria-hidden="true" />
          <span>{PERSONAL_PROFILE.phone}</span>
        </a>
      </div>

      <div className="border-t border-[var(--border-subtle)] pt-4">
        <p className="font-mono-tech text-xs uppercase tracking-wider text-[var(--text-muted)]">
          Location
        </p>
        <p className="mt-2 inline-flex items-center gap-2 text-sm sm:text-base text-[var(--text-secondary)]">
          <MapPin className="h-4 w-4 shrink-0 text-[var(--accent-ink)]" aria-hidden="true" />
          <span>{PERSONAL_PROFILE.location}</span>
        </p>
      </div>

      <div className="border-t border-[var(--border-subtle)] pt-4 flex flex-wrap gap-2.5">
        <a
          href={PERSONAL_PROFILE.githubUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex min-h-[40px] flex-1 items-center justify-center gap-2 rounded-md border border-[var(--border-subtle)] bg-[var(--bg-secondary)] px-3 py-2 font-mono-tech text-xs text-[var(--text-primary)] hover:border-[var(--accent-ink)] transition-colors"
        >
          <Github className="h-4 w-4" aria-hidden="true" />
          <span>GitHub</span>
        </a>
        <a
          href={PERSONAL_PROFILE.linkedinUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex min-h-[40px] flex-1 items-center justify-center gap-2 rounded-md border border-[var(--border-subtle)] bg-[var(--bg-secondary)] px-3 py-2 font-mono-tech text-xs text-[var(--text-primary)] hover:border-[var(--accent-ink)] transition-colors"
        >
          <Linkedin className="h-4 w-4" aria-hidden="true" />
          <span>LinkedIn</span>
        </a>
      </div>
    </div>
  );
}
