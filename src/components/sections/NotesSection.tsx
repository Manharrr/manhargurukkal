import { BookOpen } from 'lucide-react';
import { ENGINEERING_NOTES } from '../../data/skillsAndNotes';
import { Reveal } from '../ui/Reveal';
import { SectionHeading } from '../ui/SectionHeading';

export function NotesSection() {
  return (
    <section
      id="notes"
      className="border-b border-[var(--border-subtle)] bg-[var(--bg-main)]"
    >
      <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8 lg:py-24">
        <Reveal>
          <SectionHeading
            index="06"
            label="Engineering Notes"
            title="Technical writing roadmap."
            subtitle="Planned architecture write-ups based on real engineering trade-offs encountered across multi-tenant SaaS, AI retrieval pipelines, and e-commerce monorepos. Articles are marked upcoming until published."
          />

          <div className="divide-y divide-[var(--border-subtle)] rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-secondary)]">
            {ENGINEERING_NOTES.map((note) => (
              <div
                key={note.id}
                className="flex flex-col gap-3 p-4 sm:p-5 md:flex-row md:items-center md:justify-between md:gap-6"
              >
                <div className="flex items-start gap-3.5 min-w-0">
                  <span className="mt-0.5 font-mono-tech text-xs text-[var(--accent-ink)] shrink-0">
                    {note.index}
                  </span>
                  <div className="min-w-0">
                    <div className="flex flex-wrap items-center gap-2">
                      <h3 className="font-display text-base font-medium text-[var(--text-primary)]">
                        {note.title}
                      </h3>
                      <span className="font-mono-tech text-[11px] text-[var(--text-muted)]">
                        · {note.category}
                      </span>
                    </div>
                    <p className="mt-1 text-sm text-[var(--text-secondary)]">
                      {note.summary}
                    </p>
                  </div>
                </div>

                <span className="inline-flex w-fit shrink-0 items-center gap-1.5 rounded-sm border border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-2.5 py-1 font-mono-tech text-[11px] uppercase tracking-wider text-[var(--text-secondary)]">
                  <BookOpen className="h-3 w-3 text-[var(--accent-ink)]" aria-hidden="true" />
                  <span>{note.status}</span>
                </span>
              </div>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
