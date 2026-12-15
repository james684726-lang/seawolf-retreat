import Crest from "@/components/shared/Crest";
import ButtonLink from "@/components/ui/ButtonLink";

export default function NotFound() {
  return (
    <section className="flex min-h-[90vh] items-center bg-woodland pt-24 text-center text-ivory">
      <div className="container max-w-2xl">
        <div className="flex justify-center"><Crest small size={110} /></div>
        <p className="eyebrow mt-10 text-gold-soft">404 · Off the trail</p>
        <h1 className="mt-5 text-display-lg text-ivory">This path leads <em className="text-gold-soft">nowhere.</em></h1>
        <p className="mt-6 text-cream/70">Even the best noses lose a scent sometimes. Let’s get you back to the retreat.</p>
        <div className="mt-10 flex flex-wrap justify-center gap-4">
          <ButtonLink href="/" variant="gold">Back home</ButtonLink>
          <ButtonLink href="/explore" variant="outline-light">Explore the Retreat</ButtonLink>
        </div>
      </div>
    </section>
  );
}
