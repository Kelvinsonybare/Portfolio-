import type { Metadata } from "next";
import Link from "next/link";
import { ButtonLink } from "@/components/ui/Button";
import { getFeaturedProjects } from "@/lib/projects";

export const metadata: Metadata = {
  title: "Page not found",
  robots: { index: false },
  alternates: { canonical: null },
};

export default function NotFound() {
  const projects = getFeaturedProjects(3);
  return (
    <section className="container-page pb-16 pt-16 md:pt-28" aria-labelledby="nf-title">
      <p className="label mb-6 text-accent">404</p>
      <h1 id="nf-title" className="max-w-4xl text-h1 font-medium text-balance">
        This page doesn&apos;t exist — or it moved.
      </h1>
      <p className="mt-6 max-w-xl text-lead text-muted">The link may be out of date. Here are a few places to go instead.</p>
      <div className="mt-10 flex flex-wrap gap-3">
        <ButtonLink href="/">Back to home</ButtonLink>
        <ButtonLink href="/work" variant="secondary" icon="none">
          View work
        </ButtonLink>
      </div>
      {projects.length > 0 && (
        <ul className="mt-20 border-b border-line">
          {projects.map((p) => (
            <li key={p.slug}>
              <Link href={`/work/${p.slug}`} className="flex justify-between gap-4 border-t border-line py-5 text-lg hover:text-accent">
                {p.title}
                <span className="label text-muted">{p.categories[0]}</span>
              </Link>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}
