import { Fragment, type ReactNode } from "react";

/**
 * Renders a headline where words wrapped in *asterisks* are set in the italic
 * accent serif, e.g. "Have a good problem to *solve?*".
 */
export function accent(text: string): ReactNode {
  return text.split(/(\*[^*]+\*)/g).map((part, i) =>
    part.startsWith("*") && part.endsWith("*") ? (
      <em key={i} className="accent-serif">
        {part.slice(1, -1)}
      </em>
    ) : (
      <Fragment key={i}>{part}</Fragment>
    ),
  );
}

/** Same text with the markers removed (for metadata, aria labels). */
export function plain(text: string): string {
  return text.replace(/\*/g, "");
}
