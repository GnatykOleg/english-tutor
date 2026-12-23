import { currentUser, signOut } from './storage.js';
import { renderLogin } from './views/login.js';
import { esc } from './util.js';

const app = document.getElementById('app');

function render() {
  const user = currentUser();
  if (!user) return renderLogin(app, render);
  app.innerHTML = `<div class="wrap"><div class="card">Hello, ${esc(user.login)}! <button class="btn small ghost" id="out">Sign out</button></div></div>`;
  document.getElementById('out').onclick = () => { signOut(); render(); };
}

render();
