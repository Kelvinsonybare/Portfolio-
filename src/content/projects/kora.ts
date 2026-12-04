import type { Project } from "@/lib/types";

// Source: Kelvin's "KORA Seasoning — Logo & Brand Identity Design" document
// (open bid response, Route 05, 2026). An identity proposal, not a
// shipped brand: the copy says so and claims no market results.
const img = (name: string, alt: string, width: number, height: number, caption?: string) => ({
  src: `/images/projects/kora/${name}.jpg`,
  alt,
  width,
  height,
  caption,
});

export const kora: Project = {
  slug: "kora-seasoning",
  title: "KORA Seasoning",
  subtitle: "Recognise it before you read it",
  description:
    "A full logo and brand identity proposal for KORA, a seasoning-cube master brand, built for the cube, the box and the shelf.",
  intro:
    "KORA is a contemporary FMCG seasoning brand. For its open bid, I proposed a complete identity for the master brand: the wordmark, a symbol, colour and type, a flavour system, and how it all lives on the cube, the box, the shelf and the street.",
  categories: ["Brand Identity"],
  year: "2026",
  role: "Brand designer — logo and identity",
  client: "KORA (open bid response)",
  status: "Bid proposal",
  disciplines: ["Logo design", "Brand identity", "Packaging", "Brand guidelines"],
  tint: "#E14100",
  cover: img(
    "cover",
    "The KORA wordmark in warm cream on paprika orange, with a gold diamond inside the square O, above the line “Recognise it before you read it.”",
    2000,
    1250,
  ),
  featured: true,
  order: 3,
  published: true,
  sections: [
    {
      id: "idea",
      eyebrow: "The idea",
      heading: "The cube is the brand",
      body: [
        "Most seasoning brands fight for the shelf with the same red, the same yellow and the same chicken. KORA fights with a shape.",
        "The O is drawn as the product itself, a solid cube, and its counter is a single grain of flavour. From the end of the aisle the cube reads first; up close it spells KORA.",
      ],
      items: [
        { title: "Square O", body: "The product becomes the letter. The cube on every wrapper is a piece of the logo." },
        { title: "The grain", body: "A 45° diamond counter. Gold in full colour, knocked out in one colour, so it is always ownable." },
        { title: "The cut corner", body: "The R's chamfer repeats the diamond's angle, tying the letters into one system." },
        {
          title: "One stroke",
          body: "Every letter is cut from a 28-unit stroke on a 100-unit cap height, heavy enough to emboss and foil.",
        },
      ],
      images: [
        img(
          "logo-suite",
          "The KORA logo suite: the primary wordmark, a secondary lockup over a Seasoning descriptor bar, and the KORA cube symbol.",
          1800,
          1150,
          "Logo suite: primary wordmark, secondary lockup and the KORA cube symbol",
        ),
      ],
    },
    {
      id: "colour",
      eyebrow: "Colour & type",
      heading: "Paprika, gold and cream",
      body: [
        "The primary combination is Paprika with a Royal Gold grain on Warm Cream; Cocoa carries all supporting type. Six colour versions cover every print process, from full colour to foil.",
        "The wordmark is drawn, never typed. Supporting type is Archivo, one free family whose width axis covers pack headlines and small print.",
      ],
      swatches: [
        { name: "Paprika Orange", hex: "#E14100", use: "Primary brand field and wordmark" },
        { name: "Warm Cream", hex: "#FFF4E2", use: "Reverse mark, grounds, contrast" },
        { name: "Cocoa Brown", hex: "#382314", use: "Supporting type, cartons" },
        { name: "Royal Gold", hex: "#FFC107", use: "The grain; Chicken band" },
        { name: "Deep Berry", hex: "#8B0038", use: "Premium accent; Beef band" },
        { name: "Leaf Green", hex: "#12833D", use: "Ingredient accent; Vegetable band" },
      ],
      images: [
        img(
          "colour-versions",
          "KORA colour versions: full colour, two-colour, one-colour and reverse, each showing the wordmark and the cube symbol.",
          1800,
          1197,
          "Colour versions",
        ),
      ],
    },
    {
      id: "architecture",
      eyebrow: "Product architecture",
      heading: "The master block never changes",
      body: [
        "Each flavour owns only the band beneath the KORA block: Chicken in gold, Beef in berry, Curry in cocoa, Jollof in rust and Vegetable in leaf green. On a shelf the facings join into one continuous paprika wall, and the bands sort the flavours.",
      ],
      images: [
        img(
          "architecture",
          "Five KORA flavour packs, Chicken, Beef, Curry, Jollof and Vegetable, each with the same paprika master block and a different coloured flavour band.",
          1800,
          639,
        ),
      ],
    },
    {
      id: "applications",
      eyebrow: "Applications",
      heading: "A cube you can spot from the end of the aisle",
      body: [
        "Nine applications test the identity in the world, from a 4 g cube wrapper to a 48-sheet billboard.",
      ],
      imageLayout: "grid",
      images: [
        img("cube-wrapper", "KORA cube wrappers with the stacked KO/RA mark on the front face.", 1800, 983),
        img("retail-box", "The KORA 12-cube retail box with a Chicken flavour band.", 1800, 972),
        img("shelf", "A supermarket shelf of KORA boxes forming one paprika wall, sorted by flavour bands.", 1800, 975),
        img("billboard", "A KORA billboard reading “One cube. Every pot.” with a Chicken flavour panel.", 1800, 987),
        img("social", "KORA social avatars and an Instagram-style feed alternating the master block and flavour colours.", 1800, 983),
        img("truck", "A KORA delivery truck in paprika with the five flavour colours along the skirt.", 1800, 975),
        img("market-stall", "A KORA market stall with a banner, hanging cube strips and stacked boxes.", 1800, 918),
        img("tote", "A KORA market tote, a cocoa promoter apron and a set of retailer stickers.", 1800, 976),
      ],
      callout: "Bold enough for the shelf. Simple enough for the cube.",
    },
  ],
};
