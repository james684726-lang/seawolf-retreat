/** Approved prices — do not change without client confirmation. */
export const standardRates = [
  { id: "full", name: "Full Day", price: 45, unit: "per dog", detail: "A complete day of recreation, enrichment and rest during business hours." },
  { id: "half", name: "Half Day", price: 32, unit: "per dog", detail: "Up to five hours of retreat time." },
] as const;

export type Package = {
  id: string; days: number; price: number; perDay: number; savings: number; treatCredits: number; featured?: boolean;
};

export const packages: Package[] = [
  { id: "p5", days: 5, price: 215, perDay: 43, savings: 10, treatCredits: 1 },
  { id: "p10", days: 10, price: 420, perDay: 42, savings: 30, treatCredits: 2, featured: true },
  { id: "p20", days: 20, price: 810, perDay: 40.5, savings: 90, treatCredits: 3 },
];

export const packageNotes = [
  "Treat credits are fixed per package, not per visit.",
  "Packages do not renew automatically.",
  "Online payment is not yet available — please contact us to purchase a package.",
];

export const latePickup = {
  grace: "10-minute grace period",
  fee: "$15 per 15 minutes thereafter",
};

export const formatPrice = (n: number) =>
  n % 1 === 0 ? `$${n.toLocaleString("en-US")}` : `$${n.toLocaleString("en-US", { minimumFractionDigits: 2 })}`;
