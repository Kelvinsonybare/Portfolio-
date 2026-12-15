"use client";

import { useEffect, useState } from "react";
import { Download, Mail, Printer } from "lucide-react";
import { cn } from "@/lib/utils";

/**
 * The resume's side rail: section links that follow your place on the sheet,
 * and the three things people do with a resume: save it, print it, reply.
 */
export function ResumeRail({ sections, pdf, filename, email }: { sections: { id: string; label: string }[]; pdf: string; filename: string; email: string }) {
  const [active, setActive] = useState(sections[0]?.id);

  useEffect(() => {
    const els = sections.map((s) => document.getElementById(s.id)).filter((e): e is HTMLElement => !!e);
    const io = new IntersectionObserver(
      (entries) => {
        const seen = entries.filter((e) => e.isIntersecting).sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
        if (seen[0]) setActive(seen[0].target.id);
      },
      { rootMargin: "-20% 0px -65% 0px" },
    );
    els.forEach((e) => io.observe(e));
    return () => io.disconnect();
  }, [sections]);

  return (
    <aside className="v2-noprint lg:sticky lg:top-28 lg:self-start">
      <nav aria-label="Resume sections" className="hidden lg:block">
        <ul className="relative border-l border-line">
          {sections.map((s) => (
            <li key={s.id}>
              <a
                href={`#${s.id}`}
                aria-current={active === s.id ? "location" : undefined}
                className={cn(
                  "-ml-px block border-l-2 py-1.5 pl-4 text-[0.9375rem] transition-colors duration-300",
                  active === s.id ? "border-accent font-medium text-fg" : "border-transparent text-muted hover:text-fg",
                )}
              >
                {s.label}
              </a>
            </li>
          ))}
        </ul>
      </nav>
      <div className="flex flex-wrap gap-2 lg:mt-8 lg:flex-col lg:items-stretch">
        <a href={pdf} download={filename} className="v2-btn justify-center bg-fg text-bg">
          <Download aria-hidden className="size-4" /> Download PDF
        </a>
        <button type="button" onClick={() => window.print()} className="v2-btn justify-center border border-line-strong bg-card text-fg">
          <Printer aria-hidden className="size-4" /> Print
        </button>
        <a href={`mailto:${email}`} className="v2-btn justify-center border border-line-strong bg-card text-fg">
          <Mail aria-hidden className="size-4" /> Email me
        </a>
      </div>
    </aside>
  );
}
