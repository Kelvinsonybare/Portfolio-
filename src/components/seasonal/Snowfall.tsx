"use client";

import { useEffect, useRef, useState } from "react";
import { Snowflake } from "lucide-react";
import { useSiteTheme } from "@/components/navigation/ThemeToggle";
import { cn } from "@/lib/utils";

const KEY = "ks-snow";
const EVENT = "ks-snow-change";

/** Christmas season, by the date in Lagos: 1 December to 6 January. */
export function isSnowSeason(now = new Date()) {
  const parts = new Intl.DateTimeFormat("en-GB", { month: "numeric", day: "numeric", timeZone: "Africa/Lagos" }).formatToParts(now);
  const m = Number(parts.find((p) => p.type === "month")?.value), d = Number(parts.find((p) => p.type === "day")?.value);
  return m === 12 || (m === 1 && d <= 6);
}

function readSnow(): boolean {
  try {
    const saved = localStorage.getItem(KEY);
    if (saved) return saved === "on";
  } catch {}
  return !window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

/** Whether snow is falling: on by default in season, off for reduced motion, the visitor's choice remembered. */
export function useSnow() {
  const [state, setState] = useState<{ season: boolean; on: boolean }>({ season: false, on: false });
  useEffect(() => {
    const season = isSnowSeason();
    setState({ season, on: season && readSnow() });
    const sync = (e: Event) => setState((s) => ({ ...s, on: (e as CustomEvent<boolean>).detail }));
    window.addEventListener(EVENT, sync);
    return () => window.removeEventListener(EVENT, sync);
  }, []);
  const set = (on: boolean) => {
    try { localStorage.setItem(KEY, on ? "on" : "off"); } catch {}
    window.dispatchEvent(new CustomEvent(EVENT, { detail: on }));
  };
  return { ...state, set };
}

/** The header control. Shown only in season. */
export function SnowToggle({ className }: { className?: string }) {
  const { season, on, set } = useSnow();
  if (!season) return null;
  const label = on ? "Turn the snow off" : "Let it snow";
  return (
    <button
      type="button"
      onClick={() => set(!on)}
      aria-pressed={on}
      aria-label={label}
      title={label}
      className={cn("relative inline-flex size-11 items-center justify-center rounded-full text-fg transition-colors hover:bg-surface", className)}
    >
      <Snowflake aria-hidden className={cn("size-[1.125rem] transition-[transform,opacity] duration-700", on ? "rotate-0 opacity-100" : "-rotate-90 opacity-45")} />
    </button>
  );
}

type Flake = { x: number; y: number; r: number; vy: number; sway: number; phase: number; alpha: number; crystal: boolean; spin: number };

/**
 * Gentle snow over the whole site for the Christmas season. A single canvas
 * that never takes clicks; a few flakes are drawn as six-armed crystals, the
 * rest as soft dots. The cursor nudges the wind. Pauses with the tab.
 */
export function Snowfall() {
  const { season, on } = useSnow();
  const theme = useSiteTheme();
  const canvas = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    if (!season || !on || !canvas.current) return;
    const c = canvas.current, ctx = c.getContext("2d");
    if (!ctx) return;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    let w = 0, h = 0, flakes: Flake[] = [], raf = 0, last = performance.now(), wind = 0, target = 0;
    const colour = theme === "dark" ? "255,255,255" : "92,108,128";
    const make = (top: boolean): Flake => {
      const r = 0.8 + Math.random() ** 2 * 2.6;
      return { x: Math.random() * w, y: top ? -10 - Math.random() * h * 0.2 : Math.random() * h, r, vy: 18 + r * 14 + Math.random() * 10,
        sway: 6 + Math.random() * 14, phase: Math.random() * Math.PI * 2, alpha: (theme === "dark" ? 0.45 : 0.35) + Math.random() * 0.4,
        crystal: r > 2.2 && Math.random() < 0.6, spin: (Math.random() - 0.5) * 0.6 };
    };
    const resize = () => {
      w = window.innerWidth; h = window.innerHeight;
      c.width = w * dpr; c.height = h * dpr; c.style.width = `${w}px`; c.style.height = `${h}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      const n = Math.round(Math.min(110, Math.max(28, (w * h) / 16000)));
      flakes = Array.from({ length: n }, () => make(false));
    };
    const crystal = (f: Flake, t: number) => {
      ctx.save(); ctx.translate(f.x, f.y); ctx.rotate(f.phase + t * f.spin);
      ctx.strokeStyle = `rgba(${colour},${f.alpha})`; ctx.lineWidth = 0.9; ctx.lineCap = "round";
      const len = f.r * 2.4;
      for (let i = 0; i < 6; i++) {
        ctx.rotate(Math.PI / 3); ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(0, len);
        ctx.moveTo(0, len * 0.55); ctx.lineTo(len * 0.28, len * 0.75); ctx.moveTo(0, len * 0.55); ctx.lineTo(-len * 0.28, len * 0.75); ctx.stroke();
      }
      ctx.restore();
    };
    const frame = (now: number) => {
      const dt = Math.min(0.05, (now - last) / 1000); last = now; const t = now / 1000;
      wind += (target - wind) * Math.min(1, dt * 1.5);
      ctx.clearRect(0, 0, w, h);
      for (const f of flakes) {
        f.y += f.vy * dt;
        f.x += (Math.sin(t * 0.8 + f.phase) * f.sway + wind * (f.r / 3)) * dt;
        if (f.y > h + 12) Object.assign(f, make(true));
        if (f.x > w + 12) f.x = -12; else if (f.x < -12) f.x = w + 12;
        if (f.crystal) crystal(f, t);
        else { ctx.beginPath(); ctx.arc(f.x, f.y, f.r, 0, Math.PI * 2); ctx.fillStyle = `rgba(${colour},${f.alpha})`; ctx.fill(); }
      }
      raf = requestAnimationFrame(frame);
    };
    const onMove = (e: PointerEvent) => { target = ((e.clientX / w) - 0.5) * 40; };
    const onVis = () => { cancelAnimationFrame(raf); if (!document.hidden) { last = performance.now(); raf = requestAnimationFrame(frame); } };
    resize();
    raf = requestAnimationFrame(frame);
    window.addEventListener("resize", resize);
    window.addEventListener("pointermove", onMove, { passive: true });
    document.addEventListener("visibilitychange", onVis);
    return () => {
      cancelAnimationFrame(raf); ctx.clearRect(0, 0, w, h);
      window.removeEventListener("resize", resize); window.removeEventListener("pointermove", onMove); document.removeEventListener("visibilitychange", onVis);
    };
  }, [season, on, theme]);

  if (!season || !on) return null;
  return <canvas ref={canvas} aria-hidden className="pointer-events-none fixed inset-0 z-40 print:hidden" />;
}
