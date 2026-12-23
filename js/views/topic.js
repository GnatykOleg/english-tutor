import { topicById } from '../../data/topics.js';
import { saveResult, addMistake, clearMistake } from '../storage.js';
import { renderChart } from '../charts.js';
import { renderPractice } from '../practice.js';
import { PRACTICE } from '../../data/practice.js';
import { wordwallLinks } from '../../data/wordwall.js';
import { esc, $, $$ } from '../util.js';

let IMAGES = null;
async function images() {
  if (!IMAGES) IMAGES = await (await fetch(new URL('../../data/images.json', import.meta.url))).json();
  return IMAGES;
}

const licenseLink = (img) =>
  img.licenseUrl ? `<a href="${esc(img.licenseUrl)}" target="_blank" rel="noopener">${esc(img.license)}</a>` : esc(img.license);

function renderFlashcards(host, words) {
  let deck = [...words];
  let known = 0;
  const show = () => {
    if (!deck.length) {
      host.innerHTML = `<h2>🃏 Flashcards</h2><div class="feedback ok">All ${words.length} cards done — you knew ${known} at first sight.</div>
        <button class="btn small" id="fc-again" style="margin-top:12px">Restart</button>`;
      $('#fc-again', host).onclick = () => { deck = [...words]; known = 0; show(); };
      return;
    }
    const [w, m, ex] = deck[0];
    host.innerHTML = `
      <div class="row spread"><h2 style="margin:0">🃏 Flashcards</h2><span class="muted">${deck.length} left</span></div>
      <button type="button" class="flash" id="flip"><span class="fw">${esc(w)}</span><span class="fh">Tap to flip</span></button>
      <div style="text-align:center;margin-top:8px"><button type="button" class="say" data-say="${esc(w)}">🔊 Listen</button></div>
      <div class="row" id="fc-btns" style="justify-content:center;margin-top:12px;visibility:hidden">
        <button class="btn ghost small" id="fc-no">🔁 Again</button>
        <button class="btn small" id="fc-yes">✅ I know it</button></div>`;
    const flip = $('#flip', host);
    flip.onclick = () => {
      flip.classList.add('back');
      flip.innerHTML = `<span class="fw">${esc(m)}</span><span class="fh">${esc(ex)}</span>`;
      $('#fc-btns', host).style.visibility = 'visible';
    };
    $('#fc-yes', host).onclick = () => { if (!seen.has(w)) known++; deck.shift(); show(); };
    $('#fc-no', host).onclick = () => { seen.add(w); deck.push(deck.shift()); show(); };
  };
  const seen = new Set();
  show();
}

export async function renderTopic(root, user, topicId, rerender) {
  const topic = topicById(topicId);
  if (!topic) { location.hash = '#/'; return; }
  let imgs = {};
  try { imgs = await images(); } catch { /* offline: lesson still works without pictures */ }

  const used = topic.images.map((i) => ({ ...imgs[i.id], caption: i.caption })).filter((i) => i.src);
  const prev = user.progress[topic.id];
  const practice = topic.practice || PRACTICE[topic.id];

  root.innerHTML = `
    <div class="crumbs"><a href="#/">← Back to ${esc(topic.level)} topics</a></div>
    <section class="card lesson">
      <span class="pill">${esc(topic.level)}</span>
      <h1>${topic.emoji} ${esc(topic.title)}</h1>
      ${topic.lesson}
      ${used.length ? `<div class="gallery">${used.map((i) => `
        <figure>
          <img src="${esc(i.src)}" alt="${esc(i.caption)}" loading="lazy" referrerpolicy="no-referrer" />
          <figcaption><b>${esc(i.caption)}</b><br/>
            <a href="${esc(i.page)}" target="_blank" rel="noopener">Photo</a> by ${esc(i.author)} · ${licenseLink(i)} · Wikimedia Commons</figcaption>
        </figure>`).join('')}</div>` : ''}
    </section>
    ${renderChart(topic.chart)}
    ${topic.words ? '<section class="card" style="margin-top:16px" id="cards"></section>' : ''}
    ${practice ? '<section class="card" style="margin-top:16px" id="practice"></section>' : ''}
    <section class="card" style="margin-top:16px" id="quiz"></section>
    <section class="card sources" style="margin-top:16px">
      <h3>🔗 Practice more</h3>
      <ul>${[...wordwallLinks(topic.id, topic.ww), ...topic.links].map((l) => `<li><a href="${esc(l.url)}" target="_blank" rel="noopener">${esc(l.title)}</a> — ${esc(l.note)}</li>`).join('')}</ul>
    </section>`;

  if (topic.words) renderFlashcards($('#cards', root), topic.words);
  if (practice) renderPractice($('#practice', root), practice);
  const box = $('#quiz', root);
  const startScreen = () => {
    box.innerHTML = `
      <h2>📝 Quick quiz</h2>
      <p class="muted">${topic.quiz.length} questions. Score 70% or more to pass this topic.
        ${prev ? `Your best: <b>${prev.best}/${prev.total}</b>.` : ''}</p>
      <button class="btn" id="start">Start quiz</button>`;
    $('#start', box).onclick = () => runQuiz();
  };

  function runQuiz() {
    let i = 0;
    let score = 0;
    const show = () => {
      const q = topic.quiz[i];
      box.innerHTML = `
        <div class="row spread"><b>Question ${i + 1} / ${topic.quiz.length}</b><span class="pill">Score ${score}</span></div>
        <div class="bar" style="margin:10px 0"><i style="width:${(i / topic.quiz.length) * 100}%"></i></div>
        <h3>${esc(q.q)}</h3>
        <div class="opts">${q.o.map((o, k) => `<button class="opt" data-k="${k}">${esc(o)}</button>`).join('')}</div>
        <div id="fb"></div>`;
      $$('.opt', box).forEach((b) => b.addEventListener('click', () => answer(+b.dataset.k)));
    };
    const answer = (k) => {
      const q = topic.quiz[i];
      const ok = k === q.a;
      if (ok) { score++; clearMistake(topic.id, q.q); } else addMistake(topic.id, q.q);
      $$('.opt', box).forEach((b) => {
        b.disabled = true;
        if (+b.dataset.k === q.a) b.classList.add('right');
        else if (+b.dataset.k === k) b.classList.add('wrong');
      });
      const last = i === topic.quiz.length - 1;
      $('#fb', box).innerHTML = `
        <div class="feedback ${ok ? 'ok' : 'no'}">${ok ? '✅ Correct! ' : '❌ Not quite. '}${esc(q.e)}</div>
        <button class="btn" id="next">${last ? 'See result' : 'Next →'}</button>`;
      $('#next', box).onclick = () => { if (last) finish(); else { i++; show(); } };
    };
    const finish = () => {
      saveResult(topic.id, score, topic.quiz.length);
      const p = score / topic.quiz.length;
      box.innerHTML = `
        <div class="score">${p >= 1 ? '🏆' : p >= 0.7 ? '🎉' : '💪'} ${score}/${topic.quiz.length}</div>
        <p style="text-align:center" class="muted">${p >= 0.7 ? 'Topic passed! Great job.' : 'Almost there — re-read the lesson and try again.'}</p>
        <div class="row" style="justify-content:center">
          <button class="btn" id="again">Try again</button>
          <a class="btn ghost" href="#/">Back to topics</a>
        </div>`;
      $('#again', box).onclick = () => runQuiz();
    };
    show();
  }

  startScreen();
}
