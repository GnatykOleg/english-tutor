import { LEVELS } from '../../data/levels.js';
import { topicsByLevel } from '../../data/topics.js';
import { setLevel, resetProgress } from '../storage.js';
import { barChart } from '../charts.js';
import { esc, $, $$ } from '../util.js';

const PASS = 0.7;
const pct = (p) => (p ? Math.round((p.best / p.total) * 100) : 0);

export const levelStats = (user, levelId) => {
  const topics = topicsByLevel(levelId);
  const done = topics.filter((t) => user.progress[t.id] && user.progress[t.id].best / user.progress[t.id].total >= PASS).length;
  const avg = topics.length ? Math.round(topics.reduce((s, t) => s + pct(user.progress[t.id]), 0) / topics.length) : 0;
  return { topics, done, avg };
};

export function renderHome(root, user, rerender) {
  const idx = LEVELS.findIndex((l) => l.id === user.level);
  const level = LEVELS[idx];
  const { topics, done, avg } = levelStats(user, level.id);
  const next = LEVELS[idx + 1];
  const attempts = Object.values(user.progress).reduce((s, p) => s + p.attempts, 0);
  const allDone = done === topics.length;

  root.innerHTML = `
    <section class="card">
      <div class="row spread">
        <div class="row">
          <span class="level-badge" style="background:${level.color};margin:0">${level.id}</span>
          <div><h1 style="margin:0">${level.emoji} ${esc(level.name)}</h1><span class="muted">${esc(level.desc)}</span></div>
        </div>
        <a class="btn ghost small" href="#/levels">Change level</a>
      </div>
      <p style="margin:16px 0 6px"><b>${done} / ${topics.length}</b> topics passed (70%+)</p>
      <div class="bar"><i style="width:${topics.length ? (done / topics.length) * 100 : 0}%"></i></div>
      ${allDone && next ? `<div class="feedback ok" style="margin-top:14px">🎉 You finished ${level.id}! Ready for ${next.id}?
        <button class="btn small" id="up" style="margin-left:8px">Go to ${next.id} →</button></div>` : ''}
      ${allDone && !next ? '<div class="feedback ok" style="margin-top:14px">👑 You completed every level. Amazing work!</div>' : ''}
    </section>

    <h2 style="margin:24px 4px 12px">Topics</h2>
    <div class="grid cols">
      ${topics.map((t) => {
        const p = user.progress[t.id];
        const passed = p && p.best / p.total >= PASS;
        return `
        <a class="card level-card" href="#/topic/${t.id}" style="text-decoration:none">
          <div style="font-size:2.2rem">${t.emoji}</div>
          <h3>${esc(t.title)}</h3>
          <p class="muted">${esc(t.intro)}</p>
          <span class="pill ${passed ? 'done' : ''}">${p ? `${passed ? '✓ ' : ''}Best ${p.best}/${p.total}` : 'Not started'}</span>
        </a>`;
      }).join('')}
    </div>

    <section class="card" style="margin-top:24px">
      <h3>📈 Your progress by level</h3>
      <div class="stats">
        <div class="stat"><b>${attempts}</b>quiz attempts</div>
        <div class="stat"><b>${avg}%</b>average in ${level.id}</div>
        <div class="stat"><b>${Object.keys(user.progress).length}</b>topics tried</div>
      </div>
      ${barChart(LEVELS.map((l) => [l.id, levelStats(user, l.id).avg]), { unit: '%', max: 100, title: 'Average score per level' })}
      <button class="btn ghost small" id="reset">Reset my progress</button>
    </section>`;

  const up = $('#up', root);
  if (up) up.onclick = () => { setLevel(next.id); rerender(); };
  $$('#reset', root).forEach((b) => b.addEventListener('click', () => {
    if (confirm('Reset all your quiz results? This cannot be undone.')) { resetProgress(); rerender(); }
  }));
}
