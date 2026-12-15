/**
 * Central image registry — replace a file here and it updates site-wide.
 * kind:
 *  - "photo"   = authentic client property photograph
 *  - "concept" = concept illustration / rendering (must be labelled on the page)
 */
export type SiteImage = {
  src: string;
  alt: string;
  width: number;
  height: number;
  kind: "photo" | "concept";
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
} satisfies Record<string, SiteImage>;
