import type { Metadata } from "next";
import "./globals.css";
import SmoothScroll from "@/lib/SmoothScroll";
import ReducedMotionProvider from "@/lib/ReducedMotionProvider";
import CustomCursor from "@/components/cursor/CustomCursor";
import PageIntro from "@/components/intro/PageIntro";
import PageTransition from "@/components/page-transition/PageTransition";

import type { Viewport } from "next";

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
};

export const metadata: Metadata = {
  title: "Studio — Premium Digital Experiences",
  description: "Award-winning creative studio crafting cinematic digital experiences for brands that demand the extraordinary.",
  keywords: ["digital studio", "web design", "motion design", "brand identity", "creative direction"],
  authors: [{ name: "Studio" }],
  openGraph: {
    title: "Studio — Premium Digital Experiences",
    description: "Award-winning creative studio crafting cinematic digital experiences.",
    url: "https://studio.com",
    siteName: "Studio",
    type: "website",
    images: [
      {
        url: "https://studio.com/og-image.png",
        width: 1200,
        height: 630,
        alt: "Studio — Premium Digital Experiences",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Studio — Premium Digital Experiences",
    description: "Award-winning creative studio crafting cinematic digital experiences.",
    images: ["https://studio.com/og-image.png"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true },
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://api.fontshare.com" />
        <link
          href="https://api.fontshare.com/v2/css?f[]=clash-display@400,500,600,700&f[]=satoshi@400,500,700&display=swap"
          rel="stylesheet"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=JetBrains+Mono:wght@400;500&display=swap"
          rel="stylesheet"
        />
      </head>
      <body>
        <ReducedMotionProvider>
          <SmoothScroll>
            <PageIntro />
            <PageTransition />
            <CustomCursor />
            {children}
          </SmoothScroll>
        </ReducedMotionProvider>
      </body>
    </html>
  );
}
