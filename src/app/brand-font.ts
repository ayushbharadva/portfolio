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

export const colors = {
  ink: "#07070b",
  snow: "#f4f4f8",
  fog: "#a1a1b5",
  volt: "#c6ff3d",
  violet: "#8b5cf6",
};
