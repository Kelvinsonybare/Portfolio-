import { createMetadata } from "@/lib/metadata";
import { about, site } from "@/content/site";
import { Experience } from "@/components/sections/Experience";
import { ContactCta } from "@/components/sections/ContactCta";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { ButtonLink } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";
import { ContentText } from "@/components/ui/ContentText";

export const metadata = createMetadata({
  title: "About",
  description: `About ${site.name} — ${site.role}. Design philosophy, experience, skills and tools.`,
  path: "/about",
});

export default function AboutPage() {
  return (
    <>
      <section aria-labelledby="about-title" className="container-page pb-16 pt-12 md:pb-24 md:pt-24">
        <p className="label mb-6 text-muted">About</p>
        <h1 id="about-title" className="max-w-5xl text-h1 font-medium text-balance">
          I design products and build the systems that keep them coherent.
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
                <dt className="label text-muted">Based in</dt>
                <dd className="mt-1.5"><ContentText>{site.location}</ContentText></dd>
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

      <section aria-labelledby="philosophy-heading" className="container-page py-16 md:py-24">
        <SectionHeader index="01" eyebrow="Philosophy" id="philosophy-heading" title="How I approach the work." />
        <ol className="grid gap-x-8 sm:grid-cols-2">
          {about.principles.map((p, i) => (
            <Reveal as="li" key={p.title} delay={(i % 2) * 80} className="border-t border-line-strong py-6 md:py-8">
              <h3 className="flex gap-4 text-h3 font-medium">
                <span className="label mt-2 text-accent">{String(i + 1).padStart(2, "0")}</span>
                {p.title}
              </h3>
              <p className="prose-measure mt-3 pl-10 text-muted">{p.body}</p>
            </Reveal>
          ))}
        </ol>
      </section>

      <Experience index="02" showResume={false} />

      <section aria-labelledby="skills-heading" className="container-page py-16 md:py-24">
        <SectionHeader index="03" eyebrow="Skills & tools" id="skills-heading" title="What I bring to a team." />
        <div className="grid gap-12 md:grid-cols-12 md:gap-8">
          <div className="md:col-span-7">
            <h3 className="label mb-5 text-muted">Skills</h3>
            <ul className="flex flex-wrap gap-2">
              {about.skills.map((s) => (
                <li key={s} className="rounded-full border border-line-strong px-4 py-2 text-sm">
                  {s}
                </li>
              ))}
            </ul>
          </div>
          <div className="md:col-span-4 md:col-start-9">
            <h3 className="label mb-5 text-muted">Tools & technologies</h3>
            <ul className="grid grid-cols-2 gap-y-2">
              {about.tools.map((t) => (
                <li key={t}>{t}</li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <ContactCta />
    </>
  );
}
