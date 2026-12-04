/**
 * Warm, grainy light rising from the bottom of its (relative, isolated) parent.
 * `x` is the horizontal centre on desktop, `xSm` on small screens. `orb` makes
 * it a round pool of light filling its box instead (place the box yourself).
 */
export function GrainGlow({ x = "50%", xSm, orb }: { x?: string; xSm?: string; orb?: boolean }) {
  return (
    <div
      aria-hidden
      className={orb ? "grain-glow grain-glow--orb" : "grain-glow"}
      style={{ ["--glow-x" as string]: x, ...(xSm ? { ["--glow-x-sm" as string]: xSm } : {}) }}
    >
      <div className="grain-glow__light" />
      <div className="grain-glow__grain" />
      <div className="grain-glow__grid" />
    </div>
  );
}
