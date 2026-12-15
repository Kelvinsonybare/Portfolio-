"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef } from "react";
import { ArrowDown } from "lucide-react";
import { site } from "@/content/site";
import { LocalClock } from "@/components/ui/LocalClock";
import { GrainGlow } from "@/components/ui/GrainGlow";

const LINES = ["Kelvin", "Sonybare"];

/** What I'm hired for; supporting skills live on the About page. */
const POSITIONING = ["Product design", "UX/UI design", "Design engineering"];

/* Heavy and condensed at rest; light and wide under the cursor. */
const REST = { wght: 780, wdth: 78 };
const NEAR = { wght: 240, wdth: 100 };

/**
 * The name, set very large in a variable typeface. Each letter's weight and
 * width follow the pointer; when nobody is pointing, a slow wave runs through
 * it instead. Letters rise in once on load.
 */
export function Hero() {
  const root = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = root.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const letters = Array.from(el.querySelectorAll<HTMLSpanElement>("[data-letter]"));
    let centres: { x: number; y: number }[] = [];
    const measure = () => {
      centres = letters.map((l) => {
        const r = l.getBoundingClientRect();
        return { x: r.left + r.width / 2, y: r.top + r.height / 2 + window.scrollY };
      });
    };
    let pointer: { x: number; y: number } | null = null;
    let lastMove = 0;
    let raf = 0;
    let visible = true;
    const current = letters.map(() => 0);

    const frame = (t: number) => {
      raf = requestAnimationFrame(frame);
      if (!visible) return;
      const idle = !pointer || t - lastMove > 2500;
      letters.forEach((l, i) => {
        let target: number;
        if (!idle && pointer) {
          const c = centres[i];
          const d = Math.hypot(c.x - pointer.x, c.y - window.scrollY - pointer.y);
          target = Math.max(0, 1 - d / 320);
        } else {
          // A wave that walks through the name every few seconds.
          const phase = (t / 1000) * 1.4 - i * 0.45;
          target = Math.max(0, Math.sin(phase)) ** 6 * 0.85;
        }
        current[i] += (target - current[i]) * 0.12;
        const k = current[i];
        const wght = REST.wght + (NEAR.wght - REST.wght) * k;
        const wdth = REST.wdth + (NEAR.wdth - REST.wdth) * k;
        l.style.fontVariationSettings = `"wght" ${wght.toFixed(0)}, "wdth" ${wdth.toFixed(1)}, "opsz" 96`;
      });
    };

    const onMove = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      pointer = { x: e.clientX, y: e.clientY };
      lastMove = performance.now();
    };
    const onLeave = () => (pointer = null);
    const io = new IntersectionObserver(([e]) => (visible = e.isIntersecting));
    io.observe(el);
    // Measure after the rise-in animation has placed the letters.
    const t0 = window.setTimeout(measure, 1400);
    measure();
    window.addEventListener("resize", measure);
    el.addEventListener("pointermove", onMove);
    el.addEventListener("pointerleave", onLeave);
    raf = requestAnimationFrame(frame);
    return () => {
      cancelAnimationFrame(raf);
      window.clearTimeout(t0);
      io.disconnect();
      window.removeEventListener("resize", measure);
      el.removeEventListener("pointermove", onMove);
      el.removeEventListener("pointerleave", onLeave);
    };
  }, []);

  let n = 0;
  return (
    <section ref={root} aria-labelledby="hero-name" className="v2-hero v2-glow relative isolate overflow-hidden">
      <GrainGlow x="86%" />
      <div className="container-page flex flex-col pb-10 pt-6 md:min-h-[calc(100svh-5rem)] md:pb-10">
        <div className="v2-rise flex flex-wrap items-center gap-x-4 gap-y-2 text-[0.9375rem]" style={{ ["--d" as string]: "0.9s" }}>
          <p className="inline-flex items-center gap-2 rounded-full bg-card px-3.5 py-1.5 shadow-[0_1px_0_var(--line)]">
            <span aria-hidden className="relative flex size-2">
              <span className="absolute inset-0 animate-ping rounded-full bg-[#16a34a] opacity-60 motion-reduce:animate-none" />
              <span className="relative size-2 rounded-full bg-[#16a34a]" />
            </span>
            Open to product design roles
          </p>
          <LocalClock />
        </div>

        <h1 id="hero-name" aria-label={`${site.name}, ${site.role}`} className="relative mt-20 select-none md:mt-auto font-display leading-[0.8] tracking-[-0.02em] text-fg">
          {LINES.map((line, li) => (
            <span key={line} aria-hidden className={li === 1 ? "block pl-[8vw] md:pl-[16vw]" : "block"}>
              <span className="-mb-[0.1em] block overflow-hidden pb-[0.16em]">
                {line.split("").map((ch) => {
                  const i = n++;
                  return (
                    <span
                      key={i}
                      data-letter
                      className="v2-letter inline-block text-[clamp(4.75rem,23vw,19rem)] md:text-[clamp(4.75rem,19vw,19rem)]"
                      style={{ ["--i" as string]: i, fontVariationSettings: `"wght" ${REST.wght}, "wdth" ${REST.wdth}, "opsz" 96` }}
                    >
                      {ch}
                    </span>
                  );
                })}
              </span>
            </span>
          ))}

          {/* The avatar leans in from the right of the first line. */}
          <span className="v2-pop absolute right-0 top-[-16%] hidden w-[clamp(9rem,18vw,17rem)] md:block" style={{ ["--d" as string]: "1.1s" }}>
            <Image src="/images/kelvin-avatar.webp" alt="" width={817} height={900} priority sizes="17rem" className="v2-float h-auto w-full drop-shadow-[0_28px_40px_rgba(13,27,42,0.35)]" />
            <span className="absolute -left-[62%] top-[18%] max-w-[15rem] rounded-[1.25rem] rounded-br-md bg-fg px-4 py-3 font-sans text-[0.9375rem] font-normal leading-snug tracking-normal text-bg shadow-xl">
              I design products people trust, and build them too.
            </span>
          </span>
        </h1>

        <div className="mt-8 grid gap-6 md:mt-10 md:grid-cols-[minmax(0,40rem)_1fr] md:items-end">
          <div className="v2-rise flex items-start gap-4" style={{ ["--d" as string]: "1s" }}>
            <Image src="/images/kelvin-avatar.webp" alt="" width={817} height={900} sizes="4rem" className="h-auto w-16 shrink-0 md:hidden" />
            <div>
              <p className="font-display text-[clamp(1.375rem,1.1rem+1vw,2rem)] font-bold leading-[1.1] tracking-[-0.03em] text-fg">
                I turn complex problems into thoughtful digital products.
              </p>
              <p className="mt-3 text-[1.0625rem] leading-relaxed text-muted md:text-[1.125rem]">
                {site.role} in Lagos. I work across product strategy, UX, interface design, brand systems and front-end development to help businesses bring useful digital experiences to life.
              </p>
              <ul aria-label="What I do" className="mt-4 flex flex-wrap gap-2">
                {POSITIONING.map((p) => (
                  <li key={p} className="rounded-full border border-line-strong bg-card px-3.5 py-1.5 text-[0.875rem] font-medium">{p}</li>
                ))}
              </ul>
            </div>
          </div>
          <div className="v2-rise flex flex-wrap gap-2 md:justify-end" style={{ ["--d" as string]: "1.1s" }}>
            <a href="#work" className="v2-btn bg-fg text-bg">
              View my work <ArrowDown aria-hidden className="size-4" />
            </a>
            <Link href="/contact" className="v2-btn border border-line-strong bg-card text-fg">
              Let&apos;s work together
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
