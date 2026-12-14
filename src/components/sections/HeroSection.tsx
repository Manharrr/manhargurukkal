import { ArrowDownRight, ArrowUpRight, Download, Eye, Github, Linkedin, Mail } from 'lucide-react';
import { PERSONAL_PROFILE } from '../../data/profile';

interface HeroSectionProps {
  onOpenResume: () => void;
}

export function HeroSection({ onOpenResume }: HeroSectionProps) {
  return (
    <section
      id="home"
      className="border-b border-[var(--border-subtle)] bg-[var(--bg-main)]"
    >
      <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6 sm:py-20 lg:px-8 lg:py-24">
        <div className="hero-enter">
          <div className="inline-flex items-center gap-2.5 rounded-sm border border-[var(--border-subtle)] bg-[var(--bg-secondary)] px-3 py-1.5">
            <span
              className="h-2 w-2 rounded-full bg-[var(--accent)]"
              aria-hidden="true"
            />
            <span className="font-mono-tech text-[11px] sm:text-xs tracking-[0.14em] uppercase text-[var(--text-secondary)]">
              {PERSONAL_PROFILE.heroLabel}
            </span>
          </div>

          <h1 className="mt-6 font-display text-[clamp(2.25rem,6vw,4.5rem)] font-bold leading-[1.03] tracking-[-0.03em] text-[var(--text-primary)]">
            {PERSONAL_PROFILE.fullName}.
          </h1>

          <p className="mt-4 max-w-3xl font-display text-[clamp(1.2rem,2.4vw,1.75rem)] font-medium leading-[1.3] text-[var(--text-primary)]">
            {PERSONAL_PROFILE.heroHeadline}
          </p>

          <div className="mt-5 max-w-2xl space-y-2.5 text-sm sm:text-base text-[var(--text-secondary)] leading-relaxed">
            {PERSONAL_PROFILE.heroDescription.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            <a
              href="#projects"
              className="inline-flex min-h-[44px] items-center gap-2 rounded-md bg-[var(--accent)] px-5 py-2.5 text-sm font-semibold text-[var(--accent-contrast)] hover:opacity-90 transition-opacity"
            >
              <span>Explore My Work</span>
              <ArrowDownRight className="h-4 w-4" aria-hidden="true" />
            </a>

            <a
              href={PERSONAL_PROFILE.resumePath}
              download={PERSONAL_PROFILE.resumeFilename}
              className="inline-flex min-h-[44px] items-center gap-2 rounded-md border border-[var(--border-strong)] bg-[var(--bg-elevated)] px-4 py-2.5 text-sm font-medium text-[var(--text-primary)] hover:border-[var(--accent-ink)] transition-colors"
            >
              <Download className="h-4 w-4 text-[var(--accent-ink)]" aria-hidden="true" />
              <span>Download Resume</span>
            </a>

            <button
              type="button"
              onClick={onOpenResume}
              className="inline-flex min-h-[44px] items-center gap-2 rounded-md border border-[var(--border-subtle)] px-4 py-2.5 text-sm font-medium text-[var(--text-secondary)] hover:border-[var(--border-strong)] hover:text-[var(--text-primary)] transition-colors"
            >
              <Eye className="h-4 w-4" aria-hidden="true" />
              <span>Preview CV</span>
            </button>

            <a
              href="#contact"
              className="inline-flex min-h-[44px] items-center gap-2 rounded-md border border-[var(--border-subtle)] px-4 py-2.5 text-sm font-medium text-[var(--text-secondary)] hover:border-[var(--border-strong)] hover:text-[var(--text-primary)] transition-colors"
            >
              <Mail className="h-4 w-4" aria-hidden="true" />
              <span>Get in Touch</span>
            </a>
          </div>

          <div className="mt-10 flex flex-col gap-4 border-t border-[var(--border-subtle)] pt-6 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex flex-wrap items-center gap-x-6 gap-y-2 font-mono-tech text-xs text-[var(--text-secondary)]">
              <span>{PERSONAL_PROFILE.currentPosition} @ {PERSONAL_PROFILE.currentCompany}</span>
              <span className="hidden sm:inline text-[var(--border-strong)]" aria-hidden="true">/</span>
              <span>{PERSONAL_PROFILE.location}</span>
            </div>

            <div className="flex items-center gap-4">
              <a
                href={PERSONAL_PROFILE.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 font-mono-tech text-xs text-[var(--text-secondary)] hover:text-[var(--accent-ink)] transition-colors"
              >
                <Github className="h-4 w-4" aria-hidden="true" />
                <span>GitHub</span>
                <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
              </a>
              <a
                href={PERSONAL_PROFILE.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 font-mono-tech text-xs text-[var(--text-secondary)] hover:text-[var(--accent-ink)] transition-colors"
              >
                <Linkedin className="h-4 w-4" aria-hidden="true" />
                <span>LinkedIn</span>
                <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
