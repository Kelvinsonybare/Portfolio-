/**
 * Small, quiet hero illustration: a pen-tool bezier on a layout grid with
 * spec annotations — a nod to working between design tools and code.
 * Purely decorative (aria-hidden), pure SVG, no JS.
 */
export function HeroVisual({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 360 280"
      fill="none"
      aria-hidden
      className={className}
      style={{ fontFamily: "var(--font-mono)" }}
    >
      {/* grid */}
      <g stroke="var(--line)" strokeWidth="1">
        {Array.from({ length: 10 }, (_, i) => (
          <line key={`v${i}`} x1={i * 40} y1="0" x2={i * 40} y2="280" />
        ))}
        {Array.from({ length: 8 }, (_, i) => (
          <line key={`h${i}`} x1="0" y1={i * 40} x2="360" y2={i * 40} />
        ))}
      </g>

      {/* frame selection */}
      <rect x="40.5" y="40.5" width="280" height="200" stroke="var(--accent)" strokeOpacity="0.5" strokeDasharray="3 4" />
      {[
        [40, 40],
        [320, 40],
        [40, 240],
        [320, 240],
      ].map(([x, y]) => (
        <rect key={`${x}-${y}`} x={x - 3} y={y - 3} width="6" height="6" fill="var(--bg)" stroke="var(--accent)" />
      ))}

      {/* handles */}
      <g stroke="var(--fg-muted)" strokeWidth="1">
        <line x1="80" y1="200" x2="140" y2="80" />
        <line x1="280" y1="80" x2="220" y2="200" />
      </g>
      <circle cx="140" cy="80" r="4" fill="var(--bg)" stroke="var(--fg-muted)" />
      <circle cx="220" cy="200" r="4" fill="var(--bg)" stroke="var(--fg-muted)" />

      {/* the curve */}
      <path
        d="M80 200 C 140 80, 220 200, 280 80"
        stroke="var(--fg)"
        strokeWidth="2"
        strokeLinecap="round"
        className="draw-path"
        style={{ ["--len" as string]: 320 }}
      />

      {/* anchors */}
      <rect x="75" y="195" width="10" height="10" fill="var(--accent)" />
      <rect x="275" y="75" width="10" height="10" fill="var(--bg)" stroke="var(--fg)" strokeWidth="1.5" />

      {/* annotations */}
      <g fill="var(--fg-muted)" fontSize="9" letterSpacing="0.06em">
        <text x="44" y="32">FRAME 280 × 200</text>
        <text x="92" y="222">x 80 · y 200</text>
        <text x="236" y="66">ease-out</text>
        <text x="356" y="268" textAnchor="end">cubic-bezier(.16,1,.3,1)</text>
      </g>
    </svg>
  );
}
