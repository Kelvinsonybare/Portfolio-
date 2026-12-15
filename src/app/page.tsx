import { createMetadata } from "@/lib/metadata";
import { about, home } from "@/content/site";
import { getProjectBySlug, getProjects } from "@/lib/projects";
import type { Project } from "@/lib/types";
import { WorkCarousel, type CarouselItem } from "@/components/home/WorkCarousel";
import { WorkIndex, type IndexRow } from "@/components/bento/WorkIndex";
import { ToolsPalette } from "@/components/bento/ToolsPalette";
import { KeycapName } from "@/components/bento/KeycapName";
import {
  StatusStrip,
  BentoHead,
  HeroMark,
  HeroIntro,
  HowIWork,
  ServicesCells,
  IdentityCells,
  BuiltRows,
  ExperienceRows,
  TestimonialCell,
  FaqCell,
  CtaCell,
} from "@/components/bento/Bento";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

export const metadata = createMetadata({ path: "/" });

/** Tools from the CV, grouped by what they're for. */
const TOOL_GROUPS: { label: string; match: string[] }[] = [
  { label: "Design", match: ["Figma", "Adobe Creative Suite", "Adobe XD", "After Effects", "CorelDRAW"] },
  { label: "Build", match: ["Framer", "Webflow", "WordPress", "JavaScript", "React (learning)"] },
  { label: "AI-assisted engineering", match: ["Claude Code", "Cursor"] },
];

function groupsOf(p: Project): string[] {
  const g: string[] = [];
  if (p.categories.some((c) => c === "Product Design" || c === "UI Design")) g.push("product");
  if (p.categories.includes("Brand Identity")) g.push("brand");
  if (p.categories.includes("Web Design")) g.push("web");
  return g;
}

export default function HomePage() {
  const all = getProjects();
  const ordered = [...home.selected.map((s) => all.find((p) => p.slug === s)).filter((p): p is Project => !!p), ...all.filter((p) => !home.selected.includes(p.slug))];
  const rows: IndexRow[] = ordered.map((p) => ({
    slug: p.slug,
    title: p.title,
    line: p.subtitle ?? p.description,
    type: p.categories.slice(0, 2).join(" · "),
    year: p.year,
    groups: groupsOf(p),
    cover: p.cover ? { src: p.cover.src, alt: p.cover.alt } : undefined,
    tint: p.tint,
  }));

  const selected: CarouselItem[] = home.selected
    .map((s) => getProjectBySlug(s))
    .filter((p): p is NonNullable<typeof p> => !!p)
    .map((p) => {
      const loop = p.loops?.find((l) => l.width >= l.height);
      return {
        slug: p.slug, title: p.title, subtitle: p.subtitle, categories: p.categories, year: p.year, status: p.status, cover: p.cover, tint: p.tint,
        film: loop ? { src: loop.src, poster: loop.poster } : undefined,
      };
    });

  const listed = new Set(TOOL_GROUPS.flatMap((g) => g.match));
  const toolGroups = [
    ...TOOL_GROUPS.map((g) => ({ label: g.label, tools: about.tools.filter((t) => g.match.includes(t)) })),
    { label: "More", tools: about.tools.filter((t) => !listed.has(t)) },
  ].filter((g) => g.tools.length);

  return (
    <>
      <div className="bento">
        <StatusStrip />

        <div className="hair md:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]">
          <div className="flex flex-col">
            <HeroMark />
            <HeroIntro />
          </div>
          <WorkIndex rows={rows} />
        </div>

        <section id="work" aria-labelledby="work-heading" className="scroll-mt-20">
          <BentoHead
            id="work-heading"
            title="Selected work"
            note="Products I've taken from problem to launch: brand, interface and, often, the code."
            action={<Link href="/work" className="inline-flex items-center gap-1 text-[0.875rem] font-medium link-underline">All projects <ArrowUpRight aria-hidden className="size-3.5" /></Link>}
          />
          <div className="overflow-hidden border-b border-line py-10 md:py-14">
            <WorkCarousel items={selected} />
          </div>
        </section>

        <HowIWork />

        <section aria-labelledby="tools-heading">
          <BentoHead id="tools-heading" title="My tools" note="The tools behind the work, from the first sketch to the shipped build." />
          <ToolsPalette groups={toolGroups} />
        </section>

        <ServicesCells />
        <IdentityCells />
        <BuiltRows />
        <ExperienceRows />
        <TestimonialCell />
        <FaqCell />
        <CtaCell />
        <KeycapName />
      </div>
    </>
  );
}
