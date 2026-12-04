import type { Project } from "@/lib/types";

// Source: Kelvin's "Project ZACCH — Brand Style" guidelines PDF (July 2026).
// Colour hex values were sampled from the rendered colour-system page; the
// guide names the colours but gives no codes. The product section uses the
// live platform at zacch.com.ng (read December 2026).
const img = (name: string, alt: string, width = 1800, height = 1012, caption?: string) => ({
  src: `/images/projects/zacch/${name}.jpg`,
  alt,
  width,
  height,
  caption,
});

export const zacch: Project = {
  slug: "zacch",
  title: "ZACCH",
  subtitle: "Zero Administration, Compliance-Centred Hub",
  description:
    "Brand identity and guidelines for ZACCH, a digital tax compliance platform built to take the complexity out of tax administration.",
  intro:
    "ZACCH is a digital tax compliance platform that simplifies, centralises and modernises tax administration for businesses and organisations across multiple states. Built to support the NTA 2025 framework, it combines compliance infrastructure, automation and AI. I designed its identity and brand guidelines: the symbol, the wordmark, the colour system and how the brand lives in the world.",
  categories: ["Brand Identity"],
  year: "2026",
  role: "Brand designer — logo, identity and guidelines",
  status: "Live",
  liveUrl: "https://www.zacch.com.ng",
  disciplines: ["Logo design", "Brand identity", "Brand guidelines", "Mockups"],
  tint: "#0A0A0A",
  cover: img(
    "cover",
    "The ZACCH brand guidelines cover: “Brand Guidelines” in heavy white type on black, a gold edge stripe, an outlined Z symbol and the ZACCH logo.",
    2400,
    1500,
  ),
  featured: true,
  order: 5,
  published: true,
  sections: [
    {
      id: "positioning",
      eyebrow: "Positioning",
      heading: "The intelligent hub for modern tax compliance",
      body: [
        "Tax administration is usually fragmented, manual and complex. ZACCH's promise is to move organisations from that to a streamlined, connected, technology-driven experience, and the brand has to carry that promise of clarity.",
      ],
      items: [
        { title: "Intelligent", body: "Powered by technology and AI-driven capabilities." },
        { title: "Compliant", body: "Built around structured tax and regulatory requirements." },
        { title: "Efficient", body: "Designed to reduce administrative complexity." },
        { title: "Trustworthy", body: "Supporting accuracy, transparency and accountability." },
        { title: "Scalable", body: "Designed for multi-state operations and growing organisations." },
        { title: "Modern", body: "Bringing digital innovation to tax administration." },
      ],
    },
    {
      id: "logo",
      eyebrow: "The logo",
      heading: "From complexity to clarity",
      body: [
        "The logo pairs a geometric symbol with a bold, lowercase “zacch” wordmark. The symbol's forward-facing, angular form doubles as the Z.",
      ],
      items: [
        { title: "Direction and progress", body: "A forward-facing form that suggests movement towards a more efficient compliance future." },
        { title: "Structure and order", body: "Angular construction that reflects systems, frameworks and processes." },
        { title: "Connection", body: "Interlocking parts that read as systems working together in one ecosystem." },
        { title: "Transformation", body: "Movement from complexity to clarity, the core promise of ZACCH." },
      ],
      imageLayout: "grid",
      images: [
        img("symbol-grid", "The gold ZACCH symbol beside its construction grid on black."),
        img("primary-logo-light", "The primary ZACCH logo in gold and black on white, shown alone and on its construction grid."),
      ],
    },
    {
      id: "colour",
      eyebrow: "Colour",
      heading: "Deep charcoal, ZACCH gold",
      body: [
        "A strong dark foundation stands for trust, stability, security and governance. Gold adds energy and distinction, and is used strategically: for key information, calls to action and important interface elements.",
      ],
      swatches: [
        { name: "Deep Charcoal", hex: "#000000", use: "Text, backgrounds, headings" },
        { name: "ZACCH Gold", hex: "#C8A74A", use: "Accents, calls to action" },
        { name: "White", hex: "#FFFFFF", use: "Reverse logo, light grounds" },
      ],
      images: [
        img(
          "colour-system",
          "The ZACCH colour system page: the logo in four colour combinations on white, black and gold.",
        ),
      ],
    },
    {
      id: "product",
      eyebrow: "In the product",
      heading: "The brand at work on a live tax platform",
      body: [
        "The identity now runs the live ZACCH platform: gold calls to action on deep charcoal, the Z symbol in the header and a dashboard that keeps filings, deadlines and compliance in one view.",
        "ZACCH helps Nigerian businesses file PAYE, withholding tax, direct assessment, companies' income tax, VAT and levies in one place, with every rate and formula built in so there are no manual calculations.",
      ],
      images: [
        img(
          "website-hero",
          "The zacch.com.ng homepage: “We make filing your taxes fast, easy, and 100% accurate.” beside a dark tax dashboard showing filed, upcoming, score and pending figures.",
          2000,
          1250,
        ),
        img(
          "website-modules",
          "The “Choose your module” section: nine cards for PAYE, withholding tax, direct assessment, companies' income tax, VAT, transfer pricing, annual returns, tax audit support and tax consultants.",
          1800,
          2502,
        ),
      ],
    },
    {
      id: "applications",
      eyebrow: "Applications",
      heading: "One mark, everywhere",
      body: [
        "The symbol works as an app icon on its own, and the gold diagonal stripe from the guidelines becomes a pattern for merchandise and signage.",
      ],
      imageLayout: "grid",
      images: [
        img("app-icon", "The ZACCH app icon on a phone home screen, with a notification badge."),
        img("merch", "A canvas tote with the gold ZACCH stripe, and a lanyard and staff ID card with the ZACCH logo."),
        img("primary-logo-dark", "The primary ZACCH logo in gold and white on black, shown alone and on its construction grid."),
        img("stripe", "The ZACCH symbol set on a bold gold and white diagonal stripe across black."),
      ],
      callout: "Zero administration. Compliance at the centre.",
    },
  ],
};
