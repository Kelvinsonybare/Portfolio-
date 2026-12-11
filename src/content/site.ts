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

/**
 * Home page (canvas layout). Facts here come from Kelvin's CV, his case studies
 * and this site's existing copy; nothing is invented.
 */
export const home = {
  hero: {
    lines: ["Products people trust.", "Designed with care.", "Built in code."],
    intro:
      "Hi, I'm Kelvin, a Product Designer and Design Engineer in Lagos. For over six years I've designed fintech, SaaS, safety and learning products, from brand identity and interface to working code.",
    workedWith: ["Activedge Technologies", "PayEdge", "Shelze", "Brandcery", "Lighthouse NG", "CcHub", "Pepcode", "Openfield"],
  },
  /** Cards drifting beside the hero. `kind` sets how the image is framed. */
  shots: [
    { slug: "hris", label: "HRIS", tag: "HR system", src: "/images/projects/hris/screen-hero.jpg", kind: "phone", tint: "#E8EEF9" },
    { slug: "learnable", label: "LearnAble", tag: "Learning", src: "/images/projects/learnable/screen-question.jpg", kind: "phone", tint: "#FFF1DD" },
    { slug: "payedge", label: "PayEdge", tag: "Social", src: "/images/projects/social-campaigns/payedge-scf-60-seconds.jpg", kind: "post" },
    { slug: "pepcode", label: "Pepcode", tag: "Website", src: "/images/projects/pepcode/mobile.jpg", kind: "phone", tint: "#EAF2EE" },
    { slug: "carone", label: "CarOne", tag: "Brand", src: "/images/projects/carone/logo-on-yellow.jpg", kind: "square" },
    { slug: "ploutos-page", label: "Ploutos Page", tag: "Website", src: "/images/projects/ploutos/mobile.jpg", kind: "phone", tint: "#EFEAF8" },
    { slug: "auditme", label: "AuditMe", tag: "Website", src: "/images/projects/auditme/mobile.jpg", kind: "phone", tint: "#E6F1F7" },
    { slug: "openfield", label: "Openfield", tag: "Brand", src: "/images/projects/openfield/logo-gradient.jpg", kind: "square" },
    { slug: "learnable", label: "LearnAble", tag: "Learning", src: "/images/projects/learnable/screen-correct.jpg", kind: "phone", tint: "#E7F5EC" },
    { slug: "social-campaigns", label: "ActivEdge", tag: "Social", src: "/images/projects/social-campaigns/activedge-security-layers.jpg", kind: "post" },
    { slug: "owa", label: "OWA", tag: "Website", src: "/images/projects/owa/mobile.jpg", kind: "phone", tint: "#F5ECE4" },
    { slug: "cutting-edge-technologies", label: "CuttingEdge", tag: "Brand", src: "/images/projects/cedge/logo-on-green.jpg", kind: "square" },
  ],
  /** Selected work carousel, in order. */
  selected: ["hris", "payedge", "safeng", "learnable", "movex", "alo"],
  whyMe: {
    statement:
      "My strength is the space between design and engineering. I take a messy problem, find its structure, and turn it into an interface that feels obvious, then build it so it holds up.",
    stats: [
      { value: "6+", label: "years leading product and brand design" },
      { value: "+60%", label: "revenue growth through UX strategy" },
      { value: "3", label: "live products, brand to build" },
    ],
    image: { src: "/images/projects/hris/screen-roles.jpg", alt: "The HRIS app on a phone, showing roles and permissions." },
  },
  /** Brand identity grid, by slug. */
  identities: ["kora-seasoning", "zacch", "maritama-group", "commercial-industrial-trade-fair", "bluetellura", "shelze", "dr-obinna-ike", "openfield", "cutting-edge-technologies"],
  services: [
    {
      title: "Product Design (UI/UX)",
      body: "Web and mobile products shaped around what people need and what the business is trying to achieve, from flows and wireframes to polished, tested interfaces.",
      tags: ["User flows", "Wireframes", "Interface design", "Prototyping", "UX architecture"],
    },
    {
      title: "Design Systems",
      body: "The rules behind the screens: tokens, components and patterns that keep a product consistent as it grows and make it faster to build.",
      tags: ["Component libraries", "Design tokens", "UI consistency", "Scalable patterns"],
    },
    {
      title: "Web Design & Engineering",
      body: "Responsive websites and landing pages, designed and then built, so what goes live is what was designed.",
      tags: ["Responsive websites", "Landing pages", "CMS", "Frontend development"],
    },
    {
      title: "Brand & Visual Identity",
      body: "Identities with a reason behind every mark: logo, colour, type and guidelines, then carried into products, print and campaigns.",
      tags: ["Brand identity", "Art direction", "Guidelines", "Marketing design"],
    },
  ],
  /** "How I work" paragraph: each part is a chip and the sentence that follows it. */
  process: [
    { chip: "Understand", text: "I start from what is actually broken, for whom, and why it matters to the business." },
    { chip: "Research", text: "Then I talk to and observe the people the product serves, and map the paths they take and where they get stuck." },
    { chip: "Wireframe", text: "I find the structure and the flow before any visual polish," },
    { chip: "Design", text: "then turn it into clear, consistent screens built on a system." },
    { chip: "Prototype", text: "It becomes clickable early, so ideas are tested rather than debated." },
    { chip: "Build", text: "Finally I work alongside engineering, or write the front-end myself, so the solution comes to life instead of being handed over." },
  ],
  /** Things Kelvin built in code, beyond the mockup. */
  built: [
    { slug: "hris", note: "A secure, multi-tenant HR system where each person sees exactly what their role allows.", type: "Web app", stackNote: "Next.js · Supabase" },
    { slug: "learnable", note: "An inclusive learning app with 25 activities, audio for every instruction and a parent dashboard.", type: "Live MVP", stackNote: "Next.js · Supabase" },
    { slug: "alo", note: "A reading and listening app for African stories, on the web and iPhone, with offline reading.", type: "Web + iPhone", stackNote: "Next.js · Expo" },
    { slug: "safeng", note: "A community safety platform: report an incident in four steps, read alerts you can trust.", type: "Live prototype", stackNote: "HTML · CSS · JS" },
    { slug: "movex", note: "A delivery brand and a working demo: book, track and manage parcels across Lagos.", type: "Live demo", stackNote: "JS · Python" },
  ],
  faq: [
    {
      q: "What kind of work do you take on?",
      a: "Product design for web and mobile, design systems, websites and landing pages that I design and build, and brand identities. I do my best work where design has a real impact on users and on the business.",
    },
    {
      q: "Do you design and code?",
      a: "Yes. I design in Figma and build front-ends in code, from marketing sites to full products like LearnAble and HRIS. It means designs arrive ready for engineering, and I can ship them myself.",
    },
    {
      q: "Are you open to new roles or projects?",
      a: "Yes: product design and design engineering roles, and selected freelance projects.",
    },
    {
      q: "Where are you based?",
      a: "Lagos, Nigeria. I've worked both on site and remotely with teams.",
    },
    {
      q: "How do we start?",
      a: "Send me an email or a WhatsApp message with a line about the product and what you need. I'll reply with a few questions and a time to talk.",
    },
  ],
};
