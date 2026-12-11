"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { cn } from "@/lib/utils";

const SRC = "/audio/gospel-loop.mp3"; // original gospel-style score, composed for this site
const KEY = "ks-sound";
const LEVEL = 0.32;

/**
 * Opt-in background music: an original gospel loop (organ, Rhodes, choir).
 * Off by default and never autoplays. Loops gaplessly through Web Audio,
 * fades in and out, pauses with the tab, and ducks out while any video or
 * audio with sound plays on the page. The choice is remembered; if it was on,
 * music resumes on the visitor's first tap or key press.
 */
export function useGospel() {
  const [on, setOn] = useState(false);
  const ctx = useRef<AudioContext | null>(null);
  const gain = useRef<GainNode | null>(null);
  const started = useRef(false);
  const ducked = useRef(false);

  const ramp = (to: number, secs: number) => {
    const c = ctx.current, g = gain.current;
    if (!c || !g) return;
    g.gain.cancelScheduledValues(c.currentTime);
    g.gain.setValueAtTime(g.gain.value, c.currentTime);
    g.gain.linearRampToValueAtTime(to, c.currentTime + secs);
  };

  const start = useCallback(async () => {
    try {
      if (!ctx.current) {
        const C = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
        ctx.current = new C();
        gain.current = ctx.current.createGain();
        gain.current.gain.value = 0;
        gain.current.connect(ctx.current.destination);
      }
      const c = ctx.current;
      await c.resume();
      if (!started.current) {
        started.current = true;
        const data = await (await fetch(SRC)).arrayBuffer();
        const buffer = await c.decodeAudioData(data);
        const src = c.createBufferSource();
        src.buffer = buffer;
        src.loop = true;
        src.connect(gain.current!);
        src.start();
      }
      ramp(ducked.current ? 0 : LEVEL, 1.6);
    } catch {
      setOn(false);
    }
  }, []);

  const stop = useCallback(() => {
    ramp(0, 0.6);
    const c = ctx.current;
    if (c) window.setTimeout(() => c.state === "running" && !onRef.current && c.suspend(), 700);
  }, []);

  const onRef = useRef(on);
  useEffect(() => { onRef.current = on; }, [on]);

  const toggle = () => {
    const next = !on;
    setOn(next);
    try { localStorage.setItem(KEY, next ? "on" : "off"); } catch { /* private mode */ }
    if (next) void start();
    else stop();
  };

  // Resume on the first gesture if the visitor left sound on last time.
  useEffect(() => {
    let wanted = false;
    try { wanted = localStorage.getItem(KEY) === "on"; } catch { /* ignore */ }
    if (!wanted) return;
    const go = (e: Event) => {
      // Let a click on the toggle itself handle the change.
      if ((e.target as HTMLElement | null)?.closest?.("[data-sound-toggle]")) return;
      setOn(true);
      void start();
      remove();
    };
    const remove = () => { window.removeEventListener("pointerdown", go); window.removeEventListener("keydown", go); };
    window.addEventListener("pointerdown", go, { once: false });
    window.addEventListener("keydown", go, { once: false });
    return remove;
  }, [start]);

  // Pause with the tab; step aside while other media with sound plays.
  useEffect(() => {
    const vis = () => {
      const c = ctx.current;
      if (!c || !onRef.current) return;
      if (document.hidden) void c.suspend(); else void c.resume();
    };
    const play = (e: Event) => {
      const m = e.target;
      if (m instanceof HTMLMediaElement && !m.muted && onRef.current) { ducked.current = true; ramp(0, 0.4); }
    };
    const pause = (e: Event) => {
      if (e.target instanceof HTMLMediaElement && ducked.current) { ducked.current = false; if (onRef.current) ramp(LEVEL, 1.2); }
    };
    document.addEventListener("visibilitychange", vis);
    document.addEventListener("play", play, true);
    document.addEventListener("pause", pause, true);
    document.addEventListener("ended", pause, true);
    return () => {
      document.removeEventListener("visibilitychange", vis);
      document.removeEventListener("play", play, true);
      document.removeEventListener("pause", pause, true);
      document.removeEventListener("ended", pause, true);
    };
  }, []);

  return { on, toggle };
}

export function SoundToggle({ className }: { className?: string }) {
  const { on, toggle } = useGospel();
  return (
    <button
      type="button"
      data-sound-toggle
      aria-pressed={on}
      onClick={toggle}
      title={on ? "Turn the gospel music off" : "Play gospel music (original score)"}
      className={cn("inline-flex h-11 items-center gap-2 rounded-full px-3 text-[0.9375rem] text-muted transition-colors hover:text-fg", on && "text-fg", className)}
    >
      <span aria-hidden className={cn("eq", on && "eq-on")}>
        <i /><i /><i /><i />
      </span>
      <span className="hidden md:inline">Sound</span>
      <span className="sr-only md:hidden">Sound</span>
    </button>
  );
}
