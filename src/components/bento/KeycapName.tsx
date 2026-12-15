"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { ArrowUpRight } from "lucide-react";
import { cn } from "@/lib/utils";

const LETTERS = ["K", "E", "L", "V", "I", "N"];

/**
 * Kelvin's name on six keycaps. They press on hover or tap, when the visitor
 * types those letters, and once in a ripple when the row first scrolls in.
 */
export function KeycapName() {
  const [down, setDown] = useState<Set<number>>(new Set());
  const row = useRef<HTMLDivElement>(null);

  const press = (i: number, ms = 160) => {
    setDown((d) => new Set(d).add(i));
    window.setTimeout(() => setDown((d) => { const n = new Set(d); n.delete(i); return n; }), ms);
  };

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const t = e.target as HTMLElement | null;
      if (e.metaKey || e.ctrlKey || e.altKey || (t && (t.tagName === "INPUT" || t.tagName === "TEXTAREA" || t.isContentEditable))) return;
      const i = LETTERS.indexOf(e.key.toUpperCase());
      if (i >= 0) press(i);
    };
    window.addEventListener("keydown", onKey);

    let io: IntersectionObserver | undefined;
    if (!window.matchMedia("(prefers-reduced-motion: reduce)").matches && row.current) {
      io = new IntersectionObserver(([e]) => {
        if (!e.isIntersecting) return;
        LETTERS.forEach((_, i) => window.setTimeout(() => press(i, 180), 250 + i * 110));
        io?.disconnect();
      }, { threshold: 0.6 });
      io.observe(row.current);
    }
    return () => { window.removeEventListener("keydown", onKey); io?.disconnect(); };
  }, []);

  return (
    <section aria-label="Kelvin" className="dotgrid overflow-hidden border-b border-line px-4 pb-16 pt-14 md:pb-24 md:pt-20">
      <div ref={row} role="img" aria-label="KELVIN, spelled on keyboard keys" className="flex items-end justify-center gap-[clamp(0.35rem,1.4vw,1rem)]">
        {LETTERS.map((l, i) => (
          <span
            key={l}
            onPointerEnter={(e) => e.pointerType === "mouse" && press(i)}
            onPointerDown={() => press(i, 220)}
            className={cn("keycap", i === 0 && "is-accent", down.has(i) && "is-down")}
          >
            {l}
          </span>
        ))}
      </div>
      <p className="mt-10 flex flex-wrap items-center justify-center gap-x-3 gap-y-2 text-center text-[1rem] text-muted">
        <span>Try typing my name.</span>
        <Link href="/contact" className="group inline-flex items-center gap-1 font-semibold text-fg">
          <span className="font-serif text-[1.5rem] italic text-accent">let&apos;s build!</span>
          <ArrowUpRight aria-hidden className="size-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
        </Link>
      </p>
    </section>
  );
}
