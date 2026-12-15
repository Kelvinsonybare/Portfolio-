import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";
import { ArrowDown, ArrowUpRight, Download, Mail, MessageCircle, Search, Users, LayoutTemplate, PenTool, MousePointerClick, CodeXml } from "lucide-react";
import { contactCta, experience, home, site, testimonials } from "@/content/site";
import { getProjectBySlug } from "@/lib/projects";
import { KsMark } from "@/components/brand/KsMark";
import { Accordion } from "@/components/home/Interactive";
import { cn } from "@/lib/utils";

/* ---------------- Status strip ---------------- */
export function StatusStrip() {
  return (
    <div className="hair tiny grid-cols-[3rem_1fr_auto] text-muted md:grid-cols-[3rem_14rem_1fr_auto]">
      <span className="px-3 py-3">01</span>
      <span className="hidden px-4 py-3 md:block">Portfolio — 2026</span>
      <span className="truncate px-4 py-3">Product design · Brand · Web · Mobile</span>
      <span className="flex items-center gap-2 px-4 py-3 text-fg">
        <span aria-hidden className="relative flex size-2">
          <span className="absolute inset-0 animate-ping rounded-full bg-[#22c55e] opacity-60 motion-reduce:animate-none" />
          <span className="relative size-2 rounded-full bg-[#22c55e]" />
        </span>
        Open to work
      </span>
    </div>
  );
}

/* ---------------- "$ Section" header row ---------------- */
export function BentoHead({ id, title, note, action }: { id: string; title: string; note?: ReactNode; action?: ReactNode }) {
  return (
    <div className="hair grid-cols-[3rem_minmax(0,1fr)] md:grid-cols-[3rem_minmax(0,20rem)_minmax(0,1fr)_auto]">
      <span aria-hidden className="flex items-center px-3 font-mono text-[0.8125rem] text-muted">$</span>
      <h2 id={id} className="px-4 py-4 text-[1.125rem] font-semibold tracking-tight md:py-5 md:text-[1.25rem]">{title}</h2>
      {note && <p className="col-span-2 flex items-center px-4 py-3 text-[0.875rem] text-muted md:col-span-1 md:py-5">{note}</p>}
      {action ? <div className="col-span-2 flex items-center px-4 py-3 md:col-span-1">{action}</div> : <span className="hidden md:block" />}
    </div>
  );
}

function Corner({ className, children }: { className: string; children: ReactNode }) {
  return <span className={cn("tiny absolute text-muted", className)}>{children}</span>;
}

/* ---------------- Hero, left column ---------------- */
export function HeroMark() {
  return (
    <div className="dotgrid relative min-h-[31rem] overflow-hidden sm:min-h-[28rem] md:min-h-[28rem] md:flex-1">
      <Corner className="left-4 top-4">Fig. 01</Corner>
      <Corner className="right-4 top-4">Sonybare</Corner>
      <Corner className="bottom-4 left-4 text-fg">Kelvin Sonybare</Corner>
      <Corner className="bottom-4 right-4">Product designer</Corner>
      <span aria-hidden className="halftone absolute inset-x-[8%] top-[4%] h-[66%]" />
      <div className="absolute inset-x-0 top-[9%] flex justify-center sm:top-[8%] md:justify-end md:pr-[9%]">
        <div className="bob relative w-[min(15rem,62%)] sm:w-[min(16rem,48%)] md:w-[min(17rem,58%)]">
          <Image
            src="/images/kelvin-avatar.webp"
            alt="Kelvin's avatar: a smiling bearded man in blue glasses and silver headphones."
            width={817}
            height={900}
            priority
            sizes="(min-width:768px) 17rem, 62vw"
            className="h-auto w-full drop-shadow-[0_24px_40px_rgba(0,0,0,0.45)]"
          />
          <span aria-hidden className="absolute -right-[6%] -top-[3%] rotate-[8deg] rounded-full bg-bg md:-left-[38%] md:right-auto md:top-[14%] md:-rotate-[10deg] md:bg-transparent border-2 border-accent px-3 py-1 font-serif text-[1.25rem] italic leading-none text-accent">
            that&apos;s me!
          </span>
        </div>
      </div>
      <div className="absolute bottom-12 left-4 flex max-w-[17rem] flex-col items-start gap-1.5 sm:left-8">
        <p className="rounded-2xl rounded-bl-md bg-accent px-3.5 py-2 text-[0.875rem] font-medium text-accent-fg">Hey, I&apos;m Kelvin</p>
        <p className="rounded-2xl rounded-bl-md bg-accent px-3.5 py-2 text-[0.875rem] leading-snug text-accent-fg">
          I design products people trust, and build them too.
        </p>
        <Link href="/about" className="group inline-flex items-center gap-1 rounded-2xl rounded-tl-md bg-fg px-3.5 py-2 text-[0.875rem] font-medium text-bg">
          Learn more about me
          <ArrowUpRight aria-hidden className="size-3.5 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
        </Link>
      </div>
    </div>
  );
}

export function HeroIntro() {
  return (
    <div className="border-t border-line p-5 md:p-7">
      <p className="text-[0.9375rem] text-muted">
        I&apos;m <span className="font-medium text-accent">Kelvin</span>, a {site.role} in Lagos.
      </p>
      <h1 className="mt-3 text-[clamp(1.75rem,1.2rem+1.8vw,2.5rem)] font-semibold leading-[1.08] tracking-[-0.035em]">
        Designing products people <span className="grad-word">trust</span>, and building them in code.
      </h1>
      <p className="mt-4 max-w-[34rem] text-[0.9375rem] leading-relaxed text-muted">{home.hero.intro.replace(/^Hi, I'm Kelvin, a Product Designer and Design Engineer in Lagos\. /, "")}</p>
      <div className="mt-6 flex flex-wrap gap-2">
        <a href="#work" className="inline-flex h-11 items-center gap-2 rounded-full bg-fg px-5 text-[0.9375rem] font-medium text-bg transition-transform hover:scale-[1.03]">
          See the work <ArrowDown aria-hidden className="size-4" />
        </a>
        <a href={site.resume.href} download={site.resume.filename} className="inline-flex h-11 items-center gap-2 rounded-full border border-line-strong px-5 text-[0.9375rem] font-medium transition-colors hover:bg-surface">
          Resume <Download aria-hidden className="size-4" />
        </a>
      </div>
    </div>
  );
}

/* ---------------- How I work ---------------- */
const TRIO = [
  { src: "/images/kelvin-thumbs.webp", alt: "Kelvin's avatar giving two thumbs up." },
  { src: "/images/kelvin-ok.webp", alt: "Kelvin's avatar winking with an OK hand." },
  { src: "/images/kelvin-laptop.webp", alt: "Kelvin's avatar working on a laptop." },
];
const STEP_ICONS = [Search, Users, LayoutTemplate, PenTool, MousePointerClick, CodeXml];

export function HowIWork() {
  const w = home.whyMe;
  return (
    <section aria-labelledby="how-heading">
      <BentoHead id="how-heading" title="How I work" note="Six steps, from the first question to working code." />
      <div className="hair md:grid-cols-2">
        <div className="relative min-h-[22rem] overflow-hidden bg-[linear-gradient(180deg,#0A6FC7,#5fb4f5)] md:min-h-[28rem]">
          <span aria-hidden className="absolute inset-0 opacity-30 [background-image:radial-gradient(rgba(255,255,255,0.7)_1px,transparent_1.4px)] [background-size:14px_14px]" />
          <div className="absolute inset-0 flex items-center justify-center">
            {TRIO.map((t, i) => (
              <span
                key={t.src}
                className={cn(
                  "relative -mx-[3%] block aspect-square overflow-hidden rounded-full border border-white/50 bg-white/15 shadow-[0_20px_40px_-18px_rgba(3,30,60,0.7)] backdrop-blur-sm transition-transform duration-500 ease-out-expo hover:-translate-y-2",
                  i === 1 ? "z-10 w-[38%] max-w-[13rem]" : "w-[30%] max-w-[10rem]",
                )}
              >
                <Image src={t.src} alt={t.alt} width={418} height={414} sizes="(min-width:768px) 13rem, 38vw" className="absolute inset-x-0 bottom-0 h-[96%] w-full object-cover object-top" />
              </span>
            ))}
          </div>
          <span aria-hidden className="absolute right-[7%] top-[12%] rotate-[8deg] rounded-full border-2 border-white px-3 py-1 font-serif text-[1.25rem] italic leading-none text-white">
            Hire me!
          </span>
        </div>
        <div className="flex flex-col justify-center gap-6 p-6 md:p-10">
          <p className="tiny text-muted">Why me</p>
          <p className="text-[clamp(1.375rem,1.1rem+1vw,2rem)] font-semibold leading-[1.15] tracking-[-0.03em]">{w.statement}</p>
          <dl className="grid grid-cols-3 gap-px overflow-hidden rounded-xl border border-line bg-line">
            {w.stats.map((s) => (
              <div key={s.label} className="bg-bg p-3 md:p-4">
                <dt className="sr-only">{s.label}</dt>
                <dd className="text-[1.5rem] font-semibold tracking-tight md:text-[2rem]">{s.value}</dd>
                <dd className="mt-1 text-[0.75rem] leading-snug text-muted md:text-[0.8125rem]">{s.label}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
      <ol className="hair sm:grid-cols-2 lg:grid-cols-6">
        {home.process.map((p, i) => {
          const Icon = STEP_ICONS[i] ?? Search;
          return (
            <li key={p.chip} className="group p-5 md:p-6">
              <span aria-hidden className="flex size-11 items-center justify-center rounded-xl bg-surface text-accent transition-transform duration-500 ease-out-expo group-hover:-rotate-6 group-hover:scale-110">
                <Icon className="size-5" />
              </span>
              <p className="mt-6 font-mono text-[0.75rem] text-muted">{String(i + 1).padStart(2, "0")}</p>
              <h3 className="mt-1 text-[1.125rem] font-semibold tracking-tight">{p.chip}</h3>
              <p className="mt-2 text-[0.875rem] leading-relaxed text-muted">{p.text}</p>
            </li>
          );
        })}
      </ol>
    </section>
  );
}

/* ---------------- Services ---------------- */
const STICKERS = ["#bef264", "#7dd3fc", "#f9a8d4", "#fcd34d"];
const STICKER_TILT = ["-4deg", "3deg", "-2deg", "4deg"];

export function ServicesCells() {
  return (
    <section aria-labelledby="services-heading">
      <BentoHead id="services-heading" title="What I do" note="Four things I'm hired for, often all on the same project." />
      <ul className="hair sm:grid-cols-2 lg:grid-cols-4">
        {home.services.map((s, i) => (
          <li key={s.title} className="relative flex flex-col p-5 md:p-6">
            <span className="font-mono text-[0.75rem] text-muted">{String(i + 1).padStart(2, "0")}</span>
            <span
              className="sticker absolute right-4 top-4 text-[#111]"
              style={{ background: STICKERS[i], transform: `rotate(${STICKER_TILT[i]})` }}
            >
              {s.tags[0]}
            </span>
            <h3 className="mt-14 text-[1.25rem] font-semibold tracking-tight">{s.title}</h3>
            <p className="mt-2 text-[0.875rem] leading-relaxed text-muted">{s.body}</p>
            <ul className="mt-5 flex flex-wrap gap-1.5">
              {s.tags.slice(1).map((t) => (
                <li key={t} className="rounded-md border border-line px-2 py-1 text-[0.75rem] text-muted">{t}</li>
              ))}
            </ul>
          </li>
        ))}
      </ul>
    </section>
  );
}

/* ---------------- Brand identities ---------------- */
export function IdentityCells() {
  const items = home.identities.map((s) => getProjectBySlug(s)).filter((p): p is NonNullable<typeof p> => !!p && !!p.cover);
  return (
    <section aria-labelledby="ids-heading">
      <BentoHead
        id="ids-heading"
        title="Brand identities"
        note="Logos, colour, type and guidelines for companies across food, trade, tech and finance."
        action={<Link href="/work" className="inline-flex items-center gap-1 text-[0.875rem] font-medium link-underline">All projects <ArrowUpRight aria-hidden className="size-3.5" /></Link>}
      />
      <ul className="hair grid-cols-2 lg:grid-cols-3">
        {items.map((p) => (
          <li key={p.slug}>
            <Link href={`/work/${p.slug}`} className="group relative block aspect-[16/10] overflow-hidden">
              <Image src={p.cover!.src} alt="" fill sizes="(min-width:1024px) 29rem, 50vw" className="object-cover transition-transform duration-1000 ease-out-expo group-hover:scale-[1.05]" />
              <span className="absolute inset-x-0 bottom-0 flex items-center justify-between gap-2 bg-gradient-to-t from-black/75 to-transparent px-3 pb-2.5 pt-10 text-white md:px-4 md:pb-3">
                <span className="min-w-0 truncate text-[0.8125rem] font-medium md:text-[0.9375rem]">{p.title}</span>
                <ArrowUpRight aria-hidden className="size-4 shrink-0 opacity-70 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:opacity-100" />
              </span>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}

/* ---------------- Beyond the canvas ---------------- */
export function BuiltRows() {
  return (
    <section aria-labelledby="built-heading">
      <BentoHead id="built-heading" title="Beyond the canvas" note="Working products I designed and then built in code, so real people can use them." />
      <div className="hair tiny hidden grid-cols-[3rem_14rem_1fr_12rem_3.5rem] text-muted md:grid">
        <span className="px-3 py-2.5">No.</span>
        <span className="px-4 py-2.5">Product</span>
        <span className="px-4 py-2.5">What it is</span>
        <span className="px-4 py-2.5">Type</span>
        <span />
      </div>
      <ol>
        {home.built.map((b, i) => {
          const p = getProjectBySlug(b.slug);
          if (!p) return null;
          return (
            <li key={b.slug} className="border-b border-line">
              <Link href={`/work/${p.slug}`} className="group grid grid-cols-[3rem_1fr_auto] transition-colors hover:bg-surface/60 md:grid-cols-[3rem_14rem_1fr_12rem_3.5rem]">
                <span className="px-3 py-4 font-mono text-[0.8125rem] text-muted md:py-5">{String(i + 1).padStart(2, "0")}</span>
                <span className="px-4 py-4 font-semibold tracking-tight md:py-5">{p.title}</span>
                <span className="col-span-3 px-4 pb-4 pl-[3.75rem] text-[0.875rem] leading-relaxed text-muted md:col-span-1 md:py-5 md:pl-4">{b.note}</span>
                <span className="col-start-3 row-start-1 px-4 py-4 text-right md:col-start-4 md:py-5 md:text-left">
                  <span className="block text-[0.8125rem] font-medium">{b.type}</span>
                  <span className="block text-[0.75rem] text-muted">{b.stackNote}</span>
                </span>
                <span aria-hidden className="hidden items-center justify-center text-muted transition-colors group-hover:text-accent md:flex">
                  <ArrowUpRight className="size-4" />
                </span>
              </Link>
            </li>
          );
        })}
      </ol>
    </section>
  );
}

/* ---------------- Experience ---------------- */
export function ExperienceRows() {
  return (
    <section aria-labelledby="exp-heading">
      <BentoHead
        id="exp-heading"
        title="Experience"
        note="From design intern at CcHub to Creative Lead at Activedge Technologies."
        action={
          <a href={site.resume.href} download={site.resume.filename} className="inline-flex items-center gap-1.5 text-[0.875rem] font-medium link-underline">
            Download resume <Download aria-hidden className="size-3.5" />
          </a>
        }
      />
      <ol>
        {experience.map((e, i) => (
          <li key={`${e.company}-${e.period}`} className="grid grid-cols-[3rem_1fr] border-b border-line md:grid-cols-[3rem_14rem_1fr_minmax(0,1fr)]">
            <span className="px-3 py-4 font-mono text-[0.8125rem] text-muted">{String(i + 1).padStart(2, "0")}</span>
            <span className="px-4 pt-4 text-[0.8125rem] text-muted md:py-4">{e.period}</span>
            <span className="col-start-2 px-4 pt-1 font-semibold tracking-tight md:col-start-3 md:py-4">{e.company}</span>
            <span className="col-start-2 px-4 pb-4 text-[0.875rem] text-muted md:col-start-4 md:py-4">{e.role}</span>
          </li>
        ))}
      </ol>
    </section>
  );
}

/* ---------------- Testimonial ---------------- */
export function TestimonialCell() {
  const t = testimonials[0];
  return (
    <section aria-labelledby="words-heading">
      <BentoHead id="words-heading" title="Testimonial" note="Kind words from people I've worked with, quoted exactly as written." />
      <figure className="hair md:grid-cols-[1fr_20rem]">
        <blockquote className="p-6 md:p-10">
          <p className="tiny text-muted">01 / 01</p>
          <p className="mt-5 text-[clamp(1.375rem,1.05rem+1.2vw,2.25rem)] font-semibold leading-[1.18] tracking-[-0.03em]">
            &ldquo;{t.lead}
          </p>
          <p className="mt-5 max-w-[46rem] text-[0.9375rem] leading-relaxed text-muted">{t.rest}&rdquo;</p>
        </blockquote>
        <figcaption className="flex flex-col justify-between gap-6 p-6 md:p-8">
          <span aria-hidden className="flex size-14 items-center justify-center rounded-full bg-[#167A50] text-[1rem] font-semibold text-white">
            {t.name.split(" ").slice(0, 2).map((n) => n[0]).join("")}
          </span>
          <span>
            <span className="block font-semibold">{t.name}</span>
            <span className="mt-0.5 block text-[0.875rem] text-muted">{t.title}</span>
            <span className="mt-4 block text-[0.75rem] text-muted">{`${t.source} · ${t.date}`}</span>
          </span>
        </figcaption>
      </figure>
    </section>
  );
}

/* ---------------- FAQ ---------------- */
export function FaqCell() {
  return (
    <section aria-labelledby="faq-heading">
      <BentoHead
        id="faq-heading"
        title="Questions, answered"
        note={
          <>
            Can&apos;t find it?&nbsp;
            <a href={`mailto:${site.email}`} className="text-fg underline underline-offset-4">Send me a message</a>.
          </>
        }
      />
      <div className="border-b border-line px-4 md:px-10 [&>div]:border-t-0">
        <Accordion items={home.faq.map((f) => ({ title: f.q, body: f.a }))} />
      </div>
    </section>
  );
}

/* ---------------- Call to action on the drafting grid ---------------- */
export function CtaCell() {
  const headline = contactCta.headline.replace(/\*/g, "");
  return (
    <section aria-labelledby="cta-heading" className="blueprint relative overflow-hidden border-b border-line px-5 py-20 text-white md:py-28">
      <span className="sticker float-a absolute left-[6%] top-[14%] hidden bg-[#bef264] text-[#111] sm:inline-flex" style={{ ["--r" as string]: "-6deg" }}>Say hello 👋</span>
      <span className="sticker float-b absolute right-[7%] top-[18%] hidden bg-[#7dd3fc] text-[#111] sm:inline-flex" style={{ ["--r" as string]: "5deg" }}>Open to roles</span>
      <span className="sticker float-c absolute bottom-[16%] left-[10%] hidden bg-[#f9a8d4] text-[#111] md:inline-flex" style={{ ["--r" as string]: "4deg" }}>Selected freelance</span>
      <span className="sticker float-a absolute bottom-[14%] right-[9%] hidden bg-[#fcd34d] text-[#111] md:inline-flex" style={{ ["--r" as string]: "-3deg" }}>{site.location}</span>
      <div className="relative mx-auto flex max-w-[44rem] flex-col items-center text-center">
        <Image src="/images/kelvin-avatar.webp" alt="" width={817} height={900} sizes="6rem" className="h-auto w-24 drop-shadow-[0_16px_28px_rgba(0,0,0,0.4)]" />
        <h2 id="cta-heading" className="mt-6 text-[clamp(2.25rem,1.4rem+3.6vw,4.5rem)] font-semibold leading-[1.02] tracking-[-0.045em]">{headline}</h2>
        <p className="mt-5 max-w-[34rem] text-[1rem] leading-relaxed text-white/80">{contactCta.body}</p>
        <div className="mt-8 flex flex-wrap justify-center gap-2">
          <a href={`mailto:${site.email}`} className="inline-flex h-12 items-center gap-2 rounded-full bg-white px-6 font-medium text-[#062038] transition-transform hover:scale-[1.03]">
            <Mail aria-hidden className="size-4" /> {site.email}
          </a>
          <a href={`https://wa.me/${site.whatsapp}`} target="_blank" rel="noopener noreferrer" className="inline-flex h-12 items-center gap-2 rounded-full border border-white/40 px-6 font-medium transition-colors hover:bg-white/10">
            <MessageCircle aria-hidden className="size-4" /> WhatsApp<span className="sr-only"> (opens in a new tab)</span>
          </a>
        </div>
      </div>
    </section>
  );
}

