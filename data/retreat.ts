import { images, type SiteImage } from "./images";

/**
 * The eight spaces of the retreat.
 *
 * COPY STATUS: `summary` / `description` are DRAFT lines written from the brief because the
 * client document (Sea_Wolf_Website_Master_v2.docx) was not available at build time.
 * Replace them with the approved wording — search the codebase for "DRAFT" to find all such spots.
 *
 * status:
 *  - "open"         operational now
 *  - "partial"      part of the space operates now; an enhancement is still future
 *  - "coming-soon"  future facility — never present as complete
 */
export type AreaStatus = "open" | "partial" | "coming-soon";

export type RetreatArea = {
  slug: string;
  number: string;
  name: string;
  epithet: string;
  summary: string;
  description: string;
  icon: "Sun" | "TreeDeciduous" | "Flower2" | "Sofa" | "House" | "IceCreamCone" | "Waves" | "Binoculars";
  status: AreaStatus;
  statusNote?: string;
  image?: SiteImage;
  gallery?: SiteImage[];
  /** shown when no approved image exists yet */
  imageNeeded?: string;
};

export const retreatAreas: RetreatArea[] = [
  {
    slug: "meadow",
    number: "01",
    name: "The Meadow",
    epithet: "Open grass & room to run",
    summary: "An expansive natural-grass field for supervised recreation, play and exploration.", // DRAFT
    description:
      "The heart of the retreat: a wide, open field of natural grass where dogs in compatible groups can stretch their legs, play and explore under supervision — the kind of space medium and large dogs rarely get in town.", // DRAFT
    icon: "Sun",
    status: "open",
    image: images.meadowOpen,
    gallery: [images.meadowThroughGate, images.meadowGate, images.meadowSunrise],
  },
  {
    slug: "grove",
    number: "02",
    name: "The Grove",
    epithet: "Shade beneath the oaks",
    summary: "Mature, moss-draped live oaks offering natural shade and cooler ground.", // DRAFT
    description:
      "Mature shade trees draped in Spanish moss create a naturally cooler, dappled space for a slower pace — sniffing, wandering and resting in the shade.", // DRAFT
    icon: "TreeDeciduous",
    status: "open",
    image: images.grove,
  },
  {
    slug: "zen-garden",
    number: "03",
    name: "The Zen Garden",
    epithet: "A calmer corner",
    summary: "A quieter space designed for calm, unhurried moments.", // DRAFT
    description:
      "Not every dog wants to be in the middle of the action. The Zen Garden offers a quieter setting for dogs who prefer a gentler rhythm.", // DRAFT
    icon: "Flower2",
    status: "open",
    imageNeeded: "Zen Garden photograph",
  },
  {
    slug: "veranda",
    number: "04",
    name: "The Veranda",
    epithet: "Covered outdoor rest",
    summary: "A sheltered outdoor space to pause, cool down and rest between adventures.", // DRAFT
    description:
      "A covered transition between the outdoors and indoors — a place to settle, rehydrate with fresh filtered water and catch a breeze.", // DRAFT
    icon: "Sofa",
    status: "open",
    imageNeeded: "Veranda photograph",
  },
  {
    slug: "den",
    number: "05",
    name: "The Den",
    epithet: "Climate-controlled comfort",
    summary: "A climate-controlled indoor lounge for relaxation and rest.", // DRAFT
    description:
      "Indoor relaxation matters as much as outdoor play. The Den is a climate-controlled space where dogs can rest and recharge during the warmest parts of a Florida day.", // DRAFT
    icon: "House",
    status: "open",
    // The client document contains unfurnished Den reference photos and a Den concept rendering.
    // Do NOT use the unfurnished photos to imply the finished look; label the rendering as a concept.
    imageNeeded: "Approved Den concept rendering (label as concept)",
  },
  {
    slug: "kitchen",
    number: "06",
    name: "The Retreat Kitchen",
    epithet: "Small-batch treats",
    summary: "Where our signature frozen treats are thoughtfully prepared in small batches.",
    description:
      "Thoughtfully prepared in small batches using wholesome ingredients, our signature frozen treats offer a delicious moment of indulgence after a day of adventure — always with owner dietary approval.",
    icon: "IceCreamCone",
    status: "open",
    imageNeeded: "Approved culinary imagery",
  },
  {
    slug: "cove",
    number: "07",
    name: "The Cove",
    epithet: "Water play",
    summary: "Weather-permitting water play today, with a permanent enhanced splash area planned.", // DRAFT
    description:
      "Water play is offered when the weather allows and when it suits the individual dog. A permanent, enhanced splash area is planned for the future.", // DRAFT
    icon: "Waves",
    status: "partial",
    statusNote: "Enhanced splash area — Coming Soon",
    imageNeeded: "Cove image (concept illustrations must be labelled)",
  },
  {
    slug: "lookout",
    number: "08",
    name: "The Lookout",
    epithet: "A future vantage point",
    summary: "A planned future addition to the retreat.", // DRAFT
    description:
      "The Lookout is a future facility and is not yet part of the daycare experience. We'll share more as plans are confirmed.", // DRAFT
    icon: "Binoculars",
    status: "coming-soon",
    statusNote: "Coming Soon",
    imageNeeded: "Lookout concept (label as concept)",
  },
];
