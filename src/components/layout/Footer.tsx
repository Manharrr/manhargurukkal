import { ArrowUp, Github, Linkedin, Mail } from 'lucide-react';
import { Link } from 'react-router-dom';
import { PERSONAL_PROFILE } from '../../data/profile';

export function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="border-t border-[var(--border-subtle)] bg-[var(--bg-secondary)]">
      <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
          <div>
            <Link to="/" className="font-display text-base font-semibold text-[var(--text-primary)]">
              {PERSONAL_PROFILE.fullName}
            </Link>
            <p className="mt-1 font-mono-tech text-xs text-[var(--text-secondary)]">
              {PERSONAL_PROFILE.title} · {PERSONAL_PROFILE.location}
            </p>
          </div>

          <nav aria-label="Footer Navigation" className="flex flex-wrap items-center gap-x-5 gap-y-2 text-sm text-[var(--text-secondary)]">
            <Link to="/#about" className="hover:text-[var(--text-primary)] transition-colors">
              About
            </Link>
            <Link to="/#experience" className="hover:text-[var(--text-primary)] transition-colors">
              Experience
            </Link>
            <Link to="/#projects" className="hover:text-[var(--text-primary)] transition-colors">
              Projects
            </Link>
            <Link to="/#skills" className="hover:text-[var(--text-primary)] transition-colors">
              Skills
            </Link>
            <Link to="/#contact" className="hover:text-[var(--text-primary)] transition-colors">
              Contact
            </Link>
          </nav>

          <div className="flex items-center gap-2">
            <a
              href={`mailto:${PERSONAL_PROFILE.email}`}
              aria-label="Send email"
              className="inline-flex h-9 w-9 items-center justify-center rounded-md border border-[var(--border-subtle)] text-[var(--text-secondary)] hover:border-[var(--border-strong)] hover:text-[var(--text-primary)] transition-colors"
            >
              <Mail className="h-4 w-4" aria-hidden="true" />
            </a>
            <a
              href={PERSONAL_PROFILE.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub profile"
              className="inline-flex h-9 w-9 items-center justify-center rounded-md border border-[var(--border-subtle)] text-[var(--text-secondary)] hover:border-[var(--border-strong)] hover:text-[var(--text-primary)] transition-colors"
            >
              <Github className="h-4 w-4" aria-hidden="true" />
            </a>
            <a
              href={PERSONAL_PROFILE.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn profile"
              className="inline-flex h-9 w-9 items-center justify-center rounded-md border border-[var(--border-subtle)] text-[var(--text-secondary)] hover:border-[var(--border-strong)] hover:text-[var(--text-primary)] transition-colors"
            >
              <Linkedin className="h-4 w-4" aria-hidden="true" />
            </a>
            <button
              type="button"
              onClick={scrollToTop}
              aria-label="Back to top"
              className="inline-flex h-9 items-center gap-1 rounded-md border border-[var(--border-subtle)] px-2.5 font-mono-tech text-xs text-[var(--text-secondary)] hover:border-[var(--border-strong)] hover:text-[var(--text-primary)] transition-colors"
            >
              <ArrowUp className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Top</span>
            </button>
          </div>
        </div>

        <div className="mt-8 border-t border-[var(--border-subtle)] pt-6 flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between font-mono-tech text-xs text-[var(--text-muted)]">
          <p>© 2026 {PERSONAL_PROFILE.fullName}. All rights reserved.</p>
          <p>Built with React, TypeScript &amp; Tailwind CSS.</p>
        </div>
      </div>
    </footer>
  );
}
