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
  "https://www.ploutospage.com",
  "https://harmonyedge.ai",
  "https://pepcodeinc.com",
  "https://auditme.com.ng",
  "https://www.owabypepcode.com.ng",
  "https://securepull.com",
  "https://edgepathafrica.com",
  "https://kelvinsonybare-learnable.vercel.app",
  "https://bluetellura.app",
  "https://folaygroup.com",
  "https://openfield.com.ng",
  "https://thewestburylekki.com",
  "https://dandogodesign.com",
  "https://dandogofarm.com",
  "https://poccofoods.com",
];

export const navItems: { label: string; href: string; download?: boolean }[] = [
  { label: "Work", href: "/work" },
  { label: "About", href: "/about" },
  { label: "Resume", href: "/resume/kelvin-sonybare-resume.pdf", download: true },
  { label: "Contact", href: "/contact" },
];

export const hero = {
  headline: "I design products people *trust,* and build them too.",
  intro:
    "I'm Kelvin Sonybare, a product designer and design engineer based in Lagos. For over six years I've led design for fintech, SaaS, safety and learning products, turning complex problems into experiences that feel simple, from brand identity and interface to working code.",
  /** Short proof points under the intro. Facts from Kelvin's CV and this portfolio only. */
  proof: ["6+ years leading product and brand design", "+60% revenue growth through UX strategy", "3 live products, brand to build"],
  /** Projects shown beside the headline, by slug. */
  showcase: ["learnable", "safeng", "movex"],
  primaryCta: { label: "See selected work", href: "/#work" },
  secondaryCta: { label: "Download resume", href: "/resume/kelvin-sonybare-resume.pdf" },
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

/** Recommendations, quoted exactly as written. Source noted for each. */
export const testimonials = [
  {
    /** The recommendation is split only for layout: `lead` is set large, `rest`
     * as body copy. Together they are the full quote, word for word. */
    lead: "Kelvin is exceptionally talented, with a sharp eye for design and the ability to turn complex ideas into compelling visuals.",
    /** Words in `lead` set in the italic serif accent. */
    emphasis: "compelling visuals.",
    rest: "He pairs creativity with technical know-how, ensuring our platforms look great and perform seamlessly. He’s proactive, dependable, and a true team player, always bringing fresh ideas, meeting deadlines, and supporting our marketing goals.",
    name: "Samuel Alabi, MBA",
    title: "Head of Marketing, ActivEdge Technologies",
    relationship: "Worked with Kelvin on the same team",
    source: "LinkedIn recommendation",
    date: "October 2025",
  },
];

export const about = {
  preview:
    "I work where product thinking, visual design and code meet. I like taking a messy problem, finding its structure, and turning it into an interface that feels obvious, then making sure it holds up as a system once it's built.",
  /** About page headline; words in *asterisks* use the italic accent serif. */
  headline:
    "A multidisciplinary creative shaping brands, digital products and web experiences that feel clear, useful and *impossible to ignore.*",
  intro: [
    "I'm a multidisciplinary creative and digital product professional, working across product design, UI/UX, creative direction, web design and development, and digital strategy. I combine creative thinking, technology and business understanding to turn complex ideas into functional, intuitive, user-centred digital experiences.",
    "My career grew from visual communication and brand design into product design, UX, web development and digital product innovation. Over six years I've designed for fintech and SaaS companies. Today I'm Creative Lead at Activedge Technologies, where I lead product design strategy and a team of designers. I started as a design intern at CcHub, and I also mentor creatives and run design training for teams and volunteers.",
  ],
  /** How Kelvin works, in order. */
  process: [
    { title: "Understand the problem", body: "Start from what is actually broken, for whom, and why it matters to the business." },
    { title: "Research user needs", body: "Talk to and observe the people the product serves before deciding anything." },
    { title: "Map user journeys", body: "Lay out the paths people take, and where they get stuck." },
    { title: "Wireframe", body: "Find the structure and flow before any visual polish." },
    { title: "Design the interface", body: "Turn the structure into clear, consistent screens built on a system." },
    { title: "Prototype", body: "Make it clickable early, so ideas are tested rather than debated." },
    { title: "Build with developers", body: "Work alongside engineering to bring the solution to life, not hand it over and walk away." },
  ],
  expertise: [
    "Product Design and UI/UX Design",
    "Creative Direction and Brand Identity",
    "Web Design and Development",
    "User Research and Experience Strategy",
    "Design Systems and Prototyping",
    "Landing Page Design and Optimisation",
    "Digital Product Strategy",
    "Marketing and Visual Communication",
  ],
  direction: {
    interests: ["Fintech", "SaaS", "Digital transformation", "Product engineering"],
    body: "I want to work with ambitious, collaborative teams where design is treated as a strategic problem-solving tool, not just visual decoration.",
    ambition:
      "Long term, I want to help build meaningful digital products that solve real problems, serve real users and create measurable value.",
  },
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
