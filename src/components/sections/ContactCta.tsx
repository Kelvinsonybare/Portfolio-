import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { contactCta, site } from "@/content/site";
import { Reveal } from "@/components/ui/Reveal";

export function ContactCta() {
  return (
    <section aria-labelledby="contact-cta-heading" className="container-page pt-16 md:pt-24">
      <Reveal className="border-t border-fg pt-10 md:pt-16">
        <div className="grid gap-10 md:grid-cols-12 md:items-end">
          <div className="md:col-span-8">
            <h2 id="contact-cta-heading" className="text-display font-medium text-balance">
              {contactCta.headline}
            </h2>
            <p className="mt-6 max-w-xl text-lead text-muted">{contactCta.body}</p>
          </div>
          <div className="flex flex-col gap-4 md:col-span-4 md:items-end">
            <Link
              href="/contact"
              className="shine group inline-flex items-center gap-3 rounded-full bg-accent px-7 py-4 text-lg font-medium text-accent-fg transition-transform duration-300 hover:scale-[1.03] active:scale-[0.98]"
            >
              {contactCta.cta}
              <ArrowRight aria-hidden className="size-5 transition-transform duration-300 group-hover:translate-x-1" />
            </Link>
            <a href={`mailto:${site.email}`} className="text-muted link-underline">
              {site.email}
            </a>
          </div>
        </div>
      </Reveal>
    </section>
  );
}
