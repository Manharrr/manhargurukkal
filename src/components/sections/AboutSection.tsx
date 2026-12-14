import { Github, Linkedin, Mail, MapPin, Phone } from 'lucide-react';
import { PERSONAL_PROFILE } from '../../data/profile';
import { Reveal } from '../ui/Reveal';
import { SectionHeading } from '../ui/SectionHeading';

export function AboutSection() {
  return (
    <section
      id="about"
      className="border-b border-[var(--border-subtle)] bg-[var(--bg-secondary)]"
    >
      <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8 lg:py-24">
        <Reveal>
          <SectionHeading
            index="01"
            label="About"
            title="Engineering systems from database schema to user interface."
          />

          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
            <div className="lg:col-span-7 space-y-4 text-sm sm:text-base text-[var(--text-secondary)] leading-[1.72]">
              {PERSONAL_PROFILE.aboutParagraphs.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>

            <aside className="lg:col-span-5" aria-label="Personal Information Summary">
              <div className="rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-elevated)] p-5 sm:p-6">
                <div className="flex items-center gap-3.5 border-b border-[var(--border-subtle)] pb-5">
                  <div
                    className="flex h-12 w-12 shrink-0 items-center justify-center rounded-md border border-[var(--accent-border)] bg-[var(--accent-soft)] font-display text-lg font-bold text-[var(--accent-ink)]"
                    aria-hidden="true"
                  >
                    M
                  </div>
                  <div className="min-w-0">
                    <h3 className="font-display text-base font-semibold text-[var(--text-primary)] truncate">
                      {PERSONAL_PROFILE.fullName}
                    </h3>
                    <p className="font-mono-tech text-xs text-[var(--accent-ink)]">
                      {PERSONAL_PROFILE.title}
                    </p>
                  </div>
                </div>

                <dl className="mt-5 space-y-3.5 text-sm">
                  <div className="flex flex-col gap-0.5 sm:flex-row sm:justify-between sm:gap-4">
                    <dt className="font-mono-tech text-xs uppercase tracking-wider text-[var(--text-muted)]">
                      Current Role
                    </dt>
                    <dd className="text-[var(--text-primary)] sm:text-right">
                      {PERSONAL_PROFILE.currentCompany}
                    </dd>
                  </div>

                  <div className="flex flex-col gap-0.5 sm:flex-row sm:justify-between sm:gap-4">
                    <dt className="font-mono-tech text-xs uppercase tracking-wider text-[var(--text-muted)]">
                      Specialisation
                    </dt>
                    <dd className="text-[var(--text-primary)] sm:text-right">
                      Python, Django, React, Next.js, AI &amp; SaaS
                    </dd>
                  </div>

                  <div className="flex flex-col gap-0.5 sm:flex-row sm:justify-between sm:gap-4">
                    <dt className="font-mono-tech text-xs uppercase tracking-wider text-[var(--text-muted)]">
                      Education
                    </dt>
                    <dd className="text-[var(--text-primary)] sm:text-right">
                      BCA · University of Calicut
                    </dd>
                  </div>

                  <div className="flex flex-col gap-0.5 sm:flex-row sm:justify-between sm:gap-4">
                    <dt className="font-mono-tech text-xs uppercase tracking-wider text-[var(--text-muted)] inline-flex items-center gap-1">
                      <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Location</span>
                    </dt>
                    <dd className="text-[var(--text-primary)] sm:text-right">
                      {PERSONAL_PROFILE.location}
                    </dd>
                  </div>

                  <div className="flex flex-col gap-0.5 sm:flex-row sm:justify-between sm:gap-4">
                    <dt className="font-mono-tech text-xs uppercase tracking-wider text-[var(--text-muted)] inline-flex items-center gap-1">
                      <Mail className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Email</span>
                    </dt>
                    <dd className="sm:text-right break-all">
                      <a
                        href={`mailto:${PERSONAL_PROFILE.email}`}
                        className="text-[var(--text-primary)] hover:text-[var(--accent-ink)] underline underline-offset-4 decoration-[var(--border-strong)]"
                      >
                        {PERSONAL_PROFILE.email}
                      </a>
                    </dd>
                  </div>

                  <div className="flex flex-col gap-0.5 sm:flex-row sm:justify-between sm:gap-4">
                    <dt className="font-mono-tech text-xs uppercase tracking-wider text-[var(--text-muted)] inline-flex items-center gap-1">
                      <Phone className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Phone</span>
                    </dt>
                    <dd className="sm:text-right">
                      <a
                        href={PERSONAL_PROFILE.phoneHref}
                        className="text-[var(--text-primary)] hover:text-[var(--accent-ink)]"
                      >
                        {PERSONAL_PROFILE.phone}
                      </a>
                    </dd>
                  </div>
                </dl>

                <div className="mt-6 grid grid-cols-1 gap-2.5 border-t border-[var(--border-subtle)] pt-4 sm:grid-cols-2">
                  <a
                    href={PERSONAL_PROFILE.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[38px] flex-1 items-center justify-center gap-2 rounded-md border border-[var(--border-subtle)] bg-[var(--bg-secondary)] px-3 py-1.5 font-mono-tech text-xs text-[var(--text-primary)] hover:border-[var(--accent-ink)] transition-colors"
                  >
                    <Github className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>github.com/Manharrr</span>
                  </a>
                  <a
                    href={PERSONAL_PROFILE.linkedinUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[38px] flex-1 items-center justify-center gap-2 rounded-md border border-[var(--border-subtle)] bg-[var(--bg-secondary)] px-3 py-1.5 font-mono-tech text-xs text-[var(--text-primary)] hover:border-[var(--accent-ink)] transition-colors"
                  >
                    <Linkedin className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>in/manharck</span>
                  </a>
                </div>
              </div>
            </aside>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
