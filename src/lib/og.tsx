import { readFile } from "node:fs/promises";
import { join } from "node:path";
import type { ReactNode } from "react";
import { site } from "@/content/site";

export const ogSize = { width: 1200, height: 630 };

/*
 * Fonts for next/og (satori needs TTF/OTF — files live in src/assets/fonts).
 * Loaded once at module scope so the image routes stay statically prerendered.
 */
const fontDir = join(process.cwd(), "src", "assets", "fonts");
const [regular, semibold, serif, mono] = await Promise.all([
  readFile(join(fontDir, "Geist-Regular.ttf")),
  readFile(join(fontDir, "Geist-SemiBold.ttf")),
  readFile(join(fontDir, "InstrumentSerif-Italic.ttf")),
  readFile(join(fontDir, "GeistMono-Regular.ttf")),
]);

export const ogFonts = [
  { name: "Geist", data: regular, weight: 400 as const, style: "normal" as const },
  { name: "Geist", data: semibold, weight: 600 as const, style: "normal" as const },
  { name: "Instrument Serif", data: serif, weight: 400 as const, style: "italic" as const },
  { name: "Geist Mono", data: mono, weight: 400 as const, style: "normal" as const },
];

function rgba(hex: string, alpha: number) {
  const h = hex.replace("#", "");
  const n = parseInt(h.length === 3 ? h.replace(/./g, (c) => c + c) : h, 16);
  return `rgba(${(n >> 16) & 255}, ${(n >> 8) & 255}, ${n & 255}, ${alpha})`;
}

export function OgFrame({
  accent = "#818cf8",
  accent2 = "#22d3ee",
  children,
}: {
  accent?: string;
  accent2?: string;
  children: ReactNode;
}) {
  return (
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        padding: "60px 72px",
        backgroundColor: "#05060a",
        backgroundImage: `radial-gradient(circle at 8% 0%, ${rgba(accent, 0.42)} 0%, rgba(5,6,10,0) 48%), radial-gradient(circle at 100% 100%, ${rgba(accent2, 0.3)} 0%, rgba(5,6,10,0) 50%)`,
        fontFamily: "Geist",
        color: "#eef0f5",
      }}
    >
      {children}
    </div>
  );
}

export function OgMark({ label }: { label: string }) {
  return (
    <div style={{ display: "flex", alignItems: "center", gap: 18 }}>
      <div
        style={{
          display: "flex",
          width: 56,
          height: 56,
          borderRadius: 999,
          padding: 2,
          backgroundImage: "linear-gradient(135deg, #a5b4fc, #d8b4fe 45%, #7dd3fc)",
        }}
      >
        <div
          style={{
            display: "flex",
            width: "100%",
            height: "100%",
            borderRadius: 999,
            backgroundColor: "#0b0d14",
            alignItems: "center",
            justifyContent: "center",
            fontSize: 19,
            fontWeight: 600,
            letterSpacing: -0.5,
          }}
        >
          {site.initials}
        </div>
      </div>
      <div style={{ display: "flex", fontFamily: "Geist Mono", fontSize: 22, color: "#a3a9b6" }}>
        {label}
      </div>
    </div>
  );
}

export function OgChip({ children, color = "#a3a9b6" }: { children: ReactNode; color?: string }) {
  return (
    <div
      style={{
        display: "flex",
        alignItems: "center",
        padding: "10px 20px",
        borderRadius: 999,
        border: "1px solid rgba(255,255,255,0.12)",
        backgroundColor: "rgba(255,255,255,0.04)",
        fontSize: 20,
        color,
      }}
    >
      {children}
    </div>
  );
}
