import type { Project } from "@/lib/types";

// Source: four CarOne logo files Kelvin supplied. The design story describes
// the mark as drawn; there was no brief, so confirm the meaning and the year.
const img = (name: string, alt: string, width = 1000, height = 1000) => ({
  src: `/images/projects/carone/${name}.jpg`,
  alt,
  width,
  height,
});

export const carone: Project = {
  slug: "carone",
  title: "CarOne",
  subtitle: "Logo design for an automotive brand",
  description:
    "A logo for CarOne: a C that circles an O, with a swept highlight that feels like motion, and a wordmark that balances heavy CAR with light ONE.",
  intro:
    "CarOne needed a mark that feels fast, dependable and instantly readable on a showroom sign, an app icon or a number plate surround. I designed the symbol, the wordmark and the colour system.",
  categories: ["Brand Identity"],
  year: "TODO: Year",
  role: "Logo designer",
  client: "CarOne",
  disciplines: ["Logo design", "Wordmark", "Colour system"],
  tint: "#013299",
  cover: img(
    "cover",
    "The CarOne logo in white with a yellow highlight on royal blue: a sweeping C circling an O, beside “CARONE” with heavy CAR and light ONE.",
    2400,
    1500,
  ),
  featured: false,
  order: 11,
  published: true,
  sections: [
    {
      id: "symbol",
      eyebrow: "The symbol",
      heading: "C for car, O for one",
      body: [
        "The symbol is a bold C that wraps around a solid O: the two initials of the name, nested together. The C's sweeping tail reads as a road curving away, and the O sits at its centre like a wheel, or the one place everything about your car comes together.",
        "A yellow blade cuts across the top of the C like a headlight beam or a flash of speed, adding energy without breaking the simple silhouette.",
      ],
      items: [
        { title: "The C", body: "A heavy, sweeping curve that suggests a road and forward motion." },
        { title: "The O", body: "A solid centre, like a wheel: steady, complete and easy to spot." },
        { title: "The yellow highlight", body: "A flash of light and speed that makes the mark feel alive." },
      ],
    },
    {
      id: "wordmark",
      eyebrow: "The wordmark",
      heading: "Heavy CAR, light ONE",
      body: [
        "The wordmark is set in all caps with deliberate contrast: CAR in a heavy, overlapping weight for strength, ONE in a hairline weight for precision. The two halves read as one word but each keeps its own character.",
      ],
      images: [img("logo-full-colour", "The full-colour CarOne logo on white: blue symbol with a yellow highlight beside the blue wordmark.")],
    },
    {
      id: "colour",
      eyebrow: "Colour",
      heading: "Royal blue and signal yellow",
      body: [
        "Royal blue carries trust and dependability; signal yellow brings speed, optimism and visibility. The logo works in one-colour blue, in full colour on white, reversed on blue and on a full yellow ground.",
      ],
      swatches: [
        { name: "Royal Blue", hex: "#013299", use: "Primary: symbol, wordmark, grounds" },
        { name: "Signal Yellow", hex: "#FFF13E", use: "Highlight and accent grounds" },
        { name: "White", hex: "#FFFFFF", use: "Reverse logo, light grounds" },
      ],
      imageLayout: "grid",
      images: [
        img("logo-blue", "The one-colour blue CarOne logo on white."),
        img("logo-on-blue", "The CarOne logo in white with a yellow highlight on royal blue."),
        img("logo-on-yellow", "The CarOne logo in blue with a white highlight on signal yellow."),
      ],
      callout: "Every drive, one name.",
    },
  ],
};
