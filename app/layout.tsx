import type { Metadata } from "next";
import type { CSSProperties, ReactNode } from "react";
import { Anton, Geist, Geist_Mono, Caveat_Brush } from "next/font/google";
import "./globals.css";

const anton = Anton({
  variable: "--font-anton",
  subsets: ["latin"],
  weight: "400",
  display: "swap",
});

const geist = Geist({
  variable: "--font-geist",
  subsets: ["latin"],
  display: "swap",
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
  display: "swap",
});

const caveatBrush = Caveat_Brush({
  variable: "--font-caveat-brush",
  subsets: ["latin"],
  weight: "400",
  display: "swap",
});

const FONT_CLASS_NAME = `${anton.variable} ${geist.variable} ${geistMono.variable} ${caveatBrush.variable}`;

const HTML_STYLE: CSSProperties & Record<"--font-geist-sans", string> = {
  // ensure any --font-geist-sans consumers also match
  "--font-geist-sans": "var(--font-geist)",
};

const BUILD_MODE_SCRIPT = {
  __html:
    '(function(){try{var p=location.search?new URLSearchParams(location.search).get("agents"):null;if(p==="on"||(p!=="off"&&localStorage.getItem("portfolio_agents")==="true"&&!matchMedia("(prefers-reduced-motion: reduce)").matches)){document.documentElement.classList.add("build-mode");}}catch(e){}})();',
};

export const metadata: Metadata = {
  title: "Komail Ahmad Khalil | Software Engineer & AI Specialist",
  description:
    "Portfolio of Komail Ahmad Khalil — Software Engineer and Data Science specialist in Full-Stack Development, Applied AI, Computer Vision, and Federated Machine Learning.",
  keywords: [
    "Komail Ahmad Khalil",
    "Software Engineer",
    "Data Science",
    "Full-Stack Developer",
    "Machine Learning",
    "Computer Vision",
    "Federated Learning",
    "Next.js",
    "FastAPI",
    "YOLOv8",
  ],
  authors: [{ name: "Komail Ahmad Khalil" }],
  icons: {
    icon: { url: "/me.png", type: "image/png" },
    shortcut: "/me.png",
    apple: "/me.png",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: ReactNode;
}>) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={FONT_CLASS_NAME}
      style={HTML_STYLE}
    >
      <head>
        <script dangerouslySetInnerHTML={BUILD_MODE_SCRIPT} />
      </head>
      <body>{children}</body>
    </html>
  );
}
