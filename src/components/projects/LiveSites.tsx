import { ArrowUpRight } from "lucide-react";
import { liveSites } from "@/content/site";
import { SectionHeader } from "@/components/ui/SectionHeader";

/** "payedge.co" from "https://www.payedge.co/". */
function domainOf(url: string): string {
  return new URL(url).hostname.replace(/^www\./, "");
}

/** Editorial index of live websites; each row opens the site in a new tab. */
export function LiveSites({ index }: { index?: string }) {
  if (liveSites.length === 0) return null;
  return (
    <section aria-labelledby="live-sites-heading" className="container-page pt-24 md:pt-40">
      <SectionHeader
        index={index}
        eyebrow={`${String(liveSites.length).padStart(2, "0")} Live websites`}
        id="live-sites-heading"
        title="Websites I've worked on that are live today."
      />
      <ul className="grid border-b border-line md:grid-cols-2 md:gap-x-8">
        {liveSites.map((url, i) => (
          <li key={url} className="border-t border-line">
            <a
              href={url}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex min-h-14 items-center justify-between gap-4 py-4 transition-colors hover:text-accent"
            >
              <span className="flex items-baseline gap-4">
                <span aria-hidden className="label text-muted">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <span className="text-lg md:text-xl">{domainOf(url)}</span>
              </span>
              <ArrowUpRight
                aria-hidden
                className="size-5 shrink-0 text-muted transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-accent"
              />
              <span className="sr-only"> (opens in a new tab)</span>
            </a>
          </li>
        ))}
      </ul>
    </section>
  );
}
