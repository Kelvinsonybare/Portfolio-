import type { Project } from "@/lib/types";

// Source: Kelvin's Behance gallery "UI design" (behance.net/gallery/107660009),
// published November 2020. Explorations and concepts; copy describes only what
// the screens show.
const img = (name: string, alt: string, width: number, height: number, caption?: string) => ({
  src: `/images/projects/ui-design/${name}.jpg`,
  alt,
  width,
  height,
  caption,
});

export const uiDesign: Project = {
  slug: "ui-design",
  title: "UI Design Collection",
  subtitle: "Dashboards, mobile apps and landing pages",
  description:
    "A collection of interface explorations: a project dashboard, fintech mobile apps, a social app and marketing landing pages.",
  intro:
    "A set of interface studies across very different products: a time and project dashboard, two fintech mobile apps, a social profile app, and landing pages for a creative agency and a crypto exchange. Each one explores how layout, colour and hierarchy change with the job the screen has to do.",
  categories: ["UI Design", "Product Design"],
  year: "2020",
  role: "UI designer",
  status: "Concepts",
  disciplines: ["UI design", "Dashboard design", "Mobile app design", "Landing pages"],
  tint: "#3B3FB6",
  liveUrl: "https://www.behance.net/gallery/107660009/UI-design",
  liveLabel: "View on Behance",
  cover: img(
    "cover",
    "The Flow dashboard: a purple sidebar, a bar chart of time spent on projects, a completion-rate ring, project cards and a transactions table.",
    2400,
    1500,
  ),
  featured: true,
  order: 12,
  published: true,
  sections: [
    {
      id: "flow",
      eyebrow: "Dashboard",
      heading: "Flow: work, time and money in one view",
      body: [
        "A workspace dashboard for tracking hours, project status and income. A single violet sidebar anchors navigation, while the content area groups time spent, completion rate, active projects, transactions and income versus expense into scannable cards.",
      ],
      images: [
        img(
          "flow-dashboard",
          "The Flow dashboard: sidebar with dashboard, hourly rate, site check-in, overtime and basic pay; charts for time spent and completion rate; project cards; a transaction table; and income and expense totals.",
          1920,
          1080,
        ),
      ],
    },
    {
      id: "mobile",
      eyebrow: "Mobile",
      heading: "Fintech and social apps",
      body: [
        "Three mobile explorations. PayAfrik and Jolly look at payments: bold brand blues, a card-forward home screen and a short, focused payment flow. The social app explores a creator profile, a story view and a shoppable feed.",
      ],
      imageLayout: "grid-3",
      images: [
        img("payafrik-app", "PayAfrik app screens tilted on a blue background: onboarding with a smiling woman, payment method and transaction history.", 1080, 1080),
        img("jolly-payments", "Jolly payment app: a payment method form with a 200,000 naira amount, and a home screen with balance card and recent transactions.", 1080, 1080),
        img("crypto-landing", "A crypto exchange landing page headed “We buy and sell Crypto”, with testimonials and a “Why we are different” section.", 1080, 1080),
      ],
    },
    {
      id: "social",
      eyebrow: "Social",
      heading: "A profile, a story and a feed",
      images: [
        img(
          "social-app",
          "Three social app screens on light blue: a designer profile with a photo grid, a story view of a chair with comments, and a shoppable list of products with prices.",
          1366,
          1019,
        ),
      ],
    },
    {
      id: "landing",
      eyebrow: "Landing page",
      heading: "AgencySol: a warm agency homepage",
      body: [
        "A full landing page for a creative agency: soft coral gradients, friendly character illustrations and a clear rhythm of hero, client logos, approach, services, selected work, testimonials and contact.",
      ],
      images: [
        img(
          "agencysol-landing",
          "The AgencySol landing page from top to bottom: illustrated hero, client logos, creative approach, three service cards, finest work, testimonials and a contact form.",
          1400,
          4832,
        ),
      ],
    },
  ],
};
