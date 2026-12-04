/** Warm, grainy light rising from the bottom of its (relative, isolated) parent. */
export function GrainGlow({ x = "35%" }: { x?: string }) {
  return (
    <div aria-hidden className="grain-glow" style={{ ["--glow-x" as string]: x }}>
      <div className="grain-glow__light" />
      <div className="grain-glow__grain" />
      <div className="grain-glow__grid" />
    </div>
  );
}
