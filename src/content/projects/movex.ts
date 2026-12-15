import type { Project } from "@/lib/types";

// Sources: the Movex repo (Kelvinsonybare/Movex), its README, the Movex Brand
// Guidelines v1.0 (2026) and the live demo at movexupdate.vercel.app (tested
// December 2026). The live site is a front-end demo: bookings are saved in the
// visitor's browser. The full-stack Python build runs locally. Copy keeps that
// distinction explicit.
const img = (name: string, alt: string, width: number, height: number, caption?: string) => ({
  src: `/images/projects/movex/${name}.jpg`,
  alt,
  width,
  height,
  caption,
});
const page = (name: string, alt: string, caption?: string) => img(name, alt, 1920, 1080, caption);
const shot = (name: string, alt: string, caption?: string) => img(name, alt, 1800, 1088, caption);

export const movex: Project = {
  slug: "movex",
  title: "Movex",
  subtitle: "Lagos Yellow brand identity and a live delivery demo",
  description:
    "A parcel delivery brand for Lagos: a bold Danfo-yellow identity, a redesigned website with live tracking and a demo booking dashboard, and a full-stack app behind it.",
  intro:
    "Movex makes sending a parcel across Lagos as easy as sending a message: book it, track it, done. I rebuilt it from a calm forest-green concept into a loud, local brand inspired by the yellow-and-black danfo buses that keep the city moving, then carried the identity through a new website, a demo dashboard and the full-stack app.",
  categories: ["Brand Identity", "Product Design", "Web Design", "Design Systems"],
  year: "2026",
  role: "Brand identity · Product design · UI design · Design engineering",
  status: "Concept · live demo",
  stack: ["HTML", "CSS", "JavaScript", "Python", "SQLite"],
  disciplines: ["Brand identity", "Logo design", "Design system", "UI design", "Motion", "Full-stack prototyping"],
  tint: "#FFC700",
  liveUrl: "https://movexupdate.vercel.app",
  liveLabel: "Try the live demo",
  cover: img(
    "cover-lagos",
    "Movex feature banner on Danfo Yellow: the Movex logo and “Moving Lagos forward.”, beside the live website in a browser (“Book it. Track it. Done.” with a tracking card) and a phone showing a delivered parcel's timeline, above black danfo stripes.",
    2400,
    1500,
  ),
  results: [
    { value: "4", label: "Delivery states, shown the same way everywhere", kind: "spec" },
    { value: "3", label: "Steps to book a delivery", kind: "spec" },
    { value: "16", label: "Automated tests passing on the full-stack app", kind: "test" },
    { value: "Live demo", label: "Demo with tracking and a booking dashboard", kind: "status" },
  ],
  story: {
    problem:
      "Sending a parcel across Lagos too often means phone calls, guesswork and waiting. The first Movex identity was calm and forest green, and it could have been anywhere.",
    challenge:
      "Make a delivery brand that feels unmistakably Lagos, and make a parcel's status impossible to misread on every screen it appears.",
    role: "I did the brand identity, product design, UI design and design engineering, from the logo to the full-stack build.",
    approach: [
      "Borrow the city's confidence: Danfo Yellow and black, from the buses everyone in Lagos knows.",
      "One status system everywhere: four words and one progress bar, used the same way on the site, the dashboard and the app.",
      "Lead with the answer: booking takes three steps, and every message says what happened first (“Booked. It's on the list.”).",
    ],
    build: "A front-end demo is live with tracking and a booking dashboard. Behind it is a full-stack Python and SQLite app with hashed passwords, server-side sessions, CSRF protection and rate limits, with 16 automated tests passing.",
    outcome: "A concept with a working demo. Real courier dispatch, GPS, payments and rates are not connected, and the app has not had an independent security audit.",
  },
  repoUrl: "https://github.com/Kelvinsonybare/Movex",
  loops: [
    {
      src: "/videos/movex-logo-intro.mp4",
      poster: "/videos/movex-logo-intro.jpg",
      width: 1920,
      height: 1080,
      description:
        "Movex logo intro on Danfo Yellow: two black stripes wipe in, the parcel box slides in, the arrow pushes through it, the speed lines streak out, MOVEX is revealed left to right and “Book it. Track it. Done.” rises beneath.",
      caption: "Logo intro · 3.8 s · stripes, parcel, arrow, speed lines, name",
    },
  ],
  showpiece: "movex-parcel",
  featured: true,
  order: 3,
  published: true,
  sections: [
    {
      id: "idea",
      eyebrow: "The idea",
      heading: "Moving Lagos forward",
      body: [
        "Lagos never stops moving, and neither do the things people send: documents, gifts, orders, the charger someone forgot. Too often that means phone calls, guesswork and waiting.",
        "The first Movex was calm and forest green, but it could have been anywhere. The new identity borrows its confidence from the city itself: Danfo Yellow and black, straight from the buses everyone in Lagos knows. Loud, familiar, impossible to miss.",
      ],
      callout: "Book it. Track it. Done.",
      images: [page("g-story", "Brand story page on Danfo Yellow: “Moving Lagos forward.” beside the Movex symbol.")],
    },
    {
      id: "values",
      eyebrow: "Brand foundation",
      heading: "Bold on the outside, simple on the inside",
      items: [
        { title: "Direct", body: "Say it once, say it plainly. No forms that ask twice." },
        { title: "Upbeat", body: "Energy without noise. Confident, never pushy." },
        { title: "Reliable", body: "Every status is true. If we don't know, we say so." },
        { title: "Local", body: "Lagos streets, Lagos names, Lagos time." },
        { title: "Simple", body: "One action per screen. Three steps to book." },
      ],
    },
    {
      id: "logo",
      eyebrow: "Logo",
      heading: "A parcel that's already on its way",
      body: [
        "The symbol is a parcel box carrying a forward arrow, with three speed lines behind it. The tape on the lid makes it a parcel, the arrow makes it a delivery, and the speed lines make it Movex. The wordmark is MOVEX in Archivo Black capitals, outlined for the logo.",
        "The system covers horizontal, stacked, wordmark, symbol and app-icon versions in six colourways, with construction, clear space, minimum sizes and misuse rules.",
      ],
      imageLayout: "grid",
      images: [
        page("g-anatomy", "Symbol anatomy on a construction grid: speed lines, parcel tape, forward arrow and soft corners, numbered one to four."),
        page("g-versions", "Logo versions: horizontal primary, stacked, wordmark, symbol and the yellow app icon."),
        page("g-colourways", "Colour versions: full colour, on Danfo Yellow, reverse on Asphalt, black, white on green, and black on Kerb Yellow."),
        page("g-cover", "The cover of the Movex Brand Guidelines on Danfo Yellow with the logo, the symbol and danfo stripes."),
      ],
    },
    {
      id: "colour",
      eyebrow: "Colour & type",
      heading: "Yellow leads. Green is earned.",
      body: [
        "Black on Danfo Yellow is the loudest and most legible pairing in the system, at 12.6:1. Yellow is always a background, never text on white. Go Green appears in one place only: when a parcel is delivered.",
        "Archivo Black sets headlines in capitals, tracking IDs and big numbers. Inter handles everything people read and type.",
      ],
      swatches: [
        { name: "Danfo Yellow", hex: "#FFC700", use: "The brand: backgrounds, fills, highlights" },
        { name: "Asphalt", hex: "#111111", use: "Type, the symbol, buttons, stripes" },
        { name: "Chalk", hex: "#FAFAF7", use: "Paper and page backgrounds" },
        { name: "Go Green", hex: "#16A34A", use: "Delivered, and only delivered" },
        { name: "Kerb Yellow", hex: "#FFF4C2", use: "Soft fills, booked state" },
        { name: "Road Grey", hex: "#5C5C5C", use: "Secondary text" },
      ],
      imageLayout: "grid",
      images: [
        page("g-palette", "The Movex palette with HEX, RGB and CMYK values and a usage ratio bar."),
        page("g-access", "Accessible colour pairs with measured contrast ratios, and colours never to use for text."),
        page("g-type", "Typography: Archivo Black for display and Inter for text."),
        page("g-graphic", "Graphic language: danfo stripes, speed lines, the dotted route line and hard shadows."),
      ],
    },
    {
      id: "status",
      eyebrow: "Status system",
      heading: "Four words. One bar. No guessing.",
      body: [
        "Every Movex parcel is always in exactly one of four states, shown the same way everywhere: a pill with a word and a four-step progress bar. The route line runs from a black dot (pickup) to a yellow dot (drop-off), with the van parked where the parcel is.",
      ],
      steps: ["Booked", "Picked up", "On the move", "Delivered"],
      stepsLabel: "A Movex delivery",
      images: [page("g-status", "The status system: Booked, Picked up, On the move and Delivered, each with a pill and a four-step bar, beside a tracking card for MX-1042.")],
    },
    {
      id: "website",
      eyebrow: "The website",
      heading: "Book it. Track it. Done.",
      body: [
        "The redesigned site leads with the promise and a live tracking card: a van that drives the dotted route and stops where the parcel is. Services, a three-step how-it-works on Asphalt, instant tracking and a business section follow, each built from the same stripes, hard shadows and status pills.",
        "Tracking works with demo IDs (MX-1042, MX-2088, MX-3301) and with any delivery booked in the dashboard.",
      ],
      imageLayout: "full",
      images: [
        shot("website", "The Movex homepage in a browser: “Book it. Track it. Done.” on Danfo Yellow beside a tracking card for MX-1042 on the move from Yaba to Lekki Phase 1.", "The live homepage"),
        shot("tracking", "The Movex tracking page: “Where's my parcel?” with a tracking ID field and the full timeline for a parcel.", "Tracking: every step, with times"),
        shot("mobile-screens", "Three phone screens: the Movex homepage, a delivered parcel's tracking timeline, and the dashboard overview with delivery totals.", "On a phone: home, tracking and dashboard"),
      ],
    },
    {
      id: "workspace",
      eyebrow: "The dashboard",
      heading: "Every delivery, in one list",
      body: [
        "The demo dashboard lets anyone try the product: book a delivery in three steps, review it, get a tracking ID, and follow it from booked to delivered. Bookings are saved only in the visitor's browser, and the page says so.",
      ],
      items: [
        { title: "Overview", body: "Active, delivered and awaiting-pickup totals, with every active shipment and its progress." },
        { title: "Shipments", body: "Search by ID, place or recipient, filter by status, open details and export to CSV." },
        { title: "New delivery", body: "Route, recipient and parcel size, with inline validation and a review before booking." },
        { title: "Details", body: "A full timeline for each shipment, with cancel and a demo “next step” button." },
      ],
      images: [shot("dashboard-lagos", "The Movex demo dashboard: a black sidebar, Overview heading, yellow and white totals cards, active shipments with progress bars and a “Send something today?” panel.", "The demo dashboard")],
    },
    {
      id: "world",
      eyebrow: "In the world",
      heading: "From the app to the street",
      body: [
        "A delivery brand lives on vans, boxes and riders as much as on screens. The guidelines carry the identity onto a van livery with danfo stripes at wheel height, branded parcel tape and shipping labels, rider kit and campaigns written in the brand's voice (“No wahala. Just Movex.”).",
      ],
      imageLayout: "grid",
      images: [
        page("g-van", "Van livery: a Danfo Yellow van with black stripes at wheel height, the Movex symbol and wordmark on the side, and “Book it. Track it. Done.”"),
        page("g-packaging", "Packaging: a branded parcel box, a shipping label for MX-1042 from Yaba to Lekki Phase 1, and Movex parcel tape."),
        page("g-kit", "Rider kit: a yellow rider T-shirt, a delivery bag, a cap and a black team T-shirt."),
        page("g-campaigns", "Campaigns: a “No wahala. Just Movex.” billboard and three square social posts."),
      ],
    },
    {
      id: "voice",
      eyebrow: "Voice",
      heading: "Lead with the answer",
      comparisons: [
        { instead: "Your request has been successfully submitted to our system.", say: "Booked. It's on the list." },
        { instead: "Shipment status: IN_TRANSIT (updated).", say: "On the move. Arriving 4:30 pm." },
        { instead: "Invalid input. Please try again.", say: "Pickup and drop-off can't be the same area." },
        { instead: "ERROR 404: Resource not found.", say: "No delivery found for MX-0000. Check the ID." },
      ],
    },
    {
      id: "build",
      eyebrow: "Under the hood",
      heading: "Designed to be trusted, not just looked at",
      body: [
        "Behind the demo is a full-stack build on a small Python server with a database, so accounts, bookings, tracking records and support enquiries actually persist. It has been restyled in the new brand, with self-hosted fonts to fit its strict content security policy.",
        "The live link is the front-end demo; the full-stack version runs locally. Real courier dispatch, GPS, payments and rates are not connected, and the build has not had an independent security audit.",
      ],
      list: [
        "Salted PBKDF2 password hashing, with 15–128 character passwords",
        "Server-side sessions with idle and absolute timeouts, rotated on sign-in",
        "CSRF tokens and origin checks on every change",
        "Single-use email verification and password reset links",
        "Rate limits on sign-in, booking, tracking and contact",
        "Per-account ownership checks and a restrictive content security policy",
      ],
      callout: "Every account starts empty. No fake delivery records, no invented metrics.",
    },
  ],
};
