import type { Project } from "@/lib/types";

// Source: the FerryLink NG identity file Kelvin supplied (9 artboards, December
// 2026): logo and colour versions, construction, palette with shares, journey
// tracker, patterns and a social profile. Copy describes only what is drawn;
// the brand line is quoted from the profile artwork. The motion identity (26 s,
// 4:5 and 9:16) and the pilot landing page were added later the same month;
// landing-page figures are the page's own labelled sample data, not live fares.
const img = (name: string, alt: string, width = 1600, height = 1600) => ({
  src: `/images/projects/ferrylink/${name}.jpg`,
  alt,
  width,
  height,
});

export const ferrylink: Project = {
  slug: "ferrylink-ng",
  title: "FerryLink NG",
  subtitle: "Brand identity, motion and landing page for Lagos ferries",
  description:
    "An identity for Lagos ferry travel: a ferry's bow drawn as a single mark, a palette taken from the lagoon, a 26-second motion identity, and a landing page that opens the pilot.",
  intro:
    "Lagos has a lagoon full of ferries, but knowing which boat goes where, what it costs and who runs it is still hard. FerryLink NG sets out to make that clear, in its own words: “Know your route. Know your fare. Know your operator. Lagos ferries, made clear.” I designed the identity: the mark, the wordmark, the colour system, patterns, and how the brand shows up in a journey tracker and on social. Then I put it to work: a short motion identity for social, and an illustrated landing page for the Lagos pilot.",
  categories: ["Brand Identity", "Web Design"],
  year: "2026",
  role: "Brand identity · Motion design · Web design",
  status: "Pre-launch",
  disciplines: ["Logo design", "Wordmark", "Colour system", "Pattern", "Brand applications", "Motion design", "Landing page"],
  tint: "#0A2230",
  liveUrl: "https://kelvinsonybare.vercel.app/ferrylink",
  liveLabel: "View live landing page",
  cover: img(
    "cover-2026",
    "FerryLink NG feature banner: the logo and “Cross the lagoon.” beside the live landing page in a browser, where the headline sits on a dusk horizon over the lagoon, and a phone showing the crossing planner.",
    2400,
    1500,
  ),
  results: [
    { value: "1", label: "Mark: a ferry's bow, seen from above", kind: "spec" },
    { value: "26 s", label: "Motion identity, cut in 4:5 and 9:16", kind: "spec" },
    { value: "5", label: "Colours, each with a set share", kind: "spec" },
    { value: "3", label: "Questions the brand answers: route, fare, operator", kind: "spec" },
  ],
  story: {
    problem:
      "Lagos has a lagoon full of ferries, but knowing which boat goes where, what it costs and who runs it is still hard.",
    challenge:
      "A new service had to look trustworthy before there was an app. The mark had to read as small as a map pin and still stand alone as an app icon, and the pilot page had to explain the service and sign people up without showing fares nobody had confirmed.",
    role: "I designed the identity (mark, wordmark, colour system, patterns, journey tracker and social profile), the 26-second motion identity, and the landing page for the Lagos pilot.",
    approach: [
      "One mark that works everywhere: a ferry's bow seen from above, drawn from two circles, simple enough for a map pin and reused as the boat moving along the journey tracker.",
      "Rebuild what doesn't work: the early landing page drafts read like templates, so I rebuilt the page as one crossing at dusk, with the headline sitting on the horizon, a map you tap to plan a trip, and a slide for each route.",
      "Honest by default: a fare no one has confirmed says “Fare not confirmed”, and every sample fare, time and operator is labelled as a sample.",
    ],
    build:
      "The identity, and a 26-second film in 4:5 and 9:16 with an original score. The landing page is live on this site: the crossing planner works with labelled sample data, and the sign-up form is a design demo that sends nothing.",
    outcome:
      "A brand ready for the Lagos pilot: identity, motion and a working landing page. The service hasn't launched, so there are no ferry, fare or sign-up figures yet.",
  },
  film: {
    src: "/videos/ferrylink-film.mp4",
    poster: "/videos/ferrylink-film.jpg",
    width: 1080,
    height: 1350,
    description:
      "A grid of navy, lagoon-green and amber squares breaks apart around the FerryLink NG logo, panels carry the line “Cross the lagoon. Skip the traffic.”, and the film settles on the logo on white.",
    caption: "Motion identity · 26 s · 4:5 · sound on",
  },
  loops: [
    {
      src: "/videos/ferrylink-logo-intro.mp4",
      poster: "/videos/ferrylink-logo-intro.jpg",
      width: 1920,
      height: 1080,
      description:
        "FerryLink NG logo intro on Deep Water: squares in the brand colours scatter, a Buoy Amber keel line draws across, the hull rises out of it, the wordmark wipes in and “Lagos ferries, made clear.” rises beneath.",
      caption: "Logo intro · 4 s · keel line, hull, name",
    },
  ],
  featured: true,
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
    {
      id: "motion",
      eyebrow: "Motion",
      heading: "A 26-second motion identity",
      body: [
        "The film at the top of this page is the brand in motion. Squares in the three brand colours scatter and settle around the logo, panels slide in with the line “Cross the lagoon. Skip the traffic.”, and it ends on the logo, the way it will sign off every post.",
        "It uses only the palette and the real logo artwork, cut beat for beat to a reference reel, with an original score timed to each cut. It's made in two sizes: 4:5 for the feed and 9:16 for Reels and Status.",
      ],
    },
    {
      id: "landing",
      eyebrow: "Landing page",
      heading: "A landing page for the Lagos pilot",
      body: [
        "Before the app, a landing page to explain the service and sign people up for the pilot. The early drafts read like templates, so I rebuilt the page as one crossing of the lagoon at dusk. The headline sits on the horizon, its reflection ripples in the water, and a ferry sails through it. Below that: a map you tap to plan a crossing, a slide for each route, and a phone that walks through the trip from fare to ticket. On wide screens, a line on the left tracks the trip from departure to arrival as you scroll.",
      ],
      images: [
        img("landing-hero", "FerryLink NG landing page: the headline “Cross the lagoon.” sits on a dusk horizon with an amber sun and the Lagos skyline, its reflection rippling in the water as a white ferry crosses, with buttons to plan a crossing or join the pilot.", 1600, 1000),
        img("landing-planner", "The crossing planner: a lagoon map with a route drawn from Ikorodu Terminal to Falomo, beside a sample fare of ₦1,500 in large type, the operator's and vessel's checked documents and the next departures.", 1600, 1220),
        img("landing-mobile", "Three phone screens from the landing page: the dusk lagoon hero, the crossing planner with a sample fare, and a ticket with a QR code and the reference FL-7Q4K-2M.", 2400, 1500),
      ],
      items: [
        {
          title: "Plan before you read",
          body: "Tap two jetties and the route draws itself, with the fare, the operator and the next departures beside it.",
        },
        {
          title: "Honest by default",
          body: "A fare no one has confirmed says “Fare not confirmed”, and every sample fare, time and operator is labelled as a sample.",
        },
        {
          title: "Phone first",
          body: "On a phone the scene sits above the text, the map labels grow, and the routes become a row you swipe.",
        },
      ],
    },
  ],
};
