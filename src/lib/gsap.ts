import type { gsap as GsapType } from "gsap";
import type { ScrollTrigger as ScrollTriggerType } from "gsap/ScrollTrigger";

/**
 * Lazily loads GSAP + ScrollTrigger in the browser only, so neither is part of
 * the initial JavaScript. Resolves to null when the visitor prefers reduced
 * motion, so callers can simply skip their animation.
 */
type GsapModules = { gsap: typeof GsapType; ScrollTrigger: typeof ScrollTriggerType };
let loading: Promise<GsapModules> | null = null;

export function prefersReducedMotion(): boolean {
  return typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

export async function loadGsap(): Promise<GsapModules | null> {
  if (prefersReducedMotion()) return null;
  loading ??= Promise.all([import("gsap"), import("gsap/ScrollTrigger")]).then(([g, st]) => {
    g.gsap.registerPlugin(st.ScrollTrigger);
    return { gsap: g.gsap, ScrollTrigger: st.ScrollTrigger };
  });
  return loading;
}
