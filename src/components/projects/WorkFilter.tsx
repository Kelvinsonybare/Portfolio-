"use client";

import { useEffect, useMemo, useState, type ReactNode } from "react";
import type { ProjectCategory } from "@/lib/types";
import { cn } from "@/lib/utils";

interface FilterableItem {
  slug: string;
  categories: ProjectCategory[];
  node: ReactNode;
}

interface WorkFilterProps {
  categories: ProjectCategory[];
  items: FilterableItem[];
}

const ALL = "All";

function toParam(c: string) {
  return c.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");
}

/**
 * Client-side category filter. Cards are rendered on the server and passed in
 * as nodes, so this component only toggles visibility. The selection is kept
 * in ?category= so filtered views can be shared, without a page reload.
 */
export function WorkFilter({ categories, items }: WorkFilterProps) {
  const [active, setActive] = useState<string>(ALL);

  useEffect(() => {
    const param = new URLSearchParams(window.location.search).get("category");
    const match = categories.find((c) => toParam(c) === param);
    if (match) setActive(match);
  }, [categories]);

  const select = (c: string) => {
    setActive(c);
    const url = new URL(window.location.href);
    if (c === ALL) url.searchParams.delete("category");
    else url.searchParams.set("category", toParam(c));
    window.history.replaceState(null, "", url);
  };

  const visible = useMemo(
    () => (active === ALL ? items : items.filter((i) => i.categories.includes(active as ProjectCategory))),
    [active, items],
  );

  const counts = useMemo(() => {
    const map = new Map<string, number>([[ALL, items.length]]);
    for (const c of categories) map.set(c, items.filter((i) => i.categories.includes(c)).length);
    return map;
  }, [categories, items]);

  return (
    <div>
      <div role="group" aria-label="Filter projects by category" className="-mx-1 mb-10 flex flex-wrap gap-2 md:mb-14">
        {[ALL, ...categories].map((c) => {
          const isActive = c === active;
          return (
            <button
              key={c}
              type="button"
              aria-pressed={isActive}
              onClick={() => select(c)}
              className={cn(
                "inline-flex min-h-11 items-center gap-2 rounded-full border px-4 text-sm transition-colors duration-300",
                isActive ? "border-fg bg-fg text-bg" : "border-line-strong text-fg hover:border-fg",
              )}
            >
              {c}
              <span className={cn("font-mono text-xs", isActive ? "opacity-70" : "text-muted")}>{counts.get(c)}</span>
            </button>
          );
        })}
      </div>

      <p aria-live="polite" className="sr-only">
        Showing {visible.length} {visible.length === 1 ? "project" : "projects"}
        {active !== ALL ? ` in ${active}` : ""}.
      </p>

      <ul className="grid gap-x-8 gap-y-16 md:grid-cols-2 md:gap-y-24">
        {items.map((item) => {
          const shown = visible.includes(item);
          return (
            <li key={item.slug} hidden={!shown} className="page-transition">
              {item.node}
            </li>
          );
        })}
      </ul>

      {visible.length === 0 && <p className="text-muted">No projects in this category yet.</p>}
    </div>
  );
}
