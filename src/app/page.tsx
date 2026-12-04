import { createMetadata } from "@/lib/metadata";
import { Hero } from "@/components/sections/Hero";
import { DisciplineRows } from "@/components/sections/DisciplineRows";
import { marquee } from "@/content/site";
import { getProjects } from "@/lib/projects";
import { SelectedWork } from "@/components/sections/SelectedWork";
import { Capabilities } from "@/components/sections/Capabilities";
import { Experience } from "@/components/sections/Experience";
import { AboutPreview } from "@/components/sections/AboutPreview";
import { ContactCta } from "@/components/sections/ContactCta";

export const metadata = createMetadata({ path: "/" });

export default function HomePage() {
  return (
    <>
      <Hero />
      <DisciplineRows
        disciplines={marquee}
        thumbs={getProjects()
          .filter((p) => p.cover)
          .map((p) => ({ src: p.cover!.src, alt: "" }))}
      />
      <SelectedWork />
      <Capabilities />
      <Experience />
      <AboutPreview />
      <ContactCta />
    </>
  );
}
