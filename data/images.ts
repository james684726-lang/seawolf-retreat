/**
 * Central image registry — replace a file here and it updates site-wide.
 * kind:
 *  - "photo"   = authentic client property photograph
 *  - "concept"      = illustration of a PLANNED / future facility (labelled "Concept illustration")
 *  - "illustration" = editorial illustration of an existing space (labelled "Illustration")
 *  - "founder"      = authentic photograph of the founder (labelled "Our founder")
 *  - "illustrative" = AI-generated lifestyle image supplied by the client; NOT the Hastings property
 *                     (labelled "Illustrative image — not the retreat")
 */
export type SiteImage = {
  src: string;
  alt: string;
  width: number;
  height: number;
  kind: "photo" | "concept" | "illustration" | "founder" | "illustrative";
};

export const images = {
  meadowSunrise: {
    src: "/images/property/meadow-sunrise-oak.jpg",
    alt: "A dog walking through tall grass toward a moss-draped live oak at sunrise on the Sea Wolf Retreat property",
    width: 1147, height: 860, kind: "photo",
  },
  meadowOpen: {
    src: "/images/property/meadow-open-field.jpg",
    alt: "The open Meadow — a wide natural-grass field ringed by young trees and mature oaks under a summer sky",
    width: 2000, height: 1500, kind: "photo",
  },
  meadowThroughGate: {
    src: "/images/property/meadow-through-gate.jpg",
    alt: "View under hanging Spanish moss through an open cedar gate into the Meadow",
    width: 2000, height: 1500, kind: "photo",
  },
  meadowGate: {
    src: "/images/property/meadow-gate-morning.jpg",
    alt: "A cedar gate swung open onto the sunlit Meadow, pines and oaks along the far fence line",
    width: 2000, height: 1500, kind: "photo",
  },
  grove: {
    src: "/images/property/grove-oaks-lawn.jpg",
    alt: "The Grove — mature live oaks draped in Spanish moss shading a green lawn inside a cedar fence",
    width: 2000, height: 1500, kind: "photo",
  },
  dogsMeeting: {
    src: "/images/dogs/dogs-meeting-in-the-field.jpg",
    alt: "Two shepherd-type dogs greeting each other on the grass under bright Florida sun",
    width: 1500, height: 2000, kind: "photo",
  },

  // --- Founder (client-supplied photographs) ---
  founderPortrait: {
    src: "/images/founder/founder-portrait.png",
    alt: "Portrait of the founder of Sea Wolf Retreat, smiling, in a dark blazer and white T-shirt",
    width: 304, height: 483, kind: "founder",
  },
  founderWithDog: {
    src: "/images/founder/founder-with-dog.jpg",
    alt: "The founder of Sea Wolf Retreat smiling cheek-to-cheek with his husky–shepherd at home",
    width: 500, height: 342, kind: "founder",
  },

  // --- Client-supplied AI-generated lifestyle images (not the property) ---
  illusVerandaPhoto: {
    src: "/images/illustrative/veranda-founder-porch.jpg",
    alt: "Illustrative image: the founder and his husky–shepherd sitting on a covered wooden porch",
    width: 1344, height: 756, kind: "illustrative",
  },
  illusDenPhoto: {
    src: "/images/illustrative/den-founder-lounge.jpg",
    alt: "Illustrative image: the founder in a leather armchair beside his husky–shepherd in a warm wood-panelled lounge",
    width: 1344, height: 756, kind: "illustrative",
  },
  illusLookoutPhoto: {
    src: "/images/illustrative/lookout-founder-deck.jpg",
    alt: "Illustrative image: the founder with his arm around his husky–shepherd on a wooden deck overlooking water",
    width: 1248, height: 832, kind: "illustrative",
  },

  // --- Editorial illustrations (created for the site; NOT photographs) ---
  illusZenGarden: {
    src: "/images/illustrations/zen-garden.jpg",
    alt: "Illustration: a calm raked-gravel garden with stones, a cedar bench and a dog resting beneath a moss-draped oak",
    width: 1600, height: 1200, kind: "illustration",
  },
  illusVeranda: {
    src: "/images/illustrations/veranda.jpg",
    alt: "Illustration: a shaded white porch with a rocking chair, water bowl and a dog resting on a cushion",
    width: 1600, height: 1200, kind: "illustration",
  },
  illusDen: {
    src: "/images/illustrations/den.jpg",
    alt: "Illustration: a warm wood-panelled indoor lounge with two dogs resting on round beds by a window",
    width: 1600, height: 1200, kind: "illustration",
  },
  illusKitchen: {
    src: "/images/illustrations/kitchen.jpg",
    alt: "Illustration: three frozen treat cups on a wooden board with pumpkin, berries and fresh herbs",
    width: 1600, height: 1200, kind: "illustration",
  },
  illusCove: {
    src: "/images/illustrations/cove.jpg",
    alt: "Concept illustration: a dog splashing in a shallow splash pool beside a cedar fence",
    width: 1600, height: 1200, kind: "concept",
  },
  illusLookout: {
    src: "/images/illustrations/lookout.jpg",
    alt: "Concept illustration: a raised wooden lookout platform among live oaks at sunset",
    width: 1600, height: 1200, kind: "concept",
  },
} satisfies Record<string, SiteImage>;
