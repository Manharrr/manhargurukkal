import { DiagramNode } from './DiagramNode';

export function TrackFlowTopologySvg({ title }: { title: string }) {
  return (
    <svg viewBox="0 0 840 380" className="min-w-[660px] w-full h-auto" role="img" aria-label={title}>
      <defs>
        <marker id="arrow-tf" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--text-muted)" />
        </marker>
      </defs>

      <DiagramNode x={20} y={24} w={210} h={64} title="React SPA Client" subtitle="Vercel · Subdomain Aware" />
      <DiagramNode x={315} y={24} w={210} h={64} title="Caddy Reverse Proxy" subtitle="TLS · *.trackflow Routing" accent />
      <DiagramNode x={610} y={24} w={210} h={64} title="External Services" subtitle="Stripe · Twilio · Gemini LLM" />

      <line x1="230" y1="56" x2="310" y2="56" stroke="var(--text-muted)" strokeWidth="1.5" markerEnd="url(#arrow-tf)" />
      <line x1="420" y1="88" x2="210" y2="145" stroke="var(--text-muted)" strokeWidth="1.5" markerEnd="url(#arrow-tf)" />
      <line x1="420" y1="88" x2="450" y2="145" stroke="var(--text-muted)" strokeWidth="1.5" markerEnd="url(#arrow-tf)" />
      <line x1="420" y1="88" x2="690" y2="145" stroke="var(--text-muted)" strokeWidth="1.5" markerEnd="url(#arrow-tf)" />

      <DiagramNode x={40} y={150} w={230} h={68} title="Django + DRF Core" subtitle="django-tenants · RBAC · JWT" accent />
      <DiagramNode x={310} y={150} w={220} h={68} title="Daphne + Channels" subtitle="Real-Time WebSockets" />
      <DiagramNode x={570} y={150} w={240} h={68} title="FastAPI AI Microservice" subtitle="RAG Retrieval & Embeddings" accent />

      <line x1="155" y1="218" x2="155" y2="275" stroke="var(--text-muted)" strokeWidth="1.5" markerEnd="url(#arrow-tf)" />
      <line x1="420" y1="218" x2="420" y2="275" stroke="var(--text-muted)" strokeWidth="1.5" markerEnd="url(#arrow-tf)" />
      <line x1="690" y1="218" x2="690" y2="275" stroke="var(--text-muted)" strokeWidth="1.5" markerEnd="url(#arrow-tf)" />
      <line x1="715" y1="150" x2="715" y2="92" stroke="var(--text-muted)" strokeWidth="1.5" markerEnd="url(#arrow-tf)" />

      <DiagramNode x={20} y={280} w={250} h={72} title="AWS RDS PostgreSQL" subtitle="public + tenant_* + pgvector" />
      <DiagramNode x={300} y={280} w={240} h={72} title="AWS SQS + Celery / Beat" subtitle="Async Tasks & Scheduled Jobs" />
      <DiagramNode x={570} y={280} w={250} h={72} title="Private Amazon S3" subtitle="IAM Signed URLs · Docker/EC2" />
    </svg>
  );
}

export function TrackFlowAuthRagSvg({ title }: { title: string }) {
  return (
    <svg viewBox="0 0 840 340" className="min-w-[660px] w-full h-auto" role="img" aria-label={title}>
      <defs>
        <marker id="arrow-ar" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--text-muted)" />
        </marker>
      </defs>

      <text x="20" y="24" fill="var(--accent-ink)" fontSize="12" fontWeight="600" fontFamily="JetBrains Mono, monospace">
        01 · TENANT AUTHENTICATION &amp; RBAC FLOW
      </text>

      <DiagramNode x={20} y={42} w={180} h={64} title="Subdomain Request" subtitle="Resolve Tenant Schema" />
      <DiagramNode x={230} y={42} w={180} h={64} title="Twilio Verify OTP" subtitle="Phone + MFA Check" />
      <DiagramNode x={440} y={42} w={180} h={64} title="RBAC Policy Gate" subtitle="Super / Admin / Ops / Emp" accent />
      <DiagramNode x={650} y={42} w={170} h={64} title="JWT Session" subtitle="Access + Refresh Tokens" />

      <line x1="200" y1="74" x2="225" y2="74" stroke="var(--text-muted)" strokeWidth="1.5" markerEnd="url(#arrow-ar)" />
      <line x1="410" y1="74" x2="435" y2="74" stroke="var(--text-muted)" strokeWidth="1.5" markerEnd="url(#arrow-ar)" />
      <line x1="620" y1="74" x2="645" y2="74" stroke="var(--text-muted)" strokeWidth="1.5" markerEnd="url(#arrow-ar)" />

      <text x="20" y="156" fill="var(--accent-ink)" fontSize="12" fontWeight="600" fontFamily="JetBrains Mono, monospace">
        02 · TENANT-SCOPED RAG &amp; ORDER LIFECYCLE PIPELINE
      </text>

      <DiagramNode x={20} y={176} w={180} h={64} title="Private S3 Docs" subtitle="Tenant SOP Uploads" />
      <DiagramNode x={230} y={176} w={180} h={64} title="Chunk &amp; Embed" subtitle="SQS -> FastAPI Worker" />
      <DiagramNode x={440} y={176} w={180} h={64} title="pgvector Search" subtitle="Tenant-Filtered Top-K" accent />
      <DiagramNode x={650} y={176} w={170} h={64} title="Gemini Context" subtitle="Grounded AI Assistant" />

      <line x1="200" y1="208" x2="225" y2="208" stroke="var(--text-muted)" strokeWidth="1.5" markerEnd="url(#arrow-ar)" />
      <line x1="410" y1="208" x2="435" y2="208" stroke="var(--text-muted)" strokeWidth="1.5" markerEnd="url(#arrow-ar)" />
      <line x1="620" y1="208" x2="645" y2="208" stroke="var(--text-muted)" strokeWidth="1.5" markerEnd="url(#arrow-ar)" />

      <DiagramNode x={20} y={264} w={800} h={56} title="Order Lifecycle: Created → Ops Assigned → Employee Transit → WebSocket Live Event → Delivered → Stripe Billing" subtitle="Isolated per PostgreSQL tenant schema with Celery Beat scheduled checks" />
    </svg>
  );
}
