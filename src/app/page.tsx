import { createMetadata } from "@/lib/metadata";
import { home } from "@/content/site";
import { getProjectBySlug } from "@/lib/projects";
import { CanvasRulers, RulerDivider } from "@/components/layout/CanvasRulers";
import { HomeHero } from "@/components/home/HomeHero";
import { WorkCarousel, type CarouselItem } from "@/components/home/WorkCarousel";
import { SectionHead, PillLink } from "@/components/home/SectionHead";
import { WhyMe, Identities, Services, Process, ToolsOrbit, Built, ExperienceList, ChatTestimonial, Faq, HomeContact } from "@/components/home/Sections";

export const metadata = createMetadata({ path: "/" });

export default function HomePage() {
  const selected: CarouselItem[] = home.selected
    .map((s) => getProjectBySlug(s))
    .filter((p): p is NonNullable<typeof p> => !!p)
    .map((p) => {
      const loop = p.loops?.find((l) => l.width >= l.height);
      return {
        slug: p.slug, title: p.title, subtitle: p.subtitle, categories: p.categories, year: p.year, status: p.status, cover: p.cover, tint: p.tint,
        film: loop ? { src: loop.src, poster: loop.poster } : undefined,
      };
    });

  return (
    <>
      <CanvasRulers />
      <HomeHero />
      <RulerDivider />

      <section id="work" aria-labelledby="work-heading">
        <div className="container-page">
          <SectionHead
            id="work-heading"
            eyebrow="Case studies"
            title="Selected work"
            note="Products I've taken from problem to launch: brand, interface and, often, the code."
            action={<PillLink href="/work">All projects</PillLink>}
          />
        </div>
        <WorkCarousel items={selected} />
      </section>

      <RulerDivider />
      <WhyMe />
      <RulerDivider />
      <Identities />
      <RulerDivider />
      <Services />
      <RulerDivider />
      <Process />
      <RulerDivider />
      <ToolsOrbit />
      <RulerDivider />
      <Built />
      <RulerDivider />
      <ExperienceList />
      <RulerDivider />
      <ChatTestimonial />
      <RulerDivider />
      <Faq />
      <RulerDivider />
      <HomeContact />
    </>
  );
}
