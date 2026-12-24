"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { navItems, site } from "@/content/site";
import { cn } from "@/lib/utils";
import { ThemeToggle } from "./ThemeToggle";
import { SnowToggle } from "@/components/seasonal/Snowfall";
import { ArrowRight } from "lucide-react";
import { KsMark } from "@/components/brand/KsMark";

function isActive(pathname: string, href: string) {
  return pathname === href || pathname.startsWith(`${href}/`);
}

export function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [hidden, setHidden] = useState(false);
  const menuButton = useRef<HTMLButtonElement>(null);

  // Close the mobile menu on navigation.
  useEffect(() => setOpen(false), [pathname]);

  useEffect(() => {
    let lastY = window.scrollY;
    const onScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 8);
      // Tuck away when reading down the page; come back on any upward scroll.
      if (Math.abs(y - lastY) > 6) {
        setHidden(y > lastY && y > 240);
        lastY = y;
      }
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
        menuButton.current?.focus();
      }
    };
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <header
      className={cn(
        "sticky top-0 z-50 transition-[background-color,border-color,transform] duration-500 ease-out-expo focus-within:translate-y-0",
        hidden && !open && "-translate-y-full",
        scrolled || open ? "border-b border-line bg-bg/85 backdrop-blur-md" : "border-b border-transparent",
      )}
    >
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-full focus:bg-fg focus:px-4 focus:py-2 focus:text-bg"
      >
        Skip to content
      </a>
      <div className="container-page relative flex h-16 items-center justify-between md:h-20">
        <Link href="/" className="group flex items-center py-2 text-fg" aria-label={`${site.name}, home`}>
          <KsMark title={null} className="h-[1.375rem] w-auto transition-transform duration-500 ease-out-expo group-hover:-rotate-3 group-hover:scale-105 md:h-6" />
        </Link>

        <nav aria-label="Primary" className="hidden items-center gap-1 md:absolute md:left-1/2 md:flex md:-translate-x-1/2">
          {navItems.map((item) => {
            const active = isActive(pathname, item.href);
            if (item.download)
              return (
                <a key={item.href} href={item.href} download={site.resume.filename} className="relative rounded-full px-4 py-2 text-[0.9375rem] text-muted transition-colors hover:text-fg">
                  {item.label}
                </a>
              );
            return (
              <Link
                key={item.href}
                href={item.href}
                aria-current={active ? "page" : undefined}
                className={cn(
                  "relative rounded-full px-4 py-2 text-[0.9375rem] transition-colors",
                  active ? "text-fg" : "text-muted hover:text-fg",
                )}
              >
                {item.label}
                <span
                  aria-hidden
                  className={cn(
                    "absolute inset-x-4 -bottom-0.5 h-px origin-left bg-accent transition-transform duration-500 ease-out-expo",
                    active ? "scale-x-100" : "scale-x-0",
                  )}
                />
              </Link>
            );
          })}
        </nav>

        <div className="hidden items-center gap-2 md:flex">
          <SnowToggle />
          <ThemeToggle />
          <Link
            href="/contact"
            className="group inline-flex h-11 items-center gap-2 rounded-full bg-accent px-5 text-[0.9375rem] font-medium text-accent-fg transition-transform duration-300 hover:scale-[1.03] active:scale-[0.98]"
          >
            Let&apos;s talk
            <ArrowRight aria-hidden className="size-4 transition-transform duration-300 group-hover:translate-x-0.5" />
          </Link>
        </div>

        <div className="flex items-center gap-1 md:hidden">
          <SnowToggle />
          <ThemeToggle />
          <button
            ref={menuButton}
            type="button"
            aria-expanded={open}
            aria-controls="mobile-menu"
            onClick={() => setOpen((v) => !v)}
            className="relative inline-flex size-11 items-center justify-center rounded-full hover:bg-surface"
          >
            <span className="sr-only">{open ? "Close menu" : "Open menu"}</span>
            <span aria-hidden className="relative block h-3 w-5">
              <span className={cn("absolute left-0 h-px w-5 bg-fg transition-all duration-300", open ? "top-1.5 rotate-45" : "top-0")} />
              <span className={cn("absolute left-0 h-px w-5 bg-fg transition-all duration-300", open ? "top-1.5 -rotate-45" : "top-3")} />
            </span>
          </button>
        </div>
      </div>

      <div
        id="mobile-menu"
        hidden={!open}
        className="container-page h-[calc(100dvh-4rem)] overflow-y-auto pb-10 md:hidden"
      >
        <nav aria-label="Mobile" className="flex flex-col border-t border-line pt-6">
          {[{ label: "Home", href: "/" }, ...navItems].map((item) => {
            const active = item.href === "/" ? pathname === "/" : isActive(pathname, item.href);
            if ("download" in item && item.download)
              return (
                <a key={item.href} href={item.href} download={site.resume.filename} className="border-b border-line py-4 text-h2 font-medium text-fg">
                  {item.label}
                </a>
              );
            return (
              <Link
                key={item.href}
                href={item.href}
                aria-current={active ? "page" : undefined}
                className={cn("border-b border-line py-4 text-h2 font-medium", active ? "text-accent" : "text-fg")}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>
        <a href={`mailto:${site.email}`} className="mt-8 inline-block text-muted link-underline">
          {site.email}
        </a>
      </div>
    </header>
  );
}
