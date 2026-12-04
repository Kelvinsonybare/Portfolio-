import Image from "next/image";
import type { CaseStudySection as Section } from "@/lib/types";
import { cn } from "@/lib/utils";
import { Reveal } from "@/components/ui/Reveal";
import { ContentText } from "@/components/ui/ContentText";

/** Renders any combination of body copy, list, steps, titled items, callout and images. */
export function CaseStudySection({ section, index }: { section: Section; index: number }) {
  const { id, eyebrow, heading, body, list, items, steps, stepsLabel, highlightLastStep = true, swatches, comparisons, callout, calloutCite, images, imageLayout = "full" } =
    section;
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
          {items && items.length > 0 && (
            <ul className="mt-8 grid gap-x-8 sm:grid-cols-2">
              {items.map((item, i) => (
                <li key={item.title} className="border-t border-line py-5">
                  <h3 className="flex items-baseline gap-3 text-lg font-medium">
                    <span className="label text-accent">{String(i + 1).padStart(2, "0")}</span>
                    <ContentText>{item.title}</ContentText>
                  </h3>
                  <p className="mt-2 pl-8 text-muted">
                    <ContentText>{item.body}</ContentText>
                  </p>
                </li>
              ))}
            </ul>
          )}
          {steps && steps.length > 0 && (
            <div className="mt-10">
              {stepsLabel && <p className="label mb-4 text-muted">{stepsLabel}</p>}
              <ol aria-label={stepsLabel} className="flex flex-col gap-2 sm:flex-row sm:flex-wrap sm:items-center">
                {steps.map((step, i) => (
                  <li key={step} className="flex flex-col items-start gap-2 sm:flex-row sm:items-center">
                    <span
                      className={cn(
                        "rounded-full border px-3.5 py-1.5 text-sm",
                        highlightLastStep && i === steps.length - 1 ? "border-accent bg-accent text-accent-fg" : "border-line-strong",
                      )}
                    >
                      {step}
                    </span>
                    {i < steps.length - 1 && (
                      <span aria-hidden className="pl-4 text-muted max-sm:rotate-90 sm:pl-0">
                        →
                      </span>
                    )}
                  </li>
                ))}
              </ol>
            </div>
          )}
          {swatches && swatches.length > 0 && (
            <ul className="mt-8 grid grid-cols-2 gap-x-4 gap-y-6 sm:grid-cols-3">
              {swatches.map((sw) => (
                <li key={sw.hex}>
                  {/* Decorative: the colour is also given as text below. */}
                  <div aria-hidden className="aspect-[4/3] border border-line" style={{ backgroundColor: sw.hex }} />
                  <p className="mt-3 font-medium">{sw.name}</p>
                  <p className="label mt-1 text-muted">{sw.hex}</p>
                  {sw.use && <p className="mt-1 text-sm text-muted">{sw.use}</p>}
                </li>
              ))}
            </ul>
          )}
          {comparisons && comparisons.length > 0 && (
            <div className="mt-8">
              <div aria-hidden className="label hidden grid-cols-2 gap-8 pb-3 text-muted sm:grid">
                <span>Instead of</span>
                <span className="text-accent">Say</span>
              </div>
              <ul className="border-b border-line">
                {comparisons.map((c) => (
                  <li key={c.say} className="grid gap-2 border-t border-line py-4 sm:grid-cols-2 sm:gap-8">
                    <p className="text-muted">
                      <span aria-hidden className="label mr-2 sm:hidden">Instead of</span>
                      <span className="sr-only">Instead of: </span>
                      {c.instead}
                    </p>
                    <p>
                      <span aria-hidden className="label mr-2 text-accent sm:hidden">Say</span>
                      <span className="sr-only">Say: </span>
                      {c.say}
                    </p>
                  </li>
                ))}
              </ul>
            </div>
          )}
          {callout && (
            <figure className="mt-10 border-l-2 border-accent pl-6">
              <blockquote className="text-h3 font-medium text-balance">{callout}</blockquote>
              {calloutCite && <figcaption className="label mt-4 text-muted">{calloutCite}</figcaption>}
            </figure>
          )}
        </div>
      </Reveal>

      {images && images.length > 0 && imageLayout === "carousel" && (
        // Swipeable strip for ordered slides (e.g. a social carousel). Keyboard: focus it, then use arrow keys.
        <div
          role="region"
          aria-label={`${heading} — ${images.length} slides, scroll horizontally`}
          tabIndex={0}
          className="-mx-4 mt-10 flex snap-x snap-mandatory scroll-px-4 gap-4 overflow-x-auto px-4 pb-4 md:mx-0 md:mt-16 md:scroll-px-0 md:gap-6 md:px-0"
        >
          {images.map((img, i) => (
            <figure key={img.src} className="w-[72%] shrink-0 snap-start sm:w-[44%] lg:w-[30%]">
              <div className="overflow-hidden bg-surface">
                <Image
                  src={img.src}
                  alt={img.alt}
                  width={img.width}
                  height={img.height}
                  sizes="(min-width: 1024px) 30vw, (min-width: 640px) 44vw, 72vw"
                  className="h-auto w-full"
                />
              </div>
              <figcaption className="label mt-3 text-muted">
                {String(i + 1).padStart(2, "0")} / {String(images.length).padStart(2, "0")}
                {img.caption ? ` · ${img.caption}` : ""}
              </figcaption>
            </figure>
          ))}
        </div>
      )}

      {images && images.length > 0 && imageLayout !== "carousel" && (
        <div
          className={cn(
            "mt-10 grid gap-4 md:mt-16 md:gap-6",
            imageLayout === "grid" && "md:grid-cols-2",
            imageLayout === "grid-3" && "grid-cols-2 md:grid-cols-3",
          )}
        >
          {images.map((img) => (
            <Reveal as="figure" key={img.src}>
              <div className="overflow-hidden bg-surface">
                <Image
                  src={img.src}
                  alt={img.alt}
                  width={img.width}
                  height={img.height}
                  sizes={
                    imageLayout === "grid-3"
                      ? "(min-width: 768px) 33vw, 50vw"
                      : imageLayout === "grid"
                        ? "(min-width: 768px) 50vw, 100vw"
                        : "100vw"
                  }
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
