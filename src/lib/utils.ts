/** Join class names, skipping falsy values. */
export function cn(...classes: Array<string | false | null | undefined>): string {
  return classes.filter(Boolean).join(" ");
}

export function isExternal(href: string): boolean {
  return /^https?:\/\//.test(href);
}

/** Two-digit index, e.g. 1 → "01". */
export function pad(n: number): string {
  return String(n).padStart(2, "0");
}

/** Content strings beginning with "TODO" are placeholders awaiting real content. */
export function isPlaceholder(text: string): boolean {
  return text.trimStart().startsWith("TODO");
}
