"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";
import { loadGsap } from "@/lib/gsap";
import { cn } from "@/lib/utils";

export interface RowThumb {
  src: string;
  alt: string;
}

interface DisciplineRowsProps {
  disciplines: string[];
  thumbs: RowThumb[];
}

/**
 * Two oversized rows of disciplines, alternating sans and italic serif, with
 * project thumbnails between them. As the section scrolls through the
 * viewport the rows slide in opposite directions (GSAP ScrollTrigger, scrubbed).
 * Static under reduced motion. Thumbnails are decorative.
 */
export function DisciplineRows({ disciplines, thumbs }: DisciplineRowsProps) {
  const root = useRef<HTMLElement>(null);

  useEffect(() => {
    let ctx: { revert: () => void } | undefined;
    let cancelled = false;
    loadGsap().then((mod) => {
      if (!mod || cancelled || !root.current) return;
      const { gsap } = mod;
      ctx = gsap.context(() => {
        const rows = gsap.utils.toArray<HTMLElement>("[data-row]");
        rows.forEach((row, i) => {
          gsap.fromTo(
            row,
            { xPercent: i % 2 === 0 ? 0 : -28 },
            {
              xPercent: i % 2 === 0 ? -28 : 0,
              ease: "none",
              scrollTrigger: { trigger: root.current, start: "top bottom", end: "bottom top", scrub: 0.8 },
            },
          );
        });
      }, root);
    });
    return () => {
      cancelled = true;
      ctx?.revert();
    };
  }, []);

  const half = Math.ceil(disciplines.length / 2);
  const rows = [disciplines.slice(0, half), disciplines.slice(half)];

  return (
    <section ref={root} aria-label="Disciplines" className="overflow-hidden border-y border-line py-10 md:py-16">
      <h2 className="sr-only">Disciplines</h2>
      {rows.map((row, r) => {
        // Repeat so each row is always wider than the screen while it slides.
        const items = [...row, ...row];
        return (
          <ul
            key={r}
            data-row
            className={cn("flex w-max items-center gap-6 md:gap-10", r === 1 && "mt-6 md:mt-10", r === 1 && "-translate-x-[28%]")}
          >
            {items.map((word, i) => {
              const thumb = thumbs[(i + r * 3) % thumbs.length];
              return (
                <li key={i} aria-hidden={i >= row.length || undefined} className="flex items-center gap-6 md:gap-10">
                  <span className="whitespace-nowrap text-[clamp(2.5rem,1.5rem+4.5vw,6rem)] leading-none tracking-tight">
                    {(i + r) % 2 === 1 ? <em className="accent-serif">{word}</em> : <span className="font-medium">{word}</span>}
                  </span>
                  {thumb && (
                    <span className="relative block aspect-[4/3] h-[clamp(4rem,3rem+4vw,7.5rem)] shrink-0 overflow-hidden bg-surface">
                      <Image src={thumb.src} alt="" fill sizes="180px" className="object-cover" />
                    </span>
                  )}
                </li>
              );
            })}
          </ul>
        );
      })}
    </section>
  );
}
