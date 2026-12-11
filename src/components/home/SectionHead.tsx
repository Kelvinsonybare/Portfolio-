import type { ReactNode } from "react";

/** Eyebrow with a coloured dot, a title, and an optional note and action on the right. */
export function SectionHead({
  eyebrow,
  title,
  id,
  dot,
  note,
  action,
}: {
  eyebrow: string;
  title: ReactNode;
  id: string;
  dot?: string;
  note?: ReactNode;
  action?: ReactNode;
}) {
  return (
    <div className="mb-10 grid gap-6 md:mb-14 md:grid-cols-12 md:items-end">
      <div className="md:col-span-7">
        <p className="dot-label" style={dot ? ({ "--dot": dot } as React.CSSProperties) : undefined}>
          {eyebrow}
        </p>
        <h2 id={id} className="mt-3 text-h2 font-medium text-balance">
          {title}
        </h2>
      </div>
      {(note || action) && (
        <div className="md:col-span-4 md:col-start-9">
          {note && <p className="text-[0.9375rem] leading-relaxed text-muted">{note}</p>}
          {action && <div className="mt-4">{action}</div>}
        </div>
      )}
    </div>
  );
}

/** Small rounded pill link used for section actions. */
export function PillLink({ href, children, external, download }: { href: string; children: ReactNode; external?: boolean; download?: string }) {
  return (
    <a
      href={href}
      {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
      {...(download ? { download } : {})}
      className="group inline-flex h-11 items-center gap-2 rounded-full bg-accent px-5 text-[0.9375rem] font-medium text-accent-fg transition-transform duration-300 hover:scale-[1.03] active:scale-[0.98]"
    >
      {children}
      <span aria-hidden className="transition-transform duration-300 group-hover:translate-x-0.5">→</span>
      {external && <span className="sr-only"> (opens in a new tab)</span>}
    </a>
  );
}
