"use client";

import { useEffect, useRef } from "react";

/**
 * A silent looping clip that plays only while on screen. With reduced motion
 * it stays on its still frame (no controls: it sits inside a link).
 */
export function ReelClip({ src, poster, description, start = 0 }: { src: string; poster: string; description: string; start?: number }) {
  const ref = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const v = ref.current;
    if (!v || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    // Loop by hand from `start`, so each pass opens on a frame with the logo already forming.
    const restart = () => { v.currentTime = start; void v.play().catch(() => {}); };
    const onMeta = () => { if (v.currentTime < start) v.currentTime = start; };
    v.addEventListener("ended", restart);
    v.addEventListener("loadedmetadata", onMeta);
    const io = new IntersectionObserver(([e]) => (e.isIntersecting ? void v.play().catch(() => {}) : v.pause()), { threshold: 0.35 });
    io.observe(v);
    return () => { io.disconnect(); v.removeEventListener("ended", restart); v.removeEventListener("loadedmetadata", onMeta); };
  }, [start]);

  return (
    <div className="overflow-hidden rounded-[14px] bg-surface">
      <video
        ref={ref}
        src={src}
        poster={poster}
        width={1920}
        height={1080}
        muted
        playsInline
        preload="metadata"
        aria-label={description}
        className="block aspect-video h-auto w-full transition-transform duration-500 group-hover:scale-[1.015]"
      />
    </div>
  );
}
