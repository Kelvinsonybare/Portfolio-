import { capabilities } from "@/content/site";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { Reveal } from "@/components/ui/Reveal";
import { accent } from "@/lib/accent";

export function Capabilities() {
  return (
    <section aria-labelledby="capabilities-heading" className="container-page py-16 md:py-24">
      <SectionHeader
        index="03"
        eyebrow="Capabilities"
        id="capabilities-heading"
        title={accent("From the first question to the last pixel in *production.*")}
      />
      <div className="grid gap-x-8 sm:grid-cols-2 lg:grid-cols-4">
        {capabilities.map((group, i) => (
          <Reveal key={group.title} delay={i * 80} className="border-t border-line-strong py-6 sm:pb-10">
            <h3 className="text-h3 font-medium">{group.title}</h3>
            <ul className="mt-5 space-y-2 text-muted">
              {group.items.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
