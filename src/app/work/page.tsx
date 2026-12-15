import { ArrowUpRight } from "lucide-react";
import { createMetadata } from "@/lib/metadata";
import { getProjects } from "@/lib/projects";
import { liveSites } from "@/content/site";
import type { Project } from "@/lib/types";
import { PageHero } from "@/components/v2/PageHero";
import { WorkExplorer, type ExplorerItem, type ExplorerFilter } from "@/components/v2/WorkExplorer";
import { SectionTitle, Contact } from "@/components/v2/Sections";

export const metadata = createMetadata({
  title: "Work",
  description: "Selected product design, design systems, web design and brand projects by Kelvin Sonybare.",
  path: "/work",
});

const FILTERS: ExplorerFilter[] = [
  { id: "all", label: "All" },
  { id: "product", label: "Product" },
  { id: "brand", label: "Brand" },
  { id: "web", label: "Websites" },
  { id: "systems", label: "Design systems" },
  { id: "marketing", label: "Marketing" },
];

function groupsOf(p: Project): string[] {
  const g: string[] = [];
  if (p.categories.some((c) => c === "Product Design" || c === "UI Design")) g.push("product");
  if (p.categories.includes("Brand Identity")) g.push("brand");
  if (p.categories.includes("Web Design")) g.push("web");
  if (p.categories.includes("Design Systems")) g.push("systems");
  if (p.categories.includes("Marketing Design")) g.push("marketing");
  return g;
}

const domainOf = (url: string) => new URL(url).hostname.replace(/^www\./, "");

export default function WorkPage() {
  const projects = getProjects();
  const items: ExplorerItem[] = projects.map((p) => ({
    slug: p.slug,
    title: p.title,
    line: p.subtitle ?? p.description,
    year: p.year,
    categories: p.categories,
    groups: groupsOf(p),
    cover: p.cover ? { src: p.cover.src, alt: p.cover.alt } : undefined,
    tint: p.tint ?? "var(--surface)",
  }));
  const filters = FILTERS.filter((f) => f.id === "all" || items.some((i) => i.groups.includes(f.id)));

  return (
    <div className="v2">
      <PageHero
        id="work-title"
        word="Work"
        count={projects.length}
        lead="Products, brands and websites, from fintech and HR software to food brands and a children's learning app. Filter by the kind of work, or switch to the index to scan by name."
      />

      <section aria-label="Projects" className="container-page">
        <WorkExplorer items={items} filters={filters} />
      </section>

      {liveSites.length > 0 && (
        <section aria-labelledby="live-heading" className="container-page pt-24 md:pt-36">
          <SectionTitle id="live-heading" title={<>Live on<br />the web</>} note={`${liveSites.length} websites I've worked on that are online today. Each opens in a new tab.`} />
          <ul className="flex flex-wrap gap-2.5">
            {liveSites.map((url) => (
              <li key={url}>
                <a
                  href={url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group inline-flex items-center gap-2.5 rounded-full border border-line-strong bg-card px-4 py-2.5 text-[1rem] transition-colors hover:border-fg hover:bg-fg hover:text-bg"
                >
                  <span aria-hidden className="size-2 rounded-full bg-[#16a34a]" />
                  {domainOf(url)}
                  <ArrowUpRight aria-hidden className="size-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                  <span className="sr-only"> (opens in a new tab)</span>
                </a>
              </li>
            ))}
          </ul>
        </section>
      )}

      <div className="container-page pt-24 md:pt-36">
        <Contact />
      </div>
    </div>
  );
}
