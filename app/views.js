// Page templates for NusaData. Each view is a pure function of the data in data.js and the chart
// builders in charts.js, so the router in main.js only has to pick one and drop it into the page.

import { ageGroups, country, headlineStats, provinces, sectors, series, sources, trade, wellbeing } from './data.js';
import { barChart, lineChart, shareBar } from './charts.js';

const esc = (s) => String(s).replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);

function statCards() {
  return headlineStats.map((s) => `<article class="card">
    <p class="card-label">${esc(s.label)}</p>
    <p class="card-value">${esc(s.value)} <span>${esc(s.unit)}</span></p>
    <p class="card-note">${esc(s.note)}</p>
    <p class="card-source">${esc(s.source)}</p>
  </article>`).join('');
}

function sourceLine(text) {
  return `<p class="source-line">Source: ${esc(text)}</p>`;
}

export function overview() {
  return `<section class="hero">
    <p class="kicker">${esc(country.provinces)} provinces · ${esc(country.islands)} islands · one country</p>
    <h1>${esc(country.tagline)}</h1>
    <p class="lede">Start with the six numbers that describe Indonesia today, then follow the links: the
    economy in depth, the people behind the totals, and every large province compared side by side.</p>
  </section>
  <section class="grid cards">${statCards()}</section>
  <section class="panel">
    <div class="panel-head"><h2>Ten years of growth</h2><a href="#/economy">Economy in full →</a></div>
    ${lineChart(series.growth.points, { unit: '%' })}
    ${sourceLine(series.growth.source)}
    <p>${esc(series.growth.insight)}</p>
  </section>
  <section class="panel">
    <div class="panel-head"><h2>Who the Indonesians are</h2><a href="#/people">People in full →</a></div>
    ${shareBar(ageGroups)}
    <p>Seven in ten Indonesians are of working age — the demographic window the whole economy is planned around.</p>
  </section>
  <section class="panel cta">
    <h2>Compare it yourself</h2>
    <p>The explorer lets you switch between population, growth, inflation and unemployment and read the
    story in each series, year by year.</p>
    <a class="button" href="#/explorer">Open the data explorer</a>
  </section>`;
}

export function economy() {
  return `<section class="page-head">
    <h1>The economy</h1>
    <p class="lede">Indonesia is Southeast Asia's largest economy: Rp 22,139 trillion of GDP in 2024
    (about US$1.4 trillion), growing at a metronome-steady five percent.</p>
  </section>
  <section class="panel">
    <div class="panel-head"><h2>Growth, 2015–2024</h2><span class="chip">BPS national accounts</span></div>
    ${lineChart(series.growth.points, { unit: '%' })}
    <p>${esc(series.growth.insight)}</p>
  </section>
  <section class="panel">
    <div class="panel-head"><h2>Inflation, December each year</h2><span class="chip">BPS consumer prices</span></div>
    ${lineChart(series.inflation.points, { unit: '%', colour: '#b91c1c' })}
    <p>${esc(series.inflation.insight)}</p>
  </section>
  <section class="panel">
    <div class="panel-head"><h2>What the economy makes</h2><span class="chip">Share of GDP, 2024</span></div>
    ${barChart(sectors, { unit: '%' })}
    ${sourceLine('BPS, GDP by industry at current prices, 2024, rounded')}
  </section>
  <section class="panel">
    <h2>Trade in one line</h2>
    <p class="trade-line">Exports <strong>${esc(trade.exports)}</strong> · Imports <strong>${esc(trade.imports)}</strong>
    · Surplus <strong>US$31.0 bn</strong> in ${esc(trade.year)}.</p>
    ${sourceLine(trade.source)}
    <p>Coal, palm oil and nickel products lead the export list; the surplus has now run for over five straight years.</p>
  </section>`;
}

export function people() {
  const cards = wellbeing.map((w) => `<article class="card">
    <p class="card-label">${esc(w.label)}</p>
    <p class="card-value small">${esc(w.value)}</p>
    <p class="card-note">${esc(w.note)}</p>
    <p class="card-source">${esc(w.source)}, ${esc(w.year)}</p>
  </article>`).join('');
  return `<section class="page-head">
    <h1>The people</h1>
    <p class="lede">284 million people, a median age near 30, and a poverty rate at its lowest recorded level.</p>
  </section>
  <section class="panel">
    <div class="panel-head"><h2>Population growth</h2><span class="chip">BPS projections</span></div>
    ${lineChart(series.population.points, { unit: ' m', colour: '#7c3aed' })}
    <p>${esc(series.population.insight)}</p>
  </section>
  <section class="panel">
    <div class="panel-head"><h2>Age structure, 2024</h2><span class="chip">Share of population</span></div>
    ${shareBar(ageGroups)}
    ${sourceLine('BPS population projections, 2024')}
  </section>
  <section class="grid cards">${cards}</section>
  <section class="panel">
    <div class="panel-head"><h2>Finding work</h2><a href="#/explorer">See unemployment in the explorer →</a></div>
    ${lineChart(series.unemployment.points, { unit: '%', colour: '#0369a1' })}
    <p>${esc(series.unemployment.insight)}</p>
  </section>`;
}

export function regions() {
  const ordered = [...provinces].sort((a, b) => b.population - a.population);
  const rows = ordered.map((p) => `<tr data-name="${esc(p.name.toLowerCase())}" data-population="${p.population}" data-growth="${p.growth}">
    <td><strong>${esc(p.name)}</strong></td><td>${esc(p.island)}</td><td>${esc(p.capital)}</td>
    <td class="num">${p.population.toFixed(1)} m</td><td class="num">${p.growth.toFixed(1)}%</td></tr>`).join('');
  return `<section class="page-head">
    <h1>The regions</h1>
    <p class="lede">Sixteen of the largest provinces, compared. Search the table, or sort it by
    population or by how fast the regional economy is growing.</p>
  </section>
  <section class="panel">
    <div class="controls">
      <label>Search <input id="region-search" type="search" placeholder="Try “Kalimantan” or “Java”"></label>
      <label>Sort by <select id="region-sort">
        <option value="population">Population, largest first</option>
        <option value="growth">Growth, fastest first</option>
        <option value="name">Name, A–Z</option>
      </select></label>
    </div>
    <div class="table-wrap"><table>
      <thead><tr><th>Province</th><th>Island group</th><th>Capital</th><th class="num">Population</th><th class="num">Growth</th></tr></thead>
      <tbody id="region-rows">${rows}</tbody>
    </table></div>
    <p id="region-count" class="source-line">${provinces.length} provinces shown</p>
    ${sourceLine('BPS provincial projections 2025 (population, rounded) and regional GDP growth, latest full year')}
    <p>Java holds about 56% of the nation on 7% of its land. The fastest growth in this table is
    East Kalimantan, lifted by the building of the new capital, Nusantara.</p>
  </section>`;
}

export function explorer() {
  const options = Object.entries(series).map(([key, s]) => `<option value="${key}">${esc(s.title)}</option>`).join('');
  return `<section class="page-head">
    <h1>Data explorer</h1>
    <p class="lede">Pick an indicator and read its whole series — the chart, the year-by-year table,
    and the one sentence that matters.</p>
  </section>
  <section class="panel">
    <div class="controls">
      <label>Indicator <select id="metric-select">${options}</select></label>
    </div>
    <div id="explorer-body"></div>
  </section>
  <section class="panel">
    <h2>About these figures</h2>
    ${sources.map((s) => `<p><strong>${esc(s.name)}.</strong> ${esc(s.detail)}</p>`).join('')}
  </section>`;
}

export function explorerBody(key) {
  const s = series[key];
  const rows = s.points.map((p) => `<tr><td>${p.year}</td><td class="num">${p.value}</td></tr>`).join('');
  return `<h2 class="explorer-title">${esc(s.title)} <span>(${esc(s.unit)})</span></h2>
  ${lineChart(s.points, { unit: '' })}
  <p class="insight">${esc(s.insight)}</p>
  <div class="table-wrap"><table><thead><tr><th>Year</th><th class="num">${esc(s.unit)}</th></tr></thead>
  <tbody>${rows}</tbody></table></div>
  ${sourceLine(s.source)}`;
}

export function missing() {
  return `<section class="page-head"><h1>Page not found</h1>
  <p class="lede">There is no page at this address. <a href="#/">Return to the overview</a>.</p></section>`;
}
