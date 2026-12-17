import { ImageResponse } from "next/og";
import { notFound } from "next/navigation";
import { site } from "@/content/site";
import { caseStudies, getCaseStudy } from "@/content/case-studies";
import { ogFonts, OgChip, OgFrame, OgMark, ogSize } from "@/lib/og";

export const alt = `Case study by ${site.name}`;
export const size = ogSize;
export const contentType = "image/png";

export function generateStaticParams() {
  return caseStudies.map((c) => ({ slug: c.slug }));
}

export default async function Image({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const study = getCaseStudy(slug);
  if (!study) notFound();

  return new ImageResponse(
    (
      <OgFrame accent={study.accent} accent2={study.accent2}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <OgMark label={`${site.domain}/work`} />
          <div
            style={{
              display: "flex",
              fontFamily: "Geist Mono",
              fontSize: 20,
              letterSpacing: 4,
              color: "#a3a9b6",
              textTransform: "uppercase",
            }}
          >
            Case study {study.index}
          </div>
        </div>

        <div style={{ display: "flex", flexDirection: "column" }}>
          <div
            style={{
              display: "flex",
              fontFamily: "Geist Mono",
              fontSize: 22,
              letterSpacing: 4,
              color: study.accent,
              textTransform: "uppercase",
            }}
          >
            {study.domain}
          </div>
          <div
            style={{
              display: "flex",
              marginTop: 18,
              fontSize: 112,
              fontWeight: 600,
              letterSpacing: -5,
              lineHeight: 1,
            }}
          >
            {study.name}
          </div>
          <div
            style={{
              display: "flex",
              marginTop: 24,
              maxWidth: 980,
              fontSize: 34,
              lineHeight: 1.3,
              color: "#a3a9b6",
            }}
          >
            {study.tagline}
          </div>
        </div>

        {/* Name over role, and chips that never shrink: keeps both on one line each
            even beside Cloudpager's three wide chips. */}
        <div style={{ display: "flex", alignItems: "flex-end", justifyContent: "space-between", gap: 32 }}>
          <div style={{ display: "flex", flexDirection: "column", gap: 4, fontSize: 22, color: "#eef0f5" }}>
            {site.name}
            <span style={{ color: "#8e95a3" }}>{study.role}</span>
          </div>
          <div style={{ display: "flex", flexShrink: 0, gap: 10 }}>
            {study.platforms.slice(0, 4).map((p) => (
              <OgChip key={p}>{p}</OgChip>
            ))}
          </div>
        </div>
      </OgFrame>
    ),
    { ...size, fonts: ogFonts },
  );
}
