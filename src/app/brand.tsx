import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";
import { profile } from "@/data/content";

// Icons and share images can't read the site's CSS, so its typeface and colours are repeated here.
const colors = { plate: "linear-gradient(155deg, #4263f3, #1e36b8)", text: "#ffffff", soft: "#c9d4ff" };

// Read from @fontsource at build time, so no network fetch is needed.
const file = (weight: number) => readFile(join(process.cwd(), `node_modules/@fontsource/geist/files/geist-latin-${weight}-normal.woff`));

async function fonts() {
  const [regular, bold] = await Promise.all([file(500), file(600)]);
  return [
    { name: "Geist", data: regular, weight: 500 as const, style: "normal" as const },
    { name: "Geist", data: bold, weight: 600 as const, style: "normal" as const },
  ];
}

export async function iconImage(size: number, radius: number) {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          background: colors.plate,
          borderRadius: radius,
          fontFamily: "Geist",
          fontWeight: 600,
          fontSize: size * 0.56,
          letterSpacing: size * -0.035,
          color: colors.text,
        }}
      >
        A<span style={{ color: colors.soft }}>B</span>
      </div>
    ),
    { width: size, height: size, fonts: await fonts() },
  );
}

/** The preview card shown when a page is shared: two big lines, then one sentence. */
export async function shareImage(first: string, second: string, line: string) {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "68px 72px 60px",
          background: colors.plate,
          color: colors.text,
          fontFamily: "Geist",
        }}
      >
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ fontSize: 118, fontWeight: 600, lineHeight: 1, letterSpacing: -6 }}>{first}</div>
          <div style={{ marginTop: 6, fontSize: second.length > 14 ? 60 : 118, fontWeight: 600, lineHeight: 1.05, letterSpacing: second.length > 14 ? -2.5 : -6, color: colors.soft }}>{second}</div>
        </div>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ fontSize: 34, fontWeight: 500, lineHeight: 1.35, maxWidth: 1000 }}>{line}</div>
          <div style={{ marginTop: 28, fontSize: 26, fontWeight: 500, color: colors.soft }}>{new URL(profile.siteUrl).host}</div>
        </div>
      </div>
    ),
    { width: 1200, height: 630, fonts: await fonts() },
  );
}
