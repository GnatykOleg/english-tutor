import { esc, $, $$ } from './util.js';

const norm = (s) => s.toLowerCase().replace(/[’']/g, "'").replace(/[.,!?;]/g, '').replace(/\s+/g, ' ').trim();
const shuffle = (arr) => {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
};
const LABEL = { type: '✍️ Fill in the gap', order: '🧱 Build the sentence', match: '🔗 Match the pairs' };

function typeEx(el, ex, done) {
  el.innerHTML = `<p>${esc(ex.q)}</p>
    <div class="row"><input type="text" class="ans" autocomplete="off" placeholder="Type your answer" style="max-width:280px" />
    <button class="btn small chk">Check</button></div><div class="fb"></div>`;
  const input = $('.ans', el);
  const check = () => {
    const ok = ex.a.some((x) => norm(x) === norm(input.value));
    $('.fb', el).innerHTML = ok
      ? '<div class="feedback ok">✅ Correct!</div>'
      : `<div class="feedback no">❌ Try again. Hint: it starts with “${esc(ex.a[0][0])}”.</div>`;
    if (ok) { input.disabled = true; done(); }
  };
  $('.chk', el).onclick = check;
  input.addEventListener('keydown', (e) => { if (e.key === 'Enter') check(); });
}

function orderEx(el, ex, done) {
  let pool = shuffle(ex.words.map((w, i) => ({ w, i })));
  let line = [];
  const draw = () => {
    el.innerHTML = `
      <div class="chips line" style="min-height:52px">${line.map((c) => `<button class="chip" data-i="${c.i}" data-from="line">${esc(c.w)}</button>`).join('') || '<span class="muted">Tap the words in the right order</span>'}</div>
      <div class="chips">${pool.map((c) => `<button class="chip" data-i="${c.i}" data-from="pool">${esc(c.w)}</button>`).join('')}</div>
      <div class="row" style="margin-top:10px"><button class="btn small chk">Check</button><button class="btn small ghost rst">Reset</button></div><div class="fb"></div>`;
    $$('.chip', el).forEach((b) => b.addEventListener('click', () => {
      const i = +b.dataset.i;
      if (b.dataset.from === 'pool') { const c = pool.find((x) => x.i === i); pool = pool.filter((x) => x.i !== i); line.push(c); }
      else { const c = line.find((x) => x.i === i); line = line.filter((x) => x.i !== i); pool.push(c); }
      draw();
    }));
    $('.rst', el).onclick = () => { pool = shuffle(ex.words.map((w, i) => ({ w, i }))); line = []; draw(); };
    $('.chk', el).onclick = () => {
      const ok = norm(line.map((c) => c.w).join(' ')) === norm(ex.a);
      $('.fb', el).innerHTML = ok ? '<div class="feedback ok">✅ Perfect sentence!</div>' : '<div class="feedback no">❌ Not yet — check the word order.</div>';
      if (ok) { $$('.chip', el).forEach((b) => (b.disabled = true)); done(); }
    };
  };
  draw();
}

function matchEx(el, ex, done) {
  // Compare by text so pairs that share the same right side (e.g. I/he → was) all work.
  const left = ex.pairs.map((p, i) => ({ t: p[0], v: p[1], i }));
  const right = shuffle(ex.pairs.map((p, i) => ({ t: p[1], v: p[1], i })));
  let sel = null;
  let solved = 0;
  el.innerHTML = `<div class="match"><div>${left.map((l) => `<button class="opt m" data-side="l" data-i="${l.i}" data-v="${esc(l.v)}">${esc(l.t)}</button>`).join('')}</div>
    <div>${right.map((r) => `<button class="opt m" data-side="r" data-i="${r.i}" data-v="${esc(r.v)}">${esc(r.t)}</button>`).join('')}</div></div><div class="fb"></div>`;
  $$('.m', el).forEach((b) => b.addEventListener('click', () => {
    if (b.disabled) return;
    if (!sel || sel.dataset.side === b.dataset.side) {
      $$('.m.sel', el).forEach((x) => x.classList.remove('sel'));
      sel = b; b.classList.add('sel'); return;
    }
    if (sel.dataset.v === b.dataset.v) {
      [sel, b].forEach((x) => { x.classList.remove('sel'); x.classList.add('right'); x.disabled = true; });
      sel = null;
      if (++solved === ex.pairs.length) { $('.fb', el).innerHTML = '<div class="feedback ok">✅ All matched!</div>'; done(); }
    } else {
      b.classList.add('wrong');
      setTimeout(() => b.classList.remove('wrong'), 500);
    }
  }));
}

const RUN = { type: typeEx, order: orderEx, match: matchEx };

export function renderPractice(host, exercises) {
  let ok = 0;
  const total = exercises.length;
  host.innerHTML = `
    <div class="row spread"><h2 style="margin:0">🎮 Practice</h2><span class="pill" id="pc">0 / ${total} done</span></div>
    <p class="muted">Not graded — just play and learn.</p>
    ${exercises.map((e, i) => `<div class="ex-card" data-i="${i}"><b>${LABEL[e.t]}</b><div class="body" style="margin-top:8px"></div></div>`).join('')}`;
  exercises.forEach((ex, i) => {
    RUN[ex.t]($(`.ex-card[data-i="${i}"] .body`, host), ex, () => {
      $(`.ex-card[data-i="${i}"]`, host).classList.add('solved');
      $('#pc', host).textContent = `${++ok} / ${total} done${ok === total ? ' 🎉' : ''}`;
    });
  });
}
