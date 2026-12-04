import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { contactCta, site } from "@/content/site";
import { Reveal } from "@/components/ui/Reveal";
import { GrainGlow } from "@/components/ui/GrainGlow";
import { accent } from "@/lib/accent";

export function ContactCta() {
  return (
    <section aria-labelledby="contact-cta-heading" className="relative isolate mt-16 overflow-x-clip md:mt-24">
      <div className="container-page pb-24 pt-16 md:pb-32 md:pt-24">
        <Reveal className="rule-draw pt-10 md:pt-16">
          <div className="grid gap-12 md:grid-cols-12 md:items-end">
            <div className="md:col-span-8">
              <h2 id="contact-cta-heading" className="text-display font-medium text-balance">
                {accent(contactCta.headline)}
              </h2>
              <p className="mt-6 max-w-xl text-lead text-fg/85">{contactCta.body}</p>
              <a href={`mailto:${site.email}`} className="mt-6 inline-block text-fg link-underline">
                {site.email}
              </a>
            </div>
            <div className="relative flex md:col-span-4 md:justify-end">
              {/* Pool of light centred on the button */}
              <div className="pointer-events-none absolute left-[4.75rem] top-1/2 -z-10 size-[26rem] opacity-80 -translate-x-1/2 -translate-y-1/2 md:left-auto md:right-[4.75rem] md:translate-x-1/2">
                <GrainGlow orb />
              </div>
              <Link href="/contact" className="circle-cta shine bg-bg/30 text-fg backdrop-blur-sm" aria-label={contactCta.cta}>
                <ArrowUpRight aria-hidden className="size-10 md:size-12" strokeWidth={1.25} />
              </Link>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
