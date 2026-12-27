import { Suspense } from "react";
import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import "./mobile-fixes.css";
import "./mobile-hero-v2.css";
import "./site-extras.css";
import { businessJsonLd, businessName, safeJsonLd, siteUrl } from "./seo";
import ConversionTracking from "./ConversionTracking";
import LeadAttributionCapture from "./LeadAttributionCapture";
import { googleTagManagerId } from "./tracking";

const geistSans = Geist({ variable: "--font-geist-sans", subsets: ["latin"] });
const geistMono = Geist_Mono({ variable: "--font-geist-mono", subsets: ["latin"] });

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Painting Contractor in Phoenix, AZ | Color Rise Coatings",
    template: "%s | Color Rise Coatings",
  },
  description: "Licensed Phoenix-area painting contractor (ROC #368973). Interior and exterior painting, cabinets, garage floors. Free written estimates.",
  applicationName: businessName,
  keywords: [
    "Arizona painting contractor",
    "Phoenix painters",
    "interior painting",
    "exterior painting",
    "stucco repair",
    "fascia repair",
    "cabinet refinishing",
    "epoxy floor coatings",
  ],
  authors: [{ name: businessName, url: siteUrl }],
  creator: businessName,
  publisher: businessName,
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: siteUrl,
    siteName: businessName,
    title: "Painting Contractor in Phoenix, AZ | Color Rise Coatings",
    description: "Licensed Phoenix-area painting contractor (ROC #368973). Interior and exterior painting, cabinets, garage floors. Free written estimates.",
    images: [{ url: "/Logo - Colorrise - Trans (1080 x 1080 px).png", width: 1080, height: 1080, alt: businessName }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Painting Contractor in Phoenix, AZ | Color Rise Coatings",
    description: "Licensed Phoenix-area painting contractor (ROC #368973). Interior and exterior painting, cabinets, garage floors. Free written estimates.",
    images: ["/Logo - Colorrise - Trans (1080 x 1080 px).png"],
  },
  robots: { index: true, follow: true },
  verification: { google: process.env.GOOGLE_SITE_VERIFICATION },
  icons: { icon: "/Logo - Colorrise - Favicon.png", apple: "/Logo - Colorrise - Webclip.png" },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body className={`${geistSans.variable} ${geistMono.variable}`}>
        <noscript>
          <iframe
            src={`https://www.googletagmanager.com/ns.html?id=${googleTagManagerId}`}
            height="0"
            width="0"
            title="Google Tag Manager"
            style={{ display: "none", visibility: "hidden" }}
          />
        </noscript>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: safeJsonLd(businessJsonLd()) }} />
        <ConversionTracking />
        <Suspense fallback={null}><LeadAttributionCapture /></Suspense>
        {children}
      </body>
    </html>
  );
}
