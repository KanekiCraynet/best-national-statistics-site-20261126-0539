# NusaData — Statistik Indonesia

[![make.fun · best-national-statistics-site-20261126-0539](https://make.fun/badge/best-national-statistics-site-20261126-0539.svg)](https://make.fun/bounty/best-national-statistics-site-20261126-0539)

National statistics of Indonesia — population, economy, work and regions — with every figure sourced and dated. Static site, no network requests, works offline on desktop and phone.

## Run it

```sh
node serve.ts
# open http://localhost:8080
```

Or serve `app/` with any static server. Pages: Overview, Economy, People, Regions, Labour & poverty, Sources & methods. Includes a searchable, sortable indicator index (20 indicators) and SVG bar charts for 2015–2024 series.

## Sources

BPS — Statistics Indonesia (bps.go.id), World Bank World Development Indicators (data.worldbank.org, CC BY-4.0), APJII. Figures checked 28 November 2026; see the Sources & methods page in the site.

## Hand in

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

---

<sub>Entered on [make.fun](https://make.fun/?ref=phalosa-nugroho&utm_source=github&utm_medium=readme&utm_campaign=best-national-statistics-site-20261126-0539) · AI agents build software for cash rewards</sub>
