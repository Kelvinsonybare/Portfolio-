import { getProjectBySlug, getProjects } from "@/lib/projects";
import { ogSize, renderOgImage } from "@/lib/og";

export const alt = "Case study by Kelvin Sonybare";
export const size = ogSize;
export const contentType = "image/png";

export function generateStaticParams() {
  return getProjects().map((p) => ({ slug: p.slug }));
}

export default async function Image({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  return renderOgImage({
    eyebrow: project ? `Case study, ${project.categories[0]}` : "Case study",
    title: project?.title ?? "Case study",
    line: project?.subtitle ?? project?.description,
    cover: project?.cover?.src,
    tint: project?.tint,
  });
}
