// Fourth batch of topics (4 more per level). Same shape as topics-more.js.
const BBC = { title: 'BBC Learning English', url: 'https://www.bbc.co.uk/learningenglish', note: 'Free lessons, videos and quizzes.' };
const CAMBRIDGE = { title: 'Cambridge English — free learning resources', url: 'https://www.cambridgeenglish.org/learning-english/', note: 'Practice activities and games.' };
const EF = { title: 'EF English grammar guides', url: 'https://www.ef.com/wwen/english-resources/english-grammar/', note: 'Short grammar explanations with examples.' };
const bbc = (slug, note) => ({ title: `BBC Learning English — ${slug} course`, url: `https://www.bbc.co.uk/learningenglish/english/course/${slug}`, note });

export const BATCH4 = [
  // ───────────── A1 ─────────────
  {
    id: 'a1-greetings', level: 'A1', emoji: '👋', title: 'Greetings & introductions',
    intro: 'Hello, my name is… Nice to meet you!',
    lesson: `
      <p><b>Hello / Hi</b> — Good morning / afternoon / evening — Goodbye / See you.</p>
      <p><span class="ex">My name is Anna.</span> <span class="ex">What’s your name?</span> <span class="ex">Nice to meet you!</span> <span class="ex">How are you? — I’m fine, thanks.</span></p>
      <div class="tip">“Good night” is only for saying goodbye before sleep. For meeting someone in the evening say “Good evening”.</div>`,
    images: [{ id: 'bigben', caption: 'Hello from London!' }, { id: 'sydney', caption: 'Hello from Sydney!' }],
    quiz: [
      { q: 'What’s ___ name?', o: ['you', 'your', 'yours', 'you’re'], a: 1, e: 'your name.' },
      { q: '“Nice to meet you.” — “___.”', o: ['Nice to meet you too.', 'I’m fine.', 'Goodbye.', 'Yes, I do.'], a: 0, e: 'Nice to meet you too.' },
      { q: 'You meet a friend at 9 a.m.:', o: ['Good night!', 'Good morning!', 'Good evening!', 'Goodbye!'], a: 1, e: 'morning.' },
      { q: '“How are you?” — “___.”', o: ['I’m twenty.', 'I’m fine, thanks.', 'I’m Tom.', 'I’m from Spain.'], a: 1, e: 'Answer about feelings.' },
      { q: 'My name ___ Olga.', o: ['am', 'is', 'are', 'be'], a: 1, e: 'name is.' },
      { q: 'You leave a friend:', o: ['Hello!', 'See you!', 'Nice to meet you!', 'Good morning!'], a: 1, e: 'See you!' },
    ],
    practice: [
      { t: 'match', pairs: [['Hello', 'greeting'], ['Goodbye', 'leaving'], ['Nice to meet you', 'first meeting'], ['See you', 'leaving friends']] },
      { t: 'order', words: ['My', 'name', 'is', 'Anna'], a: 'My name is Anna' },
      { t: 'type', q: 'How ___ you? (be)', a: ['are'] },
    ],
    ww: ['greetings', 'introductions'],
    links: [{ ...BBC }],
  },
  {
    id: 'a1-clothes', level: 'A1', emoji: '👕', title: 'Clothes & the body',
    intro: 'wear a hat, my head, her hands — and this/that.',
    lesson: `
      <p><b>Clothes</b>: T-shirt, jeans, dress, shoes, hat, coat, socks, jacket.</p>
      <p><b>Body</b>: head, arm, hand, leg, foot, eye, ear, nose, mouth.</p>
      <p><span class="ex">She is wearing a red dress.</span> <span class="ex">I wear jeans every day.</span> <span class="ex">My head hurts.</span></p>
      <div class="tip">Plural-only: jeans, trousers, shoes, glasses → “a pair of jeans”.</div>`,
    images: [{ id: 'teacher', caption: 'The teacher is wearing a jacket.' }, { id: 'firefighter', caption: 'Firefighters wear helmets.' }],
    quiz: [
      { q: 'I need a new pair ___ jeans.', o: ['of', 'for', 'from', 'to'], a: 0, e: 'a pair of jeans.' },
      { q: 'She ___ a blue dress today.', o: ['wears', 'is wearing', 'wear', 'is wear'], a: 1, e: 'today = now → continuous.' },
      { q: 'You see with your ___.', o: ['ears', 'eyes', 'nose', 'hands'], a: 1, e: 'eyes.' },
      { q: 'You wear ___ on your feet.', o: ['gloves', 'hats', 'shoes', 'scarves'], a: 2, e: 'shoes.' },
      { q: 'My ___ hurts. I have a headache.', o: ['head', 'hand', 'leg', 'foot'], a: 0, e: 'head.' },
      { q: 'Which is plural-only?', o: ['hat', 'jeans', 'coat', 'dress'], a: 1, e: 'jeans.' },
    ],
    practice: [
      { t: 'match', pairs: [['hat', 'head'], ['gloves', 'hands'], ['socks', 'feet'], ['glasses', 'eyes']] },
      { t: 'order', words: ['She', 'is', 'wearing', 'a', 'red', 'dress'], a: 'She is wearing a red dress' },
      { t: 'type', q: 'a pair ___ shoes', a: ['of'] },
    ],
    ww: ['clothes', 'parts-of-the-body'],
    links: [{ ...BBC }],
  },
  {
    id: 'a1-present-simple', level: 'A1', emoji: '📅', title: 'Present simple: habits',
    intro: 'I work, she works — add -s for he/she/it.',
    lesson: `
      <p><span class="ex">I get up at 7.</span> <span class="ex">She gets up at 8.</span> <span class="ex">They don’t work on Sundays.</span> <span class="ex">Does he like tea?</span></p>
      <ul>
        <li>he / she / it + <b>-s / -es</b>: works, watches, goes, studies</li>
        <li>negative: <b>don’t / doesn’t</b> + base verb</li>
        <li>question: <b>Do / Does</b> + subject + base verb</li>
      </ul>
      <div class="tip">After <b>does / doesn’t</b> there is no -s: “She doesn’t <b>work</b>”.</div>`,
    images: [{ id: 'coffee', caption: 'I drink coffee every morning.' }, { id: 'bicycle', caption: 'He cycles to work.' }],
    quiz: [
      { q: 'She ___ at a bank.', o: ['work', 'works', 'working', 'is work'], a: 1, e: 'she + works.' },
      { q: 'He ___ like fish.', o: ['don’t', 'doesn’t', 'isn’t', 'not'], a: 1, e: 'doesn’t.' },
      { q: '___ you play tennis?', o: ['Does', 'Do', 'Are', 'Is'], a: 1, e: 'Do you …?' },
      { q: 'She ___ (study) English.', o: ['studys', 'studies', 'study', 'studyes'], a: 1, e: 'consonant + y → ies.' },
      { q: 'Does he ___ coffee?', o: ['drink', 'drinks', 'drinking', 'drank'], a: 0, e: 'base verb after does.' },
      { q: 'We ___ school on Sunday.', o: ['don’t go to', 'doesn’t go to', 'not go', 'aren’t go'], a: 0, e: 'we + don’t.' },
    ],
    practice: [
      { t: 'match', pairs: [['go', 'goes'], ['watch', 'watches'], ['study', 'studies'], ['have', 'has']] },
      { t: 'type', q: 'He ___ (play) football on Saturdays.', a: ['plays'] },
      { t: 'order', words: ['Does', 'she', 'like', 'tea', '?'], a: 'Does she like tea' },
    ],
    ww: ['present-simple', 'daily-routine'],
    links: [{ ...EF }],
  },
  {
    id: 'a1-imperatives', level: 'A1', emoji: '📢', title: 'Instructions & polite words',
    intro: 'Open the door! Please sit down. Don’t run.',
    lesson: `
      <p><b>Imperative</b> = base verb: <span class="ex">Open your book.</span> <span class="ex">Sit down, please.</span> <span class="ex">Don’t run!</span> <span class="ex">Let’s go!</span></p>
      <p><b>Polite words</b>: please, thank you, sorry, excuse me, you’re welcome.</p>
      <div class="tip">“Please” makes a request polite: “Close the window, <b>please</b>.”</div>`,
    images: [{ id: 'library', caption: 'Be quiet in the library, please.' }],
    quiz: [
      { q: '___ your book. (open)', o: ['Opens', 'Open', 'Opening', 'To open'], a: 1, e: 'Imperative = base verb.' },
      { q: '___ run in the library!', o: ['Not', 'Don’t', 'No', 'Doesn’t'], a: 1, e: 'Don’t + verb.' },
      { q: '“Thank you.” — “___.”', o: ['You’re welcome.', 'Sorry.', 'Please.', 'Excuse me.'], a: 0, e: 'You’re welcome.' },
      { q: 'You step on someone’s foot:', o: ['Please.', 'Sorry!', 'Welcome!', 'Goodbye!'], a: 1, e: 'Sorry.' },
      { q: 'Suggest going together:', o: ['Go!', 'Let’s go!', 'Going!', 'You go!'], a: 1, e: 'Let’s + verb.' },
      { q: 'Which is polite?', o: ['Give me water.', 'Water!', 'Water, please.', 'I want water now.'], a: 2, e: 'please.' },
    ],
    practice: [
      { t: 'match', pairs: [['Thank you', 'You’re welcome'], ['Sorry', 'That’s OK'], ['Excuse me', 'Yes?'], ['Please', 'Here you are']] },
      { t: 'order', words: ['Please', 'sit', 'down'], a: 'Please sit down' },
      { t: 'type', q: '___ be late! (negative imperative)', a: ['don’t', "don't"] },
    ],
    ww: ['imperatives', 'classroom-language'],
    links: [{ ...BBC }],
  },

  // ───────────── A2 ─────────────
  {
    id: 'a2-past-continuous', level: 'A2', emoji: '🌧️', title: 'Past continuous',
    intro: 'What were you doing when…?',
    lesson: `
      <p><b>was / were + -ing</b>: <span class="ex">I was sleeping at 10 p.m.</span> <span class="ex">They were playing tennis.</span></p>
      <p>With <b>when</b> and <b>while</b>: <span class="ex">I was walking home when it started to rain.</span> <span class="ex">While she was cooking, he was reading.</span></p>
      <div class="tip">Long action → past continuous; short interrupting action → past simple.</div>`,
    images: [{ id: 'rain', caption: 'It was raining when we left.' }, { id: 'beach', caption: 'We were swimming when the storm came.' }],
    quiz: [
      { q: 'I ___ TV when you called.', o: ['watched', 'was watching', 'am watching', 'watch'], a: 1, e: 'was watching.' },
      { q: 'They ___ football at 5 o’clock yesterday.', o: ['was playing', 'were playing', 'played', 'are playing'], a: 1, e: 'plural → were.' },
      { q: 'I was walking home ___ it started to rain.', o: ['while', 'when', 'during', 'for'], a: 1, e: 'when + short action.' },
      { q: '___ she sleeping at ten?', o: ['Was', 'Were', 'Did', 'Is'], a: 0, e: 'Was she …?' },
      { q: '___ he was cooking, she was reading.', o: ['When', 'While', 'During', 'After'], a: 1, e: 'while + long action.' },
      { q: 'We ___ swimming when the storm came.', o: ['was', 'were', 'did', 'are'], a: 1, e: 'we were.' },
    ],
    practice: [
      { t: 'match', pairs: [['I', 'was'], ['you / we / they', 'were'], ['he / she / it', 'was'], ['short interrupting action', 'past simple']] },
      { t: 'type', q: 'We ___ (watch) a film when the lights went out. Write the verb form.', a: ['were watching'] },
      { t: 'order', words: ['It', 'was', 'raining', 'when', 'we', 'left'], a: 'It was raining when we left' },
    ],
    ww: ['past-continuous', 'past-simple-or-continuous'],
    links: [{ ...EF }],
  },
  {
    id: 'a2-going-to', level: 'A2', emoji: '📆', title: 'Plans & invitations',
    intro: 'I’m going to… Would you like to…? Let’s…',
    lesson: `
      <p><b>be going to</b> = plan: <span class="ex">I’m going to visit Paris next summer.</span> <span class="ex">She isn’t going to come.</span></p>
      <p><b>Invite</b>: <span class="ex">Would you like to come to my party?</span> <span class="ex">Do you want to go to the cinema?</span> <span class="ex">Let’s meet at six.</span></p>
      <p><b>Accept / refuse</b>: <i>I’d love to! / Sorry, I can’t. I’m busy.</i></p>`,
    images: [{ id: 'eiffel', caption: 'I’m going to visit Paris.' }, { id: 'beach', caption: 'We’re going to the beach.' }],
    quiz: [
      { q: 'I ___ visit Paris next year.', o: ['am going to', 'go to', 'will to', 'going'], a: 0, e: 'plan → am going to.' },
      { q: 'Would you ___ to come to my party?', o: ['like', 'likes', 'liking', 'want'], a: 0, e: 'Would you like to…?' },
      { q: '“Let’s meet at six.” — “___.”', o: ['Good idea!', 'You’re welcome.', 'I’m fine.', 'Excuse me.'], a: 0, e: 'accept.' },
      { q: 'She ___ going to come. She’s ill.', o: ['isn’t', 'don’t', 'doesn’t', 'not'], a: 0, e: 'isn’t going to.' },
      { q: '___ you going to study tonight?', o: ['Do', 'Are', 'Is', 'Will to'], a: 1, e: 'Are you going to…?' },
      { q: 'Polite refusal:', o: ['No!', 'Sorry, I can’t. I’m busy.', 'Never.', 'Go away.'], a: 1, e: 'Polite.' },
    ],
    practice: [
      { t: 'match', pairs: [['I’d love to!', 'accept'], ['Sorry, I can’t.', 'refuse'], ['Would you like to…?', 'invite'], ['I’m going to…', 'plan']] },
      { t: 'order', words: ['Would', 'you', 'like', 'to', 'come', 'to', 'my', 'party'], a: 'Would you like to come to my party' },
      { t: 'type', q: 'They ___ going to travel. (negative of “are”)', a: ['aren’t', "aren't"] },
    ],
    ww: ['going-to', 'invitations'],
    links: [{ ...BBC }],
  },
  {
    id: 'a2-prepositions', level: 'A2', emoji: '📍', title: 'Prepositions of time & place',
    intro: 'in / on / at — the three small words that cause big mistakes.',
    lesson: `
      <ul>
        <li><b>Time</b>: <b>at</b> 6 pm, at night, at the weekend · <b>on</b> Monday, on 5 May · <b>in</b> July, in 2025, in the morning</li>
        <li><b>Place</b>: <b>at</b> the bus stop, at home · <b>on</b> the table, on the wall · <b>in</b> London, in a box</li>
      </ul>
      <div class="tip">No preposition: “this morning, next week, last year, every day”.</div>`,
    images: [{ id: 'bigben', caption: 'in London' }, { id: 'taxi', caption: 'at the taxi stop' }],
    quiz: [
      { q: 'The film starts ___ 8 pm.', o: ['in', 'on', 'at', 'to'], a: 2, e: 'at + clock time.' },
      { q: 'We meet ___ Monday.', o: ['in', 'on', 'at', 'by'], a: 1, e: 'on + day.' },
      { q: 'She was born ___ 1998.', o: ['on', 'at', 'in', 'to'], a: 2, e: 'in + year.' },
      { q: 'The keys are ___ the table.', o: ['in', 'on', 'at', 'of'], a: 1, e: 'on the table.' },
      { q: 'I’m ___ home now.', o: ['in', 'on', 'at', 'to'], a: 2, e: 'at home.' },
      { q: 'We’re going on holiday ___ week.', o: ['next', 'in next', 'on next', 'at next'], a: 0, e: 'no preposition before next.' },
    ],
    practice: [
      { t: 'match', pairs: [['at', 'six o’clock'], ['on', 'Friday'], ['in', 'summer'], ['in', 'the morning']] },
      { t: 'type', q: 'I was born ___ 5 May. (in / on / at)', a: ['on'] },
      { t: 'order', words: ['The', 'keys', 'are', 'on', 'the', 'table'], a: 'The keys are on the table' },
    ],
    ww: ['prepositions-of-time', 'in-on-at'],
    links: [{ ...EF }],
  },
  {
    id: 'a2-hotel', level: 'A2', emoji: '🏨', title: 'Booking a hotel & phone calls',
    intro: 'I’d like to book a room… Could you repeat that?',
    lesson: `
      <p><span class="ex">I’d like to book a double room for two nights.</span> <span class="ex">Is breakfast included?</span> <span class="ex">What time is check-out?</span></p>
      <p><b>On the phone</b>: <i>Hello, this is Anna. / Could I speak to…? / Could you repeat that, please? / Hold on, please.</i></p>
      <div class="tip">Spell names: A as in Apple… or simply letter by letter. <i>That’s S-M-I-T-H.</i></div>`,
    images: [{ id: 'livingroom', caption: 'a comfortable room' }, { id: 'suitcase', caption: 'my suitcase' }, { id: 'passport', caption: 'Here is my passport.' }],
    quiz: [
      { q: 'I’d like to ___ a room for two nights.', o: ['book', 'booking', 'books', 'booked'], a: 0, e: 'I’d like to book.' },
      { q: '“Is breakfast ___?” — “Yes, it’s free.”', o: ['included', 'including', 'include', 'includes'], a: 0, e: 'included.' },
      { q: 'You didn’t hear. Say:', o: ['What?', 'Could you repeat that, please?', 'Again!', 'Speak!'], a: 1, e: 'Polite.' },
      { q: 'You leave the hotel: you ___.', o: ['check in', 'check out', 'check up', 'check on'], a: 1, e: 'check out.' },
      { q: 'On the phone: “___ is Anna.”', o: ['It', 'This', 'Here', 'That'], a: 1, e: 'This is Anna.' },
      { q: 'A room for two people with one big bed:', o: ['single', 'double', 'twin only', 'suite only'], a: 1, e: 'double room.' },
    ],
    practice: [
      { t: 'match', pairs: [['check in', 'arrive at the hotel'], ['check out', 'leave the hotel'], ['single room', 'one bed for one person'], ['double room', 'a big bed for two']] },
      { t: 'order', words: ['Could', 'you', 'repeat', 'that', 'please'], a: 'Could you repeat that please' },
      { t: 'type', q: 'What time is check-___?', a: ['out', 'in'] },
    ],
    ww: ['hotel', 'telephone-english'],
    links: [{ ...BBC }],
  },

  // ───────────── B1 ─────────────
  {
    id: 'b1-so-such', level: 'B1', emoji: '⚖️', title: 'So, such, too & enough',
    intro: 'so tired, such a long day, too hot, not warm enough.',
    lesson: `
      <ul>
        <li><b>so</b> + adjective/adverb: <i>so cold</i>, <i>so quickly</i></li>
        <li><b>such (a)</b> + (adj) + noun: <i>such a cold day</i>, <i>such beautiful weather</i></li>
        <li><b>too</b> + adj = more than we need (negative): <i>too hot to swim</i></li>
        <li>adj + <b>enough</b>: <i>warm enough</i>; <b>enough</b> + noun: <i>enough time</i></li>
      </ul>
      <p><span class="ex">It was so cold that we stayed in.</span> <span class="ex">It was such a cold day that we stayed in.</span></p>`,
    images: [{ id: 'desert', caption: 'It’s too hot to walk here.' }, { id: 'beach', caption: 'The water is warm enough to swim.' }],
    quiz: [
      { q: 'It was ___ a good film!', o: ['so', 'such', 'too', 'enough'], a: 1, e: 'such a + noun.' },
      { q: 'The tea is ___ hot. I can’t drink it.', o: ['so', 'too', 'enough', 'such'], a: 1, e: 'too = more than OK.' },
      { q: 'She isn’t old ___ to drive.', o: ['too', 'enough', 'so', 'such'], a: 1, e: 'adj + enough.' },
      { q: 'We don’t have ___ money.', o: ['too', 'so', 'enough', 'such'], a: 2, e: 'enough + noun.' },
      { q: 'It was ___ cold that we stayed in.', o: ['such', 'so', 'too', 'enough'], a: 1, e: 'so + adjective.' },
      { q: 'It was ___ cold day that we stayed in.', o: ['so', 'such a', 'such', 'too'], a: 1, e: 'such a + adj + noun.' },
    ],
    practice: [
      { t: 'match', pairs: [['so', '+ adjective'], ['such', '+ (a) + noun'], ['too', 'more than needed'], ['enough', 'sufficient']] },
      { t: 'type', q: 'It was ___ a nice day! (so / such)', a: ['such'] },
      { t: 'order', words: ['It', 'is', 'too', 'hot', 'to', 'walk'], a: 'It is too hot to walk' },
    ],
    ww: ['so-and-such', 'too-and-enough'],
    links: [{ ...EF }],
  },
  {
    id: 'b1-articles', level: 'B1', emoji: '🅰️', title: 'Articles: a, the, zero',
    intro: 'When to use a/an, the, or nothing.',
    lesson: `
      <ul>
        <li><b>a / an</b> — one of many, first mention: <i>I saw a dog.</i></li>
        <li><b>the</b> — specific / known / unique: <i>The dog was big. The sun. The Eiffel Tower.</i></li>
        <li><b>no article</b> — general plurals and uncountables: <i>Dogs are friendly. I love music.</i></li>
      </ul>
      <p>Also no article: most countries (France), meals (have breakfast), languages (speak English). But <b>the</b> USA, <b>the</b> UK, <b>the</b> Alps.</p>`,
    images: [{ id: 'eiffel', caption: 'the Eiffel Tower' }, { id: 'liberty', caption: 'the Statue of Liberty' }, { id: 'dog', caption: 'a dog' }],
    quiz: [
      { q: 'I saw ___ dog. ___ dog was big.', o: ['a / The', 'the / A', 'a / A', '— / The'], a: 0, e: 'first mention a, then the.' },
      { q: '___ sun rises in the east.', o: ['A', 'The', '—', 'An'], a: 1, e: 'unique → the.' },
      { q: 'I love ___ music.', o: ['a', 'the', '—', 'an'], a: 2, e: 'general → zero article.' },
      { q: 'She lives in ___ USA.', o: ['a', 'the', '—', 'an'], a: 1, e: 'the USA.' },
      { q: 'We have ___ breakfast at 8.', o: ['a', 'the', '—', 'an'], a: 2, e: 'meals → no article.' },
      { q: 'He plays ___ guitar.', o: ['a', 'the', '—', 'an'], a: 1, e: 'play the + instrument.' },
    ],
    practice: [
      { t: 'match', pairs: [['first mention', 'a / an'], ['unique thing', 'the'], ['general plural', 'no article'], ['the USA', 'the']] },
      { t: 'type', q: 'I saw a film. ___ film was great. (a / the)', a: ['the'] },
      { t: 'order', words: ['He', 'plays', 'the', 'guitar'], a: 'He plays the guitar' },
    ],
    ww: ['articles', 'a-an-the'],
    links: [{ ...EF }, { ...CAMBRIDGE }],
  },
  {
    id: 'b1-interview', level: 'B1', emoji: '💼', title: 'Job interviews & CVs',
    intro: 'Talk about skills, experience and strengths.',
    lesson: `
      <ul>
        <li><b>Skills</b>: I’m good at…, I’m experienced in…, I can work under pressure.</li>
        <li><b>Experience</b>: I have worked as… for three years. I used to be…</li>
        <li><b>Strengths</b>: reliable, hard-working, creative, organised, a team player.</li>
        <li><b>Questions</b>: Why do you want this job? What are your weaknesses? Where do you see yourself in five years?</li>
      </ul>
      <div class="tip">Use present perfect for experience: “I’ve managed a small team”, not “I managed” (unless you give a date).</div>`,
    images: [{ id: 'library', caption: 'a good CV is clear and short' }, { id: 'restaurant', caption: 'I have worked as a waiter.' }],
    quiz: [
      { q: 'I’m good ___ working in a team.', o: ['at', 'in', 'on', 'for'], a: 0, e: 'good at.' },
      { q: 'I ___ as a teacher for five years. (still true)', o: ['worked', 'have worked', 'was working', 'work'], a: 1, e: 'experience up to now → present perfect.' },
      { q: 'A person who is easy to trust is …', o: ['reliable', 'lazy', 'noisy', 'careless'], a: 0, e: 'reliable.' },
      { q: 'Where do you see ___ in five years?', o: ['you', 'yourself', 'your', 'themselves'], a: 1, e: 'yourself.' },
      { q: 'Why do you ___ this job?', o: ['want', 'wants', 'to want', 'wanting'], a: 0, e: 'do you want.' },
      { q: 'CV stands for …', o: ['curriculum vitae', 'certified view', 'current value', 'company visit'], a: 0, e: 'curriculum vitae.' },
    ],
    practice: [
      { t: 'match', pairs: [['reliable', 'you can trust'], ['creative', 'full of ideas'], ['organised', 'well planned'], ['experienced', 'has done it before']] },
      { t: 'order', words: ['I', 'am', 'good', 'at', 'working', 'in', 'a', 'team'], a: 'I am good at working in a team' },
      { t: 'type', q: 'Where do you see ___ in five years? (reflexive)', a: ['yourself'] },
    ],
    ww: ['job-interview', 'cv-and-resume'],
    links: [{ ...bbc('intermediate', 'Work and careers.') }],
  },
  {
    id: 'b1-environment', level: 'B1', emoji: '🌳', title: 'Environment & nature',
    intro: 'Pollution, recycling and what we should do.',
    lesson: `
      <p><b>Vocabulary</b>: pollution, recycle, waste, climate change, energy, endangered, protect, reduce, reuse.</p>
      <p><span class="ex">We should recycle more plastic.</span> <span class="ex">If we don’t act now, many animals will disappear.</span> <span class="ex">Governments ought to protect forests.</span></p>
      <div class="tip">3 R’s: <b>Reduce – Reuse – Recycle</b>.</div>`,
    images: [{ id: 'tree', caption: 'Trees give us oxygen.' }, { id: 'lake', caption: 'We must keep lakes clean.' }, { id: 'penguin', caption: 'Penguins need cold seas.' }],
    quiz: [
      { q: 'We should ___ plastic bottles.', o: ['recycle', 'recycling', 'to recycle', 'recycled'], a: 0, e: 'should + base verb.' },
      { q: 'An animal in danger of disappearing is …', o: ['endangered', 'wild', 'domestic', 'common'], a: 0, e: 'endangered.' },
      { q: 'If we don’t act now, many animals ___ disappear.', o: ['will', 'would', 'did', 'are'], a: 0, e: 'first conditional.' },
      { q: 'Reduce, ___, Recycle.', o: ['Reuse', 'Remove', 'Replace', 'Return'], a: 0, e: 'Reuse.' },
      { q: 'Dirty air and water is called …', o: ['pollution', 'weather', 'climate', 'recycling'], a: 0, e: 'pollution.' },
      { q: 'Governments ___ to protect forests.', o: ['ought', 'should to', 'must to', 'can to'], a: 0, e: 'ought to.' },
    ],
    practice: [
      { t: 'match', pairs: [['reduce', 'use less'], ['reuse', 'use again'], ['recycle', 'turn into new things'], ['pollution', 'dirty air or water']] },
      { t: 'type', q: 'Governments ought ___ protect forests. (to / for)', a: ['to'] },
      { t: 'order', words: ['We', 'should', 'recycle', 'more', 'plastic'], a: 'We should recycle more plastic' },
    ],
    ww: ['environment', 'recycling'],
    links: [{ ...BBC }, { title: 'Wikipedia — Recycling', url: 'https://en.wikipedia.org/wiki/Recycling', note: 'Background reading (CC BY-SA).' }],
  },

  // ───────────── B2 ─────────────
  {
    id: 'b2-causative', level: 'B2', emoji: '💇', title: 'Causative: have / get something done',
    intro: 'I had my hair cut. She got her car repaired.',
    lesson: `
      <p><b>have / get + object + past participle</b> — someone else does it for you:</p>
      <p><span class="ex">I had my hair cut yesterday.</span> <span class="ex">She’s getting her car repaired.</span> <span class="ex">We’re going to have the house painted.</span></p>
      <p>Question: <i>Where do you have your hair cut?</i> / Negative: <i>I haven’t had it checked.</i></p>
      <div class="tip">Compare: “I cut my hair” (I did it myself) vs “I had my hair cut” (a hairdresser did it).</div>`,
    images: [{ id: 'taxi', caption: 'I had my car washed.' }, { id: 'castle', caption: 'They had the castle restored.' }],
    quiz: [
      { q: 'I ___ my hair cut yesterday.', o: ['had', 'have', 'did', 'was'], a: 0, e: 'had + object + pp.' },
      { q: 'She ___ her car repaired last week.', o: ['got', 'made', 'did', 'was'], a: 0, e: 'got + object + pp.' },
      { q: 'We’re going to have the house ___.', o: ['paint', 'painted', 'painting', 'to paint'], a: 1, e: 'past participle.' },
      { q: 'Which means “a hairdresser cut it”?', o: ['I cut my hair.', 'I had my hair cut.', 'My hair cut.', 'I have cut hair.'], a: 1, e: 'causative.' },
      { q: 'Where do you have your eyes ___?', o: ['test', 'tested', 'testing', 'to test'], a: 1, e: 'tested.' },
      { q: 'He ___ his phone stolen on the bus. (bad luck)', o: ['had', 'did', 'made', 'was'], a: 0, e: 'have + pp can also show bad experiences.' },
    ],
    practice: [
      { t: 'match', pairs: [['cut my hair myself', 'I cut my hair.'], ['hairdresser cuts it', 'I had my hair cut.'], ['mechanic repairs it', 'I got my car repaired.'], ['someone steals it', 'I had my phone stolen.']] },
      { t: 'type', q: 'I had my car ___ (wash) yesterday.', a: ['washed'] },
      { t: 'order', words: ['She', 'had', 'her', 'hair', 'cut'], a: 'She had her hair cut' },
    ],
    ww: ['causative-have', 'have-something-done'],
    links: [{ ...bbc('upper-intermediate', 'Causative units.') }, { ...EF }],
  },
  {
    id: 'b2-future-perfect', level: 'B2', emoji: '🔭', title: 'Future perfect & continuous',
    intro: 'By 2030 I will have graduated. This time tomorrow I’ll be flying.',
    lesson: `
      <ul>
        <li><b>will have + pp</b> — finished before a future time: <i>By Friday I will have finished.</i></li>
        <li><b>will be + -ing</b> — in progress at a future time: <i>This time tomorrow I’ll be lying on a beach.</i></li>
        <li><b>will have been + -ing</b> — duration up to a future time: <i>In June we will have been living here for ten years.</i></li>
      </ul>
      <p>Time words: <b>by</b>, <b>by the time</b>, <b>this time next week</b>, <b>in two years’ time</b>.</p>`,
    images: [{ id: 'plane', caption: 'This time tomorrow I’ll be flying.' }, { id: 'beach', caption: 'Next week I’ll be lying on a beach.' }],
    quiz: [
      { q: 'By Friday I ___ the report.', o: ['will finish', 'will have finished', 'am finishing', 'will be finish'], a: 1, e: 'finished before Friday.' },
      { q: 'This time tomorrow I ___ on a plane.', o: ['will be sitting', 'will have sat', 'sit', 'sat'], a: 0, e: 'in progress → will be + -ing.' },
      { q: 'In June we ___ here for ten years.', o: ['will live', 'will have been living', 'are living', 'live'], a: 1, e: 'duration → will have been + -ing.' },
      { q: 'By the time you arrive, we ___ dinner.', o: ['will cook', 'will have cooked', 'cooked', 'are cooking'], a: 1, e: 'by the time + future perfect.' },
      { q: 'Which is future in progress?', o: ['I will have left.', 'I will be leaving.', 'I left.', 'I leave.'], a: 1, e: 'will be leaving.' },
      { q: 'In two years’ time she ___ her degree.', o: ['will have got', 'will have be', 'will getting', 'got'], a: 0, e: 'will have got(ten).' },
    ],
    practice: [
      { t: 'match', pairs: [['will have + pp', 'finished before a future time'], ['will be + -ing', 'in progress then'], ['will have been + -ing', 'duration up to then']] },
      { t: 'type', q: 'By 2030 I ___ (graduate). Write: “will have graduated”.', a: ['will have graduated'] },
      { t: 'order', words: ['By', 'Friday', 'I', 'will', 'have', 'finished'], a: 'By Friday I will have finished' },
    ],
    ww: ['future-perfect', 'future-continuous'],
    links: [{ ...CAMBRIDGE }, { ...EF }],
  },
  {
    id: 'b2-non-defining', level: 'B2', emoji: '➕', title: 'Non-defining relative clauses',
    intro: 'My sister, who lives in Rome, is a doctor.',
    lesson: `
      <p><b>Defining</b> (necessary): <i>The man who called is here.</i> — no commas.</p>
      <p><b>Non-defining</b> (extra info): <i>Paris, <u>which is the capital of France</u>, is beautiful.</i> — commas, and you cannot use <b>that</b>.</p>
      <ul>
        <li><b>which</b> can refer to a whole clause: <i>He passed, which surprised everyone.</i></li>
        <li><b>whom</b> (formal object): <i>My boss, whom I respect, retired.</i></li>
        <li><b>preposition + which</b>: <i>The house in which I was born…</i></li>
      </ul>`,
    images: [{ id: 'eiffel', caption: 'The Eiffel Tower, which was completed in 1889, is in Paris.' }, { id: 'sydney', caption: 'The Opera House, which opened in 1973, is a UNESCO site.' }],
    quiz: [
      { q: 'Paris, ___ is the capital of France, is beautiful.', o: ['that', 'which', 'what', 'who'], a: 1, e: 'non-defining: which, with commas.' },
      { q: 'My sister, ___ lives in Rome, is a doctor.', o: ['that', 'who', 'which', 'whom'], a: 1, e: 'who for people.' },
      { q: 'He passed the exam, ___ surprised everyone.', o: ['that', 'what', 'which', 'who'], a: 2, e: 'which = the whole clause.' },
      { q: 'Which uses commas correctly?', o: ['The book, that I bought, is great.', 'The book, which I bought, is great.', 'The book which, I bought is great.', 'The book which I bought, is great.'], a: 1, e: 'Non-defining needs which + commas.' },
      { q: 'The house ___ I was born is old.', o: ['in which', 'which in', 'where in', 'that in'], a: 0, e: 'in which.' },
      { q: 'My boss, ___ I respect, retired.', o: ['whom', 'which', 'whose', 'where'], a: 0, e: 'whom = formal object.' },
    ],
    practice: [
      { t: 'match', pairs: [['defining', 'no commas'], ['non-defining', 'commas, extra info'], ['which (clause)', 'refers to the whole sentence'], ['whom', 'formal object']] },
      { t: 'type', q: 'Rome, ___ is in Italy, is old. (that / which)', a: ['which'] },
      { t: 'order', words: ['Paris', 'which', 'is', 'in', 'France', 'is', 'beautiful'], a: 'Paris which is in France is beautiful' },
    ],
    ww: ['non-defining-relative-clauses', 'relative-clauses'],
    links: [{ ...CAMBRIDGE }],
  },
  {
    id: 'b2-debate', level: 'B2', emoji: '🌍', title: 'Debating: environment & society',
    intro: 'Argue for and against: advantages, drawbacks, conclusions.',
    lesson: `
      <ul>
        <li><b>Introduce</b>: There’s a lot of debate about… / It is often argued that…</li>
        <li><b>For</b>: One advantage is… / Supporters claim… / A further point is…</li>
        <li><b>Against</b>: On the other hand… / Critics point out that… / The main drawback is…</li>
        <li><b>Conclude</b>: All things considered… / On balance, I would argue that…</li>
      </ul>
      <div class="tip">Support each point with a reason + an example: <i>…because…; for instance…</i></div>`,
    images: [{ id: 'desert', caption: 'Climate change is causing deserts to grow.' }, { id: 'tree', caption: 'Planting trees: a simple solution?' }, { id: 'lake', caption: 'Protecting fresh water' }],
    quiz: [
      { q: 'Best phrase to give an opposing view:', o: ['Moreover,', 'On the other hand,', 'For instance,', 'In addition,'], a: 1, e: 'contrast.' },
      { q: '“On balance, I would argue that…” is used to …', o: ['introduce', 'give an example', 'conclude', 'add a point'], a: 2, e: 'conclusion.' },
      { q: 'A synonym for “disadvantage”:', o: ['benefit', 'drawback', 'plus', 'asset'], a: 1, e: 'drawback.' },
      { q: '“It is often ___ that cities are noisy.”', o: ['argued', 'arguing', 'argue', 'argues'], a: 0, e: 'It is argued that…' },
      { q: 'Give an example:', o: ['However,', 'For instance,', 'Although,', 'Despite,'], a: 1, e: 'For instance.' },
      { q: 'Critics ___ out that the cost is too high.', o: ['point', 'say to', 'show', 'put'], a: 0, e: 'point out.' },
    ],
    practice: [
      { t: 'match', pairs: [['One advantage is…', 'for'], ['The main drawback is…', 'against'], ['For instance,', 'example'], ['All things considered,', 'conclusion']] },
      { t: 'type', q: 'It is often ___ that cities are noisy. (argue → participle)', a: ['argued'] },
      { t: 'order', words: ['On', 'the', 'other', 'hand', 'it', 'is', 'expensive'], a: 'On the other hand it is expensive' },
    ],
    ww: ['debate', 'for-and-against'],
    links: [{ ...CAMBRIDGE }, { ...BBC }],
  },

  // ───────────── C1 ─────────────
  {
    id: 'c1-mixed-conditionals', level: 'C1', emoji: '🔀', title: 'Mixed conditionals',
    intro: 'If I had studied medicine, I would be a doctor now.',
    lesson: `
      <ul>
        <li><b>Past → present</b>: if + past perfect, would + base: <i>If I had taken that job, I would be rich now.</i></li>
        <li><b>Present → past</b>: if + past simple, would have + pp: <i>If she were more careful, she wouldn’t have crashed.</i></li>
      </ul>
      <div class="tip">Ask yourself: is the <b>condition</b> in the past or present, and is the <b>result</b> in the past or present?</div>`,
    images: [{ id: 'everest', caption: 'If I had trained harder, I would be on the summit.' }],
    quiz: [
      { q: 'If I had studied medicine, I ___ a doctor now.', o: ['would be', 'would have been', 'will be', 'am'], a: 0, e: 'past condition → present result.' },
      { q: 'If she ___ more careful, she wouldn’t have crashed.', o: ['was being', 'were', 'is', 'had been'], a: 1, e: 'present trait → past result.' },
      { q: 'If we hadn’t missed the bus, we ___ here now.', o: ['would be', 'will be', 'would have been', 'are'], a: 0, e: 'mixed.' },
      { q: 'Which is mixed?', o: ['If it rains, I stay.', 'If I knew, I would tell.', 'If I had known, I would be angry now.', 'If I had known, I would have told.'], a: 2, e: 'past + present.' },
      { q: 'If he ___ rich, he wouldn’t have worked so hard.', o: ['were', 'had been', 'was being', 'is'], a: 0, e: 'present state.' },
      { q: 'I’d be fluent now if I ___ lessons earlier.', o: ['started', 'had started', 'would start', 'start'], a: 1, e: 'had started.' },
    ],
    practice: [
      { t: 'match', pairs: [['past condition → present result', 'If I had left, I would be there now.'], ['present condition → past result', 'If I were taller, I would have played.'], ['third conditional', 'If I had known, I would have told you.']] },
      { t: 'type', q: 'If I had taken the job, I ___ rich now. (be) Write “would be”.', a: ['would be'] },
      { t: 'order', words: ['If', 'I', 'had', 'studied', 'I', 'would', 'be', 'a', 'doctor', 'now'], a: 'If I had studied I would be a doctor now' },
    ],
    ww: ['mixed-conditionals', 'conditionals'],
    links: [{ ...CAMBRIDGE }, { ...bbc('towards-advanced', 'Conditional structures.') }],
  },
  {
    id: 'c1-adjective-order', level: 'C1', emoji: '🔤', title: 'Adjective order & gradable adjectives',
    intro: 'A beautiful old Italian car; very tired vs absolutely exhausted.',
    lesson: `
      <p><b>Order</b>: opinion → size → age → shape → colour → origin → material → purpose + noun.</p>
      <p><span class="ex">a lovely small old round red Italian wooden table</span> (use at most 2–3 in real life)</p>
      <p><b>Gradable</b> (very big) vs <b>extreme/ungradable</b> (huge): <i>very tired / absolutely exhausted; very good / absolutely brilliant.</i></p>
      <div class="tip">You can say <b>very cold</b> but not “very freezing”; use <b>absolutely, completely, utterly</b> with extreme adjectives.</div>`,
    images: [{ id: 'castle', caption: 'a magnificent old stone castle' }, { id: 'tea', caption: 'a small white porcelain cup' }],
    quiz: [
      { q: 'Choose the correct order.', o: ['a red big car', 'a big red car', 'a car big red', 'a red car big'], a: 1, e: 'size before colour.' },
      { q: '___ exhausted.', o: ['Very', 'Absolutely', 'Too much', 'Really very'], a: 1, e: 'extreme adjective.' },
      { q: 'a lovely ___ house (old / small)', o: ['old small', 'small old', 'small and oldest', 'oldest small'], a: 1, e: 'size before age.' },
      { q: 'Which is ungradable?', o: ['big', 'cold', 'enormous', 'tired'], a: 2, e: 'enormous = extremely big.' },
      { q: 'a ___ wooden table', o: ['wooden beautiful', 'beautiful', 'wooden beautiful old', 'table'], a: 1, e: 'opinion before material (beautiful wooden table).' },
      { q: 'The film was ___ brilliant.', o: ['very', 'absolutely', 'so much', 'more'], a: 1, e: 'brilliant is extreme.' },
    ],
    practice: [
      { t: 'match', pairs: [['very big', 'gradable'], ['huge', 'extreme'], ['very tired', 'gradable'], ['exhausted', 'extreme']] },
      { t: 'order', words: ['a', 'beautiful', 'old', 'Italian', 'car'], a: 'a beautiful old Italian car' },
      { t: 'type', q: '“absolutely ___” goes with extreme adjectives: (freezing / cold)', a: ['freezing'] },
    ],
    ww: ['adjective-order', 'extreme-adjectives'],
    links: [{ ...CAMBRIDGE }, { ...EF }],
  },
  {
    id: 'c1-discourse', level: 'C1', emoji: '🧵', title: 'Discourse markers in speaking',
    intro: 'Well, actually, to be honest, as I was saying…',
    lesson: `
      <ul>
        <li><b>Buy time</b>: Well…, Let me think…, How can I put it?</li>
        <li><b>Correct yourself</b>: I mean…, or rather…, sorry, what I meant was…</li>
        <li><b>Change topic</b>: By the way…, Speaking of which…, Anyway…</li>
        <li><b>Be honest</b>: To be honest…, Frankly…, As a matter of fact…</li>
        <li><b>Summarise</b>: In short…, All in all…, The point is…</li>
      </ul>`,
    images: [{ id: 'restaurant', caption: 'Over dinner: “By the way, did you hear…?”' }],
    quiz: [
      { q: 'Which phrase changes the topic?', o: ['By the way,', 'To be honest,', 'In short,', 'I mean,'], a: 0, e: 'By the way.' },
      { q: '“I mean…” is used to …', o: ['correct or clarify yourself', 'end a talk', 'ask a question', 'greet'], a: 0, e: 'clarify.' },
      { q: 'You want time to think:', o: ['Well, let me think…', 'By the way,', 'Anyway,', 'In short,'], a: 0, e: 'buying time.' },
      { q: 'Return to the main subject:', o: ['Anyway,', 'Frankly,', 'Or rather,', 'For example,'], a: 0, e: 'Anyway.' },
      { q: '“As a matter of fact” introduces …', o: ['a surprising truth', 'an apology', 'a joke', 'a goodbye'], a: 0, e: 'emphasis on truth.' },
      { q: 'Best summary marker:', o: ['All in all,', 'By the way,', 'Well,', 'I mean,'], a: 0, e: 'All in all.' },
    ],
    practice: [
      { t: 'match', pairs: [['By the way', 'change topic'], ['Anyway', 'return to topic'], ['To be honest', 'sincerity'], ['All in all', 'summary']] },
      { t: 'order', words: ['To', 'be', 'honest', 'I', 'disagree'], a: 'To be honest I disagree' },
      { t: 'type', q: '“By the ___, did you hear the news?”', a: ['way'] },
    ],
    ww: ['discourse-markers', 'fillers-and-linking'],
    links: [{ ...BBC }, { ...CAMBRIDGE }],
  },
  {
    id: 'c1-conditional-alt', level: 'C1', emoji: '🧩', title: 'Alternatives to “if”',
    intro: 'Provided that, as long as, otherwise, but for, supposing…',
    lesson: `
      <ul>
        <li><b>provided / providing (that), as long as</b> = only if: <i>You can go provided that you’re back by ten.</i></li>
        <li><b>unless</b> = if not: <i>Unless you hurry, you’ll miss it.</i></li>
        <li><b>otherwise / or else</b>: <i>Hurry up, otherwise you’ll miss it.</i></li>
        <li><b>but for</b> + noun = if it hadn’t been for: <i>But for your help, I’d have failed.</i></li>
        <li><b>supposing / what if</b>: <i>Supposing it rains, what shall we do?</i></li>
      </ul>`,
    images: [{ id: 'rain', caption: 'Supposing it rains, what shall we do?' }],
    quiz: [
      { q: 'You can go ___ you’re back by ten.', o: ['provided that', 'unless', 'otherwise', 'but for'], a: 0, e: 'only if.' },
      { q: '___ you hurry, you’ll miss the train.', o: ['Unless', 'Provided', 'Supposing that', 'Only'], a: 0, e: 'unless = if not.' },
      { q: 'Hurry up, ___ you’ll be late.', o: ['otherwise', 'unless', 'provided', 'as long'], a: 0, e: 'otherwise = if not.' },
      { q: '___ your help, I would have failed.', o: ['But for', 'Unless', 'As long as', 'Otherwise'], a: 0, e: 'but for + noun.' },
      { q: '“What if it rains?” is similar to …', o: ['Supposing it rains…', 'Unless it rains…', 'Provided it rains…', 'But for rain…'], a: 0, e: 'supposing.' },
      { q: 'As long ___ you’re careful, you’ll be fine.', o: ['as', 'that', 'to', 'for'], a: 0, e: 'as long as.' },
    ],
    practice: [
      { t: 'match', pairs: [['unless', 'if not'], ['provided that', 'only if'], ['otherwise', 'or else'], ['but for', 'if it hadn’t been for']] },
      { t: 'type', q: 'You can go ___ that you’re back by ten. (provided / unless)', a: ['provided'] },
      { t: 'order', words: ['Unless', 'you', 'hurry', 'you', 'will', 'miss', 'it'], a: 'Unless you hurry you will miss it' },
    ],
    ww: ['conditionals-alternatives', 'unless-provided-as-long-as'],
    links: [{ ...EF }, { ...CAMBRIDGE }],
  },

  // ───────────── C2 ─────────────
  {
    id: 'c2-body-idioms', level: 'C2', emoji: '🫀', title: 'Idioms with body parts',
    intro: 'Keep an eye on, cost an arm and a leg, pull someone’s leg.',
    lesson: `
      <ul>
        <li><b>cost an arm and a leg</b> — be very expensive</li>
        <li><b>pull someone’s leg</b> — joke / tease</li>
        <li><b>keep an eye on</b> — watch carefully</li>
        <li><b>cold feet</b> — sudden fear before something important</li>
        <li><b>on the tip of my tongue</b> — almost remembered</li>
        <li><b>keep your chin up</b> — stay positive</li>
        <li><b>an eye for an eye</b> — revenge in equal measure</li>
      </ul>`,
    images: [{ id: 'taxi', caption: 'That taxi cost an arm and a leg!' }, { id: 'swimming', caption: 'He got cold feet before the race.' }],
    quiz: [
      { q: '“It cost an arm and a leg” means it was …', o: ['dangerous', 'very expensive', 'painful', 'free'], a: 1, e: 'very expensive.' },
      { q: '“I’m only pulling your leg” means …', o: ['I’m joking', 'I’m angry', 'I’m helping', 'I’m leaving'], a: 0, e: 'joking.' },
      { q: '“Get cold feet” = …', o: ['feel the cold', 'become nervous and back out', 'be tired', 'run away fast'], a: 1, e: 'sudden fear.' },
      { q: '“On the tip of my tongue” means …', o: ['I can’t speak', 'I almost remember it', 'it tastes bad', 'I’m lying'], a: 1, e: 'almost remembered.' },
      { q: 'Keep an ___ on the kids.', o: ['eye', 'ear', 'arm', 'hand'], a: 0, e: 'keep an eye on.' },
      { q: '“Keep your chin up!” means …', o: ['Look up', 'Stay positive', 'Be proud', 'Be quiet'], a: 1, e: 'stay positive.' },
    ],
    practice: [
      { t: 'match', pairs: [['cost an arm and a leg', 'very expensive'], ['pull someone’s leg', 'tease'], ['cold feet', 'sudden nerves'], ['keep an eye on', 'watch']] },
      { t: 'type', q: 'Keep your ___ up! (positive)', a: ['chin'] },
    ],
    ww: ['body-idioms', 'idioms'],
    links: [{ title: 'Wikipedia — Idiom', url: 'https://en.wikipedia.org/wiki/Idiom', note: 'Background reading (CC BY-SA).' }, { ...BBC }],
  },
  {
    id: 'c2-euphemism', level: 'C2', emoji: '🕊️', title: 'Euphemisms & tactful language',
    intro: 'Pass away, let go, between jobs — saying difficult things gently.',
    lesson: `
      <ul>
        <li><b>die</b> → pass away / pass on</li>
        <li><b>fired</b> → let go / made redundant</li>
        <li><b>old</b> → elderly / senior</li>
        <li><b>fat</b> → big-boned / curvy (careful!)</li>
        <li><b>unemployed</b> → between jobs</li>
        <li><b>toilet</b> → restroom / bathroom</li>
      </ul>
      <div class="tip">Euphemisms soften; <b>dysphemisms</b> harden (“kick the bucket”). Choose by audience and situation.</div>`,
    images: [{ id: 'hospital', caption: 'Hospital staff use tactful language.' }],
    quiz: [
      { q: '“Pass away” is a euphemism for …', o: ['leave', 'die', 'sleep', 'retire'], a: 1, e: 'die.' },
      { q: '“Let go” (about an employee) means …', o: ['promoted', 'dismissed', 'trained', 'hired'], a: 1, e: 'dismissed.' },
      { q: 'A polite word for “old” people:', o: ['ancient', 'elderly', 'aged badly', 'decrepit'], a: 1, e: 'elderly.' },
      { q: '“Between jobs” means …', o: ['unemployed', 'retired', 'on holiday', 'self-employed'], a: 0, e: 'unemployed.' },
      { q: 'A euphemism is …', o: ['a harsh word', 'a softer word for something unpleasant', 'a slang word', 'a legal term'], a: 1, e: 'soft substitute.' },
      { q: '“Kick the bucket” is …', o: ['a polite euphemism', 'a blunt, informal expression for dying', 'a sport', 'a formal phrase'], a: 1, e: 'blunt, informal.' },
    ],
    practice: [
      { t: 'match', pairs: [['die', 'pass away'], ['fired', 'let go'], ['unemployed', 'between jobs'], ['old', 'elderly']] },
      { t: 'type', q: 'Another word for “restroom”: bath___', a: ['bathroom'] },
    ],
    ww: ['euphemisms', 'polite-language'],
    links: [{ title: 'Wikipedia — Euphemism', url: 'https://en.wikipedia.org/wiki/Euphemism', note: 'Background reading (CC BY-SA).' }, { ...CAMBRIDGE }],
  },
  {
    id: 'c2-word-stress', level: 'C2', emoji: '🔊', title: 'Word stress & intonation',
    intro: 'REcord vs reCORD: stress can change meaning.',
    lesson: `
      <ul>
        <li><b>Noun / verb pairs</b>: a REcord / to reCORD, a PREsent / to preSENT, an Object / to obJECT.</li>
        <li>Most 2-syllable <b>nouns & adjectives</b> → stress on the 1st syllable: TAble, HAPpy.</li>
        <li>Most 2-syllable <b>verbs</b> → stress on the 2nd: beGIN, reLAX.</li>
        <li><b>Suffixes</b>: -tion/-sion → stress before it: eduCAtion; -ic → before: ecoNOMic.</li>
        <li><b>Intonation</b>: falling ↘ for statements & wh-questions; rising ↗ for yes/no questions.</li>
      </ul>`,
    images: [{ id: 'piano', caption: 'The pi-AN-o? No: PI-an-o… check the stress!' }],
    quiz: [
      { q: 'The noun “record” is stressed on the …', o: ['first syllable', 'second syllable', 'both', 'neither'], a: 0, e: 'REcord.' },
      { q: 'The verb “present” is stressed on the …', o: ['first syllable', 'second syllable', 'both', 'neither'], a: 1, e: 'preSENT.' },
      { q: 'Words ending in -tion are stressed …', o: ['on the -tion', 'on the syllable before -tion', 'on the first syllable always', 'never'], a: 1, e: 'eduCAtion.' },
      { q: 'Yes/no questions usually have …', o: ['falling intonation', 'rising intonation', 'flat intonation', 'no intonation'], a: 1, e: 'rising ↗.' },
      { q: 'Which word is stressed on the 2nd syllable?', o: ['TAble', 'HAPpy', 'beGIN', 'WINdow'], a: 2, e: 'verbs: beGIN.' },
      { q: 'Wh-questions typically end with …', o: ['rising intonation', 'falling intonation', 'a pause', 'whisper'], a: 1, e: 'falling ↘.' },
    ],
    practice: [
      { t: 'match', pairs: [['REcord', 'noun'], ['reCORD', 'verb'], ['PREsent', 'noun / gift'], ['preSENT', 'verb / to give']] },
      { t: 'type', q: 'Yes/no questions: rising or falling?', a: ['rising'] },
    ],
    ww: ['word-stress', 'pronunciation'],
    links: [{ ...BBC, note: 'Pronunciation videos.' }, { ...CAMBRIDGE }],
  },
  {
    id: 'c2-roots', level: 'C2', emoji: '🏛️', title: 'Latin & Greek roots',
    intro: 'port, spect, bene, mal, tele — decode thousands of words.',
    lesson: `
      <ul>
        <li><b>port</b> (carry): transport, export, portable</li>
        <li><b>spect</b> (look): inspect, spectator, perspective</li>
        <li><b>dict</b> (say): predict, dictate, contradict</li>
        <li><b>bene / mal</b> (good / bad): benefit, benevolent / malfunction, malicious</li>
        <li><b>tele</b> (far): telephone, television, telescope</li>
        <li><b>graph</b> (write): photograph, biography, autograph</li>
        <li><b>bio</b> (life), <b>geo</b> (earth), <b>chrono</b> (time)</li>
      </ul>
      <div class="tip">Learning roots lets you guess the meaning of unfamiliar academic words.</div>`,
    images: [{ id: 'colosseum', caption: 'Many English words come from Latin, the language of Rome.' }, { id: 'library', caption: 'Libraries are full of Latin and Greek roots.' }],
    quiz: [
      { q: 'The root “port” means …', o: ['carry', 'look', 'say', 'write'], a: 0, e: 'carry.' },
      { q: '“Spectator” comes from the root meaning …', o: ['say', 'look', 'carry', 'good'], a: 1, e: 'spect = look.' },
      { q: '“Predict” = pre- (before) + dict ( ___ )', o: ['write', 'say', 'look', 'carry'], a: 1, e: 'say before.' },
      { q: 'Which word has the root meaning “far”?', o: ['telescope', 'portable', 'benefit', 'photograph'], a: 0, e: 'tele = far.' },
      { q: 'The prefix “mal-” means …', o: ['good', 'bad', 'big', 'again'], a: 1, e: 'bad.' },
      { q: '“Biography” = bio (life) + graph ( ___ )', o: ['write', 'look', 'carry', 'say'], a: 0, e: 'life writing.' },
    ],
    practice: [
      { t: 'match', pairs: [['port', 'carry'], ['spect', 'look'], ['dict', 'say'], ['graph', 'write']] },
      { t: 'type', q: '“Benefit”: bene = ___ (good / bad)', a: ['good'] },
      { t: 'match', pairs: [['tele', 'far'], ['bio', 'life'], ['geo', 'earth'], ['chrono', 'time']] },
    ],
    ww: ['latin-and-greek-roots', 'word-roots'],
    links: [{ title: 'Wikipedia — List of Greek and Latin roots in English', url: 'https://en.wikipedia.org/wiki/List_of_Greek_and_Latin_roots_in_English', note: 'Background reading (CC BY-SA).' }, { ...CAMBRIDGE }],
  },
];
