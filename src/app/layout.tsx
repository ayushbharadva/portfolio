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

const siteTitle = "Ayush Bharadva — Software Engineer · AI & Full Stack";
const siteDescription =
  "Software engineer building AI-powered, production-ready products end to end: LLM features, Python backends, and web and mobile apps.";

export const metadata: Metadata = {
  metadataBase: new URL("https://portfolio-ayushbharadva.vercel.app"),
  title: siteTitle,
  description: siteDescription,
  openGraph: {
    title: siteTitle,
    description: siteDescription,
    url: "/",
    siteName: "Ayush Bharadva",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: siteTitle,
    description: siteDescription,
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
