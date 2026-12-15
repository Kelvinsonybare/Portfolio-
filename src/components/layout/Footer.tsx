import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { navItems, site, socials } from "@/content/site";
import { LocalClock } from "@/components/ui/LocalClock";

export function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="mt-24 border-t border-line md:mt-40">
      <div className="container-page grid gap-12 py-12 md:grid-cols-12 md:py-16">
        <div className="md:col-span-5">
          <p className="text-h3 font-medium">{site.name}</p>
          <p className="mt-2 text-muted">{site.role}</p>
          <div className="mt-4">
            <LocalClock />
          </div>
          <a href={`mailto:${site.email}`} className="mt-5 block w-fit text-lead link-underline">
            {site.email}
          </a>
        </div>

        <nav aria-label="Footer" className="md:col-span-3 md:col-start-7">
          <p className="label mb-4 text-muted">Pages</p>
          <ul className="space-y-2">
            {[{ label: "Home", href: "/" }, ...navItems.filter((i) => !i.download)].map((item) => (
              <li key={item.href}>
                <Link href={item.href} className="link-underline">
                  {item.label}
                </Link>
              </li>
            ))}
            <li>
              <a href={site.resume.href} download={site.resume.filename} className="link-underline">
                Resume (PDF)
              </a>
            </li>
          </ul>
        </nav>

        <div className="md:col-span-3">
          <p className="label mb-4 text-muted">Elsewhere</p>
          <ul className="space-y-2">
            {socials.map((s) => (
              <li key={s.label}>
                <a href={s.href} target="_blank" rel="noopener noreferrer" className="group inline-flex items-center gap-1 link-underline">
                  {s.label}
                  <ArrowUpRight aria-hidden className="size-3.5 text-muted transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                  <span className="sr-only"> (opens in a new tab)</span>
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
      <div className="container-page flex flex-col gap-2 border-t border-line py-6 text-sm text-muted sm:flex-row sm:justify-between">
        <p>
          © {year} {site.name}
        </p>
        <p>Built with Next.js · Hosted on Vercel</p>
      </div>
    </footer>
  );
}
