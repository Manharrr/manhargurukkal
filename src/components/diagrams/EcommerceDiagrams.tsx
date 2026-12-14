import { DiagramNode } from './DiagramNode';

export function FormeMonorepoSvg({ title }: { title: string }) {
  return (
    <svg viewBox="0 0 840 310" className="min-w-[640px] w-full h-auto" role="img" aria-label={title}>
      <defs>
        <marker id="arrow-fm" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--text-muted)" />
        </marker>
      </defs>

      <DiagramNode x={20} y={24} w={380} h={84} title="apps/storefront (Next.js + TypeScript)" subtitle="Catalog · Variants · Guest/User Bag · Checkout UI" accent />
      <DiagramNode x={440} y={24} w={380} h={84} title="apps/admin (Next.js + TypeScript)" subtitle="Analytics · Products · Inventory · Orders · Banners" accent />

      <line x1="210" y1="108" x2="320" y2="152" stroke="var(--text-muted)" strokeWidth="1.5" markerEnd="url(#arrow-fm)" />
      <line x1="630" y1="108" x2="520" y2="152" stroke="var(--text-muted)" strokeWidth="1.5" markerEnd="url(#arrow-fm)" />

      <DiagramNode x={110} y={156} w={620} h={64} title="Shared Monorepo Layer" subtitle="Redux Toolkit Slices · Zod Validation Schemas · Reusable Tailwind UI" />
      <line x1="420" y1="220" x2="420" y2="246" stroke="var(--text-muted)" strokeWidth="1.5" markerEnd="url(#arrow-fm)" />
      <DiagramNode x={110} y={250} w={620} h={46} title="Planned Backend Integration Boundary (In Development)" subtitle="Production Auth/OTP Issuance · Payment Processing · Live Persistence APIs" />
    </svg>
  );
}

export function VPerfumeSystemSvg({ title }: { title: string }) {
  return (
    <svg viewBox="0 0 840 320" className="min-w-[640px] w-full h-auto" role="img" aria-label={title}>
      <defs>
        <marker id="arrow-vp" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--text-muted)" />
        </marker>
      </defs>

      <DiagramNode x={20} y={24} w={230} h={68} title="React + Redux Storefront" subtitle="Vercel Deployment · Admin & Shop" />
      <DiagramNode x={305} y={24} w={230} h={68} title="Django REST Framework" subtitle="AWS EC2 + Gunicorn WSGI" accent />
      <DiagramNode x={590} y={24} w={230} h={68} title="Auth & OAuth Layer" subtitle="JWT · Email Verify · Google OAuth" />

      <line x1="250" y1="58" x2="300" y2="58" stroke="var(--text-muted)" strokeWidth="1.5" markerEnd="url(#arrow-vp)" />
      <line x1="535" y1="58" x2="585" y2="58" stroke="var(--text-muted)" strokeWidth="1.5" markerEnd="url(#arrow-vp)" />

      <line x1="420" y1="92" x2="180" y2="165" stroke="var(--text-muted)" strokeWidth="1.5" markerEnd="url(#arrow-vp)" />
      <line x1="420" y1="92" x2="420" y2="165" stroke="var(--text-muted)" strokeWidth="1.5" markerEnd="url(#arrow-vp)" />
      <line x1="420" y1="92" x2="660" y2="165" stroke="var(--text-muted)" strokeWidth="1.5" markerEnd="url(#arrow-vp)" />

      <DiagramNode x={40} y={170} w={240} h={68} title="PostgreSQL Database" subtitle="Users · Catalog · Orders · Reviews" />
      <DiagramNode x={310} y={170} w={220} h={68} title="Razorpay Gateway" subtitle="Order Create + Signature Verify" accent />
      <DiagramNode x={560} y={170} w={240} h={68} title="Cloudinary CDN" subtitle="Product Image Storage & URLs" />

      <DiagramNode x={40} y={258} w={760} h={46} title="Order Flow: Cart/Wishlist → Backend Total Calculation → Razorpay Checkout → HMAC Verification → Admin Fulfillment" subtitle="End-to-end separation of storefront UI, API verification, media CDN, and relational persistence" />
    </svg>
  );
}
