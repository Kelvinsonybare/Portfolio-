"use client";

import Image from "next/image";
import { useState } from "react";
import type { Project } from "@/lib/types";
import { cn } from "@/lib/utils";

interface ProjectCoverProps {
  project: Pick<Project, "title" | "cover" | "tint" | "categories">;
  sizes: string;
  priority?: boolean;
  className?: string;
  /** Hover zoom when inside a link card. */
  interactive?: boolean;
  /** Gentle zoom as the cover scrolls away (case-study header). */
  zoomOnScroll?: boolean;
}

/**
 * Renders the project's cover image, or a generated typographic cover when no
 * image is set or the image fails to load. Always holds a fixed aspect ratio
 * so it never causes layout shift.
 */
export function ProjectCover({ project, sizes, priority, className, interactive, zoomOnScroll }: ProjectCoverProps) {
  const [failed, setFailed] = useState(false);
  const hasImage = project.cover && !failed;

  return (
    <div className={cn("relative aspect-[16/10] overflow-hidden bg-surface", className)}>
      <div className="cover-clip absolute inset-0">
      {hasImage ? (
        <Image
          src={project.cover!.src}
          alt={project.cover!.alt}
          fill
          sizes={sizes}
          priority={priority}
          onError={() => setFailed(true)}
          className={cn(
            "object-cover",
            zoomOnScroll && "scroll-zoom",
            interactive && "transition-transform duration-[1.2s] ease-out-expo group-hover:scale-[1.03]",
          )}
        />
      ) : (
        <GeneratedCover project={project} interactive={interactive} />
      )}
      </div>
    </div>
  );
}

function GeneratedCover({ project, interactive }: { project: ProjectCoverProps["project"]; interactive?: boolean }) {
  const tint = project.tint ?? "#2a2926";
  return (
    <div
      role="img"
      aria-label={`${project.title} cover`}
      className="absolute inset-0 overflow-hidden text-white"
      style={{ backgroundColor: tint }}
    >
      {/* fine grid */}
      <div
        aria-hidden
        className="absolute inset-0 opacity-[0.14]"
        style={{
          backgroundImage:
            "linear-gradient(to right, currentColor 1px, transparent 1px), linear-gradient(to bottom, currentColor 1px, transparent 1px)",
          backgroundSize: "40px 40px",
        }}
      />
      {/* soft light */}
      <div
        aria-hidden
        className={cn(
          "absolute -right-1/4 -top-1/3 aspect-square w-[85%] rounded-full opacity-40 blur-3xl transition-transform duration-[1.4s] ease-out-expo",
          interactive && "group-hover:-translate-x-6 group-hover:translate-y-6",
        )}
        style={{ background: "radial-gradient(circle, rgba(255,255,255,0.55), transparent 65%)" }}
      />
      <div className="absolute inset-0 flex flex-col justify-between p-5 sm:p-8">
        <span className="label opacity-70">{project.categories.join(" · ")}</span>
        <span
          className={cn(
            "max-w-[85%] text-[clamp(1.75rem,4vw,3.5rem)] font-medium leading-[0.95] tracking-[-0.04em] transition-transform duration-[1.2s] ease-out-expo",
            interactive && "group-hover:translate-x-1",
          )}
        >
          {project.title}
        </span>
      </div>
    </div>
  );
}
