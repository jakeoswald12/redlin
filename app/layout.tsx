import type { Metadata } from "next";
import { Inter_Tight, JetBrains_Mono, Space_Mono } from "next/font/google";
import "./globals.css";

const sans = Inter_Tight({
  subsets: ["latin", "latin-ext"],
  variable: "--font-sans",
  display: "swap",
});

const display = Space_Mono({
  subsets: ["latin", "latin-ext"],
  weight: ["400", "700"],
  variable: "--font-display",
  display: "swap",
});

const mono = JetBrains_Mono({
  subsets: ["latin", "latin-ext"],
  variable: "--font-mono",
  display: "swap",
});

export const metadata: Metadata = {
  title: "redlīn · AI QA/QC for architecture teams",
  description:
    "redlīn checks every sheet of a permit set against your prototype and change notices, and fills in your code review with the section cited on every answer.",
  openGraph: {
    title: "redlīn · The first redline, before your reviewer opens the set",
    description:
      "AI QA/QC for architecture teams. Drawing checks against your prototype, code review with cited sections.",
    type: "website",
  },
};

// Sets the theme before first paint: a saved choice, else the system setting.
const themeScript = `(function(){try{var t=localStorage.getItem("theme");if(t!=="light"&&t!=="dark"){t=matchMedia("(prefers-color-scheme: dark)").matches?"dark":"light"}document.documentElement.dataset.theme=t}catch(e){}})();`;

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="en"
      className={`${sans.variable} ${mono.variable} ${display.variable}`}
      suppressHydrationWarning
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body>{children}</body>
    </html>
  );
}
