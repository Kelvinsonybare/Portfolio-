"use client";

import { useEffect, useState } from "react";
import { Moon, Sun } from "lucide-react";
import { THEME_STORAGE_KEY } from "@/components/layout/ThemeScript";
import { cn } from "@/lib/utils";

export type Theme = "light" | "dark";

function readTheme(): Theme {
  return document.documentElement.dataset.theme === "dark" ? "dark" : "light";
}

const EVENT = "ks-theme-change";

/**
 * Switch the site theme, with a circular reveal from `origin` (the control the
 * visitor pressed). Every theme control on the page stays in sync through a
 * window event.
 */
export function setSiteTheme(next: Theme, origin?: HTMLElement | null) {
  if (readTheme() === next) return;
  const apply = () => {
    document.documentElement.dataset.theme = next;
    try {
      localStorage.setItem(THEME_STORAGE_KEY, next);
    } catch {}
    window.dispatchEvent(new CustomEvent(EVENT, { detail: next }));
  };

  // Circular reveal from the control (View Transitions API). Falls back to an
  // instant switch where unsupported or when reduced motion is preferred.
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (!origin || reduce || typeof document.startViewTransition !== "function") {
    apply();
    return;
  }
  {
    const rect = origin.getBoundingClientRect();
    const x = rect.left + rect.width / 2;
    const y = rect.top + rect.height / 2;
    const radius = Math.hypot(Math.max(x, window.innerWidth - x), Math.max(y, window.innerHeight - y));
    const transition = document.startViewTransition(apply);
    transition.ready
      .then(() => {
        document.documentElement.animate(
          { clipPath: [`circle(0px at ${x}px ${y}px)`, `circle(${radius}px at ${x}px ${y}px)`] },
          { duration: 700, easing: "cubic-bezier(0.16, 1, 0.3, 1)", pseudoElement: "::view-transition-new(root)" },
        );
      })
      .catch(() => {});
  }
}

/** Keeps a component's idea of the theme in step with the page. */
export function useSiteTheme(): Theme | null {
  const [theme, setTheme] = useState<Theme | null>(null);
  useEffect(() => {
    setTheme(readTheme());
    const on = (e: Event) => setTheme((e as CustomEvent<Theme>).detail);
    window.addEventListener(EVENT, on);
    return () => window.removeEventListener(EVENT, on);
  }, []);
  return theme;
}

export function ThemeToggle({ className }: { className?: string }) {
  const theme = useSiteTheme();
  const toggle = (event: React.MouseEvent<HTMLButtonElement>) => {
    setSiteTheme(readTheme() === "dark" ? "light" : "dark", event.currentTarget);
  };

  const label = theme === "dark" ? "Switch to light theme" : "Switch to dark theme";

  return (
    <button
      type="button"
      onClick={toggle}
      aria-label={label}
      title={label}
      className={cn(
        "relative inline-flex size-11 items-center justify-center rounded-full text-fg transition-colors hover:bg-surface",
        className,
      )}
    >
      {/* Both icons rendered; CSS picks one so the server render is stable. */}
      <Sun aria-hidden className="size-[1.125rem] transition-transform duration-500 dark:-rotate-90 dark:scale-0" />
      <Moon aria-hidden className="absolute size-[1.125rem] scale-0 rotate-90 transition-transform duration-500 dark:scale-100 dark:rotate-0" />
    </button>
  );
}
