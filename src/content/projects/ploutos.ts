import type { Project } from "@/lib/types";

// Source: the live site ploutospage.com (read December 2026) and Kelvin's hero
// screenshot. The site's stat counters showed 0 at load (animated counters),
// so no figures are quoted. Kelvin's exact role is not stated on the site.
const img = (name: string, alt: string, width = 1800, height = 994) => ({
  src: `/images/projects/ploutos/${name}.jpg`,
  alt,
  width,
  height,
});

export const ploutos: Project = {
  slug: "ploutos-page",
  title: "Ploutos Page",
  subtitle: "Financial management for small and growing businesses",
  description:
    "Website design for Ploutos Page, which helps Nigerian small businesses keep records, track stock, stay tax-ready and become bankable.",
  intro:
    "Ploutos Page helps businesses manage their finances, track inventory, stay tax-ready and build reliable financial records without the complexity. It serves two very different customers through two products: OWA for market traders and MedBooks for healthcare businesses. The website had to explain both, simply, to people who have never had a finance team.",
  categories: ["Web Design", "Product Design"],
  year: "2026",
  role: "Web designer",
  client: "Ploutos Page Limited",
  status: "Live",
  disciplines: ["Website design", "Information architecture", "UI illustration"],
  tint: "#0E1F33",
  liveUrl: "https://www.ploutospage.com",
  cover: img(
    "cover",
    "The Ploutos Page homepage hero on deep navy: “Your business deserves to be seen, understood and ready to grow.” beside a card showing daily activity flowing into a monthly business summary.",
    2400,
    1500,
  ),
  featured: false,
  order: 11.5,
  published: true,
  sections: [
    {
      id: "problem",
      eyebrow: "The problem",
      heading: "A busy business isn't always a visible business",
      body: [
        "Millions of small businesses run on cash and memory, with no records, tax compliance or audited accounts. Banks cannot see them, so they cannot get the credit they need to grow.",
        "The hero makes the promise concrete: a small diagram shows sales, voice-note records and stock counts flowing into one monthly summary with profit over time, stock reconciled and tax records organised.",
      ],
      callout: "Your business deserves to be seen, understood and ready to grow.",
    },
    {
      id: "products",
      eyebrow: "Two products",
      heading: "One finance team, two industries",
      body: [
        "Each product gets its own card, colour and illustration so the right customer recognises themselves straight away: purple OWA with a market stall and a WhatsApp voice note, blue MedBooks with pharmacy, hospital, diagnostics and distributor icons and a weekly checklist.",
      ],
      items: [
        {
          title: "OWA, for market traders",
          body: "Daily sales and stock by WhatsApp voice note, monthly profit reports, tax-ready and audited books, and the OWA Co-operative for savings and inventory loans.",
        },
        {
          title: "MedBooks, for healthcare businesses",
          body: "Weekly bookkeeping, tax filing, inventory assurance, HMO claims tracking and audited accounts for pharmacies, hospitals, clinics and distributors.",
        },
      ],
      images: [img("products", "The “One finance team. Two industries.” section: a purple OWA card with a market stall illustration and a blue MedBooks card with healthcare icons.")],
    },
    {
      id: "journey",
      eyebrow: "How it works",
      heading: "From invisible to bankable",
      body: [
        "The service is explained as a five-step journey, each step with its own small illustration rather than a block of text.",
      ],
      stepsLabel: "The customer journey",
      steps: ["Sign up", "Stock counted", "Weekly books", "Audited & filed", "Finance unlocked"],
      images: [img("how-it-works", "The five-step “From invisible to bankable” journey: sign up, stock counted, weekly books, audited and filed, finance unlocked, each with a mini illustration.")],
    },
    {
      id: "technology",
      eyebrow: "Technology",
      heading: "Powered by Pepcode and AuditMe",
      body: [
        "Behind both products are two software engines Ploutos Page built: Pepcode, the bookkeeping engine that records, reconciles and reports, and AuditMe, the audit engine for certified, bank-ready accounts. Customers never need to learn them; the team uses them to do the work.",
        "The site shows this as a simple diagram, with the two products sitting on top of the two engines, so trust in the technology is visible without technical jargon.",
        "Each part of the family has its own website too: see the OWA, Pepcode and AuditMe case studies.",
      ],
      images: [img("technology", "The technology section on navy: OWA and MedBooks cards connected down to Pepcode, the bookkeeping engine, and AuditMe, the audit engine.")],
    },
    {
      id: "mobile",
      eyebrow: "Mobile",
      heading: "Built for the phone in a trader's hand",
      imageLayout: "grid-3",
      images: [img("mobile", "The Ploutos Page homepage on a phone: the hero headline and buttons stacked in a single column.", 780, 1688)],
      callout: "Every business deserves the financial clarity to grow.",
    },
  ],
};
