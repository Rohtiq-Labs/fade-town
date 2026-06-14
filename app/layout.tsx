import type { Metadata } from "next";
import { Cormorant_Garamond, Instrument_Sans } from "next/font/google";
import { GALLERY_VIDEOS, HERO_VIDEO_SRC } from "@/data/site-data";
import "./globals.css";

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["300", "400"],
  style: ["normal", "italic"],
  variable: "--font-cormorant",
});

const instrumentSans = Instrument_Sans({
  subsets: ["latin"],
  weight: ["400"],
  variable: "--font-instrument",
});

export const metadata: Metadata = {
  title: "Fade Town — Fades · Cuts · Grooming · Riyadh",
  description:
    "Precision fades, cuts & grooming. Riyadh's premier barbershop in Al Wurud.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${cormorant.variable} ${instrumentSans.variable}`}>
      <head>
        <link
          rel="preload"
          href={HERO_VIDEO_SRC}
          as="video"
          type="video/mp4"
          fetchPriority="high"
        />
        {GALLERY_VIDEOS.map((video) => (
          <link
            key={video.src}
            rel="preload"
            href={video.src}
            as="video"
            type="video/mp4"
            fetchPriority="low"
          />
        ))}
      </head>
      <body>{children}</body>
    </html>
  );
}
