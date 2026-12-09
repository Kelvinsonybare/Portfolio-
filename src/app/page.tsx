import { createMetadata } from "@/lib/metadata";
import { Hero } from "@/components/sections/Hero";
import { Marquee } from "@/components/sections/Marquee";
import { SelectedWork } from "@/components/sections/SelectedWork";
import { MotionReel } from "@/components/sections/MotionReel";
import { BrandWork } from "@/components/sections/BrandWork";
import { Capabilities } from "@/components/sections/Capabilities";
import { Experience } from "@/components/sections/Experience";
import { AboutPreview } from "@/components/sections/AboutPreview";
import { Testimonials } from "@/components/sections/Testimonials";
import { ContactCta } from "@/components/sections/ContactCta";

export const metadata = createMetadata({ path: "/" });

export default function HomePage() {
  return (
    <>
      <Hero />
      <Marquee />
      <SelectedWork />
      <BrandWork />
      <MotionReel />
      <Capabilities />
      <Experience />
      <AboutPreview />
      <Testimonials />
      <ContactCta />
    </>
  );
}
