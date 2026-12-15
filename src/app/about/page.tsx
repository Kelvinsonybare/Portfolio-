import { Download } from "lucide-react";
import Link from "next/link";
import { createMetadata } from "@/lib/metadata";
import { about, site } from "@/content/site";
import { resume } from "@/content/resume";
import { plain } from "@/lib/accent";
import { LocalClock } from "@/components/ui/LocalClock";
import { StickerBoard, ExperienceOpen, DragRow } from "@/components/v2/AboutBits";
import { SectionTitle, Contact } from "@/components/v2/Sections";

export const metadata = createMetadata({
  title: "About",
  description: plain(about.headline),
  path: "/about",
});

/** Facts from the CV and this site, as stickers around the avatar. */
const STICKERS = [
  { text: "Lagos, Nigeria", bg: "#ffc83d", fg: "#0d1b2a", x: 6, y: 10, r: -6 },
  { text: "6+ years", bg: "#0d1b2a", fg: "#ffffff", x: 66, y: 8, r: 5 },
  { text: "Creative Lead, Activedge", bg: "#ffffff", fg: "#0d1b2a", x: 40, y: 82, r: -3 },
  { text: "Fintech", bg: "#bef264", fg: "#0d1b2a", x: 4, y: 48, r: 4 },
  { text: "SaaS", bg: "#f9a8d4", fg: "#0d1b2a", x: 80, y: 50, r: -8 },
  { text: "Designs and codes", bg: "#7dd3fc", fg: "#0d1b2a", x: 6, y: 70, r: 3 },
  { text: "Mentor", bg: "#ffffff", fg: "#0d1b2a", x: 74, y: 30, r: 7 },
];

/** How Kelvin is positioned: the job, and what supports it. */
const PRIMARY = ["Product design", "UX/UI design", "Design engineering", "Product thinking"];
const SUPPORTING = ["Brand identity", "Visual communication", "Front-end development", "Design systems"];

export default function AboutPage() {
  const headline = plain(about.headline);
  const isLearning = (t: string) => /\((learning|in progress)\)/i.test(t);
  const tools = about.tools.filter((t) => !isLearning(t));
  const learning = about.tools.filter(isLearning);
  return (
    <div className="v2">
      {/* Hero: headline beside the sticker board */}
      <section aria-labelledby="about-title" className="container-page pb-16 pt-10 md:pb-24 md:pt-16">
        <div className="grid gap-10 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,1fr)] lg:items-center lg:gap-14">
          <div>
            <p className="v2-rise flex flex-wrap items-center gap-3 text-[0.9375rem] text-muted" style={{ ["--d" as string]: "0.1s" }}>
              <span className="font-medium text-fg">About Kelvin</span>
              <LocalClock />
            </p>
            <h1 id="about-title" className="v2-rise mt-6 max-w-[18ch] text-balance font-display text-[clamp(2.25rem,1.5rem+2.8vw,4.25rem)] font-[380] leading-[1.04] tracking-[-0.03em] [font-variation-settings:'wdth'_100,'opsz'_96]" style={{ ["--d" as string]: "0.2s" }}>
              {headline}
            </h1>
            <div className="v2-rise mt-8 flex flex-wrap gap-2" style={{ ["--d" as string]: "0.35s" }}>
              <Link href="/resume" className="v2-btn bg-fg text-bg">Read my resume</Link>
              <a href={site.resume.href} download={site.resume.filename} className="v2-btn border border-line-strong bg-card text-fg">
                PDF <Download aria-hidden className="size-4" />
              </a>
            </div>
          </div>
          <StickerBoard stickers={STICKERS} />
        </div>
      </section>

      {/* The story and the facts */}
      <section aria-label="Background" className="container-page">
        <div className="grid gap-12 md:grid-cols-[minmax(0,1fr)_22rem] md:gap-16">
          <div className="max-w-[40rem] space-y-6 text-[1.1875rem] leading-[1.65] md:text-[1.3125rem]">
            {about.intro.map((p, i) => (
              <p key={i} className={i > 0 ? "text-muted" : undefined}>{p}</p>
            ))}
          </div>
          <dl className="self-start rounded-[1.5rem] bg-card p-6 shadow-[0_1px_0_var(--line)]">
            {[
              ["Focus", site.role],
              ["Interested in", about.direction.interests.join(", ")],
              ["Based in", site.location],
              ["Availability", site.availability],
            ].map(([k, v]) => (
              <div key={k} className="border-b border-line py-4 first:pt-0 last:border-0 last:pb-0">
                <dt className="text-[0.875rem] text-muted">{k}</dt>
                <dd className="mt-1 text-[1rem] font-medium leading-snug">{v}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {/* Principles: a row you can swipe */}
      <section aria-labelledby="believe-heading" className="container-page pt-24 md:pt-36">
        <SectionTitle id="believe-heading" title={<>What I<br />believe</>} note={about.direction.body} />
        <DragRow label="Principles">
          {about.principles.map((p, i) => (
            <article
              key={p.title}
              className="flex min-h-[20rem] w-[min(22rem,82vw)] shrink-0 snap-start flex-col justify-between rounded-[1.75rem] p-7 md:min-h-[24rem]"
              style={{ background: ["#0d1b2a", "#0a6fc7", "#ffc83d", "#dde2e7"][i % 4], color: i % 4 < 2 ? "#ffffff" : "#0d1b2a" }}
            >
              <h3 className="font-display text-[clamp(1.875rem,1.5rem+1.4vw,2.75rem)] font-[650] leading-[0.98] tracking-[-0.03em]">{p.title}</h3>
              <p className="text-[1.0625rem] leading-relaxed">{p.body}</p>
            </article>
          ))}
        </DragRow>
      </section>

      {/* Process */}
      <section aria-labelledby="process-heading" className="container-page pt-24 md:pt-36">
        <SectionTitle id="process-heading" title={<>From problem<br />to product</>} note="The order I work in, whatever the size of the project." />
        <ol className="grid gap-px overflow-hidden rounded-[1.75rem] border border-line bg-line sm:grid-cols-2 lg:grid-cols-4">
          {about.process.map((s, i) => (
            <li key={s.title} className="group bg-bg p-6 transition-colors hover:bg-card md:p-7">
              <span className="flex size-10 items-center justify-center rounded-full bg-fg font-display text-[0.9375rem] font-bold text-bg transition-transform duration-500 ease-out-expo group-hover:rotate-[-8deg] group-hover:scale-110">{i + 1}</span>
              <h3 className="mt-6 font-display text-[1.375rem] font-bold leading-tight tracking-[-0.02em]">{s.title}</h3>
              <p className="mt-2 text-[0.9375rem] leading-relaxed text-muted">{s.body}</p>
            </li>
          ))}
          <li className="flex flex-col justify-end bg-[#0a6fc7] p-6 text-white md:p-7">
            <p className="font-display text-[1.375rem] font-bold leading-tight tracking-[-0.02em]">{about.direction.ambition}</p>
          </li>
        </ol>
      </section>

      {/* Experience */}
      <section aria-labelledby="exp-heading" className="container-page pt-24 md:pt-36">
        <SectionTitle
          id="exp-heading"
          title={<>Where I&apos;ve<br />worked</>}
          note="Open a role to see what I did there. The full version is on my resume."
          action={<Link href="/resume" className="font-medium link-underline">Read the resume</Link>}
        />
        <ExperienceOpen items={resume.experience} />
      </section>

      {/* What I'm hired for, what supports it, and the tools */}
      <section aria-labelledby="skills-heading" className="container-page pt-24 md:pt-36">
        <SectionTitle id="skills-heading" title={<>What I&apos;m<br />hired for</>} note="Product design is the job. Brand, systems and front-end work are what let me take a product further than the mockup." />
        <div className="grid gap-px overflow-hidden rounded-[1.75rem] border border-line bg-line md:grid-cols-[minmax(0,1.4fr)_minmax(0,1fr)]">
          <div className="bg-fg p-7 text-bg md:p-10">
            <h3 className="text-[0.9375rem] opacity-80">Primary</h3>
            <ul className="mt-4 space-y-1">
              {PRIMARY.map((x) => (
                <li key={x} className="font-display text-[clamp(1.75rem,1.3rem+1.8vw,3rem)] font-[500] leading-[1.08] tracking-[-0.03em]">{x}</li>
              ))}
            </ul>
          </div>
          <div className="bg-card p-7 md:p-10">
            <h3 className="text-[0.9375rem] text-muted">Supporting</h3>
            <ul className="mt-4 space-y-2">
              {SUPPORTING.map((x) => (
                <li key={x} className="font-display text-[1.5rem] font-bold leading-tight tracking-[-0.02em]">{x}</li>
              ))}
            </ul>
          </div>
        </div>
        <div className="mt-12 grid gap-10 md:grid-cols-[minmax(0,1.4fr)_minmax(0,1fr)] md:gap-16">
          <div>
            <h3 className="text-[0.9375rem] text-muted">Tools I use</h3>
            <ul className="mt-4 flex flex-wrap gap-2">
              {tools.map((t) => (
                <li key={t} className="rounded-full border border-line-strong bg-card px-4 py-2 text-[0.9375rem]">{t}</li>
              ))}
            </ul>
          </div>
          <div>
            <h3 className="text-[0.9375rem] text-muted">Currently learning</h3>
            <ul className="mt-4 flex flex-wrap gap-2">
              {learning.map((t) => (
                <li key={t} className="rounded-full border border-dashed border-line-strong px-4 py-2 text-[0.9375rem]">{t.replace(/\s*\((learning|in progress)\)/i, "")}</li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <div className="container-page pt-24 md:pt-36">
        <Contact />
      </div>
    </div>
  );
}
