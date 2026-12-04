import type { Project } from "@/lib/types";

// Draft case study. Framing is generic to the domain; every factual claim about
// Kelvin's work, decisions and results is marked TODO and must come from him.
export const corporateWebsites: Project = {
  slug: "corporate-websites",
  title: "Corporate Websites",
  description: "Responsive, CMS-driven websites built around clear business objectives.",
  intro:
    "Websites for Activedge Technologies, Brandcery Groups and Lighthouse NG — organisations that needed their site to do a job: explain what they do, earn trust, and be easy for their own teams to keep up to date.",
  categories: ["Web Design"],
  year: "2019 — Present",
  role: "Web Designer",
  disciplines: ["Web design", "Visual identity", "Responsive layouts", "CMS implementation (WordPress, Webflow, Framer)"],
  tint: "#1c2a4a",
  liveUrl: "https://activedgetechnologies.com",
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
        "These sites span a fintech and software company, a brand and creative agency, and a creative studio, each at a different stage and with a different goal.",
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
      body: [
        "I designed the sites and their visual systems, working in WordPress, Webflow and Framer.",
        "TODO: Say which platform each site used, and what you built yourself versus handed to developers.",
      ],
    },
    {
      id: "solution",
      eyebrow: "Selected sites",
      heading: "Three sites, three different jobs",
      list: [
        "Activedge Technologies (2022 — present): redesigned and relaunched the company website to improve usability and engagement.",
        "Brandcery Groups (2021): designed the corporate website together with a full visual identity system.",
        "Lighthouse NG (2019 — 2020): relaunched a secure, responsive website.",
      ],
      body: [
        "More of my live website projects are listed in the Live websites index on the Work page.",
        "TODO: Add screenshots for each site (images in /public/images/projects/corporate-websites).",
      ],
      imageLayout: "grid",
    },
    {
      id: "outcomes",
      eyebrow: "Outcomes",
      heading: "Impact",
      body: [
        "At Brandcery, the new website and identity supported the company positioning that attracted investment from AWS and PeachTech Lab (Washington DC).",
        "TODO: Add any measured results for the Activedge and Lighthouse NG sites.",
      ],
    },
    {
      id: "lessons",
      eyebrow: "Lessons",
      heading: "What I'd carry forward",
      body: ["TODO"],
    },
  ],
};
