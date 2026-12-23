import { LEVELS } from '../../data/levels.js';
import { topicsByLevel } from '../../data/topics.js';
import { setLevel } from '../storage.js';
import { esc, $$ } from '../util.js';

export function renderLevels(root, user, onDone) {
  root.innerHTML = `
    <section class="card">
      <h1>${user.level ? 'Change your level' : `Welcome, ${esc(user.login)}! 👋`}</h1>
      <p class="muted">Pick the level that feels right. Not sure? Start lower — it is more fun to win!
        You can always change it later (A1 → A2 → B1 …).</p>
    </section>
    <div class="grid cols" style="margin-top:16px">
      ${LEVELS.map((l) => `
        <button class="card level-card ${user.level === l.id ? 'current' : ''}" data-level="${l.id}">
          <span class="level-badge" style="background:${l.color}">${l.id}</span>
          <h3>${l.emoji} ${esc(l.name)}</h3>
          <p class="muted">${esc(l.desc)}</p>
          <span class="pill">${topicsByLevel(l.id).length} topics</span>
        </button>`).join('')}
    </div>`;
  $$('.level-card', root).forEach((b) =>
    b.addEventListener('click', () => { setLevel(b.dataset.level); onDone(); }));
}
