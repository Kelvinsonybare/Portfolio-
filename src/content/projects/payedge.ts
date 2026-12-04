import type { Project } from "@/lib/types";

// Draft case study. Framing is generic to the domain; every factual claim about
// Kelvin's work, decisions and results is marked TODO and must come from him.
export const payedge: Project = {
  slug: "payedge",
  title: "PayEdge",
  description: "Product, brand and website design for a business-facing fintech platform.",
  intro:
    "PayEdge is a business-facing fintech product from Activedge Technologies, where I directed its design as Creative Lead. The work spanned the product experience, the brand, and the website — three surfaces that needed to feel like one trustworthy company.",
  categories: ["Product Design", "Brand Identity", "Web Design"],
  year: "TODO: Year",
  role: "Design Lead",
  client: "Activedge Technologies", // TODO: confirm permission to show PayEdge screens publicly
  team: "Activedge design team (led by Kelvin) — TODO: add engineers and other collaborators",
  timeline: "TODO: e.g. 4 months",
  disciplines: ["Product design", "Brand identity", "Website design", "Design system"],
  tint: "#1f3a2e",
  liveUrl: "https://payedge.co",
  // cover: { src: "/images/projects/payedge/cover.jpg", alt: "…", width: 2400, height: 1500 },
  // gallery: [{ src: "/images/projects/payedge/screen-1.jpg", alt: "…", width: 1600, height: 1000 }],
  featured: true,
  order: 1,
  published: true,
  sections: [
    {
      id: "background",
      eyebrow: "Background",
      heading: "Money is a trust problem first",
      body: [
        "Businesses choosing a payments or finance tool are handing over something critical. Before they evaluate features, they're asking whether the company looks credible, stable and clear about what it does.",
        "TODO: Describe PayEdge's context — who it serves, what stage the company was at, and why this work started.",
      ],
    },
    {
      id: "problem",
      eyebrow: "Problem",
      heading: "TODO: State the core problem in one sentence",
      body: ["TODO: What wasn't working for users or the business? Keep it specific to PayEdge."],
    },
    {
      id: "objectives",
      eyebrow: "Objectives",
      heading: "What the work needed to achieve",
      list: [
        "TODO: Objective 1 (e.g. communicate the product clearly to business decision-makers)",
        "TODO: Objective 2",
        "TODO: Objective 3",
      ],
    },
    {
      id: "role",
      eyebrow: "My role",
      heading: "What I owned",
      body: [
        "As Creative Lead at Activedge Technologies I directed the design of PayEdge and led the designers working on it.",
        "TODO: Describe what you designed hands-on versus directed, and what engineers and product owned.",
      ],
    },
    {
      id: "process",
      eyebrow: "Process",
      heading: "How the work came together",
      body: ["TODO: Walk through the key phases — research, exploration, iteration, handoff — with real artefacts."],
      // images: [{ src: "/images/projects/payedge/process-1.jpg", alt: "…", width: 1600, height: 1000 }],
      imageLayout: "grid",
    },
    {
      id: "decisions",
      eyebrow: "Key decisions",
      heading: "Decisions that shaped the outcome",
      list: ["TODO: Decision and the reasoning behind it", "TODO: Decision and the reasoning behind it"],
    },
    {
      id: "solution",
      eyebrow: "Solution",
      heading: "The final experience",
      body: ["TODO: Show and describe the shipped product, brand and website."],
      imageLayout: "full",
    },
    {
      id: "outcomes",
      eyebrow: "Outcomes",
      heading: "Impact",
      body: ["TODO: Only real, verifiable outcomes. If there are no metrics, describe qualitative results honestly."],
    },
    {
      id: "lessons",
      eyebrow: "Lessons",
      heading: "What I'd carry forward",
      body: ["TODO: One or two honest reflections."],
    },
  ],
};
