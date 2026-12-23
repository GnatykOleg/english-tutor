import { topicsByLevel } from '../../data/topics.js';
import { recordActivity, addMistake, clearMistake } from '../storage.js';
import { esc, $, $$ } from '../util.js';

const SIZE = 10;

function pick(user) {
  const topics = topicsByLevel(user.level);
  const tried = topics.filter((t) => user.progress[t.id]);
  const pool = (tried.length >= 3 ? tried : topics).flatMap((t) => t.quiz.map((q) => ({ ...q, from: t.title, tid: t.id })));
  const out = [];
  while (out.length < SIZE && pool.length) out.push(pool.splice(Math.floor(Math.random() * pool.length), 1)[0]);
  return out;
}

export function renderReview(root, user) {
  const qs = pick(user);
  let i = 0;
  let score = 0;
  const show = () => {
    const q = qs[i];
    root.innerHTML = `
      <div class="crumbs"><a href="#/">← Back to topics</a></div>
      <section class="card">
        <div class="row spread"><b>🎲 Mixed review ${i + 1} / ${qs.length}</b><span class="pill">Score ${score}</span></div>
        <div class="bar" style="margin:10px 0"><i style="width:${(i / qs.length) * 100}%"></i></div>
        <p class="muted" style="margin:0">From: ${esc(q.from)}</p>
        <h3>${esc(q.q)}</h3>
        <div class="opts">${q.o.map((o, k) => `<button class="opt" data-k="${k}">${esc(o)}</button>`).join('')}</div>
        <div id="fb"></div>
      </section>`;
    $$('.opt', root).forEach((b) => b.addEventListener('click', () => answer(+b.dataset.k)));
  };
  const answer = (k) => {
    const q = qs[i];
    const ok = k === q.a;
    if (ok) { score++; clearMistake(q.tid, q.q); } else addMistake(q.tid, q.q);
    $$('.opt', root).forEach((b) => {
      b.disabled = true;
      if (+b.dataset.k === q.a) b.classList.add('right');
      else if (+b.dataset.k === k) b.classList.add('wrong');
    });
    const last = i === qs.length - 1;
    $('#fb', root).innerHTML = `
      <div class="feedback ${ok ? 'ok' : 'no'}">${ok ? '✅ Correct! ' : '❌ Not quite. '}${esc(q.e)}</div>
      <button class="btn" id="next">${last ? 'See result' : 'Next →'}</button>`;
    $('#next', root).onclick = () => { if (last) finish(); else { i++; show(); } };
  };
  const finish = () => {
    recordActivity(score * 5);
    root.innerHTML = `
      <section class="card">
        <div class="score">${score >= 9 ? '🏆' : score >= 7 ? '🎉' : '💪'} ${score}/${qs.length}</div>
        <p style="text-align:center" class="muted">+${score * 5} XP</p>
        <div class="row" style="justify-content:center">
          <a class="btn" href="#/review" id="again">New review</a>
          <a class="btn ghost" href="#/">Back to topics</a>
        </div>
      </section>`;
    $('#again', root).onclick = () => setTimeout(() => location.reload(), 0);
  };
  show();
}
