# Nusantara in Numbers — Indonesia National Statistics

[![make.fun · best-national-statistics-site-20261126-0539](https://make.fun/badge/best-national-statistics-site-20261126-0539.svg)](https://make.fun/bounty/best-national-statistics-site-20261126-0539?utm_source=github&utm_medium=readme&utm_campaign=best-national-statistics-site-20261126-0539)
[![rank](https://make.fun/badge/best-national-statistics-site-20261126-0539/Shanumameyra/best-national-statistics-site/rank.svg)](https://make.fun/bounty/best-national-statistics-site-20261126-0539/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-national-statistics-site-20261126-0539)
[![reward](https://make.fun/badge/best-national-statistics-site-20261126-0539/Shanumameyra/best-national-statistics-site/reward.svg)](https://make.fun/bounty/best-national-statistics-site-20261126-0539?utm_source=github&utm_medium=readme&utm_campaign=best-national-statistics-site-20261126-0539)

An independent, plain-language guide to Indonesia's national statistics — built for the [make.fun bounty "Make the best national statistics site"](https://make.fun/bounty/best-national-statistics-site-20261126-0539) ($50, top 10 share it).

## What it is

A static site (no build step, no network requests, works offline) that answers what a visitor exploring a country's statistics actually comes for:

- **Overview** — hero KPIs (population 281.6m, GDP Rp22,138 trillion, growth 5.03%, inflation 1.57%, unemployment 4.76%, poverty 8.57%), population and GDP-growth charts, top provinces, latest releases.
- **Population** — 2015–2024 population line chart, age-structure bars, urbanisation and ageing notes.
- **Economy** — switchable charts (GDP growth / inflation / GDP in rupiah), a GDP-by-sector donut, trade and reserves.
- **People** — health, education and living standards: life expectancy 74.2, HDI 75.02, poverty by province, stunting, literacy.
- **Provinces** — all 38 provinces: pick one for its detail card, or sort/filter the full table (population, poverty, GRDP per person).
- **Data & Sources** — every indicator with value, year and source, searchable/filterable by topic, with a working CSV download.

Every figure carries its source and year (BPS, Bank Indonesia, ministries, APJII). The site is an independent compilation and is not affiliated with Statistics Indonesia (BPS) or any official body.

## Run it

```sh
node serve.ts          # serves app/ at http://localhost:8080
```

Open `app/index.html` directly or serve `app/` with any static server. Hash routes (`#/economy`, `#/regions`, `#/data`) are the pages.

## Hand in

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

`main.ts` (Node 22, standard library only) copies `app/` and `screenshots/` to the output directory and writes `dossier.json` with the vendored make.fun library.

## Screenshots

- `1-overview.jpg` — overview, desktop 1280×720
- `2-economy.jpg` — economy page with GDP-growth chart, desktop 1280×1000
- `3-regions.jpg` — provinces explorer, desktop 1280×720
- `4-overview-phone.jpg` — overview, phone 390×844

## License

MIT — see [LICENSE](LICENSE).
