"use client";

import Image from "next/image";
import Link from "next/link";
import { useCallback, useEffect, useRef, useState } from "react";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { cn } from "@/lib/utils";

export interface CarouselItem {
  slug: string;
  title: string;
  subtitle?: string;
  categories: string[];
  year?: string;
  cover?: { src: string; alt: string };
  tint?: string;
}

/**
 * Selected work as a horizontal, snap-scrolling strip of large covers. Swipe
 * or scroll on touch; buttons, arrow keys and the progress dots elsewhere.
 */
export function WorkCarousel({ items }: { items: CarouselItem[] }) {
  const track = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);

  const cards = () => Array.from(track.current?.querySelectorAll<HTMLElement>("[data-card]") ?? []);

  const go = useCallback((i: number) => {
    const el = cards()[Math.max(0, Math.min(items.length - 1, i))];
    const t = track.current;
    if (!el || !t) return;
    t.scrollTo({ left: el.offsetLeft - (t.clientWidth - el.clientWidth) / 2, behavior: "smooth" });
  }, [items.length]);

  useEffect(() => {
    const t = track.current;
    if (!t) return;
    const onScroll = () => {
      const mid = t.scrollLeft + t.clientWidth / 2;
      let best = 0, bestD = Infinity;
      cards().forEach((c, i) => {
        const d = Math.abs(c.offsetLeft + c.clientWidth / 2 - mid);
        if (d < bestD) { bestD = d; best = i; }
      });
      setActive(best);
    };
    onScroll();
    t.addEventListener("scroll", onScroll, { passive: true });
    return () => t.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <div>
      <div
        ref={track}
        tabIndex={0}
        role="region"
        aria-roledescription="carousel"
        aria-label="Project carousel"
        onKeyDown={(e) => {
          if (e.key === "ArrowRight") { e.preventDefault(); go(active + 1); }
          if (e.key === "ArrowLeft") { e.preventDefault(); go(active - 1); }
        }}
        className="flex snap-x snap-mandatory gap-4 overflow-x-auto scroll-smooth px-[max(1rem,calc(50vw-26rem))] pb-2 [scrollbar-width:none] focus-visible:outline-none md:gap-6 [&::-webkit-scrollbar]:hidden"
      >
        {items.map((p, i) => (
          <Link
            key={p.slug}
            href={`/work/${p.slug}`}
            data-card
            aria-label={`${p.title}. ${p.subtitle ?? ""}`}
            className={cn(
              "group relative block w-[86vw] shrink-0 snap-center overflow-hidden rounded-[1.75rem] bg-surface transition-[transform,opacity] duration-700 ease-out-expo sm:w-[44rem] md:w-[52rem]",
              i === active ? "scale-100 opacity-100" : "scale-[0.94] md:opacity-70",
            )}
            style={{ background: p.tint }}
          >
            <span className="relative block aspect-[16/10]">
              {p.cover && (
                <Image src={p.cover.src} alt={p.cover.alt} fill sizes="(min-width: 768px) 52rem, 86vw" className="object-cover transition-transform duration-1000 ease-out-expo group-hover:scale-[1.03]" />
              )}
              <span aria-hidden className="absolute inset-x-0 bottom-0 hidden h-1/2 bg-gradient-to-t from-black/70 to-transparent md:block" />
            </span>
            <span className="flex items-end justify-between gap-4 bg-card p-5 text-fg md:absolute md:inset-x-0 md:bottom-0 md:bg-transparent md:p-7 md:text-white">
              <span>
                <span className="block text-[1.375rem] font-medium tracking-tight md:text-[1.75rem]">{p.title}</span>
                <span className="mt-1 block text-[0.875rem] text-muted md:text-white/80">{p.categories.slice(0, 3).join(" · ")}</span>
              </span>
              <span aria-hidden className="flex size-11 shrink-0 items-center justify-center rounded-full bg-surface transition-colors duration-300 group-hover:bg-accent group-hover:text-accent-fg md:bg-white/15 md:backdrop-blur md:group-hover:bg-white md:group-hover:text-black">
                <ArrowRight className="size-5 -rotate-45" />
              </span>
            </span>
          </Link>
        ))}
      </div>

      <div className="mt-8 flex items-center justify-center gap-3">
        <div className="flex h-11 items-center gap-1.5 rounded-full bg-card px-4 card-shadow" aria-hidden>
          {items.map((_, i) => (
            <span key={i} className={cn("h-1.5 rounded-full transition-all duration-500", i === active ? "w-8 bg-accent" : "w-1.5 bg-line-strong")} />
          ))}
        </div>
        <button type="button" onClick={() => go(active - 1)} disabled={active === 0} aria-label="Previous project" className="flex size-11 items-center justify-center rounded-full bg-card card-shadow transition-opacity disabled:opacity-40">
          <ArrowLeft aria-hidden className="size-4" />
        </button>
        <button type="button" onClick={() => go(active + 1)} disabled={active === items.length - 1} aria-label="Next project" className="flex size-11 items-center justify-center rounded-full bg-card card-shadow transition-opacity disabled:opacity-40">
          <ArrowRight aria-hidden className="size-4" />
        </button>
        <p className="sr-only" aria-live="polite">{`Project ${active + 1} of ${items.length}: ${items[active]?.title}`}</p>
      </div>
    </div>
  );
}
