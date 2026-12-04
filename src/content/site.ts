import type { ExperienceItem, SocialLink } from "@/lib/types";

/**
 * Site-wide content. Mark any unknown value with a "TODO" prefix and it will
 * show as a placeholder on the site; `npm run check:content` lists them.
 */
export const site = {
  name: "Kelvin Sonybare",
  role: "Product Designer & Design Engineer",
  /** Canonical URL. Override per environment with NEXT_PUBLIC_SITE_URL. */
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://kelvinsonybare.vercel.app",
  location: "Lagos, Nigeria",
  /** City and IANA time zone for the live local clock. */
  clock: { city: "Lagos", timeZone: "Africa/Lagos" },
  email: "kelvinsonybare@gmail.com",
  /** WhatsApp number in international format, digits only (used for wa.me links). */
  whatsapp: "2348168369544",
  availability: "Open to product design and design engineering roles, and selected freelance projects.",
  resume: {
    href: "/resume/kelvin-sonybare-resume.pdf",
    filename: "Kelvin-Sonybare-Resume.pdf",
  },
  description:
    "Kelvin Sonybare is a Product Designer and Design Engineer creating intuitive digital products, thoughtful interfaces, and scalable design systems.",
} as const;

// Only real profiles go here; an unknown URL would ship as a broken link.
export const socials: SocialLink[] = [
  { label: "LinkedIn", href: "https://www.linkedin.com/in/kelvinsonybare/" },
  { label: "Linktree — live projects", href: "https://linktr.ee/bysonybare" },
  { label: "GitHub", href: "https://github.com/Kelvinsonybare" },
];

/**
 * Live website projects, as listed on Kelvin's Linktree. Shown as an index on
 * the Work page. Add or remove URLs here; labels are derived from the domain.
 */
export const liveSites: string[] = [
  "https://payedge.co",
  "https://activedgetechnologies.com",
  "https://cedgetechnologies.com",
  "https://harmonyedge.ai",
  "https://pepcodeinc.com",
  "https://auditme.com.ng",
  "https://www.owabypepcode.com.ng",
  "https://securepull.com",
  "https://edgepathafrica.com",
  "https://bluetellura.app",
  "https://folaygroup.com",
  "https://openfield.com.ng",
  "https://thewestburylekki.com",
  "https://dandogodesign.com",
  "https://dandogofarm.com",
  "https://poccofoods.com",
];

export const navItems = [
  { label: "Work", href: "/work" },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
] as const;

export const hero = {
  headline: "Designing digital experiences that make complex things *feel simple.*",
  intro:
    "I'm Kelvin Sonybare, a Product Designer and Design Engineer focused on creating intuitive digital products, thoughtful interfaces, and scalable design systems.",
  primaryCta: { label: "Explore my work", href: "/work" },
  secondaryCta: { label: "About me", href: "/about" },
};

/** Disciplines shown in the scrolling strip under the hero (PDR §2.2). */
export const marquee = [
  "Product Design",
  "UI/UX Design",
  "Design Systems",
  "Web Design",
  "Design Engineering",
  "Frontend Development",
  "Brand & Visual Design",
  "Web3 Product Design",
  "AI-powered Product Experiences",
];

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

/** Most recent first. Source: Kelvin's CV (2026). */
export const experience: ExperienceItem[] = [
  {
    role: "Creative Lead · Web & Product Designer",
    company: "Activedge Technologies Ltd",
    period: "Feb 2022 — Present",
    summary:
      "Lead product design strategy and a team of designers. Directed design for the Introspec, PayEdge and TBWA Concept projects, designed an in-house logistics app, relaunched the company website, and built the design team's hiring framework. Increased company revenue by 60% through improved UX strategy and product optimisation.",
  },
  {
    role: "Creative Designer · Web Designer (Remote)",
    company: "Shelze Professional Services",
    period: "Jul 2021 — Jun 2023",
    summary:
      "Developed and maintained brand style guides for internal and client projects, and delivered branding, illustration and UI design across industries alongside product managers, developers and marketing teams.",
  },
  {
    role: "Creative Designer · UI Designer",
    company: "Brandcery Groups Ltd",
    period: "Jul 2021 — Nov 2021",
    summary:
      "Designed the corporate website and full visual identity system, supporting company positioning that attracted investment from AWS and PeachTech Lab (Washington DC). Delivered client projects worth up to $7,000 within three months.",
  },
  {
    role: "Creative Designer · Motion Designer",
    company: "Luvanex Builds Limited",
    period: "Jul 2021 — Nov 2021",
    summary: "Creative and motion design.",
  },
  {
    role: "Creative Designer · Motion Designer",
    company: "Lighthouse NG",
    period: "Dec 2019 — Sep 2020",
    summary:
      "Led a multidisciplinary creative team of designers, photographers and videographers. Relaunched a secure, responsive website and reduced media and print production costs by 75%.",
  },
  {
    role: "Design Intern",
    company: "CcHub",
    period: "Oct 2018 — Sep 2019",
    summary: "Created logos for startups and campaigns, and design work for print and digital sales and marketing.",
  },
];

export const about = {
  preview:
    "I work where product thinking, visual design and code meet. I like taking a messy problem, finding its structure, and turning it into an interface that feels obvious, then making sure it holds up as a system once it's built.",
  intro: [
    "I'm a Product Designer and Design Engineer. My work covers the whole path from an unclear problem to a shipped interface: framing the problem, mapping flows, designing the interface, and building or specifying it so it survives contact with real code.",
    "Over six years I've designed for fintech and SaaS companies. Today I'm Creative Lead at Activedge Technologies, where I lead product design strategy and a team of designers. Before that I worked across brand identity, web and motion design for agencies and startups, starting as a design intern at CcHub. I also mentor creatives and run design training for teams and volunteers.",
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
    "Motion design",
    "Design team leadership",
  ],
  // Source: Kelvin's CV (2026).
  tools: [
    "Figma",
    "Adobe Creative Suite",
    "Adobe XD",
    "After Effects",
    "CorelDRAW",
    "Framer",
    "Webflow",
    "WordPress",
    "JavaScript",
    "React (learning)",
    "Claude Code",
    "Cursor",
  ],
};

export const contactCta = {
  headline: "Have a good problem to *solve?*",
  body: "I'm always interested in meaningful products, thoughtful collaborations, and opportunities to create better digital experiences.",
  cta: "Get in touch",
};
