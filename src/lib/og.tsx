import { readFileSync } from "node:fs";
import path from "node:path";
import { ImageResponse } from "next/og";
import { site } from "@/content/site";
import { KS_PATH, KS_VIEWBOX } from "@/components/brand/KsMark";

export const ogSize = { width: 1200, height: 630 };

/* The share cards are dark, like the site after dark: ink navy, the blue glow
   rising from a corner, a little film grain, and Bricolage for the type. */
const INK = "#0a1420";
const FG = "#e8edf2";
const MUTED = "#98a6b5";
const BLUE = "#4aa8f0";

/** Project colours that are too dark to see on navy fall back to the site blue. */
function visible(hex?: string) {
  if (!hex || !/^#[0-9a-f]{6}$/i.test(hex)) return BLUE;
  const [r, g, b] = [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16) / 255);
  return 0.2126 * r + 0.7152 * g + 0.0722 * b < 0.28 ? BLUE : hex;
}
const dataUrl = (buf: Buffer, type: string) => `data:${type};base64,${buf.toString("base64")}`;

// Each file is named in full so the build only bundles these, not the whole project.
const fontDir = path.join(process.cwd(), "node_modules", "@fontsource", "bricolage-grotesque", "files");
const assetDir = path.join(process.cwd(), "src", "lib", "og-assets");
const fonts = () => [
  { name: "Bricolage", data: readFileSync(path.join(fontDir, "bricolage-grotesque-latin-400-normal.woff")), weight: 400 as const, style: "normal" as const },
  { name: "Bricolage", data: readFileSync(path.join(fontDir, "bricolage-grotesque-latin-700-normal.woff")), weight: 700 as const, style: "normal" as const },
  { name: "Bricolage", data: readFileSync(path.join(fontDir, "bricolage-grotesque-latin-800-normal.woff")), weight: 800 as const, style: "normal" as const },
];
const grain = () => dataUrl(readFileSync(path.join(assetDir, "grain.png")), "image/png");

function Mark({ height }: { height: number }) {
  const [, , w, h] = KS_VIEWBOX.split(" ").map(Number);
  return (
    <svg viewBox={KS_VIEWBOX} width={(height * w) / h} height={height} fill={FG}>
      <path d={KS_PATH} />
    </svg>
  );
}

/** The frame every card shares: background, glow, grain, the mark and the footer line. */
function Frame({ children, glowX = "88%", label }: { children: React.ReactNode; glowX?: string; label: string }) {
  return (
    <div style={{ width: "100%", height: "100%", display: "flex", position: "relative", background: INK, color: FG, fontFamily: "Bricolage" }}>
      <div
        style={{
          position: "absolute",
          top: 0,
          left: 0,
          width: 1200,
          height: 630,
          display: "flex",
          backgroundImage: `radial-gradient(circle at ${glowX} 118%, rgba(191,230,255,0.5) 0px, rgba(92,192,255,0.38) 120px, rgba(31,134,230,0.28) 260px, rgba(10,70,160,0.14) 420px, rgba(10,20,32,0) 560px)`,
        }}
      />
      <div style={{ position: "absolute", top: 0, left: 0, width: 1200, height: 630, display: "flex", backgroundImage: `url(${grain()})`, backgroundRepeat: "repeat", backgroundSize: "160px 160px" }} />
      <div style={{ position: "relative", display: "flex", flexDirection: "column", justifyContent: "space-between", width: "100%", padding: "56px 64px" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 18 }}>
          <Mark height={34} />
          <span style={{ fontSize: 24, color: MUTED }}>{label}</span>
        </div>
        {children}
        <div style={{ display: "flex", justifyContent: "space-between", fontSize: 22, color: MUTED, borderTop: "1px solid #1d2b3b", paddingTop: 22 }}>
          <span>{site.role}, Lagos</span>
          <span style={{ color: FG }}>{site.url.replace(/^https?:\/\//, "")}</span>
        </div>
      </div>
    </div>
  );
}

/** The home card: the name, the line, and the avatar in the glow. */
export function renderHomeOg() {
  const avatar = dataUrl(readFileSync(path.join(assetDir, "kelvin-avatar.png")), "image/png");
  return new ImageResponse(
    (
      <Frame label="Portfolio">
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          <div style={{ display: "flex", flexDirection: "column" }}>
            <div style={{ display: "flex", flexDirection: "column", fontSize: 128, fontWeight: 800, lineHeight: 0.88, letterSpacing: -6 }}>
              <span>Kelvin</span>
              <span style={{ paddingLeft: 90 }}>Sonybare</span>
            </div>
            <span style={{ marginTop: 30, fontSize: 34, fontWeight: 400, lineHeight: 1.2, color: MUTED, maxWidth: 640 }}>
              I turn complex problems into thoughtful digital products.
            </span>
          </div>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={avatar} width={300} height={331} style={{ marginRight: 10 }} alt="" />
        </div>
      </Frame>
    ),
    { ...ogSize, fonts: fonts() },
  );
}

/** A case study card: what it is, the project in big type, and its cover. */
export function renderOgImage({ eyebrow, title, line, cover, tint }: { eyebrow: string; title: string; line?: string; cover?: string; tint?: string }) {
  // Case cards are generated at build time, so the cover is read then and kept out of the server bundle.
  const img = cover
    ? dataUrl(readFileSync(path.join(/*turbopackIgnore: true*/ process.cwd(), "public", cover)), cover.endsWith(".png") ? "image/png" : "image/jpeg")
    : undefined;
  return new ImageResponse(
    (
      <Frame label={eyebrow} glowX="12%">
        <div style={{ display: "flex", alignItems: "center", gap: 48 }}>
          <div style={{ display: "flex", flexDirection: "column", flex: 1 }}>
            <span style={{ fontSize: title.length > 14 ? 76 : 104, fontWeight: 800, lineHeight: 0.92, letterSpacing: -4 }}>{title}</span>
            {line && <span style={{ marginTop: 24, fontSize: 30, lineHeight: 1.25, color: MUTED, maxWidth: 520 }}>{line}</span>}
            <div style={{ display: "flex", marginTop: 30, width: 72, height: 8, borderRadius: 8, background: visible(tint) }} />
          </div>
          {img && (
            <div style={{ display: "flex", width: 520, height: 325, borderRadius: 24, overflow: "hidden", border: "1px solid #31445a" }}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={img} width={520} height={325} style={{ objectFit: "cover" }} alt="" />
            </div>
          )}
        </div>
      </Frame>
    ),
    { ...ogSize, fonts: fonts() },
  );
}
