import { prepare, search, parseCSV } from './search.js';
const $ = id => document.getElementById(id);
const q = $('q'), state = $('state'), status = $('status'), out = $('out'), note = $('note');
let list = [], shown = 20, twins = {};
const esc = s => s.replace(/[&<>"']/g, c => `&#${c.charCodeAt(0)};`);
const money = n => { n = +n; return n >= 1e7 ? `₹${+(n/1e7).toFixed(2)} crore` : `₹${+(n/1e5).toFixed(2)} lakh`; };
const date = d => new Date(d).toLocaleDateString('en-IN', { day:'numeric', month:'short', year:'numeric' });
const button = (attr, label) => `<button type="button" ${attr}>${label}</button>`;

const card = ({ c, via }) => `<li>
  <div class="top"><h2>${esc(c.name)}</h2><span class="badge ${c.status === 'Active' ? 'ok' : ''}">${esc(c.status)}</span></div>
  ${c.old_name ? `<p class="old">Formerly ${esc(c.old_name)}</p>` : ''}
  ${twins[c.name] > 1 ? `<p class="twin">${twins[c.name]} companies share this name. Check the number, state and date.</p>` : ''}
  <dl><div><dt>Company number</dt><dd>${esc(c.company_number)} ${button(`data-copy="${esc(c.company_number)}"`, 'Copy')}</dd></div>
  <div><dt>State</dt><dd>${esc(c.state)}</dd></div><div><dt>Incorporated</dt><dd>${date(c.incorporated)}</dd></div>
  <div><dt>Paid-up capital</dt><dd>${money(c.paid_up_capital_inr)}</dd></div></dl>
  ${via && via !== 'name' ? `<p class="via">Matched by ${via}</p>` : ''}</li>`;

function render() {
  const text = q.value.trim();
  const url = new URLSearchParams(Object.entries({ q: text, state: state.value, status: status.value }).filter(e => e[1]));
  history.replaceState(null, '', url.size ? `?${url}` : location.pathname);
  const fits = x => (!state.value || x.c.state === state.value) && (!status.value || x.c.status === status.value);
  const filtered = state.value || status.value;
  $('clear').hidden = !text && !filtered;
  if (!text && !filtered) {
    note.textContent = `Search ${list.length} companies, or try an example.`;
    out.innerHTML = `<div class="help">${['Bluepeak Infra', 'Everline Foods', 'U26441RJ1988PLC100137'].map(e => button(`data-try="${e}"`, e)).join('')}</div>`;
    return;
  }
  const found = text ? search(list, text) : { results: list.map(c => ({ c })), close: [] };
  const hits = found.results.filter(fits);
  if (hits.length) {
    note.textContent = `${hits.length} ${hits.length === 1 ? 'company' : 'companies'} found`;
    out.innerHTML = `<ul>${hits.slice(0, shown).map(card).join('')}</ul>` + (hits.length > shown ? button('data-more', 'Show more') : '');
    return;
  }
  const hidden = found.results.length;
  note.textContent = 'No matches';
  out.innerHTML = `<div class="help"><p>${hidden ? `${hidden} ${hidden === 1 ? 'match is' : 'matches are'} hidden by your filters.` : 'Try fewer words, the old name, or the company number.'}</p>
    ${filtered ? button('data-unfilter', 'Remove filters') : ''}</div>` +
    (!hidden && found.close.filter(fits).length ? `<h3>Closest names</h3><ul>${found.close.filter(fits).map(card).join('')}</ul>` : '');
}
const reset = () => { shown = 20; render(); };
q.addEventListener('input', reset);
state.addEventListener('change', reset);
status.addEventListener('change', reset);
$('form').addEventListener('submit', e => { e.preventDefault(); q.blur(); });
$('clear').addEventListener('click', () => { q.value = state.value = status.value = ''; reset(); q.focus(); });
out.addEventListener('click', e => {
  const b = e.target.closest('button'); if (!b) return;
  if (b.dataset.try) { q.value = b.dataset.try; reset(); }
  else if ('more' in b.dataset) { shown += 20; render(); }
  else if ('unfilter' in b.dataset) { state.value = status.value = ''; reset(); }
  else if (b.dataset.copy) navigator.clipboard?.writeText(b.dataset.copy).then(() => b.textContent = 'Copied');
});
try {
  const res = await fetch('companies.csv');
  if (!res.ok) throw new Error(res.status);
  list = prepare(parseCSV(await res.text()));
  for (const c of list) twins[c.name] = (twins[c.name] || 0) + 1;
  for (const [el, key] of [[state, 'state'], [status, 'status']])
    for (const v of [...new Set(list.map(c => c[key]))].sort()) el.add(new Option(v, v));
  const p = new URLSearchParams(location.search);
  q.value = (p.get('q') || '').slice(0, q.maxLength); state.value = p.get('state') || ''; status.value = p.get('status') || '';
  render();
} catch { note.textContent = 'The company list did not load. Check your connection and reload the page.'; }
