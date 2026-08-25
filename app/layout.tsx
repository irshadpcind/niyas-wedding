import type { Metadata, Viewport } from "next";
import { Allura, Cormorant_Garamond, Manrope, Noto_Serif_Malayalam } from "next/font/google";
import { Analytics } from "@vercel/analytics/next";
import "./globals.css";

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL
  ? process.env.NEXT_PUBLIC_SITE_URL
  : process.env.VERCEL_PROJECT_PRODUCTION_URL
    ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
    : "http://localhost:3000";

const cormorant = Cormorant_Garamond({
  variable: "--font-serif",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
});

const manrope = Manrope({
  variable: "--font-sans",
  subsets: ["latin"],
});

const allura = Allura({
  variable: "--font-script",
  subsets: ["latin"],
  weight: "400",
});

const malayalam = Noto_Serif_Malayalam({
  variable: "--font-malayalam",
  subsets: ["malayalam"],
  weight: ["400", "600"],
});

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: "Niyas & Salha — Wedding Invitation",
  description:
    "Join Niyas and Salha as they celebrate their wedding on Sunday, September 13, 2026.",
  openGraph: {
    title: "Niyas & Salha are getting married",
    description: "Sunday, September 13, 2026 · 4:00 PM–7:00 PM",
    images: [
      {
        url: "/images/wedding-invitation-share.jpg",
        width: 1200,
        height: 630,
        alt: "Wedding invitation for Niyas and Salha",
        type: "image/jpeg",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Niyas & Salha are getting married",
    description: "Sunday, September 13, 2026 · 4:00 PM–7:00 PM",
    images: ["/images/wedding-invitation-share.jpg"],
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#f3eee3",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body
        className={`${cormorant.variable} ${manrope.variable} ${allura.variable} ${malayalam.variable}`}
      >
        {children}
        <Analytics />
      </body>
    </html>
  );
}
