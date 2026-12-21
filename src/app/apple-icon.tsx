import { ImageResponse } from "next/og";
import { brandFonts, colors } from "./brand-font";

export const size = { width: 180, height: 180 };
export const contentType = "image/png";

// Home-screen icon for iOS, same mark as the tab icon.
export default async function AppleIcon() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          background: colors.background,
          fontFamily: "Space Grotesk",
          fontWeight: 700,
          fontSize: 120,
          color: colors.foreground,
          letterSpacing: -4,
        }}
      >
        A<span style={{ color: colors.accent }}>.</span>
      </div>
    ),
    { ...size, fonts: await brandFonts() },
  );
}
