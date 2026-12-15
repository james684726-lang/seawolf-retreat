import { buildMetadata } from "@/lib/seo";
import PageHero from "@/components/shared/PageHero";
import RevenueSection from "@/components/pricing/RevenueSection";

/**
 * Business-planning page. Intentionally NOT linked from public navigation and
 * excluded from search engines (noindex + omitted from sitemap) because it contains
 * internal revenue estimates. Link to it, or move <RevenueSection /> elsewhere, if the client wishes.
 */
export const metadata = buildMetadata({
  title: "Additional Revenue from Add-on Services",
  description: "Estimated add-on revenue and contribution margin for Sea Wolf Retreat premium services.",
  path: "/add-on-revenue",
  noIndex: true,
});

export default function AddOnRevenuePage() {
  return (
    <>
      <PageHero eyebrow="Internal planning" compact title={<>Add-on <em className="text-gold-soft">revenue estimates.</em></>}
        intro="Planning estimates supplied by Sea Wolf Retreat. Not a forecast or guarantee of results." />
      <RevenueSection />
    </>
  );
}
