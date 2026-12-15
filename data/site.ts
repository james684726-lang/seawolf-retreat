/**
 * Core business information.
 * ONLY confirmed facts belong here — every value below comes from the client brief.
 */
export const site = {
  name: "Sea Wolf Retreat",
  shortName: "Sea Wolf",
  tagline: "A little closer to nature. A little further from ordinary.",
  secondaryTagline: "Discover your dog's inner Sea Wolf.",
  description:
    "A boutique, nature-inspired canine daycare in Hastings, Florida, for medium and large dogs in the greater St. Augustine area — natural grass, mature shade trees, smaller compatibility-based groups and supervised recreation.",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://www.seawolfretreat.com",

  phone: { display: "(904) 789-4220", href: "tel:+19047894220", e164: "+19047894220" },
  email: "tpearrow@genevafi.com" as string | null, // receives mailto: inquiries and plan requests

  // Do NOT add a street address until the client confirms one.
  location: {
    locality: "Hastings",
    region: "FL",
    regionName: "Florida",
    county: "St. Johns County",
    postalCode: "32145",
    country: "US",
    display: "Hastings, Florida 32145",
    serviceArea: ["St. Augustine, Florida", "Palm Coast, Florida"],
  },

  hours: {
    summary: "Monday–Friday, 7:30 AM – 6:00 PM",
    rows: [
      { days: "Monday – Friday", time: "7:30 AM – 6:00 PM" },
    ],
    schemaOpeningHours: ["Mo-Fr 07:30-18:00"],
    halfDay: "Up to five hours",
    latePickup: "10-minute grace period, then $15 per 15 minutes.",
  },

  /**
   * Social links — NOT supplied yet. Leave href as null to hide the link
   * (the footer shows a "coming soon" state). Paste the real URLs when available.
   */
  social: [
    { id: "instagram", label: "Instagram", href: null as string | null },
    { id: "facebook", label: "Facebook", href: null as string | null },
    { id: "youtube", label: "YouTube", href: "https://youtube.com/@flyawayzephyr" as string | null },
  ],

  amenityNote:
    "Amenities and activities depend on readiness, weather, safety and each dog's individual suitability. Not every dog participates in every activity.",

  logo: {
    src: "/logo/sea-wolf-crest.png",
    small: "/logo/sea-wolf-crest-sm.png",
    alt: "Sea Wolf Retreat crest — a shepherd-type dog standing beneath a moss-draped oak at sunset",
  },
  ogImage: "/og/og-default.jpg",
} as const;

export type SocialId = (typeof site.social)[number]["id"];
