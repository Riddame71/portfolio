import { ImageResponse } from "next/og";

export const size = { width: 180, height: 180 };
export const contentType = "image/png";

export default function AppleIcon() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          backgroundColor: "#05060a",
          backgroundImage:
            "radial-gradient(circle at 20% 0%, rgba(99,102,241,0.45) 0%, rgba(5,6,10,0) 60%), radial-gradient(circle at 100% 100%, rgba(34,211,238,0.3) 0%, rgba(5,6,10,0) 55%)",
        }}
      >
        <svg width="112" height="112" viewBox="0 0 64 64">
          <defs>
            <linearGradient id="g" x1="8" y1="8" x2="56" y2="56" gradientUnits="userSpaceOnUse">
              <stop offset="0" stopColor="#a5b4fc" />
              <stop offset="0.5" stopColor="#d8b4fe" />
              <stop offset="1" stopColor="#7dd3fc" />
            </linearGradient>
          </defs>
          <path
            d="M21 16v17.5a11 11 0 0 0 22 0V16"
            fill="none"
            stroke="url(#g)"
            strokeWidth="7"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </div>
    ),
    { ...size },
  );
}
