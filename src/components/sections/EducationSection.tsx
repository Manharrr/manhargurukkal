import { GraduationCap } from 'lucide-react';
import { EDUCATION_LIST } from '../../data/profile';
import { Reveal } from '../ui/Reveal';
import { SectionHeading } from '../ui/SectionHeading';

export function EducationSection() {
  return (
    <section
      id="education"
      className="border-b border-[var(--border-subtle)] bg-[var(--bg-secondary)]"
    >
      <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8 lg:py-24">
        <Reveal>
          <SectionHeading
            index="05"
            label="Education"
            title="Academic foundation."
          />

          <div className="space-y-4">
            {EDUCATION_LIST.map((edu) => (
              <article
                key={edu.degree}
                className="rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-elevated)] p-5 sm:p-7"
              >
                <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
                  <div className="flex items-start gap-3.5">
                    <div
                      className="mt-0.5 flex h-10 w-10 shrink-0 items-center justify-center rounded-md border border-[var(--border-strong)] bg-[var(--bg-secondary)]"
                      aria-hidden="true"
                    >
                      <GraduationCap className="h-5 w-5 text-[var(--accent-ink)]" />
                    </div>
                    <div>
                      <h3 className="font-display text-lg sm:text-xl font-semibold text-[var(--text-primary)]">
                        {edu.degree}
                      </h3>
                      <p className="mt-1 text-sm sm:text-base text-[var(--text-secondary)]">
                        {edu.college} · {edu.university}
                      </p>
                      <p className="mt-0.5 font-mono-tech text-xs text-[var(--text-muted)]">
                        {edu.location}
                      </p>
                    </div>
                  </div>

                  <span className="font-mono-tech text-xs text-[var(--text-secondary)] tabular-nums shrink-0">
                    {edu.duration}
                  </span>
                </div>

                <ul className="mt-5 space-y-2 border-t border-[var(--border-subtle)] pt-4">
                  {edu.highlights.map((highlight) => (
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
              </article>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
