import { hero, site } from "@/content/site";
import { ButtonLink } from "@/components/ui/Button";
import { HeroVisual } from "./HeroVisual";

export function Hero() {
  return (
    <section aria-labelledby="hero-heading" className="container-page relative isolate pb-20 pt-12 md:pb-32 md:pt-24">
      <div aria-hidden className="pointer-events-none absolute inset-x-0 -top-24 bottom-0 -z-10 overflow-hidden">
        <div className="hero-glow -left-[10%] top-0" />
      </div>
      <div className="fade-up label mb-10 flex flex-wrap items-center gap-x-6 gap-y-2 text-muted md:mb-14">
        <span className="flex items-center gap-2">
          <span className="relative flex size-2">
            <span className="absolute inline-flex size-full animate-ping rounded-full bg-accent opacity-60 motion-reduce:hidden" />
            <span className="relative inline-flex size-2 rounded-full bg-accent" />
          </span>
          {site.role}
        </span>
      </div>

      <div className="grid items-end gap-12 lg:grid-cols-12">
        <div className="lg:col-span-8">
          <h1 id="hero-heading" className="text-display font-medium text-balance">
            {hero.headline.split(" ").map((word, i, words) => (
              <span key={i}>
                <span className="word-mask">
                  <span className="word-rise" style={{ ["--i" as string]: i }}>
                    {word}
                  </span>
                </span>
                {i < words.length - 1 ? " " : null}
              </span>
            ))}
          </h1>
          <p className="fade-up mt-8 max-w-xl text-lead text-muted md:mt-10" style={{ ["--d" as string]: "650ms" }}>{hero.intro}</p>
          <div className="fade-up mt-10 flex flex-wrap gap-3" style={{ ["--d" as string]: "800ms" }}>
            <ButtonLink href={hero.primaryCta.href}>{hero.primaryCta.label}</ButtonLink>
            <ButtonLink href={hero.secondaryCta.href} variant="secondary" icon="none">
              {hero.secondaryCta.label}
            </ButtonLink>
          </div>
        </div>
        <div className="fade-up hidden lg:col-span-4 lg:block" style={{ ["--d" as string]: "500ms" }}>
          <HeroVisual className="ml-auto w-full max-w-sm" />
        </div>
      </div>
    </section>
  );
}
