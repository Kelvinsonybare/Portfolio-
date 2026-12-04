import type { Project } from "@/lib/types";

// Sources: Kelvin's Movex README and the live demo at movexupdate.vercel.app
// (checked December 2026). The live link is the front-end demo; the
// full-stack build (accounts, database, security controls) runs locally with
// Python, as the README states. Copy keeps that distinction explicit.
const img = (name: string, alt: string, width: number, height: number, caption?: string) => ({
  src: `/images/projects/movex/${name}.jpg`,
  alt,
  width,
  height,
  caption,
});

export const movex: Project = {
  slug: "movex",
  title: "Movex",
  subtitle: "Website, accounts and delivery workspace",
  description:
    "A delivery booking concept: a calm, forest-green marketing site and a customer workspace for booking, tracking and managing parcels.",
  intro:
    "Movex is a parcel delivery concept built around one idea: “Good things. Delivered better.” It started as a single designed preview page and grew into a full-stack starter with linked public pages, customer accounts and a database-backed dashboard, while keeping the original white and forest-green design.",
  categories: ["Product Design", "Web Design"],
  year: "2026",
  role: "Product design · UI design · Design engineering",
  status: "Concept · live front-end demo",
  stack: ["HTML", "CSS", "JavaScript", "Python", "SQLite"],
  disciplines: ["Product design", "UI design", "Information architecture", "Full-stack prototyping"],
  tint: "#1A3D2E",
  liveUrl: "https://movexupdate.vercel.app",
  liveLabel: "View live demo",
  cover: img(
    "cover",
    "The Movex homepage: “Good things. Delivered better.” beside an illustrated Movex parcel travelling from pickup to destination.",
    2400,
    1500,
  ),
  featured: true,
  order: 3,
  published: true,
  sections: [
    {
      id: "idea",
      eyebrow: "The idea",
      heading: "A little less to worry about",
      body: [
        "Sending a parcel is usually a chore: forms, unclear prices and no idea where the package is. Movex frames delivery as something calm and personal, from your doorstep to their door.",
        "The visual language stays quiet on purpose: white space, a single forest green, soft parcel illustration and short, warm copy (“Less admin. More moving forward.”).",
      ],
      images: [
        img(
          "homepage",
          "The full Movex homepage: hero, service cards, a tracking box, three-step how-it-works section and a closing call to action.",
          1600,
          2757,
          "The marketing site, top to bottom",
        ),
      ],
    },
    {
      id: "workspace",
      eyebrow: "The workspace",
      heading: "Every delivery, in one clear view",
      body: [
        "The customer dashboard turns booking and tracking into one workspace: an overview of totals and recent activity, searchable shipments with status filters, a review step before submitting a delivery, and clear status labels from pending to delivered.",
      ],
      items: [
        { title: "Overview", body: "Account totals, recent activity, quick actions and the shipment list." },
        {
          title: "Shipments",
          body: "Search by reference or recipient, filter by status, view a timeline, export to CSV, and cancel pending requests.",
        },
        { title: "New delivery", body: "Pickup and recipient details, package weight and date, then a review dialog before submitting." },
        { title: "Address book", body: "Save destinations once and reuse them in new bookings." },
        { title: "Notifications & support", body: "Account activity with mark-as-read, and a history of support enquiries." },
        { title: "Profile & security", body: "Edit profile details, change password, and see or revoke active sessions." },
      ],
      images: [
        img(
          "dashboard",
          "The Movex demo workspace: delivery totals, and a delivery activity table with tracking IDs, recipients, packages, dates and status labels.",
          2000,
          1250,
          "The workspace in the live demo, with sample deliveries stored on the device",
        ),
      ],
    },
    {
      id: "build",
      eyebrow: "Under the hood",
      heading: "Designed to be trusted, not just looked at",
      body: [
        "The full build runs on a small Python server with a database, so accounts, bookings, tracking records and support enquiries actually persist. Security was treated as part of the product, not an afterthought.",
        "The live link is the front-end demo: its workspace stores sample deliveries on your device. The full-stack version runs locally. Real courier dispatch, GPS, payments and rates are not connected, and the build has not had an independent security audit.",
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
    {
      id: "mobile",
      eyebrow: "Mobile",
      heading: "Built for the phone first",
      body: ["Most people book and track deliveries on the move, so every page reflows to a single column with large touch targets."],
      imageLayout: "grid-3",
      images: [img("mobile", "The Movex homepage on a phone: hero headline, booking button and parcel illustration.", 780, 1688)],
    },
  ],
};
