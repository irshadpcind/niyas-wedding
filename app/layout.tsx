import type { Metadata, Viewport } from "next";
import { Allura, Cormorant_Garamond, Manrope } from "next/font/google";
import "./globals.css";

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL
  ? process.env.NEXT_PUBLIC_SITE_URL
  : process.env.VERCEL_PROJECT_PRODUCTION_URL
    ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
    : "http://localhost:3000";
const socialImage = `${siteUrl.replace(/\/$/, "")}/images/niyas-salha.jpg`;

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
        url: socialImage,
        width: 1170,
        height: 1560,
        alt: "Niyas and Salha",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Niyas & Salha are getting married",
    description: "Sunday, September 13, 2026 · 4:00 PM–7:00 PM",
    images: [socialImage],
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
      <body className={`${cormorant.variable} ${manrope.variable} ${allura.variable}`}>
        {children}
      </body>
    </html>
  );
}
