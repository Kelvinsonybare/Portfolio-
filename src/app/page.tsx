import fs from "node:fs";
import path from "node:path";
import Link from "next/link";
import { ArrowUpRight, Download } from "lucide-react";
import { createMetadata } from "@/lib/metadata";
import { about, home, site } from "@/content/site";
import { getProjectBySlug } from "@/lib/projects";
import { highlightTsx } from "@/lib/highlight";
import { RESULT_KIND, statusLabel } from "@/lib/result-kind";
import { Hero } from "@/components/v2/Hero";
import { WorkStack, type StackItem } from "@/components/v2/WorkStack";
import { DesignCode } from "@/components/v2/DesignCode";
import { ProfileCard } from "@/components/v2/ProfileCard";
import { ProcessLine } from "@/components/v2/Motion";
import { SectionTitle, TeamsMarquee, IdentityStrip, Quote, ExperienceRows, Contact } from "@/components/v2/Sections";
import { ToolsPalette } from "@/components/bento/ToolsPalette";
import { KeycapName } from "@/components/bento/KeycapName";

export const metadata = createMetadata({ path: "/" });

/** Tools from the CV, grouped by what they're for. */
const TOOL_GROUPS: { label: string; match: string[] }[] = [
  { label: "Design", match: ["Figma", "Adobe Creative Suite", "Adobe XD", "After Effects", "CorelDRAW"] },
  { label: "Build", match: ["Framer", "Webflow", "WordPress", "JavaScript"] },
  { label: "Development workflow", match: ["Claude Code", "Cursor"] },
  { label: "Currently learning", match: ["React (learning)"] },
];

const CARD_FILE = "src/components/v2/ProfileCard.tsx";

export default function HomePage() {
  const work: StackItem[] = home.selected
    .map((s) => getProjectBySlug(s))
    .filter((p): p is NonNullable<typeof p> => !!p)
    .map((p) => {
      const loop = p.loops?.find((l) => l.width >= l.height);
      return {
        slug: p.slug,
        title: p.title,
        subtitle: p.subtitle,
        role: p.role,
        year: p.year,
        categories: p.categories,
        tint: p.tint ?? "#0d1b2a",
        status: statusLabel(p.status),
        results: (p.results ?? []).map((r) => ({ ...r, kind: r.kind ? RESULT_KIND[r.kind] : undefined })),
        cover: p.cover ? { src: p.cover.src, alt: p.cover.alt } : undefined,
        film: loop ? { src: loop.src, poster: loop.poster } : undefined,
      };
    });

  // The slider shows the real source of the card it renders.
  const cardSource = fs.readFileSync(path.join(process.cwd(), CARD_FILE), "utf8").trim();

  const listed = new Set(TOOL_GROUPS.flatMap((g) => g.match));
  const toolGroups = [
    ...TOOL_GROUPS.map((g) => ({ label: g.label, tools: about.tools.filter((t) => g.match.includes(t)) })),
    { label: "More", tools: about.tools.filter((t) => !listed.has(t)) },
  ].filter((g) => g.tools.length);

  return (
    <div className="v2">
      <Hero />
      <TeamsMarquee />

      <section id="work" aria-labelledby="work-heading" className="container-page scroll-mt-20 pt-24 md:pt-36">
        <SectionTitle
          id="work-heading"
          title={<>Selected<br />work</>}
          note="Six products, from a live fintech platform to working prototypes. Each card says what it is, labels what every number means, and links to the full case study."
          action={<Link href="/work" className="inline-flex items-center gap-1.5 font-medium link-underline">Every project <ArrowUpRight aria-hidden className="size-4" /></Link>}
        />
        <WorkStack items={work} />
      </section>

      <section aria-labelledby="build-heading" className="container-page pt-24 md:pt-36">
        <SectionTitle
          id="build-heading"
          title={<>Designed,<br />then built</>}
          note="I don't stop at the handoff. Drag the handle across the card: one side is the design, the other is the file in this site that draws it."
        />
        <DesignCode design={<ProfileCard />} codeHtml={highlightTsx(cardSource)} file={CARD_FILE} />
      </section>

      <section aria-labelledby="how-heading" className="container-page pt-24 md:pt-36">
        <SectionTitle id="how-heading" title={<>How I<br />work</>} note="Six steps, from the first question to working code. The line fills in as you read." />
        <ProcessLine steps={home.process} />
      </section>

      <section aria-labelledby="ids-heading" className="pt-24 md:pt-36">
        <div className="container-page">
          <SectionTitle id="ids-heading" title={<>Brand<br />identities</>} note="Logos, colour, type and guidelines for companies in food, trade, tech and finance. Hover to pause, click any to open it." />
        </div>
        <IdentityStrip />
      </section>

      <section aria-label="Testimonial" className="container-page pt-24 md:pt-36">
        <div className="max-w-[64rem]">
          <Quote />
        </div>
      </section>

      <section aria-labelledby="exp-heading" className="container-page pt-24 md:pt-36">
        <SectionTitle
          id="exp-heading"
          title={<>Six years<br />of shipping</>}
          note="From design intern at CcHub to Creative Lead at Activedge Technologies, leading product design and a team of designers."
          action={<a href={site.resume.href} download={site.resume.filename} className="inline-flex items-center gap-1.5 font-medium link-underline">Download resume <Download aria-hidden className="size-4" /></a>}
        />
        <ExperienceRows />
      </section>

      <section aria-labelledby="tools-heading" className="container-page pt-24 md:pt-36">
        <SectionTitle id="tools-heading" title={<>The<br />toolbelt</>} note="Search it. Press ⌘K or / from anywhere on the page." />
        <div className="overflow-hidden rounded-[1.75rem] border border-line">
          <ToolsPalette groups={toolGroups} />
        </div>
      </section>

      <div className="container-page pt-24 md:pt-36">
        <Contact />
      </div>
      <div className="container-page">
        <KeycapName />
      </div>
    </div>
  );
}
