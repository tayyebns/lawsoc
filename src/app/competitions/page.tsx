import Link from "next/link";
import type { Metadata } from "next";
import { PageHero } from "@/components/shared/PageHero";
import { CompetitionSection } from "@/components/competitions/CompetitionSection";
import { competitionData } from "@/data/competitions";
export const metadata: Metadata = {
  title: "Competitions",
  description:
    "Debating and mooting competitions, leaderboards, round results and advocacy documents.",
};
export default function CompetitionsPage() {
  return (
    <>
      <PageHero
        label="Competitions"
        title={
          <>
            Make your <em className="not-italic text-gold-400">case.</em>
          </>
        }
        description="Your home for debating and mooting: discover competitions, follow the season and prepare for your next round."
      >
        <nav
          aria-label="Competition disciplines"
          className="flex flex-wrap gap-6"
        >
          <Link
            href="/competitions/debate"
            className="text-gold-400 underline underline-offset-8"
          >
            Debate →
          </Link>
          <Link
            href="/competitions/moot"
            className="text-gold-400 underline underline-offset-8"
          >
            Moot →
          </Link>
        </nav>
      </PageHero>
      <div className="max-w-7xl mx-auto px-6 lg:px-10">
        <CompetitionSection
          discipline="debating"
          data={competitionData.debating}
        />
        <CompetitionSection
          discipline="mooting"
          data={competitionData.mooting}
        />
      </div>
    </>
  );
}
