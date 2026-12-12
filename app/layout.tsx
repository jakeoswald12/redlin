import type { Metadata } from "next";
import { Inter_Tight, JetBrains_Mono, Space_Mono } from "next/font/google";
import "./globals.css";
import { GRID_SNAP_JS } from "./gridsnap-script";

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

// Before first paint: the theme (a saved choice, else light), and hold the
// page hidden until gridsnap-script.ts has laid it out on the grid.
const themeScript = `(function(){var d=document.documentElement;d.classList.add("gs-wait");setTimeout(function(){d.classList.remove("gs-wait")},3000);try{var t=localStorage.getItem("theme");if(t!=="dark"){t="light"}d.dataset.theme=t}catch(e){}})();`;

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
      <body>
        {children}
        <script dangerouslySetInnerHTML={{ __html: GRID_SNAP_JS }} />
      </body>
    </html>
  );
}
