// NusaData router: five hash routes, each a full page of the statistics site.
//
//   #/           overview      #/economy    the economy
//   #/people     the people    #/regions    provinces compared
//   #/explorer   data explorer (its indicator picker is wired up after render)
//
// window.__shotReady flips to true once a page is on screen, so the screenshot step knows when
// the render has settled.

import { provinces } from './data.js';
import { economy, explorer, explorerBody, missing, overview, people, regions } from './views.js';

const app = document.getElementById('app');
const titles = {
  '/': 'NusaData — Indonesia in figures',
  '/economy': 'The economy — NusaData',
  '/people': 'The people — NusaData',
  '/regions': 'The regions — NusaData',
  '/explorer': 'Data explorer — NusaData',
};

function wireRegions() {
  const search = document.getElementById('region-search');
  const sort = document.getElementById('region-sort');
  const tbody = document.getElementById('region-rows');
  const count = document.getElementById('region-count');
  if (!search || !sort || !tbody) return;
  const apply = () => {
    const q = search.value.trim().toLowerCase();
    const rows = [...tbody.querySelectorAll('tr')];
    rows.sort((a, b) => {
      if (sort.value === 'name') return a.dataset.name.localeCompare(b.dataset.name);
      return Number(b.dataset[sort.value]) - Number(a.dataset[sort.value]);
    });
    let shown = 0;
    for (const row of rows) {
      const hit = !q || row.textContent.toLowerCase().includes(q);
      row.hidden = !hit;
      if (hit) { shown++; tbody.appendChild(row); }
    }
    if (count) count.textContent = `${shown} of ${provinces.length} provinces shown`;
  };
  search.addEventListener('input', apply);
  sort.addEventListener('change', apply);
}

function wireExplorer() {
  const select = document.getElementById('metric-select');
  const body = document.getElementById('explorer-body');
  if (!select || !body) return;
  const show = () => { body.innerHTML = explorerBody(select.value); };
  select.addEventListener('change', show);
  show();
}

function render() {
  window.__shotReady = false;
  const route = location.hash.replace(/^#/, '') || '/';
  document.title = titles[route] ?? 'NusaData — Indonesia in figures';
  app.innerHTML = route === '/' ? overview()
    : route === '/economy' ? economy()
    : route === '/people' ? people()
    : route === '/regions' ? regions()
    : route === '/explorer' ? explorer()
    : missing();
  if (route === '/regions') wireRegions();
  if (route === '/explorer') wireExplorer();
  document.querySelectorAll('nav a').forEach((a) => {
    a.toggleAttribute('aria-current', a.getAttribute('href') === `#${route}`);
  });
  window.scrollTo(0, 0);
  window.__shotReady = true;
}

window.addEventListener('hashchange', render);
render();
