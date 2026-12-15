import type { Project } from "@/lib/types";

// Source: the FerryLink NG identity file Kelvin supplied (9 artboards, December
// 2026): logo and colour versions, construction, palette with shares, journey
// tracker, patterns and a social profile. Copy describes only what is drawn;
// the brand line is quoted from the profile artwork.
const img = (name: string, alt: string, width = 1600, height = 1600) => ({
  src: `/images/projects/ferrylink/${name}.jpg`,
  alt,
  width,
  height,
});

export const ferrylink: Project = {
  slug: "ferrylink-ng",
  title: "FerryLink NG",
  subtitle: "Brand identity for Lagos ferries",
  description:
    "An identity for Lagos ferry travel: a ferry's bow drawn as a single mark, a palette taken from the lagoon, and a system that makes routes, fares and operators clear.",
  intro:
    "Lagos has a lagoon full of ferries, but knowing which boat goes where, what it costs and who runs it is still hard. FerryLink NG sets out to make that clear, in its own words: “Know your route. Know your fare. Know your operator. Lagos ferries, made clear.” I designed the identity: the mark, the wordmark, the colour system, patterns, and how the brand shows up in a journey tracker and on social.",
  categories: ["Brand Identity"],
  year: "2026",
  role: "Brand identity designer",
  disciplines: ["Logo design", "Wordmark", "Colour system", "Pattern", "Brand applications"],
  tint: "#0A2230",
  cover: img(
    "cover",
    "FerryLink NG: the white logo on Deep Water navy, beside the brand's social profile on lagoon green with the line “Know your route. Know your fare. Know your operator. Lagos ferries, made clear.”",
    2400,
    1500,
  ),
  results: [
    { value: "1", label: "Mark: a ferry's bow, seen from above", kind: "spec" },
    { value: "5", label: "Colours, each with a set share", kind: "spec" },
    { value: "3", label: "Questions the brand answers: route, fare, operator", kind: "spec" },
    { value: "4", label: "Entry points on social: Routes, Fares, Safety, Report", kind: "spec" },
  ],
  featured: false,
  order: 4.5,
  published: true,
  sections: [
    {
      id: "mark",
      eyebrow: "The mark",
      heading: "A ferry's bow, seen from above",
      body: [
        "The symbol is the hull of a ferry looking down from above: a pointed bow, a flat stern and a single slot running up the middle. It is simple enough to read at the size of a map pin, and distinctive enough to stand on its own as an app icon.",
        "The wordmark pairs a bold “Ferry” with a light “link”, so the name reads as a service that connects, with NG set underneath to say where.",
      ],
      imageLayout: "grid-3",
      images: [
        img("logo-on-white", "The FerryLink NG logo on white: an amber ferry-bow symbol beside the navy wordmark, with “Ferry” bold and “link” light."),
        img("logo-on-deep-water", "The FerryLink NG logo in white on Deep Water navy."),
        img("logo-on-amber", "The FerryLink NG logo in white on Buoy Amber."),
      ],
    },
    {
      id: "construction",
      eyebrow: "Construction",
      heading: "Drawn from two circles",
      body: [
        "The bow is the shape where two equal circles overlap, cut flat at the stern, with even horizontal guides fixing the slot and the proportions. The same geometry repeats in the pattern, so every hull on the page is the same boat.",
      ],
      images: [img("construction", "Construction drawing: the navy ferry-bow mark inside two overlapping dashed circles, with horizontal guide lines and a centre axis.")],
    },
    {
      id: "colour",
      eyebrow: "Colour",
      heading: "Taken from the lagoon",
      body: [
        "The palette comes from the water itself. Deep Water leads at 60%, Lagoon green and Harbour White support it, and Buoy Amber, the colour of a marker buoy, is kept to 10% so it always points to what matters.",
      ],
      swatches: [
        { name: "Deep Water", hex: "#0A2230", use: "60% · Primary ground and wordmark" },
        { name: "Lagoon", hex: "#1D6B66", use: "15% · Secondary ground" },
        { name: "Buoy Amber", hex: "#E8B32A", use: "10% · The mark and highlights" },
        { name: "Harbour White", hex: "#F7F5F0", use: "10% · Light grounds" },
        { name: "Jetty Sand", hex: "#E6E1D6", use: "5% · Soft surfaces" },
      ],
      images: [img("palette", "The FerryLink NG palette as stacked bands: Deep Water #0A2230 60%, Lagoon #1D6B66 15%, Buoy Amber #E8B32A 10%, Jetty Sand #E6E1D6 5% and Harbour White #F7F5F0 10%.")],
    },
    {
      id: "type",
      eyebrow: "Typography",
      heading: "Poppins and Inter",
      body: [
        "Poppins, in Bold and Medium, sets the wordmark and headings: round and friendly, like the hull. Inter carries times, fares and small print, where clarity at small sizes matters most.",
      ],
    },
    {
      id: "journey",
      eyebrow: "In use",
      heading: "Where am I on the water?",
      body: [
        "A journey tracker shows the brand doing its job: Ikorodu Terminal, boarded at 07:15; mid-lagoon at 07:42, marked by the amber hull; Falomo Jetty, estimated arrival 08:05. The mark becomes the boat moving along the route.",
      ],
      images: [img("journey", "A journey tracker: a navy route line from Ikorodu Terminal (07:15, boarded) through Mid-lagoon (07:42, now, marked with the amber hull) to Falomo Jetty (08:05, estimated arrival).")],
    },
    {
      id: "pattern",
      eyebrow: "Pattern",
      heading: "A jetty full of boats",
      body: [
        "Rows of hulls, some pointing up and some down like boats moored either side of a jetty, make a pattern for backgrounds and covers. A few are picked out in Buoy Amber, so the eye always finds one boat.",
      ],
      imageLayout: "grid",
      images: [
        img("pattern-deep-water", "The FerryLink NG hull pattern on Deep Water: rows of navy hulls pointing up and down, with a few in Buoy Amber."),
        img("pattern-lagoon", "The same hull pattern on Lagoon green, with a few hulls in Buoy Amber."),
      ],
    },
    {
      id: "social",
      eyebrow: "Social",
      heading: "Know your route. Know your fare. Know your operator.",
      body: [
        "On social, the profile puts the promise up front, with four clear entry points: Routes, Fares, Safety and Report. The avatar is the amber hull on Deep Water, and the banner is the pattern.",
      ],
      images: [img("social-profile", "The FerryLink NG social profile on Lagoon green: the pattern banner, an amber hull avatar, the handle @ferrylinkng, the line “Know your route. Know your fare. Know your operator. Lagos ferries, made clear.”, four icons for Routes, Fares, Safety and Report, and ferrylink.ng.")],
      callout: "Lagos ferries, made clear.",
    },
  ],
};
