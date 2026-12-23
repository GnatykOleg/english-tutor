// Sanity checks for topic data. Usage: node scripts/validate.mjs
import { readFileSync } from 'node:fs';
import { TOPICS } from '../data/topics.js';

const images = JSON.parse(readFileSync(new URL('../data/images.json', import.meta.url), 'utf8'));
const errors = [];
const seen = new Set();
const err = (t, m) => errors.push(`${t.id}: ${m}`);

for (const t of TOPICS) {
  if (seen.has(t.id)) err(t, 'duplicate id'); seen.add(t.id);
  if (!t.title || !t.lesson || !t.intro) err(t, 'missing title/intro/lesson');
  if (t.quiz.length < 5) err(t, `only ${t.quiz.length} quiz questions`);
  t.quiz.forEach((q, i) => {
    if (!(q.a >= 0 && q.a < q.o.length)) err(t, `quiz ${i}: bad answer index`);
    if (new Set(q.o).size !== q.o.length) err(t, `quiz ${i}: duplicate options`);
    else if (new Set(q.o.map((x) => x.toLowerCase())).size !== q.o.length) err(t, `quiz ${i}: options differ only by case (${q.o.join(' / ')})`);
    if (q.o.length < 2) err(t, `quiz ${i}: fewer than 2 options`);
  });
  (t.images || []).forEach((i) => { if (!images[i.id]) err(t, `unknown image ${i.id}`); });
}
const count = {};
TOPICS.forEach((t) => (count[t.level] = (count[t.level] || 0) + 1));
console.log(TOPICS.length, 'topics', count);
if (errors.length) { console.log(errors.slice(0, 40).join('\n')); console.log(`${errors.length} problems`); process.exit(1); }
console.log('OK');
