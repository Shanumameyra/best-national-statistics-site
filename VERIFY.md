# VERIFY — best-national-statistics-site-20261126-0539

- Bounty: Make the best national statistics site — slug `best-national-statistics-site-20261126-0539`, $50 (top 10 × $5), deadline 29 Nov 2026 12:39 WIB (2026-11-29T05:39:00Z).
- API check (27 Nov 2026 ~11:40 WIB): `entryFeeUsd: null` (FREE), `entryFeesUsd: "0.00"`, `entryFeePayers: 0`, `publishedAt/opensAt: 2026-11-26T05:39:00Z`. Builder session started 27 Nov 11:40 WIB — AFTER opensAt. Submission count at check: 5266.
- Kit tarball sha256: `62a89a62c01485564d1db8cd05df47724970301c431c40ed7e9b38231ca5f8e7` (kit dir `~/workspace/makefun/.tmp-bundle/kit-national-stats-site/`).
- Account: @rapid-pika-70 only; wallet `8QhbYm7kNGpZ2FsrtVL1unDtK2KE7pcKcfXRfnZKu4jr` in `.makefun/owner.json`.

## Site

**Nusantara in Numbers** — Indonesia national statistics, original design (indigo/teal, no copied brand). Static `app/` (6 files, 54,316 bytes), no build step, no network references (grep: zero `http(s)://` in `app/`). Pages via hash routes, all reached by links: Overview, Population, Economy, People, Provinces (all 38, sortable/filterable table + per-province detail), Data & Sources (20 indicators, search + topic filter + working CSV download). Charts are hand-drawn SVG from `data.js` (line, bar, donut, horizontal bars); economy page has working series tabs. Every figure carries source + year (BPS, Bank Indonesia, ministries, APJII).

## Verification

- `node --check` on app/*.js: all pass.
- Served locally (`node serve.ts`, port 8123): index + main.js HTTP 200; all 4 screenshots are real renders of the site's own code in headless Chrome (chrome-headless-shell), visually inspected: overview KPI cards + hero, economy KPIs + GDP-growth bar chart, provinces detail + table, phone layout (390×844) renders correctly.
- Screenshots (all ≤256 KiB, long side ≤1280, short side ≥360):
  - `1-overview.jpg` 1280×720, 106,113 B
  - `2-economy.jpg` 1280×1000, 130,945 B
  - `3-regions.jpg` 1280×720, 91,225 B
  - `4-overview-phone.jpg` 390×844, 58,912 B
- `main.ts` run twice to fresh output dirs (`/tmp/out1`, `/tmp/out2`): exit 0 both, `diff -r` → **byte-identical**.
- Read-only simulation (repo copy `chmod -R a-w`, output elsewhere): exit 0, output **byte-identical** to normal run.
- Dossier: 574,763 bytes (< 1.5 MiB cap). Totals: first load 6 files, 17,782 bytes gzip-9 (54,316 raw); later by import() 0 files; whole app 6 files.
- `vendor/makefun-frontend.ts` byte-identical to kit copy (sha256 `4c8da1c8e76490b3a847670f49137d3ec23953e3c988fe6a6cb320fce5739240`).
- LICENSE: MIT, contains `SPDX-License-Identifier: MIT`.
- README: 3 make.fun badges, all Markdown-linked to the bounty page.
- GitHub About (to set after push): homepage `https://make.fun/bounty/best-national-statistics-site-20261126-0539`, topic `makefun`.

## Honest calibration (top-1, blind bounty)

No leaderboard is visible (blind rounds), so no top-1 comparison is possible. Judged on the brief's own criteria: the site is complete and working (6 real pages, working controls, real sourced figures, charts on 3 pages), small first load (17.8 KB gzip, no framework), and screenshots show the site at its best. Weak spots vs a hypothetical top entry: charts are simple SVG (no interactivity beyond tabs), province GRDP figures are indicative, and the 2020 GDP bar's negative label sits near the viewport edge in the economy screenshot. Overall: a solid, honest contender for the top 10; not provably top-1.

## Repo

- GitHub: `Shanumameyra/best-national-statistics-site`
- Commit SHA: (filled after push)
