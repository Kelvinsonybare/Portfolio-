import type { Project } from "@/lib/types";

// Sources: Kelvin's "Openfield Technology And Integrated Services Limited
// Final Logo" PDF (July 2024) and the live site openfield.com.ng, whose footer
// credits "Designed by: bysonybare" (read December 2026).
const img = (name: string, alt: string, width: number, height: number, caption?: string) => ({
  src: `/images/projects/openfield/${name}.jpg`,
  alt,
  width,
  height,
  caption,
});

export const openfield: Project = {
  slug: "openfield",
  title: "Openfield (OTIS)",
  subtitle: "Logo and website for an oil and gas services firm",
  description:
    "Logo and website for Openfield Technology and Integrated Services (OTIS), a Nigerian oil and gas services company.",
  intro:
    "Openfield Technology and Integrated Services Limited (OTIS) is a proudly Nigerian-owned firm providing engineering, procurement, construction and drilling support services to the oil and gas industry. I designed its logo and its website.",
  categories: ["Brand Identity", "Web Design"],
  year: "2024",
  role: "Brand and web designer — logo and website",
  client: "Openfield Technology and Integrated Services Limited",
  status: "Live",
  disciplines: ["Logo design", "Brand identity", "Website design"],
  tint: "#E8650A",
  liveUrl: "https://www.openfield.com.ng",
  cover: img(
    "cover",
    "The OTIS logo in white on an orange-to-yellow gradient: a sphere of diamond-shaped pixels beside the OTIS wordmark and “Openfield Technology and Integrated Services Limited”.",
    2400,
    1500,
  ),
  featured: false,
  order: 9,
  published: true,
  sections: [
    {
      id: "logo",
      eyebrow: "The logo",
      heading: "A globe built from points of energy",
      body: [
        "The OTIS mark is a sphere made of diamond-shaped pixels, warming from orange to yellow: a world built from many parts, and a nod to the energy industry the company serves. It sits beside a heavy OTIS wordmark with the full company name set underneath.",
        "The logo works in full colour on light and dark grounds, reversed out of the brand gradient, and in a single colour for one-colour print.",
      ],
      imageLayout: "grid",
      images: [
        img("logo-white", "The full-colour OTIS logo on white.", 1000, 1000),
        img("logo-black", "The OTIS logo with white wordmark on black.", 1000, 1000),
        img("logo-gradient", "The white OTIS logo on an orange-to-yellow gradient.", 1000, 1000),
        img("logo-mono", "The one-colour black OTIS logo on white.", 1000, 1000),
      ],
    },
    {
      id: "website",
      eyebrow: "The website",
      heading: "Innovating for a sustainable future",
      body: [
        "The website carries the logo's orange into a bold, industrial layout: condensed all-caps headlines, full-bleed photography from rigs and refineries, and orange calls to action on charcoal.",
        "It leads with OTIS's promise, then moves to its core services (drilling, procurement and construction), its mission and vision, certificates, values and its health, safety and environment policy.",
      ],
      images: [
        img(
          "website-hero",
          "The openfield.com.ng homepage hero: “Innovating for a sustainable future” over an offshore platform at sunset, with the OTIS logo in the header.",
          2000,
          1250,
        ),
      ],
    },
    {
      id: "content",
      eyebrow: "Services & story",
      heading: "Your one-stop shop for oil and gas services",
      body: [
        "OTIS offers engineering, procurement, construction and drilling support, along with outsourcing and manpower, design and production optimisation, instrumentation and marine services, all under strict health, safety and environmental standards.",
        "Its mission rests on five core values (honesty, integrity, friendliness, excellence and respect), and its vision is to become the leading and most preferred oil and gas support services firm in Africa.",
      ],
      images: [
        img("website-services", "The services section: “Innovating for a sustainable tomorrow in oil & gas”, with cards for supply chain, manpower and consultancy, and maintenance.", 1800, 951),
        img("website-mission", "The mission and vision section, headed “Gas gurus: your trusted advisors for oil & gas opportunities”, beside a photo of an offshore platform.", 1800, 1209),
      ],
      callout: "Pioneer in excellence.",
    },
  ],
};
