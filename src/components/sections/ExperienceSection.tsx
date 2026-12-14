import { Briefcase } from 'lucide-react';
import { EXPERIENCE_LIST } from '../../data/profile';
import { Reveal } from '../ui/Reveal';
import { SectionHeading } from '../ui/SectionHeading';

export function ExperienceSection() {
  return (
    <section
      id="experience"
      className="border-b border-[var(--border-subtle)] bg-[var(--bg-main)]"
    >
      <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8 lg:py-24">
        <Reveal>
          <SectionHeading
            index="02"
            label="Experience"
            title="Professional timeline."
            subtitle="Hands-on full-stack software engineering across commercial e-commerce monorepos, multi-tenant SaaS architectures, and AI-enabled backend systems."
          />

          <ol className="relative space-y-8 border-l border-[var(--border-subtle)] pl-5 sm:pl-8">
            {EXPERIENCE_LIST.map((role) => (
              <li key={role.id} className="relative">
                <span
                  className={`absolute -left-[25px] sm:-left-[37px] top-1.5 flex h-2.5 w-2.5 rounded-full border-2 ${
                    role.isCurrent
                      ? 'border-[var(--accent)] bg-[var(--accent)]'
                      : 'border-[var(--border-strong)] bg-[var(--bg-main)]'
                  }`}
                  aria-hidden="true"
                />

                <article className="rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-secondary)] p-5 sm:p-7">
                  <div className="flex flex-col gap-3 border-b border-[var(--border-subtle)] pb-5 sm:flex-row sm:items-start sm:justify-between">
                    <div>
                      <div className="flex flex-wrap items-center gap-2.5">
                        <h3 className="font-display text-lg sm:text-xl font-semibold text-[var(--text-primary)]">
                          {role.position}
                        </h3>
                        {role.isCurrent ? (
                          <span className="inline-flex items-center gap-1.5 rounded-sm border border-[var(--accent-border)] bg-[var(--accent-soft)] px-2 py-0.5 font-mono-tech text-[11px] uppercase tracking-wider text-[var(--accent-ink)]">
                            Current
                          </span>
                        ) : null}
                      </div>

                      <p className="mt-1 flex flex-wrap items-center gap-2 text-sm text-[var(--text-secondary)]">
                        <Briefcase className="h-3.5 w-3.5 text-[var(--accent-ink)]" aria-hidden="true" />
                        <span className="font-medium text-[var(--text-primary)]">{role.company}</span>
                        <span className="text-[var(--border-strong)]" aria-hidden="true">·</span>
                        <span>{role.location}</span>
                      </p>
                    </div>

                    <p className="font-mono-tech text-xs text-[var(--text-secondary)] shrink-0 tabular-nums">
                      {role.duration}
                    </p>
                  </div>

                  <p className="mt-4 text-sm sm:text-base text-[var(--text-secondary)] leading-relaxed">
                    {role.summary}
                  </p>

                  <ul className="mt-5 grid grid-cols-1 gap-2.5 md:grid-cols-2">
                    {role.responsibilities.map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-2.5 text-sm text-[var(--text-secondary)] leading-relaxed"
                      >
                        <span
                          className="mt-2 h-1 w-1 shrink-0 rounded-full bg-[var(--accent-ink)]"
                          aria-hidden="true"
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="mt-6 flex flex-wrap gap-2 border-t border-[var(--border-subtle)] pt-4">
                    {role.technologies.map((tech) => (
                      <span
                        key={tech}
                        className="rounded-sm border border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-2.5 py-1 font-mono-tech text-xs text-[var(--text-secondary)]"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </article>
              </li>
            ))}
          </ol>
        </Reveal>
      </div>
    </section>
  );
}
