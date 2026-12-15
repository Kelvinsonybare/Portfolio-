"use client";

import { useEffect, useRef, useState } from "react";
import { KsMark } from "@/components/brand/KsMark";
import { INTRO_KEY } from "@/components/layout/ThemeScript";

/**
 * The opening: a drafting grid, the ks™ mark zoomed in to 640% and settling
 * to 100% while a zoom readout counts down, like zooming out in Figma. Then
 * the grid fades to black and the page shows. Once per visit; any click or
 * key skips it. It is only visible while <html data-intro="on">, which the
 * inline script in ThemeScript sets before first paint (home page, first
 * visit this session, motion allowed), so without JavaScript nothing shows.
 */
const DURATION = 1700;

export function IntroLoader() {
  const [armed, setArmed] = useState(false);
  const [zoom, setZoom] = useState(640);
  const [phase, setPhase] = useState<"zoom" | "settle" | "out">("zoom");
  const done = useRef(false);

  useEffect(() => {
    if (document.documentElement.dataset.intro !== "on") return;
    setArmed(true);
    try { sessionStorage.setItem(INTRO_KEY, "1"); } catch { /* ignore */ }
    const start = performance.now();
    let raf = 0;
    const ease = (x: number) => (x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2);
    const tick = (now: number) => {
      const p = Math.min(1, (now - start) / (DURATION - 600));
      setZoom(Math.round(640 - 540 * ease(p)));
      if (p < 1) raf = requestAnimationFrame(tick);
      else setPhase("settle");
    };
    raf = requestAnimationFrame(tick);
    const out = window.setTimeout(() => finish(), DURATION);
    const skip = () => finish();
    window.addEventListener("pointerdown", skip);
    window.addEventListener("keydown", skip);
    document.documentElement.style.overflow = "hidden";
    function finish() {
      if (done.current) return;
      done.current = true;
      cancelAnimationFrame(raf);
      setZoom(100);
      setPhase("out");
      window.setTimeout(() => {
        delete document.documentElement.dataset.intro;
        document.documentElement.style.overflow = "";
        setArmed(false);
      }, 650);
      window.removeEventListener("pointerdown", skip);
      window.removeEventListener("keydown", skip);
    }
    return () => { cancelAnimationFrame(raf); window.clearTimeout(out); window.removeEventListener("pointerdown", skip); window.removeEventListener("keydown", skip); };
  }, []);

  const scale = zoom / 100;
  return (
    <div className={`intro is-${armed ? phase : "zoom"}`} aria-hidden>
      <div className="intro__grid blueprint" />
      <div className="intro__dots" />
      <span className="intro__corner left-5 top-4">FIG. 00</span>
      <span className="intro__corner right-5 top-4">SONYBARE</span>
      <span className="intro__corner bottom-4 left-5">PORTFOLIO — 2026</span>
      <span className="intro__corner bottom-4 right-5 tabular-nums">{zoom}%</span>
      <div className="intro__mark" style={{ transform: `scale(${scale})` }}>
        <span className="intro__select" />
        <KsMark className="h-[clamp(3.5rem,8vw,6.5rem)] w-auto" title={null} />
      </div>
    </div>
  );
}
