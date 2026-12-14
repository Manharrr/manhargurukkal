import { useState } from 'react';
import {
  Bot,
  Cloud,
  Code2,
  Cpu,
  Database,
  Layers,
  LayoutGrid,
  ShieldCheck,
  TestTube2,
  Wrench,
  Workflow,
} from 'lucide-react';
import { SKILL_CATEGORIES } from '../../data/skillsAndNotes';
import type { SkillCategory } from '../../types/portfolio';
import { Reveal } from '../ui/Reveal';
import { SectionHeading } from '../ui/SectionHeading';

const CATEGORY_ICONS: Record<string, typeof Code2> = {
  languages: Code2,
  frontend: LayoutGrid,
  backend: Cpu,
  databases: Database,
  ai: Bot,
  security: ShieldCheck,
  architecture: Layers,
  async: Workflow,
  cloud: Cloud,
  testing: TestTube2,
  tools: Wrench,
};

type FilterGroup = 'all' | SkillCategory['group'];

const FILTER_TABS: { id: FilterGroup; label: string }[] = [
  { id: 'all', label: 'All Domains (11)' },
  { id: 'frontend', label: 'Frontend & QA' },
  { id: 'backend', label: 'Backend, Data & Architecture' },
  { id: 'ai-async', label: 'AI & Async Systems' },
  { id: 'cloud-tools', label: 'Cloud, Security & Tooling' },
];

export function SkillsSection() {
  const [activeGroup, setActiveGroup] = useState<FilterGroup>('all');

  const visibleCategories =
    activeGroup === 'all'
      ? SKILL_CATEGORIES
      : SKILL_CATEGORIES.filter((cat) => cat.group === activeGroup);

  return (
    <section
      id="skills"
      className="border-b border-[var(--border-subtle)] bg-[var(--bg-main)]"
    >
      <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8 lg:py-24">
        <Reveal>
          <SectionHeading
            index="04"
            label="Technical Skills"
            title="Engineering capabilities by domain."
            subtitle="Structured across languages, frameworks, data layers, AI pipelines, security, and cloud infrastructure—distinguishing day-to-day practical experience from foundational knowledge."
          />

          <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex flex-wrap gap-2" role="tablist" aria-label="Filter technical skills by domain">
              {FILTER_TABS.map((tab) => {
                const selected = activeGroup === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    role="tab"
                    aria-selected={selected}
                    onClick={() => setActiveGroup(tab.id)}
                    className={`min-h-[38px] rounded-md border px-3 py-1.5 font-mono-tech text-xs transition-colors ${
                      selected
                        ? 'border-[var(--accent-border)] bg-[var(--accent-soft)] text-[var(--accent-ink)] font-medium'
                        : 'border-[var(--border-subtle)] bg-[var(--bg-secondary)] text-[var(--text-secondary)] hover:border-[var(--border-strong)] hover:text-[var(--text-primary)]'
                    }`}
                  >
                    {tab.label}
                  </button>
                );
              })}
            </div>

            <div className="flex items-center gap-4 font-mono-tech text-[11px] text-[var(--text-secondary)]">
              <span className="inline-flex items-center gap-1.5">
                <span className="h-2 w-2 rounded-full bg-[var(--accent)]" aria-hidden="true" />
                <span>Practical</span>
              </span>
              <span className="inline-flex items-center gap-1.5">
                <span className="h-2 w-2 rounded-full border border-[var(--border-strong)]" aria-hidden="true" />
                <span>Foundational</span>
              </span>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
            {visibleCategories.map((category) => {
              const Icon = CATEGORY_ICONS[category.id] ?? Code2;
              return (
                <article
                  key={category.id}
                  className="flex flex-col justify-between rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-secondary)] p-5"
                >
                  <div>
                    <div className="flex items-center gap-2.5">
                      <span
                        className="flex h-8 w-8 shrink-0 items-center justify-center rounded-md border border-[var(--border-subtle)] bg-[var(--bg-elevated)] text-[var(--accent-ink)]"
                        aria-hidden="true"
                      >
                        <Icon className="h-4 w-4" />
                      </span>
                      <h3 className="font-display text-base font-semibold text-[var(--text-primary)]">
                        {category.title}
                      </h3>
                    </div>

                    <p className="mt-2.5 text-xs sm:text-sm text-[var(--text-secondary)] leading-relaxed">
                      {category.description}
                    </p>
                  </div>

                  <ul className="mt-4 flex flex-wrap gap-1.5 border-t border-[var(--border-subtle)] pt-4">
                    {category.items.map((skill) => (
                      <li
                        key={skill.name}
                        title={skill.level === 'practical' ? 'Practical experience' : 'Foundational knowledge'}
                        className={`inline-flex items-center gap-1.5 rounded-sm border px-2 py-1 font-mono-tech text-[11px] ${
                          skill.level === 'practical'
                            ? 'border-[var(--border-strong)] bg-[var(--bg-elevated)] text-[var(--text-primary)]'
                            : 'border-[var(--border-subtle)] bg-transparent text-[var(--text-secondary)]'
                        }`}
                      >
                        <span
                          className={`h-1.5 w-1.5 rounded-full ${
                            skill.level === 'practical'
                              ? 'bg-[var(--accent)]'
                              : 'border border-[var(--text-muted)]'
                          }`}
                          aria-hidden="true"
                        />
                        <span>{skill.name}</span>
                      </li>
                    ))}
                  </ul>
                </article>
              );
            })}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
