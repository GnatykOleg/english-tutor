import { currentUser, signOut } from './storage.js';
import { renderLogin } from './views/login.js';
import { renderLevels } from './views/levels.js';
import { renderHome } from './views/home.js';
import { renderReview } from './views/review.js';
import { renderTopic } from './views/topic.js';
import { esc, $ } from './util.js';

const app = document.getElementById('app');

function shell(user) {
  app.innerHTML = `
    <div class="wrap">
      <header class="topbar">
        <a class="brand" href="#/">🎓 English Tutor</a>
        <div class="user"><span class="name">${esc(user.login)}</span>
          <span class="avatar">${esc(user.login[0].toUpperCase())}</span>
          <button class="btn ghost small" id="out">Sign out</button></div>
      </header>
      <main id="view"></main>
    </div>`;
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
  if (route === 'review') return renderReview(view, user);
  if (route === 'topic' && arg) return renderTopic(view, user, arg, render);
  renderHome(view, user, render);
}

window.addEventListener('hashchange', render);
render();
