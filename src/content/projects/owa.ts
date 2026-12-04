import type { Project } from "@/lib/types";

// Source: the live site owabypepcode.com.ng (read December 2026). OWA is a
// Ploutos Page product; Kelvin's exact role on the site is not stated there.
const img = (name: string, alt: string, width: number, height: number) => ({
  src: `/images/projects/owa/${name}.jpg`,
  alt,
  width,
  height,
});

export const owa: Project = {
  slug: "owa",
  title: "OWA by Pepcode",
  subtitle: "Smart bookkeeping for every market woman",
  description:
    "Website design for OWA, an agent-led bookkeeping service that helps Nigerian market women track sales, manage stock and grow, with no smartphone required.",
  intro:
    "OWA helps market women track sales, manage stock and grow their businesses, with support from trained agents who visit them in their market. Many of its customers are excluded from tech, so the website had to feel warm, human and familiar rather than like software.",
  categories: ["Web Design"],
  year: "2026",
  role: "Web designer",
  client: "OWA by Pepcode (Ploutos Page)",
  status: "Live",
  disciplines: ["Website design", "Content structure", "Responsive design"],
  tint: "#4B2A7B",
  liveUrl: "https://www.owabypepcode.com.ng",
  cover: img(
    "cover",
    "The OWA homepage: “Smart Bookkeeping for Every Market Woman” in purple above photos of market women, including an OWA agent in a purple shirt.",
    2400,
    1500,
  ),
  featured: false,
  order: 11.6,
  published: true,
  sections: [
    {
      id: "people",
      eyebrow: "The audience",
      heading: "Built around people, not software",
      body: [
        "OWA is bookkeeping delivered by people: friendly, trained agents go to the market, help record stock and set up the books. The site leads with real photos of market women and agents in OWA purple, and three promises up front.",
      ],
      items: [
        { title: "No smartphone required", body: "Records can live in a paper or digital logbook." },
        { title: "We meet you where you are", body: "Agents come to the stall, in the market." },
        { title: "We speak your language", body: "Support from people who understand the market." },
      ],
    },
    {
      id: "features",
      eyebrow: "What OWA does",
      heading: "Six things, in plain words",
      body: [
        "Inventory management, sales and expense tracking, debt management, weekly summaries, offline and agent support, and a digital or paper logbook. Each is described in one short line a trader would actually use: “Keep track of who owes you and how much.”",
      ],
      images: [
        img("features", "The OWA features section: a photo of a market woman with three promise tags, above two soft cards listing six features with simple icons.", 1800, 1019),
      ],
    },
    {
      id: "how",
      eyebrow: "How it works",
      heading: "Four steps, from stall to logbook",
      stepsLabel: "How OWA works",
      steps: ["An agent visits your stall", "We record your inventory and expenses", "You get a personalised logbook", "We check in regularly"],
      images: [img("how-it-works", "The OWA “How it works” band in deep purple: a photo of an agent with a trader beside four checked steps.", 1800, 569)],
    },
    {
      id: "mission",
      eyebrow: "Mission",
      heading: "Why OWA exists",
      body: [
        "Every market woman deserves the tools to grow her business, but many are excluded from tech. OWA answers with a simple bookkeeping process supported by real people. The site closes with a recruitment section for OWA agents, who earn an income while helping traders grow.",
      ],
      imageLayout: "grid",
      images: [
        img("why", "The “Why we created OWA” section with a purple wave line and a Contact us button.", 1800, 556),
        img("agent", "The “Become an OWA agent” section with a photo of four smiling agents in purple OWA shirts.", 1800, 612),
      ],
      callout: "Financial empowerment for market women across Nigeria.",
    },
    {
      id: "mobile",
      eyebrow: "Mobile",
      heading: "On the phones agents carry",
      imageLayout: "grid-3",
      images: [img("mobile", "The OWA homepage on a phone: headline, Contact us button and a market photo.", 780, 1688)],
    },
  ],
};
