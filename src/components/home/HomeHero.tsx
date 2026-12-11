import Image from "next/image";
import Link from "next/link";
import { ArrowDown, Download } from "lucide-react";
import { home, site } from "@/content/site";
import { cn } from "@/lib/utils";

type Shot = (typeof home.shots)[number];

function ShotCard({ shot, eager }: { shot: Shot; eager?: boolean }) {
  return (
    <Link
      href={`/work/${shot.slug}`}
      className="group block rounded-[1.4rem] bg-card p-2.5 card-shadow transition-transform duration-500 ease-out-expo hover:-translate-y-1"
    >
      <span className="flex items-baseline gap-2 px-2 pb-2.5 pt-1 text-[0.8125rem]">
        <span className="font-medium text-fg">{shot.label}</span>
        <span className="text-muted">{shot.tag}</span>
      </span>
      {shot.kind === "phone" ? (
        <span className="relative flex aspect-[4/5] items-end justify-center overflow-hidden rounded-[1rem] pt-6" style={{ background: shot.tint }}>
          <span className="relative block w-[62%] translate-y-6 rounded-t-[1.6rem] bg-[#111] px-1.5 pt-1.5 shadow-[0_20px_40px_-18px_rgb(0_0_0/0.5)] transition-transform duration-700 ease-out-expo group-hover:translate-y-3">
            <span className="relative block aspect-[390/844] overflow-hidden rounded-t-[1.25rem] bg-white">
              <Image src={shot.src} alt="" fill sizes="160px" className="object-cover object-top" loading={eager ? "eager" : "lazy"} />
            </span>
          </span>
        </span>
      ) : (
        <span className={cn("relative block overflow-hidden rounded-[1rem]", shot.kind === "post" ? "aspect-[4/5]" : "aspect-square")}>
          <Image src={shot.src} alt="" fill sizes="240px" className="object-cover transition-transform duration-700 ease-out-expo group-hover:scale-[1.04]" loading={eager ? "eager" : "lazy"} />
        </span>
      )}
      <span className="sr-only">{`${shot.label}, ${shot.tag}. Open the case study.`}</span>
    </Link>
  );
}

function Column({ shots, down, dur, eager }: { shots: Shot[]; down?: boolean; dur: string; eager?: boolean }) {
  // The list is doubled so the drift loops seamlessly; the copy is hidden from assistive tech.
  return (
    <div className="flex-1 overflow-hidden">
      <div className={cn("drift flex flex-col gap-4", down && "drift--down")} style={{ "--drift-dur": dur } as React.CSSProperties}>
        {shots.map((s, i) => (
          <ShotCard key={`a${i}`} shot={s} eager={eager && i < 2} />
        ))}
        <div aria-hidden className="flex flex-col gap-4" inert>
          {shots.map((s, i) => (
            <ShotCard key={`b${i}`} shot={s} />
          ))}
        </div>
      </div>
    </div>
  );
}

export function HomeHero() {
  const shots = home.shots;
  const left = shots.filter((_, i) => i % 2 === 0);
  const right = shots.filter((_, i) => i % 2 === 1);
  return (
    <section aria-labelledby="hero-heading" className="container-page">
      <div className="grid grid-cols-1 gap-12 pt-10 md:pt-16 lg:min-h-[calc(100dvh-5rem)] lg:grid-cols-12 lg:gap-8 lg:pt-0">
        <div className="flex flex-col justify-center lg:col-span-6 lg:py-16">
          <h1 id="hero-heading" className="text-[clamp(2.4rem,1.5rem+2.9vw,3.75rem)] font-medium leading-[1.04] tracking-[-0.035em]">
            {home.hero.lines.map((l, i) => (
              <span key={i} className={cn("block", i === 2 && "text-accent")}>
                {l}
              </span>
            ))}
          </h1>
          <p className="mt-7 max-w-xl text-lead text-fg/80">{home.hero.intro}</p>
          <div className="mt-9 flex flex-wrap gap-3">
            <a
              href="#work"
              className="group inline-flex h-12 items-center gap-2 rounded-full bg-accent px-6 text-[0.9375rem] font-medium text-accent-fg transition-transform duration-300 hover:scale-[1.03]"
            >
              See my work
              <ArrowDown aria-hidden className="size-4 transition-transform duration-300 group-hover:translate-y-0.5" />
            </a>
            <a
              href={site.resume.href}
              download={site.resume.filename}
              className="group inline-flex h-12 items-center gap-2 rounded-full bg-card px-6 text-[0.9375rem] font-medium text-fg card-shadow transition-transform duration-300 hover:scale-[1.03]"
            >
              Download resume
              <Download aria-hidden className="size-4 transition-transform duration-300 group-hover:translate-y-0.5" />
            </a>
          </div>
          <div className="mt-14 lg:mt-20">
            <p className="text-[0.9375rem] text-muted">Worked with</p>
            <ul className="mt-4 flex flex-wrap gap-x-6 gap-y-3">
              {home.hero.workedWith.map((n) => (
                <li key={n} className="text-[1.0625rem] font-semibold tracking-[-0.02em] text-fg/70">
                  {n}
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="drift-wrap fade-y relative -mx-2 flex h-[34rem] gap-4 overflow-hidden px-2 sm:h-[40rem] lg:col-span-6 lg:col-start-7 lg:h-[calc(100dvh-5rem)] lg:max-h-[56rem]">
          <Column shots={left} dur="70s" eager />
          <Column shots={right} dur="80s" down />
        </div>
      </div>
    </section>
  );
}
