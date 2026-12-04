import { ArrowUpRight, MessageCircle, FileText } from "lucide-react";
import { createMetadata } from "@/lib/metadata";
import { site, socials } from "@/content/site";
import { CopyEmail } from "@/components/ui/CopyEmail";

export const metadata = createMetadata({
  title: "Contact",
  description: `Get in touch with ${site.name} about roles, projects and collaborations.`,
  path: "/contact",
});

// Opens a WhatsApp chat with a short inquiry template already typed.
const whatsappInquiry = `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(
  "Hi Kelvin, I'd like to talk about a project.\n\nA bit about the project:\n\nTimeline:\n\nBudget range (optional):\n\nLinks:",
)}`;

export default function ContactPage() {
  return (
    <section aria-labelledby="contact-title" className="container-page pt-12 md:pt-24">
      <p className="label mb-6 text-muted">Contact</p>
      <h1 id="contact-title" className="max-w-5xl text-h1 font-medium text-balance">
        Let&apos;s talk about what you&apos;re building.
      </h1>
      <p className="mt-8 max-w-2xl text-lead text-muted">
        Whether it&apos;s a role, a project or an idea that needs shaping, email is the best way to reach me. {site.availability}
      </p>

      <div className="mt-16 grid gap-16 md:mt-24 md:grid-cols-12 md:gap-8">
        <div className="md:col-span-7">
          <h2 className="label mb-4 text-muted">Email</h2>
          <a
            href={`mailto:${site.email}`}
            className="group inline-flex items-center gap-3 break-all text-h2 font-medium transition-colors hover:text-accent"
          >
            {site.email}
            <ArrowUpRight aria-hidden className="size-7 shrink-0 transition-transform group-hover:-translate-y-1 group-hover:translate-x-1" />
          </a>
          <div className="mt-8 flex flex-wrap gap-3">
            <a
              href={whatsappInquiry}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-11 items-center gap-2 rounded-full bg-fg px-5 py-3 text-[0.9375rem] font-medium text-bg transition-colors hover:bg-accent hover:text-accent-fg"
            >
              <MessageCircle aria-hidden className="size-4" />
              Start a project inquiry
              <span className="sr-only"> on WhatsApp (opens in a new tab)</span>
            </a>
            <CopyEmail email={site.email} />
          </div>
        </div>

        <div className="md:col-span-4 md:col-start-9">
          <h2 className="label mb-4 text-muted">Elsewhere</h2>
          <ul className="border-b border-line">
            {socials.map((s) => (
              <li key={s.label}>
                <a
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-center justify-between border-t border-line py-4 text-lg transition-colors hover:text-accent"
                >
                  {s.label}
                  <ArrowUpRight aria-hidden className="size-5 text-muted transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-accent" />
                  <span className="sr-only"> (opens in a new tab)</span>
                </a>
              </li>
            ))}
            <li>
              <a
                href={site.resume.href}
                download={site.resume.filename}
                className="group flex items-center justify-between border-t border-line py-4 text-lg transition-colors hover:text-accent"
              >
                Resume (PDF)
                <FileText aria-hidden className="size-5 text-muted group-hover:text-accent" />
              </a>
            </li>
          </ul>
        </div>
      </div>
    </section>
  );
}
