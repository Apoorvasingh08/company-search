// Pure search logic: no DOM, so it runs in the browser and in Node tests.
const LEGAL = new Set(['private','limited','llp','opc','the']);
const ALIAS = { pvt:'private', ltd:'limited', '&':'and', co:'company' };
const words = s => (s.toLowerCase().replace(/&/g,' and ').match(/[a-z0-9]+/g) || []).map(w => ALIAS[w] || w);
const core = s => { const w = words(s), c = w.filter(x => !LEGAL.has(x)); return c.length ? c : w; };

// Edit distance where swapping two neighbouring letters counts once.
function distance(a, b) {
  let two = [], prev = [...Array(b.length + 1).keys()];
  for (let i = 1; i <= a.length; i++) {
    const cur = [i];
    for (let j = 1; j <= b.length; j++) {
      cur[j] = Math.min(prev[j] + 1, cur[j-1] + 1, prev[j-1] + (a[i-1] !== b[j-1]));
      if (i > 1 && j > 1 && a[i-1] === b[j-2] && a[i-2] === b[j-1]) cur[j] = Math.min(cur[j], two[j-2] + 1);
    }
    two = prev; prev = cur;
  }
  return prev[b.length];
}
function wordScore(q, w) {
  if (q === w) return 1;
  if (w.startsWith(q)) return q.length > 1 ? 0.9 : 0.5;
  const allowed = q.length >= 7 ? 2 : q.length >= 4 ? 1 : 0;
  if (!allowed) return 0;
  const d = Math.min(distance(q, w), distance(q, w.slice(0, q.length)) + 0.5);
  return d <= allowed ? 0.85 - d * 0.15 : 0;
}
function nameScore(q, target) {
  if (!target.length) return { score: 0, hit: 0 };
  const a = q.join(''), b = target.join('');
  if (a === b) return { score: 1, hit: 1 };
  const each = q.map(x => Math.max(...target.map(w => wordScore(x, w))));
  const hit = each.filter(Boolean).length / q.length;
  let score = each.reduce((s, x) => s + x, 0) / q.length * 0.9;
  score -= Math.max(0, target.length - q.length) * 0.02;
  // Catches missing or extra spaces: "blue peak", "bluepeakinfra".
  if (a.length >= 6 && distance(a, b.slice(0, a.length)) <= 2) return { score: Math.max(score, 0.7), hit: 1 };
  return { score, hit };
}
export function prepare(rows) {
  return rows.map(r => ({ ...r, _n: core(r.name), _o: core(r.old_name) }));
}
export function search(list, query) {
  const raw = query.trim(), q = core(raw), id = raw.replace(/[\s-]/g,'').toUpperCase();
  if (!q.length) return { results: [], close: [] };
  // Company numbers: a letter followed by digits, or a long run of digits.
  if (/^([UL]\d{3,}[A-Z0-9]*|\d{5,})$/.test(id)) {
    let found = list.filter(c => c.company_number.includes(id)).map(c => ({ c, score: 1, via: 'number' }));
    if (!found.length && id.length >= 18) found = list
      .map(c => ({ c, d: distance(id, c.company_number), via: 'number, with a typo' }))
      .filter(x => x.d <= 2).sort((x, y) => x.d - y.d);
    return { results: found, close: [] };
  }
  const all = list.map(c => {
    const n = nameScore(q, c._n), o = nameScore(q, c._o);
    const old = o.hit > n.hit || (o.hit === n.hit && o.score > n.score);
    return { c, ...(old ? o : n), via: old ? 'old name' : 'name' };
  }).sort((x, y) => y.score - x.score || (y.c.status === 'Active') - (x.c.status === 'Active') || x.c.name.localeCompare(y.c.name));
  const results = all.filter(x => x.hit === 1);
  return { results, close: results.length ? [] : all.filter(x => x.hit >= 0.5).slice(0, 5) };
}
export function parseCSV(text) {
  const rows = []; let row = [], v = '', quoted = false;
  text = text.replace(/^\uFEFF/, '').replace(/\r/g, '') + '\n';
  for (let i = 0; i < text.length; i++) {
    const ch = text[i];
    if (quoted) { if (ch !== '"') v += ch; else if (text[i+1] === '"') v += text[++i]; else quoted = false; }
    else if (ch === '"') quoted = true;
    else if (ch === ',') { row.push(v); v = ''; }
    else if (ch === '\n') { row.push(v); if (row.join('')) rows.push(row); row = []; v = ''; }
    else v += ch;
  }
  const [head, ...body] = rows;
  return body.map(r => Object.fromEntries(head.map((h, i) => [h, r[i] || ''])));
}
