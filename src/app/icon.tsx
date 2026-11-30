import { ImageResponse } from "next/og";
import { brandFonts, colors } from "./brand-font";

export const size = { width: 32, height: 32 };
export const contentType = "image/png";

// Browser tab icon: the nav logo ("A" + volt dot) on the site's ink background.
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
          background: colors.ink,
          borderRadius: 8,
          fontFamily: "Space Grotesk",
          fontWeight: 700,
          fontSize: 24,
          color: colors.snow,
          letterSpacing: -1,
        }}
      >
        A<span style={{ color: colors.volt }}>.</span>
      </div>
    ),
    { ...size, fonts: await brandFonts() },
  );
}
