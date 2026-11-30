// Synthetic fixtures stay in tests; none are published as society records.
const { test } = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const ts = require("typescript");
require.extensions[".ts"] = (module, filename) => {
  module._compile(
    ts.transpileModule(fs.readFileSync(filename, "utf8"), {
      compilerOptions: {
        module: ts.ModuleKind.CommonJS,
        target: ts.ScriptTarget.ES2020,
        esModuleInterop: true,
      },
    }).outputText,
    filename,
  );
};
const {
  leaderboard,
  validateCompetition,
} = require("../src/lib/leaderboard.ts");
const {
  categoriseEvents,
  isPastEvent,
  londonDate,
} = require("../src/lib/events.ts");
const {
  recentAnnouncements,
  announcementHref,
} = require("../src/lib/announcements.ts");
const { events } = require("../src/data/events.ts");
const { competitionData } = require("../src/data/competitions.ts");
const { hub } = require("../src/data/hub.ts");
const { committeeMembers } = require("../src/data/committeeMembers.ts");
const { governanceDocuments } = require("../src/data/governance.ts");
const fixture = () => ({
  season: "test",
  participants: ["a", "b", "c"].map((id) => ({ id, name: `Test ${id}` })),
  competitions: [
    {
      id: "test",
      title: "Test only",
      scope: "internal",
      eventSlugs: [],
      description: "",
    },
  ],
  documents: {},
  rounds: [],
});
const round = (number, results) => ({
  id: `test-${number}`,
  number,
  title: "Synthetic round",
  date: `2026-01-0${number}`,
  publishedAt: `2026-01-0${number}T18:00:00Z`,
  competitionId: "test",
  results: results.map(([participantId, score]) => ({ participantId, score })),
});

test("empty leaderboard and first round do not invent historical movement", () => {
  const data = fixture();
  assert.deepEqual(leaderboard(data), []);
  data.rounds.push(
    round(1, [
      ["a", 10],
      ["b", 5],
    ]),
  );
  assert.deepEqual(
    leaderboard(data).map((r) => [r.rank, r.movement, r.rounds]),
    [
      [1, null, 1],
      [2, null, 1],
    ],
  );
});
test("successive rounds calculate accumulated scores, up/down movement and newcomers", () => {
  const data = fixture();
  data.rounds = [
    round(2, [
      ["b", 20],
      ["c", 12],
    ]),
    round(1, [
      ["a", 10],
      ["b", 5],
    ]),
  ];
  const original = JSON.stringify(data);
  assert.deepEqual(
    leaderboard(data).map((r) => [r.id, r.rank, r.score, r.rounds, r.movement]),
    [
      ["b", 1, 25, 2, 1],
      ["c", 2, 12, 1, null],
      ["a", 3, 10, 1, -2],
    ],
  );
  assert.equal(JSON.stringify(data), original);
});
test("ties share competition ranks; unchanged positions and a later tie break are derived", () => {
  const data = fixture();
  data.rounds = [
    round(1, [
      ["a", 10],
      ["b", 10],
      ["c", 5],
    ]),
    round(2, [
      ["a", 0],
      ["b", 0],
      ["c", 0],
    ]),
  ];
  assert.deepEqual(
    leaderboard(data).map((r) => [r.rank, r.movement]),
    [
      [1, 0],
      [1, 0],
      [3, 0],
    ],
  );
  data.rounds.push(
    round(3, [
      ["b", 1],
      ["c", 5],
    ]),
  );
  assert.deepEqual(
    leaderboard(data).map((r) => [r.id, r.rank, r.movement]),
    [
      ["b", 1, 0],
      ["a", 2, -1],
      ["c", 2, 1],
    ],
  );
});
test("independent discipline inputs never share scores", () => {
  const debating = fixture(),
    mooting = fixture();
  debating.rounds.push(round(1, [["a", 100]]));
  mooting.rounds.push(round(1, [["b", 2]]));
  assert.equal(leaderboard(debating)[0].id, "a");
  assert.equal(leaderboard(mooting)[0].score, 2);
});
test("invalid scores, participant references and duplicate results fail validation", () => {
  const data = fixture();
  data.rounds = [round(1, [["a", 1]])];
  validateCompetition(data);
  data.rounds[0].results.push({ participantId: "a", score: 2 });
  assert.throws(() => validateCompetition(data), /Duplicate/);
  data.rounds[0].results = [{ participantId: "missing", score: 2 }];
  assert.throws(() => validateCompetition(data), /Invalid result/);
  data.rounds[0].results = [{ participantId: "a", score: NaN }];
  assert.throws(() => validateCompetition(data), /Invalid result/);
});
test("exact end-time boundary, ongoing and multi-day events", () => {
  const event = { date: "2026-11-18", endsAt: "2026-11-19T18:00:00Z" };
  assert.equal(isPastEvent(event, Date.parse("2026-11-19T17:59:59Z")), false);
  assert.equal(isPastEvent(event, Date.parse(event.endsAt)), true);
});
test("date-only archive policy uses London midnight across BST and GMT", () => {
  assert.equal(londonDate(Date.parse("2026-07-17T23:00:00Z")), "2026-07-18");
  assert.equal(
    isPastEvent({ date: "2026-07-17" }, Date.parse("2026-07-17T22:59:59Z")),
    false,
  );
  assert.equal(
    isPastEvent({ date: "2026-07-17" }, Date.parse("2026-07-17T23:00:00Z")),
    true,
  );
  assert.equal(
    isPastEvent({ date: "2026-11-27" }, Date.parse("2026-11-28T00:00:00Z")),
    true,
  );
});
test("events sort both ways and next event changes without data movement", () => {
  const now = Date.parse("2026-10-12T12:00:00Z");
  const grouped = categoriseEvents(events.filter(event => event.id <= 4), now);
  assert.deepEqual(
    grouped.upcoming.map((e) => e.id),
    [3, 4],
  );
  assert.deepEqual(
    grouped.past.map((e) => e.id),
    [2, 1],
  );
  assert.equal(
    categoriseEvents(events.filter(event => event.id <= 4), Date.parse("2026-11-18T18:00:00Z")).upcoming[0].id,
    4,
  );
  assert.equal(
    categoriseEvents(
      events,
      Math.max(...events.map(e => Date.parse(e.endsAt ?? `${e.date}T23:59:59Z`))) + 86400000,
    ).upcoming.length,
    0,
  );
  assert.equal(categoriseEvents([], now).upcoming[0], undefined);
});
test("announcements are newest first, do not mutate input and exclude future publications", () => {
  const items = [
    { id: "old", date: "2026-01-01" },
    { id: "future", date: "2027-01-01" },
    { id: "new", date: "2026-02-01" },
  ];
  assert.deepEqual(
    recentAnnouncements(items, Date.parse("2026-10-12")).map((a) => a.id),
    ["new", "old"],
  );
  assert.equal(items[0].id, "old");
  assert.equal(
    announcementHref({ reference: { type: "event", id: events[0].slug } }),
    `/events/${events[0].slug}`,
  );
  assert.equal(
    announcementHref({ reference: { type: "event", id: "missing" } }),
    undefined,
  );
});
test("published content has unique identifiers, valid local assets and existing cross references", () => {
  const unique = (items) => assert.equal(new Set(items).size, items.length);
  const url = (href) => {
    if (!href) return;
    assert.ok(
      href.startsWith("/") || /^https:\/\//.test(href),
      `Unsupported URL ${href}`,
    );
    if (href.startsWith("/") && /\.[a-z0-9]+$/i.test(href))
      assert.ok(
        fs.existsSync(path.join(__dirname, "../public", href)),
        `Missing file ${href}`,
      );
  };
  unique(events.map((e) => e.slug));
  unique(events.map((e) => e.id));
  for (const event of events) {
    assert.match(event.date, /^\d{4}-\d{2}-\d{2}$/);
    url(event.registrationLink);
    for (const poster of event.posters ?? []) {
      url(poster.src);
      assert.ok(poster.alt);
    }
    if (event.endsAt) assert.ok(Number.isFinite(Date.parse(event.endsAt)));
    if (event.competitionId)
      assert.ok(
        Object.values(competitionData).some((d) =>
          d.competitions.some((c) => c.id === event.competitionId),
        ),
      );
  }
  unique(
    Object.values(competitionData).flatMap((data) =>
      data.rounds.map((round) => round.id),
    ),
  );
  unique(
    Object.values(competitionData).flatMap((data) =>
      data.competitions.map((competition) => competition.id),
    ),
  );
  for (const data of Object.values(competitionData)) {
    validateCompetition(data);
    for (const c of data.competitions)
      for (const slug of c.eventSlugs)
        assert.ok(events.some((e) => e.slug === slug));
    for (const r of data.rounds)
      if (r.eventSlug) assert.ok(events.some((e) => e.slug === r.eventSlug));
    Object.values(data.documents).forEach(url);
  }
  unique(hub.resources.map((r) => r.id));
  unique(hub.announcements.map((a) => a.id));
  unique(hub.albums.map((a) => a.id));
  hub.resources.forEach((r) => url(r.href));
  hub.announcements.forEach((a) => {
    assert.ok(Number.isFinite(Date.parse(a.date)));
    if (a.reference) assert.ok(announcementHref(a));
    url(a.href);
    if (a.image) {
      url(a.image.src);
      assert.ok(a.image.alt);
    }
  });
  url(hub.podcast.spotifyUrl);
  if (hub.podcast.poster) url(hub.podcast.poster.src);
  hub.podcast.episodes.forEach((e) => url(e.spotifyUrl));
  hub.albums.forEach((a) => {
    if (a.eventSlug) assert.ok(events.some((e) => e.slug === a.eventSlug));
    unique(a.photos.map((p) => p.id));
    a.photos.forEach((p) => {
      url(p.src);
      assert.ok(p.alt);
      assert.ok(p.width > 0 && p.height > 0);
    });
  });
  governanceDocuments.forEach((d) => url(d.href));
});
test("committee current academic years change while historical first-year wins remain", () => {
  assert.match(
    committeeMembers.find((m) => m.position === "President").year,
    /Third Year/,
  );
  const secretary = committeeMembers.find((m) => m.position === "Secretary");
  assert.match(secretary.bio, /second-year Law student/);
  assert.match(secretary.bio, /both semesters of her first year/);
});

test("published debate sheets retain decimal scores and produce cumulative movement", () => {
  const data = competitionData.debating;
  const first = data.rounds.find(round => round.id === "debate-season-1-results-round-1-2026");
  const second = data.rounds.find(round => round.id === "debate-season-1-results-round-2-2026");
  assert.equal(first.results.length, 15);
  assert.equal(second.results.length, 12);
  const rows = leaderboard({ ...data, rounds: [first, second] });
  assert.deepEqual(rows.slice(0, 3).map(row => [row.name, row.score, row.movement]), [["Kaya", 145.5, 0], ["Luyando", 136, 1], ["Ridwan", 125.5, 5]]);
  assert.equal(rows.find(row => row.name === "Salwa").score, 112.1);
  assert.equal(rows.find(row => row.name === "Jamie").rounds, 1);
  assert.equal(rows.find(row => row.name === "Uzair").movement, null);
});

test("round history sorts the supplied points and preserves published name variants", () => {
  const { roundStandings } = require("../src/lib/leaderboard.ts");
  const round = competitionData.debating.rounds.find(round => round.number === 2);
  const rows = roundStandings(round);
  assert.equal(rows.find(row => row.nameAsPublished === "Mirah").rank, 10);
  assert.equal(rows.find(row => row.nameAsPublished === "Bilal").rank, 11);
  assert.equal(rows.find(row => row.nameAsPublished === "Malaikah").score, 62.5);
  assert.equal(rows.find(row => row.nameAsPublished === "Adna").score, 49);
  assert.ok(rows.every(row => row.winner === undefined));
});

test("participant breakdown orders rounds and preserves decimals and missing scores", () => {
  const { participantBreakdown } = require("../src/lib/leaderboard.ts");
  const data = competitionData.debating;
  const reversed = data.rounds.filter(r => r.number <= 2).reverse();
  assert.deepEqual(participantBreakdown(reversed, "salwa").map(r => [r.number, r.score, r.cumulative]), [[1, 54.6, 54.6], [2, 57.5, 112.1]]);
  assert.deepEqual(participantBreakdown(reversed, "jamie").map(r => [r.score, r.cumulative]), [[61.5, 61.5], [null, 61.5]]);
  assert.deepEqual(participantBreakdown(reversed, "uzair").map(r => [r.score, r.cumulative]), [[null, 0], [50, 50]]);
  assert.deepEqual(participantBreakdown([], "salwa"), []);
  assert.equal(reversed[0].number, 2);
});

test("participant breakdown distinguishes an actual zero from an absent result", () => {
  const { participantBreakdown } = require("../src/lib/leaderboard.ts");
  assert.deepEqual(participantBreakdown([round(1, [["a", 0]]), round(2, [["b", 5]])], "a").map(r => r.score), [0, null]);
});

test("calendar entries are valid, ordered and not duplicated by event pages", () => {
  const { calendarEntries } = require("../src/data/calendar.ts");
  const { buildCalendarItems, parseStart } = require("../src/lib/calendar.ts");
  const categories = new Set(["Careers", "Skills", "Mooting", "Networking", "Debating", "Social", "Inclusion"]);
  for (const entry of calendarEntries) {
    assert.match(entry.date, /^\d{4}-\d{2}-\d{2}$/);
    assert.ok(Number.isFinite(Date.parse(entry.date)), entry.date);
    assert.ok(categories.has(entry.category), entry.title);
    assert.ok(["confirmed", "tbc"].includes(entry.status), entry.title);
    assert.ok(!events.some((e) => e.date === entry.date && e.title === entry.title), `${entry.title} duplicates an event page`);
  }
  assert.equal(parseStart("4–7 pm"), 16 * 60);
  assert.equal(parseStart("2–3:30 pm"), 14 * 60);
  assert.equal(parseStart("5 pm onwards"), 17 * 60);
  assert.equal(parseStart(undefined), null);
  const items = buildCalendarItems(events, calendarEntries);
  assert.equal(items.length, events.length + calendarEntries.length);
  for (let i = 1; i < items.length; i++) assert.ok(items[i - 1].date <= items[i].date);
  assert.ok(items.find((i) => i.title === "Karaoke Night").status === "confirmed");
});
