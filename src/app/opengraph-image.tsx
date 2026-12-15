import { ogSize, renderHomeOg } from "@/lib/og";

export const alt = "Kelvin Sonybare, Product Designer & Design Engineer: I turn complex problems into thoughtful digital products.";
export const size = ogSize;
export const contentType = "image/png";

export default function Image() {
  return renderHomeOg();
}
