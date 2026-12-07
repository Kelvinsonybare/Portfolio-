import Link from "next/link";
import { ArrowUpRight, ArrowRight, Download } from "lucide-react";
import type { ComponentProps, ReactNode } from "react";
import { cn, isExternal } from "@/lib/utils";

type Variant = "primary" | "secondary" | "ghost";
type Icon = "arrow" | "external" | "download" | "none";

interface ButtonLinkProps extends Omit<ComponentProps<"a">, "href"> {
  /** Use a plain <a> (full page load), e.g. for static HTML pages in /public. */
  native?: boolean;
  href: string;
  variant?: Variant;
  icon?: Icon;
  children: ReactNode;
}

const base =
  "group inline-flex items-center justify-center gap-2 rounded-full px-5 py-3 text-[0.9375rem] font-medium leading-none transition-[background-color,color,border-color,transform] duration-300 active:scale-[0.98] min-h-11";

const variants: Record<Variant, string> = {
  primary: "bg-fg text-bg hover:bg-accent hover:text-accent-fg",
  secondary: "border border-line-strong text-fg hover:border-fg",
  ghost: "px-0 text-fg hover:text-accent",
};

const icons = {
  arrow: ArrowRight,
  external: ArrowUpRight,
  download: Download,
} as const;

export function ButtonLink({ href, variant = "primary", icon = "arrow", className, children, native, ...rest }: ButtonLinkProps) {
  const IconCmp = icon === "none" ? null : icons[icon];
  const content = (
    <>
      <span>{children}</span>
      {IconCmp && (
        <IconCmp
          aria-hidden
          className={cn(
            "size-4 transition-transform duration-300",
            icon === "arrow" && "group-hover:translate-x-0.5",
            icon === "external" && "group-hover:-translate-y-0.5 group-hover:translate-x-0.5",
            icon === "download" && "group-hover:translate-y-0.5",
          )}
        />
      )}
    </>
  );
  const classes = cn(base, variants[variant], className);

  if (native || isExternal(href) || href.startsWith("mailto:") || rest.download !== undefined) {
    const ext = isExternal(href);
    return (
      <a href={href} className={classes} {...(ext ? { target: "_blank", rel: "noopener noreferrer" } : {})} {...rest}>
        {content}
        {ext && <span className="sr-only"> (opens in a new tab)</span>}
      </a>
    );
  }
  return (
    <Link href={href} className={classes} {...rest}>
      {content}
    </Link>
  );
}
