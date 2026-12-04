import type { Project } from "@/lib/types";

// Source: the live site auditme.com.ng (read December 2026). AuditMe is the
// audit engine behind Ploutos Page's products; Kelvin's role is not stated there.
const img = (name: string, alt: string, width: number, height: number) => ({
  src: `/images/projects/auditme/${name}.jpg`,
  alt,
  width,
  height,
});

export const auditme: Project = {
  slug: "auditme",
  title: "AuditMe",
  subtitle: "Audited accounts in 7 days",
  description:
    "Website design for AuditMe, a digital auditing platform that connects small businesses with certified auditors and delivers audited accounts in seven days.",
  intro:
    "AuditMe makes audits fast and simple for small businesses: upload documents, certified auditors process them, and the audited report arrives in seven days. It is a two-sided platform, so the website speaks to businesses and to auditors at the same time.",
  categories: ["Web Design", "Product Design"],
  year: "2026",
  role: "Web designer",
  client: "AuditMe (Ploutos Page)",
  status: "Live",
  disciplines: ["Website design", "Two-sided onboarding", "Responsive design"],
  tint: "#0A4AA6",
  liveUrl: "https://auditme.com.ng",
  cover: img(
    "cover",
    "The AuditMe homepage: “Get your audited account in 7 days!” with saves time, saves cost and accurate badges, sign-up buttons for businesses and auditors, and a photo of a smiling professional.",
    2400,
    1500,
  ),
  featured: false,
  order: 11.8,
  published: true,
  sections: [
    {
      id: "promise",
      eyebrow: "The promise",
      heading: "One number does the selling",
      body: [
        "Audits feel slow, expensive and intimidating. The hero answers with a single, specific promise (audited accounts in 7 days) backed by three short proof points: saves time, saves cost, accurate. Every statement is verified and prepared by certified auditors.",
      ],
      callout: "Get your audited account in 7 days.",
    },
    {
      id: "how",
      eyebrow: "How it works",
      heading: "Three steps, three tiles",
      stepsLabel: "How AuditMe works",
      steps: ["Upload documents", "Process documents", "Audit report in 7 days"],
      images: [img("how-it-works", "The “How it works” section: three blue tiles for upload documents, process documents and audit report in 7 days, joined by arrows.", 1800, 725)],
    },
    {
      id: "two-sided",
      eyebrow: "Two audiences",
      heading: "Businesses and auditors, side by side",
      body: [
        "Every call to action splits into two: sign up as a business, or sign up as an auditor, with separate log-ins for each. A dedicated section speaks to auditors directly: AuditMe helps them optimise their workflow and deliver more value to businesses.",
      ],
      imageLayout: "grid",
      images: [
        img("auditors-contact", "The “Enhance your auditing workflow with AuditMe” section with business and auditor sign-up buttons, above a blue contact band.", 1800, 1125),
        img("mobile", "The AuditMe homepage on a phone: headline, proof points and the two sign-up buttons stacked.", 780, 1688),
      ],
    },
  ],
};
