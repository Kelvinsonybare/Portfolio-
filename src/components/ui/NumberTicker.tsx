"use client";

import { useEffect, useRef } from "react";
import { loadGsap } from "@/lib/gsap";

/**
 * Counts up to `value` the first time it scrolls into view (GSAP). Renders the
 * final number on the server, so it is correct without JS and for screen
 * readers; the count-up only plays when motion is allowed.
 */
export function NumberTicker({ value, suffix = "" }: { value: number; suffix?: string }) {
  const ref = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    let cancelled = false;
    let kill = () => {};
    loadGsap().then((mod) => {
      const el = ref.current;
      if (!mod || cancelled || !el) return;
      const { gsap, ScrollTrigger } = mod;
      const counter = { n: 0 };
      const st = ScrollTrigger.create({
        trigger: el,
        start: "top 90%",
        once: true,
        onEnter: () => {
          gsap.to(counter, {
            n: value,
            duration: 1.6,
            ease: "power3.out",
            onUpdate: () => {
              el.textContent = `${Math.round(counter.n)}${suffix}`;
            },
          });
        },
      });
      // Start from zero only if it hasn't been seen yet.
      if (el.getBoundingClientRect().top > window.innerHeight * 0.9) el.textContent = `0${suffix}`;
      kill = () => st.kill();
    });
    return () => {
      cancelled = true;
      kill();
    };
  }, [value, suffix]);

  return (
    <span ref={ref} className="tabular-nums">
      {value}
      {suffix}
    </span>
  );
}
