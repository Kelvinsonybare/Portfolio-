import type { Project } from "@/lib/types";

// Source: Arova Hotel & Suites, the demonstration hotel for Kelvin's Hotel
// Operations Platform (PRD v1.1, December 2026). Arova is fictional: every
// rate, room count and availability figure on its site is labelled sample
// data, and this case study says so. Kelvin drew the logo in Illustrator
// (Arova_Logo.pdf); the guide, motion and website were built on it the same
// month. The website is live at arova-web-iota.vercel.app, and the
// operations app at /ops on the same site: built in six steps in December
// 2026, each tested on the live Supabase project with demo accounts. Every
// guest, booking, sale and payment in it is demo or test data.
const img = (name: string, alt: string, width = 1600, height = 1000) => ({
  src: `/images/projects/arova/${name}.jpg`,
  alt,
  width,
  height,
});

export const arova: Project = {
  slug: "arova",
  title: "Arova Hotel & Suites",
  subtitle: "Brand identity, website and a hotel operations platform for a concept hotel in Lagos",
  description:
    "A concept business hotel on Victoria Island, from the logo to the back office: a logo drawn as a building, a 17-page brand guide, a 37-second film, a website where every window is a room you can book, and the operations platform that runs the hotel behind it.",
  intro:
    "Arova Hotel & Suites is the hotel I use to demonstrate a hotel operations platform I'm building: 30 rooms on Victoria Island, Lagos, for people in the city on business. It isn't a real hotel, so it had no logo, no photographs and no guests. I gave it all of the brand: I drew the logo, set out the system in a brand guide, made a film for social, and built the website, where the building from the logo becomes the way you book. Then I designed and built the platform itself: the front desk, the tills, the stores, the money controls, the staff tools and the reports, all on one database.",
  categories: ["Brand Identity", "Product Design", "Web Design"],
  year: "2026",
  role: "Logo design · Brand identity · Motion design · Product design · Full-stack build",
  status: "Concept, live demo",
  disciplines: ["Logo design", "Brand guidelines", "Pattern", "Motion design", "Sound", "Web design", "Product design", "Database design", "Full-stack build"],
  stack: ["Next.js", "TypeScript", "Tailwind CSS", "Supabase", "PostgreSQL"],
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
    { value: "6", label: "Areas of the operations app, from the front desk to payroll", kind: "scope" },
    { value: "47", label: "Pages passing automated accessibility checks", kind: "test" },
  ],
  story: {
    problem:
      "A hotel operations platform is hard to show without a hotel. Arova is that hotel, but it started as a name in a requirements document: no logo, no photographs, no guests, and no software.",
    challenge:
      "It had to look like a premium business hotel people would trust, and still be honest that it's a demonstration. With no building to photograph, the website needed a visual idea strong enough to stand in for photography. Behind it, the platform had to handle money and stock the way a real hotel must: nothing confirmed without a verified deposit, nothing voided or paid without a second person, and nothing ever quietly edited.",
    role: "I drew the logo, wrote the brand guide, made the film and the logo animation with their sound, and designed and built the website and the operations platform, from the database to the screens.",
    approach: [
      "One shape for everything: the logo is a building in profile on a 4 by 4 grid, and the pattern, the film and the website are all built from that same building.",
      "Make the drawing do the work: on the website the building replaces photography, and each of its 30 windows is a room. Free rooms light up for your dates, and you book by picking a window.",
      "Honest by default: a notice on every page says Arova is a concept hotel, every rate and availability figure is labelled as a sample, and there are no invented reviews.",
      "Rules in the database, not the screens: every booking, payment, sale and stock change is a database function that checks who is asking and does the whole job at once, so the same rules hold whatever screen or device is used.",
    ],
    build:
      "A 17-page brand guide with logo files and the pattern, a 37-second film and a 9-second logo animation, a live website with a four-step booking request, and an operations platform in six areas, built and tested on the live database one step at a time.",
    outcome:
      "The demonstration hotel and its platform, both live. Arova is a concept, so there are no real guests: the bookings, sales and payroll in the app are demo and test records, and the figures in its reports come from them.",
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
        "The database checks availability and works out the price again before it returns a reference, and refuses the last room to a second request. The booking then waits at the front desk for its deposit to be verified, as the platform requires.",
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
    {
      id: "operations",
      eyebrow: "Operations app",
      heading: "The hotel behind the website",
      body: [
        "The website is the front door; the operations app is everything behind it. Front desk, outlets, stores, finance, HR and the owner each sign in and see only what their role allows, across six areas: the front desk, point of sale, inventory, vendors and money controls, staff, and reports.",
        "The owner opens on today's money, kept in separate figures so they can't be confused: room revenue earned, outlet sales, cash actually collected, and what guests in house still owe. Each figure opens the records behind it.",
      ],
      images: [img("ops-overview", "The operations overview for a manager: “Good afternoon, Demo”, then Today's money with room revenue tonight, outlet sales, cash collected and what guests in house owe, then arrivals, departures and guests in house.", 2400, 1500)],
    },
    {
      id: "try",
      eyebrow: "Try it",
      heading: "Sign in as a visitor",
      body: [
        "Open arova-web-iota.vercel.app/ops and sign in with the email demo@arova.demo and the password ArovaDemo2026.",
        "It's a read-only account. You can open the front desk, the room board, stock, vendors, the reports, the staff roster and the audit log, but nothing you do can change the hotel's records. Payroll and workplace complaints stay private, as they would for a real auditor.",
      ],
    },
    {
      id: "staff-entrance",
      eyebrow: "Staff entrance",
      heading: "The building lets you in",
      body: [
        "The sign-in page is a street scene: the building from the logo stands on a ground line beside the form. It keeps hotel time, with rooms lit after 6 pm in Lagos, and its front door lights up as you sign in.",
        "Staff clock in on a shared tablet with their staff ID and a six-digit PIN. The kiosk works only on a device a manager has set up, PINs are stored hashed and never shown, and five wrong tries lock that person out for 15 minutes.",
      ],
      imageLayout: "grid",
      images: [
        img("ops-signin", "The Staff entrance sign-in page: the headline “Staff entrance”, the email and password form, and the mint and blue building standing on a black ground line with its front door lit in lime.", 2400, 1500),
        img("ops-kiosk", "The clock-in kiosk on a tablet: the time large on the left with the building below, and a keypad on the right with “Enter your PIN” for staff ID AR-003.", 2400, 1500),
      ],
    },
    {
      id: "front-desk",
      eyebrow: "Front desk",
      heading: "No booking confirmed on a screenshot",
      body: [
        "Website, phone and walk-in bookings land in one list. A deposit is recorded by the front desk and verified by someone else, and only a verified deposit confirms the booking. Check-in assigns a room that's clean and of the right type; check-out reads the bill, including anything charged to the room at the bar.",
        "The room board shows every room by floor, and each room has a QR code: staff who scan it open the room, guests see hotel information.",
      ],
      imageLayout: "grid",
      images: [
        img("ops-reservation", "A reservation for a guest in room 101: the stay, the bill with a Lounge order charged to the room, the balance to settle, and the check-out panel.", 2400, 1500),
        img("ops-rooms", "The room board: filters by status with counts, and rooms by floor with their type, status and guest.", 2400, 1500),
      ],
      items: [
        { title: "The last room can't be sold twice", body: "Two requests for the last room are handled one at a time in the database, and the second is refused with a clear message." },
        { title: "Money is never edited", body: "A payment can't be changed or deleted. A mistake is corrected with a refund, which needs a manager." },
        { title: "Check-out reads the bill", body: "A guest with a balance can't check out unless a manager allows it and gives a reason." },
      ],
    },
    {
      id: "outlets",
      eyebrow: "Outlets and stores",
      heading: "Every sale takes its stock",
      body: [
        "The till is built for a tablet at the bar: large buttons, the order always in view, and the price list in force named at the top. The database prices every sale itself and takes each recipe's ingredients off stock in the same transaction; if anything is short, the sale is refused and nothing is saved.",
        "Stores raise purchase orders that someone else approves, and receive deliveries by counting what arrived: only the quantity accepted goes into stock, and anything rejected needs a reason.",
      ],
      imageLayout: "grid",
      images: [
        img("ops-till", "The till on a tablet at The Lounge: drinks by category on the left, and the order on the right with two Star lagers, a gin and tonic and a cappuccino, service charge, VAT and a total of ₦17,738.", 2400, 1500),
        img("ops-po", "A purchase order from a sample drinks vendor: items ordered and received, and a history of the approval, two deliveries with a broken bottle rejected, and the order closed short.", 2400, 1500),
      ],
      items: [
        { title: "Voids need a second person", body: "Staff ask for a void with a listed reason. A supervisor who didn't make the sale approves or refuses it, and the original sale always stays on record." },
        { title: "The drawer is counted blind", body: "At the end of a shift the cashier counts the cash before seeing what's expected. Any difference needs a note, and a supervisor reviews every close." },
        { title: "A ledger, not a number", body: "Stock on hand is the sum of every movement, and no movement can be edited. Counts that differ by a lot wait for someone else's approval." },
      ],
    },
    {
      id: "controls",
      eyebrow: "Money and reports",
      heading: "Figures that say what they mean",
      body: [
        "The daily close works by business date, which runs to 4 am, so a late bar shift counts towards the night it started. It keeps room revenue, deposits, sales and cash apart, and lists what needs explaining before the day can be closed: open shifts, cash variances, unverified payments, voids still waiting. Once closed, the day's figures are fixed.",
        "Reports for revenue, stock and staff define each figure under its name (occupancy, ADR, RevPAR, net sales, cash collected) and export to CSV with the period and the time they were made. The staff report is labelled as facts, not a ranking.",
      ],
      imageLayout: "grid",
      images: [
        img("ops-close", "The daily close for 23 December: one exception to explain, rooms, front-desk money received, outlet sales and the form to close the business date.", 2400, 1500),
        img("ops-revenue", "The revenue report for December: room revenue earned, outlet net sales, cash collected and deposits received, each with its definition, above rooms and cash by method.", 2400, 1500),
      ],
    },
    {
      id: "staff",
      eyebrow: "Staff",
      heading: "Rosters, clock-ins and payroll in one place",
      body: [
        "Managers build the week's roster, which refuses to put anyone on two shifts at once, and see under each past shift when the person actually clocked in. A missed clock-in is fixed by a correction someone else approves; the original record stays.",
        "Every member of staff gets My work on their phone: their shifts, clock-ins, policies to acknowledge and their own pay. Payroll is prepared by HR and approved by finance, advances are repaid automatically, and workplace complaints are seen only by HR and the owner.",
      ],
      imageLayout: "grid",
      images: [
        img("ops-roster", "The weekly roster: staff down the side, days across the top, a bar shift on Thursday, and the forms to add or remove a shift.", 2400, 1500),
        img("ops-mobile", "Three phone screens from the operations app: today's arrivals and departures, room 305 with its status, and My work with a bar attendant's shifts, clock-ins and pay.", 2400, 1500),
      ],
    },
    {
      id: "build",
      eyebrow: "How it's built",
      heading: "The rules live in the database",
      body: [
        "Next.js on Vercel, with Supabase for the PostgreSQL database and sign-in. The app holds only the public key; row-level security on every table decides what each role can read, and every change goes through a database function that checks permission and does the whole job in one transaction.",
        "I built it in six steps, each tested on a local copy and then end to end on the live project with demo accounts for each role, before it went live. The tests caught real bugs along the way, from a form that lost what you'd typed after an error to a pay rule that matched the wrong record, and each was fixed before going live.",
      ],
      items: [
        { title: "Security review", body: "Every table protected, every privileged function locked to a fixed search path, security headers on every page, and no known vulnerabilities in the app's packages." },
        { title: "Accessibility", body: "All 47 pages, across the public site and each role, pass automated WCAG 2.2 AA checks. Status is shown with a mark and a word, never colour alone." },
        { title: "Speed and recovery", body: "Most pages load in about half a second, with the server next to the database in Dublin. A full backup was restored into an empty database and came back identical." },
      ],
    },
  ],
};
