import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";
import { profile } from "@/data/content";

// Icons and share images can't read the site's CSS, so its typeface and colours are repeated here.
const colors = { plate: "#ff4a1c", text: "#1d0a1f" };

// Read from @fontsource at build time, so no network fetch is needed.
const file = (weight: number) => readFile(join(process.cwd(), `node_modules/@fontsource/archivo/files/archivo-latin-${weight}-normal.woff`));

async function fonts() {
  const [regular, bold] = await Promise.all([file(600), file(800)]);
  return [
    { name: "Archivo", data: regular, weight: 600 as const, style: "normal" as const },
    { name: "Archivo", data: bold, weight: 800 as const, style: "normal" as const },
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
          fontFamily: "Archivo",
          fontWeight: 800,
          fontSize: size * 0.56,
          letterSpacing: size * -0.035,
          color: colors.text,
        }}
      >
        AB
      </div>
    ),
    { width: size, height: size, fonts: await fonts() },
  );
}

/** The preview card shown when a page is shared: two big lines, then one sentence. */
export async function shareImage(first: string, second: string, line: string, background = colors.plate) {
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
          background,
          color: colors.text,
          fontFamily: "Archivo",
        }}
      >
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ fontSize: 132, fontWeight: 800, lineHeight: 1, letterSpacing: -6 }}>{first}</div>
          <div style={{ marginTop: 6, fontSize: second.length > 14 ? 56 : 132, fontWeight: 800, lineHeight: 1.05, letterSpacing: second.length > 14 ? -2.5 : -6, color: second.length > 14 ? colors.text : "#ffffff" }}>{second}</div>
        </div>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ fontSize: 34, fontWeight: 600, lineHeight: 1.35, maxWidth: 1000 }}>{line}</div>
          <div style={{ marginTop: 28, fontSize: 26, fontWeight: 600 }}>{new URL(profile.siteUrl).host}</div>
        </div>
      </div>
    ),
    { width: 1200, height: 630, fonts: await fonts() },
  );
}
