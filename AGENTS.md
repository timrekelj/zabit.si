# AGENTS.md

Guidance for coding agents working on zabit.si.

## What this is

zabit.si explains Slovenian politics to everyone, without taking sides: referendums,
a volilni kompas (party matcher), and explainers on how the state works. The goal is to be
the most up-to-date, trustworthy source on Slovenian politics. All site copy is in Slovenian.

## Stack and commands

- [Astro](https://astro.build) 7, static output, no UI framework. Interactivity is plain
  TypeScript in `<script>` tags inside `.astro` pages.
- Fonts are self-hosted via `@fontsource-variable/newsreader` (headings, long-form text)
  and `@fontsource-variable/schibsted-grotesk` (UI, body).

```sh
npm install
npm run dev     # http://localhost:4321
npm run build   # must pass before you finish; output in dist/
```

There are no tests. A clean `npm run build` is the minimum check.

## Layout

```
src/layouts/Base.astro        header, nav, footer, relative-day script
src/styles/global.css         design tokens and shared classes
src/components/Ballot.astro   the ballot question box
src/components/ResultBar.astro  ZA/PROTI result bar
src/components/RefCard.astro  referendum teaser row
src/pages/                    one file per page; referendumi/[slug].astro per referendum
src/data/site.ts              site name, tagline, nav, `updated` date
src/data/content.ts           institutions, election seat counts, governments, glossary,
                              `dzNow` (current seats by role) and `log` (dated events)
src/data/referendumi.json     referendums (latest, upcoming, archive, notes)
src/data/referendumi.ts       types and helpers for the above
src/data/kompas.json          GENERATED, do not edit by hand
src/data/lokalne-2026.json    local elections 15 and 29 November 2026, with `results`
data/kompas-2022/             coded party positions (source of truth for the kompas)
scripts/build-kompas.mjs      builds src/data/kompas.json from data/kompas-*/
```

## Content rules (non-negotiable)

1. **Every fact needs a source.** Constitution, Državni zbor, DVK (volitve.gov.si,
   dvk-rs.si), Uradni list / pisrs.si, official party documents, or reputable media.
   Never state current political facts from model memory; look them up.
2. **Both sides with equal care.** Referendum arguments: similar count and length per side,
   each attributed (`by`) with a source link (`src`). No editorialising.
3. **Party positions come only from party documents.** In the kompas each position is
   `{ v: -2..2, quote, page }` with a verbatim quote, or `null` if the program does not
   address the statement. Do not infer from ideology or later government actions.
4. **Neutral presentation.** No party colours. Parties are listed alphabetically or by
   seat count, never in an order that implies preference. Result rankings are the only
   exception.
5. **Humour targets the system, never one party.** If a joke would not work equally for
   every party, cut it.
6. **Be honest about uncertainty.** Unofficial results are labelled (`result.status`
   starting with `neuradni`). Unverified claims go in the referendum's `unverified` list,
   which the page shows.

## Updating content

- Bump `updated` in `src/data/site.ts` whenever content changes.
- **Referendums:** edit `src/data/referendumi.json`. Keep `title` short and plain
  (the full official name goes in `full_title`). An upcoming referendum also has
  `summary` (home page lede), `voting` (how and when to vote) and `after_note`.
  After the vote: fill `result` (status starting with `neuradni` until DVK publishes the
  final result), write `aftermath`, drop `voting`, rewrite `summary` in the past tense,
  move the entry from `upcoming` to the front of `latest` and add a row to `archive`.
- **What happened lately:** add a dated, sourced entry to `log` in `src/data/content.ts`
  (newest first) and keep `dzNow` in sync with the seat counts on dz-rs.si.
- **Kompas:** add or edit `data/kompas-<year>/<party>/positions.json`, then run
  `node scripts/build-kompas.mjs data/kompas-<year>`. Topic labels and the one-line
  context per statement live in `statements.json` (`topic`, `ctx`, `src`); the 2022 set
  uses fallbacks in the script. The live kompas is built from `data/kompas-2026`.
  `data/kompas-2022` is kept as an archive.
- **Elections, governments:** `src/data/content.ts`. Research notes with sources for the
  2026 election, government and local elections are in `data/elections-2026-research.json`;
  the December 2026 update is in `data/research-2026-12/`.
- **Local elections:** `src/data/lokalne-2026.json`, page `src/pages/lokalne-volitve-2026.astro`.
  Second-round results are unofficial until the municipal commissions adopt them
  (deadline 9 December 2026); update `results.status` then.

## Design conventions

Three rules carry the whole design. Keep them.

1. **One typeface for our own words.** Schibsted Grotesk for everything: headings (bold,
   tight tracking), body, labels, numbers.
2. **Serif means a quote.** Newsreader (`.quote`, the ballot box) is used only for other
   people's words: the ballot question, party programmes, campaign arguments. Never use
   it for our own copy or for decoration.
3. **Colour means a ballot answer.** `--za` (blue) and `--proti` (orange) are the only
   colours, used only for ZA/PROTI (and agree/disagree in the kompas). They are not
   green and red on purpose: neither answer should read as good or bad. Everything else
   is ink on white. No party colours, ever.

Also:

- Square corners, hairline rules, a 2px ink rule above each block (`.block-head`). No
  rounded cards, pills, shadows, gradients, emoji, icons or tinted panels.
- No uppercase letter-spaced labels. Small labels are `.kicker` (sentence case).
- Stances use `.tag.za` / `.tag.proti` / `.tag.none` (a square plus a word).
- Use the shared classes in `global.css` (`.page`, `.page-head`, `.lede`, `.block`,
  `.block-head`, `.split`, `.rows`, `.figs`, `table.data`, `.links`, `.src`) before
  writing page CSS.
- Data displays must stay honest: bars start at zero, the result bar marks 50 %.
- Numbers: do not enable tabular figures (they space out decimals in this font).
- Write copy in plain, friendly Slovenian for all ages. Avoid em dashes in copy.

## Git

- Default branch is `master`. Don't commit or push unless asked.
- `node_modules/` and `dist/` are ignored.
- Pushing to GitHub does not deploy. The site is served through Cloudflare and is
  deployed separately.
