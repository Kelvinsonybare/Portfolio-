import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { contactCta, site } from "@/content/site";
import { Reveal } from "@/components/ui/Reveal";
import { GrainGlow } from "@/components/ui/GrainGlow";
import { accent } from "@/lib/accent";

export function ContactCta() {
  return (
    <section aria-labelledby="contact-cta-heading" className="relative isolate mt-16 overflow-hidden md:mt-24">
      <GrainGlow x="22%" />
      <div className="container-page pb-28 pt-16 md:pb-44 md:pt-24">
        <Reveal className="rule-draw pt-10 md:pt-16">
          <div className="grid gap-12 md:grid-cols-12 md:items-end">
            <div className="md:col-span-8">
              <p className="label mb-6 flex items-center gap-2 text-muted">
                <span aria-hidden className="relative flex size-2">
                  <span className="absolute inline-flex size-full animate-ping rounded-full bg-accent opacity-60 motion-reduce:hidden" />
                  <span className="relative inline-flex size-2 rounded-full bg-accent" />
                </span>
                {site.availability}
              </p>
              <h2 id="contact-cta-heading" className="text-display font-medium text-balance">
                {accent(contactCta.headline)}
              </h2>
              <p className="mt-6 max-w-xl text-lead text-fg/85">{contactCta.body}</p>
              <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-3">
                <a href={`mailto:${site.email}`} className="text-fg link-underline">
                  {site.email}
                </a>
                <a href={`https://wa.me/${site.whatsapp}`} target="_blank" rel="noopener noreferrer" className="text-muted link-underline hover:text-fg">
                  WhatsApp<span className="sr-only"> (opens in a new tab)</span>
                </a>
                <a href={site.resume.href} download={site.resume.filename} className="text-muted link-underline hover:text-fg">
                  Download resume
                </a>
              </div>
            </div>
            <div className="flex md:col-span-4 md:justify-end">
              <Link href="/contact" className="circle-cta shine text-fg" aria-label={contactCta.cta}>
                <ArrowUpRight aria-hidden className="size-10 md:size-12" strokeWidth={1.25} />
              </Link>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
