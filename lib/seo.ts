import type { Metadata } from "next";
import { site } from "@/data/site";

export function buildMetadata({ title, description, path, image, noIndex }: {
  title: string; description: string; path: string; image?: string; noIndex?: boolean;
}): Metadata {
  const ogImage = image ?? site.ogImage;
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: {
      type: "website",
      siteName: site.name,
      title: `${title} | ${site.name}`,
      description,
      url: path,
      locale: "en_US",
      images: [{ url: ogImage, width: 1200, height: 630, alt: site.name }],
    },
    twitter: { card: "summary_large_image", title: `${title} | ${site.name}`, description, images: [ogImage] },
    robots: noIndex ? { index: false, follow: false } : undefined,
  };
}

/** LocalBusiness structured data — confirmed facts only (no street address). */
export function localBusinessSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    "@id": `${site.url}/#business`,
    name: site.name,
    description: site.description,
    slogan: site.tagline,
    url: site.url,
    telephone: site.phone.e164,
    image: `${site.url}${site.ogImage}`,
    logo: `${site.url}${site.logo.src}`,
    address: {
      "@type": "PostalAddress",
      addressLocality: site.location.locality,
      addressRegion: site.location.region,
      postalCode: site.location.postalCode,
      addressCountry: site.location.country,
    },
    areaServed: [
      { "@type": "City", name: "Hastings, FL" },
      { "@type": "City", name: "St. Augustine, FL" },
      { "@type": "City", name: "Palm Coast, FL" },
      { "@type": "AdministrativeArea", name: "St. Johns County, FL" },
    ],
    openingHours: site.hours.schemaOpeningHours,
    priceRange: "$$",
    makesOffer: [
      { "@type": "Offer", name: "Full Day Dog Daycare", price: "45.00", priceCurrency: "USD" },
      { "@type": "Offer", name: "Half Day Dog Daycare", price: "32.00", priceCurrency: "USD" },
    ],
  };
}
