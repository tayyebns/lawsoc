import { OverallDebateLeaderboard } from "./OverallDebateLeaderboard";
import Link from "next/link";
import { events } from "@/data/events";
import type { CompetitionData, Discipline } from "@/data/competitions";
import {
  leaderboard,
  orderedRounds,
  roundStandings,
  participantBreakdown,
} from "@/lib/leaderboard";
import { formatDate } from "@/lib/events";
import { EventCard } from "@/components/shared/EventCard";
import { EmptyState } from "@/components/shared/EmptyState";

export function CompetitionSection({
  discipline,
  data,
}: {
  discipline: Discipline;
  data: CompetitionData;
}) {
  const title = discipline === "debating" ? "Debating" : "Mooting";
  const rows = leaderboard(data);
  const updated = data.rounds
    .map((r) => r.publishedAt)
    .sort((a, b) => Date.parse(b) - Date.parse(a))[0];
  return (
    <section id={discipline} className="hub-section border-t border-ink-200">
      <div className="flex flex-wrap justify-between items-end gap-4 mb-10">
        <div>
          <p className="section-label mb-3">{data.season} season</p>
          <h2 className="text-4xl md:text-5xl text-navy-900">{title}</h2>
        </div>
        <a href={`#${discipline}-leaderboard`} className="hub-link">
          View leaderboard ↓
        </a>
      </div>
      <div className="grid md:grid-cols-2 gap-6 mb-14">
        {(["internal", "external"] as const).map((scope) => (
          <div key={scope} className="hub-card">
            <h3 className="text-2xl text-navy-900 mb-5">
              {scope === "internal" ? "Internal" : "External"} Competitions
            </h3>
            {data.competitions.filter((c) => c.scope === scope).length === 0 ? (
              <p className="text-ink-500">
                Competition details will be published here when confirmed.
              </p>
            ) : (
              data.competitions
                .filter((c) => c.scope === scope)
                .map((c) => (
                  <article key={c.id} id={c.id} className="mt-6">
                    <h4 className="text-xl text-navy-900">{c.title}</h4>
                    <p className="text-ink-500 mt-3">{c.description}</p>
                    {events
                      .filter((e) => c.eventSlugs.includes(e.slug))
                      .map((e) => (
                        <EventCard key={e.id} event={e} variant="compact" />
                      ))}
                    {data.rounds.some((r) => r.competitionId === c.id) && (
                      <a href={`#${discipline}-history`} className="hub-link">
                        Round results and history →
                      </a>
                    )}
                  </article>
                ))
            )}
          </div>
        ))}
      </div>
      <div id={`${discipline}-leaderboard`} className="mb-14 scroll-mt-24">
        <p className="section-label mb-3">Season standings</p>
        <h3 className="text-3xl text-navy-900 mb-4">
          {discipline === "debating"
            ? "Overall Debate Leaderboard"
            : "Mooting Leaderboard"}
        </h3>
        <p className="text-ink-500 text-sm mb-6">
          Accumulated scores across published rounds. Equal scores share a
          ranking. Movement compares the previous round’s cumulative standings.
        </p>
        {updated && (
          <p className="text-ink-700 text-sm mb-4">
            Last updated:{" "}
            <time dateTime={updated}>
              {new Date(updated).toLocaleString("en-GB", {
                timeZone: "Europe/London",
                dateStyle: "long",
                timeStyle: "short",
              })}{" "}
              (London time)
            </time>
          </p>
        )}
        {rows.length === 0 ? (
          <EmptyState
            title="The season starts here"
            description="No scores have been published yet. Rankings and movement will appear once verified round results are available."
          />
        ) : discipline === "debating" ? (
          <OverallDebateLeaderboard
            rows={rows}
            season={data.season}
            breakdowns={Object.fromEntries(
              rows.map((row) => [row.id, participantBreakdown(data.rounds, row.id)]),
            )}
          />
        ) : (
          <div
            className="hub-table-wrap"
            tabIndex={0}
            role="region"
            aria-label={`${title} leaderboard, scroll horizontally on small screens`}
          >
            <table className="hub-table">
              <caption className="sr-only">
                {title} {data.season} cumulative standings
              </caption>
              <thead>
                <tr>
                  {[
                    "Rank",
                    "Participant",
                    "Total score",
                    "Rounds",
                    "Movement",
                  ].map((h) => (
                    <th scope="col" key={h}>
                      {h}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {rows.map((row) => (
                  <tr key={row.id}>
                    <td>{row.rank}</td>
                    <th scope="row">{row.name}</th>
                    <td>{row.score}</td>
                    <td>{row.rounds}</td>
                    <td>
                      <span
                        className={
                          row.movement !== null && row.movement > 0
                            ? "movement-up"
                            : row.movement !== null && row.movement < 0
                              ? "movement-down"
                              : "text-ink-700"
                        }
                      >
                        {row.movement === null
                          ? "New"
                          : row.movement > 0
                            ? `↑ Up ${row.movement}`
                            : row.movement < 0
                              ? `↓ Down ${-row.movement}`
                              : "— Unchanged"}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
      <div id={`${discipline}-history`} className="mb-14 scroll-mt-24">
        <h3 className="text-3xl text-navy-900 mb-6">
          Round Results and History
        </h3>
        {data.rounds.length > 0 && (
          <p className="text-ink-500 text-sm mb-6">
            Round tables use the names recorded on each score sheet and are
            ordered by points. Score ranks are calculated from those points;
            winners are shown only when recorded.
          </p>
        )}
        {data.rounds.length === 0 ? (
          <EmptyState
            title="Results awaiting publication"
            description="Verified round dates, participants, scores and winners will be recorded here. Earlier competition records have not yet been supplied."
          />
        ) : (
          orderedRounds(data.rounds)
            .reverse()
            .map((round) => (
              <details key={round.id} className="hub-card mb-4" id={round.id}>
                <summary className="cursor-pointer text-navy-900 font-semibold">
                  Round {round.number}: {round.title} · {" "}
                  {round.startDate && `${formatDate(round.startDate)} – `}
                  {formatDate(round.date)}
                </summary>
                <p className="text-ink-500 mt-4">
                  {
                    data.competitions.find((c) => c.id === round.competitionId)
                      ?.title
                  }
                </p>
                {round.eventSlug && (
                  <Link
                    className="hub-link"
                    href={`/events/${round.eventSlug}`}
                  >
                    Event details →
                  </Link>
                )}
                <div
                  className="hub-table-wrap mt-5"
                  tabIndex={0}
                  role="region"
                  aria-label={`Round ${round.number} results`}
                >
                  <table className="hub-table">
                    <caption className="sr-only">
                      Round {round.number} results
                    </caption>
                    <thead>
                      <tr>
                        <th scope="col">Participant</th>
                        <th scope="col">Score</th>
                        <th scope="col">Score rank</th>
                        <th scope="col">Winner</th>
                      </tr>
                    </thead>
                    <tbody>
                      {roundStandings(round).map((result) => (
                        <tr key={result.participantId}>
                          <th scope="row">
                            {
                              result.nameAsPublished ??
                              data.participants.find(
                                (p) => p.id === result.participantId,
                              )?.name
                            }
                          </th>
                          <td>{result.score}</td>
                          <td>{result.placement ?? result.rank}</td>
                          <td>
                            {result.winner === undefined
                              ? "Not recorded"
                              : result.winner
                                ? "Winner"
                                : "—"}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </details>
            ))
        )}
      </div>
      <div className="grid sm:grid-cols-2 gap-6">
        {(
          [
            ["handbook", "Handbook"],
            ["markSheet", "Mark Sheet"],
          ] as const
        ).map(([key, label]) => (
          <div key={key} className="hub-card">
            <h3 className="text-2xl text-navy-900 mb-3">
              {title === "Debating" ? "Debate" : title} {label}
            </h3>
            {data.documents[key] ? (
              <a
                className="hub-link"
                href={data.documents[key]}
                target="_blank"
                rel="noopener noreferrer"
              >
                Open {title.toLowerCase()} {label.toLowerCase()} ↗
              </a>
            ) : (
              <p className="text-ink-500">
                Awaiting publication. The document will be available here once
                supplied.
              </p>
            )}
          </div>
        ))}
      </div>
    </section>
  );
}
