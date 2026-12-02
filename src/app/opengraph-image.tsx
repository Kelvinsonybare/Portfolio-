import { hero } from "@/content/site";
import { ogSize, renderOgImage } from "@/lib/og";

export const alt = "Kelvin Sonybare — Product Designer & Design Engineer";
export const size = ogSize;
export const contentType = "image/png";

export default function Image() {
  return renderOgImage({ eyebrow: "Portfolio", title: hero.headline });
}
