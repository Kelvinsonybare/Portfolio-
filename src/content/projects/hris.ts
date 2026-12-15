import type { Project } from "@/lib/types";

// Sources: the HRIS build brief, DECISIONS.md, the database migrations and
// tests in github.com/Kelvinsonybare/HRIS, and the live build at
// hris-seven-navy.vercel.app (screenshots taken December 2026).
// The product is in development: nothing here claims usage, adoption or
// research that hasn't happened yet.
const img = (name: string, alt: string, width: number, height: number, caption?: string) => ({
  src: `/images/projects/hris/${name}.jpg`,
  alt,
  width,
  height,
  caption,
});
const page = (name: string, alt: string, caption?: string) => img(name, alt, 1920, 1080, caption);
const phone = (name: string, alt: string, caption?: string) => img(`screen-${name}`, alt, 780, 1688, caption);

export const hris: Project = {
  slug: "hris",
  title: "HRIS",
  subtitle: "A secure, human-centred HR system for organizations and their people",
  description:
    "A multi-tenant HR web app for organization setup, employee records, onboarding and leave, designed so every person sees exactly what their role allows, enforced by the database itself.",
  intro:
    "HRIS is a browser-based HR system for organizations that need one dependable place for their people’s records. I was part of the team that designed the setup screens in Figma, and I’m taking the product from those designs to a working build: information architecture, design system, database security model and a public landing page. The foundation is live: a role-based access model with six roles, email-verified sign-in, an audit trail and a design system built from our Figma screens. Organization setup is the next piece to ship.",
  categories: ["Product Design", "Design Systems", "UI Design", "Web Design"],
  year: "2026",
  role: "Product design · Design engineering",
  team: "Product design team (Figma setup screens)",
  timeline: "December 2026 – ongoing",
  status: "In development",
  stack: ["Next.js", "TypeScript", "Tailwind CSS", "Supabase (Postgres)", "Row Level Security", "Vercel"],
  disciplines: ["Information architecture", "Access design", "Design system", "Accessible UX", "UX writing", "Landing page"],
  tint: "#162838",
  liveUrl: "https://hris-seven-navy.vercel.app",
  liveLabel: "Visit the live build",
  repoUrl: "https://github.com/Kelvinsonybare/HRIS",
  cover: img(
    "cover-designed",
    "The HRIS logo and the line “HR that works for your people” beside three tilted phones showing the role card as an Employee, an HR Admin and a Line Manager, on a navy circle.",
    2400,
    1500,
  ),
  results: [
    { value: "6", label: "Roles, each with its own level of access", kind: "spec" },
    { value: "39", label: "Automated database checks on access, data isolation and validation", kind: "test" },
    { value: "0", label: "Records deleted: HR data is archived, so history is never lost", kind: "spec" },
    { value: "Live", label: "Landing page and email-verified sign-in", kind: "status" },
  ],
  featured: true,
  order: 0.5,
  published: true,
  sections: [
    {
      id: "brief",
      eyebrow: "The brief",
      heading: "Everyday HR, without exposing anyone’s data",
      body: [
        "An HR system holds some of the most personal information an organization has: home addresses, salaries, documents, leave and career history. The brief was a web-based MVP that lets an organization set up its structure, keep employee records in one place and run onboarding, leave and training, with access limited to the people who need it.",
        "Payroll, recruitment, attendance and performance reviews were deliberately left out. A smaller product that is careful with data is more useful than a bigger one that isn’t.",
      ],
      list: [
        "Organization setup: company details, branches, entities and departments",
        "Employee records, grouped the way HR actually looks for them",
        "Onboarding that new starters complete at their own pace",
        "Leave requests and approvals, training and career history",
        "Compensation records visible only to the roles that need them",
      ],
      images: [
        img(
          "landing",
          "The live HRIS landing page: the headline “HR that works for your people”, two buttons, three facts about data protection and the interactive role card.",
          2400,
          1500,
          "The live landing page",
        ),
      ],
    },
    {
      id: "roles",
      eyebrow: "Access design",
      heading: "Designed around who is looking",
      body: [
        "Before any screen, I mapped what each person needs to get done and what they must never see. That became six roles. Navigation, screens and buttons are all derived from one permission map, so the interface never offers an action the person can’t take.",
        "On the landing page, visitors can switch between HR Admin, Manager and Employee and see what each can access. The card reads from the same permission map the app uses, so it can’t promise more than the product does.",
      ],
      items: [
        { title: "Owner", body: "Full control of the organization, including who has access." },
        { title: "HR Admin", body: "Structure, employees, compensation, leave rules and the change history." },
        { title: "HR Officer", body: "Day-to-day employee, onboarding, leave and training work. No pay or settings." },
        { title: "Line Manager", body: "Their own team only: approve leave and see who is away." },
        { title: "Employee", body: "Their own profile, leave balance and onboarding." },
        { title: "Finance Viewer", body: "Compensation records and exports, plus their own profile." },
      ],
      images: [
        page(
          "roles",
          "“One product. Three views.” The role card side by side as an HR Admin (everyone, pay visible, can change settings), a Line Manager (own team, pay hidden, approves leave) and an Employee (own profile only).",
          "The same card, seen by three roles",
        ),
      ],
    },
    {
      id: "security",
      eyebrow: "Security model",
      heading: "Checked by the database, not just the screen",
      body: [
        "Hiding a button isn’t security. Every record carries the organization it belongs to, and Postgres Row Level Security policies decide, row by row, what the signed-in person may read or change. Even a bug in the interface can’t show one organization’s records to another.",
        "The rules are tested automatically against a real database: other organizations’ owners, employees and anonymous visitors are all refused, and the last owner of an organization can’t be removed by accident.",
      ],
      steps: ["Verified sign-in", "Organization membership checked", "Role checked", "Only allowed rows returned"],
      stepsLabel: "What happens on every request",
      items: [
        { title: "Tenant isolation", body: "Linked records must belong to the same organization, enforced with composite keys." },
        { title: "Automatic change history", body: "A database trigger records who changed what, and when, for every organization record." },
        { title: "Archive, don’t delete", body: "Records are archived rather than erased, so HR history stays complete." },
        { title: "Least privilege", body: "Anonymous visitors have no table access at all; pay data has its own, narrower rule." },
      ],
      images: [page("security", "The landing page’s security section: “Employee data is personal. We treat it that way.” with four plain-language facts.")],
    },
    {
      id: "design-system",
      eyebrow: "Design system",
      heading: "From Figma screens to accessible components",
      body: [
        "Our team designed the setup screens in Figma, but the file had no colour or text styles yet. I sampled the palette from the designs, turned it into tokens and built the components the screens use: outlined fields with the label on the border, a stepper with descriptions, removable chips, buttons, badges and empty states.",
        "Some colours didn’t meet WCAG 2.2 AA, so I adjusted them and recorded each change for the team to approve. Accessibility is built into the components themselves: labels, hints and errors are wired to every input for screen readers.",
      ],
      comparisons: [
        { instead: "White text on the Figma chip blue: 2.8:1 contrast", say: "A deeper blue that keeps the look: 4.9:1" },
        { instead: "Input borders at 2:1, hard to see", say: "A stronger grey that meets the 3:1 rule for controls" },
        { instead: "A light blue focus ring at 2.8:1", say: "A focus ring keyboard users can always see" },
      ],
      imageLayout: "grid",
      images: [
        page("tokens", "The design system page: colour tokens taken from Figma, buttons and status badges, marked “Awaiting design approval”."),
        page("components", "The setup stepper with Account Settings complete, and form fields showing a required marker, a hint, an error and branch chips."),
      ],
    },
    {
      id: "sign-in",
      eyebrow: "Sign-in",
      heading: "Kind words, careful behaviour",
      body: [
        "Sign-in is the first thing every user meets, so it should be calm and clear. Every error says what to do next in plain language. No message ever reveals whether someone has an account, accounts must confirm their email before first use, and passwords must be at least 10 characters.",
      ],
      comparisons: [
        { instead: "Invalid login credentials", say: "That email and password don’t match. Please try again." },
        { instead: "Field is required", say: "Enter your full name." },
        { instead: "Error 500", say: "Something went wrong on our side. Your saved work is safe." },
      ],
      imageLayout: "grid",
      images: [
        page("sign-in", "The sign-in screen: a navy panel with a plain-language statement beside a short form."),
        page("sign-up-errors", "The create-account form showing a clear error under each empty field."),
      ],
    },
    {
      id: "landing",
      eyebrow: "Landing page",
      heading: "Honest about what’s ready",
      body: [
        "The landing page has a bold, editorial look with large headlines, pill buttons and an interactive card in place of a static mock-up. Where many product pages show ratings, it shows three true facts about how the product handles data.",
        "Every feature carries an honest label, “In development” or “Coming next”, that changes as each one ships. There are no invented testimonials, customer logos or figures.",
      ],
      imageLayout: "grid-3",
      images: [
        phone("hero", "The landing page on a phone: the headline, two buttons and three facts."),
        phone("roles", "The role card on a phone, set to Employee."),
        phone("sign-in", "The sign-in screen on a phone."),
      ],
    },
    {
      id: "features",
      eyebrow: "Roadmap",
      heading: "Building in the open, one workflow at a time",
      body: [
        "The foundation shipped first: roles, security, sign-in, the design system and the landing page. Organization setup comes next as a three-step flow that saves as you go, followed by employee records, onboarding, leave and training.",
      ],
      steps: ["Foundation & sign-in", "Organization setup", "Employee records", "Onboarding & leave", "Training & career history"],
      stepsLabel: "Delivery phases",
      highlightLastStep: false,
      callout:
        "Not measured yet. Usability testing with HR teams is planned before launch, and this case study will be updated with what we learn, not with guesses.",
      images: [page("features", "The landing page’s feature grid, with Organization setup marked “In development” and the others “Coming next”.")],
    },
  ],
};
