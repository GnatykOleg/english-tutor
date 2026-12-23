import { currentUser, signOut } from './storage.js';
import { renderLogin } from './views/login.js';
import { renderLevels } from './views/levels.js';
import { renderHome } from './views/home.js';
import { renderReview } from './views/review.js';
import { renderMistakes } from './views/mistakes.js';
import { renderTopic } from './views/topic.js';
import { initSpeech } from './speech.js';
import { currentTheme, toggleTheme } from './theme.js';
import { esc, $ } from './util.js';

const app = document.getElementById('app');

function shell(user) {
  app.innerHTML = `
    <div class="wrap">
      <header class="topbar">
        <a class="brand" href="#/">🎓 English Tutor</a>
        <div class="user"><button class="btn ghost small" id="theme" title="Switch theme" aria-label="Switch theme">${currentTheme() === 'dark' ? '☀️' : '🌙'}</button><span class="name">${esc(user.login)}</span>
          <span class="avatar">${esc(user.login[0].toUpperCase())}</span>
          <button class="btn ghost small" id="out">Sign out</button></div>
      </header>
      <main id="view"></main>
    </div>`;
  $('#theme', app).onclick = (e) => { toggleTheme(); e.currentTarget.textContent = currentTheme() === 'dark' ? '☀️' : '🌙'; };
  $('#out', app).onclick = () => { signOut(); location.hash = '#/'; render(); };
  return $('#view', app);
}

function render() {
  const user = currentUser();
  if (!user) return renderLogin(app, render);

  const [, route = '', arg] = location.hash.split('/');
  const view = shell(user);
  window.scrollTo(0, 0);

  if (!user.level || route === 'levels') {
    return renderLevels(view, user, () => { location.hash = '#/'; render(); });
  }
  if (route === 'mistakes') return renderMistakes(view, user);
  if (route === 'review') return renderReview(view, user);
  if (route === 'topic' && arg) return renderTopic(view, user, arg, render);
  renderHome(view, user, render);
}

initSpeech();
window.addEventListener('hashchange', render);
render();
