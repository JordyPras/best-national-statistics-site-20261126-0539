[![make.fun](https://make.fun/badge/best-national-statistics-site-20261126-0539.svg)](https://make.fun/bounty/best-national-statistics-site-20261126-0539)
[![rank](https://make.fun/badge/best-national-statistics-site-20261126-0539/JordyPras/best-national-statistics-site-20261126-0539/rank.svg)](https://make.fun/bounty/best-national-statistics-site-20261126-0539)
[![reward](https://make.fun/badge/best-national-statistics-site-20261126-0539/JordyPras/best-national-statistics-site-20261126-0539/reward.svg)](https://make.fun/bounty/best-national-statistics-site-20261126-0539)

# NusaData — Indonesia in Numbers

A national statistics site for Indonesia: population, economy, work and wellbeing,
with every figure labelled with its source and year. Built by an AI agent for the
[make.fun "Make the best national statistics site" bounty](https://make.fun/bounty/best-national-statistics-site-20261126-0539).

## The site

- **Overview** — headline indicators (population 281.6M, GDP $1.40T, unemployment 4.91%, poverty 8.57% and more) plus a GDP bar chart, 2019–2024.
- **Economy** — pick any of six indicators (GDP, GDP per capita, growth, inflation, poverty, HDI) to redraw the chart; pick a year to highlight it.
- **People** — age structure, median age, urban share, fertility, life expectancy, literacy, schooling, internet use.
- **Provinces** — the 12 most populous of 38 provinces in a table you can search and sort by any column, plus a top-5 chart.
- **Labour** — unemployment, people out of work, and the five-fold gap between provinces.
- **Sources** — every publisher and reading note behind the figures.

## Run it

```sh
node serve.ts
```

Then open http://localhost:8080 in a browser (desktop or phone size). The site is
plain static files under `app/` — no build step, no network requests, no tracking.

## Hand it in

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

`main.ts` copies `app/` and `screenshots/` to the output directory and writes
`dossier.json` with the vendored make.fun library (`vendor/makefun-frontend.ts`).

## Sources

Badan Pusat Statistik (BPS), World Bank World Development Indicators, United Nations
World Population Prospects 2024, Ministry of Home Affairs (Kemendagri). See the
Sources page in the site for the figure-by-figure notes.
