"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import type { ParcelHandle } from "@/lib/parcel-scene";

/**
 * Interactive 3D Movex parcel. Three.js loads only when the stage nears the
 * viewport; until then (and without WebGL) a still render stands in. Drag,
 * swipe or use the arrow keys to turn it.
 */
export function ParcelShowpiece() {
  const stage = useRef<HTMLDivElement>(null);
  const handle = useRef<ParcelHandle | null>(null);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const host = stage.current;
    if (!host) return;
    let disposed = false;
    let started = false;

    const supportsWebGL = (() => {
      try {
        const c = document.createElement("canvas");
        return !!(c.getContext("webgl2") || c.getContext("webgl"));
      } catch {
        return false;
      }
    })();
    if (!supportsWebGL) return;

    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting && !started) {
          started = true;
          const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
          import("@/lib/parcel-scene")
            .then(({ createParcel }) => createParcel(host, { reducedMotion, onReady: () => !disposed && setReady(true) }))
            .then((h) => {
              if (disposed) h.dispose();
              else handle.current = h;
            })
            .catch(() => {
              /* keep the still image */
            });
        }
        handle.current?.setActive(e.isIntersecting);
      },
      { rootMargin: "300px 0px" },
    );
    io.observe(host);
    return () => {
      disposed = true;
      io.disconnect();
      handle.current?.dispose();
      handle.current = null;
    };
  }, []);

  const onKey = (e: React.KeyboardEvent) => {
    const h = handle.current;
    if (!h) return;
    const map: Record<string, [number, number]> = {
      ArrowLeft: [-3, 0],
      ArrowRight: [3, 0],
      ArrowUp: [0, -2],
      ArrowDown: [0, 2],
    };
    const v = map[e.key];
    if (v) {
      e.preventDefault();
      h.nudge(v[0], v[1]);
    }
  };

  return (
    <figure className="mt-6">
      <div className="relative overflow-hidden rounded-[14px] bg-surface">
        <div className="pointer-events-none absolute inset-x-0 top-0 z-10 flex items-center justify-between p-4 md:p-6">
          <span className="label text-muted">3D · Interactive</span>
          <span className={`label text-muted transition-opacity ${ready ? "opacity-100" : "opacity-0"}`}>
            <span className="hidden sm:inline">Drag or use arrow keys</span>
            <span className="sm:hidden">Swipe to turn</span>
          </span>
        </div>
        <div
          ref={stage}
          role="img"
          aria-label="A 3D Movex parcel in Danfo Yellow with black branded tape, the Movex logo on the front and a shipping label from Yaba to Lekki on the side. Drag, or focus it and use the arrow keys, to turn it."
          tabIndex={0}
          onKeyDown={onKey}
          className="relative aspect-[4/3] w-full outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-inset sm:aspect-[16/9]"
        >
          <Image
            src="/images/projects/movex/parcel-3d.png"
            alt=""
            fill
            sizes="(min-width: 1408px) 1328px, 100vw"
            className={`object-contain transition-opacity duration-500 ${ready ? "opacity-0" : "opacity-100"}`}
          />
        </div>
      </div>
      <figcaption className="mt-3 text-sm text-muted">
        The brand as an object: the parcel, the tape and the shipping label, built in Three.js. The speed lines stretch as it spins.
      </figcaption>
    </figure>
  );
}
