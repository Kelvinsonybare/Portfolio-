import { experience, site } from "@/content/site";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { ButtonLink } from "@/components/ui/Button";
import { ContentText } from "@/components/ui/ContentText";
import { accent } from "@/lib/accent";

interface ExperienceProps {
  index?: string;
  showResume?: boolean;
}

export function Experience({ index = "03", showResume = true }: ExperienceProps) {
  return (
    <section aria-labelledby="experience-heading" className="container-page py-16 md:py-24">
      <SectionHeader
        index={index}
        eyebrow="Experience"
        id="experience-heading"
        title={accent("Where I've done the *work.*")}
        action={
          showResume ? (
            <ButtonLink href={site.resume.href} download={site.resume.filename} variant="secondary" icon="download" className="shrink-0">
              Download resume
            </ButtonLink>
          ) : undefined
        }
      />
      <ol className="border-b border-line">
        {experience.map((item, i) => (
          <li key={i} className="grid gap-2 border-t border-line py-6 md:grid-cols-12 md:gap-8 md:py-8">
            <p className="label pt-1 text-muted md:col-span-3"><ContentText>{item.period}</ContentText></p>
            <div className="md:col-span-4">
              <h3 className="text-lg font-medium"><ContentText>{item.role}</ContentText></h3>
              <p className="text-muted"><ContentText>{item.company}</ContentText></p>
            </div>
            <p className="text-muted md:col-span-5"><ContentText>{item.summary}</ContentText></p>
          </li>
        ))}
      </ol>
    </section>
  );
}
