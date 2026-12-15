import { Clock, Mail, MapPin, Phone } from "lucide-react";
import { site } from "@/data/site";
import { buildMetadata } from "@/lib/seo";
import PageHero from "@/components/shared/PageHero";
import Reveal from "@/components/shared/Reveal";
import Eyebrow from "@/components/shared/Eyebrow";
import SocialIcon from "@/components/shared/SocialIcon";
import { OakSprig } from "@/components/shared/Botanical";
import ContactForm from "@/components/contact/ContactForm";
import LocationMap from "@/components/contact/LocationMap";

export const metadata = buildMetadata({
  title: "Contact & Enrollment",
  description: "Start an enrollment inquiry with Sea Wolf Retreat, boutique dog daycare in Hastings, FL 32145. Call (904) 789-4220 — Monday to Friday, 7:30 AM to 6:00 PM.",
  path: "/contact",
});

export default async function ContactPage({ searchParams }: { searchParams: Promise<{ service?: string }> }) {
  const { service } = await searchParams;
  return (
    <>
      <PageHero eyebrow="Contact & enrollment" compact
        title={<>Let’s meet <em className="text-gold-soft">your dog.</em></>}
        intro="Tell us a little about your dog and we’ll be in touch about enrollment, availability and next steps." />

      <section className="section-y bg-cream">
        <div className="container max-w-8xl">
          <div className="grid gap-12 lg:grid-cols-12">
            <Reveal className="lg:col-span-7">
              <div className="bg-ivory p-7 shadow-[0_40px_80px_-50px_rgba(16,42,32,0.45)] md:p-12">
                <h2 className="font-serif text-4xl">Enrollment inquiry</h2>
                <p className="mb-10 mt-3 text-ink/60">We welcome medium and large dogs from Hastings, St. Augustine and the surrounding area.</p>
                <ContactForm defaultService={service} />
              </div>
            </Reveal>

            <aside className="space-y-6 lg:col-span-5">
              <Reveal delay={0.1}>
                <div className="relative overflow-hidden bg-woodland p-10 text-ivory">
                  <OakSprig className="pointer-events-none absolute -right-10 bottom-0 w-72 opacity-15" />
                  <Eyebrow tone="light">Prefer to talk?</Eyebrow>
                  <a href={site.phone.href} className="mt-5 flex items-center gap-4 font-serif text-4xl text-ivory hover:text-gold-soft">
                    <Phone className="h-7 w-7 text-gold" strokeWidth={1.2} aria-hidden />{site.phone.display}
                  </a>
                  {site.email && (
                    <a href={`mailto:${site.email}`} className="mt-4 flex items-center gap-4 text-base text-cream/85 hover:text-gold-soft">
                      <Mail className="h-5 w-5 text-gold" strokeWidth={1.4} aria-hidden />{site.email}
                    </a>
                  )}
                  <dl className="mt-10 space-y-6 text-sm text-cream/75">
                    <div className="flex gap-4">
                      <dt><MapPin className="h-5 w-5 text-gold" strokeWidth={1.4} aria-label="Location" /></dt>
                      <dd>
                        <span className="block text-ivory">{site.location.display}</span>
                        {site.location.county}
                        <span className="mt-1 block text-cream/50">Serving {site.location.serviceArea.join(" & ")} and the surrounding area</span>
                      </dd>
                    </div>
                    <div className="flex gap-4">
                      <dt><Clock className="h-5 w-5 text-gold" strokeWidth={1.4} aria-label="Hours" /></dt>
                      <dd>
                        {site.hours.rows.map((r) => <span key={r.days} className="block">{r.days}: <span className="text-ivory">{r.time}</span></span>)}
                        <span className="mt-1 block text-cream/50">Half day: {site.hours.halfDay.toLowerCase()} · Late pickup: {site.hours.latePickup}</span>
                      </dd>
                    </div>
                  </dl>
                  <div className="mt-10 flex gap-3 border-t border-ivory/10 pt-8">
                    {site.social.map((s) => s.href ? (
                      <a key={s.id} href={s.href} target="_blank" rel="noopener noreferrer" aria-label={s.label}
                        className="flex h-10 w-10 items-center justify-center rounded-full border border-ivory/25 hover:border-gold hover:text-gold-soft"><SocialIcon id={s.id} /></a>
                    ) : (
                      <span key={s.id} aria-label={`${s.label} (coming soon)`} title={`${s.label} — coming soon`}
                        className="flex h-10 w-10 items-center justify-center rounded-full border border-ivory/10 text-cream/30"><SocialIcon id={s.id} /></span>
                    ))}
                  </div>
                </div>
              </Reveal>
              <Reveal delay={0.15}><LocationMap /></Reveal>
            </aside>
          </div>
        </div>
      </section>
    </>
  );
}
