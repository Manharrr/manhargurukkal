import { Download, FileText, Github, Linkedin } from 'lucide-react';
import { PERSONAL_PROFILE } from '../../data/profile';

interface NavItem {
  id: string;
  label: string;
}

interface MobileNavDrawerProps {
  items: readonly NavItem[];
  isHomePage: boolean;
  isProjectRoute: boolean;
  activeSection: string;
  onSelectSection: (sectionId: string) => void;
  onOpenResume: () => void;
  onClose: () => void;
}

export function MobileNavDrawer({
  items,
  isHomePage,
  isProjectRoute,
  activeSection,
  onSelectSection,
  onOpenResume,
  onClose,
}: MobileNavDrawerProps) {
  return (
    <div
      id="mobile-navigation-drawer"
      className="border-t border-[var(--border-subtle)] bg-[var(--bg-main)] px-4 pb-6 pt-4 lg:hidden"
    >
      <ul className="space-y-1">
        {items.map((item) => {
          const isActive = isHomePage
            ? activeSection === item.id
            : isProjectRoute && item.id === 'projects';
          return (
            <li key={item.id}>
              <button
                type="button"
                onClick={() => onSelectSection(item.id)}
                className={`flex min-h-[44px] w-full items-center justify-between rounded-md px-3 py-2 text-left text-base transition-colors ${
                  isActive
                    ? 'bg-[var(--accent-soft)] text-[var(--accent-ink)] font-medium'
                    : 'text-[var(--text-primary)] hover:bg-[var(--bg-elevated)]'
                }`}
              >
                <span>{item.label}</span>
                <span className="font-mono-tech text-xs text-[var(--text-muted)]">#{item.id}</span>
              </button>
            </li>
          );
        })}
      </ul>

      <div className="mt-5 grid grid-cols-2 gap-2.5 border-t border-[var(--border-subtle)] pt-4">
        <button
          type="button"
          onClick={() => {
            onClose();
            onOpenResume();
          }}
          className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-md border border-[var(--border-strong)] bg-[var(--bg-elevated)] px-3 py-2 text-sm font-medium text-[var(--text-primary)]"
        >
          <FileText className="h-4 w-4 text-[var(--accent-ink)]" aria-hidden="true" />
          <span>Preview CV</span>
        </button>
        <a
          href={PERSONAL_PROFILE.resumePath}
          download={PERSONAL_PROFILE.resumeFilename}
          className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-md bg-[var(--accent)] px-3 py-2 text-sm font-semibold text-[var(--accent-contrast)]"
        >
          <Download className="h-4 w-4" aria-hidden="true" />
          <span>Download</span>
        </a>
      </div>

      <div className="mt-3 flex items-center gap-3">
        <a
          href={PERSONAL_PROFILE.githubUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex min-h-[44px] flex-1 items-center justify-center gap-2 rounded-md border border-[var(--border-subtle)] px-3 py-2 text-sm text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
        >
          <Github className="h-4 w-4" aria-hidden="true" />
          <span>GitHub</span>
        </a>
        <a
          href={PERSONAL_PROFILE.linkedinUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex min-h-[44px] flex-1 items-center justify-center gap-2 rounded-md border border-[var(--border-subtle)] px-3 py-2 text-sm text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
        >
          <Linkedin className="h-4 w-4" aria-hidden="true" />
          <span>LinkedIn</span>
        </a>
      </div>
    </div>
  );
}
