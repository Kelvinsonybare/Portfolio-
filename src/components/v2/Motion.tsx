"use client";

import Image from "next/image";
import { useEffect, useRef, type ReactNode } from "react";

const reduced = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/** Calls `fn(progress)` as an element travels through the viewport (0 → 1). */
function useScrollProgress(ref: React.RefObject<HTMLElement | null>, fn: (p: number) => void, start = 0.85, end = 0.35) {
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (reduced()) { fn(1); return; }
    let raf = 0;
    const update = () => {
      raf = 0;
      const r = el.getBoundingClientRect();
      const vh = window.innerHeight;
      const from = vh * start;
      const to = vh * end - r.height;
      fn(Math.min(1, Math.max(0, (from - r.top) / (from - to))));
    };
    const on = () => { if (!raf) raf = requestAnimationFrame(update); };
    update();
    window.addEventListener("scroll", on, { passive: true });
    window.addEventListener("resize", on);
    return () => { window.removeEventListener("scroll", on); window.removeEventListener("resize", on); cancelAnimationFrame(raf); };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
}

/* ---------------- How I work: a line that fills as you read ---------------- */
const STICKERS: Record<number, { src: string; alt: string; side: "l" | "r" }> = {
  0: { src: "/images/kelvin-thumbs.webp", alt: "", side: "r" },
  4: { src: "/images/kelvin-ok.webp", alt: "", side: "l" },
  5: { src: "/images/kelvin-laptop.webp", alt: "", side: "r" },
};

export function ProcessLine({ steps }: { steps: { chip: string; text: string }[] }) {
  const box = useRef<HTMLOListElement>(null);
  const fill = useRef<HTMLSpanElement>(null);
  useScrollProgress(box, (p) => {
    if (fill.current) fill.current.style.transform = `scaleY(${p})`;
    box.current?.querySelectorAll<HTMLElement>("[data-step]").forEach((s, i, all) => {
      s.dataset.on = p >= (i + 0.35) / all.length ? "1" : "0";
    });
  }, 0.75, 0.55);
  return (
    <ol ref={box} className="relative mx-auto max-w-[56rem]">
      <span aria-hidden className="absolute bottom-6 left-[1.4rem] top-6 w-[3px] rounded-full bg-line md:left-1/2 md:-translate-x-1/2" />
      <span ref={fill} aria-hidden className="absolute bottom-6 left-[1.4rem] top-6 w-[3px] origin-top rounded-full bg-accent md:left-1/2 md:-translate-x-1/2" style={{ transform: "scaleY(0)" }} />
      {steps.map((s, i) => {
        const right = i % 2 === 1;
        const sticker = STICKERS[i];
        return (
          <li key={s.chip} data-step data-on="0" className="v2-step relative grid grid-cols-[2.8rem_1fr] gap-5 py-7 md:grid-cols-[1fr_4rem_1fr] md:gap-0 md:py-10">
            <span aria-hidden className="v2-dot relative z-10 flex size-11 items-center justify-center self-start rounded-full border-[3px] border-line bg-bg font-display text-[0.9375rem] font-bold md:col-start-2 md:mx-auto">
              {i + 1}
            </span>
            <div className={right ? "md:col-start-3 md:row-start-1 md:pl-8" : "md:col-start-1 md:row-start-1 md:pr-8 md:text-right"}>
              <h3 className="font-display text-[clamp(1.75rem,1.3rem+1.6vw,2.75rem)] font-bold leading-none tracking-[-0.03em]">{s.chip}</h3>
              <p className="mt-3 text-[1rem] leading-relaxed text-muted md:text-[1.0625rem]">{s.text}</p>
            </div>
            {sticker && (
              <Image
                src={sticker.src}
                alt={sticker.alt}
                width={418}
                height={414}
                sizes="9rem"
                className={`v2-sticker pointer-events-none absolute hidden w-36 md:block ${right ? "left-[6%]" : "right-[6%]"} top-1/2 -translate-y-1/2`}
              />
            )}
          </li>
        );
      })}
    </ol>
  );
}

/* ---------------- A quote whose words light up as you read ---------------- */
export function LitQuote({ text, children }: { text: string; children?: ReactNode }) {
  const box = useRef<HTMLDivElement>(null);
  const words = text.split(" ");
  useScrollProgress(box, (p) => {
    const lit = Math.round(p * words.length);
    box.current?.querySelectorAll<HTMLElement>("[data-w]").forEach((w, i) => (w.dataset.lit = i < lit ? "1" : "0"));
  }, 0.85, 0.4);
  return (
    <div ref={box}>
      <blockquote className="font-display text-[clamp(1.75rem,1.1rem+2.6vw,3.75rem)] font-semibold leading-[1.08] tracking-[-0.03em]">
        <p>
          {words.map((w, i) => (
            <span key={i} data-w data-lit="0" className="v2-word">{w} </span>
          ))}
        </p>
      </blockquote>
      {children}
    </div>
  );
}

/* ---------------- Buttons that lean toward the pointer ---------------- */
export function Magnetic({ children, className }: { children: ReactNode; className?: string }) {
  const el = useRef<HTMLSpanElement>(null);
  useEffect(() => {
    const n = el.current;
    if (!n || reduced()) return;
    const move = (e: PointerEvent) => {
      const r = n.getBoundingClientRect();
      const x = e.clientX - (r.left + r.width / 2);
      const y = e.clientY - (r.top + r.height / 2);
      n.style.transform = `translate(${x * 0.25}px, ${y * 0.35}px)`;
    };
    const leave = () => (n.style.transform = "");
    n.addEventListener("pointermove", move);
    n.addEventListener("pointerleave", leave);
    return () => { n.removeEventListener("pointermove", move); n.removeEventListener("pointerleave", leave); };
  }, []);
  return <span ref={el} className={`inline-block transition-transform duration-300 ease-out-expo ${className ?? ""}`}>{children}</span>;
}
