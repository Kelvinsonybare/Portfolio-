import type { Project } from "@/lib/types";

// Draft case study. Framing is generic to the domain; every factual claim about
// Kelvin's work, decisions and results is marked TODO and must come from him.
export const nigeriaEmergencyAlert: Project = {
  slug: "nigeria-emergency-alert",
  title: "Nigeria Emergency Alert App",
  description: "A mobile-first emergency reporting experience designed for speed under stress.",
  intro:
    "A product concept for reporting emergencies in Nigeria. The central constraint: the person using it may be frightened, in a hurry, and on a poor connection, so every step has to earn its place.",
  categories: ["Product Design"],
  year: "TODO: Year",
  role: "Product Designer", // TODO: confirm
  team: "TODO: Solo, or list collaborators",
  timeline: "TODO",
  disciplines: ["Product thinking", "UX architecture", "Mobile interface design", "Prototyping"],
  tint: "#5a1a0f",
  // gallery: [{ src: "/images/projects/nigeria-emergency-alert/screen-1.jpg", alt: "…", width: 1600, height: 1000 }],
  featured: true,
  order: 2,
  published: true,
  sections: [
    {
      id: "background",
      eyebrow: "Background",
      heading: "Designing for the worst moment of someone's day",
      body: [
        "Most interfaces assume a calm user with time to explore. An emergency app can't. Attention is narrow, hands may be shaking, and the cost of a confusing screen is measured in minutes.",
        "TODO: Describe how the project started — personal project, brief, competition, or client — and why it mattered.",
      ],
    },
    {
      id: "problem",
      eyebrow: "Problem",
      heading: "TODO: State the core problem in one sentence",
      body: ["TODO: What makes reporting an emergency difficult today, in the context you researched?"],
    },
    {
      id: "objectives",
      eyebrow: "Objectives",
      heading: "Design principles for high-stress use",
      list: [
        "TODO: e.g. Reach a sent report in as few taps as possible",
        "TODO: e.g. Work on low bandwidth",
        "TODO: e.g. Make status after sending unambiguous",
      ],
    },
    {
      id: "role",
      eyebrow: "My role",
      heading: "What I owned",
      body: ["TODO: Your responsibilities on this project."],
    },
    {
      id: "process",
      eyebrow: "Process",
      heading: "Mapping the reporting workflow",
      body: ["TODO: Flows, information architecture and iterations — show the artefacts."],
      imageLayout: "grid",
    },
    {
      id: "decisions",
      eyebrow: "Key decisions",
      heading: "Decisions that shaped the experience",
      list: ["TODO: Decision and reasoning", "TODO: Decision and reasoning"],
    },
    {
      id: "solution",
      eyebrow: "Solution",
      heading: "The final interface",
      body: ["TODO: Present the key screens and explain how they work together."],
      imageLayout: "full",
    },
    {
      id: "lessons",
      eyebrow: "Lessons",
      heading: "What I learned",
      body: ["TODO: Honest reflection — including what you'd test or change next."],
    },
  ],
};
