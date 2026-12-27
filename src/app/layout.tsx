import type { Metadata, Viewport } from "next";
import { IBM_Plex_Mono, Instrument_Serif } from "next/font/google";
import "./globals.css";

const instrumentSerif = Instrument_Serif({
  subsets: ["latin"],
  weight: "400",
  style: ["normal", "italic"],
  variable: "--font-instrument-serif",
  display: "swap",
});

const ibmPlexMono = IBM_Plex_Mono({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-ibm-plex-mono",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://default-plus-home.vercel.app"),
  alternates: {
    canonical: "/",
  },
  title: "Default_Plus",
  description: "쓰고, 디자인하고, 구현합니다. 웹과 AI 도구 포트폴리오.",
  openGraph: {
    url: "https://default-plus-home.vercel.app",
    title: "Default_Plus",
    description: "쓰고, 디자인하고, 구현합니다.",
    type: "website",
    locale: "ko_KR",
    images: [
      {
        url: "/og-image-v2.png",
        width: 1200,
        height: 630,
        alt: "Default_Plus — Web · UI · AI Portfolio",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Default_Plus",
    description: "쓰고, 디자인하고, 구현합니다.",
    images: ["/og-image-v2.png"],
  },
};

export const viewport: Viewport = {
  themeColor: "#08090C",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="ko"
      className={`${instrumentSerif.variable} ${ibmPlexMono.variable}`}
    >
      <head>
        <link
          rel="preconnect"
          href="https://cdn.jsdelivr.net"
          crossOrigin="anonymous"
        />
        <link
          rel="preconnect"
          href="https://hangeul.pstatic.net"
          crossOrigin="anonymous"
        />
        <link
          rel="stylesheet"
          href="https://cdn.jsdelivr.net/gh/sun-typeface/SUIT@2/fonts/variable/woff2/SUIT-Variable.css"
        />
        <link
          rel="stylesheet"
          href="https://hangeul.pstatic.net/hangeul_static/css/maru-buri.css"
        />
      </head>
      <body className="obsidian-grain bg-obsidian text-ink antialiased selection:bg-accent selection:text-obsidian">
        {children}
      </body>
    </html>
  );
}
