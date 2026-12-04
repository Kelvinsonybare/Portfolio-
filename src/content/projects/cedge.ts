import type { Project } from "@/lib/types";

// Source: the live site cedgetechnologies.com (read December 2026) and the
// hero banner Kelvin supplied. Only CEDGE's own content is used; leftover
// template text on the live site is not quoted.
const img = (name: string, alt: string, width: number, height: number, caption?: string) => ({
  src: `/images/projects/cedge/${name}.jpg`,
  alt,
  width,
  height,
  caption,
});

export const cedge: Project = {
  slug: "cutting-edge-technologies",
  title: "CuttingEdge Technologies",
  subtitle: "Engineering the infrastructure behind modern business",
  description:
    "Website design for Cutting Edge Techlabs, an enterprise infrastructure and technology solutions company.",
  intro:
    "Cutting Edge Techlabs Limited helps organisations design, modernise, secure, integrate and manage the environments behind mission-critical operations. The website had to make deep infrastructure expertise feel clear and credible to enterprise buyers.",
  categories: ["Web Design"],
  year: "2026",
  role: "Web design",
  client: "Cutting Edge Techlabs Limited",
  status: "Live",
  disciplines: ["Website design", "Information architecture", "Visual design"],
  tint: "#0B4F55",
  liveUrl: "https://cedgetechnologies.com",
  cover: img(
    "cover",
    "The CuttingEdge Technologies homepage hero: “Engineering the Infrastructure Behind Modern Business” beside a glowing globe with a tree growing from it, held on a phone.",
    2400,
    1500,
  ),
  featured: true,
  order: 10,
  published: true,
  sections: [
    {
      id: "brief",
      eyebrow: "The brief",
      heading: "Infrastructure is invisible until it fails",
      body: [
        "Cutting Edge works across data centres, cloud, cybersecurity, networking, observability and managed services, with enterprise infrastructure at the core. That is a lot of capability, and most of it is invisible to the people who rely on it.",
        "The site needed to lead with a single confident idea, then let technical buyers find the depth they need.",
      ],
      callout: "Engineering the infrastructure behind modern business.",
    },
    {
      id: "structure",
      eyebrow: "Structure",
      heading: "Four portfolios, four reasons to choose",
      body: [
        "The homepage moves from a bold promise to proof. Solutions are grouped into four clear portfolios instead of a long service list, followed by why organisations choose Cutting Edge and the industries it serves.",
      ],
      items: [
        { title: "Data centre · compute · storage", body: "The enterprise foundations the business is built on." },
        { title: "Cybersecurity · data protection", body: "Securing the environments that run critical operations." },
        { title: "Monitoring · IT operations", body: "Visibility and control across complex estates." },
        { title: "Networking & connectivity", body: "The links that keep everything else working." },
      ],
    },
    {
      id: "why",
      eyebrow: "Positioning",
      heading: "Requirements before products",
      body: [
        "The “why us” section reduces the company's approach to four short principles, each with its own line illustration: infrastructure-first, solution-led, architecture-driven and multi-domain capability.",
        "Industries served are presented as a simple set of tabs: oil and gas, financial institutions, government agencies, telecom and utilities, SMEs and large enterprises, and telemedicine.",
      ],
      images: [
        img(
          "why",
          "The “Why Organizations Choose Cutting Edge TECHLABS” section: a dark header band above four principles with line icons: Infrastructure-first, Solution-led, Architecture-driven and Multi-domain capability.",
          2000,
          1250,
        ),
      ],
    },
    {
      id: "visual",
      eyebrow: "Visual language",
      heading: "Deep teal, electric blue, a touch of green",
      body: [
        "Teal and blue carry the technical, trustworthy side of the brand; a lime-green accent marks every call to action. The hero image (a planet held on a phone, with a tree growing from it) frames infrastructure as something living that businesses grow on.",
      ],
      list: ["Excellence", "Dependability", "Growth", "Evolution"],
    },
  ],
};
