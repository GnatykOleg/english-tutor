const KEY = 'english-tutor:theme';

export const currentTheme = () => document.documentElement.dataset.theme || 'light';

export function applyTheme(t) {
  document.documentElement.dataset.theme = t;
  try { localStorage.setItem(KEY, t); } catch { /* storage unavailable */ }
  document.querySelector('meta[name=theme-color]')?.setAttribute('content', t === 'dark' ? '#1b1a33' : '#6c5ce7');
}

export const toggleTheme = () => applyTheme(currentTheme() === 'dark' ? 'light' : 'dark');
