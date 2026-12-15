"use client";

import { useEffect, useState } from "react";
import { site } from "@/content/site";
import { cn } from "@/lib/utils";

const format = (d: Date) =>
  new Intl.DateTimeFormat("en-GB", {
    timeZone: site.clock.timeZone,
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
    hour12: false,
  }).format(d);

/**
 * "LAGOS · 21:54:13": Kelvin's local time, ticking every second, shown the
 * same for every visitor wherever they are. Renders a stable placeholder on
 * the server so hydration never mismatches; screen readers get a static label
 * rather than an announcement every second.
 */
export function LocalClock({ className }: { className?: string }) {
  const [time, setTime] = useState<string | null>(null);

  useEffect(() => {
    const tick = () => setTime(format(new Date()));
    tick();
    // Align ticks to the start of each second.
    let interval: ReturnType<typeof setInterval> | undefined;
    const timeout = setTimeout(() => {
      tick();
      interval = setInterval(tick, 1000);
    }, 1000 - (Date.now() % 1000));
    return () => {
      clearTimeout(timeout);
      if (interval) clearInterval(interval);
    };
  }, []);

  return (
    <span className={cn("label inline-flex items-center gap-2 text-muted", className)}>
      <span>{site.clock.city}</span>
      <span aria-hidden>·</span>
      <time aria-label={`Local time in ${site.clock.city}`} className="tabular-nums" suppressHydrationWarning>
        {/* Before the script runs (and for crawlers), show the time zone, not dashes. */}
        {time ?? "GMT+1"}
      </time>
    </span>
  );
}
