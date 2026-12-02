export const PROJECT_CATEGORIES = [
  "Product Design",
  "Web Design",
  "Design Systems",
  "Brand Identity",
  "Web3",
  "AI / Experiments",
] as const;

export type ProjectCategory = (typeof PROJECT_CATEGORIES)[number];

export interface ProjectImage {
  /** Path under /public, e.g. "/images/projects/payedge/cover.jpg" */
  src: string;
  alt: string;
  width: number;
  height: number;
  caption?: string;
}

/**
 * A case-study section. Every field except `id` and `heading` is optional,
 * so sections can be text-only, list-only, image-only, or any mix.
 */
export interface CaseStudySection {
  id: string;
  heading: string;
  /** Short kicker shown above the heading, e.g. "02 — Problem" */
  eyebrow?: string;
  body?: string[];
  list?: string[];
  /** Pull-quote / highlighted statement */
  callout?: string;
  images?: ProjectImage[];
  /** "full" = one wide image per row, "grid" = two-up on larger screens */
  imageLayout?: "full" | "grid";
}

export interface ProjectFact {
  label: string;
  value: string;
}

export interface Project {
  slug: string;
  title: string;
  /** One-line summary used on cards and in meta descriptions. */
  description: string;
  /** Longer intro paragraph at the top of the case study. */
  intro: string;
  categories: ProjectCategory[];
  year: string;
  role: string;
  /** Only include if Kelvin has permission to name the client. */
  client?: string;
  team?: string;
  timeline?: string;
  disciplines?: string[];
  cover?: ProjectImage;
  /** Extra images shown as a gallery after the case-study sections. */
  gallery?: ProjectImage[];
  /** Colour used by the generated cover when no image is provided. */
  tint?: string;
  sections: CaseStudySection[];
  /** Optional live URL for the shipped product. */
  liveUrl?: string;
  featured?: boolean;
  /** Lower numbers appear first. */
  order: number;
  /** Unpublished projects are excluded from every page, route and sitemap. */
  published: boolean;
}

export interface ExperienceItem {
  role: string;
  company: string;
  period: string;
  summary: string;
}

export interface SocialLink {
  label: string;
  href: string;
  handle?: string;
}
