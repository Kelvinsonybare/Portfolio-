import { testimonials } from "@/content/site";
import { Reveal } from "@/components/ui/Reveal";
import { TextReveal } from "@/components/ui/TextReveal";

/**
 * Recommendations from people Kelvin has worked with. Editorial layout: the
 * opening line is set large and fills in word by word on scroll, the rest of
 * the quote and the attribution sit beneath it as two quiet columns.
 */
export function Testimonials({ index = "07" }: { index?: string }) {
  if (testimonials.length === 0) return null;
  return (
    <section aria-labelledby="kind-words-heading" className="container-page py-16 md:py-28">
      <Reveal className="mb-12 md:mb-20">
        <div className="rule-draw label flex gap-3 pt-4 text-muted">
          <span className="text-accent">{index}</span>
          <span id="kind-words-heading">Kind words</span>
        </div>
      </Reveal>
      <ul className="grid gap-20">
        {testimonials.map((t) => (
          <li key={t.name}>
            <figure className="flex flex-col gap-10 md:gap-14">
              <Reveal>
                <p className="label text-muted">
                  {t.source} <span aria-hidden className="mx-2 inline-block h-px w-6 translate-y-[-0.25em] bg-current align-middle opacity-50" /> {t.date}
                </p>
              </Reveal>

              <blockquote className="flex flex-col gap-10 md:gap-14">
                {/* Hanging opening mark keeps the text edge clean. */}
                <div className="relative max-w-[22ch] md:max-w-[24ch]" style={{ fontSize: "var(--text-h1)" }}>
                  <span aria-hidden className="accent-serif absolute -left-[0.5em] top-[0.05em] hidden text-accent md:block" style={{ fontSize: "1em", lineHeight: 1 }}>
                    “
                  </span>
                  <TextReveal text={t.lead} emphasis={t.emphasis} className="text-h1 font-medium text-balance" />
                </div>
                {/* Two quiet columns of body copy, like a magazine standfirst. */}
                <Reveal className="max-w-4xl">
                  <div className="grid gap-4 leading-relaxed text-muted md:grid-cols-2 md:gap-10 md:text-lg">
                    {sentences(t.rest).map((para) => (
                      <p key={para}>{para}</p>
                    ))}
                  </div>
                </Reveal>
              </blockquote>

              <figcaption className="max-w-4xl border-t border-line pt-6">
                <Reveal className="flex items-start gap-4 sm:items-center">
                  <span aria-hidden className="grid size-12 shrink-0 place-items-center rounded-full bg-accent font-medium text-accent-fg">
                    {initials(t.name)}
                  </span>
                  <span className="flex min-w-0 flex-1 flex-col gap-0.5 sm:flex-row sm:flex-wrap sm:items-baseline sm:gap-x-3">
                    <span className="font-medium">{t.name}</span>
                    <span className="text-muted">{t.title}</span>
                    <span className="label text-muted sm:ml-auto">{t.relationship}</span>
                  </span>
                </Reveal>
              </figcaption>
            </figure>
          </li>
        ))}
      </ul>
    </section>
  );
}

/** Splits the body copy into two halves at a sentence boundary, one per column. */
function sentences(text: string) {
  const parts = text.split(/(?<=\.)\s+/);
  if (parts.length < 2) return [text];
  const mid = Math.ceil(parts.length / 2);
  return [parts.slice(0, mid).join(" "), parts.slice(mid).join(" ")];
}

function initials(name: string) {
  return name
    .split(",")[0]
    .split(" ")
    .map((p) => p[0])
    .join("")
    .slice(0, 2);
}
