import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";
import { ArrowUpRight, Download, Mail, MessageCircle, Briefcase } from "lucide-react";
import { contactCta, experience, home, site, socials, testimonials } from "@/content/site";
import { getProjectBySlug } from "@/lib/projects";
import { Magnetic, LitQuote } from "./Motion";

/* ---------------- Section title: big type, one plain sentence ---------------- */
export function SectionTitle({ id, title, note, action }: { id: string; title: ReactNode; note?: ReactNode; action?: ReactNode }) {
  return (
    <div className="mb-10 grid gap-5 md:mb-14 md:grid-cols-[minmax(0,1fr)_minmax(0,24rem)] md:items-end">
      <h2 id={id} className="font-display text-[clamp(2.5rem,1.6rem+4vw,5.25rem)] font-[600] leading-[0.92] tracking-[-0.04em] [font-variation-settings:'wdth'_90,'opsz'_96]">
        {title}
      </h2>
      <div className="flex flex-col items-start gap-4 md:pb-2">
        {note && <p className="text-[1.0625rem] leading-relaxed text-muted">{note}</p>}
        {action}
      </div>
    </div>
  );
}

/* ---------------- Teams marquee ---------------- */
export function TeamsMarquee() {
  const names = home.hero.workedWith;
  return (
    <section aria-label="Teams I've designed for" className="overflow-hidden border-y border-line py-5">
      <div className="v2-marquee flex w-max gap-12 pr-12">
        {[...names, ...names].map((n, i) => (
          <span key={i} aria-hidden={i >= names.length} className="flex items-center gap-12 whitespace-nowrap font-display text-[clamp(1.5rem,1.2rem+1.2vw,2.5rem)] font-semibold tracking-[-0.03em] text-fg/70">
            {n}
            <span aria-hidden className="size-2.5 rounded-full bg-danfo" />
          </span>
        ))}
      </div>
    </section>
  );
}

/* ---------------- Brand identities: a moving strip of covers ---------------- */
export function IdentityStrip() {
  const items = home.identities.map((s) => getProjectBySlug(s)).filter((p): p is NonNullable<typeof p> => !!p && !!p.cover);
  const row = (hidden: boolean) =>
    items.map((p) => (
      <li key={`${p.slug}-${hidden}`} aria-hidden={hidden || undefined}>
        <Link href={`/work/${p.slug}`} tabIndex={hidden ? -1 : undefined} className="group relative block w-[min(22rem,78vw)] overflow-hidden rounded-[1.25rem] bg-surface">
          <span className="relative block aspect-[16/11]">
            <Image src={p.cover!.src} alt="" fill sizes="22rem" className="object-cover transition-transform duration-700 ease-out-expo group-hover:scale-105" />
          </span>
          <span className="flex items-center justify-between gap-2 px-4 py-3 text-[0.9375rem]">
            <span className="truncate font-medium">{p.title}</span>
            <ArrowUpRight aria-hidden className="size-4 shrink-0 text-muted transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
          </span>
        </Link>
      </li>
    ));
  return (
    <div className="v2-strip overflow-hidden">
      <ul className="v2-marquee v2-marquee--slow flex w-max gap-4 pr-4">
        {row(false)}
        {row(true)}
      </ul>
    </div>
  );
}

/* ---------------- Testimonial ---------------- */
export function Quote() {
  const t = testimonials[0];
  const initials = t.name.split(" ").slice(0, 2).map((n) => n[0]).join("");
  return (
    <figure className="relative grid gap-x-10 md:grid-cols-[5rem_minmax(0,1fr)] lg:grid-cols-[7rem_minmax(0,1fr)]">
      {/* A hanging quote mark, drawn in the light cut of the display face. */}
      <span aria-hidden className="pointer-events-none -mb-8 block select-none font-display text-[9rem] font-[200] leading-[0.75] text-accent md:-mb-0 md:text-right md:text-[12rem] lg:text-[15rem]">
        &ldquo;
      </span>
      <div>
        <blockquote>
          <LitQuote
            text={t.lead}
            className="max-w-[22ch] font-display text-[clamp(1.875rem,1.2rem+2.6vw,3.5rem)] font-[420] leading-[1.1] tracking-[-0.025em] [font-variation-settings:'wdth'_100,'opsz'_96]"
          />
          <p className="mt-8 max-w-[34rem] text-[1.0625rem] leading-[1.7] text-muted md:ml-[18%] md:mt-10 md:text-[1.125rem]">{t.rest}</p>
        </blockquote>
        <figcaption className="mt-8 flex items-center gap-4 border-t border-line pt-6 md:ml-[18%] md:max-w-[34rem]">
          <span aria-hidden className="flex size-12 shrink-0 items-center justify-center rounded-full bg-[#167A50] font-semibold text-white">{initials}</span>
          <span>
            <span className="block font-semibold">{t.name}</span>
            <span className="block text-[0.9375rem] text-muted">{t.title}</span>
            <span className="block text-[0.875rem] text-muted">{t.source}, {t.date}</span>
          </span>
        </figcaption>
      </div>
    </figure>
  );
}

/* ---------------- Experience ---------------- */
export function ExperienceRows() {
  return (
    <ol className="border-t border-line">
      {experience.map((e) => (
        <li key={`${e.company}-${e.period}`} className="group grid gap-1 border-b border-line py-6 transition-colors md:grid-cols-[1fr_1fr_14rem] md:items-baseline md:gap-8 md:py-7">
          <span className="font-display text-[clamp(1.375rem,1.1rem+1vw,2rem)] font-semibold leading-tight tracking-[-0.03em] transition-transform duration-500 ease-out-expo md:group-hover:translate-x-3">{e.company}</span>
          <span className="text-[1rem] text-muted">{e.role}</span>
          <span className="text-[0.9375rem] text-muted md:text-right">{e.period}</span>
        </li>
      ))}
    </ol>
  );
}

/* ---------------- Contact ---------------- */
export function Contact() {
  const linkedin = socials.find((s) => s.label === "LinkedIn");
  const headline = contactCta.headline.replace(/\*/g, "");
  return (
    <section aria-labelledby="contact-heading" className="relative overflow-hidden rounded-[2rem] bg-[#0a6fc7] px-6 py-16 text-white md:rounded-[2.75rem] md:px-14 md:py-24">
      <span aria-hidden className="absolute inset-0 opacity-20 [background-image:radial-gradient(rgba(255,255,255,0.9)_1px,transparent_1.5px)] [background-size:18px_18px]" />
      <Image src="/images/kelvin-ok.webp" alt="" width={418} height={414} sizes="16rem" className="v2-float pointer-events-none absolute -bottom-4 right-[4%] hidden w-[clamp(10rem,18vw,16rem)] md:block" />
      <div className="relative max-w-[52rem]">
        <h2 id="contact-heading" className="font-display text-[clamp(2.75rem,1.8rem+4.4vw,6rem)] font-[600] leading-[0.92] tracking-[-0.04em] [font-variation-settings:'wdth'_90,'opsz'_96]">
          {headline}
        </h2>
        <p className="mt-6 max-w-[34rem] text-[1.125rem] leading-relaxed text-white/90">{contactCta.body} {site.availability}</p>
        <div className="mt-10 flex flex-wrap gap-3">
          <Magnetic>
            <a href={`mailto:${site.email}`} className="v2-btn h-14 bg-white px-7 text-[1.0625rem] text-[#073f73]">
              <Mail aria-hidden className="size-5" /> Email me
            </a>
          </Magnetic>
          <Magnetic>
            <a href={`https://wa.me/${site.whatsapp}`} target="_blank" rel="noopener noreferrer" className="v2-btn h-14 bg-danfo px-7 text-[1.0625rem] text-ink">
              <MessageCircle aria-hidden className="size-5" /> WhatsApp<span className="sr-only"> (opens in a new tab)</span>
            </a>
          </Magnetic>
          {linkedin && (
            <Magnetic>
              <a href={linkedin.href} target="_blank" rel="noopener noreferrer" className="v2-btn h-14 border border-white/50 px-7 text-[1.0625rem] text-white">
                <Briefcase aria-hidden className="size-5" /> LinkedIn<span className="sr-only"> (opens in a new tab)</span>
              </a>
            </Magnetic>
          )}
          <Magnetic>
            <a href={site.resume.href} download={site.resume.filename} className="v2-btn h-14 border border-white/50 px-7 text-[1.0625rem] text-white">
              <Download aria-hidden className="size-5" /> Resume
            </a>
          </Magnetic>
        </div>
        <p className="mt-8 text-[0.9375rem] text-white/90">{site.email}</p>
      </div>
    </section>
  );
}
