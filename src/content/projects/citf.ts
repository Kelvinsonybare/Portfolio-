import type { Project } from "@/lib/types";

// Source: Kelvin's "Commercial and Industrial Trade Fair Guidelines Identity"
// PDF (2024). Lorem-ipsum placeholder paragraphs in the guide's mockup pages
// were painted out of the rendered images; the designs are unchanged.
const img = (name: string, alt: string, caption?: string) => ({
  src: `/images/projects/citf/${name}.jpg`,
  alt,
  width: 1800,
  height: 1273,
  caption,
});

export const citf: Project = {
  slug: "commercial-industrial-trade-fair",
  title: "Commercial & Industrial Trade Fair",
  subtitle: "Identity guidelines for the Lagos trade fair, 2024",
  description:
    "Visual identity and brand guidelines for the Commercial and Industrial Trade Fair 2024 in Lagos: logos, type, colour and event collateral.",
  intro:
    "The Commercial and Industrial Trade Fair brings exhibitors across energy, ICT, food and drink, automobiles and more to the Lagos International Trade Fair Complex. For the 2024 edition (15–26 November) I designed the identity and a 36-page guideline covering logos, partners, typography, colour and how the brand shows up across the event.",
  categories: ["Brand Identity"],
  year: "2024",
  role: "Brand designer — identity and guidelines",
  client: "Commercial and Industrial Trade Fair (CITF)",
  status: "Delivered",
  disciplines: ["Logo design", "Brand guidelines", "Event branding", "Stationery & merchandise"],
  tint: "#1E6533",
  cover: {
    src: "/images/projects/citf/cover.jpg",
    alt: "CITF stationery on green: letterhead, envelopes and business cards with the burst logo and a green, yellow and red stripe.",
    width: 2400,
    height: 1500,
  },
  featured: false,
  order: 6,
  published: true,
  sections: [
    {
      id: "logo",
      eyebrow: "The logo",
      heading: "A burst of energy for a fair that brings everything together",
      body: [
        "The masterbrand logo is the fair's front-man: a burst of green, yellow and red petals beside a stacked wordmark. It works on dark and light grounds, in print and on screen.",
        "A landscape version solves tight widths (“there can only be one hero”), the icon stands alone once the brand is established, and an alternative wordmark swaps the O in COMMERCIAL for the burst when the fair wants to be more expressive.",
      ],
      imageLayout: "grid",
      images: [
        img("masterbrand-logo", "The CITF masterbrand logo: a green, yellow and red petal burst beside “Commercial and Industrial Trade Fair”."),
        img("icon", "The CITF masterbrand icon: the petal burst on a black rounded square."),
        img("alternative-logo", "The alternative CITF wordmark, with the burst replacing the O in COMMERCIAL, in black on white and white on black."),
      ],
    },
    {
      id: "system",
      eyebrow: "Type & colour",
      heading: "Two weights, three colours, plenty of white space",
      body: [
        "Typography uses Mont in just two weights: Heavy for sentence-case headlines with tight tracking, ExtraLight for body copy. Caps are saved for the occasional title.",
        "CITF Green leads every primary statement, with yellow and red from the logo as accents and a wider secondary palette for event signage.",
      ],
      swatches: [
        { name: "CITF Green", hex: "#1E6533", use: "All primary statements" },
        { name: "Yellow", hex: "#DA9C27", use: "Accent" },
        { name: "Red", hex: "#EC1E24", use: "Accent" },
        { name: "Lemon", hex: "#E8FDE3", use: "Soft grounds" },
        { name: "Grey", hex: "#D1D3D1", use: "Secondary" },
        { name: "Indigo", hex: "#6655CC", use: "Secondary" },
      ],
      imageLayout: "grid",
      images: [
        img("typography", "The typography introduction page: “Say hello to Mont Heavy, the typeface to make CITF we use beautiful.”"),
        img("caps", "A red guideline page: “Ever feel the need to shout? Us too.”, on using capitals sparingly."),
        img("palette", "The full CITF palette: green, yellow, red, lemon and white, plus grey, indigo, mulberry, hot pink and black."),
      ],
    },
    {
      id: "collateral",
      eyebrow: "How we look",
      heading: "From letterhead to lanyard",
      body: [
        "The tricolour stripe from the logo runs across every piece of collateral, so stationery, staff ID, merchandise and bags all read as one event.",
      ],
      imageLayout: "grid",
      images: [
        img("letterhead", "CITF letterhead front and back, with the logo and a tricolour corner stripe."),
        img("id-card", "A CITF event ID card and printed lanyard on yellow."),
        img("business-card", "CITF business cards on red."),
        img("mug", "A CITF mug on yellow."),
        img("water-bottle", "A branded CITF aluminium water bottle on green."),
        img("carrier-bags", "A CITF paper carrier bag on green."),
        img("shirt", "A CITF polo shirt and hoodie in white, green and yellow."),
      ],
      callout: "Welcome to Lagos Trade Fair 2024.",
    },
  ],
};
