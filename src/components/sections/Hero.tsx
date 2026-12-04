import { hero, site } from "@/content/site";
import { ButtonLink } from "@/components/ui/Button";
import { HeroVisual } from "./HeroVisual";
import { GrainGlow } from "@/components/ui/GrainGlow";
import { LocalClock } from "@/components/ui/LocalClock";

export function Hero() {
  return (
    <section aria-labelledby="hero-heading" className="container-page relative isolate flex min-h-[calc(100svh-4rem)] flex-col justify-center pb-24 pt-12 md:min-h-[calc(100svh-5rem)] md:pb-32 md:pt-16">
      <div aria-hidden className="pointer-events-none absolute -top-24 bottom-0 left-1/2 -z-10 w-screen -translate-x-1/2 overflow-hidden">
        <GrainGlow x="58%" />
      </div>
      <div className="fade-up label mb-10 flex flex-wrap items-center gap-x-6 gap-y-2 text-muted md:mb-14">
        <span className="flex items-center gap-2">
          <span className="relative flex size-2">
            <span className="absolute inline-flex size-full animate-ping rounded-full bg-accent opacity-60 motion-reduce:hidden" />
            <span className="relative inline-flex size-2 rounded-full bg-accent" />
          </span>
          {site.role}
        </span>
        <LocalClock className="sm:ml-auto" />
      </div>

      <div className="grid items-end gap-12 lg:grid-cols-12">
        <div className="lg:col-span-8">
          <h1 id="hero-heading" className="text-display font-medium text-balance">
            {(() => {
              // Words between *asterisks* are set in the italic accent serif.
              let inAccent = false;
              const words = hero.headline.split(" ");
              return words.map((raw, i) => {
                const opens = raw.startsWith("*");
                const closes = raw.endsWith("*");
                if (opens) inAccent = true;
                const isAccent = inAccent;
                if (closes) inAccent = false;
                const word = raw.replace(/\*/g, "");
                return (
                  <span key={i}>
                    <span className="word-mask">
                      <span className="word-rise" style={{ ["--i" as string]: i }}>
                        {isAccent ? <em className="accent-serif">{word}</em> : word}
                      </span>
                    </span>
                    {i < words.length - 1 ? " " : null}
                  </span>
                );
              });
            })()}
          </h1>
          <p className="fade-up mt-8 max-w-xl text-lead text-fg/85 md:mt-10" style={{ ["--d" as string]: "650ms" }}>{hero.intro}</p>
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
