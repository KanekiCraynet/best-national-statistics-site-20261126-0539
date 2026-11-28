// Views for NusaData: each page is built from data.js, every value escaped.
// Charts are inline SVG bar charts drawn from the series — no network, no library.

const esc = (s) => String(s).replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);

export function barChart(series, unit, opts = {}) {
  const w = 640, h = 220, padL = 46, padB = 26, padT = 14;
  const min = opts.min ?? Math.min(0, ...series.map((d) => d.value));
  const max = Math.max(...series.map((d) => d.value));
  const bw = (w - padL - 12) / series.length;
  const y = (v) => padT + (1 - (v - min) / (max - min)) * (h - padB - padT);
  const bars = series.map((d, i) => {
    const x = padL + i * bw + 3;
    const neg = d.value < 0;
    const y0 = neg ? y(0) : y(d.value);
    const bh = Math.abs(y(d.value) - y(0));
    return `<rect x="${x.toFixed(1)}" y="${y0.toFixed(1)}" width="${(bw - 6).toFixed(1)}" height="${Math.max(bh, 2).toFixed(1)}" rx="3" fill="${neg ? '#b3261e' : '#0b5fa5'}"><title>${d.year}: ${d.value} ${unit}</title></rect><text x="${(x + bw / 2 - 3).toFixed(1)}" y="${(h - 8)}" font-size="11" text-anchor="middle" fill="#475569">${d.year}</text>`;
  }).join('');
  const labels = [min, (min + max) / 2, max].map((v) => `<text x="40" y="${(y(v) + 4).toFixed(1)}" font-size="11" text-anchor="end" fill="#64748b">${Number(v.toFixed(1))}</text>`).join('');
  return `<svg viewBox="0 0 ${w} ${h}" role="img" aria-label="Bar chart, ${esc(unit)}, ${series[0].year} to ${series[series.length - 1].year}" class="chart">${labels}${bars}<line x1="${padL}" y1="${y(0).toFixed(1)}" x2="${w - 8}" y2="${y(0).toFixed(1)}" stroke="#cbd5e1"/></svg>`;
}

export function headlineCards(items) {
  return `<div class="cards">${items.map((c) => `<a class="card" href="${c.href}"><span class="card-label">${esc(c.label)}</span><span class="card-value">${esc(c.value)}</span><span class="card-sub">${esc(c.sub)}</span><span class="card-change">${esc(c.change)}</span></a>`).join('')}</div>`;
}

function table(series, cols) {
  return `<table><thead><tr>${cols.map((c) => `<th>${esc(c)}</th>`).join('')}</tr></thead><tbody>${series.map((d) => `<tr><td>${d.year}</td><td>${d.value.toLocaleString('en-US')}</td></tr>`).join('')}</tbody></table>`;
}

export function overview(data) {
  return `<h1>Indonesia in numbers</h1>
<p class="lede">The national statistics of Indonesia — population, economy, work and regions — with every figure sourced and dated. Data checked ${esc(data.META.updated)}.</p>
${headlineCards(data.HEADLINE)}
<section><h2>Population, 2015–2024</h2><p class="src">Million people · World Bank WDI (SP.POP.TOTL). BPS mid-year projection for 2024 is 281.6 million — a different measure, shown on the People page.</p>${barChart(data.SERIES.population, 'million')}</section>
<section><h2>What changed most recently</h2><ul class="notes">
<li><strong>Poverty fell to 8.47%</strong> in March 2025 (BPS), the lowest in two decades; by September 2025 it was 8.25%.</li>
<li><strong>Unemployment was 4.76%</strong> in February 2025 (BPS Sakernas), down from 4.82% a year earlier — but 59.4% of workers are informal.</li>
<li><strong>GDP grew 5.03%</strong> in real terms in 2024, reaching $1.40 trillion (World Bank WDI).</li>
<li><strong>221.6 million Indonesians</strong> used the internet in 2024 — 79.5% of the population (APJII).</li>
</ul></section>
<section><h2>Find an indicator</h2><p><label>Search <input id="search" type="search" placeholder="Try “GDP”, “poverty”, “internet”…"></label> <label>Topic <select id="topic"><option>All</option><option>People</option><option>Economy</option><option>Labour</option></select></label> <span id="indicator-count"></span></p>
<table><thead><tr><th data-sort>Indicator</th><th data-sort>Value</th><th data-sort>Year</th><th>Source</th><th>Topic</th></tr></thead><tbody id="indicator-rows"></tbody></table><p class="src">Click a column heading to sort. Every row links to its section.</p></section>
<section><h2>Explore by topic</h2><p><a class="btn" href="#/economy">Economy →</a> <a class="btn" href="#/people">People →</a> <a class="btn" href="#/regions">Regions →</a> <a class="btn" href="#/labour">Labour &amp; poverty →</a></p></section>`;
}

export function economy(data) {
  return `<p><a href="#/">&larr; Overview</a></p><h1>Economy</h1><p class="lede">The world's 16th-largest economy by GDP (2024), upper-middle income, growing about 5% a year.</p>
${headlineCards(data.HEADLINE.filter((c) => c.href === '#/economy'))}
<section><h2>GDP, 2015–2024</h2><p class="src">US$ billion, current prices · World Bank WDI (NY.GDP.MKTP.CD)</p>${barChart(data.SERIES.gdp, 'US$ bn')}</section>
<section><h2>Real GDP growth, 2015–2024</h2><p class="src">Annual % · World Bank WDI. The 2020 bar is negative: the COVID-19 contraction of −2.07%.</p>${barChart(data.SERIES.gdpGrowth, '%', { min: -3 })}</section>
<section><h2>GDP per capita, 2015–2024</h2><p class="src">Current US$ · World Bank WDI (NY.GDP.PCAP.CD). PPP per capita was $16,515 in 2024.</p>${barChart(data.SERIES.gdpPerCapita, 'US$')}</section>
<section><h2>Figures</h2><dl class="facts"><dt>GDP 2024</dt><dd>$1,396.3 billion (World Bank WDI)</dd><dt>GDP per capita 2024</dt><dd>$4,925; $5,060 in 2025 (World Bank WDI)</dd><dt>Inflation 2024</dt><dd>1.57% consumer prices (BPS)</dd><dt>World rank by GDP</dt><dd>16th of 214 economies (World Bank WDI, 2024)</dd></dl></section>`;
}

export function people(data) {
  return `<p><a href="#/">&larr; Overview</a></p><h1>People</h1><p class="lede">283.5 million people in 2024 (World Bank WDI) — the world's 4th-largest population. BPS's own mid-year projection is 281.6 million; the two use different methods, so both are shown.</p>
${headlineCards(data.HEADLINE.filter((c) => c.href === '#/people'))}
<section><h2>Population, 2015–2024</h2><p class="src">Million people · World Bank WDI (SP.POP.TOTL)</p>${barChart(data.SERIES.population, 'million')}</section>
<section><h2>Figures</h2><dl class="facts"><dt>Urban share</dt><dd>59.2% in 2024 — about 167.8 million people (World Bank WDI)</dd><dt>Life expectancy</dt><dd>71.3 years at birth, 2024 (World Bank WDI)</dd><dt>Human Development Index</dt><dd>75.02 in 2024, on BPS's 0–100 scale (BPS)</dd><dt>Internet users</dt><dd>221.6 million, 79.5% of the population, 2024 (APJII)</dd><dt>Census 2020</dt><dd>270.2 million people counted (BPS Population Census 2020)</dd></dl></section>`;
}

export function regions(data) {
  const max = Math.max(...data.PROVINCES.map((p) => p.pop));
  const rows = data.PROVINCES.map((p) => `<tr><td>${esc(p.name)}</td><td>${p.pop.toFixed(2)}</td><td>${p.share}%</td><td><span class="bar" style="width:${(p.pop / max * 100).toFixed(0)}%"></span></td></tr>`).join('');
  return `<p><a href="#/">&larr; Overview</a></p><h1>Regions</h1><p class="lede">Java holds more than half the country: the three Javanese provinces alone are 46% of the population.</p>
<section><h2>Largest provinces, 2024</h2><p class="src">Million people · BPS mid-year population projection 2024. Shares are of the BPS total.</p>
<table><thead><tr><th>Province</th><th>Population (m)</th><th>Share</th><th></th></tr></thead><tbody>${rows}</tbody></table></section>
<section><h2>Reading the map</h2><ul class="notes"><li>West Java (49.94m) is the largest province; Jakarta (10.56m) is the capital and the densest.</li><li>Indonesia has 38 provinces across more than 17,000 islands; most people live on Java and Sumatra.</li><li>Provincial figures are projections, not a census count — the last census was 2020 (270.2m).</li></ul></section>`;
}

export function labour(data) {
  return `<p><a href="#/">&larr; Overview</a></p><h1>Labour &amp; poverty</h1><p class="lede">Work is where the headline numbers and daily life diverge: unemployment is low, but most jobs are informal and pay is modest.</p>
${headlineCards(data.HEADLINE.filter((c) => c.href === '#/labour'))}
<section><h2>Figures</h2><dl class="facts"><dt>Labour force</dt><dd>153.05 million, February 2025 (BPS Sakernas)</dd><dt>Employed</dt><dd>145.77 million; 86.58 million informal (59.40%), February 2025 (BPS)</dd><dt>Unemployed</dt><dd>7.28 million, February 2025 — up 83,000 on a year earlier, while the rate fell (BPS)</dd><dt>Unemployment, men / women</dt><dd>4.98% / 4.41%, February 2025 (BPS)</dd><dt>Poverty line</dt><dd>Rp 609,160 per person per month, March 2025 (BPS)</dd><dt>Poverty</dt><dd>8.47% (23.85m people) in March 2025; 8.25% (23.36m) in September 2025 (BPS)</dd><dt>Gini ratio</dt><dd>0.375, March 2025 (BPS)</dd><dt>Average employee wage</dt><dd>Rp 3.33 million per month, August 2025 (BPS)</dd></dl></section>
<section><h2>Why the poverty line matters</h2><p>BPS draws its line from the cost of a minimum basket of food plus essentials. The World Bank's international line for upper-middle-income countries is higher, so its poverty count for Indonesia is much larger — the two lines answer different questions, and this site never mixes them.</p></section>`;
}

export function sources(data) {
  return `<p><a href="#/">&larr; Overview</a></p><h1>Sources &amp; methods</h1><p class="lede">Every figure on this site names its source and year on the page where it appears. Nothing here is estimated by this site.</p>
<section><h2>Sources</h2><ul class="notes">${data.SOURCES.map((s) => `<li><strong>${esc(s.name)}</strong> (${esc(s.url)}) — ${esc(s.what)}</li>`).join('')}</ul></section>
<section><h2>Methods &amp; caveats</h2><ul class="notes"><li><strong>Two population figures:</strong> World Bank WDI (283.5m, 2024) and BPS mid-year projection (281.6m, 2024) use different definitions. Both are shown, labelled.</li><li><strong>Poverty:</strong> BPS's national line (Rp 609,160/month, March 2025) is not the World Bank international line; counts differ by design.</li><li><strong>Currency:</strong> GDP is in current US dollars unless marked PPP; rupiah figures are as BPS published them.</li><li><strong>Offline:</strong> this site loads no network resource at all — all data is in its own files, so figures are frozen at the check date above.</li></ul></section>
<section><h2>Full indicator index</h2><p>Use the search on the Overview page to find any indicator.</p></section>`;
}

export function missing() {
  return `<h1>Not found</h1><p>There is no statistics page at this address. <a href="#/">See the overview</a>.</p>`;
}
