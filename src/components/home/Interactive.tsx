"use client";

import { useEffect, useId, useRef, useState, type ReactNode } from "react";
import { Plus, Minus } from "lucide-react";
import { cn } from "@/lib/utils";

/** An accordion where one row is open at a time. */
export function Accordion({
  items,
  numbered,
  defaultOpen = 0,
}: {
  items: { title: string; body: ReactNode; aside?: ReactNode }[];
  numbered?: boolean;
  defaultOpen?: number | null;
}) {
  const [open, setOpen] = useState<number | null>(defaultOpen);
  const base = useId();
  return (
    <div className="border-t border-line">
      {items.map((it, i) => {
        const isOpen = open === i;
        const id = `${base}-${i}`;
        return (
          <div key={it.title} className="border-b border-line">
            <h3>
              <button
                type="button"
                aria-expanded={isOpen}
                aria-controls={id}
                id={`${id}-btn`}
                onClick={() => setOpen(isOpen ? null : i)}
                className="group flex w-full items-center gap-5 py-6 text-left md:gap-10 md:py-7"
              >
                {numbered && <span className="w-6 shrink-0 font-mono text-[0.8125rem] text-muted">{String(i + 1).padStart(2, "0")}</span>}
                <span className={cn("flex-1 text-[1.125rem] font-medium tracking-tight transition-colors md:text-[1.375rem]", isOpen ? "text-fg" : "text-fg/60 group-hover:text-fg")}>
                  {it.title}
                </span>
                <span aria-hidden className={cn("flex size-9 shrink-0 items-center justify-center rounded-full transition-colors", isOpen ? "bg-fg text-bg" : "bg-card card-shadow text-fg")}>
                  {isOpen ? <Minus className="size-4" /> : <Plus className="size-4" />}
                </span>
              </button>
            </h3>
            <div id={id} role="region" aria-labelledby={`${id}-btn`} hidden={!isOpen} className={cn("pb-8", numbered && "md:pl-16")}>
              <div className="grid gap-6 md:grid-cols-2 md:gap-10">
                <div className="max-w-xl text-[1rem] leading-relaxed text-muted">{it.body}</div>
                {it.aside}
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}

/**
 * The "How I work" paragraph. Words light up in reading order as the card
 * scrolls through the screen; each step starts with a small coloured chip.
 */
export function LitProcess({ parts, colors, inks }: { parts: { chip: string; text: string }[]; colors: string[]; inks: string[] }) {
  const ref = useRef<HTMLParagraphElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const words = Array.from(el.querySelectorAll<HTMLElement>(".lit-word"));
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      words.forEach((w) => w.classList.add("is-lit"));
      return;
    }
    let raf = 0;
    const update = () => {
      raf = 0;
      const r = el.getBoundingClientRect();
      const vh = window.innerHeight;
      const p = Math.min(1, Math.max(0, (vh * 0.85 - r.top) / (r.height + vh * 0.35)));
      const n = Math.round(p * words.length);
      words.forEach((w, i) => w.classList.toggle("is-lit", i < n));
    };
    const on = () => { if (!raf) raf = requestAnimationFrame(update); };
    update();
    window.addEventListener("scroll", on, { passive: true });
    window.addEventListener("resize", on);
    return () => { window.removeEventListener("scroll", on); window.removeEventListener("resize", on); cancelAnimationFrame(raf); };
  }, []);
  return (
    <p ref={ref} className="text-[clamp(1.375rem,1.05rem+1.25vw,2.125rem)] font-medium leading-[1.45] tracking-[-0.02em]">
      {parts.map((p, i) => (
        <span key={p.chip}>
          <span
            className="lit-chip mr-2 inline-flex translate-y-[-0.18em] items-center gap-1.5 rounded-full px-3 py-1 align-middle text-[0.8125rem] font-medium tracking-normal"
            style={{ background: `color-mix(in srgb, ${colors[i % colors.length]} 16%, transparent)`, color: `var(--chip-ink, ${inks[i % inks.length]})` }}
          >
            <span aria-hidden className="size-1.5 rounded-full" style={{ background: colors[i % colors.length] }} />
            {p.chip}
          </span>
          {p.text.split(" ").map((w, k) => (
            <span key={k} className="lit-word">{w} </span>
          ))}
        </span>
      ))}
    </p>
  );
}
