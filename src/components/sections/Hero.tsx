import { hero, site } from "@/content/site";
import { ButtonLink } from "@/components/ui/Button";
import { HeroShowcase } from "./HeroShowcase";
import { GrainGlow } from "@/components/ui/GrainGlow";
import { HeroShader } from "@/components/ui/HeroShader";
import { LocalClock } from "@/components/ui/LocalClock";

export function Hero() {
  return (
    <section aria-labelledby="hero-heading" className="container-page relative isolate flex min-h-[calc(100svh-4rem)] flex-col justify-center pb-24 pt-12 md:min-h-[calc(100svh-5rem)] md:pb-32 md:pt-16">
      <div aria-hidden data-hero-glow className="pointer-events-none absolute -top-24 bottom-0 left-1/2 -z-10 w-screen -translate-x-1/2 overflow-hidden">
        <GrainGlow x="58%" />
        <HeroShader />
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

      <div className="grid grid-cols-[minmax(0,1fr)] items-end gap-12 lg:grid-cols-12">
        <div className="min-w-0 lg:col-span-8">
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
          <ul aria-label="Highlights" className="fade-up mt-6 flex flex-wrap gap-2" style={{ ["--d" as string]: "720ms" }}>
            {hero.proof.map((item) => (
              <li key={item} className="flex items-center gap-2 rounded-full border border-line bg-bg/70 px-3.5 py-1.5 text-[0.875rem] backdrop-blur-sm">
                <span aria-hidden className="size-1.5 rounded-full bg-accent" />
                {item}
              </li>
            ))}
          </ul>
          <div className="fade-up mt-10 flex flex-wrap gap-3" style={{ ["--d" as string]: "800ms" }}>
            <ButtonLink href={hero.primaryCta.href}>{hero.primaryCta.label}</ButtonLink>
            <ButtonLink href={hero.secondaryCta.href} variant="secondary" icon="download" native download={site.resume.filename}>
              {hero.secondaryCta.label}
            </ButtonLink>
          </div>
        </div>
        <div className="fade-up min-w-0 lg:col-span-4 lg:self-center" style={{ ["--d" as string]: "500ms" }}>
          <HeroShowcase
            slugs={hero.showcase}
            className="-mx-[clamp(1rem,0.4rem+2.6vw,2.5rem)] flex snap-x snap-mandatory gap-4 overflow-x-auto px-[clamp(1rem,0.4rem+2.6vw,2.5rem)] pb-2 lg:relative lg:mx-0 lg:block lg:aspect-[4/5] lg:overflow-visible lg:px-0 lg:pb-0"
          />
        </div>
      </div>
    </section>
  );
}
