import { readdirSync, readFileSync, writeFileSync, mkdirSync } from 'node:fs';
import { join } from 'node:path';
const I = process.env.I ?? '/input';
const O = process.env.O ?? '/output';
mkdirSync(O, { recursive: true });
for (const name of readdirSync(I)) {
  const text = readFileSync(join(I, name), 'utf8');
  const counts = new Map();
  for (const w of text.match(/[a-z]+/g) ?? []) counts.set(w, (counts.get(w) ?? 0) + 1);
  const top = [...counts.entries()]
    .sort((a, b) => b[1] - a[1] || (a[0] < b[0] ? -1 : 1))
    .slice(0, 10);
  writeFileSync(join(O, name.replace(/\.in$/, '.out')), top.map(([w, c]) => `${w} ${c}`).join('\n') + (top.length ? '\n' : ''));
}
