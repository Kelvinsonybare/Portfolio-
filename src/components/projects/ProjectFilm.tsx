"use client";

import { useRef, useState } from "react";
import type { ProjectFilm as Film } from "@/lib/types";

/**
 * A brand film that never starts by itself: a still poster with a play button,
 * then native controls with sound once the visitor chooses to play it.
 */
export function ProjectFilm({ film, title, tint }: { film: Film; title: string; tint?: string }) {
  const ref = useRef<HTMLVideoElement>(null);
  const [started, setStarted] = useState(false);

  const play = () => {
    setStarted(true);
    const v = ref.current;
    if (v) {
      v.controls = true;
      void v.play().catch(() => {});
    }
  };

  return (
    <figure>
      <div
        className="relative flex justify-center overflow-hidden bg-surface px-4 py-8 md:py-12"
        style={tint ? { backgroundColor: `color-mix(in srgb, ${tint} 14%, var(--color-surface, #f2f0eb))` } : undefined}
      >
        <div className="relative w-full" style={{ maxWidth: `min(560px, calc(78vh * ${film.width / film.height}))` }}>
          <video
            ref={ref}
            src={film.src}
            poster={film.poster}
            width={film.width}
            height={film.height}
            preload="metadata"
            playsInline
            aria-label={`${title} brand film: ${film.description}`}
            className="block h-auto w-full rounded-[18px] shadow-[0_30px_60px_-30px_rgba(0,0,0,0.45)]"
          />
          {!started && (
            <button
              type="button"
              onClick={play}
              className="group absolute inset-0 flex items-end justify-center rounded-[18px] pb-[9%] focus-visible:outline-4 focus-visible:outline-offset-4"
              aria-label={`Play film · sound on: the ${title} brand film`}
            >
              <span className="flex items-center gap-3 rounded-full bg-[#111]/85 px-6 py-4 text-base font-medium text-white shadow-lg transition-transform group-hover:scale-105">
                <svg aria-hidden viewBox="0 0 24 24" className="size-5 fill-current"><path d="M8 5.5v13l10.5-6.5z" /></svg>
                Play film · sound on
              </span>
            </button>
          )}
        </div>
      </div>
      {film.caption && <figcaption className="label mt-3 text-muted">{film.caption}</figcaption>}
    </figure>
  );
}
