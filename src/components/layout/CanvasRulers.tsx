"use client";

import { useEffect, useRef } from "react";

/**
 * Design-tool rulers down both edges of the page. The numbers are real page
 * offsets in pixels and move with the scroll; a small marker follows the
 * pointer, like the cursor guide in Figma. Decorative only.
 */
export function CanvasRulers() {
  const left = useRef<HTMLDivElement>(null);
  const right = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const strips = [left.current, right.current].filter(Boolean) as HTMLDivElement[];
    if (!strips.length) return;
    let raf = 0;
    const draw = () => {
      raf = 0;
      const y = window.scrollY;
      const h = window.innerHeight;
      const start = Math.floor(y / 100) * 100;
      for (const s of strips) {
        const nums = s.querySelector<HTMLDivElement>("[data-nums]")!;
        let html = "";
        for (let v = start; v < y + h + 100; v += 100) {
          html += `<span style="top:${v - y}px">${v}</span>`;
        }
        nums.innerHTML = html;
        s.style.setProperty("--off", `${-(y % 10)}px`);
      }
    };
    const onScroll = () => { if (!raf) raf = requestAnimationFrame(draw); };
    const onMove = (e: PointerEvent) => {
      for (const s of strips) {
        const m = s.querySelector<HTMLDivElement>("[data-mark]")!;
        m.style.transform = `translateY(${e.clientY}px)`;
        m.textContent = String(Math.round(window.scrollY + e.clientY));
        m.style.opacity = "1";
      }
    };
    draw();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    window.addEventListener("pointermove", onMove, { passive: true });
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      window.removeEventListener("pointermove", onMove);
    };
  }, []);

  return (
    <div aria-hidden className="pointer-events-none fixed inset-y-0 left-0 right-0 z-30 hidden xl:block">
      {[left, right].map((ref, i) => (
        <div key={i} ref={ref} className={`canvas-ruler ${i ? "right-0 border-l" : "left-0 border-r"}`}>
          <div data-nums className="canvas-ruler__nums" />
          <div data-mark className="canvas-ruler__mark" />
        </div>
      ))}
    </div>
  );
}

/** A horizontal ruler between sections, with pixel labels across the width. */
export function RulerDivider() {
  return (
    <div aria-hidden className="ruler-divider">
      <div className="ruler-divider__labels">
        {Array.from({ length: 15 }, (_, i) => (
          <span key={i}>{i * 100}</span>
        ))}
      </div>
    </div>
  );
}
