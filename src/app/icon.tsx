import { ImageResponse } from "next/og";
import { brandFonts, colors } from "./brand-font";

export const size = { width: 32, height: 32 };
export const contentType = "image/png";

// Browser tab icon: the nav logo ("A" + accent dot) on the site's dark background.
export default async function Icon() {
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
          borderRadius: 8,
          fontFamily: "Space Grotesk",
          fontWeight: 700,
          fontSize: 24,
          color: colors.foreground,
          letterSpacing: -1,
        }}
      >
        A<span style={{ color: colors.accent }}>.</span>
      </div>
    ),
    { ...size, fonts: await brandFonts() },
  );
}
