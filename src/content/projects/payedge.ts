import type { Project } from "@/lib/types";

// Sources: payedge.co (home, About, Platform Features, the three audience pages
// and Industries, read December 2026) and Kelvin's CV (Creative Lead at
// Activedge Technologies, where he directed design for PayEdge). Product facts
// describe PayEdge as the live site states them; no metrics are added.
export const payedge: Project = {
  slug: "payedge",
  title: "PayEdge",
  subtitle: "Digital supply chain finance for African businesses",
  description:
    "Design for PayEdge, a digital supply chain finance platform that connects African buyers, suppliers and funders to unlock cash flow.",
  intro:
    "PayEdge is a digital supply chain finance platform built for African businesses. It connects buyers, suppliers and funders to reduce costs, strengthen supply chains and fuel growth. As Creative Lead at Activedge Technologies, I directed its design across the product, the brand and the website.",
  categories: ["Product Design", "Brand Identity", "Web Design"],
  year: "2024",
  role: "Design Lead — product, brand and website",
  client: "Activedge Technologies",
  team: "Activedge design team, led by Kelvin",
  status: "Live",
  disciplines: ["Product design", "Brand identity", "Website design", "Content structure"],
  tint: "#1f3a2e",
  liveUrl: "https://payedge.co",
  cover: {
    src: "/images/projects/payedge/cover.jpg",
    alt: "The PayEdge homepage: the headline “Unlock Cash Flow, Power Growth” over a photo of a business meeting, with entry points for buyers, suppliers and funders.",
    width: 2400,
    height: 1500,
  },
  results: [
    { value: "3", label: "Audiences served in one platform: buyers, suppliers and funders", kind: "scope" },
    { value: "60–120", label: "Days small businesses wait to be paid, the gap PayEdge closes", kind: "context" },
    { value: "Lead", label: "Design lead across product, brand and website", kind: "role" },
    { value: "Live", label: "Shipped and running at payedge.co", kind: "status" },
  ],
  story: {
    problem:
      "Small and medium businesses across Nigeria wait 60 to 120 days to be paid. Corporates face strained working capital, and banks find lending to small businesses too risky.",
    challenge:
      "One platform had to work for three very different customers: procurement leaders, small suppliers and banks. Supply chain finance is unfamiliar to many of the people it helps, and nothing works unless people trust a platform that moves money between companies and banks.",
    role: "As Creative Lead at Activedge Technologies, I directed PayEdge's design across the product, the brand and the website, leading the Activedge design team.",
    approach: [
      "Give each audience its own way in: the homepage hero rotates through a message for buyers, suppliers and funders, and each has a solutions page written around its own problem.",
      "Put trust up front: security and compliance (GDPR and PCI DSS, two-factor authentication, role-based access) sit in the main story, not a footer.",
      "Explain before asking: the site is organised around the questions each visitor brings, and every path ends at one action, book a demo.",
    ],
    build: "The product, brand and website shipped. The website is live at payedge.co, presenting the platform's features, seven industries and the three audience journeys.",
    outcome: "A live platform and website that a strategic partner describes as enabling a new model of partnership between banks, corporates and SMEs. I don't have usage or revenue figures to share for PayEdge, so none are shown.",
  },
  featured: true,
  order: 1,
  published: true,
  sections: [
    {
      id: "problem",
      eyebrow: "The problem",
      heading: "Africa's businesses are waiting to get paid",
      body: [
        "Across Nigeria and the continent, small and medium businesses deliver value every day but wait 60–120 days for payment. Corporates face strained working capital. Banks find lending to small businesses too risky.",
        "PayEdge bridges that gap with supply chain finance, automation and digital technology, helping businesses unlock cash flow, reduce financing costs, and strengthen the relationships between suppliers, buyers and funders.",
      ],
      callout: "Access to affordable working capital is the key to unlocking Africa's growth.",
    },
    {
      id: "audiences",
      eyebrow: "Audiences",
      heading: "One platform, three very different customers",
      body: [
        "A procurement leader, a small supplier and a bank want different things from the same platform. The site gives each one its own entry point: the homepage hero rotates through a message for each, and each has a dedicated solutions page written around their problem.",
      ],
      items: [
        {
          title: "Buyers — CFOs and procurement leaders",
          body: "Smarter working capital, stronger supply chains. Unlock working capital through early payment, earn early-settlement discounts, and strengthen suppliers by paying them faster.",
        },
        {
          title: "Suppliers — MSMEs and vendors",
          body: "Faster access to cash, freedom to grow. Unlock the cash tied up in invoices and access affordable financing backed by trade relationships, without heavy collateral.",
        },
        {
          title: "Funders — banks and investors",
          body: "Lower-risk, profitable financing. Use real supply chain data to fund suppliers tied to reputable corporate buyers, and diversify with invoice-backed opportunities.",
        },
      ],
    },
    {
      id: "platform",
      eyebrow: "The platform",
      heading: "Smart tools to unlock cash flow",
      body: [
        "PayEdge is designed as a digital ecosystem rather than a single tool: secure, AI-driven, and built for the realities of African markets.",
      ],
      items: [
        {
          title: "Digital onboarding & eKYC",
          body: "Businesses get verified quickly through digital onboarding and electronic Know Your Customer checks.",
        },
        {
          title: "Invoice financing & factoring",
          body: "Suppliers can sell invoices at a discount for instant cash instead of waiting 60–120 days.",
        },
        {
          title: "Payables finance",
          body: "Dynamic discounting and reverse factoring let buyers pay suppliers early in exchange for discounts.",
        },
        {
          title: "Instant payments & collections",
          body: "Real-time transactions between buyers, suppliers and funders replace long settlement cycles.",
        },
        {
          title: "ERP & core banking integrations",
          body: "Connects to corporate ERP systems and core banking platforms without disrupting existing workflows.",
        },
        {
          title: "AI & automation",
          body: "Machine learning supports risk analysis, approvals and reconciliation, reducing human error.",
        },
      ],
      images: [
        {
          src: "/images/projects/payedge/features.jpg",
          alt: "The PayEdge Key Features section: four cards for digital onboarding and eKYC, invoice financing and factoring, payables finance, and instant payments and collections.",
          width: 1800,
          height: 1125,
          caption: "Platform features on payedge.co",
        },
      ],
    },
    {
      id: "trust",
      eyebrow: "Trust & security",
      heading: "Finance only works if people trust it",
      body: [
        "For a platform moving money between companies and banks, trust is part of the product. Security and compliance are presented up front rather than buried in a footer.",
      ],
      list: [
        "GDPR and PCI DSS certification",
        "Two-factor authentication",
        "Role-based access controls",
        "Dispute resolution and customer support",
      ],
    },
    {
      id: "industries",
      eyebrow: "Industries",
      heading: "Built for Africa's leading industries",
      body: [
        "Every industry has its own supply chain and financing challenges, so PayEdge speaks to each sector directly: FMCG, telecoms, oil and gas, health care, the public sector, utilities and financial services.",
      ],
      images: [
        {
          src: "/images/projects/payedge/industries.jpg",
          alt: "The Industries We Serve section on payedge.co, listing FMCG, Telecoms, Oil & Gas, Health Care, Public Sector, Utilities and Financial Services, above a partner quote and a featured story.",
          width: 1800,
          height: 1125,
          caption: "Industries, partner testimonial and featured story on the homepage",
        },
      ],
    },
    {
      id: "website",
      eyebrow: "The website",
      heading: "A site that explains, then converts",
      body: [
        "Supply chain finance is unfamiliar to many of the people it helps, so the website does a lot of explaining. It is organised around the questions each visitor brings: solutions by audience, platform features, industries, and a company story with the mission and vision.",
        "Thought leadership (PayEdge Insights and The Float newsletter) and a detailed FAQ answer the rest, and every path ends at the same action: book a demo.",
      ],
    },
    {
      id: "partners",
      eyebrow: "What partners say",
      heading: "A new model of partnership",
      callout:
        "“The PayEdge team have not just built an amazing Digital Supply Chain Finance platform — they are enabling a new model of partnership between banks, corporates, and SMEs.”",
      calloutCite: "Strategic Partner Executive, quoted on payedge.co",
    },
  ],
};
