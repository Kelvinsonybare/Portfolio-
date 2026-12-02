import { allProjects } from "@/content/projects";
import { PROJECT_CATEGORIES, type Project, type ProjectCategory } from "./types";

const byOrder = (a: Project, b: Project) => a.order - b.order;

export function getProjects(): Project[] {
  return allProjects.filter((p) => p.published).sort(byOrder);
}

export function getFeaturedProjects(limit = 6): Project[] {
  return getProjects()
    .filter((p) => p.featured)
    .slice(0, limit);
}

export function getProjectBySlug(slug: string): Project | undefined {
  return getProjects().find((p) => p.slug === slug);
}

/** Categories that have at least one published project, in canonical order. */
export function getActiveCategories(): ProjectCategory[] {
  const used = new Set(getProjects().flatMap((p) => p.categories));
  return PROJECT_CATEGORIES.filter((c) => used.has(c));
}

/** Projects sharing a category with `project`, falling back to any others. */
export function getRelatedProjects(project: Project, limit = 2): Project[] {
  const others = getProjects().filter((p) => p.slug !== project.slug);
  const score = (p: Project) => p.categories.filter((c) => project.categories.includes(c)).length;
  return [...others].sort((a, b) => score(b) - score(a) || byOrder(a, b)).slice(0, limit);
}

export function getAdjacentProject(project: Project): Project | undefined {
  const list = getProjects();
  const i = list.findIndex((p) => p.slug === project.slug);
  return list.length > 1 ? list[(i + 1) % list.length] : undefined;
}
