import type { Project } from "@/lib/types";

// Sources: Kelvin's "Maritama Group final" brand PDF (blue and green identity,
// November 2024) and an earlier "Maritama Group" logo exploration in orange and
// red (also November 2024), shown here as an earlier route.
const img = (name: string, alt: string, width = 1800, height = 1200, caption?: string) => ({
  src: `/images/projects/maritama/${name}.jpg`,
  alt,
  width,
  height,
  caption,
});

export const maritama: Project = {
  slug: "maritama-group",
  title: "Maritama Group",
  subtitle: "Logo and brand identity",
  description:
    "Logo and brand identity for Maritama Group: a bold geometric M in blue and green, a brand pattern, and applications from signage to staff wear.",
  intro:
    "Maritama Group needed a mark that could stand for leadership, growth and stability across its businesses. I designed the logo, its brand pattern, colour and type, and showed how the identity works in offices, on billboards and on merchandise.",
  categories: ["Brand Identity"],
  year: "2024",
  role: "Brand designer — logo and identity",
  client: "Maritama Group",
  disciplines: ["Logo design", "Brand identity", "Brand pattern", "Mockups"],
  tint: "#2B3F9E",
  cover: img(
    "cover",
    "A Maritama Group office: blue booth seating beside a dark blue wall with the white Maritama logo and a large blue and green M symbol.",
    2400,
    1500,
  ),
  featured: false,
  order: 7,
  published: true,
  sections: [
    {
      id: "logo",
      eyebrow: "The logo",
      heading: "Forward direction, built from two shapes",
      body: [
        "The icon combines two bold geometric forms. The blue segment, a stylised M, points forward and carries trust and reliability; the green shape beside it brings vitality and sustainability. Together with a strong, bold typeface they speak to leadership, progress and growth.",
      ],
      images: [
        img("logo-concept", "The Maritama logo concept page: the blue and green M icon with the wordmark, a bus shelter advert at night and the logo on a blue gradient."),
      ],
    },
    {
      id: "pattern",
      eyebrow: "Brand pattern",
      heading: "A pattern made from the mark",
      body: [
        "Repeated and interlocked, the logo's two shapes become a brand pattern that signals unity and forward momentum. It scales from a full-height billboard to a T-shirt print.",
      ],
      imageLayout: "grid",
      images: [
        img("pattern", "The Maritama brand pattern: interlocking blue and green chevrons forming large M shapes."),
        img("billboard", "A Maritama billboard covered in the blue and green pattern, with the logo on a blue band below."),
      ],
    },
    {
      id: "colour",
      eyebrow: "Colour & type",
      heading: "Blue, green and purple, set in Mazzard",
      body: [
        "Maritama Blue and Green lead, with a deep purple and a blue gradient for range. Mazzard, a clean modern sans-serif, pairs with the bold geometry of the logo and stays readable at every size.",
      ],
      swatches: [
        { name: "Maritama Blue", hex: "#4475BA", use: "Primary" },
        { name: "Maritama Green", hex: "#85C341", use: "Primary" },
        { name: "Maritama Purple", hex: "#5F2D91", use: "Secondary" },
      ],
      imageLayout: "grid",
      images: [
        img("colour", "The Maritama colour page: blue, purple, green and gradient swatches beside the logo in five colourways."),
        img("type-cards", "Mazzard typography in bold, medium and light, with Maritama business cards on a blue gradient."),
      ],
    },
    {
      id: "applications",
      eyebrow: "Applications",
      heading: "Worn, carried and seen",
      images: [
        img("merch", "Maritama merchandise: white T-shirts with the pattern, a polo shirt with the logo, and a staff ID card on a patterned lanyard."),
      ],
      callout: "Leadership, progress and growth, in one forward-facing mark.",
    },
    {
      id: "exploration",
      eyebrow: "Exploration",
      heading: "An earlier route: orange and red",
      body: [
        "Before landing on blue and green, an earlier route explored a warmer mark: a sweeping form inside an orange-to-red square, with Maritama Midnight Blue, Red and Orange.",
      ],
      imageLayout: "grid-3",
      images: [
        img("early-dark", "The orange-red Maritama logo on midnight blue.", 900, 900),
        img("early-gradient", "The white Maritama logo on an orange-to-midnight gradient.", 900, 900),
        img("early-palette", "The earlier Maritama palette: gradient, Midnight Blue #101128, Red #D92B27, Orange #F47B20 and white.", 900, 900),
      ],
    },
  ],
};
