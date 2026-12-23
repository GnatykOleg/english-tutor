// All app data lives in localStorage under a single versioned key.
const KEY = 'english-tutor:v1';

const empty = () => ({ users: {}, session: null });

function read() {
  try {
    const raw = localStorage.getItem(KEY);
    return raw ? { ...empty(), ...JSON.parse(raw) } : empty();
  } catch {
    return empty();
  }
}

function write(db) {
  localStorage.setItem(KEY, JSON.stringify(db));
}

const norm = (login) => login.trim().toLowerCase();

export function validateLogin(login) {
  const v = login.trim();
  if (v.length < 3) return 'Login must be at least 3 characters.';
  if (v.length > 20) return 'Login must be at most 20 characters.';
  if (!/^[\p{L}\p{N}_.-]+$/u.test(v)) return 'Use letters, numbers, dot, dash or underscore only.';
  return null;
}

export function register(login) {
  const err = validateLogin(login);
  if (err) return { ok: false, error: err };
  const db = read();
  const id = norm(login);
  if (db.users[id]) return { ok: false, error: 'This login is already taken. Try another one or sign in.' };
  db.users[id] = { login: login.trim(), createdAt: Date.now(), level: null, progress: {} };
  db.session = id;
  write(db);
  return { ok: true };
}

export function signIn(login) {
  const db = read();
  const id = norm(login);
  if (!db.users[id]) return { ok: false, error: 'No such login yet. Create it on the "Register" tab.' };
  db.session = id;
  write(db);
  return { ok: true };
}

export function signOut() {
  const db = read();
  db.session = null;
  write(db);
}

export function currentUser() {
  const db = read();
  return db.session ? db.users[db.session] || null : null;
}

function update(fn) {
  const db = read();
  const u = db.session && db.users[db.session];
  if (!u) return null;
  fn(u);
  write(db);
  return u;
}

export function setLevel(level) {
  update((u) => { u.level = level; });
}

export function saveResult(topicId, score, total) {
  update((u) => {
    const p = u.progress[topicId] || { best: 0, attempts: 0, total };
    p.best = Math.max(p.best, score);
    p.total = total;
    p.attempts += 1;
    p.last = score;
    p.at = Date.now();
    u.progress[topicId] = p;
  });
  recordActivity(score * 10);
}

const dayKey = (t = Date.now()) => new Date(t).toISOString().slice(0, 10);

// Records study activity: updates the daily streak and XP.
export function recordActivity(xp = 0) {
  update((u) => {
    const st = u.stats || { streak: 0, best: 0, last: null, xp: 0 };
    const today = dayKey();
    if (st.last !== today) {
      const yesterday = dayKey(Date.now() - 864e5);
      st.streak = st.last === yesterday ? st.streak + 1 : 1;
      st.best = Math.max(st.best || 0, st.streak);
      st.last = today;
    }
    st.xp = (st.xp || 0) + xp;
    u.stats = st;
  });
}

// Mistakes are kept as "topicId|question text" keys; shown again in the mistakes mode.
export function addMistake(topicId, q) {
  update((u) => {
    const key = `${topicId}|${q}`;
    u.mistakes = [...new Set([...(u.mistakes || []), key])];
  });
}

export function clearMistake(topicId, q) {
  update((u) => { u.mistakes = (u.mistakes || []).filter((k) => k !== `${topicId}|${q}`); });
}

export function resetProgress() {
  update((u) => { u.progress = {}; u.mistakes = []; });
}
