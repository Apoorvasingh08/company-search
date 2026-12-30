import fs from 'fs';
import { prepare, search, parseCSV } from './search.js';
const list = prepare(parseCSV(fs.readFileSync('companies.csv', 'utf8')));
const typo = s => { const i = Math.floor(s.indexOf(' ') / 2); return s.slice(0, i) + s.slice(i + 1); };
const cases = { name: c => c.name, typo: c => typo(c.name), oldName: c => c.old_name, number: c => c.company_number };
let failed = 0;
for (const [label, make] of Object.entries(cases)) {
  const rows = list.filter(make);
  const ok = rows.filter(c => search(list, make(c)).results.slice(0, 10).some(x => x.c === c)).length;
  console.log(`${label}: ${ok}/${rows.length} in top 10`);
  failed += rows.length - ok;
}
console.log('nonsense matches:', search(list, 'qqqqzzzz').results.length);
process.exit(failed ? 1 : 0);
