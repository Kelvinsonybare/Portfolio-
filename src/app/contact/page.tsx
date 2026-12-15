import Image from "next/image";
import { ArrowUpRight, FileText } from "lucide-react";
import Link from "next/link";
import { createMetadata } from "@/lib/metadata";
import { site, socials } from "@/content/site";
import { CopyEmail } from "@/components/ui/CopyEmail";
import { LocalClock } from "@/components/ui/LocalClock";
import { PageHero } from "@/components/v2/PageHero";
import { Composer } from "@/components/v2/Composer";

export const metadata = createMetadata({
  title: "Contact",
  description: `Get in touch with ${site.name} about roles, projects and collaborations.`,
  path: "/contact",
});

export default function ContactPage() {
  return (
    <div className="v2">
      <PageHero
        id="contact-title"
        word="Hello"
        lead={<>Hiring, starting a project, or curious about something in my work? Write it below and send it from your own email or WhatsApp. {site.availability}</>}
        aside={
          <div className="flex items-end gap-4">
            <div className="text-right text-[0.9375rem] text-muted">
              <p>It&apos;s now</p>
              <LocalClock />
            </div>
            <Image src="/images/kelvin-thumbs.webp" alt="" width={418} height={414} sizes="8rem" className="v2-float w-28 md:w-32" />
          </div>
        }
      />

      <section aria-label="Write to me" className="container-page">
        <Composer email={site.email} whatsapp={site.whatsapp} />
      </section>

      <section aria-labelledby="direct-heading" className="container-page pt-20 md:pt-28">
        <h2 id="direct-heading" className="font-display text-[clamp(2rem,1.4rem+2.4vw,3.5rem)] font-[600] leading-none tracking-[-0.035em]">Or reach me directly</h2>
        <div className="mt-8 grid gap-4 md:grid-cols-[minmax(0,1.3fr)_minmax(0,1fr)]">
          <div className="flex flex-col justify-between gap-6 rounded-[1.75rem] bg-fg p-6 text-bg md:p-8">
            <p className="text-[0.9375rem] opacity-80">Email</p>
            <a href={`mailto:${site.email}`} className="break-all font-display text-[clamp(1.5rem,1rem+2vw,2.75rem)] font-bold leading-tight tracking-[-0.03em] underline-offset-4 hover:underline">
              {site.email}
            </a>
            <div className="[&_button]:border-bg/40 [&_button]:text-bg [&_button:hover]:border-bg">
              <CopyEmail email={site.email} />
            </div>
          </div>
          <ul className="grid gap-2">
            {socials.map((s) => (
              <li key={s.label}>
                <a href={s.href} target="_blank" rel="noopener noreferrer" className="group flex items-center justify-between rounded-[1.25rem] bg-card px-5 py-4 text-[1.0625rem] font-medium transition-colors hover:bg-fg hover:text-bg">
                  {s.label}
                  <ArrowUpRight aria-hidden className="size-5 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                  <span className="sr-only"> (opens in a new tab)</span>
                </a>
              </li>
            ))}
            <li>
              <Link href="/resume" className="group flex items-center justify-between rounded-[1.25rem] bg-card px-5 py-4 text-[1.0625rem] font-medium transition-colors hover:bg-fg hover:text-bg">
                Resume
                <FileText aria-hidden className="size-5" />
              </Link>
            </li>
          </ul>
        </div>
      </section>
    </div>
  );
}
