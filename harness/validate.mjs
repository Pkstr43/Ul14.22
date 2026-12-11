import { readFile } from 'node:fs/promises';

const V = new Set(['PASS', 'FAIL', 'INCONCLUSIVE', 'BLOCKED']);
const COLS = 8;
const text = await readFile(new URL('./ledger.md', import.meta.url), 'utf8');
const rows = text.split('\n').filter(l => l.trim().startsWith('|')).slice(2);
const errs = [];

rows.forEach((row, i) => {
  const n = i + 1;
  const c = row.split('|').slice(1, -1).map(s => s.trim());
  if (c.length !== COLS) return errs.push(`row ${n}: ${c.length} cols, want ${COLS}`);
  if (!/^\d{14}$/.test(c[0])) errs.push(`row ${n}: boot not 14 digits`);
  if (c[1] !== '14.22') errs.push(`row ${n}: fw "${c[1]}", this repo is 14.22 only`);
  if (!V.has(c[3].toUpperCase())) errs.push(`row ${n}: verdict "${c[3]}"`);
  if (!c[4].match(/^(yes|no)$/)) errs.push(`row ${n}: cal "${c[4]}"`);
  if (!c[5].startsWith('results/')) errs.push(`row ${n}: capture not under results/`);
  if (c[3].toUpperCase() === 'PASS' && c[4] !== 'yes')
    errs.push(`row ${n}: PASS without cal=yes`);
});

if (!rows.length) errs.push('ledger empty');
if (errs.length) { console.error('invalid:\n  ' + errs.join('\n  ')); process.exit(1); }
console.log('ledger ok — ' + rows.length + ' row(s)');
