import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Mail, MessageCircle, Briefcase, Download } from "lucide-react";
import { about, experience, home, site, socials, testimonials } from "@/content/site";
import { getProjectBySlug } from "@/lib/projects";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHead, PillLink } from "./SectionHead";
import { Accordion, LitProcess } from "./Interactive";

const PILLS = ["#1D5FC2", "#167A50", "#A8327C", "#5B3FD6", "#8A6200", "#B42F33"];
const DOTS = { blue: "#2F80ED", green: "#22A06B", pink: "#D6409F", violet: "#7C5CFF", amber: "#E0A100", red: "#E5484D" };

/* ---------------- Why me ---------------- */
export function WhyMe() {
  const w = home.whyMe;
  return (
    <section aria-labelledby="why-heading" className="container-page">
      <Reveal className="grid overflow-hidden rounded-[2rem] bg-card card-shadow md:grid-cols-12">
        <div className="relative flex items-end justify-center overflow-hidden bg-[#E8EEF9] px-8 pt-12 md:col-span-5 dark:bg-[#1b2333]">
          <p className="dot-label absolute left-6 top-6" style={{ "--dot": DOTS.red } as React.CSSProperties}>
            Why me?
          </p>
          <div className="relative w-[58%] max-w-[17rem] translate-y-8 rounded-t-[2.2rem] bg-[#111] px-2 pt-2 shadow-[0_30px_60px_-24px_rgb(0_0_0/0.55)]">
            <div className="relative aspect-[390/844] overflow-hidden rounded-t-[1.8rem] bg-white">
              <Image src={w.image.src} alt={w.image.alt} fill sizes="280px" className="object-cover object-top" />
            </div>
          </div>
        </div>
        <div className="relative flex flex-col justify-center gap-8 p-8 md:col-span-7 md:p-14">
          <h2 id="why-heading" className="text-[clamp(1.375rem,1.1rem+1vw,2rem)] font-medium leading-[1.3] tracking-[-0.02em] text-fg/90">
            {w.statement}
          </h2>
          <dl className="grid grid-cols-3 gap-4 border-y border-line py-6">
            {w.stats.map((s) => (
              <div key={s.label}>
                <dt className="sr-only">{s.label}</dt>
                <dd className="text-[1.75rem] font-medium tracking-tight md:text-[2.25rem]">{s.value}</dd>
                <dd className="mt-1 text-[0.8125rem] leading-snug text-muted">{s.label}</dd>
              </div>
            ))}
          </dl>
          <div className="flex flex-wrap items-center gap-3">
            <PillLink href={site.resume.href} download={site.resume.filename}>View my résumé</PillLink>
            <Link href="/about" className="inline-flex h-11 items-center rounded-full px-4 text-[0.9375rem] text-fg link-underline">
              More about me
            </Link>
          </div>
          <ul aria-label="What I bring" className="flex flex-wrap gap-2">
            {about.expertise.map((e, i) => (
              <li
                key={e}
                className="bob rounded-full px-3.5 py-1.5 text-[0.8125rem] font-medium text-white"
                style={{ background: PILLS[i % 6], rotate: `${[-3, 2, -1, 3, -2, 1, -3, 2][i % 8]}deg`, "--bob-dur": `${5 + (i % 4)}s` } as React.CSSProperties}
              >
                {e}
              </li>
            ))}
          </ul>
        </div>
      </Reveal>
    </section>
  );
}

/* ---------------- Brand identities ---------------- */
export function Identities() {
  const items = home.identities.map((s) => getProjectBySlug(s)).filter((p): p is NonNullable<typeof p> => !!p && !!p.cover);
  return (
    <section aria-labelledby="ids-heading" className="container-page">
      <SectionHead
        id="ids-heading"
        eyebrow="Brand identity"
        dot={DOTS.green}
        title="Identities with a reason behind every mark"
        note="Logos, colour, type and guidelines for companies across food, trade, tech and finance, then carried into print, merch and the web."
        action={<PillLink href="/work">All projects</PillLink>}
      />
      <ul className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {items.map((p) => (
          <li key={p.slug}>
            <Link href={`/work/${p.slug}`} className="group block h-full rounded-[1.6rem] bg-card p-3 card-shadow transition-transform duration-500 ease-out-expo hover:-translate-y-1">
              <span className="block px-2 pb-3 pt-1 text-[0.8125rem] text-muted">{p.categories[0]}</span>
              <span className="relative block aspect-[16/10] overflow-hidden rounded-[1.1rem] bg-surface">
                <Image src={p.cover!.src} alt={p.cover!.alt} fill sizes="(min-width:1024px) 29vw, (min-width:640px) 50vw, 100vw" className="object-cover transition-transform duration-1000 ease-out-expo group-hover:scale-[1.04]" />
              </span>
              <span className="flex items-center justify-between gap-3 px-2 pb-1 pt-3.5">
                <span className="min-w-0 truncate text-[0.9375rem]">
                  <span className="font-medium">{p.title}</span>
                  {p.subtitle && <span className="text-muted"> · {p.subtitle}</span>}
                </span>
                <ArrowUpRight aria-hidden className="size-4 shrink-0 text-muted transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-fg" />
              </span>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}

/* ---------------- Services ---------------- */
export function Services() {
  return (
    <section aria-labelledby="services-heading" className="container-page">
      <SectionHead
        id="services-heading"
        eyebrow="What I do"
        dot={DOTS.pink}
        title="Where I can help"
        note="I work with founders, product teams and companies to turn ideas into products people trust, and to make existing ones clearer and easier to use."
        action={<PillLink href="/contact">Start a conversation</PillLink>}
      />
      <Accordion
        numbered
        items={home.services.map((s) => ({
          title: s.title,
          body: s.body,
          aside: (
            <ul className="flex flex-wrap content-start gap-2">
              {s.tags.map((t) => (
                <li key={t} className="rounded-full bg-card px-3.5 py-1.5 text-[0.8125rem] text-fg card-shadow">
                  {t}
                </li>
              ))}
            </ul>
          ),
        }))}
      />
    </section>
  );
}

/* ---------------- Process ---------------- */
export function Process() {
  return (
    <section aria-labelledby="process-heading" className="container-page">
      <SectionHead
        id="process-heading"
        eyebrow="My process"
        dot={DOTS.green}
        title="How I work"
        note="A clear, collaborative process that keeps everyone in the loop from the first conversation to launch day."
      />
      <Reveal className="rounded-[2rem] bg-card p-7 card-shadow md:p-14">
        <LitProcess parts={home.process} colors={[DOTS.blue, DOTS.violet, DOTS.amber, DOTS.pink, DOTS.green, DOTS.red]} inks={["#1D5FC2", "#5B3FD6", "#7A5600", "#A8327C", "#0F6343", "#B42F33"]} />
        <div className="mt-10 flex flex-wrap justify-between gap-3 border-t border-line pt-5 text-[0.8125rem] text-muted">
          <span>First conversation → launch</span>
          <span>Six steps, one team</span>
        </div>
      </Reveal>
    </section>
  );
}

/* ---------------- Tools orbit ---------------- */
export function ToolsOrbit() {
  const tools = about.tools;
  const inner = tools.slice(0, 5);
  const outer = tools.slice(5);
  const ring = (list: readonly string[], rx: number, ry: number) =>
    list.map((t, i) => {
      const a = (i / list.length) * Math.PI * 2;
      return { t, x: 50 + rx * Math.cos(a), y: 50 + ry * Math.sin(a) };
    });
  return (
    <section aria-labelledby="tools-heading" className="container-page">
      <div className="relative overflow-hidden rounded-[2rem] bg-card card-shadow">
        <div className="relative mx-auto aspect-[4/5] max-w-[68rem] sm:aspect-[16/10] md:aspect-[16/8.5]">
          <svg aria-hidden className="absolute inset-0 size-full" viewBox="0 0 100 100" preserveAspectRatio="none">
            <ellipse cx="50" cy="50" rx="33" ry="30" fill="none" stroke="var(--line-strong)" strokeWidth=".25" strokeDasharray="1 1.2" vectorEffect="non-scaling-stroke" />
            <ellipse cx="50" cy="50" rx="46" ry="43" fill="none" stroke="var(--line-strong)" strokeWidth=".25" strokeDasharray="1 1.2" vectorEffect="non-scaling-stroke" />
          </svg>
          {[{ list: ring(inner, 33, 30), dur: "70s", rev: false }, { list: ring(outer, 46, 43), dur: "95s", rev: true }].map((r, k) => (
            <div key={k} aria-hidden className={`orbit absolute inset-0 ${r.rev ? "orbit--rev" : ""}`} style={{ "--orbit-dur": r.dur } as React.CSSProperties}>
              {r.list.map(({ t, x, y }) => (
                <div key={t} className="absolute" style={{ left: `${x}%`, top: `${y}%`, transform: "translate(-50%,-50%)" }}>
                  <span className="block whitespace-nowrap rounded-full border border-line bg-bg px-3 py-1.5 text-[0.75rem] font-medium text-fg shadow-[0_8px_18px_-12px_rgb(0_0_0/0.35)] md:px-3.5 md:text-[0.8125rem]">{t}</span>
                </div>
              ))}
            </div>
          ))}
          <div className="absolute inset-0 flex flex-col items-center justify-center px-10 text-center">
            <p className="dot-label" style={{ "--dot": DOTS.blue } as React.CSSProperties}>My tools</p>
            <h2 id="tools-heading" className="mt-3 max-w-[15rem] text-[clamp(1.125rem,0.95rem+1vw,1.75rem)] font-medium leading-tight tracking-[-0.02em] md:max-w-[22rem]">
              The tools behind how I think, design and build.
            </h2>
            <p className="sr-only">{`Tools: ${tools.join(", ")}.`}</p>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ---------------- Beyond the canvas ---------------- */
export function Built() {
  return (
    <section aria-labelledby="built-heading" className="container-page">
      <SectionHead
        id="built-heading"
        eyebrow="Things I've built"
        dot={DOTS.red}
        title="Beyond the canvas"
        note="I don't stop at the mockup. These are working products I designed and then built in code, so real people can use them."
      />
      <ol className="border-t border-line">
        {home.built.map((b, i) => {
          const p = getProjectBySlug(b.slug);
          if (!p) return null;
          return (
            <li key={b.slug} className="border-b border-line">
              <Link href={`/work/${p.slug}`} className="group grid grid-cols-[2.5rem_1fr_auto] items-start gap-x-4 gap-y-2 py-6 md:grid-cols-[3rem_14rem_1fr_11rem_2.75rem] md:items-center md:gap-6">
                <span className="font-mono text-[0.8125rem] text-muted">{String(i + 1).padStart(2, "0")}</span>
                <span className="text-[1.125rem] font-medium tracking-tight">{p.title}</span>
                <span className="col-span-3 col-start-2 row-start-2 text-[0.9375rem] leading-relaxed text-muted md:col-span-1 md:col-start-3 md:row-start-1">{b.note}</span>
                <span className="col-start-3 row-start-1 text-right md:col-start-4">
                  <span className="block text-[0.875rem] font-medium">{b.type}</span>
                  <span className="block text-[0.75rem] text-muted">{b.stackNote}</span>
                </span>
                <span aria-hidden className="hidden size-10 items-center justify-center rounded-full bg-card card-shadow transition-colors group-hover:bg-accent group-hover:text-accent-fg md:flex">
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
export function ExperienceList() {
  return (
    <section aria-labelledby="exp-heading" className="container-page">
      <SectionHead
        id="exp-heading"
        eyebrow="Experience"
        dot={DOTS.amber}
        title="Six years of shipping"
        note="From design intern at CcHub to Creative Lead at Activedge Technologies, leading product design and a team of designers."
        action={<PillLink href={site.resume.href} download={site.resume.filename}>Download resume</PillLink>}
      />
      <ol className="grid grid-cols-1 gap-3">
        {experience.map((e) => (
          <li key={`${e.company}-${e.period}`} className="grid gap-1 rounded-[1.25rem] bg-card px-6 py-5 card-shadow md:grid-cols-[12rem_1fr_auto] md:items-center md:gap-8">
            <span className="text-[0.8125rem] text-muted">{e.period}</span>
            <span>
              <span className="block font-medium">{e.company}</span>
              <span className="block text-[0.875rem] text-muted">{e.role}</span>
            </span>
          </li>
        ))}
      </ol>
    </section>
  );
}

/* ---------------- Testimonial, as a message thread ---------------- */
export function ChatTestimonial() {
  const t = testimonials[0];
  const initials = t.name.split(" ").slice(0, 2).map((n) => n[0]).join("");
  return (
    <section aria-labelledby="words-heading" className="container-page">
      <SectionHead
        id="words-heading"
        eyebrow="Testimonials"
        dot={DOTS.blue}
        title="What people say"
        note="Kind words from people I've worked with, quoted exactly as written."
      />
      <Reveal className="grid overflow-hidden rounded-[2rem] bg-card card-shadow md:grid-cols-[18rem_1fr]">
        <div className="hidden border-r border-line p-4 md:block">
          <p className="px-2 pb-3 pt-1 font-medium">Messages</p>
          <div className="flex items-center gap-3 rounded-xl bg-bg p-3">
            <span aria-hidden className="flex size-10 shrink-0 items-center justify-center rounded-full bg-[#167A50] text-[0.8125rem] font-semibold text-white">{initials}</span>
            <span className="min-w-0">
              <span className="flex justify-between gap-2 text-[0.875rem] font-medium"><span className="truncate">{t.name.split(",")[0]}</span><span className="text-[0.75rem] font-normal text-muted">ActivEdge</span></span>
              <span className="block truncate text-[0.8125rem] text-muted">{t.lead}</span>
            </span>
          </div>
        </div>
        <div className="flex min-h-[26rem] flex-col">
          <div className="flex items-center gap-3 border-b border-line px-6 py-4">
            <span aria-hidden className="flex size-10 items-center justify-center rounded-full bg-[#167A50] text-[0.8125rem] font-semibold text-white">{initials}</span>
            <span>
              <span className="block font-medium">{t.name}</span>
              <span className="block text-[0.8125rem] text-muted">{t.title}</span>
            </span>
          </div>
          <div className="flex flex-1 flex-col justify-end gap-3 p-6 md:p-8">
            <p className="mx-auto rounded-full bg-bg px-3 py-1 text-[0.75rem] text-muted">{`${t.source} · ${t.date}`}</p>
            <blockquote className="max-w-[40rem] rounded-[1.4rem] rounded-bl-md bg-surface px-5 py-4 text-[0.9375rem] leading-relaxed md:text-[1rem]">
              <p className="font-medium">{t.lead}</p>
              <p className="mt-2 text-fg/85">{t.rest}</p>
            </blockquote>
            <p className="text-[0.75rem] text-muted">{t.relationship}</p>
          </div>
        </div>
      </Reveal>
    </section>
  );
}

/* ---------------- FAQ ---------------- */
export function Faq() {
  return (
    <section aria-labelledby="faq-heading" className="container-page">
      <SectionHead
        id="faq-heading"
        eyebrow="FAQ"
        dot={DOTS.violet}
        title="Questions, answered"
        note={
          <>
            Can&apos;t find what you&apos;re looking for?{" "}
            <a href={`mailto:${site.email}`} className="text-fg underline underline-offset-4">Send me a message</a> and I&apos;ll get back to you.
          </>
        }
      />
      <Accordion items={home.faq.map((f) => ({ title: f.q, body: f.a }))} />
    </section>
  );
}

/* ---------------- Contact ---------------- */
export function HomeContact() {
  const linkedin = socials.find((s) => s.label === "LinkedIn");
  return (
    <section aria-labelledby="hello-heading" className="container-page pb-24 md:pb-32">
      <Reveal className="relative overflow-hidden rounded-[2rem] bg-fg px-7 py-14 text-bg md:px-14 md:py-20">
        <p className="dot-label !text-bg/60" style={{ "--dot": "var(--accent)" } as React.CSSProperties}>{site.availability}</p>
        <h2 id="hello-heading" className="mt-5 max-w-3xl text-[clamp(2.25rem,1.4rem+3.6vw,4.5rem)] font-medium leading-[1.02] tracking-[-0.04em]">
          Have a good problem to solve?
        </h2>
        <div className="mt-10 flex flex-wrap gap-3">
          <a href={`mailto:${site.email}`} className="inline-flex h-12 items-center gap-2 rounded-full bg-accent px-6 font-medium text-accent-fg transition-transform hover:scale-[1.03]">
            <Mail aria-hidden className="size-4" /> {site.email}
          </a>
          <a href={`https://wa.me/${site.whatsapp}`} target="_blank" rel="noopener noreferrer" className="inline-flex h-12 items-center gap-2 rounded-full bg-bg/10 px-6 font-medium transition-colors hover:bg-bg/20">
            <MessageCircle aria-hidden className="size-4" /> WhatsApp<span className="sr-only"> (opens in a new tab)</span>
          </a>
          {linkedin && (
            <a href={linkedin.href} target="_blank" rel="noopener noreferrer" className="inline-flex h-12 items-center gap-2 rounded-full bg-bg/10 px-6 font-medium transition-colors hover:bg-bg/20">
              <Briefcase aria-hidden className="size-4" /> LinkedIn<span className="sr-only"> (opens in a new tab)</span>
            </a>
          )}
          <a href={site.resume.href} download={site.resume.filename} className="inline-flex h-12 items-center gap-2 rounded-full bg-bg/10 px-6 font-medium transition-colors hover:bg-bg/20">
            <Download aria-hidden className="size-4" /> Resume
          </a>
        </div>
      </Reveal>
    </section>
  );
}
