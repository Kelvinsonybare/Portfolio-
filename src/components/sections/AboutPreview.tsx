import { about } from "@/content/site";
import { ButtonLink } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";

export function AboutPreview() {
  return (
    <section aria-labelledby="about-preview-heading" className="container-page py-16 md:py-24">
      <div className="label mb-10 flex gap-3 border-t border-line pt-4 text-muted md:mb-16">
        <span className="text-accent">04</span>
        <span>About</span>
      </div>
      <Reveal className="grid gap-10 md:grid-cols-12">
        <h2 id="about-preview-heading" className="sr-only">
          About Kelvin
        </h2>
        <p className="text-h2 font-medium text-balance md:col-span-10">{about.preview}</p>
        <div className="md:col-span-12">
          <ButtonLink href="/about" variant="secondary">
            More about me
          </ButtonLink>
        </div>
      </Reveal>
    </section>
  );
}
