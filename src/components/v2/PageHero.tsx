import type { ReactNode } from "react";
import { GrainGlow } from "@/components/ui/GrainGlow";

/**
 * The opening of an inner page: one big word set in the display face, rising
 * in letter by letter (the same signature as the home page name), with an
 * optional count tucked against it and a short line underneath.
 */
export function PageHero({ id, word, count, lead, aside }: { id: string; word: string; count?: number; lead: ReactNode; aside?: ReactNode }) {
  return (
    <section aria-labelledby={id} className="v2-glow relative isolate overflow-hidden">
      <GrainGlow x="88%" />
      <div className="container-page pb-12 pt-10 md:pb-16 md:pt-16">
      <div className="grid gap-8 md:grid-cols-[minmax(0,1fr)_auto] md:items-end">
        <h1 id={id} aria-label={word} className="relative font-display leading-[0.8] tracking-[-0.03em]">
          <span aria-hidden className="-mb-[0.1em] block overflow-hidden pb-[0.14em]">
            {word.split("").map((ch, i) => (
              <span
                key={i}
                className="v2-letter inline-block text-[clamp(5rem,22vw,16rem)] font-[800] [font-variation-settings:'wdth'_76,'opsz'_96]"
                style={{ ["--i" as string]: i }}
              >
                {ch}
              </span>
            ))}
            {count !== undefined && (
              <sup className="v2-rise ml-2 align-top font-display text-[clamp(1.25rem,3vw,2.5rem)] font-bold text-accent" style={{ ["--d" as string]: "0.7s", top: "0.4em" }}>
                {count}
              </sup>
            )}
          </span>
        </h1>
        {aside && <div className="v2-rise" style={{ ["--d" as string]: "0.8s" }}>{aside}</div>}
      </div>
      <div className="v2-rise mt-6 max-w-[40rem] text-[1.125rem] leading-relaxed text-muted md:text-[1.25rem]" style={{ ["--d" as string]: "0.6s" }}>
        {lead}
      </div>
      </div>
    </section>
  );
}
