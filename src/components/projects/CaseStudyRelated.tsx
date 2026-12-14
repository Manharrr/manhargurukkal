import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import type { ProjectSummary } from '../../types/portfolio';

export function CaseStudyRelated({ projects }: { projects: ProjectSummary[] }) {
  return (
    <section className="border-t border-[var(--border-subtle)] pt-8">
      <h2 className="font-display text-xl font-semibold text-[var(--text-primary)] mb-4">
        Related Projects
      </h2>
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        {projects.map((rel) => (
          <Link
            key={rel.slug}
            to={rel.caseStudyPath ?? '/#projects'}
            className="group rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-secondary)] p-5 hover:border-[var(--accent-ink)] transition-colors"
          >
            <p className="font-mono-tech text-xs text-[var(--accent-ink)]">{rel.category}</p>
            <div className="mt-1 flex items-center justify-between gap-2">
              <h3 className="font-display text-lg font-semibold text-[var(--text-primary)]">
                {rel.title}
              </h3>
              <ArrowRight
                className="h-4 w-4 text-[var(--text-secondary)] group-hover:text-[var(--accent-ink)]"
                aria-hidden="true"
              />
            </div>
            <p className="mt-2 text-sm text-[var(--text-secondary)] line-clamp-2">
              {rel.shortDescription}
            </p>
          </Link>
        ))}
      </div>
    </section>
  );
}
