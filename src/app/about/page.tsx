import { createMetadata } from "@/lib/metadata";
import { about, site } from "@/content/site";
import { accent, plain } from "@/lib/accent";
import { Experience } from "@/components/sections/Experience";
import { ContactCta } from "@/components/sections/ContactCta";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { ButtonLink } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";
import { ContentText } from "@/components/ui/ContentText";
import { LocalClock } from "@/components/ui/LocalClock";

export const metadata = createMetadata({
  title: "About",
  description: plain(about.headline),
  path: "/about",
});

export default function AboutPage() {
  return (
    <>
      {/* Intro */}
      <section aria-labelledby="about-title" className="container-page pb-16 pt-12 md:pb-24 md:pt-24">
        <div className="label mb-6 flex flex-wrap items-center justify-between gap-2 text-muted">
          <span>About</span>
          <LocalClock />
        </div>
        <h1 id="about-title" className="max-w-6xl text-h1 font-medium text-balance">
          {accent(about.headline)}
        </h1>
        <div className="mt-12 grid gap-10 md:mt-16 md:grid-cols-12 md:gap-8">
          <div className="space-y-6 text-lead md:col-span-7">
            {about.intro.map((p, i) => (
              <p key={i} className={i > 0 ? "text-muted" : undefined}>
                <ContentText>{p}</ContentText>
              </p>
            ))}
          </div>
          <aside className="md:col-span-4 md:col-start-9">
            <dl className="space-y-5">
              <div className="border-t border-line pt-3">
                <dt className="label text-muted">Focus</dt>
                <dd className="mt-1.5">{site.role}</dd>
              </div>
              <div className="border-t border-line pt-3">
                <dt className="label text-muted">Interested in</dt>
                <dd className="mt-1.5">{about.direction.interests.join(", ")}</dd>
              </div>
              <div className="border-t border-line pt-3">
                <dt className="label text-muted">Based in</dt>
                <dd className="mt-1.5">
                  <ContentText>{site.location}</ContentText>
                </dd>
              </div>
              <div className="border-t border-line pt-3">
                <dt className="label text-muted">Availability</dt>
                <dd className="mt-1.5">{site.availability}</dd>
              </div>
            </dl>
            <div className="mt-8 flex flex-wrap gap-3">
              <ButtonLink href={site.resume.href} download={site.resume.filename} icon="download">
                Download resume
              </ButtonLink>
            </div>
          </aside>
        </div>
      </section>

      {/* How I work */}
      <section aria-labelledby="process-heading" className="container-page py-16 md:py-24">
        <SectionHeader
          index="01"
          eyebrow="How I work"
          id="process-heading"
          title={accent("From the problem to a working product, *one step at a time.*")}
        />
        <ol className="grid gap-x-8 border-b border-line sm:grid-cols-2 lg:grid-cols-4">
          {about.process.map((step, i) => (
            <Reveal as="li" key={step.title} delay={(i % 4) * 70} className="border-t border-line py-6 md:py-8">
              <span className="label text-accent">{String(i + 1).padStart(2, "0")}</span>
              <h3 className="mt-3 text-lg font-medium">{step.title}</h3>
              <p className="mt-2 text-muted">{step.body}</p>
            </Reveal>
          ))}
        </ol>
      </section>

      {/* Expertise & tools */}
      <section aria-labelledby="expertise-heading" className="container-page py-16 md:py-24">
        <SectionHeader
          index="02"
          eyebrow="Expertise & tools"
          id="expertise-heading"
          title={accent("Creative thinking, technology and *business sense.*")}
        />
        <div className="grid gap-12 md:grid-cols-12 md:gap-8">
          <div className="md:col-span-7">
            <h3 className="label mb-2 text-muted">Core expertise</h3>
            <ul className="grid border-b border-line sm:grid-cols-2 sm:gap-x-8">
              {about.expertise.map((e) => (
                <li key={e} className="flex items-center gap-3 border-t border-line py-4">
                  <span aria-hidden className="size-1.5 shrink-0 rounded-full bg-accent" />
                  {e}
                </li>
              ))}
            </ul>
          </div>
          <div className="md:col-span-4 md:col-start-9">
            <h3 className="label mb-5 text-muted">Tools & technologies</h3>
            <ul className="flex flex-wrap gap-2">
              {about.tools.map((t) => (
                <li key={t} className="rounded-full border border-line-strong px-4 py-2 text-sm">
                  {t}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <Experience index="03" showResume={false} />

      {/* Philosophy & direction */}
      <section aria-labelledby="direction-heading" className="container-page py-16 md:py-24">
        <SectionHeader
          index="04"
          eyebrow="What I believe & where I'm headed"
          id="direction-heading"
          title={accent("Design as a *problem-solving tool,* not decoration.")}
        />
        <div className="grid gap-12 md:grid-cols-12 md:gap-8">
          <Reveal className="md:col-span-6">
            <p className="text-lead">{about.direction.body}</p>
            <blockquote className="mt-8 border-l-2 border-accent pl-6 text-h3 font-medium text-balance">
              {about.direction.ambition}
            </blockquote>
            <ul className="mt-8 flex flex-wrap gap-2" aria-label="Areas of interest">
              {about.direction.interests.map((i) => (
                <li key={i} className="rounded-full bg-accent-soft px-4 py-2 text-sm">
                  {i}
                </li>
              ))}
            </ul>
          </Reveal>
          <ol className="md:col-span-5 md:col-start-8">
            {about.principles.map((p, i) => (
              <Reveal as="li" key={p.title} delay={i * 60} className="border-t border-line py-5 last:border-b">
                <h3 className="flex gap-4 font-medium">
                  <span className="label mt-1 text-accent">{String(i + 1).padStart(2, "0")}</span>
                  {p.title}
                </h3>
                <p className="mt-1.5 pl-10 text-muted">{p.body}</p>
              </Reveal>
            ))}
          </ol>
        </div>
      </section>

      <ContactCta />
    </>
  );
}
