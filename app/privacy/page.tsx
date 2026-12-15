import { site } from "@/data/site";
import { buildMetadata } from "@/lib/seo";
import PageHero from "@/components/shared/PageHero";

export const metadata = buildMetadata({ title: "Privacy Policy", description: `Privacy policy for ${site.name}.`, path: "/privacy" });

/**
 * PLACEHOLDER — the client's approved privacy policy has not been supplied.
 * Replace this page's body with the final, legally reviewed text before launch.
 */
export default function PrivacyPage() {
  return (
    <>
      <PageHero eyebrow="Legal" compact title="Privacy Policy" />
      <section className="section-y bg-ivory">
        <div className="container max-w-3xl space-y-6 text-lg leading-relaxed text-ink/75">
          <p className="rounded-sm border border-dashed border-earth/40 bg-cream p-5 text-sm text-earth">
            Our full privacy policy is being finalized and will be published here before launch.
          </p>
          <p>
            When you send an enrollment inquiry, the details you provide (your name, email, phone number and information about your dog) are used only to respond to your inquiry.
            For any privacy question, please call {site.name} at <a className="text-forest underline underline-offset-4" href={site.phone.href}>{site.phone.display}</a>.
          </p>
        </div>
      </section>
    </>
  );
}
