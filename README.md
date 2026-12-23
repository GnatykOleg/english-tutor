# 🎓 English Tutor

A friendly, dependency-free web app for learning English from **A1 to C2**.
Live: **https://gnatykoleg.github.io/english-tutor/**

## Features

- **Login** saved in `localStorage` — registration rejects a login that already exists (case-insensitive).
- **Level picker** (A1 → A2 → B1 → B2 → C1 → C2); a "level up" prompt appears when all topics of a level are passed.
- **437 topics**: about 100 each for A1, A2, B1 and B2 (vocabulary and grammar), 12 each for C1 and C2, with a short lesson, quiz, interactive practice and links.
- **Mistakes mode**: wrong quiz answers are saved and can be re-practised until fixed.
- **Flashcards** on every vocabulary topic, a **mixed review** quiz (10 random questions from your level), a daily **streak** and **XP**.
- **Listen** buttons (🔊) on every word via the browser's speech synthesis, and a 🌙/☀️ **dark theme** (follows the system setting, remembered in localStorage).
- Extra pictures for concrete vocabulary topics, found by `scripts/auto-images.mjs` (Wikimedia Commons, author and licence shown under each photo).
- **Interactive practice** in every topic: fill the gap, build the sentence, match the pairs (ungraded).
- **Wordwall links** per topic (community games by keyword; Wordwall blocks bots, so links follow its public URL pattern and are not auto-checked).
- **Pictures from Wikimedia Commons** — every image shows author, license and a link to its source page.
- **Charts** drawn as inline SVG; each one cites its source and license.
- **Progress** (best score, attempts, average per level) stored per login in the browser.

## Data & privacy

Everything lives in your browser under the `localStorage` key `english-tutor:v1`. There is no server and no password — the login is only a local profile name.

## Run locally

No build step. Serve the folder with any static server (ES modules need `http://`):

```bash
python3 -m http.server 8000
# open http://localhost:8000
```

## Project layout

```
index.html            app shell
css/styles.css        design system
js/main.js            hash router (#/, #/levels, #/topic/<id>)
js/storage.js         users, session, progress (localStorage)
js/charts.js          SVG bar and timeline charts
js/views/             login, levels, home, topic (+ quiz)
data/levels.js        CEFR levels
data/topics.js        first 12 topics: lessons, quizzes, chart data, links
data/topics-extra.js  18 more topics (with their own practice and Wordwall keywords)
data/topics-more.js   18 more topics (same shape)
data/topics-batch4.js 24 more topics (same shape)
data/practice.js      practice exercises for the first 12 topics
data/wordwall.js      Wordwall keywords and link builder
js/practice.js        interactive exercise engine
data/images.json      generated image metadata (author, license)
scripts/fetch-images.mjs   refreshes data/images.json from Wikimedia Commons
.github/workflows/pages.yml  GitHub Pages deployment
```

## Adding content

1. Add a topic object to `data/topics.js` (see existing ones for the shape).
2. For a new picture, add `id: 'File name.jpg'` to `FILES` in `scripts/fetch-images.mjs` and run `node scripts/fetch-images.mjs`.
3. Always cite the source and license of any chart data and check that outbound links work.

## Deployment

Pushing to `main` runs the **Deploy to GitHub Pages** workflow. Pages is configured with *Source: GitHub Actions*.

## Credits & licenses

- Code: [MIT](LICENSE).
- Pictures: [Wikimedia Commons](https://commons.wikimedia.org/) under the licenses shown beside each image (CC BY, CC BY-SA, CC0, public domain).
- Letter frequency and language speaker data: [Wikipedia](https://en.wikipedia.org/) (CC BY-SA 4.0). Speaker numbers are rounded approximations.
- "Adverbs of frequency" and "conditionals" charts are teaching guides, not statistics.
- More practice: [BBC Learning English](https://www.bbc.co.uk/learningenglish), [Cambridge English](https://www.cambridgeenglish.org/learning-english/), [EF](https://www.ef.com/wwen/english-resources/english-grammar/), [Perfect English Grammar](https://www.perfect-english-grammar.com/).

## Generated topics

`data/builder.js` turns compact definitions into full topics (lesson, 6-question quiz, practice, links):

- `V(emoji, title, intro, [[word, meaning, example], …])` — vocabulary topic
- `G(emoji, title, intro, ruleHtml, options, [[sentence with ___, answer], …])` — grammar topic

Levels live in `data/gen/<level>v.js` (vocabulary) and `data/gen/<level>g.js` (grammar).
Run `node scripts/validate.mjs` after editing content: it checks quiz answers, duplicate ids and image ids.
