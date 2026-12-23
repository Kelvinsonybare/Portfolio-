import type { Project } from "@/lib/types";

// Source: Arova Hotel & Suites, the demonstration hotel for Kelvin's Hotel
// Operations Platform (PRD v1.1, December 2026). Arova is fictional: every
// rate, room count and availability figure on its site is labelled sample
// data, and this case study says so. Kelvin drew the logo in Illustrator
// (Arova_Logo.pdf); the guide, motion and website were built on it the same
// month. The website is live at arova-web-iota.vercel.app.
const img = (name: string, alt: string, width = 1600, height = 1000) => ({
  src: `/images/projects/arova/${name}.jpg`,
  alt,
  width,
  height,
});

export const arova: Project = {
  slug: "arova",
  title: "Arova Hotel & Suites",
  subtitle: "Brand identity, motion and website for a concept hotel in Lagos",
  description:
    "A complete identity for a concept business hotel on Victoria Island: a logo drawn as a building, a 17-page brand guide, a 37-second film with an original score, and a website where every window is a room you can book.",
  intro:
    "Arova Hotel & Suites is the hotel I use to demonstrate a hotel operations platform I'm building: 30 rooms on Victoria Island, Lagos, for people in the city on business. It isn't a real hotel, so it had no logo, no photographs and no guests. I gave it all of the brand: I drew the logo, set out the system in a brand guide, made a film for social, and built the website, where the building from the logo becomes the way you book.",
  categories: ["Brand Identity", "Web Design"],
  year: "2026",
  role: "Logo design · Brand identity · Motion design · Web design and build",
  status: "Concept, live demo",
  disciplines: ["Logo design", "Brand guidelines", "Pattern", "Motion design", "Sound", "Web design", "Front-end build"],
  stack: ["Next.js", "TypeScript", "Tailwind CSS"],
  tint: "#04EAAB",
  liveUrl: "https://arova-web-iota.vercel.app",
  liveLabel: "View live website",
  guidelines: { href: "/brand/arova-brand-guidelines.pdf", size: "1 MB" },
  cover: img(
    "cover-centred",
    "Arova feature banner: the Arova logo and the line “Pick a window.” above the live website in a browser, showing the mint and blue building with its windows lit in lime, and the same page on a phone.",
    2400,
    1500,
  ),
  results: [
    { value: "30", label: "Windows on the homepage, one for each room", kind: "spec" },
    { value: "17", label: "Pages in the brand guide", kind: "scope" },
    { value: "37 s", label: "Brand film with an original score, 4:5 and 9:16", kind: "spec" },
    { value: "4", label: "Steps to a booking request, checked on the server", kind: "spec" },
  ],
  story: {
    problem:
      "A hotel operations platform is hard to show without a hotel. Arova is that hotel, but it started as a name in a requirements document: no logo, no photographs and no guests.",
    challenge:
      "It had to look like a premium business hotel people would trust, and still be honest that it's a demonstration. With no building to photograph, the website needed a visual idea strong enough to stand in for photography.",
    role: "I drew the logo, wrote the brand guide, made the film and the logo animation with their sound, and designed and built the website.",
    approach: [
      "One shape for everything: the logo is a building in profile on a 4 by 4 grid, and the pattern, the film and the website are all built from that same building.",
      "Make the drawing do the work: on the website the building replaces photography, and each of its 30 windows is a room. Free rooms light up for your dates, and you book by picking a window.",
      "Honest by default: a notice on every page says Arova is a concept hotel, every rate and availability figure is labelled as a sample, and there are no invented reviews.",
    ],
    build:
      "A 17-page brand guide with logo files and the pattern, a 37-second film and a 9-second logo animation, and a live website: 13 pages and a four-step booking request that checks availability and price on the server.",
    outcome:
      "A complete brand for the platform's demonstration hotel, live on the web. Arova is a concept, so there are no bookings or guest figures, and the booking flow saves nothing yet.",
  },
  film: {
    src: "/videos/arova-film.mp4",
    poster: "/videos/arova-film.jpg",
    width: 1080,
    height: 1350,
    description:
      "A mint square drops onto a grid, then a wing, a roof at 45 degrees, a blue tower and a door build the Arova mark module by module. It becomes the roofline pattern, windows light up in lime under “We leave a light on.”, a key card taps a reader and rings ripple out, the camera pushes through the door to “Your room is ready.”, and the logo assembles letter by letter.",
    caption: "Brand film · 37 s · 4:5 · sound on",
  },
  loops: [
    {
      src: "/videos/arova-logo-intro.mp4",
      poster: "/videos/arova-logo-intro.jpg",
      width: 1080,
      height: 1080,
      description:
        "The Arova logo animation on black: the mark builds from modules, slides into place, the letters appear one by one and the rings of the O pop in.",
      caption: "Logo animation · 9 s",
    },
  ],
  featured: true,
  order: 4.6,
  published: true,
  sections: [
    {
      id: "logo",
      eyebrow: "The logo",
      heading: "A building in profile",
      body: [
        "I drew the mark as a building seen from the side: a low wing, a roof rising at 45 degrees to a tower, and a door at street level. The tower is picked out in blue.",
        "The wordmark is set in open, geometric capitals, and the O is drawn as rings in the brand colours: the one place the logo breaks the line of the letters.",
      ],
      imageLayout: "grid-3",
      images: [
        img("logo-on-white", "The Arova logo on white: a mint building mark with a blue tower beside the black wordmark, whose O is mint and blue rings.", 1600, 1600),
        img("logo-on-black", "The Arova logo reversed on black: a white building with a mint tower and white letters.", 1600, 1600),
        img("logo-on-mint", "The Arova logo in white on Arova Mint.", 1600, 1600),
      ],
    },
    {
      id: "construction",
      eyebrow: "Construction",
      heading: "Four modules by four",
      body: [
        "The mark sits exactly on a grid of 4 by 4 square modules, and one module is the width of the blue tower. The wing is two modules high, the roof rises two modules at 45 degrees, and the door is one module wide and one and a half high.",
        "The same module sets the gap between the mark and the name, and the clear space around the logo.",
      ],
      images: [img("guide-construction", "Brand guide page on construction: the mark on a dashed 4 by 4 grid with the 45-degree roof and module measurements marked, above the full logo with its spacing.")],
    },
    {
      id: "colour",
      eyebrow: "Colour and type",
      heading: "Mint, blue, black and white",
      body: [
        "The four core colours come straight from the logo. Lime is the accent, kept for one thing at a time: an offer, a selected date, a room that's free. Four supporting tones make the palette work for text and surfaces, and every text pairing is checked for contrast.",
        "Urbanist sets everything in type. Its round O and open shapes sit naturally beside the wordmark.",
      ],
      swatches: [
        { name: "Arova Mint", hex: "#04EAAB", use: "The building, the brand's signature" },
        { name: "Arova Blue", hex: "#278FF6", use: "The tower, used sparingly" },
        { name: "Black", hex: "#000000", use: "The wordmark and dark grounds" },
        { name: "White", hex: "#FFFFFF", use: "Light grounds" },
        { name: "Lime", hex: "#CFFF5E", use: "Accent, never in the logo" },
      ],
      imageLayout: "grid",
      images: [
        img("guide-versions", "Brand guide page with the logo versions: primary on white, reversed on black, white and black on mint, one-colour black, and white on blue."),
        img("guide-colour", "Brand guide colour page: large swatches of Arova Mint, Arova Blue, black and white, with Lime and four supporting tones below."),
      ],
    },
    {
      id: "pattern",
      eyebrow: "Pattern and rings",
      heading: "The roofline, repeated",
      body: [
        "The brand pattern is the top edge of the mark: a wing, a roof and a tower, repeated as a skyline. Each row shifts two modules along, so mint and black lock together and neither is the background.",
        "The rings from the O mark a place or a moment: a pin on the map, a selected date, a room that's ready.",
      ],
      imageLayout: "grid",
      images: [
        img("guide-pattern", "Brand guide page on the roofline pattern: a large mint and black pattern, a construction diagram showing the mark's top edge, and four colourways."),
        img("guide-rings", "Brand guide page on the rings: mint and blue concentric rings on black, a map pin and a date picker using the rings."),
      ],
    },
    {
      id: "applications",
      eyebrow: "In use",
      heading: "From the key card to the feed",
      body: [
        "The guide shows the system at work: a key card and door plate, floor signs, the website, a room-status board for the operations platform, a business card, social posts and a staff badge.",
      ],
      imageLayout: "grid",
      images: [
        img("guide-in-hotel", "Brand guide applications in the hotel: a black key card with the reversed logo, a mint card back with the pattern, a door plate for room 214 and a floor sign."),
        img("guide-print-social", "Brand guide applications in print and social: a business card, two social posts and a staff badge on a pattern lanyard."),
      ],
    },
    {
      id: "motion",
      eyebrow: "Motion and sound",
      heading: "Building the hotel, one module at a time",
      body: [
        "The film at the top of this page builds the hotel from a single square. Modules drop onto the grid, the roof slides in, the tower rises and the door is cut. Then the mark becomes the pattern, the windows light up, a key card taps in, and the camera goes through the door to “Your room is ready.”",
        "The score is original: a 112 BPM groove with a log drum, piano and shaker, a nod to Lagos, with a sound for every move on screen. It's cut in 4:5 for the feed and 9:16 for Reels, alongside a 9-second logo animation.",
      ],
    },
    {
      id: "website",
      eyebrow: "Website",
      heading: "Pick a window",
      body: [
        "A hotel website usually leads with photographs. Arova has none, so the building from the logo leads instead. Every one of its 30 windows is a room: point at one to see its number, floor, type and price, and choose your dates to light up the free ones. Select a lit window and the booking opens with that room and those dates filled in.",
        "Below the building, the page goes up the hotel floor by floor, from the lobby and the Dining Room to the suites in the tower, with a small building in the margin that lights the floor you're reading.",
      ],
      images: [
        img("landing-hero", "The Arova homepage in a browser: the headline “Pick a window.” above the mint and blue building on a grid, with a card for Room 308, Executive King, free at ₦240,000, and the booking form at the building's base."),
        img("landing-floor", "A floor section of the homepage: a small lit building in the margin, the label “Floors 3 and 4”, the Executive King with its illustrated plan, size, bed and sample rate."),
      ],
      items: [
        {
          title: "The drawing is the interface",
          body: "Each window is a link to its room. Taken rooms stay dark, and the count of free rooms updates as you change dates or guests.",
        },
        {
          title: "Up the building",
          body: "The homepage is ordered by floor, so reading the page is the same as walking up the hotel.",
        },
        {
          title: "Honest by default",
          body: "A notice on every page says Arova is a concept hotel. Rates, contact details and availability are labelled as samples, and there are no reviews, because there have been no guests.",
        },
      ],
    },
    {
      id: "booking",
      eyebrow: "Booking",
      heading: "A booking request in four steps",
      body: [
        "Dates, room, extras and your details. The date picker uses the brand's rings for check-in and lime for check-out, and the full price, with service charge, VAT and the deposit, is shown before you send anything.",
        "The server checks availability and recalculates the price before it returns a reference, and the booking waits for the front desk to verify the deposit, as the platform requires. This demo has no database yet, so nothing is saved.",
      ],
      imageLayout: "grid",
      images: [
        img("landing-book", "The booking page on the room step: three room types with prices for three nights and availability, beside a summary with the building's free windows lit and the price breakdown.", 1600, 1100),
        img("landing-steps", "The dark “From booking to check-out” section: five steps from Book to Check out, with a card showing “Room 305 is ready”."),
      ],
    },
    {
      id: "mobile",
      eyebrow: "On a phone",
      heading: "The same building, in your hand",
      body: [
        "On a phone the building sits under the headline, the booking form stacks beneath it, and every page keeps its order. All pages pass an automated accessibility check.",
      ],
      images: [img("landing-mobile", "Three phone screens from the Arova website: the homepage building, the Arova Suite page with its sample rate, and the first step of booking.", 2400, 1500)],
    },
  ],
};
