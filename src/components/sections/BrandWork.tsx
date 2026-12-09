import { getProjects } from "@/lib/projects";
import { ProjectCard } from "@/components/projects/ProjectCard";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { ButtonLink } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";
import { accent } from "@/lib/accent";

/** Brand identity work as a compact grid, so it shows range without making the page long. */
export function BrandWork() {
  const projects = getProjects()
    .filter((p) => p.categories.includes("Brand Identity") && !p.categories.includes("Product Design") && !p.categories.includes("Marketing Design"))
    .slice(0, 6);
  if (projects.length === 0) return null;
  return (
    <section aria-labelledby="brand-heading" className="container-page py-16 md:py-24">
      <SectionHeader
        index="02"
        eyebrow="Brand identity"
        id="brand-heading"
        title={accent("Identities with a *reason* behind every mark.")}
        action={
          <ButtonLink href="/work" variant="ghost" className="shrink-0">
            All projects
          </ButtonLink>
        }
      />
      <ul className="grid gap-x-6 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
        {projects.map((project) => (
          <li key={project.slug}>
            <Reveal>
              <ProjectCard project={project} />
            </Reveal>
          </li>
        ))}
      </ul>
    </section>
  );
}
