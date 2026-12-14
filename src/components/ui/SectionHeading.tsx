interface SectionHeadingProps {
  index: string;
  label: string;
  title: string;
  subtitle?: string;
}

export function SectionHeading({ index, label, title, subtitle }: SectionHeadingProps) {
  return (
    <div className="mb-10 md:mb-14">
      <div className="flex items-center gap-3 mb-3">
        <span className="font-mono-tech text-xs tracking-widest uppercase text-[var(--accent-ink)]">
          {index}
        </span>
        <span className="h-px w-8 bg-[var(--border-strong)]" aria-hidden="true" />
        <span className="font-mono-tech text-xs tracking-widest uppercase text-[var(--text-secondary)]">
          {label}
        </span>
      </div>
      <h2 className="font-display text-[clamp(1.75rem,3.4vw,2.75rem)] font-semibold leading-[1.12] text-[var(--text-primary)]">
        {title}
      </h2>
      {subtitle ? (
        <p className="mt-3 max-w-2xl text-sm md:text-base text-[var(--text-secondary)] leading-relaxed">
          {subtitle}
        </p>
      ) : null}
    </div>
  );
}
