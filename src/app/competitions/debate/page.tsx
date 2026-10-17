import type { Metadata } from "next";
import Link from "next/link";
import { PageHero } from "@/components/shared/PageHero";
import { CompetitionSection } from "@/components/competitions/CompetitionSection";
import { competitionData } from "@/data/competitions";

export const metadata: Metadata = {
  title: "Debate Competitions",
  description: "Debate competitions, season standings, round results, handbooks and mark sheets.",
};

export default function Page() {
  return <>
    <PageHero label="Competitions" title="Debate" description="Follow the season, explore round results and find the resources to prepare for your next round.">
      <nav aria-label="Competition disciplines" className="flex flex-wrap gap-6 text-gold-400 underline underline-offset-8">
        <Link href="/competitions">All competitions</Link>
        <Link href="/competitions/debate" aria-current="page">Debate</Link>
        <Link href="/competitions/moot">Moot</Link>
      </nav>
    </PageHero>
    <div className="max-w-7xl mx-auto px-6 lg:px-10"><CompetitionSection discipline="debating" data={competitionData.debating} /></div>
  </>;
}
