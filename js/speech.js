// Text-to-speech through the browser Web Speech API (no network, no keys).
export const canSpeak = () => 'speechSynthesis' in window;

export function speak(text) {
  if (!canSpeak()) return;
  const u = new SpeechSynthesisUtterance(text);
  u.lang = 'en-GB';
  u.rate = 0.9;
  const voice = speechSynthesis.getVoices().find((v) => v.lang.startsWith('en'));
  if (voice) u.voice = voice;
  speechSynthesis.cancel();
  speechSynthesis.speak(u);
}

// One delegated listener: any element with data-say speaks its value.
export function initSpeech() {
  document.addEventListener('click', (e) => {
    const el = e.target.closest('[data-say]');
    if (!el) return;
    e.stopPropagation();
    speak(el.dataset.say);
  }, true);
}
