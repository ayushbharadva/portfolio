import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";
import { profile } from "@/data/content";

// Icons and share images can't read the site's CSS, so its typeface and colours are repeated here.
const colors = { plate: "#f3f4f5", text: "#23272e", muted: "#5a616b", signal: "#3d5c7c" };

// Read from @fontsource at build time, so no network fetch is needed.
const file = (weight: number) => readFile(join(process.cwd(), `node_modules/@fontsource/instrument-sans/files/instrument-sans-latin-${weight}-normal.woff`));

async function fonts() {
  const [regular, bold] = await Promise.all([file(500), file(600)]);
  return [
    { name: "Instrument Sans", data: regular, weight: 500 as const, style: "normal" as const },
    { name: "Instrument Sans", data: bold, weight: 600 as const, style: "normal" as const },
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
          background: colors.text,
          borderRadius: radius,
          fontFamily: "Instrument Sans",
          fontWeight: 600,
          fontSize: size * 0.5,
          letterSpacing: size * -0.035,
          color: colors.plate,
        }}
      >
        AB
      </div>
    ),
    { width: size, height: size, fonts: await fonts() },
  );
}

/** The preview card shown when a page is shared: a name, what it is, then one sentence. */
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
          padding: "72px 80px 64px",
          background: "linear-gradient(120deg, #c9d6e2 0%, #e6e9ec 48%, #ecdfd5 100%)",
          color: colors.text,
          fontFamily: "Instrument Sans",
          fontWeight: 500,
        }}
      >
        <div style={{ display: "flex", flexDirection: "column", letterSpacing: -3 }}>
          <div style={{ fontSize: 104, lineHeight: 1.08 }}>{first}</div>
          <div style={{ fontSize: second.length > 14 ? 48 : 104, letterSpacing: second.length > 14 ? -1 : -3, marginTop: second.length > 14 ? 10 : 0, lineHeight: 1.12, color: colors.signal }}>{second}</div>
        </div>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ fontSize: 34, lineHeight: 1.4, maxWidth: 1000 }}>{line}</div>
          <div style={{ marginTop: 28, fontSize: 26, color: colors.muted }}>{new URL(profile.siteUrl).host}</div>
        </div>
      </div>
    ),
    { width: 1200, height: 630, fonts: await fonts() },
  );
}
