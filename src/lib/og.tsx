import { ImageResponse } from "next/og";
import { site } from "@/content/site";

export const ogSize = { width: 1200, height: 630 };

/** Shared Open Graph card used by the site and each case study. */
export function renderOgImage({ eyebrow, title }: { eyebrow: string; title: string }) {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: 72,
          background: "#f4f3ee",
          color: "#111110",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 16, fontSize: 26 }}>
          <div style={{ width: 16, height: 16, borderRadius: 999, background: "#0A6FC7" }} />
          <span style={{ fontWeight: 600 }}>{site.name}</span>
          <span style={{ color: "#6b6a64" }}>— {eyebrow}</span>
        </div>
        <div style={{ display: "flex", fontSize: title.length > 48 ? 68 : 84, lineHeight: 1.02, letterSpacing: -3, maxWidth: 1000 }}>
          {title}
        </div>
        <div style={{ display: "flex", justifyContent: "space-between", fontSize: 22, color: "#6b6a64", borderTop: "2px solid #dcdad2", paddingTop: 24 }}>
          <span>{site.role}</span>
          <span>{site.url.replace(/^https?:\/\//, "")}</span>
        </div>
      </div>
    ),
    ogSize,
  );
}
