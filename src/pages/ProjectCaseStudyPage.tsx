import { useEffect } from 'react';
import { AlertTriangle, ArrowLeft, CheckCircle2, ImageOff } from 'lucide-react';
import { Link, useParams } from 'react-router-dom';
import { ArchitectureDiagram } from '../components/diagrams/ArchitectureDiagram';
import { CaseStudyRelated } from '../components/projects/CaseStudyRelated';
import { CASE_STUDIES, PROJECTS_LIST } from '../data/projects';
import { useDocumentMeta } from '../utils/meta';
import { NotFoundPage } from './NotFoundPage';

export function ProjectCaseStudyPage() {
  const { slug } = useParams<{ slug: string }>();
  const study = slug ? CASE_STUDIES[slug] : undefined;

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, [slug]);

  useDocumentMeta({
    title: study ? `${study.title} — Case Study | Manhar Gurukkal CK` : 'Project Not Found | Manhar Gurukkal CK',
    description: study
      ? `${study.subtitle}. Detailed engineering case study covering architecture, stack, challenges, and solutions.`
      : 'Requested project case study could not be located.',
    path: slug ? `/projects/${slug}` : '/',
  });

  if (!study) {
    return <NotFoundPage />;
  }

  const relatedProjects = PROJECTS_LIST.filter((p) => study.relatedSlugs.includes(p.slug));

  return (
    <article className="bg-[var(--bg-main)]">
      <div className="mx-auto max-w-5xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
        <Link
          to="/#projects"
          className="inline-flex min-h-[38px] items-center gap-2 font-mono-tech text-xs text-[var(--text-secondary)] hover:text-[var(--accent-ink)] transition-colors"
        >
          <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
          <span>Back to Projects</span>
        </Link>

        <header className="mt-6 border-b border-[var(--border-subtle)] pb-8">
          <div className="flex flex-wrap items-center gap-2.5 font-mono-tech text-xs">
            <span className="text-[var(--accent-ink)] uppercase tracking-wider">{study.category}</span>
            <span className="text-[var(--border-strong)]" aria-hidden="true">·</span>
            <span className="text-[var(--text-secondary)] tabular-nums">{study.year}</span>
            <span className="text-[var(--border-strong)]" aria-hidden="true">·</span>
            <span className="rounded-sm border border-[var(--border-subtle)] bg-[var(--bg-secondary)] px-2 py-0.5 text-[var(--text-secondary)]">
              {study.status}
            </span>
          </div>

          <h1 className="mt-4 font-display text-[clamp(2rem,5vw,3.5rem)] font-bold leading-[1.08] text-[var(--text-primary)]">
            {study.title}
          </h1>
          <p className="mt-2 text-lg sm:text-xl text-[var(--text-secondary)]">{study.subtitle}</p>
          <p className="mt-4 text-sm sm:text-base text-[var(--text-secondary)] leading-relaxed max-w-3xl">
            {study.overview}
          </p>
        </header>

        {study.confidentialityNotice ? (
          <div className="mt-8 rounded-lg border border-[var(--accent-border)] bg-[var(--accent-soft)] p-4 sm:p-5 flex items-start gap-3">
            <AlertTriangle className="mt-0.5 h-5 w-5 shrink-0 text-[var(--accent-ink)]" aria-hidden="true" />
            <p className="text-sm text-[var(--text-primary)] leading-relaxed">{study.confidentialityNotice}</p>
          </div>
        ) : null}

        <div className="mt-10 space-y-12">
          <section className="grid grid-cols-1 gap-6 md:grid-cols-2">
            <div className="rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-secondary)] p-5 sm:p-6">
              <h2 className="font-display text-lg font-semibold text-[var(--text-primary)]">Problem Statement</h2>
              <p className="mt-3 text-sm sm:text-base text-[var(--text-secondary)] leading-relaxed">{study.problemStatement}</p>
            </div>
            <div className="rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-secondary)] p-5 sm:p-6">
              <h2 className="font-display text-lg font-semibold text-[var(--text-primary)]">Project Objectives</h2>
              <ul className="mt-3 space-y-2">
                {study.objectives.map((item) => (
                  <li key={item} className="flex items-start gap-2.5 text-sm text-[var(--text-secondary)]">
                    <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-[var(--accent-ink)]" aria-hidden="true" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </section>

          <section className="rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-secondary)] p-5 sm:p-6">
            <h2 className="font-display text-lg font-semibold text-[var(--text-primary)]">My Role &amp; Engineering Responsibilities</h2>
            <ul className="mt-4 grid grid-cols-1 gap-2.5 md:grid-cols-2">
              {study.roleAndResponsibilities.map((item) => (
                <li key={item} className="flex items-start gap-2.5 text-sm text-[var(--text-secondary)] leading-relaxed">
                  <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-[var(--accent-ink)]" aria-hidden="true" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </section>

          {study.implementedVsPlanned ? (
            <section className="grid grid-cols-1 gap-6 md:grid-cols-2">
              <div className="rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-secondary)] p-5 sm:p-6">
                <h2 className="font-display text-lg font-semibold text-[var(--text-primary)]">Implemented Frontend Scope</h2>
                <ul className="mt-3 space-y-2">
                  {study.implementedVsPlanned.implementedFrontend.map((item) => (
                    <li key={item} className="flex items-start gap-2.5 text-sm text-[var(--text-secondary)]">
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[var(--accent-ink)]" aria-hidden="true" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-secondary)] p-5 sm:p-6">
                <h2 className="font-display text-lg font-semibold text-[var(--text-primary)]">Planned Backend &amp; Production Scope</h2>
                <ul className="mt-3 space-y-2">
                  {study.implementedVsPlanned.plannedBackendAndProduction.map((item) => (
                    <li key={item} className="flex items-start gap-2.5 text-sm text-[var(--text-secondary)]">
                      <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full border border-[var(--text-muted)]" aria-hidden="true" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </section>
          ) : null}

          <section>
            <h2 className="font-display text-xl font-semibold text-[var(--text-primary)] mb-4">Technology Stack</h2>
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {study.techStack.map((group) => (
                <div key={group.group} className="rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-secondary)] p-4">
                  <h3 className="font-mono-tech text-xs uppercase tracking-wider text-[var(--accent-ink)]">{group.group}</h3>
                  <ul className="mt-3 flex flex-wrap gap-1.5">
                    {group.items.map((tech) => (
                      <li key={tech} className="rounded-sm border border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-2 py-0.5 font-mono-tech text-xs text-[var(--text-primary)]">
                        {tech}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </section>

          <section className="space-y-6">
            <h2 className="font-display text-xl font-semibold text-[var(--text-primary)]">System Architecture</h2>
            {study.architectureSections.map((block) => (
              <div key={block.id} className="space-y-3">
                <div>
                  <h3 className="font-display text-base sm:text-lg font-medium text-[var(--text-primary)]">{block.title}</h3>
                  <p className="mt-1 text-sm text-[var(--text-secondary)]">{block.summary}</p>
                </div>
                <ArchitectureDiagram diagramKey={block.diagramKey} title={block.title} />
              </div>
            ))}
          </section>

          <section className="space-y-4">
            <h2 className="font-display text-xl font-semibold text-[var(--text-primary)]">Architecture &amp; Workflow Deep Dive</h2>
            <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
              {study.deepDiveSections.map((section) => (
                <div key={section.heading} className="rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-secondary)] p-5">
                  <h3 className="font-display text-base font-semibold text-[var(--text-primary)]">{section.heading}</h3>
                  <ul className="mt-3 space-y-2">
                    {section.points.map((point) => (
                      <li key={point} className="flex items-start gap-2.5 text-sm text-[var(--text-secondary)] leading-relaxed">
                        <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-[var(--accent-ink)]" aria-hidden="true" />
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </section>

          <section>
            <h2 className="font-display text-xl font-semibold text-[var(--text-primary)] mb-4">Technical Challenges &amp; Solutions</h2>
            <div className="space-y-4">
              {study.challengesAndSolutions.map((item) => (
                <div key={item.challenge} className="grid grid-cols-1 gap-4 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-secondary)] p-5 md:grid-cols-2">
                  <div>
                    <p className="font-mono-tech text-[11px] uppercase tracking-wider text-[var(--text-muted)]">Challenge</p>
                    <p className="mt-1.5 text-sm text-[var(--text-primary)] leading-relaxed">{item.challenge}</p>
                  </div>
                  <div className="border-t border-[var(--border-subtle)] pt-3 md:border-l md:border-t-0 md:pl-5 md:pt-0">
                    <p className="font-mono-tech text-[11px] uppercase tracking-wider text-[var(--accent-ink)]">Solution</p>
                    <p className="mt-1.5 text-sm text-[var(--text-secondary)] leading-relaxed">{item.solution}</p>
                  </div>
                </div>
              ))}
            </div>
          </section>

          <section className="rounded-lg border border-dashed border-[var(--border-strong)] bg-[var(--bg-secondary)] p-5 sm:p-6 flex items-start gap-3">
            <ImageOff className="mt-0.5 h-5 w-5 shrink-0 text-[var(--text-muted)]" aria-hidden="true" />
            <div>
              <h2 className="font-display text-base font-semibold text-[var(--text-primary)]">Screenshots &amp; Visual Media</h2>
              <p className="mt-1 text-sm text-[var(--text-secondary)]">{study.screenshotNotice}</p>
            </div>
          </section>

          <section className="rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-secondary)] p-5 sm:p-6">
            <h2 className="font-display text-lg font-semibold text-[var(--text-primary)]">Learning Outcomes</h2>
            <ul className="mt-3 space-y-2">
              {study.learningOutcomes.map((item) => (
                <li key={item} className="flex items-start gap-2.5 text-sm text-[var(--text-secondary)]">
                  <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-[var(--accent-ink)]" aria-hidden="true" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </section>

          <CaseStudyRelated projects={relatedProjects} />
        </div>
      </div>
    </article>
  );
}
