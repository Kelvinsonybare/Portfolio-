import { createMetadata } from "@/lib/metadata";
import { getActiveCategories, getProjects } from "@/lib/projects";
import { ProjectCard } from "@/components/projects/ProjectCard";
import { WorkFilter } from "@/components/projects/WorkFilter";
import { ContactCta } from "@/components/sections/ContactCta";
import { LiveSites } from "@/components/projects/LiveSites";

export const metadata = createMetadata({
  title: "Work",
  description: "Selected product design, design systems, web design and brand projects by Kelvin Sonybare.",
  path: "/work",
});

export default function WorkPage() {
  const projects = getProjects();
  const categories = getActiveCategories();

  return (
    <>
      <section className="container-page pb-12 pt-12 md:pb-20 md:pt-24" aria-labelledby="work-title">
        <p className="label mb-6 text-muted">
          <span className="text-accent">{String(projects.length).padStart(2, "0")}</span> Projects
        </p>
        <h1 id="work-title" className="max-w-5xl text-h1 font-medium text-balance">
          Work across product, systems, web and brand.
        </h1>
      </section>
      <section className="container-page" aria-label="Projects">
        <WorkFilter
          categories={categories}
          items={projects.map((p, i) => ({
            slug: p.slug,
            categories: p.categories,
            node: <ProjectCard project={p} priority={i < 2} headingLevel="h2" />,
          }))}
        />
      </section>
      <LiveSites />
      <ContactCta />
    </>
  );
}
