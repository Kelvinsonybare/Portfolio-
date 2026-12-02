import { isPlaceholder } from "@/lib/utils";

/**
 * Renders a content string. Strings that start with "TODO" are placeholders
 * for information only Kelvin can provide; they render with a dashed accent
 * marker so they can never be mistaken for real copy.
 * Find them all with `npm run check:content`.
 */
export function ContentText({ children }: { children: string }) {
  if (!isPlaceholder(children)) return <>{children}</>;
  return (
    <mark
      title="Placeholder: replace with real content before launch"
      className="rounded-sm bg-accent-soft px-1 text-fg outline-1 outline-offset-0 outline-accent outline-dashed [box-decoration-break:clone]"
    >
      {children}
    </mark>
  );
}
