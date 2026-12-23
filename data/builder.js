// Turns compact topic definitions into full topics (lesson, quiz, practice, links).
//   vocabulary: V(emoji, title, intro, [[word, meaning, example sentence containing the word], ...], images?)
//   grammar:    G(emoji, title, intro, ruleHtml, options, [[sentence with ___, answer], ...], images?)

const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);
const slug = (s) => s.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');

function rng(seed) {
  let h = 1779033703 ^ seed.length;
  for (let i = 0; i < seed.length; i++) { h = Math.imul(h ^ seed.charCodeAt(i), 3432918353); h = (h << 13) | (h >>> 19); }
  let a = h >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}
const shuffled = (arr, r) => {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(r() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; }
  return a;
};

const LINKS = {
  base: [
    { title: 'BBC Learning English', url: 'https://www.bbc.co.uk/learningenglish', note: 'Free lessons, videos and quizzes.' },
    { title: 'EF English grammar guides', url: 'https://www.ef.com/wwen/english-resources/english-grammar/', note: 'Short grammar explanations with examples.' },
  ],
  A1: [], A2: [],
  B1: [{ title: 'BBC Learning English — intermediate course', url: 'https://www.bbc.co.uk/learningenglish/english/course/intermediate', note: 'Intermediate units.' }],
  B2: [{ title: 'BBC Learning English — upper-intermediate course', url: 'https://www.bbc.co.uk/learningenglish/english/course/upper-intermediate', note: 'Upper-intermediate units.' }],
};

const gap = (sentence, word) => {
  const re = new RegExp(`(^|[^\\p{L}])(${word.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')})(?=$|[^\\p{L}])`, 'iu');
  const m = re.exec(sentence);
  return m ? sentence.slice(0, m.index + m[1].length) + '___' + sentence.slice(m.index + m[1].length + m[2].length) : null;
};

function pickOptions(answer, pool, r, n = 4) {
  const others = shuffled([...new Set(pool.filter((x) => x !== answer))], r).slice(0, n - 1);
  const opts = shuffled([answer, ...others], r);
  return { o: opts, a: opts.indexOf(answer) };
}

export function makeLevel(level) {
  const lv = level.toLowerCase();

  const V = (emoji, title, intro, words, images = []) => {
    const id = `${lv}-v-${slug(title)}`;
    const r = rng(id);
    const usable = words.filter((w) => gap(w[2], w[0]));
    if (usable.length < 7) {
      const bad = words.filter((w) => !gap(w[2], w[0])).map((w) => w[0]);
      console.warn(`[builder] ${id}: example does not contain the word: ${bad.join(', ')}`);
    }
    const order = shuffled(usable, r);
    const quiz = order.slice(0, 6).map(([w, m, ex], k) => {
      if (k % 2 === 0) {
        const { o, a } = pickOptions(m, usable.map((x) => x[1]), r);
        return { q: `What does “${w}” mean?`, o, a, e: `“${w}” — ${m}. Example: ${ex}` };
      }
      const { o, a } = pickOptions(w, usable.map((x) => x[0]), r);
      return { q: `Complete: ${gap(ex, w)}`, o, a, e: `“${w}” — ${m}. ${ex}` };
    });
    const short = order.filter((x) => x[2].split(' ').length <= 8);
    const practice = [
      { t: 'match', pairs: order.slice(0, 4).map(([w, m]) => [w, m]) },
      { t: 'type', q: `Fill the gap: ${gap(order[4][2], order[4][0])}`, a: [order[4][0]] },
      short.length ? { t: 'order', words: short[0][2].replace(/[.!?]$/, '').split(' '), a: short[0][2].replace(/[.!?]$/, '') } : null,
    ].filter(Boolean);
    return {
      id, level, kind: 'vocab', emoji, title, intro, images, words: usable,
      lesson: `<ul class="vocab">${words.map(([w, m, ex]) => `<li><button type="button" class="say" data-say="${esc(w)}" aria-label="Listen">🔊</button> <b>${esc(w)}</b> — ${esc(m)}<br/><span class="ex">${esc(ex)}</span></li>`).join('')}</ul>`,
      quiz, practice, ww: [slug(title)], links: LINKS.base.concat(LINKS[level]),
    };
  };

  const G = (emoji, title, intro, rule, options, items, images = []) => {
    const id = `${lv}-g-${slug(title)}`;
    const r = rng(id);
    const order = shuffled(items, r);
    const full = (s, a) => s.replace('___', a);
    const quiz = order.slice(0, 6).map(([s, a]) => {
      const { o, a: ai } = pickOptions(a, [...options, ...items.map((x) => x[1])], r);
      return { q: s, o, a: ai, e: `Correct: ${full(s, a)}` };
    });
    const orderItem = order.find((x) => full(x[0], x[1]).split(' ').length <= 9) || order[0];
    const sentence = full(orderItem[0], orderItem[1]).replace(/[.!?]$/, '');
    const practice = [
      { t: 'type', q: order[6 % order.length][0] + ' (type the missing word)', a: [order[6 % order.length][1]] },
      { t: 'type', q: order[7 % order.length][0] + ' (type the missing word)', a: [order[7 % order.length][1]] },
      { t: 'order', words: sentence.split(' '), a: sentence },
    ];
    return {
      id, level, kind: 'grammar', emoji, title, intro, images,
      lesson: `${rule}<p>${items.slice(0, 3).map(([s, a]) => `<span class="ex">${esc(full(s, a))}</span>`).join(' ')}</p>`,
      quiz, practice, ww: [slug(title)], links: LINKS.base.concat(LINKS[level]),
    };
  };

  return { V, G };
}
