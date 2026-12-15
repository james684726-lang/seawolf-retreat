/** Shared (client + server) contact-form schema and validation — no extra dependencies. */
export const serviceOptions = [
  { value: "full", label: "Full day daycare ($45)" },
  { value: "half", label: "Half day daycare ($32)" },
  { value: "p5", label: "5-day package ($215)" },
  { value: "p10", label: "10-day package ($420)" },
  { value: "p20", label: "20-day package ($810)" },
  { value: "experiences", label: "Premium experiences" },
  { value: "other", label: "General question" },
] as const;

export type ContactPayload = {
  ownerName: string;
  email: string;
  phone: string;
  dogName: string;
  dogBreed: string;
  dogAge: string;
  service: string;
  message: string;
  website?: string; // honeypot — must stay empty
};

export type ContactErrors = Partial<Record<keyof ContactPayload, string>>;

export const emptyContact: ContactPayload = {
  ownerName: "", email: "", phone: "", dogName: "", dogBreed: "", dogAge: "", service: "", message: "", website: "",
};

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export function validateContact(d: ContactPayload): ContactErrors {
  const e: ContactErrors = {};
  const req = (k: keyof ContactPayload, label: string, max = 120) => {
    const v = (d[k] ?? "").trim();
    if (!v) e[k] = `Please enter ${label}.`;
    else if (v.length > max) e[k] = `Please keep this under ${max} characters.`;
  };
  req("ownerName", "your name");
  req("email", "your email address", 200);
  if (!e.email && !EMAIL.test(d.email.trim())) e.email = "Please enter a valid email address.";
  req("phone", "a phone number", 40);
  if (!e.phone && d.phone.replace(/\D/g, "").length < 10) e.phone = "Please enter a phone number with area code.";
  req("dogName", "your dog's name");
  req("dogBreed", "your dog's breed or mix");
  req("dogAge", "your dog's age", 40);
  if (!d.service || !serviceOptions.some((o) => o.value === d.service)) e.service = "Please choose a service.";
  // mailto: links have practical length limits in some mail apps, so keep messages short.
  if ((d.message ?? "").length > 1500) e.message = "Please keep your message under 1,500 characters.";
  return e;
}
