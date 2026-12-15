/**
 * The Retreat Kitchen.
 * Flavor descriptions must be the EXACT approved text from the client document.
 * Until supplied, `description` is null and the UI shows a clearly marked placeholder.
 */
export type Flavor = {
  id: string;
  name: string;
  price: number;
  base: string;
  notes: string[];
  description: string | null; // TODO(client copy): paste exact approved description
  image?: string;             // TODO(asset): individual flavor photograph (concept styling where noted)
  palette: { from: string; to: string; accent: string };
};

export const kitchenIntro = {
  headline: "Thoughtfully Crafted. Naturally Delicious.",
  intro:
    "Thoughtfully prepared in small batches using wholesome ingredients, our signature frozen treats offer a delicious moment of indulgence after a day of adventure.",
  serving: "Each serving is 3 fl oz.",
};

export const flavors: Flavor[] = [
  {
    id: "pb-pumpkin", name: "Peanut Butter Pumpkin Spice", price: 7, base: "Signature",
    notes: ["Peanut butter", "Pumpkin", "Spice"], description: null,
    palette: { from: "#E9C99A", to: "#C98B4E", accent: "#8A5A2B" },
  },
  {
    id: "strawberry-basil", name: "Strawberry Basil Goat's Milk", price: 8, base: "Premium · Goat's milk",
    notes: ["Strawberry", "Basil", "Goat's milk"], description: null,
    palette: { from: "#F3D3CF", to: "#D98C86", accent: "#6E8B5A" },
  },
  {
    id: "blackberry-mint", name: "Blackberry Mint Goat's Milk", price: 8, base: "Premium · Goat's milk",
    notes: ["Blackberry", "Mint", "Goat's milk"], description: null,
    palette: { from: "#D9CBE0", to: "#7C5E86", accent: "#5E8A72" },
  },
];

export const kitchenNotes = [
  "Treats are only offered with the owner's dietary approval.",
  "Treat photography shows concept styling; served treats may look different.",
  "Final recipes, portions and ingredient declarations remain subject to confirmation.",
];

/** Planned — NOT available for ordering. */
export const bringHome = {
  status: "Planned — not yet available to order",
  collections: [
    { name: "Half Dozen", price: 20, count: 6 },
    { name: "Dozen", price: 36, count: 12 },
  ],
};
