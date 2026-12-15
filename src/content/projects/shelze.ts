import type { Project } from "@/lib/types";

// Source: Kelvin's "Shelze Branding" PDF, the 27-page Shelze Professional
// Services brand identity guidelines (Build: SPS // 2020), credited to Kelvin
// Sonybare on its closing page. Company facts (founded 2011; accounting,
// management consulting, financial advisory and tax for SMEs) come from the
// guide's own introduction. Images are pages from that guide; the cover is a
// composition of its logo and roll-up banner pages.
const img = (name: string, alt: string, width = 1800, height = 1080, caption?: string) => ({
  src: `/images/projects/shelze/${name}.jpg`,
  alt,
  width,
  height,
  caption,
});

export const shelze: Project = {
  slug: "shelze",
  title: "Shelze Professional Services",
  subtitle: "Brand identity and guidelines for an accounting and advisory firm",
  description:
    "A full brand identity for Shelze Professional Services, a Nigerian accounting and advisory firm: logo, colour and type, stationery, campaign, merchandise and web, documented in a 27-page brand guide.",
  intro:
    "Shelze helps Nigerian small and medium businesses with accounting, management consulting, financial advisory and tax. The firm needed to look as dependable as the work it does, and the same everywhere it shows up. I designed the identity and wrote it down as a 27-page guide, so anyone producing Shelze material, inside or outside the company, gets it right.",
  categories: ["Brand Identity"],
  year: "2020",
  role: "Brand designer — logo, identity system and guidelines",
  client: "Shelze Professional Services",
  disciplines: ["Logo design", "Brand guidelines", "Colour & typography", "Stationery", "Campaign design", "Merchandise", "Web mockups"],
  tint: "#008F29",
  cover: img(
    "cover-2020",
    "Shelze feature banner: the Shelze Professional Services logo on deep green with neon-green dotted diagonals, beside two roll-up banners reading “You take the credit, we process the debit”.",
    2400,
    1500,
  ),
  results: [
    { value: "27", label: "Pages of brand guidelines", kind: "scope" },
    { value: "3", label: "Core colours, each with a tint scale", kind: "scope" },
    { value: "2", label: "Logo lockups, with minimum sizes", kind: "scope" },
    { value: "10+", label: "Applications, from letterhead to website", kind: "scope" },
  ],
  featured: false,
  order: 6.5,
  published: true,
  sections: [
    {
      id: "brief",
      eyebrow: "The brief",
      heading: "Trust, made visible",
      body: [
        "Founded in 2011, Shelze sits in a category where clients hand over their books, their tax and their plans. The brand had one job: look credible and calm enough to deserve that trust, while still feeling modern and ambitious, like the growing businesses it serves.",
        "The answer was a system, not just a logo. The guide sets out the mark, the colours, the type and the layouts, with a short reason for each, so the brand stays consistent across print, events, merchandise and the web.",
      ],
      images: [
        img("guidelines-cover", "The cover of the Shelze brand guidelines: “Brand Guidelines, Identity and Visuals” in white on deep green, with neon-green dotted diagonals and the Shelze logo in the corner."),
      ],
    },
    {
      id: "logo",
      eyebrow: "The logo",
      heading: "A symbol and a name with a fixed relationship",
      body: [
        "The mark pairs a stylised S, set on a tilted dark tile backed by a neon-lime layer, with the Shelze wordmark and “Professional Services” in spaced capitals. The symbol stands for customer satisfaction; the logotype is modern but refined, and highly legible.",
        "The symbol and the name always keep the same relationship. The symbol can also stand alone as the alternate logo, for small spaces.",
      ],
      images: [
        img("logo", "The corporate logo page: the alternate logo (the S symbol alone) and the full logo with symbol and logotype, with notes on the standard logo and the recommended file formats."),
      ],
    },
    {
      id: "rules",
      eyebrow: "Logo rules",
      heading: "Clear space and minimum sizes",
      body: [
        "An exclusion zone, drawn on a construction grid, keeps other graphics and text away from the mark. Minimum sizes keep it legible: 20 mm for the full logo and 5 mm for the symbol on its own.",
      ],
      imageLayout: "grid",
      images: [
        img("construction", "The logo construction page: the Shelze logo on a grid showing the exclusion zone around the mark."),
        img("minimum-sizes", "The minimum application sizes page: the full logo at 30, 20 and 10 mm and the alternate logo down to 5 mm."),
      ],
    },
    {
      id: "colour",
      eyebrow: "Colour & type",
      heading: "Forest Green, Neon Lime and White",
      body: [
        "Forest Green carries the trust, Neon Lime brings the energy, and White keeps everything clear. Each colour comes with a tint scale from 100% down to 20%, and the guide lists HEX, RGB and CMYK values so print and screen match.",
        "Lato is the brand typeface for headings and body copy, with Verdana as the second family. Both are clean, open sans-serifs that stay readable in dense financial documents.",
      ],
      swatches: [
        { name: "Forest Green", hex: "#008F29", use: "Primary" },
        { name: "Neon Lime", hex: "#D3FF00", use: "Primary" },
        { name: "White", hex: "#FFFFFF", use: "Primary" },
      ],
      imageLayout: "grid",
      images: [
        img("colour", "The primary colour system page: Forest Green #008F29, Neon Lime #D3FF00 and White, each with tints from 100% to 20% and its HEX, CMYK and RGB values."),
        img("typography", "The primary corporate font page: specimens of Lato and Verdana with sample headers and paragraphs."),
      ],
    },
    {
      id: "stationery",
      eyebrow: "Stationery",
      heading: "Every letter is a piece of the brand",
      body: [
        "Every time a client opens a Shelze letter, they should recognise the firm before they read a word. The letterhead, business card and envelope share one layout language: the logo top left and a curved green band along the bottom edge.",
      ],
      imageLayout: "grid-3",
      images: [
        img("letterhead", "The corporate letterhead page: an A4 letter with the Shelze logo, body text, a signature and a green curved band along the bottom."),
        img("business-card", "The corporate business card page: the front with name, title and contact details and the back with the logo on white, both with the green curved band."),
        img("envelope", "The corporate envelope page: a DL envelope with the logo and return address, and its dark green back flap."),
      ],
    },
    {
      id: "campaign",
      eyebrow: "Campaign",
      heading: "You take the credit. We process the debit.",
      body: [
        "The roll-up banners play on an accounting pun: the client takes the credit for their growth, while Shelze does the behind-the-scenes work of keeping the books. A diagonal neon-green cut divides a warm, human photo from the message, picking up the brand's dotted diagonals.",
      ],
      images: [
        img("roll-up-banners", "Three Shelze roll-up banners: a smiling man with headphones at a laptop above a diagonal green cut, with “You take the credit, we process the debit” in white and neon green."),
      ],
      callout: "You take the credit. We process the debit.",
    },
    {
      id: "imagery",
      eyebrow: "Imagery",
      heading: "Photography that says trust",
      body: [
        "Full-page images break up the guide, each with a short line about what Shelze stands for: “Trust the accounting to us” and “Success is about value and trust”.",
      ],
      imageLayout: "grid",
      images: [
        img("trust", "A man in a suit holds a small neon-green umbrella over stacks of coins, with the line “Trust the accounting to us”."),
        img("value-and-trust", "A double-exposure portrait of a thoughtful man in glasses blended with data and city imagery, with the line “Success is about value and trust”."),
      ],
    },
    {
      id: "merchandise",
      eyebrow: "Merchandise",
      heading: "Worn by the team, carried by clients",
      body: [
        "On staff wear and giveaways the logo switches between the full lockup and the symbol, always on brand colours: white and black T-shirts and a cap, wristbands in green, white and dark green, and dark green pens.",
      ],
      imageLayout: "grid-3",
      images: [
        img("outfits", "Branded outfits: a white T-shirt, a black T-shirt and a black cap, each with the Shelze logo."),
        img("wristbands", "Branded wristbands in green, white and dark green, printed with the Shelze logo."),
        img("pens", "Three dark green branded pens with the Shelze logo in white and green."),
      ],
    },
    {
      id: "digital",
      eyebrow: "Digital",
      heading: "The same brand on every screen",
      body: [
        "The identity carries onto the web: a responsive site design shown on desktop, laptop, tablet and phone, with the green bands, clear type and confident photography of the print work.",
      ],
      imageLayout: "grid",
      images: [
        img("website", "The Shelze website design on a desktop, laptop, tablet and phone, with the headline “Helping you every step of the way” over a dark financial chart photo."),
        img("apptech", "The Shelze site on a tablet and two phones: a homepage with a photo of a woman reading at a laptop and a green Subscribe button."),
      ],
      callout: "Dependable enough to trust with the books, modern enough to grow with.",
    },
  ],
};
