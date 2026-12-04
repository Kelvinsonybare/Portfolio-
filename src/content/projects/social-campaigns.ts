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
  order: 13,
  published: true,
  sections: [
    {
      id: "payedge",
      eyebrow: "PayEdge",
      heading: "Making early-payment finance feel obvious",
      body: [
        "Supply chain finance is unfamiliar to most small businesses, so the PayEdge series starts from a feeling they already know: an invoice approved, and cash still tied up for 30, 60 or 90 days.",
        "Every post follows one system: the PayEdge mark top left, a heavy two-tone headline with the hook in bright green or orange, a social handle bar and an orange angled footer. Light, green and dark backgrounds rotate so the feed never repeats itself.",
      ],
      imageLayout: "grid-3",
      images: [
        post("payedge-invoice-approved", "PayEdge post on green: “Invoice Approved. So why is your cash still tied up?” with a 3D green check badge."),
        post("payedge-waiting-for-payment", "PayEdge post: “Waiting for payment isn't waiting for cash.” with a 3D character holding papers."),
        post("payedge-approved-invoices", "PayEdge post: “Approved invoices can still squeeze your cash.” with a 3D hand holding a receipt."),
        post("payedge-working-capital", "PayEdge post on dark: “Turn approved invoices into working capital.” with a 3D hand holding an approved invoice."),
        post("payedge-scf-60-seconds", "PayEdge explainer: “Supply Chain Finance in 60 Seconds”, with cards for what SCF is, who benefits and why it matters."),
        post("payedge-supports-suppliers", "PayEdge post: “How PayEdge Supports Suppliers”, steps from upload invoice to business growth on brushed orange and green bands."),
        post("payedge-value-proposition", "PayEdge post: “The PayEdge Value Proposition” with four benefit tags above a smiling man holding a tablet."),
        post("payedge-july", "PayEdge new-month post: “Welcome to July. Here's to smoother payments, better cash flow, and bigger wins.”"),
        post("payedge-december", "PayEdge “Hello December” new-month post with 3D holly on green."),
      ],
    },
    {
      id: "journey",
      eyebrow: "Carousel",
      heading: "The journey of an approved invoice",
      body: [
        "A seven-slide carousel that walks through supply chain finance one step per swipe: an invoice is submitted, the buyer reviews it, a financing opportunity is created, the supplier is paid early, the buyer pays on agreed terms, and everyone wins.",
        "Each slide is a single headline over one abstract shape, alternating light, green and dark, so the sequence reads as a story rather than a slideshow of facts.",
      ],
      imageLayout: "carousel",
      images: [
        post("payedge-journey-01", "Slide 1: “The Journey of an Approved Invoice” on green."),
        post("payedge-journey-02", "Slide 2: “Invoice Submitted” on white."),
        post("payedge-journey-03", "Slide 3: “Buyer Reviews” on dark grey."),
        post("payedge-journey-04", "Slide 4: “Financing Opportunity Created” on green."),
        post("payedge-journey-05", "Slide 5: “Supplier Receives Early Payment” on white."),
        post("payedge-journey-06", "Slide 6: “Buyer Pays on Agreed Terms” on dark grey."),
        post("payedge-journey-07", "Slide 7: “Everyone Wins” on green."),
      ],
    },
    {
      id: "activedge",
      eyebrow: "ActivEdge",
      heading: "Enterprise IAM, without the jargon",
      body: [
        "For ActivEdge the audience is IT and security leaders, and the subject is identity and access management. The series pairs plain-language questions (“What exactly is an IAM adapter?”) with checklists, explainers and proof points, set against deep blues, clean white grounds and a signature orange footer.",
      ],
      imageLayout: "grid-3",
      images: [
        post("activedge-iam-adapter", "ActivEdge post: “What Exactly Is an IAM Adapter?” with a glowing 3D network illustration."),
        post("activedge-iam-questions", "ActivEdge post: “5 IAM Questions for Your Next Planning Meeting”, a checklist on a pinned card.", 900, 1125),
        post("activedge-iam-ai-agents", "ActivEdge post: “4 Ways IAM Must Adapt for AI Agents” with a 3D robot at a fork in a red arrow."),
        post("activedge-security-layers", "ActivEdge infographic: “Layers of Enterprise Security”, five numbered rings from identity security to data protection."),
        post("activedge-enterprise-iam", "ActivEdge post: “Enterprise IAM. Success depends on integration.” over a photo of an engineer at a server rack.", 900, 1125),
        post("activedge-custom-adapters", "ActivEdge post: “100+ Custom Adapters Delivered” over a photo of an engineer in a server room.", 900, 1125),
        post("activedge-adapters-blue", "ActivEdge type-only version of “100+ Custom Adapters Delivered” on a split white and blue ground."),
        post("activedge-webinar", "ActivEdge and FintechNGR webinar flyer: “From Reactive to Proactive”, with the speaker, topics, date and registration link."),
        post("activedge-scam", "ActivEdge post: “Most Fraud Cases Go Undetected for Months.” over a red SCAM key on a black keyboard."),
        post("activedge-non-compliance", "ActivEdge infographic: “The Cost of Non Compliance”, a cycle of regulatory fines, operational shutdowns, reputation damage, investor distrust and customer loss."),
        post("activedge-it-infrastructure", "ActivEdge infographic: “Types of IT Infrastructure”: on premise, cloud, hybrid and edge, around interlocking orange and blue arcs."),
        post("activedge-innovation", "ActivEdge post: “Innovation Never Takes a Day Off” with a man on a blue pedestal looking through a telescope."),
      ],
    },
    {
      id: "moments",
      eyebrow: "Moments",
      heading: "Holidays, months and celebrations",
      body: [
        "Seasonal and culture posts keep the same frame (logo, layout and orange footer) while the illustration and tone change with the occasion.",
      ],
      imageLayout: "grid-3",
      images: [
        post("activedge-august", "ActivEdge “Happy New Month” post for August 2026: hands opening an orange folder marked New Chapter over a calendar."),
        post("activedge-ghana-independence", "ActivEdge “Happy Ghana Independence Day, 6th March” post with an orange Accra skyline above a Ghana flag ribbon."),
        post("activedge-easter-cross", "ActivEdge “Happy Easter” post: a wooden cross draped with white cloth and a crown of thorns, with Matthew 28:6."),
        post("activedge-easter-tomb", "ActivEdge “Happy Easter” post: a cross at sunrise seen through an open tomb, with John 11:25."),
        post("activedge-eid-prayer", "ActivEdge “Eid al-Fitr” greeting with a man in prayer and hands holding prayer beads."),
        post("activedge-mothers-day", "ActivEdge “Happy Mother's Day” post with a smiling mother and child in front of a golden sun."),
        post("activedge-december", "ActivEdge “Welcome to December, Happy New Month” post with a ribbon Christmas tree wearing a Santa hat."),
        post("activedge-democracy-day", "ActivEdge “Happy Democracy Day Nigeria” post with a photo collage shaped like the map of Nigeria."),
        post("activedge-eid", "ActivEdge “Eid al-Fitr” greeting with an illustrated drum and a mosque silhouette."),
        post("activedge-chairman-birthday", "ActivEdge birthday post celebrating the Group Chairman's 60th, with his portrait on an orange circle."),
      ],
    },
  ],
};
