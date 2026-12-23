import type { Metadata, Viewport } from "next";
import { Archivo, Geist_Mono } from "next/font/google";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { profile } from "@/data/content";
import "./globals.css";

const sans = Archivo({ variable: "--nf-sans", subsets: ["latin"], axes: ["wdth"] });
const mono = Geist_Mono({ variable: "--nf-mono", subsets: ["latin"], preload: false });

const title = `${profile.name}, ${profile.headline} | ${profile.subline}`;
const description =
  "AI engineer in Ahmedabad, India, with 3+ years of production software experience. LLM applications, tool calling, agents, RAG and Python backends.";

export const metadata: Metadata = {
  metadataBase: new URL(profile.siteUrl),
  title: { default: title, template: `%s | ${profile.name}` },
  description,
  openGraph: { title, description, url: "/", siteName: profile.name, type: "website" },
  twitter: { card: "summary_large_image", title, description },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#ff4a1c" },
    { media: "(prefers-color-scheme: dark)", color: "#170619" },
  ],
};

// Runs before first paint: a saved choice wins, otherwise follow the device setting.
const themeScript = `try{var t=localStorage.getItem("theme")}catch(e){}if(t!=="light"&&t!=="dark"){t=matchMedia("(prefers-color-scheme: dark)").matches?"dark":"light"}document.documentElement.dataset.theme=t`;

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${sans.variable} ${mono.variable}`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body className="font-sans text-base leading-relaxed antialiased">
        <Header />
        <main id="main">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
