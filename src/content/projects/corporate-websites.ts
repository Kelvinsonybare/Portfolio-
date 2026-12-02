import type { Project } from "@/lib/types";

// Draft case study. Framing is generic to the domain; every factual claim about
// Kelvin's work, decisions and results is marked TODO and must come from him.
export const corporateWebsites: Project = {
  slug: "corporate-websites",
  title: "Corporate Websites",
  description: "Responsive, CMS-driven websites built around clear business objectives.",
  intro:
    "A body of website work for organisations that needed their site to do a job: explain what they do, earn trust, and be easy for their own teams to keep up to date.",
  categories: ["Web Design"],
  year: "TODO: Year range",
  role: "Web Designer & Developer", // TODO: confirm
  team: "TODO",
  timeline: "TODO",
  disciplines: ["Web design", "Responsive layouts", "CMS implementation", "Performance"],
  tint: "#1c2a4a",
  // gallery: [{ src: "/images/projects/corporate-websites/screen-1.jpg", alt: "…", width: 1600, height: 1000 }],
  featured: true,
  order: 3,
  published: true,
  sections: [
    {
      id: "background",
      eyebrow: "Background",
      heading: "A website is an operational tool",
      body: [
        "For most organisations the website is the first serious conversation with a prospective customer, partner or hire. It also has to be maintained by people who aren't designers.",
        "TODO: Which organisations (with permission) or which kinds of organisations was this work for?",
      ],
    },
    {
      id: "objectives",
      eyebrow: "Objectives",
      heading: "What each site needed to do",
      list: [
        "TODO: e.g. Explain the offering clearly within the first screen",
        "TODO: e.g. Let the client's team publish content without developer help",
        "TODO: e.g. Load quickly on mobile networks",
      ],
    },
    {
      id: "role",
      eyebrow: "My role",
      heading: "Design through to build",
      body: ["TODO: What you designed, what you built, and which CMS/stack you used."],
    },
    {
      id: "solution",
      eyebrow: "Selected sites",
      heading: "TODO: Show 2–4 sites",
      body: ["TODO: A short paragraph per site — goal, approach, result."],
      imageLayout: "grid",
    },
    {
      id: "outcomes",
      eyebrow: "Outcomes",
      heading: "Impact",
      body: ["TODO: Real results only (e.g. performance scores you measured, client feedback you can quote with permission)."],
    },
    {
      id: "lessons",
      eyebrow: "Lessons",
      heading: "What I'd carry forward",
      body: ["TODO"],
    },
  ],
};
