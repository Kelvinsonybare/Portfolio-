"use client";

import { useEffect, useRef } from "react";
import { marquee } from "@/content/site";
import { loadGsap } from "@/lib/gsap";

/**
 * Endless strip of disciplines. Starts as a pure-CSS loop; once GSAP loads it
 * takes over and reacts to scroll velocity: scrolling speeds the strip up and
 * scrolling back up reverses it, then it eases back to its resting pace.
 * The duplicated copy is hidden from assistive tech. Hover pauses it.
 */
export function Marquee() {
  const root = useRef<HTMLElement>(null);
  const track = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let cleanup = () => {};
    let cancelled = false;
    loadGsap().then((mod) => {
      if (!mod || cancelled || !root.current || !track.current) return;
      const { gsap, ScrollTrigger } = mod;
      root.current.dataset.gsap = "";
      const loop = gsap.to(track.current, { xPercent: -50, duration: 60, ease: "none", repeat: -1 });
      let direction = 1;
      const st = ScrollTrigger.create({
        onUpdate: (self) => {
          if (self.direction !== direction) direction = self.direction;
          const boost = 1 + Math.min(Math.abs(self.getVelocity()) / 220, 7);
          gsap.to(loop, { timeScale: direction * boost, duration: 0.25, overwrite: true });
          gsap.to(loop, { timeScale: direction, duration: 1.2, delay: 0.25, ease: "power2.out", overwrite: false });
        },
      });
      const el = root.current;
      const pause = () => gsap.to(loop, { timeScale: 0, duration: 0.5, overwrite: true });
      const resume = () => gsap.to(loop, { timeScale: direction, duration: 0.5, overwrite: true });
      el.addEventListener("mouseenter", pause);
      el.addEventListener("mouseleave", resume);
      cleanup = () => {
        st.kill();
        loop.kill();
        el.removeEventListener("mouseenter", pause);
        el.removeEventListener("mouseleave", resume);
        delete el.dataset.gsap;
      };
    });
    return () => {
      cancelled = true;
      cleanup();
    };
  }, []);

  const row = (hidden?: boolean) => (
    <ul aria-hidden={hidden || undefined} className="flex shrink-0 items-center">
      {marquee.map((item) => (
        <li key={item} className="flex items-center whitespace-nowrap">
          <span className="px-6 text-h3 font-medium tracking-tight md:px-10">{item}</span>
          <span aria-hidden className="size-1.5 rounded-full bg-accent" />
        </li>
      ))}
    </ul>
  );
  return (
    <section ref={root} aria-label="Disciplines" className="marquee overflow-hidden border-y border-line py-6 md:py-8">
      <div ref={track} className="marquee-track">
        {row()}
        {row(true)}
      </div>
    </section>
  );
}
