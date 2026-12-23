import { register, signIn } from '../storage.js';
import { $, $$ } from '../util.js';

export function renderLogin(root, onDone) {
  let mode = 'signin';
  const draw = () => {
    root.innerHTML = `
      <div class="wrap">
        <div class="hero">
          <div class="emoji">🎓</div>
          <h1>English Tutor</h1>
          <p class="muted">Friendly lessons, pictures and quizzes from A1 to C2. Your progress stays in this browser.</p>
          <div class="card" style="text-align:left">
            <div class="tabs" role="tablist">
              <button type="button" data-mode="signin" class="${mode === 'signin' ? 'on' : ''}">Sign in</button>
              <button type="button" data-mode="register" class="${mode === 'register' ? 'on' : ''}">Register</button>
            </div>
            <form id="f" novalidate>
              <label for="login"><b>${mode === 'signin' ? 'Your login' : 'Choose a login'}</b></label>
              <input id="login" type="text" autocomplete="username" maxlength="20" placeholder="e.g. oleg_2026" autofocus />
              <div class="error" id="err" role="alert"></div>
              <button class="btn" style="width:100%">${mode === 'signin' ? 'Let’s learn →' : 'Create my login →'}</button>
            </form>
          </div>
        </div>
      </div>`;
    $$('.tabs button', root).forEach((b) => b.addEventListener('click', () => { mode = b.dataset.mode; draw(); }));
    $('#f', root).addEventListener('submit', (e) => {
      e.preventDefault();
      const value = $('#login', root).value;
      const res = mode === 'signin' ? signIn(value) : register(value);
      if (res.ok) onDone();
      else $('#err', root).textContent = res.error;
    });
  };
  draw();
}
