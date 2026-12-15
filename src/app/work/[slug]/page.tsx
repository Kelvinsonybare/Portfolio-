import { CaseBrief } from "@/components/v2/CaseBrief";
import { RESULT_KIND, statusLabel } from "@/lib/result-kind";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { createMetadata } from "@/lib/metadata";
import { getAdjacentProject, getProjectBySlug, getProjects, getRelatedProjects } from "@/lib/projects";
import { ProjectFilm } from "@/components/projects/ProjectFilm";
import { ProjectLoop } from "@/components/projects/ProjectLoop";
import { Showpiece } from "@/components/projects/Showpiece";
import { ProjectCover } from "@/components/projects/ProjectCover";
import { ProjectCard } from "@/components/projects/ProjectCard";
import { CaseStudySection } from "@/components/projects/CaseStudySection";
import { ButtonLink } from "@/components/ui/Button";
import { site } from "@/content/site";
import { ContentText } from "@/components/ui/ContentText";
import { cn } from "@/lib/utils";

interface Props {
  params: Promise<{ slug: string }>;
}

// Only pre-rendered slugs exist; anything else is a 404.
export const dynamicParams = false;

export function generateStaticParams() {
  return getProjects().map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  if (!project) return { title: "Project not found" };
  return createMetadata({
    title: project.title,
    description: project.description,
    path: `/work/${project.slug}`,
    type: "article",
    image: project.cover?.src ?? null,
  });
}

export default async function CaseStudyPage({ params }: Props) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  if (!project) notFound();

  const related = getRelatedProjects(project, 2);
  const next = getAdjacentProject(project);

  // `wide` facts span both columns of the facts grid (long values).
  const facts = [
    { label: "Role", value: project.role, wide: true },
    project.client && { label: "Client", value: project.client },
    { label: "Year", value: project.year },
    project.timeline && { label: "Timeline", value: project.timeline },
    project.status && { label: "Status", value: statusLabel(project.status)! },
    project.team && { label: "Team", value: project.team, wide: true },
    project.stack && { label: "Stack", value: project.stack.join(" · "), wide: true },
  ].filter(Boolean) as { label: string; value: string; wide?: boolean }[];

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "CreativeWork",
    name: project.title,
    description: project.description,
    url: `${site.url}/work/${project.slug}`,
    creator: { "@type": "Person", name: site.name },
  };

  return (
    <article>
      <div aria-hidden className="scroll-progress" />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

      <header className="container-page pb-12 pt-10 md:pb-16 md:pt-16">
        <nav aria-label="Breadcrumb" className="mb-10 md:mb-16">
          <Link href="/work" className="group label inline-flex items-center gap-2 text-muted hover:text-fg">
            <ArrowLeft aria-hidden className="size-3.5 transition-transform group-hover:-translate-x-0.5" />
            All work
          </Link>
        </nav>

        <p className="label mb-6 flex flex-wrap gap-x-4 gap-y-1 text-accent">
          {project.categories.map((c) => (
            <span key={c}>{c}</span>
          ))}
        </p>
        <h1 className="max-w-5xl text-h1 font-medium text-balance">{project.title}</h1>
        {project.subtitle && <p className="mt-4 max-w-3xl text-h3 text-muted text-balance">{project.subtitle}</p>}

        <div className="mt-10 grid gap-10 md:mt-14 md:grid-cols-12 md:gap-8">
          <p className="text-lead md:col-span-7">{project.intro}</p>
          <dl className="grid grid-cols-2 gap-x-6 gap-y-5 md:col-span-4 md:col-start-9">
            {facts.map((f) => (
              <div key={f.label} className={cn("border-t border-line pt-3", f.wide && "col-span-2")}>
                <dt className="label text-muted">{f.label}</dt>
                <dd className="mt-1.5"><ContentText>{f.value}</ContentText></dd>
              </div>
            ))}
            {project.disciplines && (
              <div className="col-span-2 border-t border-line pt-3">
                <dt className="label text-muted">Disciplines</dt>
                <dd className="mt-1.5">{project.disciplines.join(", ")}</dd>
              </div>
            )}
          </dl>
        </div>
        {project.results && project.results.length > 0 && (
          <dl aria-label="At a glance" className="mt-12 grid gap-px overflow-hidden rounded-2xl border border-line bg-line sm:grid-cols-2 lg:grid-cols-4">
            {project.results.map((r) => (
              <div key={r.label} className="bg-bg p-5 md:p-6">
                <dt className="sr-only">{r.label}</dt>
                {r.kind && <dd className="mb-3 inline-block rounded-full bg-surface px-2.5 py-0.5 text-[0.8125rem] text-muted">{RESULT_KIND[r.kind]}</dd>}
                <dd className="text-h2 font-medium tracking-tight">{r.value}</dd>
                <dd className="mt-2 text-[0.9375rem] leading-snug text-muted">{r.label}</dd>
              </div>
            ))}
          </dl>
        )}
        {project.story && <CaseBrief story={project.story} />}
        {(project.liveUrl || project.repoUrl || project.guidelines || project.documents?.length) && (
          <div className="mt-10 flex flex-wrap gap-3">
            {project.liveUrl && (
              <ButtonLink href={project.liveUrl} icon="external">
                {project.liveLabel ?? "Visit live site"}
              </ButtonLink>
            )}
            {project.repoUrl && (
              <ButtonLink href={project.repoUrl} variant="secondary" icon="external">
                View code on GitHub
              </ButtonLink>
            )}
            {project.guidelines && (
              <ButtonLink href={project.guidelines.href} variant="secondary" icon="download" native download>
                Brand guidelines (PDF, {project.guidelines.size})
              </ButtonLink>
            )}
            {project.documents?.map((d) => (
              <ButtonLink key={d.href} href={d.href} variant="secondary" icon="download" native download>
                {d.label} (PDF, {d.size})
              </ButtonLink>
            ))}
          </div>
        )}
      </header>

      <div className="container-page">
        {project.film ? (
          <ProjectFilm film={project.film} title={project.title} tint={project.tint} />
        ) : (
          <ProjectCover project={project} priority zoomOnScroll sizes="(min-width: 1408px) 1328px, 100vw" />
        )}
        {project.loops && project.loops.length > 0 && (
          <div className={project.loops.length > 1 ? "mt-6 grid gap-6 md:grid-cols-2" : "mt-6"}>
            {project.loops.map((l) => (
              <ProjectLoop key={l.src} loop={l} />
            ))}
          </div>
        )}
        {project.showpiece && <Showpiece kind={project.showpiece} />}
        {project.motionUrl && (
          <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-line pt-6">
            <p className="max-w-xl text-muted">
              The film is the summary. The motion system behind it, with its tokens, timings and rules, is live and interactive.
            </p>
            <ButtonLink href={project.motionUrl} variant="secondary" native>
              Explore the live motion system
            </ButtonLink>
          </div>
        )}
      </div>

      <div className="container-page">
        {project.sections.map((section, i) => (
          <CaseStudySection key={section.id} section={section} index={i} />
        ))}
      </div>

      {project.gallery && project.gallery.length > 0 && (
        <section aria-labelledby="gallery-heading" className="container-page py-12 md:py-20">
          <h2 id="gallery-heading" className="label mb-8 border-t border-line pt-4 text-muted">
            Gallery
          </h2>
          <ul className="grid gap-4 md:grid-cols-2 md:gap-6">
            {project.gallery.map((img) => (
              <li key={img.src}>
                <figure>
                  <div className="overflow-hidden bg-surface">
                    <Image
                      src={img.src}
                      alt={img.alt}
                      width={img.width}
                      height={img.height}
                      sizes="(min-width: 768px) 50vw, 100vw"
                      className="h-auto w-full"
                    />
                  </div>
                  {img.caption && <figcaption className="mt-3 text-sm text-muted">{img.caption}</figcaption>}
                </figure>
              </li>
            ))}
          </ul>
        </section>
      )}

      {next && (
        <section aria-label="Next project" className="container-page mt-8">
          <Link
            href={`/work/${next.slug}`}
            className="group flex flex-col gap-4 border-y border-line py-10 md:flex-row md:items-center md:justify-between md:py-14"
          >
            <span className="label text-muted">Next project</span>
            <span className="flex items-center gap-4 text-h1 font-medium transition-colors group-hover:text-accent">
              {next.title}
              <ArrowRight aria-hidden className="size-8 shrink-0 transition-transform duration-500 group-hover:translate-x-2 md:size-12" />
            </span>
          </Link>
        </section>
      )}

      {related.length > 0 && (
        <section aria-labelledby="related-heading" className="container-page mt-20 md:mt-32">
          <div className="label mb-10 flex gap-3 border-t border-line pt-4 text-muted">
            <h2 id="related-heading">Related projects</h2>
          </div>
          <ul className="grid gap-x-8 gap-y-16 md:grid-cols-2">
            {related.map((p) => (
              <li key={p.slug}>
                <ProjectCard project={p} />
              </li>
            ))}
          </ul>
        </section>
      )}
    </article>
  );
}
