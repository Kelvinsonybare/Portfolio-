import type { Project } from "@/lib/types";

// Source: Kelvin's "Dr Obinna Ike Brand Guidelines" PDF (Version 1.0, June
// 2026). Page 8 (Don'ts / Layouts) is not shown: it contains leftover content
// from another brand's template.
const img = (name: string, alt: string, caption?: string) => ({
  src: `/images/projects/obinna-ike/${name}.jpg`,
  alt,
  width: 1800,
  height: 1012,
  caption,
});

export const obinnaIke: Project = {
  slug: "dr-obinna-ike",
  title: "Dr. Obinna Ike",
  subtitle: "Personal brand identity and style guide",
  description:
    "A personal brand for Dr. Obinna Ike: an O·I monogram, a classic serif wordmark, a restrained colour system and a style guide to hold it together.",
  intro:
    "A personal brand has to work across industries, platforms and every stage of a career. For Dr. Obinna Ike I designed a monogram that stands on its own, a wordmark with authority, and a style guide covering typography, colour and use.",
  categories: ["Brand Identity"],
  year: "2026",
  role: "Brand designer — identity and style guide",
  client: "Dr. Obinna Ike",
  disciplines: ["Logo design", "Personal branding", "Style guide"],
  tint: "#0B0F1A",
  cover: img("cover", "The Dr. Obinna Ike style guide cover: “Styleguide” in white and gold on black, with the monogram faint in the background."),
  featured: false,
  order: 10,
  published: true,
  sections: [
    {
      id: "monogram",
      eyebrow: "The monogram",
      heading: "O and I, in one mark",
      body: [
        "The symbol fuses the initials O and I into a single shape that is simple, memorable and recognisable even without the name beside it.",
      ],
      items: [
        { title: "The circular form", body: "Wholeness, continuity, unity, growth and a complete vision, with a sense of movement." },
        { title: "The vertical element", body: "Direction, progress, leadership and purpose: an upward line that speaks to ambition." },
      ],
      callout: "Distinctive in identity. Purposeful in direction. Complete in vision.",
      imageLayout: "grid",
      images: [
        img("logo", "The Dr. Obinna Ike logo, monogram above the OBINNA IKE wordmark, in black on white and white on black, beside a gold panel."),
        img("monogram", "The O·I monogram in six versions: black, white, grey, red, navy and gold."),
      ],
    },
    {
      id: "wordmark",
      eyebrow: "Wordmark & type",
      heading: "Modern symbol, classic name",
      body: [
        "The OBINNA IKE wordmark is set in an elegant serif for experience, intelligence and legacy. The contrast is deliberate: a contemporary symbol paired with type that carries heritage and credibility.",
        "Supporting typography uses modern geometric sans-serifs, led by Syne for headlines, to keep communications clear and current.",
      ],
      imageLayout: "grid",
      images: [
        img("wordmark", "The OBINNA IKE serif wordmark in black on white and white on black."),
        img("typography", "The typography page: “Powerful, unique & authentic” set in Syne, with large letterforms."),
      ],
    },
    {
      id: "colour",
      eyebrow: "Colour",
      heading: "Black and white, with gold and deep red",
      body: [
        "The primary system is intentionally minimal. Black brings authority, strength and timelessness; white brings clarity and balance. Gold, deep red and slate add warmth and range.",
      ],
      swatches: [
        { name: "Black", hex: "#000000", use: "Primary: authority, strength" },
        { name: "White", hex: "#FFFFFF", use: "Primary: clarity, balance" },
        { name: "Gold", hex: "#B8860B", use: "Accent" },
        { name: "Deep Red", hex: "#840505", use: "Accent" },
        { name: "Slate", hex: "#445055", use: "Support" },
      ],
      imageLayout: "grid",
      images: [
        img("colours", "The colour system page: black, white, gold, deep red and slate bars with their hex codes."),
        img("summary", "The brand summary page with “marketing appearance” and “business appearance” panels in red, white and gold."),
      ],
    },
  ],
};
