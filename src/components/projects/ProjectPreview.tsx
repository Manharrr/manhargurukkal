import { Lock, Layers, Server, Sparkles } from 'lucide-react';
import type { ProjectSummary } from '../../types/portfolio';

interface ProjectPreviewProps {
  project: ProjectSummary;
}

export function ProjectPreview({ project }: ProjectPreviewProps) {
  if (project.previewType === 'architecture-trackflow') {
    return (
      <div className="rounded-md border border-[var(--border-subtle)] bg-[var(--bg-main)] p-4">
        <div className="flex items-center justify-between gap-2 border-b border-[var(--border-subtle)] pb-2.5 mb-3">
          <span className="inline-flex items-center gap-1.5 font-mono-tech text-[11px] uppercase tracking-wider text-[var(--accent-ink)]">
            <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
            <span>System Blueprint Preview</span>
          </span>
          <span className="font-mono-tech text-[10px] text-[var(--text-muted)]">
            UI screenshots omitted
          </span>
        </div>

        <div className="grid grid-cols-3 gap-2 text-center font-mono-tech text-[11px]">
          <div className="rounded border border-[var(--border-subtle)] bg-[var(--bg-elevated)] p-2">
            <p className="text-[var(--text-primary)] font-medium">Subdomain</p>
            <p className="mt-0.5 text-[10px] text-[var(--text-muted)]">Caddy + React</p>
          </div>
          <div className="rounded border border-[var(--accent-border)] bg-[var(--accent-soft)] p-2">
            <p className="text-[var(--accent-ink)] font-medium">Tenant Core</p>
            <p className="mt-0.5 text-[10px] text-[var(--text-secondary)]">DRF + Channels</p>
          </div>
          <div className="rounded border border-[var(--border-subtle)] bg-[var(--bg-elevated)] p-2">
            <p className="text-[var(--text-primary)] font-medium">FastAPI AI</p>
            <p className="mt-0.5 text-[10px] text-[var(--text-muted)]">RAG + pgvector</p>
          </div>
        </div>

        <div className="mt-2 grid grid-cols-2 gap-2 text-center font-mono-tech text-[10px] text-[var(--text-secondary)]">
          <div className="rounded border border-[var(--border-subtle)] bg-[var(--bg-secondary)] px-2 py-1.5">
            Celery + Beat · AWS SQS
          </div>
          <div className="rounded border border-[var(--border-subtle)] bg-[var(--bg-secondary)] px-2 py-1.5">
            RDS Schemas · Private S3
          </div>
        </div>
      </div>
    );
  }

  if (project.previewType === 'confidential-forme') {
    return (
      <div className="rounded-md border border-[var(--border-subtle)] bg-[var(--bg-main)] p-4">
        <div className="flex items-center justify-between gap-2 border-b border-[var(--border-subtle)] pb-2.5 mb-3">
          <span className="inline-flex items-center gap-1.5 font-mono-tech text-[11px] uppercase tracking-wider text-[var(--text-primary)]">
            <Lock className="h-3.5 w-3.5 text-[var(--accent-ink)]" aria-hidden="true" />
            <span>Confidential Monorepo Preview</span>
          </span>
          <span className="font-mono-tech text-[10px] text-[var(--text-muted)]">
            Proprietary UI withheld
          </span>
        </div>

        <div className="grid grid-cols-2 gap-2 font-mono-tech text-[11px]">
          <div className="rounded border border-[var(--border-subtle)] bg-[var(--bg-elevated)] p-2.5">
            <p className="text-[var(--accent-ink)] text-[10px] uppercase">apps/storefront</p>
            <p className="mt-1 text-[var(--text-primary)]">Catalogue · Variants · Bag</p>
            <p className="mt-0.5 text-[10px] text-[var(--text-muted)]">Guest &amp; OTP checkout UI</p>
          </div>
          <div className="rounded border border-[var(--border-subtle)] bg-[var(--bg-elevated)] p-2.5">
            <p className="text-[var(--accent-ink)] text-[10px] uppercase">apps/admin</p>
            <p className="mt-1 text-[var(--text-primary)]">Catalog · Orders · Reviews</p>
            <p className="mt-0.5 text-[10px] text-[var(--text-muted)]">Inventory &amp; banner ops</p>
          </div>
        </div>

        <div className="mt-2 rounded border border-dashed border-[var(--border-strong)] px-2.5 py-1.5 font-mono-tech text-[10px] text-[var(--text-secondary)]">
          Shared Packages: Redux Toolkit · Zod Schemas · Typed UI
        </div>
      </div>
    );
  }

  if (project.previewType === 'architecture-vperfume') {
    return (
      <div className="rounded-md border border-[var(--border-subtle)] bg-[var(--bg-main)] p-4">
        <div className="flex items-center justify-between gap-2 border-b border-[var(--border-subtle)] pb-2.5 mb-3">
          <span className="inline-flex items-center gap-1.5 font-mono-tech text-[11px] uppercase tracking-wider text-[var(--accent-ink)]">
            <Server className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Full-Stack Flow Preview</span>
          </span>
          <span className="font-mono-tech text-[10px] text-[var(--text-muted)]">
            Architecture view
          </span>
        </div>

        <div className="grid grid-cols-3 gap-2 text-center font-mono-tech text-[11px]">
          <div className="rounded border border-[var(--border-subtle)] bg-[var(--bg-elevated)] p-2">
            <p className="text-[var(--text-primary)] font-medium">Vercel SPA</p>
            <p className="mt-0.5 text-[10px] text-[var(--text-muted)]">React + Redux</p>
          </div>
          <div className="rounded border border-[var(--accent-border)] bg-[var(--accent-soft)] p-2">
            <p className="text-[var(--accent-ink)] font-medium">AWS EC2</p>
            <p className="mt-0.5 text-[10px] text-[var(--text-secondary)]">Gunicorn + DRF</p>
          </div>
          <div className="rounded border border-[var(--border-subtle)] bg-[var(--bg-elevated)] p-2">
            <p className="text-[var(--text-primary)] font-medium">Services</p>
            <p className="mt-0.5 text-[10px] text-[var(--text-muted)]">Razorpay · S3/CDN</p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="rounded-md border border-[var(--border-subtle)] bg-[var(--bg-main)] p-4">
      <div className="flex items-center gap-2 font-mono-tech text-[11px] text-[var(--text-secondary)]">
        <Layers className="h-3.5 w-3.5 text-[var(--accent-ink)]" aria-hidden="true" />
        <span>Scoped Professional Contribution · Content &amp; Visual Assets</span>
      </div>
    </div>
  );
}
