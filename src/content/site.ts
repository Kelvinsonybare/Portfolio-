import type { ExperienceItem, SocialLink } from "@/lib/types";

/**
 * Site-wide content. Anything marked TODO needs Kelvin's real information
 * before launch — run `npm run check:content` to list what's left.
 */
export const site = {
  name: "Kelvin Sonybare",
  role: "Product Designer & Design Engineer",
  /** Canonical URL. Override per environment with NEXT_PUBLIC_SITE_URL. */
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://kelvinsonybare.com", // TODO: confirm final domain
  location: "TODO: City, Country",
  email: "hello@kelvinsonybare.com", // TODO: confirm the professional email address
  availability: "Open to product design and design engineering roles, and selected freelance projects.", // TODO: confirm
  resume: {
    href: "/resume/kelvin-sonybare-resume.pdf",
    filename: "Kelvin-Sonybare-Resume.pdf",
  },
  description:
    "Kelvin Sonybare is a Product Designer and Design Engineer creating intuitive digital products, thoughtful interfaces, and scalable design systems.",
} as const;

export const socials: SocialLink[] = [
  { label: "LinkedIn", href: "https://www.linkedin.com/in/TODO" },
  { label: "GitHub", href: "https://github.com/TODO" },
  { label: "Dribbble", href: "https://dribbble.com/TODO" },
  { label: "X", href: "https://x.com/TODO" },
];

export const navItems = [
  { label: "Work", href: "/work" },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
] as const;

export const hero = {
  headline: "Designing digital experiences that make complex things feel simple.",
  intro:
    "I'm Kelvin Sonybare, a Product Designer and Design Engineer focused on creating intuitive digital products, thoughtful interfaces, and scalable design systems.",
  primaryCta: { label: "Explore my work", href: "/work" },
  secondaryCta: { label: "About me", href: "/about" },
};

export const capabilities = [
  {
    title: "Product Design",
    items: ["Product strategy support", "UX architecture", "User flows", "Wireframes", "Interface design", "Prototyping"],
  },
  {
    title: "Design Systems",
    items: ["Component libraries", "Design tokens", "UI consistency", "Scalable interface patterns"],
  },
  {
    title: "Web Design & Engineering",
    items: ["Responsive websites", "Landing pages", "CMS implementation", "Frontend development"],
  },
  {
    title: "Brand & Visual Design",
    items: ["Brand identity", "Art direction", "Visual communication", "Marketing design"],
  },
];

/** Most recent first. */
export const experience: ExperienceItem[] = [
  {
    role: "TODO: Role title",
    company: "TODO: Company",
    period: "TODO: 20XX — Present",
    summary: "TODO: One or two sentences on scope and what you owned.",
  },
  {
    role: "TODO: Role title",
    company: "TODO: Company",
    period: "TODO: 20XX — 20XX",
    summary: "TODO: One or two sentences on scope and what you owned.",
  },
  {
    role: "TODO: Role title",
    company: "TODO: Company",
    period: "TODO: 20XX — 20XX",
    summary: "TODO: One or two sentences on scope and what you owned.",
  },
];

export const about = {
  preview:
    "I work where product thinking, visual design and code meet. I like taking a messy problem, finding its structure, and turning it into an interface that feels obvious, then making sure it holds up as a system once it's built.",
  intro: [
    "I'm a Product Designer and Design Engineer. My work covers the whole path from an unclear problem to a shipped interface: framing the problem, mapping flows, designing the interface, and building or specifying it so it survives contact with real code.",
    "TODO: Add a short, personal paragraph — how you got into design, the kind of teams you've worked with, and what you're looking for next.",
  ],
  principles: [
    {
      title: "Clarity over decoration",
      body: "Every element should help someone understand or act. If it doesn't, it goes.",
    },
    {
      title: "Systems, not screens",
      body: "Good interfaces are built from decisions that repeat. I design the rules as carefully as the pages.",
    },
    {
      title: "Design that ships",
      body: "I understand how things get built, so designs arrive ready for engineering, not as a starting point for negotiation.",
    },
    {
      title: "Grounded in the business",
      body: "A beautiful product that misses its goal is still a miss. I keep the user need and the business outcome in the same frame.",
    },
  ],
  skills: [
    "Product design",
    "UX architecture & user flows",
    "Interface design",
    "Prototyping",
    "Design systems & tokens",
    "Responsive web design",
    "Frontend development",
    "Brand & visual identity",
    "Web3 product design",
    "AI-powered product experiences",
  ],
  // TODO: confirm this list reflects the tools you actually use day to day.
  tools: ["Figma", "FigJam", "Framer", "Webflow", "React", "Next.js", "TypeScript", "Tailwind CSS", "Git", "Notion"],
};

export const contactCta = {
  headline: "Have a good problem to solve?",
  body: "I'm always interested in meaningful products, thoughtful collaborations, and opportunities to create better digital experiences.",
  cta: "Get in touch",
};
