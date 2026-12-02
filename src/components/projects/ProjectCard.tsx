import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import type { Project } from "@/lib/types";
import { cn } from "@/lib/utils";
import { ProjectCover } from "./ProjectCover";
import { ContentText } from "@/components/ui/ContentText";

interface ProjectCardProps {
  project: Project;
  /** "large" for featured rows on the homepage, "default" for grids. */
  size?: "default" | "large";
  priority?: boolean;
  headingLevel?: "h2" | "h3";
  className?: string;
}

export function ProjectCard({ project, size = "default", priority, headingLevel = "h3", className }: ProjectCardProps) {
  const Heading = headingLevel;
  const large = size === "large";

  return (
    <article className={cn("group relative", className)}>
      <ProjectCover
        project={project}
        priority={priority}
        interactive
        sizes={large ? "(min-width: 1408px) 1328px, 100vw" : "(min-width: 1024px) 50vw, 100vw"}
      />
      <div className={cn("mt-5 grid gap-x-8 gap-y-2", large && "md:grid-cols-12 md:mt-6")}>
        <div className={cn(large && "md:col-span-7")}>
          <Heading className={cn("font-medium tracking-tight", large ? "text-h2" : "text-h3")}>
            {/* Stretched link: the whole card is clickable, but there's one link per card. */}
            <Link href={`/work/${project.slug}`} className="after:absolute after:inset-0 after:content-[''] focus-visible:outline-none focus-visible:after:outline focus-visible:after:outline-2 focus-visible:after:outline-offset-4 focus-visible:after:outline-accent">
              <span className="inline-flex items-start gap-1">
                {project.title}
                <ArrowUpRight
                  aria-hidden
                  className="mt-1 size-5 shrink-0 text-accent opacity-0 transition-all duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:opacity-100"
                />
              </span>
            </Link>
          </Heading>
          <p className={cn("mt-2 text-muted", large && "md:text-lead")}>{project.description}</p>
        </div>
        <dl className={cn("label mt-3 flex flex-wrap gap-x-6 gap-y-1 text-muted", large && "md:col-span-5 md:mt-2 md:justify-end md:text-right")}>
          <div className="flex gap-2">
            <dt className="sr-only">Role</dt>
            <dd><ContentText>{project.role}</ContentText></dd>
          </div>
          <div className="flex gap-2">
            <dt className="sr-only">Category</dt>
            <dd>{project.categories[0]}</dd>
          </div>
          <div className="flex gap-2">
            <dt className="sr-only">Year</dt>
            <dd><ContentText>{project.year}</ContentText></dd>
          </div>
        </dl>
      </div>
    </article>
  );
}
