import type { Project } from "@/lib/types";

// Source: the live site pepcodeinc.com (read December 2026). Pepcode is the
// bookkeeping engine behind Ploutos Page's products. Testimonial names on the
// site are not reproduced. Kelvin's role is not stated there.
const img = (name: string, alt: string, width: number, height: number) => ({
  src: `/images/projects/pepcode/${name}.jpg`,
  alt,
  width,
  height,
});

export const pepcode: Project = {
  slug: "pepcode",
  title: "Pepcode",
  subtitle: "Daily bookkeeping made easy for MSMEs",
  description:
    "Website design for Pepcode, a two-layer bookkeeping product for small businesses: simple daily recording, with expert bookkeepers handling the detail.",
  intro:
    "Pepcode helps small businesses track expenses, manage inventory and generate invoices. Its idea is two layers: a simple layer for everyday recording, and an advanced layer where expert bookkeepers prepare management accounts, ledgers and budgets. The website had to make that split instantly clear.",
  categories: ["Web Design", "Product Design"],
  year: "2026",
  role: "Web designer",
  client: "Pepcode (Ploutos Page)",
  status: "Live",
  disciplines: ["Website design", "Product marketing", "Responsive design"],
  tint: "#0B4FB3",
  liveUrl: "https://pepcodeinc.com",
  cover: img(
    "cover",
    "The Pepcode homepage: “Simplify your business finances with Pepcode, daily bookkeeping made easy for MSMEs” above a dashboard showing receivables, payables, an expense breakdown and account balance.",
    2400,
    1500,
  ),
  featured: false,
  order: 11.7,
  published: true,
  sections: [
    {
      id: "layers",
      eyebrow: "The idea",
      heading: "Two layers of bookkeeping",
      body: [
        "Most small businesses need to record what happens every day, but not to become accountants. Pepcode splits the work, and the site leads with the product itself: a real dashboard right under the headline.",
      ],
      items: [
        { title: "Simple layer", body: "Daily recording of expenses, inventory and invoices, done by the business." },
        { title: "Advanced layer", body: "Management accounts, general ledger and budgeting, handled by expert bookkeepers." },
      ],
    },
    {
      id: "features",
      eyebrow: "Why Pepcode",
      heading: "Six reasons, six cards",
      body: [
        "Daily expense tracking, invoice generation, expert bookkeeping, inventory management, seamless messaging with your bookkeeper, and budgeting tools, each a single card with one line of benefit.",
      ],
      images: [img("features", "The “Why choose Pepcode?” section: six white cards with small blue icons on a light grey ground.", 1800, 675)],
    },
    {
      id: "how",
      eyebrow: "How it works",
      heading: "Sign up, record, get insight",
      stepsLabel: "How Pepcode works",
      steps: ["Sign up and set up your account", "Record daily transactions in the simple layer", "Access reports, insights and messages anytime"],
      images: [img("how-it-works", "The “How Pepcode works for your business” card: a blue panel with an office photo beside three checked steps.", 1800, 712)],
    },
    {
      id: "proof",
      eyebrow: "Social proof",
      heading: "Customers in their own words",
      body: [
        "A bold blue testimonials band lets small business owners, freelancers and founders describe the before and after: from messy spreadsheets and tax-season stress to a clear, real-time view of cash flow.",
      ],
      imageLayout: "grid",
      images: [
        img("testimonials", "The “What our clients say” section: three quote cards on a strong blue band.", 1800, 631),
        img("mobile", "The Pepcode homepage on a phone: headline, two buttons and the dashboard preview.", 780, 1688),
      ],
    },
  ],
};
