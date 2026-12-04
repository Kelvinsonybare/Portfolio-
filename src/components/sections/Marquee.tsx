import { marquee } from "@/content/site";

/**
 * Slow, endless strip of disciplines. The list renders twice so the loop is
 * seamless; the second copy is hidden from assistive tech. Pauses on hover
 * and stops entirely under prefers-reduced-motion.
 */
export function Marquee() {
  const row = (hidden?: boolean) => (
    <ul aria-hidden={hidden || undefined} className="flex shrink-0 items-center">
      {marquee.map((item) => (
        <li key={item} className="flex items-center whitespace-nowrap">
          <span className="px-6 text-h3 font-medium tracking-tight md:px-10">{item}</span>
          <span aria-hidden className="size-1.5 rounded-full bg-accent" />
        </li>
      ))}
    </ul>
  );
  return (
    <section aria-label="Disciplines" className="marquee overflow-hidden border-y border-line py-6 md:py-8">
      <div className="marquee-track">
        {row()}
        {row(true)}
      </div>
    </section>
  );
}
