import type { Metadata, Viewport } from "next";
import { Space_Grotesk, Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const display = Space_Grotesk({
  variable: "--nf-display",
  subsets: ["latin"],
  weight: ["500", "600", "700"],
});
const body = Inter({ variable: "--nf-body", subsets: ["latin"] });
const mono = JetBrains_Mono({ variable: "--nf-mono", subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Ayush Bharadva — React Native Engineer",
  description:
    "React Native engineer building production Android and iOS apps for smart home and connected devices: AI assistants, MQTT, WebRTC, BLE and the New Architecture.",
  openGraph: {
    title: "Ayush Bharadva — React Native Engineer",
    description:
      "Production React Native apps for smart homes, connected devices and AI assistants.",
    type: "website",
  },
};

export const viewport: Viewport = { themeColor: "#07070b" };

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body
        className={`${display.variable} ${body.variable} ${mono.variable} grain font-sans antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
