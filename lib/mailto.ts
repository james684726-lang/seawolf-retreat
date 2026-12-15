import { site } from "@/data/site";
import { serviceOptions, type ContactPayload } from "./contact";
import { formatPrice, type Package } from "@/data/pricing";

/**
 * mailto: helpers. Inquiries and plan requests open the visitor's own email app,
 * pre-addressed to site.email with the subject and body filled in.
 */
export function buildMailto(subject: string, body: string, to: string = site.email ?? "") {
  // Encode with %20 (not "+") and CRLF line breaks for the widest mail-client support.
  const enc = (s: string) => encodeURIComponent(s.replace(/\r?\n/g, "\r\n"));
  return `mailto:${to}?subject=${enc(subject)}&body=${enc(body)}`;
}

export function inquiryMailto(d: ContactPayload) {
  const service = serviceOptions.find((o) => o.value === d.service)?.label ?? d.service;
  const subject = `Enrollment inquiry — ${d.dogName} (${service})`;
  const body = [
    `Hello ${site.name},`,
    "",
    "I'd like to enquire about enrolling my dog.",
    "",
    `Preferred service: ${service}`,
    "",
    "— About me —",
    `Name: ${d.ownerName}`,
    `Email: ${d.email}`,
    `Phone: ${d.phone}`,
    "",
    "— About my dog —",
    `Name: ${d.dogName}`,
    `Breed: ${d.dogBreed}`,
    `Age: ${d.dogAge}`,
    "",
    "— Message —",
    d.message.trim() || "(none)",
    "",
    "Thank you!",
  ].join("\n");
  return buildMailto(subject, body);
}

/** "Order" a plan by email. No payment is taken online. */
export function planMailto(plan: { name: string; price: number; details: string[] }) {
  const subject = `Plan request — ${plan.name} (${formatPrice(plan.price)})`;
  const body = [
    `Hello ${site.name},`,
    "",
    `I'd like to request the ${plan.name} (${formatPrice(plan.price)}).`,
    ...plan.details.map((l) => `• ${l}`),
    "",
    "My details:",
    "Owner name: ",
    "Phone: ",
    "Dog's name: ",
    "Breed: ",
    "Age: ",
    "",
    "Please let me know the next steps.",
    "",
    "Thank you!",
  ].join("\n");
  return buildMailto(subject, body);
}

export function packageMailto(pkg: Package) {
  return planMailto({
    name: `${pkg.days}-Day Package`,
    price: pkg.price,
    details: [
      `${formatPrice(pkg.perDay)} per day (saves ${formatPrice(pkg.savings)})`,
      `${pkg.treatCredits} treat credit${pkg.treatCredits > 1 ? "s" : ""} per package`,
      "Prepaid, no automatic renewal",
    ],
  });
}
