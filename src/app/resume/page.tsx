import Image from "next/image";
import type { ReactNode } from "react";
import { createMetadata } from "@/lib/metadata";
import { site, socials } from "@/content/site";
import { resume } from "@/content/resume";
import { ResumeRail } from "@/components/v2/ResumeRail";

export const metadata = createMetadata({
  title: "Resume",
  description: `${site.name}: ${resume.headline}. Experience, skills, tools and education.`,
  path: "/resume",
});

const SECTIONS = [
  { id: "summary", label: "Summary" },
  { id: "experience", label: "Experience" },
  { id: "skills", label: "Core skills" },
  { id: "tools", label: "Tools" },
  { id: "education", label: "Education" },
  { id: "volunteering", label: "Volunteering" },
];

function Block({ id, title, children }: { id: string; title: string; children: ReactNode }) {
  return (
    <section id={id} aria-labelledby={`${id}-h`} className="scroll-mt-28 border-t border-line pt-8 [&+&]:mt-10">
      <h2 id={`${id}-h`} className="font-display text-[1.5rem] font-bold tracking-[-0.02em]">{title}</h2>
      <div className="mt-5">{children}</div>
    </section>
  );
}

export default function ResumePage() {
  const linkedin = socials.find((s) => s.label === "LinkedIn");
  const portfolio = site.url.replace(/^https?:\/\//, "");
  return (
    <div className="v2 container-page pb-8 pt-10 md:pt-16">
      <div className="grid gap-8 lg:grid-cols-[13rem_minmax(0,1fr)] lg:gap-14">
        <ResumeRail sections={SECTIONS} pdf={site.resume.href} filename={site.resume.filename} email={site.email} />

        <article className="v2-sheet relative mx-auto w-full max-w-[54rem] rounded-[1.75rem] bg-card px-6 py-10 shadow-[0_40px_80px_-40px_rgba(13,27,42,0.45)] sm:px-10 md:px-16 md:py-16">
          <header className="flex flex-wrap items-start justify-between gap-6">
            <div>
              <h1 className="font-display text-[clamp(2.5rem,1.8rem+3vw,4.25rem)] font-[600] leading-[0.95] tracking-[-0.035em] [font-variation-settings:'wdth'_90,'opsz'_96]">
                {site.name}
              </h1>
              <p className="mt-3 text-[1.125rem] text-muted">{resume.headline}</p>
            </div>
            <Image src="/images/kelvin-avatar.webp" alt="" width={817} height={900} sizes="6rem" className="v2-noprint h-auto w-20 md:w-24" />
          </header>
          <ul className="mt-6 flex flex-wrap gap-x-5 gap-y-2 text-[0.9375rem]">
            <li>{site.location}</li>
            <li><a href={`mailto:${site.email}`} className="link-underline">{site.email}</a></li>
            <li><a href={site.url} className="link-underline">{portfolio}</a></li>
            {linkedin && <li><a href={linkedin.href} className="link-underline" target="_blank" rel="noopener noreferrer">LinkedIn<span className="sr-only"> (opens in a new tab)</span></a></li>}
          </ul>

          <div className="mt-10">
            <Block id="summary" title="Summary">
              <p className="max-w-[42rem] text-[1.0625rem] leading-relaxed">{resume.summary}</p>
            </Block>

            <Block id="experience" title="Experience">
              <ol className="space-y-8">
                {resume.experience.map((e) => (
                  <li key={e.company} className="grid gap-1 md:grid-cols-[10rem_minmax(0,1fr)] md:gap-6">
                    <p className="text-[0.9375rem] tabular-nums text-muted md:pt-0.5">{e.period}</p>
                    <div>
                      <h3 className="text-[1.125rem] font-semibold leading-snug">{e.company}</h3>
                      <p className="text-[0.9375rem] text-muted">{e.role}</p>
                      {e.points.length > 0 && (
                        <ul className="mt-3 space-y-1.5">
                          {e.points.map((p) => (
                            <li key={p} className="flex gap-3 text-[1rem] leading-relaxed">
                              <span aria-hidden className="mt-[0.65em] size-1.5 shrink-0 rounded-full bg-accent" />
                              {p}
                            </li>
                          ))}
                        </ul>
                      )}
                    </div>
                  </li>
                ))}
              </ol>
            </Block>

            <Block id="skills" title="Core skills">
              <ul className="flex flex-wrap gap-2">
                {resume.skills.map((s) => (
                  <li key={s} className="rounded-full bg-surface px-3.5 py-1.5 text-[0.9375rem]">{s}</li>
                ))}
              </ul>
            </Block>

            <Block id="tools" title="Tools and technologies">
              <ul className="grid grid-cols-2 gap-x-6 gap-y-2 sm:grid-cols-3">
                {resume.tools.filter((t) => !t.includes("(in progress)")).map((t) => (
                  <li key={t} className="text-[1rem]">{t}</li>
                ))}
              </ul>
              <p className="mt-4 text-[0.9375rem] text-muted">
                Currently learning: {resume.tools.filter((t) => t.includes("(in progress)")).map((t) => t.replace(" (in progress)", "")).join(", ")}
              </p>
            </Block>

            <Block id="education" title="Education and certifications">
              <ul className="space-y-4">
                {resume.education.map((e) => (
                  <li key={e.title} className="grid gap-1 md:grid-cols-[10rem_minmax(0,1fr)] md:gap-6">
                    <p className="text-[0.9375rem] tabular-nums text-muted">{e.when}</p>
                    <div>
                      <p className="font-semibold leading-snug">{e.title}</p>
                      <p className="text-[0.9375rem] text-muted">{e.where}</p>
                    </div>
                  </li>
                ))}
              </ul>
            </Block>

            <Block id="volunteering" title="Volunteering">
              {resume.additional.map((a) => (
                <div key={a.role}>
                  <p className="font-semibold leading-snug">{a.role}</p>
                  <p className="text-[0.9375rem] text-muted">{a.org}</p>
                  <ul className="mt-3 space-y-1.5">
                    {a.points.map((p) => (
                      <li key={p} className="flex gap-3 text-[1rem] leading-relaxed">
                        <span aria-hidden className="mt-[0.65em] size-1.5 shrink-0 rounded-full bg-accent" />
                        {p}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
              <p className="mt-8 text-[0.9375rem] text-muted">References: {resume.reference.toLowerCase()}.</p>
            </Block>
          </div>
        </article>
      </div>
    </div>
  );
}
