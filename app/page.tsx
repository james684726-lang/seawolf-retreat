import { Suspense } from "react";
import Hero from "@/components/home/Hero";
import BrandIntro from "@/components/home/BrandIntro";
import RetreatPreview from "@/components/home/RetreatPreview";
import DaycarePreview from "@/components/home/DaycarePreview";
import RatesPreview from "@/components/home/RatesPreview";
import ExperiencesPreview from "@/components/home/ExperiencesPreview";
import KitchenPreview from "@/components/home/KitchenPreview";
import FounderPreview from "@/components/home/FounderPreview";
import GivingBackPreview from "@/components/home/GivingBackPreview";
import VideoPreview from "@/components/home/VideoPreview";
import FinalCTA from "@/components/home/FinalCTA";
import YouTubeShortsSection from "@/components/shorts/YouTubeShortsSection";
import { VideoCardSkeleton } from "@/components/ui/Skeleton";

export const revalidate = 3600;

function VideoFallback() {
  return (
    <section className="section-y bg-forest"><div className="container grid max-w-8xl gap-6 md:grid-cols-3">
      {[0, 1, 2].map((i) => <VideoCardSkeleton key={i} dark />)}
    </div></section>
  );
}

export default function HomePage() {
  return (
    <>
      <Hero />
      <BrandIntro />
      <RetreatPreview />
      <DaycarePreview />
      <RatesPreview />
      <ExperiencesPreview />
      <KitchenPreview />
      <FounderPreview />
      <GivingBackPreview />
      <Suspense fallback={<VideoFallback />}><VideoPreview /></Suspense>
      <YouTubeShortsSection />
      <FinalCTA />
    </>
  );
}
