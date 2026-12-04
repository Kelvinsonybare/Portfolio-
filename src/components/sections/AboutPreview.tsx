import { about, liveSites } from "@/content/site";
import { getProjects } from "@/lib/projects";
import { ButtonLink } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";
import { TextReveal } from "@/components/ui/TextReveal";
import { NumberTicker } from "@/components/ui/NumberTicker";

export function AboutPreview() {
  // Counts come from the site's own content so they never drift out of date.
  const stats = [
    { value: 6, suffix: "+", label: "Years designing products and brands" }, // from Kelvin's CV
    { value: getProjects().length, suffix: "", label: "Projects in this portfolio" },
    { value: liveSites.length, suffix: "", label: "Live websites worked on" },
  ];

  return (
    <section aria-labelledby="about-preview-heading" className="container-page py-16 md:py-24">
      <Reveal className="mb-10 md:mb-16">
        <div className="rule-draw label flex gap-3 pt-4 text-muted">
          <span className="text-accent">04</span>
          <span>About</span>
        </div>
      </Reveal>
      <div className="grid gap-10 md:grid-cols-12">
        <h2 id="about-preview-heading" className="sr-only">
          About Kelvin
        </h2>
        <TextReveal text={about.preview} className="text-h2 font-medium text-balance md:col-span-10" />
        <dl className="grid gap-8 border-t border-line pt-8 sm:grid-cols-3 md:col-span-12">
          {stats.map((s) => (
            <div key={s.label}>
              <dt className="sr-only">{s.label}</dt>
              <dd className="text-h1 font-medium">
                <NumberTicker value={s.value} suffix={s.suffix} />
              </dd>
              <dd aria-hidden className="mt-2 text-muted">
                {s.label}
              </dd>
            </div>
          ))}
        </dl>
        <div className="md:col-span-12">
          <ButtonLink href="/about" variant="secondary">
            More about me
          </ButtonLink>
        </div>
      </div>
    </section>
  );
}
