import { images, type SiteImage } from "./images";

export type IconName =
  | "Sun" | "Users" | "Sprout" | "Heart" | "Thermometer" | "Droplet" | "Cookie" | "Waves"
  | "Moon" | "Camera" | "PawPrint" | "Leaf";

/** Homepage feature grid — the eight inclusions named in the brief. */
export const daycareIncludes: { title: string; text: string; icon: IconName }[] = [
  { title: "Supervised outdoor recreation", text: "Time on natural grass with attentive supervision throughout.", icon: "Sun" },
  { title: "Compatibility-based social groups", text: "Smaller groups formed around temperament, size and play style.", icon: "Users" },
  { title: "Natural enrichment", text: "Scents, textures and terrain that invite dogs to use their instincts.", icon: "Sprout" },
  { title: "Individual attention", text: "Every dog is known by name, preference and personality.", icon: "Heart" },
  { title: "Climate-controlled indoor relaxation", text: "A cool, quiet place to rest away from the Florida heat.", icon: "Thermometer" },
  { title: "Fresh filtered drinking water", text: "Clean, filtered water available throughout the day.", icon: "Droplet" },
  { title: "Complimentary treats", text: "Offered only with the owner's dietary approval.", icon: "Cookie" },
  { title: "Water play", text: "Weather-permitting, and only for dogs who enjoy it.", icon: "Waves" },
];

/** Daycare page — story chapters. DRAFT copy grounded in the brief; replace with approved wording. */
export const daycareChapters: {
  number: string; title: string; kicker: string; text: string; icon: IconName; image?: SiteImage; note?: string;
}[] = [
  {
    number: "I", title: "Natural outdoor recreation", kicker: "Grass underfoot, sky overhead", icon: "Sun",
    text: "Days are built around real outdoor space — natural grass, open sky and mature shade trees — rather than rubber mats and concrete runs. Supervised recreation gives medium and large dogs genuine room to move.",
    image: images.meadowOpen,
  },
  {
    number: "II", title: "Compatibility-based social groups", kicker: "The right company", icon: "Users",
    text: "Smaller groups are formed around compatibility — temperament, energy and play style — so friendships form naturally and every dog can enjoy the company around them.",
    image: images.dogsMeeting,
  },
  {
    number: "III", title: "Enrichment & exploration", kicker: "Instinct, encouraged", icon: "Sprout",
    text: "Natural enrichment invites dogs to sniff, investigate and make choices. Exploration is mentally satisfying, and it's at the core of what makes a day here feel different.",
    image: images.meadowThroughGate,
  },
  {
    number: "IV", title: "Relaxation & rest", kicker: "The pause matters", icon: "Moon",
    text: "Good days include downtime. Shade beneath the oaks and quiet moments between activity help dogs settle, decompress and go home content rather than over-stimulated.",
    image: images.grove,
  },
  {
    number: "V", title: "Climate-controlled indoor comfort", kicker: "Cool when it counts", icon: "Thermometer",
    text: "When the Florida sun is at its strongest, dogs can retreat indoors to a climate-controlled space to rest and recharge.",
    image: images.illusDenPhoto,
  },
  {
    number: "VI", title: "Water play", kicker: "When the weather allows", icon: "Waves",
    text: "Water play is offered when the weather permits and when it suits the individual dog. A permanent, enhanced splash area at The Cove is planned for the future.",
    note: "Enhanced splash area — Coming Soon",
    image: images.illusCove,
  },
  {
    number: "VII", title: "Individual attention", kicker: "Known by name", icon: "Heart",
    text: "Smaller groups mean more time for each dog — learning their preferences, noticing their moods and giving them the attention they deserve.",
    image: images.founderWithDog,
  },
  {
    number: "VIII", title: "Candid photographs & report cards", kicker: "Stay connected", icon: "Camera",
    text: "Owners receive candid photographs and report cards, so you can see a little of your dog's day — and the Sea Wolf in them.",
    image: images.meadowSunrise,
  },
];
