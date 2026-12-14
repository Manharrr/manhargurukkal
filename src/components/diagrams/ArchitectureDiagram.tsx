import type { ArchitectureBlock } from '../../types/portfolio';
import { FormeMonorepoSvg, VPerfumeSystemSvg } from './EcommerceDiagrams';
import { TrackFlowAuthRagSvg, TrackFlowTopologySvg } from './TrackFlowDiagrams';

interface ArchitectureDiagramProps {
  diagramKey: ArchitectureBlock['diagramKey'];
  title: string;
}

export function ArchitectureDiagram({ diagramKey, title }: ArchitectureDiagramProps) {
  return (
    <div className="rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-main)] p-3 sm:p-5">
      <div className="mb-3 flex items-center justify-between gap-2">
        <span className="font-mono-tech text-[11px] uppercase tracking-wider text-[var(--text-muted)]">
          System Architecture Diagram
        </span>
        <span className="font-mono-tech text-[11px] text-[var(--text-muted)] sm:hidden">
          Swipe to inspect →
        </span>
      </div>

      <div className="overflow-x-auto pb-2">
        {diagramKey === 'trackflow-topology' ? <TrackFlowTopologySvg title={title} /> : null}
        {diagramKey === 'trackflow-auth-rag' ? <TrackFlowAuthRagSvg title={title} /> : null}
        {diagramKey === 'forme-monorepo' ? <FormeMonorepoSvg title={title} /> : null}
        {diagramKey === 'vperfume-system' ? <VPerfumeSystemSvg title={title} /> : null}
      </div>
    </div>
  );
}
