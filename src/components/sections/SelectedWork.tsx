import { getFeaturedProjects } from "@/lib/projects";

/** Product case studies lead the homepage; brand identity work follows in its own grid. */
import { ProjectCard } from "@/components/projects/ProjectCard";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { ButtonLink } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";
import { accent } from "@/lib/accent";

export function SelectedWork() {
  const projects = getFeaturedProjects(20).filter((p) => p.categories.includes("Product Design") && p.slug !== "ui-design").slice(0, 4);
  if (projects.length === 0) return null;

  return (
    <section id="work" aria-labelledby="work-heading" className="container-page scroll-mt-24 py-16 md:py-24">
      <SectionHeader
        index="01"
        eyebrow="Product work"
        id="work-heading"
        title={accent("Products designed and built, from fintech to *inclusive* learning.")}
        action={
          <ButtonLink href="/work" variant="ghost" className="shrink-0">
            All projects
          </ButtonLink>
        }
      />
      <ul className="space-y-20 md:space-y-32">
        {projects.map((project, i) => (
          <li key={project.slug}>
            <Reveal>
              <ProjectCard project={project} size="large" priority={i === 0} />
            </Reveal>
          </li>
        ))}
      </ul>
    </section>
  );
}
