"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { Command, Search } from "lucide-react";
import { cn } from "@/lib/utils";

const PROMPT = "Tools I work with";

/**
 * A command-palette search over Kelvin's tools. While idle it types its own
 * prompt; ⌘K / Ctrl K (or "/") focuses it from anywhere on the page.
 */
export function ToolsPalette({ groups }: { groups: { label: string; tools: string[] }[] }) {
  const [q, setQ] = useState("");
  const [focused, setFocused] = useState(false);
  const [typed, setTyped] = useState(PROMPT);
  const input = useRef<HTMLInputElement>(null);
  const box = useRef<HTMLDivElement>(null);

  // Type the prompt out, pause, erase, repeat, but only while on screen.
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let i = 0;
    let dir = 1;
    let timer = 0;
    let visible = false;
    const step = () => {
      if (!visible) return;
      i += dir;
      setTyped(PROMPT.slice(0, i));
      let wait = dir > 0 ? 70 : 30;
      if (i >= PROMPT.length) { dir = -1; wait = 2400; }
      if (i <= 0) { dir = 1; wait = 500; }
      timer = window.setTimeout(step, wait);
    };
    const io = new IntersectionObserver(([e]) => {
      const was = visible;
      visible = e.isIntersecting;
      if (visible && !was) { i = 0; dir = 1; step(); }
      if (!visible) window.clearTimeout(timer);
    });
    if (box.current) io.observe(box.current);
    return () => { io.disconnect(); window.clearTimeout(timer); };
  }, []);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const t = e.target as HTMLElement | null;
      const typing = t && (t.tagName === "INPUT" || t.tagName === "TEXTAREA" || t.isContentEditable);
      if ((e.key.toLowerCase() === "k" && (e.metaKey || e.ctrlKey)) || (e.key === "/" && !typing)) {
        e.preventDefault();
        input.current?.focus();
        input.current?.scrollIntoView({ block: "center", behavior: "smooth" });
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  const results = useMemo(() => {
    const term = q.trim().toLowerCase();
    return groups
      .map((g) => ({ ...g, tools: term ? g.tools.filter((t) => t.toLowerCase().includes(term) || g.label.toLowerCase().includes(term)) : g.tools }))
      .filter((g) => g.tools.length);
  }, [q, groups]);
  const total = results.reduce((n, g) => n + g.tools.length, 0);

  return (
    <div ref={box} className="dotgrid border-b border-line px-4 py-14 md:py-20">
      <div className="mx-auto max-w-[40rem] overflow-hidden rounded-2xl border border-line-strong bg-bg shadow-[0_30px_80px_-30px_rgba(0,0,0,0.6)]">
        <label className="relative flex items-center gap-3 border-b border-line px-4">
          <Search aria-hidden className="size-4 shrink-0 text-muted" />
          <span className="sr-only">Search the tools I work with</span>
          <input
            ref={input}
            type="search"
            value={q}
            onChange={(e) => setQ(e.target.value)}
            onFocus={() => setFocused(true)}
            onBlur={() => setFocused(false)}
            onKeyDown={(e) => e.key === "Escape" && (setQ(""), input.current?.blur())}
            className="peer h-14 flex-1 bg-transparent text-[1.0625rem] outline-none [&::-webkit-search-cancel-button]:hidden"
            autoComplete="off"
            spellCheck={false}
          />
          {!q && !focused && (
            <span aria-hidden className="pointer-events-none absolute left-11 text-[1.0625rem]">
              {typed}
              <span className="blink-caret" />
            </span>
          )}
          <kbd className="hidden shrink-0 items-center gap-0.5 rounded-md border border-line px-1.5 py-1 font-mono text-[0.6875rem] text-muted sm:flex">
            <Command aria-hidden className="size-3" />K
          </kbd>
        </label>
        <div className="max-h-[22rem] overflow-y-auto p-2 [scrollbar-width:thin]" aria-live="polite" role="region" aria-label="Tools" tabIndex={0}>
          {total === 0 ? (
            <p className="px-3 py-8 text-center text-[0.9375rem] text-muted">No tools match &ldquo;{q}&rdquo;.</p>
          ) : (
            results.map((g) => (
              <div key={g.label} className="py-1">
                <p className="tiny px-3 pb-1.5 pt-2 text-muted">{g.label}</p>
                <ul>
                  {g.tools.map((t) => (
                    <li key={t} className="group flex items-center gap-3 rounded-lg px-3 py-2 transition-colors hover:bg-surface">
                      <span aria-hidden className={cn("flex size-8 items-center justify-center rounded-lg text-[0.8125rem] font-bold", "bg-surface text-fg group-hover:bg-accent group-hover:text-accent-fg")}>
                        {t.replace(/^Adobe /, "").slice(0, 1)}
                      </span>
                      <span className="text-[0.9375rem]">{t}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))
          )}
        </div>
        <p className="flex justify-between border-t border-line px-4 py-2.5 text-[0.75rem] text-muted">
          <span>{total} {total === 1 ? "tool" : "tools"}</span>
          <span className="hidden sm:inline">Type to filter · Esc to clear</span>
        </p>
      </div>
    </div>
  );
}
