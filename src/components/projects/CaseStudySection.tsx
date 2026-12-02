import Image from "next/image";
import type { CaseStudySection as Section } from "@/lib/types";
import { cn } from "@/lib/utils";
import { Reveal } from "@/components/ui/Reveal";
import { ContentText } from "@/components/ui/ContentText";

/** Renders any combination of body copy, list, callout and images. */
export function CaseStudySection({ section, index }: { section: Section; index: number }) {
  const { id, eyebrow, heading, body, list, callout, images, imageLayout = "full" } = section;
  const headingId = `section-${id}`;

  return (
    <section aria-labelledby={headingId} id={id} className="py-12 md:py-20">
      <Reveal className="grid gap-y-6 md:grid-cols-12 md:gap-x-8">
        <div className="md:col-span-4">
          <p className="label flex gap-3 border-t border-line pt-4 text-muted md:sticky md:top-28">
            <span className="text-accent">{String(index + 1).padStart(2, "0")}</span>
            <span>{eyebrow ?? heading}</span>
          </p>
        </div>
        <div className="md:col-span-8 lg:col-span-7">
          <h2 id={headingId} className="text-h3 font-medium text-balance md:text-h2">
            <ContentText>{heading}</ContentText>
          </h2>
          {body?.map((p, i) => (
            <p key={i} className="prose-measure mt-5 text-lead text-muted first-of-type:mt-6">
              <ContentText>{p}</ContentText>
            </p>
          ))}
          {list && list.length > 0 && (
            <ul className="prose-measure mt-6 divide-y divide-line border-y border-line">
              {list.map((item, i) => (
                <li key={i} className="flex gap-4 py-4">
                  <span className="label mt-1 text-accent">{String(i + 1).padStart(2, "0")}</span>
                  <span><ContentText>{item}</ContentText></span>
                </li>
              ))}
            </ul>
          )}
          {callout && (
            <blockquote className="mt-10 border-l-2 border-accent pl-6 text-h3 font-medium text-balance">{callout}</blockquote>
          )}
        </div>
      </Reveal>

      {images && images.length > 0 && (
        <div className={cn("mt-10 grid gap-4 md:mt-16 md:gap-6", imageLayout === "grid" && "md:grid-cols-2")}>
          {images.map((img) => (
            <Reveal as="figure" key={img.src}>
              <div className="overflow-hidden bg-surface">
                <Image
                  src={img.src}
                  alt={img.alt}
                  width={img.width}
                  height={img.height}
                  sizes={imageLayout === "grid" ? "(min-width: 768px) 50vw, 100vw" : "100vw"}
                  className="h-auto w-full"
                />
              </div>
              {img.caption && <figcaption className="mt-3 text-sm text-muted">{img.caption}</figcaption>}
            </Reveal>
          ))}
        </div>
      )}
    </section>
  );
}
