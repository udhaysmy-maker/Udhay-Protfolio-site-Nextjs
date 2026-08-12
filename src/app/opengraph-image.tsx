import { ImageResponse } from "next/og";
import { BRAND } from "@/data/portfolio";

export const runtime = "edge";
export const alt = `${BRAND.name} — ${BRAND.roles.join(" · ")}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function OGImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          padding: "80px",
          background: "#030303",
          backgroundImage:
            "radial-gradient(1200px 600px at 15% -10%, rgba(79,70,229,0.35), transparent 60%), radial-gradient(900px 500px at 90% 10%, rgba(6,182,212,0.28), transparent 60%)",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 16,
            fontSize: 28,
            color: "#a1a1aa",
            letterSpacing: -1,
          }}
        >
          <div
            style={{
              display: "flex",
              width: 56,
              height: 56,
              borderRadius: 16,
              background: "linear-gradient(135deg, #6366f1, #22d3ee)",
              alignItems: "center",
              justifyContent: "center",
              color: "#000",
              fontWeight: 700,
              fontSize: 24,
            }}
          >
            {BRAND.short}
          </div>
          <span>{BRAND.name}</span>
        </div>
        <div
          style={{
            display: "flex",
            flexWrap: "wrap",
            marginTop: 48,
            fontSize: 68,
            fontWeight: 600,
            letterSpacing: -3,
            lineHeight: 1.05,
            color: "#ffffff",
            maxWidth: 980,
          }}
        >
          Websites, Mobile Apps &amp; AI Software That Grow Businesses.
        </div>
        <div
          style={{
            display: "flex",
            marginTop: 40,
            fontSize: 26,
            color: "#71717a",
          }}
        >
          {BRAND.roles.join("  ·  ")}
        </div>
      </div>
    ),
    { ...size }
  );
}
