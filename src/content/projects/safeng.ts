import type { Project } from "@/lib/types";

// Content supplied by Kelvin: his SafeNG project write-up and the SafeNG Brand
// Guidelines v1.0 (November 2026), which he designed. Source link left unset
// until he provides it.
export const safeng: Project = {
  slug: "safeng",
  title: "SafeNG",
  subtitle: "A community-powered safety awareness platform",
  description:
    "A mobile-first safety platform for discovering nearby incidents, submitting community reports, and tracking verification status through a privacy-focused reporting workflow.",
  intro:
    "SafeNG is a responsive web application designed to help communities share, discover, and verify safety-related incidents in real time. The platform combines incident reporting, verification workflows, safety updates, and location-based awareness into a single experience that prioritises trust, privacy, and accessibility.",
  categories: ["Product Design", "Brand Identity", "Web Design"],
  year: "2026",
  role: "Product Design · Brand Identity · UI/UX Design · Frontend Development",
  timeline: "Concept MVP",
  status: "Live prototype",
  stack: ["HTML", "CSS", "JavaScript", "Responsive design"],
  disciplines: ["Product thinking", "Interaction design", "Information architecture", "Brand identity", "Frontend development"],
  tint: "#0B4D2A", // SafeNG Verified Green
  liveUrl: "https://safeng.vercel.app",
  liveLabel: "View live demo",
  // repoUrl: "https://github.com/Kelvinsonybare/…",  // add if the code is public
  cover: {
    src: "/images/projects/safeng/cover-2026.jpg",
    alt: "SafeNG feature banner: the SafeNG logo and “Know before you go.” beside the live prototype in a browser, with the Verified Green hero and a map of SafeNG pins, and a phone showing the live incident map.",
    width: 2400,
    height: 1500,
  },
  // gallery: [{ src: "/images/projects/safeng/screen-1.jpg", alt: "…", width: 1600, height: 1000 }],
  results: [
    { value: "4", label: "Short steps to report an incident", kind: "spec" },
    { value: "3", label: "Pin states everyone learns at a glance: live, verified, resolved", kind: "spec" },
    { value: "800 ms", label: "Confirm sequence that tells a reporter they've been heard", kind: "spec" },
    { value: "Live demo", label: "Working prototype at safeng.vercel.app", kind: "status" },
  ],
  story: {
    problem:
      "Local safety information is scattered across social media, messaging groups and informal channels, so it's hard to know what is happening nearby, whether it's true, and how serious it is.",
    challenge:
      "Reporting has to be quick, but an unchecked report must never look confirmed, and a reporter's location must never be exposed. Speed, trust and privacy pull in different directions.",
    role: "I did the product design, brand identity, UI/UX design and front-end development, working from a product requirements document.",
    approach: [
      "Make trust visible: every report carries its verification state, from submitted to officially confirmed, instead of treating all reports equally.",
      "Protect people by default: reporter locations are never shown, and sensitive incidents use approximate locations.",
      "Keep reporting short and calm: four guided steps that end on “Report sent.”, designed for phones first.",
    ],
    build: "A responsive web prototype in HTML, CSS and JavaScript, built in the brand's own design language. It works on phones, with a keyboard, and with reduced motion, and is live at safeng.vercel.app.",
    outcome: "A concept MVP: a working prototype and a full brand identity system with guidelines and a brand film. It hasn't been launched to the public, so there are no usage figures.",
  },
  film: {
    src: "/videos/safeng-film.mp4",
    poster: "/videos/safeng-film.jpg",
    width: 1080,
    height: 1350,
    description:
      "“See it. Report it.” A SafeNG pin drops and its check draws in, verified reports land on a city map, a live alert turns green once verified, and the film closes on the SafeNG logo and “A safer Nigeria is a stronger Nigeria.”",
    caption: "Brand film · 16 s · 4:5 · sound on",
  },
  loops: [
    {
      src: "/videos/safeng-logo-intro.mp4",
      poster: "/videos/safeng-logo-intro.jpg",
      width: 1920,
      height: 1080,
      description:
        "SafeNG logo intro: the pin drops, its check draws in, the red badge pops and the signal arc fades in, then “SafeNG” and the line “A safer Nigeria is a stronger Nigeria.” rise in on Verified Green.",
      caption: "Logo intro · 4.2 s · the 800 ms confirm sequence, then the name",
    },
  ],
  showpiece: "safeng-pin",
  motionUrl: "/motion/safeng",
  featured: true,
  order: 2,
  published: true,
  sections: [
    {
      id: "challenge",
      eyebrow: "The challenge",
      heading: "Safety information is scattered and hard to trust",
      body: [
        "Access to reliable local safety information is often fragmented across social media platforms, messaging groups, and informal community channels. This makes it difficult for people to determine what is happening nearby, whether information is trustworthy, and how serious an incident may be.",
        "SafeNG was created to explore how a centralised platform could improve situational awareness through structured reporting, transparent verification, and location-based incident discovery.",
      ],
      callout: "Building trust in community safety through verified incident reporting and real-time awareness.",
    },
    {
      id: "built",
      eyebrow: "What I built",
      heading: "MVP features",
      items: [
        {
          title: "Incident dashboard",
          body: "Browse nearby incidents with contextual information including location, severity level, report status, and time of submission.",
        },
        {
          title: "Verification workflow",
          body: "Incidents move through clear trust states, from submission to official confirmation.",
        },
        {
          title: "Interactive incident map",
          body: "View incident locations using privacy-conscious map visualisations designed to improve awareness without exposing sensitive information.",
        },
        {
          title: "Multi-step reporting",
          body: "A guided four-step reporting flow that encourages responsible and accurate submissions.",
        },
        {
          title: "Safety updates",
          body: "Receive important changes and updates as incidents are reviewed and verified.",
        },
        {
          title: "Emergency resources",
          body: "Access emergency contact information while keeping a clear distinction between community reporting and official emergency response services.",
        },
      ],
      stepsLabel: "Verification states",
      steps: ["Submitted", "Under review", "Corroborated", "Verified", "Officially confirmed"],
    },
    {
      id: "decisions",
      eyebrow: "Key design decisions",
      heading: "Trust, privacy and speed, by design",
      items: [
        {
          title: "Privacy first",
          body: "Reporter locations are never publicly exposed, and sensitive incidents use approximate location data to protect users and affected communities.",
        },
        {
          title: "Trust through verification",
          body: "Instead of treating all reports equally, SafeNG introduces visible verification labels that help users understand the reliability of the information being displayed.",
        },
        {
          title: "Mobile-first experience",
          body: "The interface was designed around mobile usage patterns, with focused navigation, quick-access actions, and streamlined reporting flows.",
        },
      ],
    },
    {
      id: "brand",
      eyebrow: "Brand identity",
      heading: "Safety is a shared effort",
      body: [
        "Every Nigerian deserves to know what is happening around them and to be able to act early. SafeNG connects people, communities and responders through verified reports.",
        "I designed the SafeNG brand and documented it in a 25-page brand guideline covering strategy, logo, colour, typography, iconography, the map pin system, applications, voice and motion. Four values guide every decision, from the words in an alert to the colour of a pin.",
      ],
      items: [
        { title: "Verified", body: "We check before we confirm. Trust is our product." },
        { title: "Clear", body: "Plain words. What happened, where, and what to do next." },
        { title: "Together", body: "Citizens, leaders and responders on the same side." },
        { title: "Prepared", body: "Calm and early, never panicked and never late." },
      ],
      callout: "A safer Nigeria is a stronger Nigeria.",
    },
    {
      id: "mark",
      eyebrow: "The mark",
      heading: "A place, a yes, and an alert that travels",
      body: [
        "The mark is a map pin that carries a check, with a live-alert badge sitting just outside it. Everything is built on a 120-unit grid, so the mark can be rebuilt exactly.",
      ],
      items: [
        {
          title: "The pin",
          body: "Every report belongs to a real place in a real community. Its soft, rounded body feels approachable, not alarming.",
        },
        {
          title: "The check",
          body: "Verification and reassurance. It answers \"is it safe?\" with a clear yes and marks reports that are confirmed or resolved.",
        },
        {
          title: "The red badge",
          body: "A live alert, drawn like the notification badge on every phone. It sits off the pin so safety stays the main message and red stays rare.",
        },
        { title: "The signal arc", body: "The alert being shared outward, to neighbours and to responders." },
      ],
      imageLayout: "grid",
      images: [
        { src: "/images/projects/safeng/logo-explained.jpg", alt: "The SafeNG logo explained: a green map pin with a white check, a red live-alert badge and a signal arc, numbered one to four, above the SafeNG wordmark on Verified Green.", width: 1800, height: 1088 },
        { src: "/images/projects/safeng/construction.jpg", alt: "The SafeNG symbol on its 120-unit construction grid, with measurements for the pin, check, badge, gap and signal arc.", width: 1800, height: 1088 },
      ],
    },
    {
      id: "logo-system",
      eyebrow: "Logo system",
      heading: "Six lockups, six colourways, legible at 16 px",
      body: [
        "The horizontal logo is the default; a descriptor version, a stacked logo, the symbol alone, the wordmark and an app icon cover every other shape of space. The wordmark is drawn from Poppins Bold outlines: “Safe” is the promise, “NG” is the place.",
        "Full colour leads, with two-colour, one-colour, reverse, black and white versions for every print process. A small-size test keeps the badge readable down to 24 px; below that the symbol drops its signal arc.",
      ],
      images: [
        { src: "/images/projects/safeng/logo-suite.jpg", alt: "The SafeNG logo suite: primary logo, logo with descriptor, stacked logo, symbol, wordmark and app icon.", width: 1800, height: 1088 },
        { src: "/images/projects/safeng/colour-versions.jpg", alt: "SafeNG colour versions: full colour, two-colour and one-colour on light grounds, and reverse, black and white versions.", width: 1800, height: 1088 },
        { src: "/images/projects/safeng/small-size.jpg", alt: "The SafeNG small-size test: the horizontal logo at 180, 120 and 96 points, and the symbol at 64, 40, 24 and 16 pixels beside the app icon.", width: 1800, height: 1088 },
      ],
      imageLayout: "grid",
    },
    {
      id: "system",
      eyebrow: "Colour & type",
      heading: "Green for safety, red only when it matters",
      body: [
        "Verified Green and Check Green carry the brand; red appears only for live alerts. Every colour pair was checked against WCAG 2.1 so alerts stay readable on a phone in daylight.",
        "One typeface does the whole job: Poppins, geometric and round like the pin, and free to embed in apps and on the web.",
      ],
      swatches: [
        { name: "Verified Green", hex: "#0B4D2A", use: "Wordmark, grounds, type" },
        { name: "Check Green", hex: "#16A34A", use: "The pin, success states" },
        { name: "Alert Red", hex: "#DC2626", use: "Badge and live alerts only" },
        { name: "Signal Glow", hex: "#F87171", use: "Badge and arc on dark grounds" },
        { name: "Mint", hex: "#DCF5E3", use: "Soft grounds, highlights" },
        { name: "Cloud", hex: "#F4F7F5", use: "Page and app backgrounds" },
      ],
      stepsLabel: "Map pin states",
      highlightLastStep: false,
      steps: ["Live, unverified: red badge on", "Verified: check, no badge", "Resolved: grey, archived"],
      images: [
        { src: "/images/projects/safeng/map-pins.jpg", alt: "The SafeNG map pin system on a map grid: pins in category colours for security, accident, fire, missing person, obstruction and congestion, with live, verified and resolved states.", width: 1800, height: 1088 },
      ],
    },
    {
      id: "applications",
      eyebrow: "Applications",
      heading: "The product is the brand",
      body: [
        "On the map the mark becomes the pin, the check becomes the verified state, and red is kept for the moment that matters. The same few moves carry onto cards, volunteer badges, signage and campaigns: the symbol large and alone, the wordmark in one colour, a Verified Green ground.",
        "Motion confirms, it never alarms: the check draws in, the badge pops once, the arc fades, all in under 800 ms.",
      ],
      imageLayout: "grid",
      images: [
        { src: "/images/projects/safeng/app.jpg", alt: "SafeNG app screens: a map with verified pins and a report card, a “What did you see?” category picker, and a “Report sent” confirmation on Verified Green.", width: 1800, height: 1088 },
        { src: "/images/projects/safeng/stationery.jpg", alt: "SafeNG stationery and signage: business card front and back, a community volunteer ID badge, and “See something? Report it.” signage.", width: 1800, height: 1088 },
        { src: "/images/projects/safeng/campaign.jpg", alt: "SafeNG campaign layouts: a “Know before you go. Verified reports.” billboard and three square social posts.", width: 1800, height: 1088 },
        { src: "/images/projects/safeng/motion.jpg", alt: "SafeNG logo motion in four frames: the pin appears, the check draws in at 300 ms, the badge pops at 450 ms and the arc fades in at 700 ms.", width: 1800, height: 1088 },
      ],
    },
    {
      id: "voice",
      eyebrow: "Voice & tone",
      heading: "A calm neighbour who knows the facts",
      body: [
        "Say what happened, where, and what to do next. Never guess, never shout. Plain words, short sentences, and the place name first.",
      ],
      comparisons: [
        {
          instead: "DANGER!!! Armed men on the loose!",
          say: "Security incident reported near [LOCATION]. Avoid the area if you can.",
        },
        {
          instead: "Report not valid.",
          say: "We could not confirm this yet. Add a photo or detail to help us check.",
        },
        { instead: "Thanks for your submission.", say: "Report sent. Thank you for looking out." },
        {
          instead: "Unverified crowd source data.",
          say: "Awaiting verification. We will tell you when it is confirmed.",
        },
      ],
    },
    {
      id: "prototype",
      eyebrow: "Live prototype",
      heading: "The brand, working in the product",
      body: [
        "The prototype is built in the identity's own language: Verified Green and the map grid in the hero, Poppins throughout, and the SafeNG pin as every map marker, coloured by category and shown in its three states: live with the red badge, verified, and resolved in grey.",
        "Red appears only on live alerts and the emergency card. Reporting takes four short steps and ends on a calm “Report sent.” screen, where the pin plays the 800 ms confirm sequence. It works on phones, with a keyboard, and with reduced motion.",
      ],
      list: [
        "Home: “Know before you go.”, a live map card, how SafeNG works, nearby incidents with filters",
        "Map: SafeNG pins in category colours with a live, verified and resolved legend",
        "Report: what did you see, where, what happened, review, then “Report sent.”",
        "Alerts: every report shows how far it has been checked",
      ],
      imageLayout: "full",
      images: [
        { src: "/images/projects/safeng/prototype-home.jpg", alt: "The SafeNG prototype homepage in a browser: a Verified Green hero reading “Know before you go.” with report and map buttons, beside a live safety overview map with SafeNG pins and a “Live · awaiting verification” alert card.", width: 1800, height: 1088, caption: "Home: the hero, live map card and stats" },
        { src: "/images/projects/safeng/prototype-screens.jpg", alt: "Three phone screens from the SafeNG prototype: the live incident map with coloured SafeNG pins, the “What did you see?” category picker with Fire selected, and the “Report sent.” confirmation on Verified Green.", width: 1800, height: 1088, caption: "On a phone: map, report and confirmation" },
        { src: "/images/projects/safeng/prototype-map.jpg", alt: "The SafeNG live incident map on desktop: SafeNG pins in category colours on a map grid, a legend for live, verified and resolved, and the list of visible incidents beside it.", width: 1800, height: 1088, caption: "The live incident map" },
      ],
    },
    {
      id: "outcome",
      eyebrow: "Outcome",
      heading: "From requirements to a working product",
      body: [
        "The project demonstrates my ability to transform a product requirements document into a functional user experience by combining product thinking, interaction design, information architecture, and frontend development.",
        "SafeNG showcases my approach to designing digital products that address real-world challenges while balancing usability, trust, and privacy.",
      ],
    },
  ],
};
