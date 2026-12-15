import type { Metadata, Viewport } from "next";
import "./globals.css";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import Providers from "@/components/shared/Providers";
import JsonLd from "@/components/shared/JsonLd";
import { site } from "@/data/site";
import { localBusinessSchema } from "@/lib/seo";
import { sans, serif } from "@/lib/fonts";

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: `${site.name} | Boutique Dog Daycare in Hastings, FL near St. Augustine`,
    template: `%s | ${site.name}`,
  },
  description: site.description,
  keywords: [
    "dog daycare Hastings FL", "dog daycare St Augustine FL", "boutique dog daycare Florida",
    "premium dog daycare", "natural dog daycare", "large dog daycare St. Johns County",
  ],
  applicationName: site.name,
  alternates: { canonical: "/" },
  openGraph: {
    type: "website", siteName: site.name, locale: "en_US", url: "/",
    title: site.name, description: site.description,
    images: [{ url: site.ogImage, width: 1200, height: 630, alt: site.name }],
  },
  twitter: { card: "summary_large_image", title: site.name, description: site.description, images: [site.ogImage] },
  formatDetection: { telephone: true },
};

export const viewport: Viewport = { themeColor: "#102A20", width: "device-width", initialScale: 1 };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${serif.variable} ${sans.variable}`}>
      <body>
        <Providers>
          <Header />
          <main id="main">{children}</main>
          <Footer />
        </Providers>
        <JsonLd data={localBusinessSchema()} />
      </body>
    </html>
  );
}
