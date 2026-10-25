import { SponsorsSection } from "@/components/home/SponsorsSection";
import { requestTime } from "@/lib/requestTime";
import { LatestSection } from "@/components/home/LatestSection";
import type { Metadata } from "next";
import { HeroSection } from "@/components/home/HeroSection";
import { MissionSection } from "@/components/home/MissionSection";
import { EventsPreview } from "@/components/home/EventsPreview";
import { BenefitsSection } from "@/components/home/BenefitsSection";
import { StatsSection } from "@/components/home/StatsSection";
import { CTASection } from "@/components/shared/CTASection";

export const metadata: Metadata = {
  title: "BCU Law & Debating Society | Shape Your Legal Career",
  description:
    "BCU Law & Debating Society, from mock trials to networking dinners, the premier student-led society at Birmingham City University dedicated to professional excellence since 2017.",
};

export default async function HomePage() {
  const now = await requestTime();
  return (
    <>
      <HeroSection />
      <LatestSection now={now} />
      <MissionSection />
      <EventsPreview initialNow={now} />
      <BenefitsSection />
      <StatsSection />
      <SponsorsSection />
      <CTASection />
    </>
  );
}
