import { founder } from "@/data/content";
import Reveal from "@/components/shared/Reveal";
import Eyebrow from "@/components/shared/Eyebrow";
import PendingCopy from "@/components/shared/PendingCopy";
import FounderPortrait from "@/components/story/FounderPortrait";
import ButtonLink from "@/components/ui/ButtonLink";

export default function FounderPreview() {
  return (
    <section className="section-y bg-ivory" aria-labelledby="founder-heading">
      <div className="container max-w-8xl">
        <div className="grid items-center gap-16 lg:grid-cols-12">
          <Reveal className="lg:col-span-5">
            <FounderPortrait />
          </Reveal>
          <div className="lg:col-span-6 lg:col-start-7">
            <Reveal><Eyebrow className="mb-6">Meet the founder</Eyebrow></Reveal>
            <Reveal delay={0.05}>
              <h2 id="founder-heading" className="text-display-lg">A retreat built from <em className="text-moss">a love of dogs.</em></h2>
            </Reveal>
            <Reveal delay={0.1} className="mt-10">
              <PendingCopy block={{ ...founder.bio, paragraphs: founder.bio.paragraphs.slice(0, 2) }} dropCap />
            </Reveal>
            <Reveal delay={0.15} className="mt-10 flex flex-wrap gap-4">
              <ButtonLink href="/founder" variant="forest">Meet the Founder</ButtonLink>
              <ButtonLink href="/founder#why" variant="text">Why I created Sea Wolf</ButtonLink>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
