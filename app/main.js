// NusaData — hash routes, indicator search, sortable tables.
//   #/            overview + searchable indicator index
//   #/economy     #/people  #/regions  #/labour  #/sources
// window.__shotReady is false while a page renders and true once it is on screen.

import * as data from './data.js';
import { overview, economy, people, regions, labour, sources, missing } from './views.js';

const app = document.getElementById('app');
const esc = (s) => String(s).replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);

const ROUTES = {
  '/': ['Indonesia in numbers | NusaData', () => overview(data)],
  '/economy': ['Economy | NusaData', () => economy(data)],
  '/people': ['People | NusaData', () => people(data)],
  '/regions': ['Regions | NusaData', () => regions(data)],
  '/labour': ['Labour & poverty | NusaData', () => labour(data)],
  '/sources': ['Sources & methods | NusaData', () => sources(data)],
};

function indicatorRows(list) {
  return list.map((i) => `<tr><td><a href="${i.href}">${esc(i.name)}</a></td><td>${esc(i.value)}</td><td>${esc(String(i.year))}</td><td>${esc(i.source)}</td><td>${esc(i.topic)}</td></tr>`).join('');
}

function wireSearch() {
  const input = document.getElementById('search');
  const tbody = document.getElementById('indicator-rows');
  const count = document.getElementById('indicator-count');
  const topic = document.getElementById('topic');
  if (!input || !tbody) return;
  const apply = () => {
    const q = input.value.trim().toLowerCase();
    const t = topic.value;
    const list = data.INDICATORS.filter((i) => (t === 'All' || i.topic === t) && (!q || `${i.name} ${i.value} ${i.source}`.toLowerCase().includes(q)));
    tbody.innerHTML = indicatorRows(list) || '<tr><td colspan="5">No indicator matches. Try a shorter word, e.g. “GDP” or “poverty”.</td></tr>';
    count.textContent = `${list.length} of ${data.INDICATORS.length} indicators`;
  };
  input.addEventListener('input', apply);
  topic.addEventListener('change', apply);
  apply();
}

function wireSort() {
  document.querySelectorAll('th[data-sort]').forEach((th) => {
    th.addEventListener('click', () => {
      const table = th.closest('table');
      const idx = [...th.parentNode.children].indexOf(th);
      const rows = [...table.tBodies[0].rows];
      const asc = th.dataset.dir !== 'asc';
      rows.sort((a, b) => {
        const av = a.cells[idx].textContent.trim();
        const bv = b.cells[idx].textContent.trim();
        const an = parseFloat(av.replace(/[^0-9.-]/g, ''));
        const bn = parseFloat(bv.replace(/[^0-9.-]/g, ''));
        return asc ? (isNaN(an) || isNaN(bn) ? av.localeCompare(bv) : an - bn) : (isNaN(an) || isNaN(bn) ? bv.localeCompare(av) : bn - an);
      });
      th.dataset.dir = asc ? 'asc' : 'desc';
      table.tBodies[0].append(...rows);
    });
  });
}

function render() {
  window.__shotReady = false;
  const path = location.hash.replace(/^#/, '') || '/';
  const route = ROUTES[path];
  document.title = route ? route[0] : 'Not found | NusaData';
  app.innerHTML = route ? route[1]() : missing();
  document.querySelectorAll('nav a').forEach((a) => a.classList.toggle('active', a.getAttribute('href') === `#${path}`));
  wireSearch();
  wireSort();
  window.scrollTo(0, 0);
  window.__shotReady = true;
}

window.addEventListener('hashchange', render);
render();
