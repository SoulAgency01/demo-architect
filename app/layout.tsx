import type { Metadata, Viewport } from "next";
import { Space_Grotesk, Inter } from "next/font/google";
import "./globals.css";
import { LazyMotion, domAnimation } from "framer-motion";
import SmoothScroller from "@/components/SmoothScroller";
import Navbar from "@/components/Navbar";
import { cn } from "@/lib/utils";

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-space",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
};

export const metadata: Metadata = {
  metadataBase: new URL("https://soulagency.in"),
  title: {
    template: `%s | Soul Agency`,
    default: "Soul Agency | Premium Architectural Design",
  },
  description: "Soul Agency crafts architectural masterworks that shape legacies. Premium residential and commercial design for Trivandrum's elite.",
  keywords: [
    "architectural design",
    "interior design",
    "luxury homes",
    "commercial architecture",
    "Trivandrum architects",
    "Kerala architecture",
    "premium design",
    "architectural excellence",
  ],
  authors: [{ name: "Soul Agency" }],
  creator: "Soul Agency",
  publisher: "Soul Agency",
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  openGraph: {
    title: {
      template: `%s | Soul Agency`,
      default: "Soul Agency | Premium Architectural Design",
    },
    description: "Soul Agency crafts architectural masterworks that shape legacies. Premium residential and commercial design.",
    type: "website",
    locale: "en_IN",
    siteName: "Soul Agency",
    countryName: "India",
    images: [
      {
        url: "/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "Soul Agency - Premium Architectural Design",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: {
      template: `%s | Soul Agency`,
      default: "Soul Agency | Premium Architectural Design",
    },
    description: "Soul Agency crafts architectural masterworks that shape legacies.",
    creator: "@soulagency",
    images: ["/og-image.jpg"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  alternates: {
    canonical: "https://soulagency.in",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={cn(spaceGrotesk.variable, inter.variable)}>
      <head>
      </head>
      <body className="antialiased font-inter w-full bg-[#FFF8DC] text-[#2A1D1C] no-tap-highlight">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "Architect",
              name: "Soul Agency",
              url: "https://soulagency.in",
              logo: "https://soulagency.in/logo.png",
              description: "Premium architectural design studio crafting masterworks for Trivandrum's elite. Specializing in luxury residential, commercial, and landscape architecture.",
              address: {
                "@type": "PostalAddress",
                streetAddress: "The Pavilion, Kuravankonam",
                addressLocality: "Trivandrum",
                addressRegion: "Kerala",
                postalCode: "695003",
                addressCountry: "IN",
              },
              telephone: "+91-471-272-8899",
              email: "hello@soulagency.in",
              areaServed: {
                "@type": "City",
                name: "Trivandrum",
              },
              serviceType: [
                "Architectural Design",
                "Interior Architecture",
                "Master Planning",
                "Landscape Integration",
              ],
              priceRange: "$$$",
              sameAs: [
                "https://instagram.com/soulagency",
                "https://linkedin.com/company/soulagency",
              ],
            }),
          }}
        />
        {/* CINEMATIC GRAIN OVERLAY - GLOBAL TEXTURE */}
        <div className="fixed inset-0 z-[99999999] pointer-events-none opacity-[0.03] mix-blend-multiply" style={{ backgroundImage: 'url("data:image/svg+xml,%3Csvg viewBox=%220 0 200 200%22 xmlns=%22http://www.w3.org/2000/svg%22%3E%3Cfilter id=%22noiseFilter%22%3E%3CfeTurbulence type=%22fractalNoise%22 baseFrequency=%220.65%22 numOctaves=%223%22 stitchTiles=%22stitch%22/%3E%3C/filter%3E%3Crect width=%22100%25%22 height=%22100%25%22 filter=%22url(%23noiseFilter)%22/%3E%3C/svg%3E")' }}></div>
        <LazyMotion features={domAnimation} strict>
          <Navbar />
          <SmoothScroller>
            {children}
          </SmoothScroller>
        </LazyMotion>
      </body>
    </html>
  );
}
