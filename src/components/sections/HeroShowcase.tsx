import Image from "next/image";
import Link from "next/link";
import { getProjectBySlug } from "@/lib/projects";

/**
 * Real work beside the hero headline, so the first screen shows proof, not decoration.
 * Desktop: a loose stack of three covers. Mobile: a swipeable row.
 */
export function HeroShowcase({ slugs, className }: { slugs: readonly string[]; className?: string }) {
  const projects = slugs.map((s) => getProjectBySlug(s)).filter((p) => p?.cover) as NonNullable<ReturnType<typeof getProjectBySlug>>[];
  if (projects.length === 0) return null;
  const pose = ["lg:top-0 lg:left-0 lg:-rotate-3", "lg:top-[26%] lg:left-[18%] lg:rotate-2", "lg:top-[52%] lg:left-[6%] lg:-rotate-1"];

  return (
    <ul aria-label="Featured projects" className={className}>
      {projects.map((p, i) => (
        <li
          key={p.slug}
          className={`w-[72%] shrink-0 snap-start sm:w-[46%] lg:absolute lg:w-[80%] ${pose[i] ?? ""} transition-transform duration-500 ease-out-expo hover:z-10 hover:-translate-y-1 hover:rotate-0`}
          style={{ zIndex: i + 1 }}
        >
          <Link href={`/work/${p.slug}`} className="group block overflow-hidden rounded-xl border border-line bg-surface shadow-[0_24px_60px_-28px_rgba(0,0,0,0.45)] focus-visible:outline-offset-4">
            <span className="relative block aspect-[16/10]">
              <Image src={p.cover!.src} alt="" fill sizes="(min-width: 1024px) 380px, 72vw" priority={i === 0} className="object-cover" />
            </span>
            <span className="flex items-center justify-between gap-3 px-4 py-3 text-[0.875rem]">
              <span className="font-medium">{p.title}</span>
              <span className="truncate text-muted">{p.subtitle}</span>
            </span>
          </Link>
        </li>
      ))}
    </ul>
  );
}
