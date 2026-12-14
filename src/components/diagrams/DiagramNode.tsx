interface DiagramNodeProps {
  x: number;
  y: number;
  w: number;
  h: number;
  title: string;
  subtitle: string;
  accent?: boolean;
}

export function DiagramNode({ x, y, w, h, title, subtitle, accent = false }: DiagramNodeProps) {
  return (
    <g>
      <rect
        x={x}
        y={y}
        width={w}
        height={h}
        rx={6}
        fill={accent ? 'var(--accent-soft)' : 'var(--bg-elevated)'}
        stroke={accent ? 'var(--accent-ink)' : 'var(--border-strong)'}
        strokeWidth={1.5}
      />
      <text
        x={x + w / 2}
        y={y + 26}
        textAnchor="middle"
        fill={accent ? 'var(--accent-ink)' : 'var(--text-primary)'}
        fontSize="13"
        fontWeight="600"
        fontFamily="Space Grotesk, Inter, sans-serif"
      >
        {title}
      </text>
      <text
        x={x + w / 2}
        y={y + 46}
        textAnchor="middle"
        fill="var(--text-secondary)"
        fontSize="11"
        fontFamily="JetBrains Mono, monospace"
      >
        {subtitle}
      </text>
    </g>
  );
}
