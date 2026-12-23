import { topicById } from '../../data/topics.js';
import { addMistake, clearMistake, recordActivity } from '../storage.js';
import { esc, $, $$ } from '../util.js';

// Rebuilds the saved mistakes into questions (skips ones whose topic or question no longer exists).
function load(user) {
  return (user.mistakes || []).map((key) => {
    const cut = key.indexOf('|');
    const tid = key.slice(0, cut);
    const text = key.slice(cut + 1);
    const t = topicById(tid);
    const q = t && t.quiz.find((x) => x.q === text);
    return q ? { ...q, tid, from: t.title } : null;
  }).filter(Boolean);
}

export function renderMistakes(root, user) {
  const qs = load(user).sort(() => Math.random() - 0.5);
  if (!qs.length) {
    root.innerHTML = `
      <div class="crumbs"><a href="#/">← Back to topics</a></div>
      <section class="card"><div class="score">🌟</div>
        <p style="text-align:center">No mistakes to fix. Take a quiz, and any wrong answers will appear here.</p>
        <div class="row" style="justify-content:center"><a class="btn" href="#/review">🎲 Mixed review</a></div></section>`;
    return;
  }
  let i = 0;
  let fixed = 0;
  const show = () => {
    const q = qs[i];
    root.innerHTML = `
      <div class="crumbs"><a href="#/">← Back to topics</a></div>
      <section class="card">
        <div class="row spread"><b>🛠️ Fix mistakes ${i + 1} / ${qs.length}</b><span class="pill">Fixed ${fixed}</span></div>
        <div class="bar" style="margin:10px 0"><i style="width:${(i / qs.length) * 100}%"></i></div>
        <p class="muted" style="margin:0">From: <a href="#/topic/${esc(q.tid)}">${esc(q.from)}</a></p>
        <h3>${esc(q.q)}</h3>
        <div class="opts">${q.o.map((o, k) => `<button class="opt" data-k="${k}">${esc(o)}</button>`).join('')}</div>
        <div id="fb"></div>
      </section>`;
    $$('.opt', root).forEach((b) => b.addEventListener('click', () => answer(+b.dataset.k)));
  };
  const answer = (k) => {
    const q = qs[i];
    const ok = k === q.a;
    if (ok) { fixed++; clearMistake(q.tid, q.q); } else addMistake(q.tid, q.q);
    $$('.opt', root).forEach((b) => {
      b.disabled = true;
      if (+b.dataset.k === q.a) b.classList.add('right');
      else if (+b.dataset.k === k) b.classList.add('wrong');
    });
    const last = i === qs.length - 1;
    $('#fb', root).innerHTML = `
      <div class="feedback ${ok ? 'ok' : 'no'}">${ok ? '✅ Fixed! It is removed from your list. ' : '❌ Still tricky — it stays in your list. '}${esc(q.e)}</div>
      <button class="btn" id="next">${last ? 'See result' : 'Next →'}</button>`;
    $('#next', root).onclick = () => { if (last) finish(); else { i++; show(); } };
  };
  const finish = () => {
    recordActivity(fixed * 5);
    const left = qs.length - fixed;
    root.innerHTML = `
      <section class="card">
        <div class="score">${left ? '💪' : '🏆'} ${fixed}/${qs.length}</div>
        <p style="text-align:center" class="muted">${left ? `${left} still to fix — try again.` : 'All mistakes fixed!'} +${fixed * 5} XP</p>
        <div class="row" style="justify-content:center">
          ${left ? '<button class="btn" id="again">Try again</button>' : ''}
          <a class="btn ghost" href="#/">Back to topics</a>
        </div>
      </section>`;
    const again = $('#again', root);
    if (again) again.onclick = () => location.reload();
  };
  show();
}
