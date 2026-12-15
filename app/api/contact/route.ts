import { NextResponse } from "next/server";
import { emptyContact, serviceOptions, validateContact, type ContactPayload } from "@/lib/contact";

/**
 * Enrollment inquiry endpoint.
 * Delivery (first configured option wins):
 *   1. Resend email  — RESEND_API_KEY + CONTACT_TO_EMAIL (+ optional CONTACT_FROM_EMAIL)
 *   2. JSON webhook  — CONTACT_WEBHOOK_URL (Zapier, Make, a CRM, etc.)
 * If neither is configured the route answers 503 so the form NEVER pretends to have sent anything.
 */
const esc = (s: string) => s.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]!);

export async function POST(req: Request) {
  let body: ContactPayload;
  try {
    const raw = (await req.json()) as Partial<ContactPayload>;
    body = Object.fromEntries(
      Object.keys(emptyContact).map((k) => [k, typeof raw[k as keyof ContactPayload] === "string" ? String(raw[k as keyof ContactPayload]).trim() : ""]),
    ) as ContactPayload;
  } catch {
    return NextResponse.json({ ok: false, code: "bad_request", message: "Invalid request." }, { status: 400 });
  }

  // Honeypot: quietly accept bots without delivering anything.
  if (body.website) return NextResponse.json({ ok: true });

  const errors = validateContact(body);
  if (Object.keys(errors).length) {
    return NextResponse.json({ ok: false, code: "invalid", errors }, { status: 422 });
  }

  const service = serviceOptions.find((o) => o.value === body.service)?.label ?? body.service;
  const rows: [string, string][] = [
    ["Owner", body.ownerName], ["Email", body.email], ["Phone", body.phone],
    ["Dog's name", body.dogName], ["Breed", body.dogBreed], ["Age", body.dogAge],
    ["Preferred service", service], ["Message", body.message || "—"],
  ];

  const { RESEND_API_KEY, CONTACT_TO_EMAIL, CONTACT_FROM_EMAIL, CONTACT_WEBHOOK_URL } = process.env;

  try {
    if (RESEND_API_KEY && CONTACT_TO_EMAIL) {
      const res = await fetch("https://api.resend.com/emails", {
        method: "POST",
        headers: { Authorization: `Bearer ${RESEND_API_KEY}`, "Content-Type": "application/json" },
        body: JSON.stringify({
          from: CONTACT_FROM_EMAIL || "Sea Wolf Retreat <onboarding@resend.dev>",
          to: CONTACT_TO_EMAIL.split(",").map((s) => s.trim()),
          reply_to: body.email,
          subject: `New enrollment inquiry — ${body.dogName} (${body.ownerName})`,
          html: `<h2>New enrollment inquiry</h2><table cellpadding="6">${rows
            .map(([k, v]) => `<tr><td><strong>${esc(k)}</strong></td><td>${esc(v).replace(/\n/g, "<br>")}</td></tr>`)
            .join("")}</table>`,
          text: rows.map(([k, v]) => `${k}: ${v}`).join("\n"),
        }),
      });
      if (!res.ok) throw new Error(`Resend ${res.status}`);
      return NextResponse.json({ ok: true });
    }

    if (CONTACT_WEBHOOK_URL) {
      const res = await fetch(CONTACT_WEBHOOK_URL, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...body, serviceLabel: service, submittedAt: new Date().toISOString(), source: "seawolfretreat.com" }),
      });
      if (!res.ok) throw new Error(`Webhook ${res.status}`);
      return NextResponse.json({ ok: true });
    }
  } catch (err) {
    console.error("[contact] delivery failed", err);
    return NextResponse.json({ ok: false, code: "delivery_failed", message: "We couldn't send your inquiry." }, { status: 502 });
  }

  return NextResponse.json(
    { ok: false, code: "not_configured", message: "Online inquiries aren't connected yet." },
    { status: 503 },
  );
}
