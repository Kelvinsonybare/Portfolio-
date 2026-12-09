import { testimonials } from "@/content/site";
import { Reveal } from "@/components/ui/Reveal";

/** Recommendations from people Kelvin has worked with. */
export function Testimonials({ index = "07" }: { index?: string }) {
  if (testimonials.length === 0) return null;
  return (
    <section aria-labelledby="kind-words-heading" className="container-page py-16 md:py-24">
      <Reveal className="mb-10 md:mb-14">
        <div className="rule-draw label flex gap-3 pt-4 text-muted">
          <span className="text-accent">{index}</span>
          <span id="kind-words-heading">Kind words</span>
        </div>
      </Reveal>
      <ul className="grid gap-12">
        {testimonials.map((t) => (
          <li key={t.name}>
            <Reveal>
              <figure className="grid gap-8 md:grid-cols-12">
                <span aria-hidden className="accent-serif block h-12 text-accent md:col-span-1 md:h-auto" style={{ fontSize: "clamp(4.5rem, 3rem + 4vw, 7.5rem)", lineHeight: 0.8 }}>“</span>
                <div className="md:col-span-10">
                  <blockquote className="text-h3 font-medium leading-snug text-balance md:text-h2">{t.quote}</blockquote>
                  <figcaption className="mt-8 flex flex-col gap-1 border-t border-line pt-5">
                    <span className="font-medium">{t.name}</span>
                    <span className="text-muted">{t.title}</span>
                    <span className="label mt-1 text-muted">{t.context}</span>
                  </figcaption>
                </div>
              </figure>
            </Reveal>
          </li>
        ))}
      </ul>
    </section>
  );
}
