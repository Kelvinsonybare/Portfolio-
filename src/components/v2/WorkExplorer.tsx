"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useLayoutEffect, useMemo, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { ArrowUpRight, LayoutGrid, Rows3 } from "lucide-react";
import { cn } from "@/lib/utils";

export type ExplorerItem = {
  slug: string;
  title: string;
  line: string;
  year: string;
  categories: string[];
  groups: string[];
  cover?: { src: string; alt: string };
  tint: string;
};

export type ExplorerFilter = { id: string; label: string };

const VIEW_KEY = "ks-work-view";

/**
 * Every project, two ways. A filter bar with a sliding marker narrows the list
 * (and remembers the choice in the address, so it can be shared). "Covers"
 * shows image cards; "Index" shows a typographic list where the hovered
 * project's cover follows the pointer.
 */
export function WorkExplorer({ items, filters }: { items: ExplorerItem[]; filters: ExplorerFilter[] }) {
  const [filter, setFilter] = useState("all");
  const [view, setView] = useState<"covers" | "index">("covers");
  const [hover, setHover] = useState<ExplorerItem | null>(null);
  const [mounted, setMounted] = useState(false);
  const bar = useRef<HTMLDivElement>(null);
  const marker = useRef<HTMLSpanElement>(null);
  const preview = useRef<HTMLDivElement>(null);

  // Read the filter from the address and the view from the last visit.
  useEffect(() => {
    setMounted(true);
    const t = new URLSearchParams(window.location.search).get("type");
    if (t && filters.some((f) => f.id === t)) setFilter(t);
    try {
      const v = localStorage.getItem(VIEW_KEY);
      if (v === "index" || v === "covers") setView(v);
    } catch {}
  }, [filters]);

  const choose = (id: string) => {
    setFilter(id);
    const url = new URL(window.location.href);
    if (id === "all") url.searchParams.delete("type");
    else url.searchParams.set("type", id);
    window.history.replaceState(null, "", url);
  };
  const chooseView = (v: "covers" | "index") => {
    setView(v);
    try { localStorage.setItem(VIEW_KEY, v); } catch {}
  };

  // Slide the marker under the active filter.
  useLayoutEffect(() => {
    const b = bar.current;
    const m = marker.current;
    if (!b || !m) return;
    const place = () => {
      const btn = b.querySelector<HTMLButtonElement>(`[data-f="${filter}"]`);
      if (!btn) return;
      m.style.width = `${btn.offsetWidth}px`;
      m.style.transform = `translateX(${btn.offsetLeft}px)`;
    };
    place();
    window.addEventListener("resize", place);
    return () => window.removeEventListener("resize", place);
  }, [filter]);

  const list = useMemo(() => (filter === "all" ? items : items.filter((i) => i.groups.includes(filter))), [items, filter]);
  const count = (id: string) => (id === "all" ? items.length : items.filter((i) => i.groups.includes(id)).length);

  const follow = (e: React.PointerEvent) => {
    if (e.pointerType !== "mouse" || !preview.current) return;
    preview.current.style.transform = `translate3d(${e.clientX + 24}px, ${e.clientY - 120}px, 0)`;
  };

  return (
    <div>
      <div className="sticky top-16 z-30 -mx-2 mb-8 flex flex-wrap items-center justify-between gap-3 bg-bg/85 px-2 py-3 backdrop-blur-md md:top-20">
        <div ref={bar} role="group" aria-label="Filter projects" className="relative flex max-w-full gap-1 overflow-x-auto rounded-full bg-surface p-1 [scrollbar-width:none]">
          <span ref={marker} aria-hidden className="absolute bottom-1 left-0 top-1 rounded-full bg-fg transition-[transform,width] duration-500 ease-out-expo" />
          {filters.map((f) => {
            const on = f.id === filter;
            return (
              <button
                key={f.id}
                data-f={f.id}
                type="button"
                aria-pressed={on}
                onClick={() => choose(f.id)}
                className={cn("relative z-10 flex shrink-0 items-center gap-1.5 rounded-full px-4 py-2 text-[0.9375rem] font-medium transition-colors duration-300", on ? "text-bg" : "text-muted hover:text-fg")}
              >
                {f.label}
                <span className={cn("text-[0.75rem] tabular-nums", on ? "text-bg/70" : "text-muted")}>{count(f.id)}</span>
              </button>
            );
          })}
        </div>
        <div role="group" aria-label="View" className="flex gap-1 rounded-full bg-surface p-1">
          {([["covers", "Covers", LayoutGrid], ["index", "Index", Rows3]] as const).map(([v, label, Icon]) => (
            <button
              key={v}
              type="button"
              aria-pressed={view === v}
              onClick={() => chooseView(v)}
              className={cn("flex items-center gap-1.5 rounded-full px-3.5 py-2 text-[0.875rem] font-medium transition-colors", view === v ? "bg-card text-fg shadow-sm" : "text-muted hover:text-fg")}
            >
              <Icon aria-hidden className="size-4" />
              {label}
            </button>
          ))}
        </div>
      </div>

      <p className="sr-only" aria-live="polite">{`Showing ${list.length} ${list.length === 1 ? "project" : "projects"}`}</p>

      {view === "covers" ? (
        <ul key={filter} className="grid gap-x-6 gap-y-12 sm:grid-cols-2 xl:grid-cols-3">
          {list.map((p, i) => (
            <li key={p.slug} className="v2-in" style={{ ["--i" as string]: Math.min(i, 8) }}>
              <Link href={`/work/${p.slug}`} className="group block">
                <span className="relative block aspect-[4/3] overflow-hidden rounded-[1.5rem]" style={{ background: p.tint }}>
                  {p.cover && (
                    <Image src={p.cover.src} alt="" fill sizes="(min-width:1280px) 28rem, (min-width:640px) 45vw, 100vw" priority={i < 3} className="object-cover transition-transform duration-[1.2s] ease-out-expo group-hover:scale-[1.06]" />
                  )}
                  <span className="absolute inset-x-3 bottom-3 flex translate-y-3 items-center justify-between rounded-full bg-card/95 px-4 py-2.5 text-[0.875rem] font-medium opacity-0 backdrop-blur transition-[opacity,transform] duration-500 ease-out-expo group-hover:translate-y-0 group-hover:opacity-100 group-focus-visible:translate-y-0 group-focus-visible:opacity-100">
                    Open the case study
                    <ArrowUpRight aria-hidden className="size-4" />
                  </span>
                </span>
                <span className="mt-4 flex items-baseline justify-between gap-4">
                  <span className="font-display text-[1.5rem] font-bold leading-tight tracking-[-0.02em]">{p.title}</span>
                  <span className="shrink-0 text-[0.875rem] tabular-nums text-muted">{p.year}</span>
                </span>
                <span className="mt-1 block text-[0.9375rem] leading-snug text-muted">{p.line}</span>
              </Link>
            </li>
          ))}
        </ul>
      ) : (
        <ul key={filter} className="border-t border-line" onPointerMove={follow} onPointerLeave={() => setHover(null)}>
          {list.map((p, i) => (
            <li key={p.slug} className="v2-in border-b border-line" style={{ ["--i" as string]: Math.min(i, 10) }}>
              <Link
                href={`/work/${p.slug}`}
                onPointerEnter={(e) => e.pointerType === "mouse" && setHover(p)}
                className="group grid grid-cols-[1fr_auto] items-center gap-x-6 gap-y-1 py-5 md:grid-cols-[minmax(0,1fr)_16rem_4rem] md:py-6"
              >
                <span className="font-display text-[clamp(1.75rem,1.1rem+2.6vw,4rem)] font-[750] leading-none tracking-[-0.035em] transition-[transform,color] duration-500 ease-out-expo group-hover:translate-x-3 group-hover:text-accent [font-variation-settings:'wdth'_84]">
                  {p.title}
                </span>
                {p.cover && (
                  <span className="relative row-span-2 block size-16 overflow-hidden rounded-xl md:hidden" style={{ background: p.tint }}>
                    <Image src={p.cover.src} alt="" fill sizes="4rem" className="object-cover" />
                  </span>
                )}
                <span className="text-[0.9375rem] text-muted">{p.categories.slice(0, 2).join(", ")}</span>
                <span className="hidden text-right text-[0.9375rem] tabular-nums text-muted md:block">{p.year}</span>
              </Link>
            </li>
          ))}
        </ul>
      )}

      {mounted &&
        createPortal(
          <div ref={preview} aria-hidden className="pointer-events-none fixed left-0 top-0 z-40 hidden md:block">
            <div
              className="relative h-[15rem] w-[21rem] overflow-hidden rounded-[1.25rem] shadow-2xl transition-[opacity,scale,rotate] duration-300 ease-out-expo"
              style={{ opacity: view === "index" && hover ? 1 : 0, scale: view === "index" && hover ? "1" : "0.85", rotate: hover ? "-3deg" : "0deg", background: hover?.tint }}
            >
              {view === "index" && items.map((p) =>
                p.cover ? (
                  <Image key={p.slug} src={p.cover.src} alt="" fill sizes="21rem" className={cn("object-cover transition-opacity duration-300", hover?.slug === p.slug ? "opacity-100" : "opacity-0")} />
                ) : null,
              )}
            </div>
          </div>,
          document.body,
        )}
    </div>
  );
}
