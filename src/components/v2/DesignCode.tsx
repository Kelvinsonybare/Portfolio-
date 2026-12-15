"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import { ChevronsLeftRight } from "lucide-react";

/**
 * One card, two ways: drag the handle to wipe between the rendered design and
 * the source file that draws it. A range input underneath does the work, so it
 * also answers to arrow keys and screen readers.
 */
export function DesignCode({ design, codeHtml, file }: { design: ReactNode; codeHtml: string; file: string }) {
  const [pos, setPos] = useState(50);
  const frame = useRef<HTMLDivElement>(null);
  const touched = useRef(false);

  // Nudge the handle once when the frame comes into view, so people see it moves.
  useEffect(() => {
    const el = frame.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let raf = 0;
    const io = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting || touched.current) return;
      io.disconnect();
      const start = performance.now();
      const run = (t: number) => {
        if (touched.current) return;
        const p = Math.min(1, (t - start) / 1800);
        setPos(50 + Math.sin(p * Math.PI * 2) * 14);
        if (p < 1) raf = requestAnimationFrame(run);
      };
      raf = requestAnimationFrame(run);
    }, { threshold: 0.6 });
    io.observe(el);
    return () => { io.disconnect(); cancelAnimationFrame(raf); };
  }, []);

  return (
    <div ref={frame} className="relative overflow-hidden rounded-[1.75rem] bg-ink md:rounded-[2.25rem]">
      {/* Code, full width underneath. */}
      <div className="flex h-[32rem] flex-col overflow-hidden md:h-[36rem]">
        <div className="flex items-center gap-2 border-b border-white/10 px-5 py-3 text-[0.8125rem] text-white/60">
          <span aria-hidden className="flex gap-1.5"><i className="size-2.5 rounded-full bg-[#ff5f57]" /><i className="size-2.5 rounded-full bg-[#febc2e]" /><i className="size-2.5 rounded-full bg-[#28c840]" /></span>
          <span className="ml-2 font-mono">{file}</span>
        </div>
        <pre className="v2-code my-auto mx-auto w-fit max-w-full overflow-hidden whitespace-pre-wrap break-all px-5 py-4 md:mx-0 md:w-auto md:pl-[53%] md:pr-8 font-mono text-[0.6875rem] leading-[1.55] text-[#c9d4df] md:text-[0.78rem]">
          <code dangerouslySetInnerHTML={{ __html: codeHtml }} />
        </pre>
      </div>
      {/* Design on top, clipped to the handle. */}
      <div
        aria-hidden
        inert
        className="absolute inset-0 flex items-center justify-center bg-[radial-gradient(circle_at_30%_20%,#4aa8f0,#0a6fc7_55%,#073f73)] p-6"
        style={{ clipPath: `inset(0 ${100 - pos}% 0 0)` }}
      >
        <span aria-hidden className="absolute inset-0 opacity-25 [background-image:radial-gradient(rgba(255,255,255,0.8)_1px,transparent_1.4px)] [background-size:16px_16px]" />
        <div className="relative flex w-full justify-center md:w-1/2 md:self-stretch md:items-center md:mr-auto">{design}</div>
      </div>
      <div aria-hidden className="pointer-events-none absolute inset-y-0 w-px bg-white" style={{ left: `${pos}%` }}>
        <span className="absolute left-1/2 top-1/2 flex size-12 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-danfo text-ink shadow-lg">
          <ChevronsLeftRight className="size-5" />
        </span>
      </div>
      <span aria-hidden className="pointer-events-none absolute bottom-4 left-4 rounded-full bg-white/90 px-3 py-1 text-[0.8125rem] font-medium text-ink">Design</span>
      <span aria-hidden className="pointer-events-none absolute bottom-4 right-4 rounded-full bg-white/10 px-3 py-1 text-[0.8125rem] font-medium text-white">Code</span>
      <label className="absolute inset-0 cursor-ew-resize">
        <span className="sr-only">Wipe between the design and its code</span>
        <input
          type="range"
          min={0}
          max={100}
          value={Math.round(pos)}
          onChange={(e) => { touched.current = true; setPos(Number(e.target.value)); }}
          onPointerDown={() => (touched.current = true)}
          className="v2-range size-full cursor-ew-resize opacity-0"
        />
      </label>
    </div>
  );
}
