import type { Metadata, Viewport } from "next";
import "@fontsource-variable/bricolage-grotesque/opsz.css";
import "@fontsource-variable/figtree/index.css";
import "./globals.css";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { MobileCTA } from "@/components/layout/MobileCTA";
import { PlaybookNudge } from "@/components/layout/PlaybookNudge";
import { SmoothScroll } from "@/components/motion/SmoothScroll";
import { site } from "@/lib/data";

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://havenrowrealty.com";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Haven Row Realty — Homes for first-time buyers & growing families",
    template: "%s · Haven Row Realty",
  },
  description:
    "Haven Row Realty helps first-time buyers and growing families find homes they can afford. Browse listings, neighborhood guides, down payment help and a free buyer consultation.",
  keywords: ["first-time home buyer", "real estate agent", "family homes", "down payment assistance", "neighborhood guides"],
  openGraph: {
    type: "website",
    siteName: "Haven Row Realty",
    title: "Haven Row Realty — Your first front door is closer than you think",
    description: "Listings, neighborhood guides and a free buyer consultation for first-time buyers and growing families.",
    images: [
      {
        url: "https://images.unsplash.com/photo-1709787627975-9cb37bbeca60?auto=format&fit=crop&w=1200&h=630&q=80",
        width: 1200,
        height: 630,
        alt: "A couple sitting on the front steps of their home",
      },
    ],
  },
  twitter: { card: "summary_large_image" },
};

export const viewport: Viewport = {
  themeColor: "#102a3c",
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "RealEstateAgent",
  name: site.name,
  url: siteUrl,
  telephone: site.phone,
  email: site.email,
  address: {
    "@type": "PostalAddress",
    streetAddress: site.address,
    addressLocality: "Haven Row",
  },
  openingHours: "Mo-Sa 09:00-19:00",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className="antialiased">
      <body className="flex min-h-screen flex-col">
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
        <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-full focus:bg-marigold focus:px-4 focus:py-2 focus:font-semibold">
          Skip to content
        </a>
        <SmoothScroll>
          <Header />
          <main id="main" className="flex-1">
            {children}
          </main>
          <Footer />
          <MobileCTA />
          <PlaybookNudge />
        </SmoothScroll>
      </body>
    </html>
  );
}
