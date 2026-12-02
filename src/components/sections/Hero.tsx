import { hero, site } from "@/content/site";
import { ButtonLink } from "@/components/ui/Button";
import { HeroVisual } from "./HeroVisual";

export function Hero() {
  return (
    <section aria-labelledby="hero-heading" className="container-page pb-20 pt-12 md:pb-32 md:pt-24">
      <div className="label mb-10 flex flex-wrap items-center gap-x-6 gap-y-2 text-muted md:mb-14">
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
            {hero.headline}
          </h1>
          <p className="mt-8 max-w-xl text-lead text-muted md:mt-10">{hero.intro}</p>
          <div className="mt-10 flex flex-wrap gap-3">
            <ButtonLink href={hero.primaryCta.href}>{hero.primaryCta.label}</ButtonLink>
            <ButtonLink href={hero.secondaryCta.href} variant="secondary" icon="none">
              {hero.secondaryCta.label}
            </ButtonLink>
          </div>
        </div>
        <div className="hidden lg:col-span-4 lg:block">
          <HeroVisual className="ml-auto w-full max-w-sm" />
        </div>
      </div>
    </section>
  );
}
