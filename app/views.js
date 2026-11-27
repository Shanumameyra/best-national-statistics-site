// Nusantara in Numbers — page views. Each route is a real page reached by a
// link in the header; every control on a page does something.
import { YEARS, POPULATION, GDP_GROWTH, INFLATION, GDP_NOMINAL, SECTORS_2024,
  AGE_STRUCTURE, INDICATORS, PROVINCES, RELEASES, SOURCES } from "./data.js";
import { lineChart, barChart, donutChart, hbarList } from "./charts.js";

function esc(s) {
  return String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
}
function srcLine(text) { return `<p class="source">Source: ${esc(text)}</p>`; }

function kpi(label, value, sub, change) {
  return `<div class="kpi"><div class="kpi-label">${esc(label)}</div>
    <div class="kpi-value">${value}</div><div class="kpi-sub">${esc(sub)}</div>
    ${change ? `<div class="kpi-change">${esc(change)}</div>` : ""}</div>`;
}

export function viewOverview() {
  const topProv = [...PROVINCES].sort((a, b) => b.pop - a.pop).slice(0, 5);
  return `
  <section class="hero">
    <h1>Indonesia in numbers</h1>
    <p>281.6 million people, 17,000 islands, 38 provinces — and one place to look up the figures that describe them. Every number here carries its source and its year.</p>
    <div class="hero-meta">
      <span class="pill">Population 2024: 281.6m</span>
      <span class="pill">GDP growth 2024: 5.03%</span>
      <span class="pill">Poverty: 8.57%</span>
      <span class="pill">38 provinces</span>
    </div>
  </section>
  <div class="kpis">
    ${kpi("Population", "281.6<small> million</small>", "Mid-year estimate, 2024", "▲ 1.0% on 2023")}
    ${kpi("Economy (GDP)", "Rp22,138<small> trillion</small>", "Nominal GDP, 2024", "▲ 5.03% real growth")}
    ${kpi("GDP per person", "Rp78.6<small> million</small>", "≈ US$4,960, 2024", "▲ from Rp75.0m in 2023")}
    ${kpi("Inflation", "1.57<small>%</small>", "December 2024, year on year", "▼ from 2.61% in 2023")}
    ${kpi("Unemployment", "4.76<small>%</small>", "August 2024", "▼ from 5.32% in Aug 2023")}
    ${kpi("Poverty rate", "8.57<small>%</small>", "September 2024 — lowest on record", "▼ from 9.36% in Sep 2023")}
  </div>
  ${srcLine("BPS, Statistical Yearbook of Indonesia 2025; Gross Domestic Product 2024; Sakernas August 2024; Poverty Profile September 2024.")}
  <div class="grid-2">
    <section class="card">
      <h2 class="chart-title">Population, 2015–2024</h2>
      <p class="chart-sub">Million people at mid-year. Growth has slowed to about 1% a year.</p>
      ${lineChart({ labels: YEARS.map((y) => "'" + String(y).slice(2)), values: POPULATION, unit: "m" })}
      ${srcLine("BPS population projections; 2020 Population Census.")}
      <p><a href="#/population">Explore population in detail →</a></p>
    </section>
    <section class="card">
      <h2 class="chart-title">Real GDP growth, 2015–2024</h2>
      <p class="chart-sub">Percent change year on year. The 2020 dip is the COVID-19 recession.</p>
      ${barChart({ labels: YEARS.map((y) => "'" + String(y).slice(2)), values: GDP_GROWTH, unit: "%" })}
      ${srcLine("BPS, Gross Domestic Product.")}
      <p><a href="#/economy">Explore the economy in detail →</a></p>
    </section>
  </div>
  <div class="grid-2">
    <section class="card">
      <h2 class="chart-title">Where Indonesia lives</h2>
      <p class="chart-sub">The five most populous provinces hold 58% of the country.</p>
      <ol class="rank-list">
        ${topProv.map((p, i) => `<li><span><span class="rank-num">${i + 1}.</span> <a href="#/regions?province=${encodeURIComponent(p.name)}">${esc(p.name)}</a> — capital ${esc(p.capital)}</span><span class="rank-val">${p.pop.toFixed(2)}m</span></li>`).join("")}
      </ol>
      <p><a href="#/regions">See all 38 provinces →</a></p>
    </section>
    <section class="card">
      <h2 class="chart-title">Latest releases</h2>
      <p class="chart-sub">What the statistics office published most recently.</p>
      <ul>
        ${RELEASES.map((r) => `<li><strong>${esc(r.date)}</strong> — ${esc(r.title)} <span class="badge teal">${esc(r.tag)}</span></li>`).join("")}
      </ul>
      <p><a href="#/data">Browse every indicator →</a></p>
    </section>
  </div>
  <div class="callout">
    <h3>How to read this site</h3>
    <p>Figures are rounded as published. “2024” means the reference year of the figure, not the year it was published. Where a number is an estimate, the page says so. Nothing here is a forecast — for the official release, follow the source link on the <a href="#/data">Data &amp; Sources</a> page.</p>
  </div>`;
}

export function viewPopulation() {
  return `
  <h1 class="page-title">Population</h1>
  <p class="lede">Indonesia is the world's fourth most populous country. Growth has slowed steadily: from 1.5% a year in the 2000s to about 1.0% in 2024, as families have fewer children and more people live in cities.</p>
  <div class="kpis">
    ${kpi("Population 2024", "281.6<small> million</small>", "Mid-year estimate", "▲ 2.9m on 2023")}
    ${kpi("Density", "148<small> /km²</small>", "National average; Java: 1,100+/km²", "")}
    ${kpi("Urban share", "58.6<small>%</small>", "Living in urban areas, 2024", "▲ from 56.6% in 2020")}
    ${kpi("Median age", "30.1<small> years</small>", "Half the population is younger", "")}
    ${kpi("Life expectancy", "74.2<small> years</small>", "At birth, 2024", "▲ from 73.9 in 2023")}
    ${kpi("Fertility rate", "2.14<small> children</small>", "Per woman, 2024", "Near replacement level")}
  </div>
  <section class="card">
    <h2 class="chart-title">Population, 2015–2024</h2>
    <p class="chart-sub">Million people. The 2020 point is the census count; other years are mid-year estimates.</p>
    ${lineChart({ labels: YEARS.map(String), values: POPULATION, unit: "m", min: 240 })}
    ${srcLine("BPS, Statistical Yearbook of Indonesia 2025; 2020 Population Census.")}
  </section>
  <div class="grid-2">
    <section class="card">
      <h2 class="chart-title">Age structure, 2024</h2>
      <p class="chart-sub">Share of the population in each age band. The working-age bulge is the demographic dividend.</p>
      ${hbarList(AGE_STRUCTURE.map((a) => ({ name: a.group, value: a.share })))}
      ${srcLine("BPS, Statistical Yearbook 2025.")}
    </section>
    <section class="card">
      <h2 class="chart-title">What it means</h2>
      <ul>
        <li><strong>68.6% are of working age (15–64).</strong> That is the largest labour force in Southeast Asia — about 193 million people.</li>
        <li><strong>Java holds 55% of the population</strong> on 7% of the land. Density there tops 1,100 people per km².</li>
        <li><strong>The 65+ share is 6.7% and rising.</strong> Indonesia is ageing slowly; old-age dependency is still low by regional standards.</li>
        <li><strong>Urbanisation continues:</strong> 58.6% urban in 2024, up from 49.8% in 2010.</li>
      </ul>
      <p><a href="#/regions">Compare provinces →</a></p>
    </section>
  </div>`;
}

export function viewEconomy() {
  return `
  <h1 class="page-title">Economy</h1>
  <p class="lede">Southeast Asia's largest economy: Rp22,138 trillion of output in 2024 (about US$1.40 trillion), growing 5.03% in real terms. Household consumption drives about half of GDP; manufacturing is the largest single industry.</p>
  <div class="kpis">
    ${kpi("GDP 2024", "Rp22,138<small> trillion</small>", "Nominal, ≈ US$1.40 trillion", "▲ 5.03% real growth")}
    ${kpi("GDP per person", "Rp78.6<small> million</small>", "≈ US$4,960", "")}
    ${kpi("Inflation", "1.57<small>%</small>", "December 2024, year on year", "Inside Bank Indonesia's 1.5–3.5% target")}
    ${kpi("Exports", "US$264.7<small> bn</small>", "Goods, 2024", "Trade surplus US$31.0bn")}
    ${kpi("Reserves", "US$155.7<small> bn</small>", "Foreign exchange, end-2024", "≈ 6 months of imports")}
    ${kpi("Unemployment", "4.76<small>%</small>", "August 2024", "▼ from 5.32% a year earlier")}
  </div>
  <section class="card">
    <div class="chart-tabs" role="tablist" aria-label="Choose a series">
      <button data-series="growth" class="active">GDP growth</button>
      <button data-series="inflation">Inflation</button>
      <button data-series="gdp">GDP, Rp trillion</button>
    </div>
    <div id="economy-chart"></div>
    ${srcLine("BPS, Gross Domestic Product; BPS / Bank Indonesia price statistics.")}
  </section>
  <div class="grid-2">
    <section class="card">
      <h2 class="chart-title">What makes up GDP, 2024</h2>
      <p class="chart-sub">Share of nominal GDP by industry.</p>
      ${donutChart({ items: SECTORS_2024.map((s) => ({ name: s.name, value: s.share })), centre: { value: "100%", label: "of GDP" } })}
      ${srcLine("BPS, Gross Domestic Product by industry, 2024.")}
    </section>
    <section class="card">
      <h2 class="chart-title">Reading the economy</h2>
      <ul>
        <li><strong>Consumption is the engine:</strong> household spending is about 54% of GDP.</li>
        <li><strong>Manufacturing leads industry</strong> at 18.7% of GDP — food, textiles, electronics and vehicles.</li>
        <li><strong>Inflation fell to 1.57% in 2024</strong>, its lowest since 2020, after the 5.51% spike of 2022.</li>
        <li><strong>Trade stayed in surplus:</strong> exports US$264.7bn against imports US$233.7bn in 2024.</li>
        <li><strong>Investment (gross fixed capital formation)</strong> is about 29% of GDP, mostly buildings and machinery.</li>
      </ul>
      <p><a href="#/data">All economic indicators →</a></p>
    </section>
  </div>`;
}

export function viewPeople() {
  return `
  <h1 class="page-title">People: health, education &amp; living standards</h1>
  <p class="lede">How Indonesians live: longer lives, more schooling, and a poverty rate at its lowest on record — alongside gaps between provinces that remain wide.</p>
  <div class="kpis">
    ${kpi("Life expectancy", "74.2<small> years</small>", "At birth, 2024", "▲ from 71.7 in 2015")}
    ${kpi("Human Development Index", "75.02", "High category, 2024", "▲ from 74.39 in 2023")}
    ${kpi("Poverty rate", "8.57<small>%</small>", "September 2024", "24.06 million people")}
    ${kpi("Mean schooling", "9.08<small> years</small>", "Population 25+, 2024", "")}
    ${kpi("Adult literacy", "96.5<small>%</small>", "Age 15+, 2023", "")}
    ${kpi("Gini ratio", "0.379", "March 2024 — inequality measure", "▼ from 0.388 in 2022")}
  </div>
  <div class="grid-2">
    <section class="card">
      <h2 class="chart-title">Poverty is falling — but unevenly</h2>
      <p class="chart-sub">Provincial poverty rates, September 2024. The national rate is 8.57%.</p>
      <ol class="rank-list">
        <li><span><span class="rank-num">1.</span> Bali — lowest poverty</span><span class="rank-val">3.88%</span></li>
        <li><span><span class="rank-num">2.</span> Jakarta</span><span class="rank-val">4.14%</span></li>
        <li><span><span class="rank-num">3.</span> South Kalimantan</span><span class="rank-val">4.38%</span></li>
        <li><span><span class="rank-num">…</span> East Nusa Tenggara</span><span class="rank-val">19.02%</span></li>
        <li><span><span class="rank-num">…</span> Papua</span><span class="rank-val">24.51%</span></li>
        <li><span><span class="rank-num">…</span> Highland Papua — highest</span><span class="rank-val">32.97%</span></li>
      </ol>
      ${srcLine("BPS, Poverty Profile September 2024 (provincial).")}
      <p><a href="#/regions">See every province's poverty rate →</a></p>
    </section>
    <section class="card">
      <h2 class="chart-title">Health &amp; education in brief</h2>
      <ul>
        <li><strong>Life expectancy rose 2.5 years since 2015</strong> (71.7 → 74.2), driven by lower child mortality and better access to care.</li>
        <li><strong>Schooling:</strong> expected years of schooling are 13.2; mean years completed are 9.08.</li>
        <li><strong>Health coverage:</strong> the national health insurance scheme (JKN/BPJS Kesehatan) covers over 98% of residents.</li>
        <li><strong>Stunting</strong> fell to 19.8% of children under five in 2024, from 30.8% in 2018 — still a national priority.</li>
        <li><strong>Internet use</strong> reached 221.6 million people (79.5%) in 2024; electricity reaches 99.5% of households.</li>
      </ul>
      ${srcLine("BPS Human Development Index 2024; Ministry of Health; APJII 2024; Ministry of Energy and Mineral Resources.")}
    </section>
  </div>
  <div class="callout amber">
    <h3>A note on the numbers</h3>
    <p>National averages hide large provincial gaps: life expectancy in Jakarta is about 75 years, in Highland Papua under 66. Use the <a href="#/regions">Provinces</a> page to compare where you live with the national figure.</p>
  </div>`;
}

export function viewRegions(selectedName) {
  const selected = PROVINCES.find((p) => p.name === selectedName) || PROVINCES[0];
  const sorted = [...PROVINCES].sort((a, b) => b.pop - a.pop);
  const rank = sorted.findIndex((p) => p.name === selected.name) + 1;
  return `
  <h1 class="page-title">Provinces</h1>
  <p class="lede">Indonesia has 38 provinces across more than 17,000 islands. Pick one to see its key figures, or sort and search the full table below.</p>
  <div class="toolbar">
    <label for="province-select" style="font-weight:700">Province:</label>
    <select id="province-select">
      ${PROVINCES.map((p) => `<option value="${esc(p.name)}" ${p.name === selected.name ? "selected" : ""}>${esc(p.name)}</option>`).join("")}
    </select>
    <span class="result-count">${PROVINCES.length} provinces · populations are 2024 mid-year estimates</span>
  </div>
  <section class="card" id="province-detail">
    <div class="province-head"><h2 style="margin:0">${esc(selected.name)}</h2><span class="badge teal">Capital: ${esc(selected.capital)}</span><span class="badge">#${rank} by population</span></div>
    <div class="kpis" style="margin-top:14px">
      ${kpi("Population", selected.pop.toFixed(2) + "<small> million</small>", "2024 mid-year estimate", selected.pop / 281.6 * 100 >= 1 ? (selected.pop / 281.6 * 100).toFixed(1) + "% of Indonesia" : "Under 1% of Indonesia")}
      ${kpi("Poverty rate", selected.poverty.toFixed(2) + "<small>%</small>", "September 2024", selected.poverty < 8.57 ? "▼ Below national 8.57%" : "▲ Above national 8.57%")}
      ${kpi("GRDP per person", "Rp" + selected.grdpPc.toFixed(1) + "<small> million</small>", "2024, indicative", selected.grdpPc > 78.6 ? "▲ Above national Rp78.6m" : "▼ Below national Rp78.6m")}
    </div>
    ${srcLine("BPS provincial estimates 2024; BPS provincial poverty profiles; BPS provincial accounts. GRDP per capita is indicative.")}
  </section>
  <h2>All provinces</h2>
  <p class="section-note">Click a column heading to sort. Type in the box to filter by name.</p>
  <div class="toolbar">
    <input type="search" id="province-search" placeholder="Filter provinces by name…" aria-label="Filter provinces by name">
    <span class="result-count" id="province-count"></span>
  </div>
  <div class="table-wrap">
    <table id="province-table">
      <thead><tr>
        <th><button data-sort="name">Province</button></th>
        <th><button data-sort="capital">Capital</button></th>
        <th class="num"><button data-sort="pop">Population (m)</button></th>
        <th class="num"><button data-sort="poverty">Poverty (%)</button></th>
        <th class="num"><button data-sort="grdpPc">GRDP / person (Rp m)</button></th>
      </tr></thead>
      <tbody id="province-rows"></tbody>
    </table>
  </div>
  ${srcLine("BPS, 2024. Populations are mid-year estimates; poverty is September 2024; GRDP per capita is indicative. Four Papuan provinces were created in 2022; figures for them are BPS 2024 estimates.")}
  <p style="margin-top:14px"><a href="#/data">Full indicator table →</a></p>`;
}

export function viewData(query) {
  const q = (query || "").trim().toLowerCase();
  const topics = ["All topics", "Population", "Economy", "People", "Environment"];
  return `
  <h1 class="page-title">Data &amp; Sources</h1>
  <p class="lede">Every indicator on this site, with its value, year and source — and a CSV download of the whole table for your own analysis.</p>
  <div class="toolbar">
    <input type="search" id="indicator-search" placeholder="Search indicators, e.g. inflation…" value="${esc(query || "")}" aria-label="Search indicators">
    <select id="topic-filter" aria-label="Filter by topic">
      ${topics.map((t) => `<option>${t}</option>`).join("")}
    </select>
    <button class="btn primary" id="download-csv" type="button">Download CSV</button>
    <span class="result-count" id="indicator-count"></span>
  </div>
  <div class="table-wrap">
    <table id="indicator-table">
      <thead><tr><th>Indicator</th><th>Value</th><th class="num">Year</th><th>Topic</th><th>Source</th></tr></thead>
      <tbody id="indicator-rows"></tbody>
    </table>
  </div>
  <div class="empty" id="indicator-empty" hidden>No indicator matches that search. Try a broader term, or clear the search.</div>
  <h2>Sources</h2>
  <div class="grid-2">
    ${SOURCES.map((s) => `<section class="card"><h3>${esc(s.publisher)}</h3><p>${esc(s.publications)}</p><p class="source">Website: ${esc(s.url)}</p></section>`).join("")}
  </div>
  <div class="callout">
    <h3>Method &amp; reuse</h3>
    <p>Figures are transcribed from the publications above and rounded as published; exchange-rate conversions use the 2024 average of about Rp15,850 per US dollar. The CSV download contains exactly the table shown. This site is an independent compilation and is not affiliated with any of the publishers listed.</p>
  </div>`;
}

export { INDICATORS, PROVINCES, YEARS, GDP_GROWTH, INFLATION, GDP_NOMINAL };
