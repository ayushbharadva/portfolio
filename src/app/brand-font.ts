import { readFile } from "node:fs/promises";
import { join } from "node:path";

// Space Grotesk (the site's display font) for images generated with next/og.
// Read from @fontsource at build time so no network fetch is needed.
const fontDir = join(
  process.cwd(),
  "node_modules/@fontsource/space-grotesk/files",
);

export async function brandFonts() {
  const [medium, bold] = await Promise.all([
    readFile(join(fontDir, "space-grotesk-latin-500-normal.woff")),
    readFile(join(fontDir, "space-grotesk-latin-700-normal.woff")),
  ]);
  return [
    { name: "Space Grotesk", data: medium, weight: 500 as const, style: "normal" as const },
    { name: "Space Grotesk", data: bold, weight: 700 as const, style: "normal" as const },
  ];
}

// Dark-theme palette from globals.css, for images that can't read CSS variables.
export const colors = {
  background: "#0c0e12",
  foreground: "#e7e9ec",
  muted: "#959ca6",
  accent: "#5fd4c4",
};
