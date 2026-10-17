"use client";

import { Fragment, useState } from "react";
import type { leaderboard, participantBreakdown } from "@/lib/leaderboard";
import { formatDate } from "@/lib/events";

type Standing = ReturnType<typeof leaderboard>[number];
type Breakdown = ReturnType<typeof participantBreakdown>;

function Movement({ value }: { value: number | null }) {
  const label = value === null
    ? "New participant; no previous ranking"
    : value > 0
      ? `Up ${value} ${value === 1 ? "place" : "places"} since the previous round`
      : value < 0
        ? `Down ${-value} ${value === -1 ? "place" : "places"} since the previous round`
        : "Ranking unchanged since the previous round";
  return (
    <span
      role="img"
      aria-label={label}
      title={label}
      className={`inline-flex min-w-6 justify-center ${value === null ? "text-xs" : "text-xl"} ${
        value !== null && value > 0
          ? "movement-up"
          : value !== null && value < 0
            ? "movement-down"
            : "text-ink-700"
      }`}
    >
      {value === null ? "New" : value > 0 ? "↑" : value < 0 ? "↓" : "—"}
    </span>
  );
}

export function OverallDebateLeaderboard({
  rows,
  breakdowns,
  season,
}: {
  rows: Standing[];
  breakdowns: Record<string, Breakdown>;
  season: string;
}) {
  const [expanded, setExpanded] = useState<string | null>(null);
  return (
    <>
      <p className="text-ink-500 text-sm mb-4">
        Select a participant’s name to see their points for each published round.
        Green ↑ means up, red ↓ means down, and — means unchanged since the previous round.
      </p>
      <div className="hub-table-wrap" tabIndex={0} role="region" aria-label="Overall debate leaderboard, scroll horizontally on small screens">
        <table className="hub-table">
          <caption className="sr-only">Overall debate standings for {season}</caption>
          <thead>
            <tr>
              {["Rank", "Participant", "Overall points", "Rounds", "Movement"].map((label) => (
                <th key={label} scope="col">{label}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {rows.map((row) => {
              const open = expanded === row.id;
              const panelId = `debate-breakdown-${row.id}`;
              const buttonId = `debate-participant-${row.id}`;
              return (
                <Fragment key={row.id}>
                  <tr>
                    <td>{row.rank}</td>
                    <th scope="row">
                      <button
                        id={buttonId}
                        type="button"
                        aria-expanded={open}
                        aria-controls={panelId}
                        onClick={() => setExpanded(open ? null : row.id)}
                        className="cursor-pointer text-left text-navy-900 underline underline-offset-4 py-2 hover:text-ink-700"
                      >
                        {row.name} <span aria-hidden="true">{open ? "−" : "+"}</span>
                      </button>
                    </th>
                    <td className="font-semibold">{row.score}</td>
                    <td>{row.rounds}</td>
                    <td><Movement value={row.movement} /></td>
                  </tr>
                  <tr id={panelId} hidden={!open}>
                    <td colSpan={5} className="bg-cream-100">
                      <div role="region" aria-labelledby={buttonId}>
                        <p className="text-navy-900 font-semibold mb-4">{row.name}: round-by-round points</p>
                        <table className="hub-table">
                          <caption className="sr-only">{row.name}’s points by round</caption>
                          <thead><tr><th scope="col">Round</th><th scope="col">Dates</th><th scope="col">Points</th><th scope="col">Running total</th></tr></thead>
                          <tbody>
                            {breakdowns[row.id].map((round) => (
                              <tr key={round.id}>
                                <th scope="row">Round {round.number}: {round.title}</th>
                                <td>
                                  {round.startDate && `${formatDate(round.startDate)} – `}
                                  {formatDate(round.date)}
                                </td>
                                <td>{round.score === null ? "No score recorded" : round.score}</td>
                                <td>{round.cumulative}</td>
                              </tr>
                            ))}
                          </tbody>
                          <tfoot><tr><th scope="row" colSpan={3}>Overall points</th><td className="font-semibold">{row.score}</td></tr></tfoot>
                        </table>
                      </div>
                    </td>
                  </tr>
                </Fragment>
              );
            })}
          </tbody>
        </table>
      </div>
    </>
  );
}
