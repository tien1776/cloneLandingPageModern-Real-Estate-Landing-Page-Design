import type { Metadata, Viewport } from "next";
import { Inter, Manrope } from "next/font/google";
import type { ReactNode } from "react";

import { Footer } from "@/components/layout/Footer";
import { Header } from "@/components/layout/Header";
import { Providers } from "./providers";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const manrope = Manrope({
  subsets: ["latin"],
  variable: "--font-manrope",
  display: "swap",
});

const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL ?? "https://livly.example.com";

const siteDescription =
  "Discover exceptional properties and beautiful spaces designed around the way you live. Livly pairs local expertise with a calmer way to buy, sell and rent.";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Livly — Find a Place You'll Love to Call Home",
    template: "%s | Livly",
  },
  description: siteDescription,
  applicationName: "Livly",
  keywords: [
    "real estate",
    "luxury homes",
    "apartments",
    "villas",
    "penthouses",
    "property consultants",
  ],
  authors: [{ name: "Livly" }],
  creator: "Livly",
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "/",
    siteName: "Livly",
    title: "Livly — Find a Place You'll Love to Call Home",
    description: siteDescription,
  },
  twitter: {
    card: "summary_large_image",
    title: "Livly — Find a Place You'll Love to Call Home",
    description: siteDescription,
  },
  robots: {
    index: true,
    follow: true,
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#FDFDFE",
};

export default function RootLayout({
  children,
}: Readonly<{ children: ReactNode }>) {
  return (
    <html
      lang="en"
      // Tells Next.js to skip smooth scrolling on route transitions (instant top), while in-page hash links stay smooth.
      data-scroll-behavior="smooth"
      className={`${inter.variable} ${manrope.variable}`}
    >
      <body className="bg-canvas font-sans text-ink antialiased">
        <Providers>
          <a href="#main-content" className="skip-link">
            Skip to content
          </a>
          <Header />
          <main id="main-content">{children}</main>
          <Footer />
        </Providers>
      </body>
    </html>
  );
}
