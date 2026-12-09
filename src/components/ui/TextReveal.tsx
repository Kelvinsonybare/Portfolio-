"use client";

import { useEffect, useRef, type ElementType } from "react";
import { loadGsap } from "@/lib/gsap";
import { cn } from "@/lib/utils";

interface TextRevealProps {
  text: string;
  as?: ElementType;
  className?: string;
  /** A phrase at the end of `text` to set in the italic serif accent. */
  emphasis?: string;
}

/**
 * Words fill in from faint to full as the paragraph scrolls through the
 * viewport (GSAP ScrollTrigger, scrubbed). Text is fully visible until GSAP
 * loads, and stays fully visible under reduced motion or without JS.
 */
export function TextReveal({ text, as: Tag = "p", className, emphasis }: TextRevealProps) {
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    let ctx: { revert: () => void } | undefined;
    let cancelled = false;
    loadGsap().then((mod) => {
      if (!mod || cancelled || !ref.current) return;
      const { gsap } = mod;
      ctx = gsap.context(() => {
        const words = ref.current!.querySelectorAll("[data-word]");
        const tween = gsap.fromTo(
          words,
          { opacity: 0.25 },
          {
            opacity: 1,
            ease: "none",
            stagger: 0.05,
            scrollTrigger: {
              trigger: ref.current,
              start: "top 85%",
              end: "bottom 45%",
              scrub: 0.6,
              // One-way: once fully revealed, the text stays at full strength.
              onLeave: (self) => {
                self.kill(false, true);
                tween.progress(1);
                gsap.set(words, { clearProps: "opacity" });
              },
            },
          },
        );
      }, ref);
    });
    return () => {
      cancelled = true;
      ctx?.revert();
    };
  }, []);

  const words = text.split(" ");
  const accentFrom = emphasis && text.endsWith(emphasis) ? words.length - emphasis.split(" ").length : words.length;
  return (
    <Tag ref={ref} className={cn(className)}>
      {words.map((w, i) => (
        <span key={i}>
          <span data-word className={i >= accentFrom ? "accent-serif text-accent" : undefined}>
            {w}
          </span>
          {i < words.length - 1 ? " " : null}
        </span>
      ))}
    </Tag>
  );
}
