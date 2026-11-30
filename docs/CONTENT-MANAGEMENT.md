# Managing the society hub

The site retains Next.js 16, React, Tailwind CSS and the existing navy/gold design. There is no database, CMS or login. Content is versioned in `src/data/`; edit it, run the checks below, and deploy using the existing Vercel workflow. Content edits require a deployment, but date-based event archiving does not.

## Events

Add an `Event` record to `src/data/events.ts`. Keep past records in that same array: never manually move or delete them. Use a unique numeric `id`, unique `slug`, title, category, `date` (`YYYY-MM-DD`), display `time`, location and description. Keep long descriptions in `fullDescription`, paragraphs separated by `\n\n`. Copy existing records as a template. Every event also appears automatically on the Events page calendar view (`/events?view=calendar`); no separate calendar entry is needed.

Dates that don't need a full event page (TBC debates, book clubs, socials from the annual events calendar) go in `src/data/calendar.ts` instead: `date`, `title`, `category`, `status` (`confirmed` or `tbc`) and optional `time`/`location`. They appear on the calendar only. When an entry gets a registration link or poster, move it to `events.ts` and delete the calendar entry so it isn't listed twice (a test checks for same-date, same-title duplicates).

When confirmed, supply `startsAt` and `endsAt` as full ISO timestamps with the correct UK offset: `+00:00` in GMT, `+01:00` in BST. Multi-day events use their actual final end timestamp. The event becomes past at `endsAt`. When an end time is unknown, the archive policy is the end of the advertised day in Europe/London; this is not presented as a scheduled end time. Confirm unknown end times when possible.

Upcoming events sort earliest first; past events sort latest first. The homepage uses the same selector. Date-sensitive pages render at request time and open pages recheck every second and on focus. For same-day events with unknown start times, their order is based on their date and ID until a confirmed start time is supplied.

Place posters in `public/images/events/` and add `posters: [{ src: "/images/events/filename.jpeg", alt: "Descriptive poster text" }]`. Keep filenames stable to preserve historical URLs. Add only verified links to `registrationLink`. Set `registrationPending: true` while a link awaits confirmation; set it to `false` and replace the URL when registration opens. Existing ELSA membership URLs are retained in the data but are not shown as registration links while pending.

For BPP or other externally organised activities set `organiser: "partner"`, `partnerName`, and a verified ticketing URL. Joint society events can list `collaborators`. Do not add an event with an invented date: keep unconfirmed details in the content backlog below until supplied.

Link competition events through `competitionId`. In the matching competition record add the event slug to `eventSlugs`; keep descriptions, posters and scheduling in the event record rather than copying them into competition records.

## Weekly competition updates

Edit `src/data/competitions.json`. Debating and mooting have independent `season`, `participants`, `competitions`, `rounds` and `documents` values. No ranking values or movement arrows need manual entry.

1. Add each verified participant once with a stable `id` and their approved display `name`. Do not derive IDs from a mutable name.
2. Add the competition with a unique `id`, title, `scope` (`internal` or `external`), description and `eventSlugs`. The Grand Moot is listed as external because it is a collaboration at the University of Birmingham; organisers can change scope without changing the layout.
3. Append each verified round. Never overwrite earlier rounds just to publish a new week. Supply a unique `id` (unique across both disciplines because it is a page anchor), sequential positive `number`, title, actual date, `publishedAt` (ISO timestamp with offset), matching `competitionId`, optional `eventSlug`, and `results`. For a round spanning multiple advertised sessions, `startDate` records the first session and `date` records the final session; the history shows the whole range.
4. Each result contains `participantId` and numeric `score`. Optional `placement` is a positive integer; optional `winner` is a recorded boolean. Omit missing placements/winner information; do not infer winners from points. The history calculates score ranks and sorts the rows by points. Optional `nameAsPublished` preserves a name exactly as it appeared on the source round sheet while the participant ID links it to cumulative standings. A participant can have only one result per round. Combine assessment components into the approved round total before entering the score.
5. Run `npm test`, `npm run typecheck`, `npm run lint`, and `npm run build`, then preview and deploy. The test suite also checks published content references and local assets.

Scores are added across all published rounds within that discipline’s season. Publish only comparable scores intended for the seasonal leaderboard; do not combine unrelated external scoring systems. Rank uses competition ranking: tied totals share rank (1, 1, 3), with names sorted only for stable display. Movement compares cumulative standings with the latest numbered round omitted. The Overall Debate Leaderboard shows arrow indicators with accessible movement descriptions. Select a participant’s name to expand their points and running total for every published round; missing results display “No score recorded”, while actual zero scores remain zero. New participants display “New”; missing a round preserves prior accumulated points and participation count. A score of zero still counts as participation. Negative adjustments are supported only when verified by organisers. Do not round submitted scores in presentation code.

The last-updated label uses the latest `publishedAt`. When correcting a verified result, update its publication timestamp and retain the change in version control. Seasonal totals are limited to the configured season. Before starting a new season, preserve the previous JSON in a versioned archive and extend the data model/UI with a season selector; do not erase historical rounds. Historical results are already preserved across weekly updates, but multi-season browsing is a future extension.

Add actual document URLs under `documents.handbook` and `documents.markSheet`. Local PDFs live in `public/documents/`; reference them with `/documents/...pdf`. No unavailable file has a live download control.

## Latest announcements

Edit `announcements` in `src/data/hub.json`. Fields: `id`, `title`, `date` (publication timestamp with offset), `description`, optional `category`, optional `image: { src, alt }`, and optional `href`. The three newest published announcements appear on the homepage; future-dated entries stay hidden until publication.

Prefer a `reference` instead of copying records: `{ "type": "event", "id": "existing-event-slug" }`, `{ "type": "resource", "id": "existing-resource-id" }`, or `{ "type": "round", "id": "existing-round-id", "discipline": "debating" }`. These resolve to the existing record. `href` is used for an ordinary internal or external link when no reference is supplied. Dates refer to when the announcement was published, not the event date.

## Resources, journal and podcast

Add learning materials to `resources` in `src/data/hub.json`: unique `id`, title, description, category, optional `href`, and optional `format` (`PDF`, `Document`, `Presentation`, `External link`). Categories become filter choices automatically. Upload files to `public/documents/` and use descriptive filenames. Omit a missing link to show a pending message. Keep competition handbooks and mark sheets in competition data.

Journal editions live in `src/data/publications.ts` (title, `slug`, category, date, description, author, `link` to the PDF, optional cover `image`, `fileSize`, `contents`). Put the PDF in `public/documents/`. Canva exports can be very large; keep the web copy under ~10 MB.

To give an edition the flip-book reader at `/publications/<slug>`, render its pages to images and list them in `pages` with `pageWidth`/`pageHeight`:

```sh
mkdir -p public/images/publications/<slug>
pdftoppm -scale-to-x 1400 -scale-to-y -1 -jpeg -jpegopt quality=80 edition.pdf public/images/publications/<slug>/page
```

The reader shows two-page spreads on wide screens and single pages on phones, supports swipe, tap, arrow keys and full screen, and offers the PDF as a download. Editions without `pages` show only the download link.

Configure `podcast` in `hub.json`: description, optional `poster: { src, alt }`, optional `spotifyUrl`, and `episodes`. Each episode has a unique id, title, description and optional actual date and Spotify URL. Missing streaming links remain plain text. Use the society’s supplied artwork only.

## Photography

Add `albums` to `hub.json`: unique `id`, title, optional actual date and eventSlug, and photos. Each photo has a unique `id`, local `src`, meaningful `alt`, actual intrinsic `width` and `height`, and optional caption/date. Put approved photographs in `public/images/photography/`. Obtain publication consent before uploading; do not use stock photos as event records. The gallery groups by activity, offers album filtering and uses Next.js image optimisation. Buttons open a native modal with Escape support, trapped focus and return focus on close.

## Committee

Member information stays in `src/data/committeeMembers.ts`. Change current academic descriptions without altering historical achievements. Election status and governance documents are in `src/data/governance.ts`. Elections are Closed. Add verified document URLs to activate the Code of Conduct, Society Handbook and Bylaws links.

## Content still required

- Verified historical debating/mooting competitions and rounds: dates, titles, posters, event details, participants, scores, placements and winners. Existing biographies mention wins but do not establish enough detail to fabricate round records.
- Participant display names/IDs, confirmed scoring policy, weekly results and publication timestamps.
- Debate and mooting handbooks and mark sheets.
- ELSA registration URLs and the Grand Moot start/end time. The repository contains the Mooting Masterclass and Grand Moot posters; no separate additional collaboration poster was supplied. Confirm whether another collaboration is intended before adding a duplicate event.
- BPP event titles, dates, start/end times, venues, descriptions and actual ticketing links.
- Workshop, academic, career and research materials.
- Podcast poster, approved description, episode information and Spotify URLs.
- Approved society photographs, captions, dates and event associations.
- Journal submissions and approved announcements with publication dates.
- Existing Committee Code of Conduct and Society Handbook PDFs (the old referenced files were absent), and Bylaws.

## Future Achievements

Do not add public navigation until approved. Add a structured `achievements` collection with unique ID, title, actual date, category, approved summary, optional image and references to events, rounds, resources or partners. A `/achievements` route can reuse PageHero, hub cards and date formatting, with category/year filters and a Latest reference. Record evidence and approval internally before publication; avoid copying scores or event records. An approved selection could later feature on the homepage.

## Limitations and next steps

This intentionally uses the existing file-based workflow. Weekly changes require a repository edit and deployment; there is no browser admin screen. If non-technical organiser publishing becomes a frequent need, consider a small Git-backed CMS over the same schemas rather than introducing a database or authentication now. Add multi-season selection before the next season begins. External links require organiser verification; tests check structure and local files rather than guaranteeing third-party uptime.

The existing Contact form is a UI demonstration with no mail backend. That pre-existing limitation is outside this update; contact email links remain available. A future change should connect real delivery before showing a successful submission message.

## Imported internal debate scores

Rounds 1 and 2 were transcribed from the supplied score sheets on 17 October 2026. The update timestamp records website import time, not the original publication date. Session date ranges come from the corresponding event posters. Scores are per-round and are added for cumulative standings; Round 3 results have not been supplied. The Round 2 sheet lists Mirah (46) below Bilal (41.5); history therefore sorts by actual points. No winners have been inferred.

The organiser confirmed on 17 October 2026 that Adna (Round 2) is Adna Yusuf (Round 1), and Malaikah (Round 2) is Malaika (Round 1). Each pair shares one participant ID for cumulative standings. The organiser subsequently confirmed the preferred spelling is Malaikah; this correction is applied in the overall standings and both round tables. The stable participant ID remains `malaika` to preserve score references. Other names retain their original spellings via `nameAsPublished`.

## Imported internal mooting scores

Season 1, Round 1 records final totals only: Kaya 69 and Ettiqad 36. Assessment components, judge notes and mark sheet images are not stored or published. The round date comes from the existing 7 October 2026 event; the update timestamp records website import time. Mooting totals are independent of debating totals, including for participants who take part in both.
