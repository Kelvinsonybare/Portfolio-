import { getFeaturedProjects } from "@/lib/projects";
import { ProjectCard } from "@/components/projects/ProjectCard";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { ButtonLink } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";
import { accent } from "@/lib/accent";

export function SelectedWork() {
  const projects = getFeaturedProjects(6);
  if (projects.length === 0) return null;

  return (
    <section aria-labelledby="work-heading" className="container-page py-16 md:py-24">
      <SectionHeader
        index="01"
        eyebrow="Selected work"
        id="work-heading"
        title={accent("Products, systems and sites — each solving a *different* kind of problem.")}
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
