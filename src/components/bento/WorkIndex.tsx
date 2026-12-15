"use client";

import Image from "next/image";
import Link from "next/link";
import { useMemo, useState } from "react";
import { ArrowUpRight, Moon, Sun } from "lucide-react";
import { cn } from "@/lib/utils";
import { setSiteTheme, useSiteTheme } from "@/components/navigation/ThemeToggle";

export type IndexRow = {
  slug: string;
  title: string;
  line: string;
  type: string;
  year: string;
  groups: string[];
  cover?: { src: string; alt: string };
  tint?: string;
};

const FILTERS = [
  { id: "all", label: "All" },
  { id: "product", label: "Product" },
  { id: "brand", label: "Brand" },
  { id: "web", label: "Websites" },
] as const;

/**
 * The hero's right cell: every project as a table, filterable, with a large
 * preview of whichever row is hovered or focused.
 */
export function WorkIndex({ rows }: { rows: IndexRow[] }) {
  const [filter, setFilter] = useState<(typeof FILTERS)[number]["id"]>("all");
  const list = useMemo(() => (filter === "all" ? rows : rows.filter((r) => r.groups.includes(filter))), [rows, filter]);
  const [active, setActive] = useState(rows[0]?.slug);
  const current = list.find((r) => r.slug === active) ?? list[0];
  const theme = useSiteTheme();

  return (
    <div className="flex h-full flex-col">
      <div className="px-5 pb-5 pt-5 md:px-7 md:pt-7">
        <p className="tiny text-muted">My work</p>
        <p className="mt-2 text-[clamp(1.5rem,1.1rem+1.5vw,2.25rem)] font-semibold leading-[1.1] tracking-[-0.035em]">
          Products people <span className="grad-word">trust</span>, designed with care and <span className="grad-word">built in code</span>.
        </p>
      </div>

      <div className="flex flex-wrap items-stretch justify-between gap-px border-y border-line bg-line">
        <div role="group" aria-label="Filter projects" className="flex flex-1 flex-wrap gap-px">
          {FILTERS.map((f) => {
            const count = f.id === "all" ? rows.length : rows.filter((r) => r.groups.includes(f.id)).length;
            const on = filter === f.id;
            return (
              <button
                key={f.id}
                type="button"
                aria-pressed={on}
                onClick={() => setFilter(f.id)}
                className={cn("flex items-center gap-1.5 px-4 py-2.5 text-[0.8125rem] font-medium transition-colors", on ? "bg-fg text-bg" : "bg-bg text-muted hover:text-fg")}
              >
                {f.label}
                <span className={cn("font-mono text-[0.6875rem]", on ? "text-bg/70" : "text-muted")}>{count}</span>
              </button>
            );
          })}
          <span className="flex-1 bg-bg" />
        </div>
        <div role="group" aria-label="Theme" className="hidden gap-px sm:flex">
          {(["dark", "light"] as const).map((t) => {
            const on = theme === t;
            const Icon = t === "dark" ? Moon : Sun;
            return (
              <button
                key={t}
                type="button"
                aria-pressed={on}
                onClick={(e) => setSiteTheme(t, e.currentTarget)}
                className={cn("flex items-center gap-1.5 px-4 py-2.5 text-[0.8125rem] font-medium capitalize transition-colors", on ? "bg-fg text-bg" : "bg-bg text-muted hover:text-fg")}
              >
                <Icon aria-hidden className="size-3.5" />
                {t}
              </button>
            );
          })}
        </div>
      </div>

      <div className="tiny grid grid-cols-[3rem_1fr_2.75rem] border-b border-line text-muted sm:grid-cols-[3rem_1fr_11rem_2.75rem]">
        <span className="px-3 py-2.5">No.</span>
        <span className="px-4 py-2.5">Selected work</span>
        <span className="hidden px-4 py-2.5 sm:block">Type</span>
        <span className="py-2.5 pr-3 text-right font-mono">{String(list.length).padStart(2, "0")}</span>
      </div>

      <ol className="max-h-[16.5rem] overflow-y-auto overscroll-contain [scrollbar-width:thin]" aria-label="Projects">
        {list.map((r, i) => {
          const on = current?.slug === r.slug;
          return (
            <li key={r.slug} className="border-b border-line last:border-b-0">
              <Link
                href={`/work/${r.slug}`}
                onMouseEnter={() => setActive(r.slug)}
                onFocus={() => setActive(r.slug)}
                className={cn("group grid grid-cols-[3rem_1fr_2.75rem] items-center transition-colors sm:grid-cols-[3rem_1fr_11rem_2.75rem]", on ? "bg-surface" : "hover:bg-surface/60")}
              >
                <span className={cn("px-3 py-3 font-mono text-[0.8125rem]", on ? "text-fg/75" : "text-muted")}>{String(i + 1).padStart(2, "0")}</span>
                <span className="min-w-0 px-4 py-3">
                  <span className="block truncate font-semibold tracking-tight">{r.title}</span>
                  <span className={cn("block truncate text-[0.8125rem]", on ? "text-fg/75" : "text-muted")}>{r.line}</span>
                </span>
                <span className={cn("hidden truncate px-4 py-3 text-[0.8125rem] sm:block", on ? "text-fg/75" : "text-muted")}>{r.type}</span>
                <span aria-hidden className={cn("flex justify-end pr-3 transition-colors", on ? "text-accent" : "text-muted")}>
                  <ArrowUpRight className="size-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                </span>
              </Link>
            </li>
          );
        })}
      </ol>

      <div aria-hidden className="relative min-h-[15rem] flex-1 overflow-hidden border-t border-line" style={{ background: current?.tint ?? "var(--surface)" }}>
        {list.map((r) =>
          r.cover ? (
            <Image
              key={r.slug}
              src={r.cover.src}
              alt=""
              fill
              sizes="(min-width:768px) 52rem, 100vw"
              loading={r.slug === list[0]?.slug ? "eager" : "lazy"}
              className={cn(
                "object-cover transition-[opacity,transform] duration-700 ease-out-expo",
                current?.slug === r.slug ? "scale-100 opacity-100" : "scale-[1.04] opacity-0",
              )}
            />
          ) : null,
        )}
        {current && (
          <span className="absolute bottom-3 left-3 rounded-full bg-black/70 px-3 py-1.5 text-[0.75rem] font-medium text-white backdrop-blur">
            {current.title} · {current.year}
          </span>
        )}
      </div>
    </div>
  );
}
