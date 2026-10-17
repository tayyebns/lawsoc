import data from "./competitions.json";
export type Discipline = "debating" | "mooting";
export interface Participant {
  id: string;
  name: string;
}
export interface RoundResult {
  participantId: string;
  score: number;
  nameAsPublished?: string;
  placement?: number;
  winner?: boolean;
}
export interface Round {
  id: string;
  number: number;
  title: string;
  date: string;
  startDate?: string; // First session when a round spans multiple event dates
  publishedAt: string;
  competitionId: string;
  eventSlug?: string;
  results: RoundResult[];
}
export interface Competition {
  id: string;
  title: string;
  scope: "internal" | "external";
  description: string;
  eventSlugs: string[];
}
export interface CompetitionData {
  season: string;
  participants: Participant[];
  rounds: Round[];
  competitions: Competition[];
  documents: { handbook?: string; markSheet?: string };
}
export const competitionData = data as Record<Discipline, CompetitionData>;
