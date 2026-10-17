import type { CompetitionData, Round } from "../data/competitions";

export function orderedRounds(rounds: Round[]) {
  return [...rounds].sort((a, b) => a.number - b.number);
}

// Round sheets may not be in score order; calculate rank from the actual points.
export function roundStandings(round: Round) {
  return [...round.results]
    .sort((a, b) =>
      b.score - a.score || a.participantId.localeCompare(b.participantId),
    )
    .map((result) => ({
      ...result,
      rank: 1 + round.results.filter((other) => other.score > result.score).length,
    }));
}

function standings(data: CompetitionData, rounds: Round[]) {
  const totals = new Map<string, { score: number; rounds: number }>();
  for (const round of rounds) {
    for (const result of round.results) {
      const previous = totals.get(result.participantId) ?? {
        score: 0,
        rounds: 0,
      };
      totals.set(result.participantId, {
        score: previous.score + result.score,
        rounds: previous.rounds + 1,
      });
    }
  }
  const rows = [...totals]
    .map(([id, total]) => {
      const participant = data.participants.find((p) => p.id === id);
      if (!participant) throw new Error(`Unknown participant: ${id}`);
      return { ...participant, ...total };
    })
    .sort(
      (a, b) =>
        b.score - a.score ||
        a.name.localeCompare(b.name, "en-GB") ||
        a.id.localeCompare(b.id),
    );
  return rows.map((row) => ({
    ...row,
    rank: 1 + rows.filter((other) => other.score > row.score).length,
  }));
}

// Competition ranking: equal totals share a rank (1, 1, 3). No invented tie-break.
export function leaderboard(data: CompetitionData) {
  const rounds = orderedRounds(data.rounds);
  const previous = standings(data, rounds.slice(0, -1));
  return standings(data, rounds).map((row) => {
    const before = previous.find((p) => p.id === row.id);
    return { ...row, movement: before ? before.rank - row.rank : null };
  });
}

export function validateCompetition(data: CompetitionData) {
  const unique = (ids: (string | number)[], label: string) => {
    if (new Set(ids).size !== ids.length) throw new Error(`Duplicate ${label}`);
  };
  unique(
    data.participants.map((p) => p.id),
    "participant ID",
  );
  unique(
    data.competitions.map((c) => c.id),
    "competition ID",
  );
  unique(
    data.rounds.map((r) => r.id),
    "round ID",
  );
  unique(
    data.rounds.map((r) => r.number),
    "round number",
  );
  for (const round of data.rounds) {
    if (!data.competitions.some((c) => c.id === round.competitionId))
      throw new Error(`Unknown competition: ${round.competitionId}`);
    if (
      !Number.isInteger(round.number) ||
      round.number < 1 ||
      !Number.isFinite(Date.parse(round.date)) ||
      (round.startDate !== undefined &&
        (!Number.isFinite(Date.parse(round.startDate)) ||
          round.startDate > round.date)) ||
      !Number.isFinite(Date.parse(round.publishedAt))
    )
      throw new Error(`Invalid round: ${round.id}`);
    unique(
      round.results.map((r) => r.participantId),
      "participant within a round",
    );
    for (const result of round.results) {
      if (
        !data.participants.some((p) => p.id === result.participantId) ||
        !Number.isFinite(result.score) ||
        (result.placement !== undefined &&
          (!Number.isInteger(result.placement) || result.placement < 1))
      )
        throw new Error(`Invalid result in ${round.id}`);
    }
  }
}

// A missing result stays unknown rather than being presented as a zero score.
export function participantBreakdown(rounds: Round[], participantId: string) {
  let cumulative = 0;
  return orderedRounds(rounds).map((round) => {
    const result = round.results.find(
      (entry) => entry.participantId === participantId,
    );
    if (result) cumulative += result.score;
    return {
      id: round.id,
      number: round.number,
      title: round.title,
      date: round.date,
      startDate: round.startDate,
      score: result?.score ?? null,
      cumulative,
    };
  });
}
