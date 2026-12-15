"use client";

import Image from "next/image";
import { useEffect, useId, useRef, useState } from "react";
import { Plus } from "lucide-react";
import { cn } from "@/lib/utils";

/* ---------------- Avatar with stickers you can drag around ---------------- */
type Sticker = { text: string; bg: string; fg: string; x: number; y: number; r: number };

/**
 * The avatar on a blue disc, ringed by fact stickers. Each sticker can be
 * picked up and dropped anywhere in the frame; double-click puts them back.
 * The same facts are written out in the page text, so the stickers are
 * decoration for pointer users.
 */
export function StickerBoard({ stickers }: { stickers: Sticker[] }) {
  const box = useRef<HTMLDivElement>(null);
  const [pos, setPos] = useState(stickers.map((s) => ({ x: s.x, y: s.y })));
  const [lifted, setLifted] = useState<number | null>(null);
  const drag = useRef<{ i: number; dx: number; dy: number } | null>(null);

  const down = (i: number) => (e: React.PointerEvent<HTMLSpanElement>) => {
    const b = box.current!.getBoundingClientRect();
    const px = ((e.clientX - b.left) / b.width) * 100;
    const py = ((e.clientY - b.top) / b.height) * 100;
    drag.current = { i, dx: px - pos[i].x, dy: py - pos[i].y };
    setLifted(i);
    e.currentTarget.setPointerCapture(e.pointerId);
  };
  const move = (e: React.PointerEvent) => {
    const d = drag.current;
    if (!d) return;
    const b = box.current!.getBoundingClientRect();
    const x = Math.min(92, Math.max(2, ((e.clientX - b.left) / b.width) * 100 - d.dx));
    const y = Math.min(94, Math.max(2, ((e.clientY - b.top) / b.height) * 100 - d.dy));
    setPos((p) => p.map((q, j) => (j === d.i ? { x, y } : q)));
  };
  const up = () => {
    drag.current = null;
    setLifted(null);
  };

  return (
    <div
      ref={box}
      onPointerMove={move}
      onPointerUp={up}
      onDoubleClick={() => setPos(stickers.map((s) => ({ x: s.x, y: s.y })))}
      className="relative aspect-square w-full touch-none select-none overflow-hidden rounded-[2rem] bg-surface md:rounded-[2.5rem]"
    >
      <span aria-hidden className="absolute inset-0 opacity-60 [background-image:radial-gradient(var(--line-strong)_1px,transparent_1.4px)] [background-size:18px_18px]" />
      <span aria-hidden className="absolute left-1/2 top-1/2 size-[64%] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(circle_at_35%_30%,#4aa8f0,#0a6fc7_60%,#073f73)]" />
      <Image
        src="/images/kelvin-avatar.webp"
        alt="Kelvin's avatar: a smiling bearded man in blue glasses and silver headphones."
        width={817}
        height={900}
        priority
        sizes="(min-width:768px) 22rem, 60vw"
        className="v2-pop pointer-events-none absolute left-1/2 top-1/2 w-[56%] -translate-x-1/2 -translate-y-[46%] drop-shadow-[0_30px_40px_rgba(7,63,115,0.45)]"
        style={{ ["--d" as string]: "0.5s" }}
      />
      {stickers.map((s, i) => (
        <span
          key={s.text}
          aria-hidden
          onPointerDown={down(i)}
          className={cn("sticker v2-pop absolute cursor-grab text-[0.875rem] md:text-[0.9375rem]", lifted === i && "z-20 cursor-grabbing")}
          style={{
            left: `${pos[i].x}%`,
            top: `${pos[i].y}%`,
            background: s.bg,
            color: s.fg,
            rotate: lifted === i ? "0deg" : `${s.r}deg`,
            scale: lifted === i ? "1.08" : "1",
            boxShadow: lifted === i ? "0 18px 30px -10px rgba(13,27,42,0.45)" : undefined,
            transition: "rotate .25s, scale .25s, box-shadow .25s",
            ["--d" as string]: `${0.7 + i * 0.08}s`,
          }}
        >
          {s.text}
        </span>
      ))}
      <span className="pointer-events-none absolute bottom-3 left-1/2 hidden -translate-x-1/2 rounded-full bg-card/90 px-3 py-1 text-[0.8125rem] text-muted md:block">
        Drag the stickers. Double-click to tidy up.
      </span>
    </div>
  );
}

/* ---------------- Experience you can open ---------------- */
export function ExperienceOpen({ items }: { items: { company: string; role: string; period: string; points: string[] }[] }) {
  const [open, setOpen] = useState<number | null>(0);
  const base = useId();
  return (
    <ol className="border-t border-line">
      {items.map((e, i) => {
        const on = open === i;
        const id = `${base}-${i}`;
        const can = e.points.length > 0;
        return (
          <li key={e.company} className="border-b border-line">
            <h3>
              <button
                type="button"
                id={`${id}-b`}
                aria-expanded={can ? on : undefined}
                aria-controls={can ? id : undefined}
                disabled={!can}
                onClick={() => setOpen(on ? null : i)}
                className="group grid w-full grid-cols-[1fr_auto] items-baseline gap-x-6 gap-y-1 py-6 text-left disabled:cursor-default md:grid-cols-[minmax(0,1.2fr)_minmax(0,1fr)_11rem_2.5rem] md:py-7"
              >
                <span className="font-display text-[clamp(1.375rem,1.1rem+1vw,2rem)] font-bold leading-tight tracking-[-0.03em]">{e.company}</span>
                <span className="col-span-2 row-start-2 text-[1rem] text-muted md:col-span-1 md:row-start-1">{e.role}</span>
                <span className="col-start-2 row-start-1 text-right text-[0.9375rem] tabular-nums text-muted md:col-start-3">{e.period}</span>
                {can ? (
                  <span aria-hidden className={cn("hidden size-10 items-center justify-center rounded-full border border-line-strong transition-[transform,background-color,color] duration-500 ease-out-expo group-hover:border-fg md:flex", on && "rotate-45 bg-fg text-bg")}>
                    <Plus className="size-4" />
                  </span>
                ) : (
                  <span className="hidden md:block" />
                )}
              </button>
            </h3>
            {can && (
              <div id={id} role="region" aria-labelledby={`${id}-b`} className={cn("v2-open grid transition-[grid-template-rows] duration-500 ease-out-expo", on ? "grid-rows-[1fr]" : "grid-rows-[0fr]")} inert={!on}>
                <ul className="overflow-hidden">
                  {e.points.map((p) => (
                    <li key={p} className="flex gap-3 pb-3 text-[1rem] leading-relaxed md:pl-[1px] md:text-[1.0625rem] [&:last-child]:pb-7">
                      <span aria-hidden className="mt-[0.6em] size-1.5 shrink-0 rounded-full bg-accent" />
                      {p}
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </li>
        );
      })}
    </ol>
  );
}

/* ---------------- A row you can drag sideways ---------------- */
export function DragRow({ children, label }: { children: React.ReactNode; label: string }) {
  const el = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const n = el.current;
    if (!n) return;
    let start: { x: number; left: number } | null = null;
    const down = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      start = { x: e.clientX, left: n.scrollLeft };
      n.dataset.dragging = "1";
    };
    const move = (e: PointerEvent) => {
      if (!start) return;
      n.scrollLeft = start.left - (e.clientX - start.x);
    };
    const up = () => {
      start = null;
      delete n.dataset.dragging;
    };
    n.addEventListener("pointerdown", down);
    window.addEventListener("pointermove", move);
    window.addEventListener("pointerup", up);
    return () => {
      n.removeEventListener("pointerdown", down);
      window.removeEventListener("pointermove", move);
      window.removeEventListener("pointerup", up);
    };
  }, []);
  return (
    <div ref={el} role="region" aria-label={label} tabIndex={0} className="v2-drag -mx-4 flex snap-x snap-mandatory gap-4 overflow-x-auto px-4 pb-4 [scrollbar-width:thin] md:-mx-10 md:px-10">
      {children}
    </div>
  );
}
