import { ArrowRight, ExternalLink, Github, Info } from 'lucide-react';
import { Link } from 'react-router-dom';
import { PROJECTS_LIST } from '../../data/projects';
import { ProjectPreview } from '../projects/ProjectPreview';
import { Reveal } from '../ui/Reveal';
import { SectionHeading } from '../ui/SectionHeading';

export function ProjectsSection() {
  return (
    <section
      id="projects"
      className="border-b border-[var(--border-subtle)] bg-[var(--bg-secondary)]"
    >
      <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8 lg:py-24">
        <Reveal>
          <SectionHeading
            index="03"
            label="Selected Work"
            title="Engineering projects & case studies."
            subtitle="Architecture-driven systems, commercial monorepo contributions, and full-stack web applications. Commercial work strictly respects client confidentiality."
          />

          <div className="space-y-6">
            {PROJECTS_LIST.map((project) => (
              <article
                key={project.slug}
                className="rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-elevated)] p-5 sm:p-7 transition-colors hover:border-[var(--border-strong)]"
              >
                <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:gap-8">
                  <div className="lg:col-span-7 flex flex-col justify-between">
                    <div>
                      <div className="flex flex-wrap items-center gap-2.5 font-mono-tech text-xs">
                        <span className="text-[var(--accent-ink)] font-medium">{project.index}</span>
                        <span className="text-[var(--border-strong)]" aria-hidden="true">/</span>
                        <span className="text-[var(--text-secondary)]">{project.category}</span>
                        <span className="text-[var(--border-strong)]" aria-hidden="true">·</span>
                        <span className="text-[var(--text-muted)] tabular-nums">{project.year}</span>
                      </div>

                      <div className="mt-2.5 flex flex-wrap items-center gap-3">
                        <h3 className="font-display text-2xl sm:text-3xl font-semibold text-[var(--text-primary)]">
                          {project.title}
                        </h3>
                        <span className="rounded-sm border border-[var(--border-subtle)] bg-[var(--bg-secondary)] px-2.5 py-0.5 font-mono-tech text-[11px] text-[var(--text-secondary)]">
                          {project.status}
                        </span>
                      </div>

                      <p className="mt-3 text-sm sm:text-base text-[var(--text-secondary)] leading-relaxed">
                        {project.shortDescription}
                      </p>

                      <ul className="mt-4 space-y-2">
                        {project.highlights.map((highlight) => (
                          <li
                            key={highlight}
                            className="flex items-start gap-2.5 text-sm text-[var(--text-secondary)]"
                          >
                            <span
                              className="mt-2 h-1 w-1 shrink-0 rounded-full bg-[var(--accent-ink)]"
                              aria-hidden="true"
                            />
                            <span>{highlight}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="mt-5 flex flex-wrap gap-1.5 pt-4 border-t border-[var(--border-subtle)]">
                      {project.techStack.map((tech) => (
                        <span
                          key={tech}
                          className="rounded-sm border border-[var(--border-subtle)] bg-[var(--bg-secondary)] px-2 py-0.5 font-mono-tech text-[11px] text-[var(--text-secondary)]"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="lg:col-span-5 flex flex-col justify-between gap-4">
                    <ProjectPreview project={project} />

                    {project.confidentialityNote ? (
                      <p className="flex items-start gap-2 rounded-md border border-[var(--border-subtle)] bg-[var(--bg-secondary)] p-3 text-xs text-[var(--text-secondary)]">
                        <Info className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[var(--accent-ink)]" aria-hidden="true" />
                        <span>{project.confidentialityNote}</span>
                      </p>
                    ) : null}

                    <div className="flex flex-wrap items-center gap-2.5 pt-1">
                      {project.hasCaseStudy && project.caseStudyPath ? (
                        <Link
                          to={project.caseStudyPath}
                          className="inline-flex min-h-[42px] flex-1 sm:flex-initial items-center justify-center gap-2 rounded-md bg-[var(--accent)] px-4 py-2 text-sm font-semibold text-[var(--accent-contrast)] hover:opacity-90 transition-opacity"
                        >
                          <span>View Case Study</span>
                          <ArrowRight className="h-4 w-4" aria-hidden="true" />
                        </Link>
                      ) : null}

                      {project.githubUrl ? (
                        <a
                          href={project.githubUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex min-h-[42px] items-center gap-1.5 rounded-md border border-[var(--border-strong)] px-3.5 py-2 font-mono-tech text-xs text-[var(--text-primary)] hover:border-[var(--accent-ink)] transition-colors"
                        >
                          <Github className="h-3.5 w-3.5" aria-hidden="true" />
                          <span>Repository</span>
                        </a>
                      ) : null}

                      {project.liveUrl ? (
                        <a
                          href={project.liveUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex min-h-[42px] items-center gap-1.5 rounded-md border border-[var(--border-strong)] px-3.5 py-2 font-mono-tech text-xs text-[var(--text-primary)] hover:border-[var(--accent-ink)] transition-colors"
                        >
                          <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                          <span>Live Demo</span>
                        </a>
                      ) : null}
                    </div>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
