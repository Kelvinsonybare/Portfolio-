export const PROJECT_CATEGORIES = [
  "Product Design",
  "UI Design",
  "Web Design",
  "Design Systems",
  "Brand Identity",
  "Marketing Design",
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
/** A titled point, e.g. a feature or a design decision. */
export interface CaseStudyItem {
  title: string;
  body: string;
}

/** A colour in a brand palette. */
export interface Swatch {
  name: string;
  hex: string;
  use?: string;
}

/** A before/after pair, e.g. voice and tone guidance. */
export interface Comparison {
  instead: string;
  say: string;
}

export interface CaseStudySection {
  id: string;
  heading: string;
  /** Short kicker shown above the heading, e.g. "02 — Problem" */
  eyebrow?: string;
  body?: string[];
  list?: string[];
  /** Titled points laid out as a grid (features, decisions, principles). */
  items?: CaseStudyItem[];
  /** An ordered flow shown as connected steps, e.g. a status pipeline. */
  steps?: string[];
  /** Label for `steps`, read by screen readers and shown above the flow. */
  stepsLabel?: string;
  /** Emphasise the final step as the goal state (default true). */
  highlightLastStep?: boolean;
  /** Colour palette shown as swatches. */
  swatches?: Swatch[];
  /** "Instead of / Say" rows. */
  comparisons?: Comparison[];
  /** Pull-quote / highlighted statement */
  callout?: string;
  /** Attribution shown under the callout, e.g. who said it. */
  calloutCite?: string;
  images?: ProjectImage[];
  /** "full" = one wide image per row, "grid" = two-up, "grid-3" = three-up (portrait posts) */
  imageLayout?: "full" | "grid" | "grid-3" | "carousel";
}

/** A short brand film shown at the top of a case study, with a play button. */
export interface ProjectFilm {
  /** Path under /public, e.g. "/videos/safeng-film.mp4" */
  src: string;
  /** Still frame shown before the video plays. */
  poster: string;
  width: number;
  height: number;
  /** Accessible description of what the film shows. */
  description: string;
  /** Short caption under the film, e.g. "Brand film · 16 s · sound on". */
  caption?: string;
}

/** A short muted clip that loops while on screen, e.g. a logo intro. */
export interface ProjectLoop {
  src: string;
  poster: string;
  width: number;
  height: number;
  description: string;
  caption?: string;
}

/** A headline result or fact for the "At a glance" strip on a case study. */
/** What a headline figure is, so a design spec is never read as a business result. */
export type ResultKind = "result" | "spec" | "test" | "scope" | "context" | "status" | "role";

export interface ProjectResult {
  value: string;
  label: string;
  kind?: ResultKind;
}

/** The case in brief: the questions a hiring manager asks, answered from the case study. */
export interface ProjectStory {
  problem: string;
  challenge: string;
  role: string;
  approach: string[];
  build: string;
  outcome: string;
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
  /** Optional line shown under the case-study title. */
  subtitle?: string;
  categories: ProjectCategory[];
  year: string;
  role: string;
  /** Only include if Kelvin has permission to name the client. */
  client?: string;
  team?: string;
  timeline?: string;
  disciplines?: string[];
  /** Technologies used, shown as a fact on the case study. */
  stack?: string[];
  /** e.g. "Live prototype", "Shipped", "Concept". */
  status?: string;
  cover?: ProjectImage;
  /** Up to four headline results shown near the top of the case study. Facts only, no invented metrics. */
  results?: ProjectResult[];
  /** Summary shown at the top of flagship case studies. */
  story?: ProjectStory;
  /** Brand film shown instead of the cover at the top of the case study. */
  film?: ProjectFilm;
  /** Short motion loops shown under the film, e.g. the logo intro. */
  loops?: ProjectLoop[];
  /** Link to an interactive motion-system page, e.g. "/motion/safeng". */
  motionUrl?: string;
  /** An interactive 3D piece shown under the film, e.g. the Movex parcel. */
  showpiece?: "movex-parcel" | "safeng-pin";
  /** Extra images shown as a gallery after the case-study sections. */
  gallery?: ProjectImage[];
  /** Colour used by the generated cover when no image is provided. */
  tint?: string;
  sections: CaseStudySection[];
  /** Optional live URL for the shipped product. */
  liveUrl?: string;
  /** Button text for liveUrl; defaults to "Visit live site". */
  liveLabel?: string;
  /** Optional source-code URL. */
  repoUrl?: string;
  /** A downloadable brand guidelines PDF under /public. */
  guidelines?: { href: string; size: string };
  /** Other downloadable PDFs under /public, shown beside the guidelines. */
  documents?: { href: string; label: string; size: string }[];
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
