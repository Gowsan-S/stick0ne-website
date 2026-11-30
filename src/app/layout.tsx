import type { Metadata } from "next";
import { JetBrains_Mono, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import { siteConfig } from "@/config/siteConfig";
import { Analytics } from '@vercel/analytics/next';

const plusJakarta = Plus_Jakarta_Sans({
  variable: "--font-plus-jakarta",
  subsets: ["latin"],
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains-mono",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: `${siteConfig.appName} — Official Android App | Floating Screen Stickers`,
  description:
    "Stick0ne is a minimalist Android sticker overlay app independently built by solo developer Zer0. Explore 48 built-in stickers, draw monochrome doodles, create text badges, or cut out photos—and stick them transparently on your screen without altering your wallpaper.",
  authors: [{ name: siteConfig.developerName }],
  creator: siteConfig.developerName,
  keywords: [
    "Stick0ne",
    "Android sticker overlay",
    "screen stickers",
    "Android APK",
    "floating screen stickers",
  ],
  openGraph: {
    title: `${siteConfig.appName} — Official Android App`,
    description:
      "Stick custom graphics, doodles, text badges, and photo cutouts directly onto your Android screen glass without altering your wallpaper.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${plusJakarta.variable} ${jetbrainsMono.variable} h-full antialiased`}
    >
      <head>
        <script
          async
          src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-5090275316664848"
          crossOrigin="anonymous"
        />
      </head>
      <body className="min-h-full flex flex-col bg-[#FAFAFC] text-zinc-950 selection:bg-indigo-100 selection:text-indigo-950">
        {children}
        <Analytics />
      </body>
    </html>
  );
}
