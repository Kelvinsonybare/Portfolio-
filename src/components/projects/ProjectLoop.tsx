"use client";

import { useEffect, useRef, useState } from "react";
import type { ProjectLoop as Loop } from "@/lib/types";

/**
 * A short, muted, looping clip that plays only while on screen. Visitors who
 * ask their device for reduced motion see the still frame and a play control.
 */
export function ProjectLoop({ loop }: { loop: Loop }) {
  const ref = useRef<HTMLVideoElement>(null);
  const [reduced, setReduced] = useState(false);

  useEffect(() => {
    const v = ref.current;
    if (!v) return;
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    setReduced(mq.matches);
    if (mq.matches) return;
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) void v.play().catch(() => {});
        else v.pause();
      },
      { threshold: 0.4 },
    );
    io.observe(v);
    return () => io.disconnect();
  }, []);

  return (
    <figure className="mx-auto w-full max-w-[880px]">
      <div className="overflow-hidden rounded-[14px] bg-surface">
        <video
          ref={ref}
          src={loop.src}
          poster={loop.poster}
          width={loop.width}
          height={loop.height}
          muted
          loop
          playsInline
          preload="metadata"
          controls={reduced}
          aria-label={loop.description}
          className="block h-auto w-full"
        />
      </div>
      {loop.caption && <figcaption className="label mt-3 text-muted">{loop.caption}</figcaption>}
    </figure>
  );
}
