"use client";
import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { CircleAlert, CircleCheck, Loader2, Phone, Send } from "lucide-react";
import { emptyContact, serviceOptions, validateContact, type ContactErrors, type ContactPayload } from "@/lib/contact";
import { site } from "@/data/site";
import { cn, motionTokens } from "@/lib/utils";

type Status = "idle" | "submitting" | "success" | "error" | "not-configured";

export default function ContactForm({ defaultService = "" }: { defaultService?: string }) {
  const [data, setData] = useState<ContactPayload>({
    ...emptyContact,
    service: serviceOptions.some((o) => o.value === defaultService) ? defaultService : "",
  });
  const [errors, setErrors] = useState<ContactErrors>({});
  const [touched, setTouched] = useState<Partial<Record<keyof ContactPayload, boolean>>>({});
  const [status, setStatus] = useState<Status>("idle");

  const set = (k: keyof ContactPayload) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const next = { ...data, [k]: e.target.value };
    setData(next);
    if (touched[k]) setErrors(validateContact(next));
  };
  const blur = (k: keyof ContactPayload) => () => { setTouched((t) => ({ ...t, [k]: true })); setErrors(validateContact(data)); };

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    const errs = validateContact(data);
    setErrors(errs);
    setTouched(Object.fromEntries(Object.keys(emptyContact).map((k) => [k, true])));
    if (Object.keys(errs).length) {
      const first = Object.keys(errs)[0];
      document.getElementById(`f-${first}`)?.focus();
      return;
    }
    setStatus("submitting");
    try {
      const res = await fetch("/api/contact", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(data) });
      const json = (await res.json().catch(() => ({}))) as { ok?: boolean; code?: string; errors?: ContactErrors };
      if (res.ok && json.ok) { setStatus("success"); return; }
      if (json.code === "invalid" && json.errors) { setErrors(json.errors); setStatus("idle"); return; }
      setStatus(json.code === "not_configured" ? "not-configured" : "error");
    } catch {
      setStatus("error");
    }
  }

  if (status === "success") {
    return (
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7, ease: motionTokens.ease }}
        className="flex flex-col items-center px-6 py-16 text-center" role="status">
        <span className="flex h-20 w-20 items-center justify-center rounded-full bg-forest text-gold-soft">
          <CircleCheck className="h-9 w-9" strokeWidth={1.3} aria-hidden />
        </span>
        <h3 className="mt-8 font-serif text-4xl">Thank you, {data.ownerName.split(" ")[0]}.</h3>
        <p className="mt-4 max-w-md text-ink/70">
          Your inquiry for {data.dogName} has been received. We’ll be in touch soon — or call us at{" "}
          <a href={site.phone.href} className="text-forest underline underline-offset-4">{site.phone.display}</a>.
        </p>
        <button type="button" onClick={() => { setData(emptyContact); setTouched({}); setErrors({}); setStatus("idle"); }}
          className="mt-10 text-xs font-semibold uppercase tracking-[0.18em] text-forest link-underline">Send another inquiry</button>
      </motion.div>
    );
  }

  const show = (k: keyof ContactPayload) => (touched[k] ? errors[k] : undefined);

  return (
    <form onSubmit={onSubmit} noValidate className="space-y-8" aria-describedby="form-note">
      <fieldset className="space-y-6">
        <legend className="eyebrow mb-6 text-earth">About you</legend>
        <div className="grid gap-6 md:grid-cols-2">
          <Field id="ownerName" label="Owner name" value={data.ownerName} onChange={set("ownerName")} onBlur={blur("ownerName")} error={show("ownerName")} autoComplete="name" required />
          <Field id="email" label="Email" type="email" value={data.email} onChange={set("email")} onBlur={blur("email")} error={show("email")} autoComplete="email" required />
          <Field id="phone" label="Phone" type="tel" value={data.phone} onChange={set("phone")} onBlur={blur("phone")} error={show("phone")} autoComplete="tel" required className="md:col-span-2" />
        </div>
      </fieldset>

      <fieldset className="space-y-6">
        <legend className="eyebrow mb-6 text-earth">About your dog</legend>
        <div className="grid gap-6 md:grid-cols-3">
          <Field id="dogName" label="Dog’s name" value={data.dogName} onChange={set("dogName")} onBlur={blur("dogName")} error={show("dogName")} required />
          <Field id="dogBreed" label="Breed or mix" value={data.dogBreed} onChange={set("dogBreed")} onBlur={blur("dogBreed")} error={show("dogBreed")} required />
          <Field id="dogAge" label="Age" placeholder="e.g. 3 years" value={data.dogAge} onChange={set("dogAge")} onBlur={blur("dogAge")} error={show("dogAge")} required />
        </div>
      </fieldset>

      <fieldset className="space-y-6">
        <legend className="eyebrow mb-6 text-earth">Your inquiry</legend>
        <div>
          <label htmlFor="f-service" className="mb-2 block text-sm font-medium text-forest">Preferred service <span className="text-earth" aria-hidden>*</span></label>
          <select id="f-service" value={data.service} onChange={set("service")} onBlur={blur("service")} required
            aria-invalid={Boolean(show("service"))} aria-describedby={show("service") ? "e-service" : undefined}
            className={cn(inputCls, "appearance-none bg-[url('data:image/svg+xml;utf8,<svg xmlns=%22http://www.w3.org/2000/svg%22 width=%2212%22 height=%2212%22 viewBox=%220 0 24 24%22 fill=%22none%22 stroke=%22%23183B2B%22 stroke-width=%222%22><path d=%22m6 9 6 6 6-6%22/></svg>')] bg-[length:14px] bg-[right_1rem_center] bg-no-repeat pr-10", show("service") && errCls)}>
            <option value="" disabled>Select a service…</option>
            {serviceOptions.map((o) => <option key={o.value} value={o.value}>{o.label}</option>)}
          </select>
          <ErrorText id="service" msg={show("service")} />
        </div>
        <div>
          <label htmlFor="f-message" className="mb-2 block text-sm font-medium text-forest">Message <span className="font-normal text-ink/45">(optional)</span></label>
          <textarea id="f-message" rows={5} value={data.message} onChange={set("message")} onBlur={blur("message")}
            placeholder="Tell us about your dog’s personality, play style, and anything we should know."
            className={cn(inputCls, "resize-y", show("message") && errCls)} aria-invalid={Boolean(show("message"))} />
          <ErrorText id="message" msg={show("message")} />
        </div>
        {/* Honeypot */}
        <div className="hidden" aria-hidden>
          <label htmlFor="f-website">Website</label>
          <input id="f-website" tabIndex={-1} autoComplete="off" value={data.website} onChange={set("website")} />
        </div>
      </fieldset>

      <AnimatePresence>
        {(status === "error" || status === "not-configured") && (
          <motion.div initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: "auto" }} exit={{ opacity: 0, height: 0 }}
            role="alert" className="overflow-hidden">
            <div className="flex gap-4 border border-earth/40 bg-cream p-5 text-sm text-ink/75">
              <CircleAlert className="h-5 w-5 shrink-0 text-earth" strokeWidth={1.6} aria-hidden />
              <div>
                <p className="font-semibold text-forest">
                  {status === "not-configured" ? "Online inquiries aren’t connected just yet." : "Your inquiry wasn’t sent."}
                </p>
                <p className="mt-1">
                  {status === "not-configured"
                    ? "Nothing was submitted. Please call us — we’d love to hear about your dog."
                    : "Something went wrong on our side. Please try again, or call us directly."}
                </p>
                <a href={site.phone.href} className="mt-3 inline-flex items-center gap-2 font-semibold text-forest">
                  <Phone className="h-4 w-4" strokeWidth={1.6} aria-hidden /> {site.phone.display}
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <div className="flex flex-col gap-5 border-t border-forest/10 pt-8 md:flex-row md:items-center md:justify-between">
        <p id="form-note" className="max-w-sm text-xs leading-relaxed text-ink/50">
          Fields marked * are required. Submitting an inquiry doesn’t confirm enrollment; we’ll follow up to discuss your dog and next steps.
        </p>
        <button type="submit" disabled={status === "submitting"}
          className="group inline-flex items-center justify-center gap-3 rounded-full bg-forest px-9 py-4 text-[0.78rem] font-semibold uppercase tracking-[0.16em] text-ivory transition-all duration-500 ease-retreat hover:bg-woodland active:scale-[0.98] disabled:cursor-wait disabled:opacity-70">
          {status === "submitting" ? <Loader2 className="h-4 w-4 animate-spin" aria-hidden /> : <Send className="h-4 w-4 transition-transform duration-500 group-hover:translate-x-0.5" strokeWidth={1.6} aria-hidden />}
          {status === "submitting" ? "Sending" : "Send inquiry"}
        </button>
      </div>
    </form>
  );
}

const inputCls = "w-full rounded-sm border border-forest/20 bg-ivory px-4 py-3.5 text-base text-ink placeholder:text-ink/35 transition-colors duration-300 focus:border-forest focus:outline-none focus:ring-2 focus:ring-gold/40";
const errCls = "border-earth focus:border-earth";

function ErrorText({ id, msg }: { id: string; msg?: string }) {
  return (
    <AnimatePresence>
      {msg && (
        <motion.p id={`e-${id}`} initial={{ opacity: 0, y: -4 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}
          className="mt-2 flex items-center gap-1.5 text-xs text-earth">
          <CircleAlert className="h-3.5 w-3.5" strokeWidth={1.8} aria-hidden />{msg}
        </motion.p>
      )}
    </AnimatePresence>
  );
}

function Field({ id, label, error, className, required, ...props }: {
  id: keyof ContactPayload; label: string; error?: string; className?: string; required?: boolean;
} & React.InputHTMLAttributes<HTMLInputElement>) {
  return (
    <div className={className}>
      <label htmlFor={`f-${id}`} className="mb-2 block text-sm font-medium text-forest">
        {label} {required && <span className="text-earth" aria-hidden>*</span>}
      </label>
      <input id={`f-${id}`} name={id} required={required} aria-invalid={Boolean(error)} aria-describedby={error ? `e-${id}` : undefined}
        className={cn(inputCls, error && errCls)} {...props} />
      <ErrorText id={id} msg={error} />
    </div>
  );
}
