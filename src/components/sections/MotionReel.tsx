import Link from "next/link";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { ReelClip } from "@/components/projects/ReelClip";
import { accent } from "@/lib/accent";

/** Brand logo intros, shown as a silent looping reel. Each clip opens its case study. */
const REEL = [
  {
    slug: "learnable",
    title: "LearnAble",
    detail: "The sprout grows, then the name",
    src: "/videos/learnable-logo-intro.mp4",
    start: 0.6,
    poster: "/videos/learnable-logo-intro.jpg",
    description: "LearnAble logo intro: Sunny rises, the sprout grows leaf by leaf, “Learn” and “Able” rise, and Sunny cheers.",
  },
  {
    slug: "safeng",
    title: "SafeNG",
    detail: "The 800 ms confirm sequence",
    src: "/videos/safeng-logo-intro.mp4",
    start: 0.55,
    poster: "/videos/safeng-logo-intro.jpg",
    description: "SafeNG logo intro: the pin drops, its check draws in, the red badge pops and the signal arc fades in, then the name rises.",
  },
  {
    slug: "movex",
    title: "Movex",
    detail: "Stripes, parcel, arrow, speed lines",
    src: "/videos/movex-logo-intro.mp4",
    start: 0.45,
    poster: "/videos/movex-logo-intro.jpg",
    description: "Movex logo intro: danfo stripes wipe in, the parcel slides in, the arrow pushes through, speed lines streak out and MOVEX is revealed.",
  },
];

export function MotionReel() {
  return (
    <section aria-labelledby="reel-heading" className="container-page py-16 md:py-24">
      <SectionHeader index="03" eyebrow="Motion" id="reel-heading" title={accent("Brands that *move*, not just sit still.")} />
      <ul className="grid gap-6 md:grid-cols-2 md:gap-8">
        {REEL.map((r, i) => (
          <li key={r.slug} className={i === 0 ? "md:col-span-2" : undefined}>
            <Link href={`/work/${r.slug}`} className="group block rounded-[14px] focus-visible:outline-offset-4">
              <ReelClip src={r.src} poster={r.poster} description={r.description} start={r.start} />
              <div className="mt-4 flex items-baseline justify-between gap-4">
                <div>
                  <h3 className="text-xl font-medium">{r.title}</h3>
                  <p className="label mt-1 text-muted">Logo intro · {r.detail}</p>
                </div>
                <span className="shrink-0 text-sm text-muted transition-colors group-hover:text-fg">
                  View case study <span aria-hidden>→</span>
                </span>
              </div>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}
