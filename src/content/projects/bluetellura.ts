import type { Project } from "@/lib/types";

// Source: Kelvin's "Bluetellura Brand" presentation PDF (2025). Two leftover
// "Maritama" layer labels on the typography page were painted out of the
// rendered image.
const img = (name: string, alt: string, caption?: string) => ({
  src: `/images/projects/bluetellura/${name}.jpg`,
  alt,
  width: 1800,
  height: 1200,
  caption,
});

export const bluetellura: Project = {
  slug: "bluetellura",
  title: "Bluetellura",
  subtitle: "Brand identity for a consulting and transformation firm",
  description:
    "Logo and brand identity for Bluetellura, a firm working across project management, digital transformation and business consulting.",
  intro:
    "Bluetellura helps businesses and professionals through practical, results-driven solutions in project management, digital transformation and business consulting. I designed the logo and brand presentation: the mark, a palette built entirely from blues, typography and the identity applied to real touchpoints.",
  categories: ["Brand Identity"],
  year: "2025",
  role: "Brand designer — logo and identity",
  client: "Bluetellura",
  disciplines: ["Logo design", "Brand identity", "Brand presentation", "Mockups"],
  tint: "#015499",
  liveUrl: "https://bluetellura.app",
  cover: img("cover", "The Bluetellura brand presentation cover: the logo on navy beside a photo of five confident professionals, above the white Bluetellura symbol on a blue gradient."),
  featured: false,
  order: 8,
  published: true,
  sections: [
    {
      id: "logo",
      eyebrow: "The logo",
      heading: "Growth, innovation and reliability",
      body: [
        "The symbol is a single folded, forward-leaning form: a shape that reads as both a shield and a ribbon in motion. The blue speaks to trust, professionalism and clarity, while the modern construction reflects a forward-thinking firm.",
        "It is built to work across every touchpoint, from digital platforms to physical assets.",
      ],
      images: [img("logo", "The Bluetellura logo explanation page: the logo on navy and on a blue gradient beside the full-colour logo on white.")],
    },
    {
      id: "colour",
      eyebrow: "Colour & type",
      heading: "A palette made only of blues",
      body: [
        "Every colour is a blue, chosen for the qualities that matter in project management and consulting: trust, professionalism and innovation. A clean white ground keeps everything clear.",
        "Mazzard, a modern sans-serif, pairs with the bold logo and keeps text readable and approachable.",
      ],
      swatches: [
        { name: "Deep Blue", hex: "#015499", use: "Strength, reliability, confidence" },
        { name: "Teal Blue", hex: "#0679A2", use: "Trust, balance, professionalism" },
        { name: "Light Blue", hex: "#82B3E0", use: "Clarity, communication, innovation" },
      ],
      imageLayout: "grid",
      images: [
        img("colour", "The Bluetellura palette: Deep Blue, Light Blue and Teal Blue panels with a photo of a woman in a hard hat at a window."),
        img("typography", "The Mazzard type page: weights from bold to light on navy and a blue gradient, beside the Bluetellura logo."),
      ],
    },
    {
      id: "applications",
      eyebrow: "Brand assets",
      heading: "From a business card to a company car",
      body: ["The identity carries across a staff lanyard and ID, business cards and a vehicle wrap."],
      images: [img("assets", "Bluetellura brand assets: a lanyard and ID card, business cards, and a black and white SUV wrapped with the logo and a blue sweep.")],
      callout: "Trust, clarity and forward momentum, in one blue mark.",
    },
  ],
};
