"use client";

import Image from "next/image";
import { useRouter } from "next/navigation";
import { useCallback, useEffect, useRef, useState } from "react";
import { ArrowLeft, ArrowRight, ArrowUpRight } from "lucide-react";
import { cn } from "@/lib/utils";

export interface CarouselItem {
  slug: string;
  title: string;
  subtitle?: string;
  categories: string[];
  year?: string;
  status?: string;
  cover?: { src: string; alt: string };
  tint?: string;
  /** Optional short film played once when the slide comes forward. */
  film?: { src: string; poster?: string };
}

const DUR = 7000; // autoplay step
const GAP = 24;

/**
 * Selected work as a stage. The active project sits in front at full size;
 * its neighbours wait at either side, smaller, softly blurred and shaded. It
 * loops forever, advances every seven seconds (the active dot fills as a
 * timer), and pauses while you hover, focus, drag, scroll away or switch tabs.
 * Click a side project or drag to move; click the front one to open it. When a
 * project has a logo film, it plays once as the slide arrives, then fades back
 * to the cover.
 */
export function WorkCarousel({ items }: { items: CarouselItem[] }) {
  const n = items.length;
  const router = useRouter();
  const stage = useRef<HTMLDivElement>(null);
  const [pos, setPos] = useState(0); // unbounded; active index is pos mod n
  const [size, setSize] = useState({ w: 1200, mobile: false });
  const [paused, setPaused] = useState(false);
  const [visible, setVisible] = useState(false);
  const [reduced, setReduced] = useState(false);
  const [drag, setDrag] = useState(0);
  const dragStart = useRef<number | null>(null);
  const dragged = useRef(false);
  const [cursor, setCursor] = useState<{ x: number; y: number; on: boolean }>({ x: 0, y: 0, on: false });
  const active = ((pos % n) + n) % n;

  // Measure the stage.
  useEffect(() => {
    const el = stage.current;
    if (!el) return;
    const ro = new ResizeObserver(([e]) => setSize({ w: e.contentRect.width, mobile: e.contentRect.width < 768 }));
    ro.observe(el);
    setReduced(window.matchMedia("(prefers-reduced-motion: reduce)").matches);
    const io = new IntersectionObserver(([e]) => setVisible(e.isIntersecting), { threshold: 0.25 });
    io.observe(el);
    const vis = () => setVisible((v) => (document.hidden ? false : v || el.getBoundingClientRect().top < innerHeight));
    document.addEventListener("visibilitychange", vis);
    return () => { ro.disconnect(); io.disconnect(); document.removeEventListener("visibilitychange", vis); };
  }, []);

  const step = useCallback((d: number) => setPos((p) => p + d), []);

  // Autoplay.
  const running = visible && !paused && !reduced && drag === 0;
  useEffect(() => {
    if (!running) return;
    const t = window.setTimeout(() => step(1), DUR);
    return () => window.clearTimeout(t);
  }, [running, pos, step]);

  // Films: play the front one once, from the start; stop the rest.
  useEffect(() => {
    const el = stage.current;
    if (!el) return;
    el.querySelectorAll<HTMLVideoElement>("video").forEach((v) => {
      const front = Number(v.dataset.i) === active;
      v.classList.remove("is-playing");
      if (front && visible && !reduced) {
        v.currentTime = 0;
        const t = window.setTimeout(() => {
          v.play().then(() => v.classList.add("is-playing")).catch(() => {});
        }, 650);
        v.onended = () => v.classList.remove("is-playing");
        v.dataset.t = String(t);
      } else {
        window.clearTimeout(Number(v.dataset.t));
        v.pause();
      }
    });
  }, [active, visible, reduced]);

  // Geometry, after the reference's stage layout.
  const W = size.w;
  const fw = size.mobile ? W * 0.84 : Math.min(W * 0.6, 940); // front width
  const fh = fw * (10 / 16);
  const sw = size.mobile ? W * 0.62 : fw * 0.62; // side width
  const sh = sw * (10 / 16) * (size.mobile ? 1 : 1.12);
  const place = (off: number) => {
    const a = Math.abs(off);
    const x = off === 0 ? 0 : Math.sign(off) * (fw / 2 + GAP + sw / 2 + (a - 1) * (sw + GAP));
    return { x, w: off === 0 ? fw : sw, h: off === 0 ? fh : sh };
  };

  const onDown = (e: React.PointerEvent) => {
    dragStart.current = e.clientX;
    dragged.current = false;
  };
  const onMove = (e: React.PointerEvent) => {
    if (dragStart.current == null) return;
    const dx = e.clientX - dragStart.current;
    if (Math.abs(dx) > 6 && !dragged.current) {
      dragged.current = true;
      // Only take over the pointer once it's really a drag, so clicks still reach the slides.
      (e.currentTarget as HTMLElement).setPointerCapture(e.pointerId);
    }
    if (dragged.current) setDrag(dx);
  };
  const onUp = () => {
    if (dragStart.current == null) return;
    const dx = drag;
    dragStart.current = null;
    setDrag(0);
    if (Math.abs(dx) > Math.min(90, fw * 0.12)) step(dx < 0 ? 1 : -1);
  };

  return (
    <div
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => { setPaused(false); setCursor((c) => ({ ...c, on: false })); }}
      onFocusCapture={() => setPaused(true)}
      onBlurCapture={() => setPaused(false)}
    >
      <div
        ref={stage}
        role="region"
        aria-roledescription="carousel"
        aria-label="Project carousel"
        tabIndex={0}
        onKeyDown={(e) => {
          if (e.key === "ArrowRight") { e.preventDefault(); step(1); }
          if (e.key === "ArrowLeft") { e.preventDefault(); step(-1); }
        }}
        onPointerDown={onDown}
        onPointerMove={(e) => {
          onMove(e);
          const r = stage.current!.getBoundingClientRect();
          const inFront = Math.abs(e.clientX - (r.left + r.width / 2)) < fw / 2 && e.clientY - r.top < fh;
          setCursor({ x: e.clientX - r.left, y: e.clientY - r.top, on: inFront && e.pointerType === "mouse" && dragStart.current == null });
        }}
        onPointerUp={onUp}
        onPointerCancel={onUp}
        className="relative w-full cursor-grab touch-pan-y select-none overflow-hidden active:cursor-grabbing focus-visible:outline-none"
        style={{ height: fh }}
      >
        {items.map((p, i) => {
          let off = (((i - pos) % n) + n) % n;
          if (off > n / 2) off -= n;
          const g = place(off);
          const a = Math.abs(off);
          const front = off === 0;
          return (
            <div
              key={p.slug}
              data-slide
              aria-hidden={!front}
              onClick={() => {
                if (dragged.current) return;
                if (front) router.push(`/work/${p.slug}`);
                else step(off);
              }}
              className={cn("work-slide absolute left-1/2 top-1/2 overflow-hidden rounded-[1.75rem]", front && "is-front", a === 1 && "is-side", a > 1 && "is-far")}
              style={{
                width: g.w,
                height: g.h,
                zIndex: 10 - a,
                transform: `translate(calc(-50% + ${g.x + drag}px), -50%)`,
                background: p.tint,
                opacity: a > 2 ? 0 : 1,
              }}
            >
              {p.cover && (
                <Image src={p.cover.src} alt={front ? p.cover.alt : ""} fill draggable={false} sizes="(min-width: 768px) 60vw, 84vw" className="object-cover" priority={i === 0} />
              )}
              {p.film && (
                <video data-i={i} muted playsInline preload={a <= 1 ? "auto" : "none"} poster={p.film.poster} src={p.film.src} className="work-film absolute inset-0 size-full object-cover" aria-hidden />
              )}
              <span aria-hidden className="work-shade absolute inset-0" />
              <span aria-hidden className="work-grad absolute inset-x-0 bottom-0 h-1/2" />

              {/* Front caption */}
              <span className="work-cap absolute inset-x-0 bottom-0 flex items-end justify-between gap-4 p-5 text-white md:p-7">
                <span className="min-w-0">
                  <span className="block text-[1.25rem] font-medium tracking-tight md:text-[1.75rem]">{p.title}</span>
                  <span className="mt-1 block truncate text-[0.8125rem] text-white/80 md:text-[0.875rem]">{p.categories.slice(0, 3).join(" · ")}</span>
                </span>
                {front && (
                  <a href={`/work/${p.slug}`} onClick={(e) => e.stopPropagation()} aria-label={`Open the ${p.title} case study`} className="flex size-11 shrink-0 items-center justify-center rounded-full bg-white/15 backdrop-blur transition-colors duration-300 hover:bg-white hover:text-black">
                    <ArrowUpRight aria-hidden className="size-5" />
                  </a>
                )}
              </span>
              <span className="work-chip absolute left-4 top-4 rounded-full bg-black/35 px-3 py-1.5 text-[0.75rem] font-medium text-white backdrop-blur md:left-6 md:top-6">
                {[p.status, p.year].filter(Boolean).join(" · ")}
              </span>
            </div>
          );
        })}

        {/* Cursor bubble over the front slide */}
        <span
          aria-hidden
          className="work-cursor pointer-events-none absolute left-0 top-0 z-20 hidden size-24 items-center justify-center rounded-full bg-accent text-center text-[0.75rem] font-medium leading-tight text-accent-fg md:flex"
          style={{ transform: `translate(${cursor.x - 48}px, ${cursor.y - 48}px) scale(${cursor.on ? 1 : 0})` }}
        >
          View
          <br />
          case study
        </span>
      </div>

      <div className="mt-8 flex items-center justify-center gap-3">
        <span className="w-14 text-right font-mono text-[0.8125rem] text-muted" aria-hidden>
          {String(active + 1).padStart(2, "0")} / {String(n).padStart(2, "0")}
        </span>
        <div className="flex h-11 items-center gap-1.5 rounded-full bg-card px-4 card-shadow">
          {items.map((p, i) => (
            <button
              key={p.slug}
              type="button"
              onClick={() => { let d = (((i - pos) % n) + n) % n; if (d > n / 2) d -= n; step(d); }}
              aria-label={`Show ${p.title}`}
              aria-current={i === active}
              className={cn("work-dot relative h-1.5 overflow-hidden rounded-full bg-line-strong transition-[width] duration-500", i === active ? "w-10" : "w-1.5 hover:bg-muted")}
            >
              {i === active && <span key={pos} className={cn("work-dot__fill absolute inset-0 origin-left rounded-full bg-accent", !running && "is-paused", reduced && "is-full")} style={{ animationDuration: `${DUR}ms` }} />}
            </button>
          ))}
        </div>
        <button type="button" onClick={() => step(-1)} aria-label="Previous project" className="flex size-11 items-center justify-center rounded-full bg-card card-shadow transition-transform hover:scale-105">
          <ArrowLeft aria-hidden className="size-4" />
        </button>
        <button type="button" onClick={() => step(1)} aria-label="Next project" className="flex size-11 items-center justify-center rounded-full bg-card card-shadow transition-transform hover:scale-105">
          <ArrowRight aria-hidden className="size-4" />
        </button>
        <p className="sr-only" aria-live="polite">{`Project ${active + 1} of ${n}: ${items[active]?.title}`}</p>
      </div>
    </div>
  );
}
