/**
 * Premium experiences. Prices are approved.
 * Descriptions marked DRAFT must be replaced with the detailed wording from the client document.
 */
export type Experience = {
  id: string;
  name: string;
  price: number;
  category: "treat" | "enrichment" | "adventure" | "keepsake";
  icon: "IceCreamCone" | "Snowflake" | "Bone" | "Leaf" | "Compass" | "Footprints" | "Camera";
  description: string;
  image?: string;
  individual?: boolean; // depends on staffing/availability/suitability
};

export const experiences: Experience[] = [
  { id: "signature-treat", name: "Signature Frozen Treat", price: 7, category: "treat", icon: "IceCreamCone",
    description: "Our Peanut Butter Pumpkin Spice frozen treat — a 3 fl oz moment of indulgence after a day of adventure." },
  { id: "premium-treat", name: "Premium Frozen Treat", price: 8, category: "treat", icon: "Snowflake",
    description: "Choose a goat's milk flavor — Strawberry Basil or Blackberry Mint — in a 3 fl oz serving." },
  { id: "kong", name: "Gourmet Stuffed KONG", price: 9, category: "enrichment", icon: "Bone",
    description: "A stuffed KONG that rewards patience and problem-solving with something delicious." }, // DRAFT
  { id: "lick-mat", name: "Specialty Lick Mat", price: 9, category: "enrichment", icon: "Leaf",
    description: "A calming, slow-licking enrichment activity — a soothing way to settle." }, // DRAFT
  { id: "sniffari", name: "The Sniffari", price: 15, category: "adventure", icon: "Compass", individual: true,
    description: "A scent-led exploration that lets your dog follow their nose and discover the property at their own pace." }, // DRAFT
  { id: "private-adventure", name: "Private Adventure", price: 18, category: "adventure", icon: "Footprints", individual: true,
    description: "One-on-one time with a team member — personalized play and enrichment focused entirely on your dog." }, // DRAFT
  { id: "portrait", name: "Retreat Portrait Session", price: 25, category: "keepsake", icon: "Camera", individual: true,
    description: "A dedicated portrait session against the natural backdrop of the retreat — a keepsake of your dog's inner Sea Wolf." }, // DRAFT
];

export const experiencesNote =
  "Individual sessions depend on staffing, availability and each dog's suitability. Treats are offered only with the owner's dietary approval.";
