// Topics: lesson text, pictures (ids from images.json), optional chart, quiz and external links.
// Chart sources are listed in `chart.source`. External links were checked to be reachable.

const BBC = { title: 'BBC Learning English', url: 'https://www.bbc.co.uk/learningenglish' };
const CAMBRIDGE = { title: 'Cambridge English — free learning resources', url: 'https://www.cambridgeenglish.org/learning-english/' };
const EF = { title: 'EF English grammar guides', url: 'https://www.ef.com/wwen/english-resources/english-grammar/' };

import { EXTRA } from './topics-extra.js';
import { MORE } from './topics-more.js';
import { BATCH4 } from './topics-batch4.js';
import { A1V } from './gen/a1v.js';
import { A1G } from './gen/a1g.js';
import { A2V } from './gen/a2v.js';
import { A2G } from './gen/a2g.js';
import { B1V } from './gen/b1v.js';
import { B1G } from './gen/b1g.js';
import { B2V } from './gen/b2v.js';
import { B2G } from './gen/b2g.js';
import { AUTO_IMAGES } from './auto-images.js';

const BASE = [
  // ───────────── A1 ─────────────
  {
    id: 'a1-food-animals', level: 'A1', emoji: '🍎', title: 'Food & animals',
    intro: 'Learn first nouns and when to say a or an.',
    lesson: `
      <p>Use <b>a</b> before a consonant sound and <b>an</b> before a vowel sound.</p>
      <p><span class="ex">a cat</span> <span class="ex">a dog</span> <span class="ex">an apple</span> <span class="ex">a banana</span></p>
      <div class="tip">Use <b>this</b> for one thing near you and <b>these</b> for many: “This is a pizza. These are apples.”</div>
      <p>Useful phrases: <i>I like coffee. I don’t like pizza. Do you like cats?</i></p>`,
    images: [
      { id: 'apple', caption: 'an apple' }, { id: 'banana', caption: 'a banana' },
      { id: 'pizza', caption: 'a pizza' }, { id: 'coffee', caption: 'a cup of coffee' },
      { id: 'cat', caption: 'a cat' }, { id: 'dog', caption: 'a dog' },
    ],
    chart: {
      type: 'bar', title: 'Letter frequency in English text (%)', unit: '%',
      note: 'The letter E is the most common letter in English words.',
      data: [['E', 12.7], ['T', 9.1], ['A', 8.2], ['O', 7.5], ['I', 7.0], ['N', 6.7], ['S', 6.3], ['H', 6.1]],
      source: { text: 'Wikipedia: Letter frequency', url: 'https://en.wikipedia.org/wiki/Letter_frequency', license: 'CC BY-SA 4.0' },
    },
    quiz: [
      { q: 'This is ___ apple.', o: ['a', 'an', 'the', '—'], a: 1, e: '“Apple” starts with a vowel sound, so we use “an”.' },
      { q: 'She has ___ cat.', o: ['an', 'a', 'two', 'some'], a: 1, e: '“Cat” starts with a consonant sound → “a”.' },
      { q: 'Choose the correct plural: one apple, two ___.', o: ['apple', 'apples', 'apples’', 'appless'], a: 1, e: 'Add -s to make most plurals.' },
      { q: '___ do you like pizza? — Yes, I do.', o: ['Does', 'Are', 'Do', 'Is'], a: 2, e: 'With “you” we use “Do”.' },
      { q: 'I ___ like coffee. I prefer tea.', o: ['don’t', 'doesn’t', 'not', 'am not'], a: 0, e: '“I don’t like …” is the negative form.' },
      { q: 'Look at the dogs! ___ are big.', o: ['This', 'These', 'It', 'That is'], a: 1, e: '“These” is the plural of “this”.' },
    ],
    links: [
      { ...BBC, note: 'Free lessons, videos and quizzes for beginners.' },
      { title: 'Wikimedia Commons (source of pictures)', url: 'https://commons.wikimedia.org/', note: 'Free media with clear licenses.' },
    ],
  },
  {
    id: 'a1-be-countries', level: 'A1', emoji: '🌍', title: 'Verb “to be” & countries',
    intro: 'Say who you are and where you are from.',
    lesson: `
      <p><b>to be</b>: <i>I am, you are, he/she/it is, we are, they are.</i></p>
      <p><span class="ex">I am from Ukraine.</span> <span class="ex">She is from India.</span> <span class="ex">They are from Australia.</span></p>
      <div class="tip">Questions: <b>Are</b> you from London? — Yes, I <b>am</b>. / No, I’m <b>not</b>.</div>
      <p>Short forms: I’m, you’re, he’s, she’s, it’s, we’re, they’re.</p>`,
    images: [
      { id: 'bigben', caption: 'London, the UK' }, { id: 'liberty', caption: 'New York, the USA' },
      { id: 'sydney', caption: 'Sydney, Australia' }, { id: 'tajmahal', caption: 'Agra, India' },
    ],
    chart: {
      type: 'bar', title: 'Languages by total speakers (millions, approx.)', unit: 'M',
      note: 'English is the most widely spoken language in the world if you count second-language speakers.',
      data: [['English', 1500], ['Mandarin', 1100], ['Hindi', 600], ['Spanish', 550], ['French', 300]],
      source: { text: 'Wikipedia: List of languages by total number of speakers (Ethnologue data, rounded)', url: 'https://en.wikipedia.org/wiki/List_of_languages_by_total_number_of_speakers', license: 'CC BY-SA 4.0' },
    },
    quiz: [
      { q: 'I ___ a student.', o: ['is', 'am', 'are', 'be'], a: 1, e: 'I → am.' },
      { q: 'She ___ from India.', o: ['am', 'are', 'is', 'be'], a: 2, e: 'she → is.' },
      { q: 'They ___ in Sydney.', o: ['is', 'am', 'are', 'be'], a: 2, e: 'they → are.' },
      { q: '___ you from London?', o: ['Is', 'Are', 'Am', 'Do'], a: 1, e: '“Are you …?”' },
      { q: 'Choose the correct short form: “We are”.', o: ['We’s', 'We’re', 'Were', 'We’am'], a: 1, e: 'We are → we’re.' },
      { q: 'He ___ from France. He is from Spain.', o: ['isn’t', 'aren’t', 'am not', 'not is'], a: 0, e: 'is not → isn’t.' },
    ],
    links: [
      { ...BBC, note: 'Beginner videos and vocabulary.' },
      { ...EF, note: 'Short grammar explanations with examples.' },
    ],
  },

  // ───────────── A2 ─────────────
  {
    id: 'a2-travel-past', level: 'A2', emoji: '✈️', title: 'Travel & past simple',
    intro: 'Tell a story about what you did.',
    lesson: `
      <p>Regular verbs: add <b>-ed</b> → <i>visit → visited, travel → travelled</i>.</p>
      <p>Irregular verbs change: <i>go → went, fly → flew, see → saw, have → had</i>.</p>
      <p><span class="ex">Last summer we flew to Paris.</span> <span class="ex">I didn’t see the museum.</span> <span class="ex">Did you ride a bike?</span></p>
      <div class="tip">After <b>did / didn’t</b> use the base verb: “Did you <b>go</b>?” — not “Did you went?”.</div>`,
    images: [
      { id: 'plane', caption: 'a plane' }, { id: 'bicycle', caption: 'a bicycle' }, { id: 'balloon', caption: 'a hot-air balloon' },
    ],
    chart: {
      type: 'timeline', title: 'Where does the past simple live?',
      note: 'We use the past simple for finished actions at a finished time: yesterday, last week, in 2019.',
      marks: [['Last year', 'past'], ['Yesterday', 'past'], ['Now', 'now'], ['Tomorrow', 'future'], ['Next year', 'future']],
      source: { text: 'Original diagram for this app', url: 'https://github.com/GnatykOleg/english-tutor', license: 'MIT' },
    },
    quiz: [
      { q: 'Yesterday I ___ to the airport.', o: ['go', 'goed', 'went', 'gone'], a: 2, e: 'go → went (irregular).' },
      { q: 'We ___ a bicycle last Sunday.', o: ['rided', 'rode', 'ride', 'riden'], a: 1, e: 'ride → rode.' },
      { q: '___ you see the balloon?', o: ['Do', 'Did', 'Were', 'Have'], a: 1, e: 'Past question → Did.' },
      { q: 'She didn’t ___ the plane.', o: ['miss', 'missed', 'misses', 'missing'], a: 0, e: 'After didn’t use the base verb.' },
      { q: 'Past of “visit” is …', o: ['visit', 'visitted', 'visited', 'visiten'], a: 2, e: 'Regular: visit + ed.' },
      { q: 'Which sentence is correct?', o: ['He flyed to Rome.', 'He flew to Rome.', 'He did flew to Rome.', 'He fly to Rome yesterday.'], a: 1, e: 'fly → flew.' },
    ],
    links: [
      { title: 'Perfect English Grammar — past simple', url: 'https://www.perfect-english-grammar.com/past-simple-exercise-1.html', note: 'Printable exercise with answers.' },
      { ...BBC, note: 'Travel-themed lessons.' },
    ],
  },
  {
    id: 'a2-routine', level: 'A2', emoji: '⏰', title: 'Daily routine & frequency',
    intro: 'Present simple, present continuous and how often.',
    lesson: `
      <p><b>Present simple</b> = habits: <span class="ex">I usually drink coffee at 8.</span></p>
      <p><b>Present continuous</b> = now: <span class="ex">I’m drinking tea right now.</span></p>
      <div class="tip">Adverbs go <b>before</b> the main verb but <b>after</b> “be”: “She <b>always</b> walks.” / “She is <b>never</b> late.”</div>`,
    images: [{ id: 'coffee', caption: 'morning coffee' }, { id: 'bicycle', caption: 'cycling to work' }],
    chart: {
      type: 'bar', title: 'Adverbs of frequency — a rough guide (% of the time)', unit: '%',
      note: 'Approximate teaching guide: real usage depends on context.',
      data: [['always', 100], ['usually', 80], ['often', 60], ['sometimes', 40], ['rarely', 10], ['never', 0]],
      source: { text: 'Teaching rule of thumb, original chart', url: 'https://github.com/GnatykOleg/english-tutor', license: 'MIT' },
    },
    quiz: [
      { q: 'He ___ coffee every morning.', o: ['drink', 'drinks', 'is drinking', 'drinking'], a: 1, e: 'Habit + he → drinks.' },
      { q: 'Look! It ___ now.', o: ['rains', 'rain', 'is raining', 'rained'], a: 2, e: '“Now” → present continuous.' },
      { q: 'Choose the correct sentence.', o: ['She never is late.', 'She is never late.', 'She is late never.', 'Never she is late.'], a: 1, e: 'After the verb “be” the adverb goes: “is never late”.' },
      { q: 'I ___ go to the gym on Sundays. (0%)', o: ['always', 'often', 'sometimes', 'never'], a: 3, e: '0% = never.' },
      { q: 'We ___ TV at the moment.', o: ['watch', 'are watching', 'watches', 'watched'], a: 1, e: 'at the moment → continuous.' },
      { q: 'Where does the adverb go? “They ___ play ___ football.”', o: ['often / —', '— / often', 'play often', 'often play'], a: 0, e: 'Before the main verb: “They often play football.”' },
    ],
    links: [
      { title: 'Perfect English Grammar — present continuous', url: 'https://www.perfect-english-grammar.com/present-continuous-exercises.html', note: 'Exercises with answers.' },
      { ...EF, note: 'Adverbs of frequency explained.' },
    ],
  },

  // ───────────── B1 ─────────────
  {
    id: 'b1-present-perfect', level: 'B1', emoji: '🗽', title: 'Present perfect: experiences',
    intro: 'Talk about life experience without saying when.',
    lesson: `
      <p><b>have / has + past participle</b>: <span class="ex">I have visited London.</span> <span class="ex">She has never seen the Taj Mahal.</span></p>
      <p>Ask: <span class="ex">Have you ever been to Sydney?</span></p>
      <div class="tip"><b>For</b> + period (for five years), <b>since</b> + starting point (since 2020). Don’t use a finished time: “I have seen it yesterday” ✗ → “I saw it yesterday” ✓</div>`,
    images: [
      { id: 'liberty', caption: 'Have you ever been to New York?' }, { id: 'bigben', caption: 'I have visited London.' },
      { id: 'tajmahal', caption: 'She has never seen the Taj Mahal.' }, { id: 'sydney', caption: 'They have been to Sydney.' },
    ],
    chart: {
      type: 'timeline', title: 'Present perfect connects past and now',
      note: 'The time is not important — the result or experience matters now.',
      marks: [['2010', 'past'], ['2018', 'past'], ['Now', 'now'], ['Soon', 'future']],
      source: { text: 'Original diagram for this app', url: 'https://github.com/GnatykOleg/english-tutor', license: 'MIT' },
    },
    quiz: [
      { q: 'I ___ never ___ sushi.', o: ['have / eaten', 'has / ate', 'did / eat', 'am / eating'], a: 0, e: 'have + eaten.' },
      { q: '___ you ever ___ to Sydney?', o: ['Did / go', 'Have / been', 'Are / been', 'Do / been'], a: 1, e: 'Have you ever been …?' },
      { q: 'She has lived here ___ 2019.', o: ['for', 'since', 'from', 'during'], a: 1, e: 'since + point in time.' },
      { q: 'We have known each other ___ ten years.', o: ['since', 'for', 'ago', 'from'], a: 1, e: 'for + period.' },
      { q: 'Which is correct?', o: ['I have seen him yesterday.', 'I saw him yesterday.', 'I have saw him yesterday.', 'I did seen him yesterday.'], a: 1, e: 'Finished time → past simple.' },
      { q: 'Past participle of “write” is …', o: ['wrote', 'writed', 'written', 'writen'], a: 2, e: 'write – wrote – written.' },
    ],
    links: [
      { title: 'Perfect English Grammar — present perfect', url: 'https://www.perfect-english-grammar.com/present-perfect-exercises.html', note: 'Exercises with answers.' },
      { ...BBC, note: 'Intermediate course.', url: 'https://www.bbc.co.uk/learningenglish/english/course/intermediate' },
    ],
  },
  {
    id: 'b1-future', level: 'B1', emoji: '🔮', title: 'Talking about the future',
    intro: 'Will, going to and present continuous — which one?',
    lesson: `
      <p><b>will</b> — quick decisions, predictions: <span class="ex">I’ll help you.</span> <span class="ex">It will rain.</span></p>
      <p><b>be going to</b> — plans and evidence: <span class="ex">I’m going to study medicine.</span> <span class="ex">Look at the clouds! It’s going to rain.</span></p>
      <p><b>present continuous</b> — fixed arrangements: <span class="ex">I’m meeting Anna at 6.</span></p>`,
    images: [{ id: 'balloon', caption: 'We’re going to fly tomorrow!' }, { id: 'plane', caption: 'My flight leaves at 9.' }],
    chart: {
      type: 'timeline', title: 'Future forms at a glance',
      note: 'Plans → going to; arrangements → present continuous; decisions now → will.',
      marks: [['Now', 'now'], ['Tonight', 'future'], ['Next week', 'future'], ['Next year', 'future']],
      source: { text: 'Original diagram for this app', url: 'https://github.com/GnatykOleg/english-tutor', license: 'MIT' },
    },
    quiz: [
      { q: '“The phone is ringing.” — “I ___ answer it.”', o: ['am going to', 'will', 'am answering', 'would'], a: 1, e: 'A quick decision at the moment of speaking → will.' },
      { q: 'I’ve bought tickets. We ___ to Rome in May.', o: ['will fly', 'are flying', 'fly will', 'flew'], a: 1, e: 'Arrangement → present continuous.' },
      { q: 'Look at those clouds! It ___ rain.', o: ['will', 'is going to', 'is', 'would'], a: 1, e: 'Evidence now → going to.' },
      { q: 'I think she ___ pass the exam.', o: ['will', 'is passing', 'passes', 'is going'], a: 0, e: 'Opinion/prediction → will.' },
      { q: 'Negative of “will” is …', o: ['willn’t', 'won’t', 'don’t will', 'not will'], a: 1, e: 'will not → won’t.' },
      { q: 'Next year I ___ study abroad. (my plan)', o: ['will', 'am going to', 'am', 'should'], a: 1, e: 'A plan → going to.' },
    ],
    links: [{ ...CAMBRIDGE, note: 'Free practice tests and games.' }, { ...EF, note: 'Future forms compared.' }],
  },

  // ───────────── B2 ─────────────
  {
    id: 'b2-conditionals', level: 'B2', emoji: '🔀', title: 'Conditionals 0–3',
    intro: 'Real and unreal situations with “if”.',
    lesson: `
      <ul>
        <li><b>Zero</b>: If you heat ice, it melts.</li>
        <li><b>First</b>: If it rains, we will stay home.</li>
        <li><b>Second</b>: If I had a million, I would travel the world.</li>
        <li><b>Third</b>: If I had left earlier, I wouldn’t have missed the flight.</li>
      </ul>
      <div class="tip">In the second conditional we say <b>If I were</b> … (formal) for all persons.</div>`,
    images: [{ id: 'plane', caption: 'If I had left earlier, I wouldn’t have missed the plane.' }],
    chart: {
      type: 'bar', title: 'How real is the situation? (teaching guide, %)', unit: '%',
      note: 'The more unreal the idea, the further back in time the grammar goes.',
      data: [['Zero', 100], ['First', 70], ['Second', 20], ['Third', 0]],
      source: { text: 'Teaching rule of thumb, original chart', url: 'https://github.com/GnatykOleg/english-tutor', license: 'MIT' },
    },
    quiz: [
      { q: 'If I ___ rich, I would buy an island.', o: ['am', 'was being', 'were', 'will be'], a: 2, e: 'Second conditional: If I were …' },
      { q: 'If it rains, we ___ at home.', o: ['stay', 'will stay', 'would stay', 'stayed'], a: 1, e: 'First: if + present, will + verb.' },
      { q: 'If she had studied, she ___ the exam.', o: ['would pass', 'would have passed', 'will pass', 'passed'], a: 1, e: 'Third: if + had + pp, would have + pp.' },
      { q: 'Water ___ at 100 °C. (always true)', o: ['will boil', 'would boil', 'boils', 'boiled'], a: 2, e: 'Zero conditional: general truth.' },
      { q: 'Which is the first conditional?', o: ['If I knew, I would tell you.', 'If I know, I will tell you.', 'If I had known, I would have told you.', 'If I know, I told you.'], a: 1, e: 'if + present simple, will.' },
      { q: 'Unless you hurry, you ___ the train.', o: ['miss', 'will miss', 'would miss', 'missed'], a: 1, e: 'Unless = if … not. First conditional → will miss.' },
    ],
    links: [
      { title: 'BBC Learning English — upper-intermediate course', url: 'https://www.bbc.co.uk/learningenglish/english/course/upper-intermediate', note: 'Units with conditionals.' },
      { ...CAMBRIDGE, note: 'Exam-style practice.' },
    ],
  },
  {
    id: 'b2-passive', level: 'B2', emoji: '🏛️', title: 'Passive voice & famous landmarks',
    intro: 'Focus on the action, not who did it.',
    lesson: `
      <p><b>be + past participle</b>. <span class="ex">The Taj Mahal was built in the 17th century.</span></p>
      <p><span class="ex">The Statue of Liberty was given to the USA by France.</span> <span class="ex">The Sydney Opera House was designed by Jørn Utzon.</span></p>
      <div class="tip">Use <b>by</b> only when the doer is interesting. “English is spoken here” — no “by” needed.</div>`,
    images: [
      { id: 'tajmahal', caption: 'The Taj Mahal was built in the 17th century.' },
      { id: 'liberty', caption: 'The statue was a gift from France.' },
      { id: 'sydney', caption: 'The Opera House was designed by Jørn Utzon.' },
      { id: 'towerbridge', caption: 'Tower Bridge was opened in 1894.' },
    ],
    chart: null,
    quiz: [
      { q: 'The Taj Mahal ___ in the 17th century.', o: ['built', 'was built', 'is building', 'has built'], a: 1, e: 'was + built.' },
      { q: 'English ___ in many countries.', o: ['speaks', 'is spoken', 'are spoken', 'spoken'], a: 1, e: 'Present passive: is spoken.' },
      { q: 'The Opera House was designed ___ Jørn Utzon.', o: ['from', 'with', 'by', 'of'], a: 2, e: 'The agent takes “by”.' },
      { q: 'Active → passive: “They will open the bridge.”', o: ['The bridge opens.', 'The bridge will be opened.', 'The bridge is opened will.', 'The bridge will opened.'], a: 1, e: 'will be + pp.' },
      { q: 'The photos ___ yesterday.', o: ['are taken', 'were taken', 'was taken', 'have took'], a: 1, e: 'Plural past passive: were taken.' },
      { q: 'Which sentence is passive?', o: ['She wrote a letter.', 'A letter was written.', 'She is writing.', 'She has written.'], a: 1, e: 'was written = passive.' },
    ],
    links: [{ ...BBC, note: 'Upper-intermediate course.', url: 'https://www.bbc.co.uk/learningenglish/english/course/upper-intermediate' }, { ...EF, note: 'Passive voice guide.' }],
  },

  // ───────────── C1 ─────────────
  {
    id: 'c1-inversion', level: 'C1', emoji: '🎯', title: 'Inversion for emphasis',
    intro: 'Sound formal and dramatic with a reversed word order.',
    lesson: `
      <p>After negative adverbs, put the <b>auxiliary before the subject</b>:</p>
      <p><span class="ex">Never have I seen such a view.</span> <span class="ex">Not only did she win, but she also broke the record.</span> <span class="ex">Hardly had we arrived when it started to rain.</span></p>
      <div class="tip">Also: <i>Rarely, Seldom, Little, No sooner … than, Under no circumstances</i>.</div>`,
    images: [{ id: 'sydney', caption: 'Never have I seen such a view.' }],
    chart: null,
    quiz: [
      { q: 'Never ___ such a beautiful building.', o: ['I have seen', 'have I seen', 'I saw', 'did I seen'], a: 1, e: 'Never + auxiliary + subject.' },
      { q: 'Not only ___ late, but he also forgot the tickets.', o: ['he was', 'was he', 'did he', 'he did'], a: 1, e: 'Not only + was he.' },
      { q: 'No sooner had we left ___ it started to rain.', o: ['when', 'than', 'that', 'then'], a: 1, e: 'No sooner … than.' },
      { q: 'Hardly ___ the room when the lights went out.', o: ['he had entered', 'had he entered', 'did he enter', 'he entered'], a: 1, e: 'Hardly had he entered … when.' },
      { q: 'Under no circumstances ___ the door open.', o: ['you should leave', 'should you leave', 'you leave', 'leave you'], a: 1, e: 'Inversion after “Under no circumstances”.' },
      { q: 'Which sentence is correct?', o: ['Rarely I go out.', 'Rarely do I go out.', 'Rarely I do go out.', 'Rarely go I out.'], a: 1, e: 'Rarely + do + subject.' },
    ],
    links: [{ ...CAMBRIDGE, note: 'C1 Advanced practice.' }, { ...BBC, note: 'Towards advanced course.', url: 'https://www.bbc.co.uk/learningenglish/english/course/towards-advanced' }],
  },
  {
    id: 'c1-collocations', level: 'C1', emoji: '🧩', title: 'Natural collocations',
    intro: 'Words that “go together”: make vs do, heavy rain, strong tea.',
    lesson: `
      <ul>
        <li><b>make</b>: a decision, a mistake, progress, an effort</li>
        <li><b>do</b>: homework, research, damage, a favour</li>
        <li><b>heavy</b> rain / traffic; <b>strong</b> coffee / opinion; <b>deep</b> sleep</li>
      </ul>
      <div class="tip">Learn words in chunks, not alone: “a cup of coffee”, “take a break”, “reach a conclusion”.</div>`,
    images: [{ id: 'coffee', caption: 'strong coffee' }, { id: 'bicycle', caption: 'make an effort' }],
    chart: null,
    quiz: [
      { q: 'She ___ a very important decision yesterday.', o: ['did', 'made', 'took out', 'gave'], a: 1, e: 'make a decision.' },
      { q: 'I need to ___ some research before writing.', o: ['make', 'do', 'have make', 'put'], a: 1, e: 'do research.' },
      { q: 'We got stuck in ___ traffic.', o: ['strong', 'heavy', 'big', 'tall'], a: 1, e: 'heavy traffic.' },
      { q: 'He ___ a lot of progress this term.', o: ['did', 'made', 'got out', 'put'], a: 1, e: 'make progress.' },
      { q: 'Could you ___ me a favour?', o: ['make', 'do', 'give out', 'take'], a: 1, e: 'do a favour.' },
      { q: 'After the long flight I fell into a ___ sleep.', o: ['strong', 'big', 'deep', 'high'], a: 2, e: 'deep sleep.' },
    ],
    links: [{ ...CAMBRIDGE, note: 'Vocabulary and collocation practice.' }, { ...BBC, note: 'Vocabulary programmes.' }],
  },

  // ───────────── C2 ─────────────
  {
    id: 'c2-idioms', level: 'C2', emoji: '🐱', title: 'Idioms with animals',
    intro: 'Figurative language native speakers love.',
    lesson: `
      <ul>
        <li><b>let the cat out of the bag</b> — reveal a secret</li>
        <li><b>it’s raining cats and dogs</b> — it’s raining very heavily</li>
        <li><b>the elephant in the room</b> — an obvious problem nobody mentions</li>
        <li><b>a dark horse</b> — a person with hidden talents</li>
      </ul>
      <div class="tip">Idioms don’t translate word for word — learn the meaning with an image.</div>`,
    images: [{ id: 'cat', caption: 'Let the cat out of the bag' }, { id: 'dog', caption: 'It’s raining cats and dogs' }],
    chart: null,
    quiz: [
      { q: '“He let the cat out of the bag” means he …', o: ['lost his cat', 'revealed a secret', 'was very lucky', 'was angry'], a: 1, e: 'Revealed a secret.' },
      { q: '“It’s raining cats and dogs” means …', o: ['animals are falling', 'it’s raining heavily', 'it’s a nice day', 'it’s noisy'], a: 1, e: 'Heavy rain.' },
      { q: 'The “elephant in the room” is …', o: ['a huge animal', 'a big, ignored problem', 'a rich guest', 'a joke'], a: 1, e: 'An obvious issue nobody discusses.' },
      { q: 'She is a real “dark horse”. She …', o: ['is shy and sad', 'has surprising hidden abilities', 'always wins', 'is dishonest'], a: 1, e: 'Hidden talents.' },
      { q: 'Complete: “Don’t count your chickens before they ___.”', o: ['run', 'hatch', 'grow', 'cry'], a: 1, e: 'Don’t count your chickens before they hatch.' },
      { q: '“Barking up the wrong tree” means …', o: ['being very loud', 'making a wrong guess or accusation', 'climbing', 'being brave'], a: 1, e: 'Following a wrong idea.' },
    ],
    links: [{ title: 'Wikipedia — Idiom', url: 'https://en.wikipedia.org/wiki/Idiom', note: 'Background reading (CC BY-SA).' }, { ...BBC, note: 'Idiom episodes in “The English We Speak”.' }],
  },
  {
    id: 'c2-register', level: 'C2', emoji: '🎩', title: 'Register, hedging & nuance',
    intro: 'Choose words for the right situation and soften opinions.',
    lesson: `
      <p><b>Formal</b>: <i>I would be grateful if you could …</i> — <b>Informal</b>: <i>Could you …?</i></p>
      <p><b>Hedging</b> sounds careful and academic: <span class="ex">It would appear that …</span> <span class="ex">This seems to suggest …</span> <span class="ex">to a certain extent</span></p>
      <div class="tip">Compare <b>commence / begin / start</b>, <b>purchase / buy</b>, <b>assist / help</b> — same meaning, different register.</div>`,
    images: [{ id: 'bigben', caption: 'A formal style is common in official letters.' }],
    chart: null,
    quiz: [
      { q: 'Which is the most formal?', o: ['Can you help?', 'I would appreciate your assistance.', 'Gimme a hand.', 'Help me out.'], a: 1, e: 'Polite, formal vocabulary.' },
      { q: 'Which phrase is a hedge?', o: ['This proves that', 'It is obvious that', 'This would seem to suggest that', 'Everyone knows that'], a: 2, e: 'Hedges soften claims.' },
      { q: 'A formal synonym for “buy” is …', o: ['grab', 'purchase', 'get', 'pick up'], a: 1, e: 'purchase.' },
      { q: 'Choose the best opening for a formal email.', o: ['Hey!', 'Dear Sir or Madam,', 'Yo,', 'What’s up,'], a: 1, e: 'Dear Sir or Madam.' },
      { q: '“To a certain extent” means …', o: ['completely', 'partly', 'never', 'immediately'], a: 1, e: 'Partly, not fully.' },
      { q: 'Which is the most tentative?', o: ['You are wrong.', 'That is incorrect.', 'I’m not entirely convinced that is the case.', 'No way.'], a: 2, e: 'Indirect, polite disagreement.' },
    ],
    links: [{ ...CAMBRIDGE, note: 'C2 Proficiency resources.' }, { ...BBC, note: 'Advanced listening and vocabulary.' }],
  },
];

const MORE_IMAGES = {
  'a1-numbers-colors': [['rainbow', 'A rainbow has seven colors.'], ['flower', 'a white flower']],
  'a1-there-is': [['livingroom', 'There is a sofa in the living room.']],
  'a1-food-animals': [['bread', 'some bread'], ['tea', 'a cup of tea']],
  'a1-be-countries': [['passport', 'My passport is from Ukraine.']],
  'a2-shopping': [['supermarket', 'at the supermarket'], ['bread', 'some bread'], ['tea', 'a cup of tea'], ['money', 'How much is it?']],
  'a2-comparatives': [['everest', 'Everest is the highest mountain in the world.']],
  'a2-modals': [['passport', 'You must show your passport.']],
  'a2-routine': [['tea', 'I always drink tea at five.']],
  'a2-travel-past': [['suitcase', 'We packed our suitcase.']],
  'b1-phrasal-verbs': [['suitcase', 'pack your suitcase'], ['passport', 'check your passport']],
  'b1-future': [['suitcase', 'I’m going to pack tonight.']],
  'b2-linking': [['rain', 'Despite the rain, we went out.']],
  'b2-conditionals': [['rain', 'If it rains, we will stay home.']],
  'b2-wish': [['everest', 'I wish I could climb Everest!']],
  'c1-word-formation': [['library', 'library → librarian, literacy, literate']],
  'c1-collocations': [['rain', 'heavy rain'], ['money', 'make money']],
  'c2-synonyms': [['everest', 'to gaze at the summit']],
  'c2-figurative': [['rainbow', 'a rainbow of colors'], ['rain', 'The rain was a curtain of silver.']],
  'c2-idioms': [['rain', 'It’s raining cats and dogs.']],
};

const MORE_IMAGES_2 = {
  'a1-be-countries': [['eiffel', 'Paris, France'], ['greatwall', 'China'], ['fuji', 'Japan']],
  'b1-present-perfect': [['eiffel', 'Have you ever been to Paris?'], ['colosseum', 'I’ve seen the Colosseum.'], ['greatwall', 'She has walked on the Great Wall.']],
  'b2-passive': [['eiffel', 'The Eiffel Tower was completed in 1889.'], ['colosseum', 'The Colosseum was built almost 2,000 years ago.'], ['greatwall', 'The Great Wall was built over many centuries.']],
  'a2-travel-past': [['beach', 'We went to the beach.'], ['island', 'They flew to an island.']],
  'a2-routine': [['sandwich', 'I have a sandwich for lunch.']],
  'a2-shopping': [['milk', 'some milk'], ['cheese', 'a piece of cheese'], ['orange', 'an orange'], ['carrot', 'some carrots'], ['egg', 'an egg']],
  'a1-food-animals': [['milk', 'a glass of milk'], ['egg', 'an egg'], ['strawberry', 'a strawberry'], ['horse', 'a horse'], ['elephant', 'an elephant']],
  'c1-inversion': [['niagara', 'Never have I seen such a waterfall.']],
  'c2-synonyms': [['lake', 'to gaze at the lake'], ['desert', 'to trudge through the desert']],
  'c2-figurative': [['moon', 'The moon smiled down on us.'], ['sun', 'The sun was a golden coin.']],
  'b1-future': [['beach', 'Next summer we’re going to the beach.']],
  'b2-conditionals': [['island', 'If I won the lottery, I’d buy an island.']],
};

const withMoreImages = (t) => ({
  ...t,
  images: [
    ...t.images,
    ...[...(MORE_IMAGES[t.id] || []), ...(MORE_IMAGES_2[t.id] || []), ...(AUTO_IMAGES[t.id] || [])].map(([id, caption]) => ({ id, caption })),
  ],
});

export const TOPICS = [...BASE, ...EXTRA, ...MORE, ...BATCH4, ...A1V, ...A1G, ...A2V, ...A2G, ...B1V, ...B1G, ...B2V, ...B2G].map(withMoreImages);

export const topicsByLevel = (level) => TOPICS.filter((t) => t.level === level);
export const topicById = (id) => TOPICS.find((t) => t.id === id);
