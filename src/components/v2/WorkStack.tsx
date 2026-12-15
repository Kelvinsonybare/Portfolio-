"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { ArrowUpRight } from "lucide-react";

export type StackItem = {
  slug: string;
  title: string;
  subtitle?: string;
  role: string;
  year: string;
  categories: string[];
  tint: string;
  status?: string;
  results: { value: string; label: string; kind?: string }[];
  cover?: { src: string; alt: string };
  film?: { src: string; poster: string };
};

/** Pick ink or white for text on a project's own colour. */
function inkFor(hex: string) {
  const n = parseInt(hex.replace("#", ""), 16);
  const [r, g, b] = [(n >> 16) & 255, (n >> 8) & 255, n & 255].map((v) => {
    const c = v / 255;
    return c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4;
  });
  const L = 0.2126 * r + 0.7152 * g + 0.0722 * b;
  return L > 0.3 ? { fg: "#0d1b2a", muted: "rgba(13,27,42,0.78)", rule: "rgba(13,27,42,0.2)" } : { fg: "#ffffff", muted: "rgba(255,255,255,0.8)", rule: "rgba(255,255,255,0.22)" };
}

function Media({ item, eager, active }: { item: StackItem; eager: boolean; active: boolean }) {
  const video = useRef<HTMLVideoElement>(null);
  // The logo film plays over the cover while the pointer is on it.
  useEffect(() => {
    const v = video.current;
    if (!v) return;
    if (active && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      v.currentTime = 0;
      v.play().catch(() => {});
    } else v.pause();
  }, [active]);
  return (
    <>
      {item.cover && (
        <Image src={item.cover.src} alt="" fill priority={eager} sizes="(min-width:768px) 56vw, 100vw" className="object-cover transition-transform duration-[1.2s] ease-out-expo group-hover:scale-[1.04]" />
      )}
      {item.film && (
        <video
          ref={video}
          muted
          playsInline
          preload="none"
          poster={item.film.poster}
          className={`absolute inset-0 hidden size-full object-contain transition-opacity duration-500 md:block ${active ? "opacity-100" : "opacity-0"}`}
          style={{ background: item.tint }}
        >
          <source src={item.film.src} type="video/mp4" />
        </video>
      )}
    </>
  );
}

/**
 * Selected case studies as a deck: each card sticks near the top and the next
 * one slides over it, while the one underneath sinks back a little.
 */
export function WorkStack({ items }: { items: StackItem[] }) {
  const list = useRef<HTMLOListElement>(null);
  const bubble = useRef<HTMLDivElement>(null);
  const [hovering, setHovering] = useState<string | null>(null);
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);

  useEffect(() => {
    const el = list.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const cards = Array.from(el.querySelectorAll<HTMLElement>("[data-card]"));
    let raf = 0;
    const update = () => {
      raf = 0;
      cards.forEach((card, i) => {
        const next = cards[i + 1];
        if (!next) return;
        const a = card.getBoundingClientRect();
        const b = next.getBoundingClientRect();
        // 0 while the next card is a full card-height away, 1 once it covers this one.
        const p = Math.min(1, Math.max(0, 1 - (b.top - a.top) / a.height));
        card.style.transform = `scale(${1 - p * 0.06})`;
        card.style.filter = p > 0.01 ? `brightness(${1 - p * 0.35})` : "";
      });
    };
    const onScroll = () => { if (!raf) raf = requestAnimationFrame(update); };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => { window.removeEventListener("scroll", onScroll); window.removeEventListener("resize", onScroll); cancelAnimationFrame(raf); };
  }, []);

  const moveBubble = (e: React.PointerEvent) => {
    if (e.pointerType !== "mouse" || !bubble.current) return;
    bubble.current.style.transform = `translate3d(${e.clientX}px, ${e.clientY}px, 0)`;
  };

  return (
    <>
      <ol ref={list} className="relative">
        {items.map((it, i) => {
          const ink = inkFor(it.tint);
          return (
            <li key={it.slug} className="sticky mb-6 md:mb-10" style={{ top: `calc(4.75rem + ${i * 0.85}rem)` }}>
              <article
                data-card
                className="grid origin-top overflow-hidden rounded-[1.75rem] shadow-[0_30px_60px_-30px_rgba(13,27,42,0.55)] will-change-transform md:min-h-[min(40rem,calc(100svh-8rem))] md:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] md:rounded-[2.25rem]"
                style={{ background: it.tint, color: ink.fg }}
              >
                <div className="order-2 flex flex-col gap-6 p-6 md:order-1 md:p-10">
                  <p className="flex flex-wrap items-center gap-x-3 gap-y-1 text-[0.875rem]" style={{ color: ink.muted }}>
                    <span className="font-display text-[1rem] font-semibold" style={{ color: ink.fg }}>{String(i + 1).padStart(2, "0")}/{String(items.length).padStart(2, "0")}</span>
                    <span>{it.year}</span>
                    {it.status && (
                      <span className="rounded-full px-2.5 py-0.5 text-[0.8125rem] font-medium" style={{ background: ink.rule, color: ink.fg }}>{it.status}</span>
                    )}
                  </p>
                  <div>
                    <h3 className="font-display text-[clamp(2.5rem,1.6rem+3.6vw,5rem)] font-[750] leading-[0.92] tracking-[-0.035em] [font-variation-settings:'wdth'_85]">{it.title}</h3>
                    {it.subtitle && <p className="mt-3 max-w-[28rem] text-[1.0625rem] leading-snug md:text-[1.1875rem]" style={{ color: ink.muted }}>{it.subtitle}</p>}
                  </div>
                  {it.results.length > 0 && (
                    <dl className="mt-auto grid grid-cols-2 gap-x-6 gap-y-4 border-t pt-5 sm:grid-cols-3" style={{ borderColor: ink.rule }}>
                      {it.results.slice(0, 3).map((r) => (
                        <div key={r.label} className="flex flex-col-reverse gap-1">
                          <dt className="text-[0.8125rem] leading-snug" style={{ color: ink.muted }}>
                            {r.kind && <span className="mb-1 block text-[0.75rem] font-semibold" style={{ color: ink.fg }}>{r.kind}</span>}
                            {r.label}
                          </dt>
                          <dd className="font-display text-[clamp(1.5rem,1.2rem+1vw,2.25rem)] font-bold leading-none tracking-[-0.03em]">{r.value}</dd>
                        </div>
                      ))}
                    </dl>
                  )}
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <p className="max-w-[18rem] text-[0.8125rem] leading-snug" style={{ color: ink.muted }}>{it.role}</p>
                    <Link href={`/work/${it.slug}`} className="group/link inline-flex h-11 items-center gap-2 rounded-full px-5 text-[0.9375rem] font-medium transition-transform hover:scale-[1.03]" style={{ background: ink.fg, color: it.tint }}>
                      Read the case study
                      <ArrowUpRight aria-hidden className="size-4 transition-transform group-hover/link:-translate-y-0.5 group-hover/link:translate-x-0.5" />
                      <span className="sr-only">: {it.title}</span>
                    </Link>
                  </div>
                </div>
                <Link
                  href={`/work/${it.slug}`}
                  tabIndex={-1}
                  aria-hidden
                  onPointerEnter={() => setHovering(it.slug)}
                  onPointerLeave={() => setHovering(null)}
                  onPointerMove={moveBubble}
                  className="group relative order-1 block aspect-[16/10] overflow-hidden md:order-2 md:aspect-auto md:cursor-none"
                >
                  <Media item={it} eager={i === 0} active={hovering === it.slug} />
                </Link>
              </article>
            </li>
          );
        })}
      </ol>
      {mounted && createPortal(
      <div
        ref={bubble}
        aria-hidden
        className="pointer-events-none fixed left-0 top-0 z-50 hidden md:block"
      >
        <span
          className="flex size-24 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-danfo text-[0.875rem] font-semibold text-ink transition-[scale,opacity] duration-300 ease-out-expo"
          style={{ scale: hovering ? "1" : "0.2", opacity: hovering ? 1 : 0 }}
        >
          {items.find((x) => x.slug === hovering)?.film ? "Playing" : "View"}
        </span>
      </div>,
        document.body,
      )}
    </>
  );
}
