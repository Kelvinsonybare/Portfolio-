import type { Project } from "@/lib/types";

// Social designs Kelvin produced as Creative Lead at Activedge Technologies,
// for PayEdge and ActivEdge. Copy describes only what the posts show.
const post = (name: string, alt: string, width = 1080, height = 1350) => ({
  src: `/images/projects/social-campaigns/${name}.jpg`,
  alt,
  width,
  height,
});

export const socialCampaigns: Project = {
  slug: "social-campaigns",
  title: "PayEdge & ActivEdge Social",
  subtitle: "Campaign design for fintech and enterprise tech",
  description:
    "Social campaign design for PayEdge and ActivEdge Technologies, turning supply chain finance and identity management into posts people stop for.",
  intro:
    "As Creative Lead at Activedge Technologies, I design the social content for two very different brands: PayEdge, a supply chain finance platform for African businesses, and ActivEdge, an enterprise technology partner. Each post has one job: make one idea land in a scroll.",
  categories: ["Marketing Design", "Brand Identity"],
  year: "Ongoing",
  role: "Creative Lead — campaign and social design",
  client: "Activedge Technologies",
  disciplines: ["Social design", "Campaign design", "Art direction"],
  tint: "#121614",
  cover: {
    src: "/images/projects/social-campaigns/cover.jpg",
    alt: "Three social posts: PayEdge “Invoice Approved”, ActivEdge “What Exactly Is an IAM Adapter?” and PayEdge “Approved invoices can still squeeze your cash.”",
    width: 2400,
    height: 1500,
  },
  featured: true,
  order: 5,
  published: true,
  sections: [
    {
      id: "payedge",
      eyebrow: "PayEdge",
      heading: "Making early-payment finance feel obvious",
      body: [
        "Supply chain finance is unfamiliar to most small businesses, so the PayEdge series starts from a feeling they already know: an invoice approved, and cash still tied up for 30, 60 or 90 days.",
        "Every post follows one system: the PayEdge mark top left, a heavy two-tone headline with the hook in bright green, one tactile 3D illustration, a social handle bar and an orange angled footer. Light, green and dark backgrounds rotate so the feed never repeats itself.",
      ],
    },
    {
      id: "activedge",
      eyebrow: "ActivEdge",
      heading: "Enterprise IAM, without the jargon",
      body: [
        "For ActivEdge the audience is IT and security leaders, and the subject is identity and access management. The series pairs plain-language questions (“What exactly is an IAM adapter?”) with checklists and proof points, set against deep blues and server-room imagery with a signature orange footer.",
      ],
    },
    {
      id: "work",
      eyebrow: "The work",
      heading: "Selected posts",
      imageLayout: "grid-3",
      images: [
        post("payedge-invoice-approved", "PayEdge post on green: “Invoice Approved. So why is your cash still tied up?” with a 3D green check badge."),
        post("payedge-waiting-for-payment", "PayEdge post: “Waiting for payment isn't waiting for cash.” with a 3D character holding papers."),
        post("payedge-approved-invoices", "PayEdge post: “Approved invoices can still squeeze your cash.” with a 3D hand holding a receipt."),
        post("payedge-working-capital", "PayEdge post on dark: “Turn approved invoices into working capital.” with a 3D hand holding an approved invoice."),
        post("payedge-december", "PayEdge “Hello December” new-month post with 3D holly on green."),
        post("activedge-iam-questions", "ActivEdge post: “5 IAM Questions for Your Next Planning Meeting”, a checklist on a pinned card.", 900, 1125),
        post("activedge-iam-adapter", "ActivEdge post: “What Exactly Is an IAM Adapter?” with a glowing 3D network illustration."),
        post("activedge-custom-adapters", "ActivEdge post: “100+ Custom Adapters Delivered” over a photo of an engineer in a server room.", 900, 1125),
        post("activedge-enterprise-iam", "ActivEdge post: “Enterprise IAM. Success depends on integration.” over a photo of an engineer at a server rack.", 900, 1125),
      ],
    },
  ],
};
