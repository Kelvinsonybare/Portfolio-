import type { Metadata } from "next";
import { site } from "@/content/site";

interface PageMetaInput {
  title?: string;
  description?: string;
  /** Route path beginning with "/", used for the canonical URL. */
  path: string;
  /** Absolute or root-relative OG image; defaults to the route's generated image. */
  image?: string;
  type?: "website" | "article";
}

export function createMetadata({ title, description = site.description, path, image, type = "website" }: PageMetaInput): Metadata {
  const fullTitle = title ? `${title} — ${site.name}` : `${site.name} — ${site.role}`;
  return {
    title: fullTitle,
    description,
    alternates: { canonical: path },
    openGraph: {
      title: fullTitle,
      description,
      url: path,
      siteName: site.name,
      type,
      locale: "en_US",
      ...(image ? { images: [{ url: image }] } : {}),
    },
    twitter: {
      card: "summary_large_image",
      title: fullTitle,
      description,
      ...(image ? { images: [image] } : {}),
    },
  };
}
