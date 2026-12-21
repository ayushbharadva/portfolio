import { ImageResponse } from "next/og";
import { brandFonts, colors } from "./brand-font";

export const alt = "Ayush Bharadva, Applied AI Engineer, Python Backend & LLM Applications";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

// Link preview image (LinkedIn, Slack, X, etc.) in the site's dark theme.
export default async function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "64px 80px",
          background: colors.background,
          fontFamily: "Space Grotesk",
          color: colors.foreground,
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 14,
            alignSelf: "flex-start",
            padding: "10px 22px",
            borderRadius: 999,
            border: "1px solid rgba(255,255,255,0.12)",
            background: "rgba(255,255,255,0.04)",
            fontSize: 24,
            fontWeight: 500,
            color: colors.muted,
          }}
        >
          <div
            style={{
              width: 12,
              height: 12,
              borderRadius: 999,
              background: colors.accent,
            }}
          />
          Applied AI Engineer · Python Backend & LLM Applications
        </div>

        <div style={{ display: "flex", flexDirection: "column" }}>
          <div
            style={{
              fontSize: 132,
              fontWeight: 700,
              lineHeight: 0.95,
              letterSpacing: -5,
            }}
          >
            Ayush Bharadva
          </div>
          <div
            style={{
              marginTop: 32,
              fontSize: 36,
              fontWeight: 500,
              lineHeight: 1.3,
              color: colors.muted,
              maxWidth: 940,
            }}
          >
            LLM applications, agentic workflows, RAG and Python/FastAPI
            backends.
          </div>
        </div>

        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            fontSize: 26,
            fontWeight: 500,
            color: colors.muted,
          }}
        >
          <div style={{ display: "flex", fontWeight: 700, color: colors.foreground, fontSize: 34 }}>
            Ayush<span style={{ color: colors.accent }}>.</span>
          </div>
          <div style={{ display: "flex" }}>portfolio-ayushbharadva.vercel.app</div>
        </div>
      </div>
    ),
    { ...size, fonts: await brandFonts() },
  );
}
