import { ArrowLeft } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useDocumentMeta } from '../utils/meta';

export function NotFoundPage() {
  useDocumentMeta({
    title: 'Page Not Found | Manhar Gurukkal CK',
    description: 'The requested page could not be found.',
    path: '/404',
  });

  return (
    <section className="mx-auto flex min-h-[65vh] max-w-3xl flex-col items-start justify-center px-4 py-20 sm:px-6">
      <p className="font-mono-tech text-xs uppercase tracking-widest text-[var(--accent-ink)]">
        404 · Route Not Found
      </p>
      <h1 className="mt-3 font-display text-3xl sm:text-4xl font-bold text-[var(--text-primary)]">
        This page does not exist.
      </h1>
      <p className="mt-3 text-sm sm:text-base text-[var(--text-secondary)]">
        The route you navigated to may have been moved or does not exist. Return to the main portfolio or explore a project case study.
      </p>
      <div className="mt-6 flex flex-wrap gap-3">
        <Link
          to="/"
          className="inline-flex min-h-[42px] items-center gap-2 rounded-md bg-[var(--accent)] px-4 py-2 text-sm font-semibold text-[var(--accent-contrast)] hover:opacity-90"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          <span>Return Home</span>
        </Link>
        <Link
          to="/projects/trackflow-ai"
          className="inline-flex min-h-[42px] items-center rounded-md border border-[var(--border-strong)] px-4 py-2 text-sm font-medium text-[var(--text-primary)] hover:border-[var(--accent-ink)]"
        >
          TrackFlow AI Case Study
        </Link>
      </div>
    </section>
  );
}
