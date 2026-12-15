import Link from "next/link";
import { Clock, Mail, MapPin, Phone } from "lucide-react";
import { footerNav } from "@/data/navigation";
import { site } from "@/data/site";
import Crest from "@/components/shared/Crest";
import SocialIcon from "@/components/shared/SocialIcon";
import { OakSprig } from "@/components/shared/Botanical";

export default function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="relative isolate overflow-hidden bg-woodland text-cream/75">
      <OakSprig className="pointer-events-none absolute -right-24 top-16 -z-10 w-[42rem] opacity-[0.08]" />
      <div className="container max-w-8xl pb-10 pt-24">
        <div className="grid gap-16 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <Crest size={150} />
            <p className="mt-8 max-w-xs font-serif text-2xl leading-snug text-ivory">{site.tagline}</p>
            <p className="mt-4 text-sm italic text-gold-soft/80">{site.secondaryTagline}</p>
          </div>

          <div className="grid gap-10 sm:grid-cols-3 lg:col-span-5">
            {footerNav.map((col) => (
              <div key={col.title}>
                <h2 className="eyebrow font-sans text-gold">{col.title}</h2>
                <ul className="mt-5 space-y-3 text-sm">
                  {col.links.map((l) => (
                    <li key={l.href}><Link href={l.href} className="link-underline hover:text-ivory">{l.label}</Link></li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          <div className="space-y-6 text-sm lg:col-span-3">
            <h2 className="eyebrow font-sans text-gold">Visit & Contact</h2>
            <a href={site.phone.href} className="flex items-center gap-3 font-serif text-2xl text-ivory hover:text-gold-soft">
              <Phone className="h-5 w-5 text-gold" strokeWidth={1.4} aria-hidden />{site.phone.display}
            </a>
            {site.email && (
              <a href={`mailto:${site.email}`} className="flex items-center gap-3 break-all hover:text-ivory">
                <Mail className="h-4 w-4 shrink-0 text-gold" strokeWidth={1.6} aria-hidden />{site.email}
              </a>
            )}
            <p className="flex items-start gap-3">
              <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-gold" strokeWidth={1.6} aria-hidden />
              <span>{site.location.display}<br /><span className="text-cream/50">{site.location.county} · Serving the greater St. Augustine area</span></span>
            </p>
            <div className="flex items-start gap-3">
              <Clock className="mt-0.5 h-4 w-4 shrink-0 text-gold" strokeWidth={1.6} aria-hidden />
              <ul>{site.hours.rows.map((r) => <li key={r.days}>{r.days}: {r.time}</li>)}</ul>
            </div>
            <ul className="flex gap-3 pt-2" aria-label="Social media">
              {site.social.map((s) => (
                <li key={s.id}>
                  {s.href ? (
                    <a href={s.href} target="_blank" rel="noopener noreferrer" aria-label={s.label}
                      className="flex h-10 w-10 items-center justify-center rounded-full border border-cream/20 transition-colors hover:border-gold hover:text-gold-soft">
                      <SocialIcon id={s.id} />
                    </a>
                  ) : (
                    <span title={`${s.label} — coming soon`} aria-label={`${s.label} (coming soon)`}
                      className="flex h-10 w-10 cursor-default items-center justify-center rounded-full border border-cream/10 text-cream/30">
                      <SocialIcon id={s.id} />
                    </span>
                  )}
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-20 flex flex-col gap-4 border-t border-cream/10 pt-8 text-xs text-cream/45 md:flex-row md:items-center md:justify-between">
          <p>© {year} {site.name}. All rights reserved.</p>
          <ul className="flex flex-wrap gap-6">
            <li><Link href="/privacy" className="hover:text-ivory">Privacy Policy</Link></li>
            {/* Terms of Service: add link once the client approves the terms. */}
            <li className="text-cream/30">Terms — pending approval</li>
          </ul>
        </div>
      </div>
    </footer>
  );
}
