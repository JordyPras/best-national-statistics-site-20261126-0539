// Page views for NusaData. Each view returns HTML plus a mount step that wires
// up its controls, so every button, select and input on the page does its job.
import { AGE_GROUPS, COUNTRY, HEADLINE, LABOUR, NATIONAL_POP, PEOPLE_FACTS, PROVINCES, SERIES, SOURCES, YEARS } from './data.js';
import { barChart, hbarChart, lineChart } from './charts.js';

const NAV = [
  ['#/', 'Overview'],
  ['#/economy', 'Economy'],
  ['#/people', 'People'],
  ['#/provinces', 'Provinces'],
  ['#/labour', 'Labour'],
  ['#/about', 'Sources'],
];

export function navHtml(active) {
  return NAV.map(([href, label]) =>
    `<a href="${href}"${href === active ? ' aria-current="page"' : ''}>${label}</a>`).join('');
}

function kpiCards(items) {
  return `<div class="cards">${items.map((c) =>
    `<a class="card" href="${c.route || '#/about'}"><span class="card-label">${c.label}</span><span class="card-value">${c.value}</span><span class="card-note">${c.note || c.source || ''}</span></a>`).join('')}</div>`;
}

function sourceLine(text) {
  return `<p class="source">Source: ${text}</p>`;
}

// ---- Overview -------------------------------------------------------------
export function overviewView() {
  const gdp = SERIES.gdp;
  const chart = barChart(YEARS.map(String), gdp.values, gdp.format, { highlight: YEARS.length - 1 });
  const html = `
    <section class="hero">
      <p class="eyebrow">Republic of Indonesia &middot; 38 provinces &middot; 17,000+ islands</p>
      <h1>Indonesia in numbers</h1>
      <p class="lede">Population, economy, work and wellbeing &mdash; the headline figures for
      the world&rsquo;s fourth most populous country, each with its source and year.</p>
    </section>
    ${kpiCards(HEADLINE)}
    <section class="panel">
      <h2>Gross domestic product, 2019&ndash;2024</h2>
      <p class="panel-sub">Current US$, World Bank. The 2020 dip is the pandemic recession;
      growth returned above 5% in 2022 and has stayed there.</p>
      <div class="chart">${chart}</div>
      ${sourceLine('World Bank, World Development Indicators (GDP, current US$).')}
      <p><a class="btn" href="#/economy">Explore the economy &rarr;</a></p>
    </section>
    <section class="panel">
      <h2>At a glance</h2>
      <ul class="facts">
        <li><strong>Capital:</strong> ${COUNTRY.capital} &mdash; the most populous province is West Java (50.3M, mid-2024).</li>
        <li><strong>People:</strong> median age 30.1 years; 59.2% live in towns and cities (2024).</li>
        <li><strong>Work:</strong> unemployment 4.91% (Aug 2024); 7.47 million people out of work.</li>
        <li><strong>Wellbeing:</strong> Human Development Index 75.02 (2024), up from 71.94 in 2019.</li>
      </ul>
      <p><a class="btn" href="#/people">People &amp; provinces &rarr;</a></p>
    </section>`;
  return { html, mount() {} };
}

// ---- Economy ---------------------------------------------------------------
const INDICATORS = [
  ['gdp', 'GDP (US$ billion)'],
  ['gdpPerCapita', 'GDP per capita (US$)'],
  ['growth', 'GDP growth (%)'],
  ['inflation', 'Inflation (%)'],
  ['poverty', 'Poverty rate (%)'],
  ['hdi', 'Human Development Index'],
];

export function economyView() {
  const options = INDICATORS.map(([key, label]) => `<option value="${key}">${label}</option>`).join('');
  const yearBtns = YEARS.map((y) => `<button type="button" class="year-btn" data-year="${y}">${y}</button>`).join('');
  const html = `
    <h1>Economy</h1>
    <p class="lede">Six years of the Indonesian economy, from the national accounts and price
    statistics. Pick an indicator to redraw the chart; pick a year to highlight it.</p>
    <section class="panel">
      <div class="controls">
        <label>Indicator
          <select id="indicator-select">${options}</select>
        </label>
        <span class="year-row" id="year-row" role="group" aria-label="Highlight year">${yearBtns}</span>
      </div>
      <div class="chart" id="economy-chart"></div>
      <p class="source" id="economy-source"></p>
      <p id="economy-readout" class="readout"></p>
    </section>
    ${kpiCards([
      { label: 'GDP 2024', value: '$1.40T', note: 'World Bank', route: '#/economy' },
      { label: 'GDP (PPP) 2024', value: '$4.68T', note: 'World Bank', route: '#/economy' },
      { label: 'Inflation Dec 2024', value: '1.57%', note: 'BPS, year on year', route: '#/economy' },
      { label: 'Poverty Sep 2024', value: '8.57%', note: '24.06M people, BPS', route: '#/economy' },
    ])}
    <section class="panel">
      <h2>What the numbers say</h2>
      <ul class="facts">
        <li><strong>Growth held above 5%</strong> in 2022, 2023 and 2024 (5.31%, 5.05%, 5.03%).</li>
        <li><strong>Poverty fell every year after 2020,</strong> from 10.19% to 8.57% in September 2024.</li>
        <li><strong>Inflation cooled to 1.57%</strong> in December 2024, inside Bank Indonesia&rsquo;s target band.</li>
        <li><strong>GDP per capita passed $4,900</strong> in 2024, up from $3,872 in the pandemic year 2020.</li>
      </ul>
    </section>`;
  return {
    html,
    mount(root) {
      const select = root.querySelector('#indicator-select');
      const chartBox = root.querySelector('#economy-chart');
      const sourceBox = root.querySelector('#economy-source');
      const readout = root.querySelector('#economy-readout');
      const yearRow = root.querySelector('#year-row');
      let highlight = YEARS.length - 1;
      const draw = () => {
        const s = SERIES[select.value];
        const chart = s.values.some((v) => v < 0)
          ? lineChart(YEARS.map(String), s.values, s.format, { highlight })
          : barChart(YEARS.map(String), s.values, s.format, { highlight });
        chartBox.innerHTML = chart;
        sourceBox.textContent = `Source: ${s.source}. Unit: ${s.unit}.`;
        const y = YEARS[highlight];
        readout.textContent = `${s.label} in ${y}: ${s.format(s.values[highlight])}.`;
        yearRow.querySelectorAll('.year-btn').forEach((b) => {
          b.classList.toggle('active', Number(b.dataset.year) === y);
        });
      };
      select.addEventListener('change', draw);
      yearRow.addEventListener('click', (e) => {
        const btn = e.target.closest('.year-btn');
        if (!btn) return;
        highlight = YEARS.indexOf(Number(btn.dataset.year));
        draw();
      });
      draw();
    },
  };
}

// ---- People ----------------------------------------------------------------
export function peopleView() {
  const ageRows = AGE_GROUPS.map((a) => ({ label: a.group, value: a.share, text: a.share.toFixed(1) + '%' }));
  const chart = hbarChart(ageRows, { color: '#0f766e' });
  const facts = PEOPLE_FACTS.map((f) =>
    `<li><span class="fact-label">${f.label}</span><span class="fact-value">${f.value}</span><span class="fact-source">${f.source}</span></li>`).join('');
  const html = `
    <h1>People</h1>
    <p class="lede">281.6 million people (BPS, Dec 2024) &mdash; the fourth largest population
    on earth, young, and increasingly urban.</p>
    <section class="panel">
      <h2>Age structure, 2024</h2>
      <p class="panel-sub">Share of the population by age band. Two in three Indonesians are of
      working age.</p>
      <div class="chart">${chart}</div>
      ${sourceLine('United Nations, World Population Prospects 2024.')}
    </section>
    <section class="panel">
      <h2>Key facts</h2>
      <ul class="fact-grid">${facts}</ul>
    </section>
    <section class="panel">
      <h2>Where people live</h2>
      <p>Java holds 55.8% of the population on about 7% of the land (Kemendagri, 2025).
      The three largest provinces &mdash; West Java, East Java and Central Java &mdash; together
      hold 130 million people, more than the whole of Japan.</p>
      <p><a class="btn" href="#/provinces">See all provinces &rarr;</a></p>
    </section>`;
  return { html, mount() {} };
}

// ---- Provinces ---------------------------------------------------------------
export function provincesView() {
  const rows = PROVINCES.map((p, i) => {
    const share = ((p.pop / NATIONAL_POP) * 100).toFixed(1);
    return `<tr><td>${i + 1}</td><td>${p.name}</td><td>${p.capital}</td><td>${p.island}</td><td data-sort="${p.pop}">${p.pop.toFixed(1)}</td><td data-sort="${share}">${share}%</td></tr>`;
  }).join('');
  const top5 = hbarChart(
    PROVINCES.slice(0, 5).map((p) => ({ label: p.name, value: p.pop, text: p.pop.toFixed(1) + 'M' })),
    { color: '#b45309' },
  );
  const html = `
    <h1>Provinces</h1>
    <p class="lede">The 12 most populous of Indonesia&rsquo;s 38 provinces. Type to filter,
    or click a column heading to sort.</p>
    <section class="panel">
      <h2>Largest provinces, mid-2024</h2>
      <div class="chart">${top5}</div>
      ${sourceLine('BPS, mid-2024 population estimates.')}
    </section>
    <section class="panel">
      <div class="controls">
        <label>Search provinces
          <input id="province-search" type="search" placeholder="e.g. Java, Medan, Sumatra&hellip;" autocomplete="off">
        </label>
        <span id="province-count" class="count" aria-live="polite"></span>
      </div>
      <div class="table-wrap">
        <table id="province-table">
          <thead><tr>
            <th data-key="rank">Rank</th>
            <th data-key="name">Province</th>
            <th data-key="capital">Capital</th>
            <th data-key="island">Island group</th>
            <th data-key="pop">Population (millions)</th>
            <th data-key="share">Share of Indonesia</th>
          </tr></thead>
          <tbody>${rows}</tbody>
        </table>
      </div>
      <p class="source">Source: BPS, mid-2024. Populations rounded to one decimal; shares use the 281.6M national total.</p>
      <p id="province-empty" class="empty" hidden>No province matches that search.</p>
    </section>`;
  return {
    html,
    mount(root) {
      const input = root.querySelector('#province-search');
      const table = root.querySelector('#province-table');
      const tbody = table.querySelector('tbody');
      const count = root.querySelector('#province-count');
      const empty = root.querySelector('#province-empty');
      let sortKey = 'rank';
      let sortDir = 1;
      const data = PROVINCES.map((p, i) => ({ ...p, rank: i + 1, share: (p.pop / NATIONAL_POP) * 100 }));
      const render = () => {
        const q = input.value.trim().toLowerCase();
        let list = data.filter((p) =>
          !q || p.name.toLowerCase().includes(q) || p.capital.toLowerCase().includes(q) || p.island.toLowerCase().includes(q));
        list = [...list].sort((a, b) => {
          const av = a[sortKey];
          const bv = b[sortKey];
          return (typeof av === 'string' ? av.localeCompare(bv) : av - bv) * sortDir;
        });
        tbody.innerHTML = list.map((p) =>
          `<tr><td>${p.rank}</td><td>${p.name}</td><td>${p.capital}</td><td>${p.island}</td><td>${p.pop.toFixed(1)}</td><td>${p.share.toFixed(1)}%</td></tr>`).join('');
        count.textContent = `${list.length} of ${data.length} provinces shown`;
        empty.hidden = list.length !== 0;
        table.querySelectorAll('th').forEach((th) => {
          th.classList.toggle('sorted', th.dataset.key === sortKey);
          th.textContent = th.textContent.replace(/ [▲▼]$/, '') + (th.dataset.key === sortKey ? (sortDir === 1 ? ' ▲' : ' ▼') : '');
        });
      };
      input.addEventListener('input', render);
      table.querySelector('thead').addEventListener('click', (e) => {
        const th = e.target.closest('th');
        if (!th) return;
        if (th.dataset.key === sortKey) sortDir *= -1;
        else { sortKey = th.dataset.key; sortDir = 1; }
        render();
      });
      render();
    },
  };
}

// ---- Labour ------------------------------------------------------------------
export function labourView() {
  const rangeRows = [
    { label: 'Lowest: Highland Papua', value: 1.32, text: '1.32%' },
    { label: 'National: Indonesia', value: 4.91, text: '4.91%' },
    { label: 'Highest: West Java', value: 6.75, text: '6.75%' },
  ];
  const chart = hbarChart(rangeRows, { color: '#0f766e' });
  const html = `
    <h1>Labour</h1>
    <p class="lede">Work in Indonesia: who has a job, who is looking, and where the gaps are.</p>
    ${kpiCards([
      { label: 'Unemployment rate', value: LABOUR.unemployment.value, note: LABOUR.unemployment.source, route: '#/labour' },
      { label: 'People unemployed', value: LABOUR.unemployedPeople.value, note: LABOUR.unemployedPeople.source, route: '#/labour' },
      { label: 'Poverty line', value: LABOUR.povertyLine.value, note: LABOUR.povertyLine.source, route: '#/labour' },
      { label: 'People in poverty', value: LABOUR.poorPeople.value, note: LABOUR.poorPeople.source, route: '#/labour' },
    ])}
    <section class="panel">
      <h2>Unemployment across provinces, 2024</h2>
      <p class="panel-sub">The national rate hides a five-fold gap between the lowest and highest province.</p>
      <div class="chart">${chart}</div>
      ${sourceLine('BPS, 2024 (open unemployment rate).')}
    </section>
    <section class="panel">
      <h2>Poverty is just as uneven</h2>
      <ul class="facts">
        <li><strong>${LABOUR.povertyLowest.name}</strong> has the lowest poverty rate, ${LABOUR.povertyLowest.value}.</li>
        <li><strong>${LABOUR.povertyHighest.name}</strong> has the highest, ${LABOUR.povertyHighest.value} &mdash; one in three people.</li>
        <li><strong>Schooling averages 9.29 years</strong> (BPS, 2024) &mdash; just past junior high.</li>
      </ul>
    </section>`;
  return { html, mount() {} };
}

// ---- Sources -----------------------------------------------------------------
export function aboutView() {
  const list = SOURCES.map((s) => `<li><strong>${s.short}:</strong> ${s.full}</li>`).join('');
  const html = `
    <h1>Sources &amp; methods</h1>
    <p class="lede">Every figure on this site names its source and year. Figures come from the
    publishers below; nothing here is estimated by this site.</p>
    <section class="panel">
      <h2>Publishers</h2>
      <ul class="facts">${list}</ul>
    </section>
    <section class="panel">
      <h2>How to read the figures</h2>
      <ul class="facts">
        <li><strong>Population</strong> is the BPS December 2024 estimate (281.6M). The UN mid-year estimate for 2024 is 283.5M; the two differ by method, not by error.</li>
        <li><strong>GDP</strong> is in current US dollars from the World Bank; growth rates are the BPS national-accounts series.</li>
        <li><strong>Poverty</strong> is the September rate each year, using the BPS poverty line (Rp 595,242 per capita per month in Sep 2024).</li>
        <li><strong>Provinces</strong> are the 12 most populous of 38, mid-2024 BPS estimates rounded to one decimal.</li>
        <li><strong>Figures are frozen at publication.</strong> This site works fully offline and never fetches new data.</li>
      </ul>
    </section>
    <section class="panel">
      <h2>About this site</h2>
      <p>NusaData is an independent statistics reference built for the make.fun national
      statistics bounty. It is not affiliated with BPS, the World Bank or the United Nations,
      and it copies no other site&rsquo;s design, text or images.</p>
    </section>`;
  return { html, mount() {} };
}
