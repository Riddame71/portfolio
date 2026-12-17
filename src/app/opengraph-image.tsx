import { ImageResponse } from "next/og";
import { site } from "@/content/site";
import { caseStudies } from "@/content/case-studies";
import { ogFonts, OgChip, OgFrame, OgMark, ogSize } from "@/lib/og";

export const alt = `${site.name} — ${site.role}`;
export const size = ogSize;
export const contentType = "image/png";

export default function Image() {
  return new ImageResponse(
    (
      <OgFrame>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <OgMark label={site.domain} />
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: 12,
              padding: "10px 20px",
              borderRadius: 999,
              border: "1px solid rgba(110,231,183,0.3)",
              backgroundColor: "rgba(110,231,183,0.08)",
              color: "#6ee7b7",
              fontSize: 20,
            }}
          >
            <div style={{ display: "flex", width: 10, height: 10, borderRadius: 999, backgroundColor: "#6ee7b7" }} />
            {site.availability}
          </div>
        </div>

        <div style={{ display: "flex", flexDirection: "column" }}>
          <div
            style={{
              display: "flex",
              fontFamily: "Geist Mono",
              fontSize: 22,
              letterSpacing: 4,
              color: "#8e95a3",
              textTransform: "uppercase",
              whiteSpace: "pre",
            }}
          >
            {/* The name is the brightest thing in this line, not the faintest. */}
            <span style={{ color: "#eef0f5" }}>{site.name}</span>
            <span>{` · ${site.role}`}</span>
          </div>
          <div
            style={{
              display: "flex",
              marginTop: 22,
              fontSize: 66,
              fontWeight: 600,
              letterSpacing: -2.5,
              lineHeight: 1,
            }}
          >
            The product person who speaks
          </div>
          <div
            style={{
              display: "flex",
              marginTop: 6,
              fontFamily: "Instrument Serif",
              fontStyle: "italic",
              fontSize: 100,
              lineHeight: 1.05,
              color: "#c7d2fe",
            }}
          >
            business, code and AI.
          </div>
        </div>

        <div style={{ display: "flex", flexWrap: "wrap", gap: 10 }}>
          {caseStudies.map((c) => (
            <OgChip key={c.slug}>{c.name}</OgChip>
          ))}
        </div>
      </OgFrame>
    ),
    { ...size, fonts: ogFonts },
  );
}
