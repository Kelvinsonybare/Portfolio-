"use client";

import { useEffect, useState } from "react";
import { Pause, Play, ChevronDown, Music2 } from "lucide-react";
import { useGospel } from "@/components/navigation/SoundToggle";
import { cn } from "@/lib/utils";

const KEY = "ks-player-min";

/**
 * A small floating player for the site's original gospel loop. Never
 * autoplays; the visitor presses play. It can fold down to a round button.
 */
export function MiniPlayer() {
  const { on, toggle } = useGospel();
  const [min, setMin] = useState(true);

  useEffect(() => {
    try { setMin(localStorage.getItem(KEY) !== "open"); } catch { /* private mode */ }
  }, []);
  const setFold = (v: boolean) => {
    setMin(v);
    try { localStorage.setItem(KEY, v ? "min" : "open"); } catch { /* ignore */ }
  };

  if (min)
    return (
      <div className="fixed bottom-4 right-4 z-40 md:bottom-6 md:right-6">
        <button
          type="button"
          onClick={() => setFold(false)}
          aria-label={on ? "Music playing. Open the player" : "Open the music player"}
          className="card-shadow flex size-12 items-center justify-center rounded-full bg-card text-fg transition-transform duration-300 hover:scale-105"
        >
          {on ? <span aria-hidden className="eq eq-on"><i /><i /><i /><i /></span> : <Music2 aria-hidden className="size-5" strokeWidth={1.75} />}
        </button>
      </div>
    );

  return (
    <div
      role="region"
      aria-label="Music player"
      className="card-shadow fixed bottom-4 right-4 z-40 flex items-center gap-3 rounded-full bg-card py-2 pl-2 pr-3 md:bottom-6 md:right-6"
    >
      <span aria-hidden className="flex size-9 items-center justify-center rounded-full bg-accent text-accent-fg">
        <Music2 className="size-4" strokeWidth={2} />
      </span>
      <span className="min-w-0 leading-tight">
        <span className="block text-[0.8125rem] font-medium text-fg">Gospel loop</span>
        <span className="block text-[0.75rem] text-muted">Original score for this site</span>
      </span>
      <span aria-hidden className={cn("eq ml-1", on && "eq-on")}><i /><i /><i /><i /></span>
      <button
        type="button"
        data-sound-toggle
        onClick={toggle}
        aria-pressed={on}
        aria-label={on ? "Pause the music" : "Play the music"}
        className="flex size-9 items-center justify-center rounded-full text-fg transition-colors hover:bg-surface"
      >
        {on ? <Pause aria-hidden className="size-4" fill="currentColor" /> : <Play aria-hidden className="size-4" fill="currentColor" />}
      </button>
      <button
        type="button"
        onClick={() => setFold(true)}
        aria-label="Fold the player away"
        className="flex size-8 items-center justify-center rounded-full text-muted transition-colors hover:bg-surface hover:text-fg"
      >
        <ChevronDown aria-hidden className="size-4" />
      </button>
    </div>
  );
}
