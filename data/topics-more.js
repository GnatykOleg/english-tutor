// Third batch of topics (3 more per level). Same shape as topics-extra.js.
const BBC = { title: 'BBC Learning English', url: 'https://www.bbc.co.uk/learningenglish', note: 'Free lessons, videos and quizzes.' };
const CAMBRIDGE = { title: 'Cambridge English — free learning resources', url: 'https://www.cambridgeenglish.org/learning-english/', note: 'Practice activities and games.' };
const EF = { title: 'EF English grammar guides', url: 'https://www.ef.com/wwen/english-resources/english-grammar/', note: 'Short grammar explanations with examples.' };
const bbc = (slug, note) => ({ title: `BBC Learning English — ${slug} course`, url: `https://www.bbc.co.uk/learningenglish/english/course/${slug}`, note });

export const MORE = [
  // ───────────── A1 ─────────────
  {
    id: 'a1-animals', level: 'A1', emoji: '🦁', title: 'Wild & farm animals',
    intro: 'Name animals and say what they can do.',
    lesson: `
      <p><b>Animals</b>: lion, elephant, penguin, horse, butterfly, fish, bird, cow, sheep.</p>
      <p><span class="ex">A lion can run fast.</span> <span class="ex">A penguin can’t fly.</span> <span class="ex">Can a horse swim?</span></p>
      <p>Describe with <b>has got</b>: <span class="ex">An elephant has got big ears.</span></p>
      <div class="tip">Plural: one fish → two <b>fish</b>; one butterfly → two <b>butterflies</b>.</div>`,
    images: [{ id: 'lion', caption: 'a lion' }, { id: 'elephant', caption: 'an elephant' }, { id: 'penguin', caption: 'a penguin' }, { id: 'horse', caption: 'a horse' }, { id: 'butterfly', caption: 'a butterfly' }],
    quiz: [
      { q: 'A penguin ___ fly.', o: ['can', 'can’t', 'is', 'does'], a: 1, e: 'Penguins are birds that cannot fly.' },
      { q: 'An elephant ___ big ears.', o: ['have got', 'has got', 'is', 'are'], a: 1, e: 'it → has got.' },
      { q: '___ a horse run fast?', o: ['Can', 'Is', 'Does', 'Are'], a: 0, e: 'Can a horse …?' },
      { q: 'One butterfly, two ___.', o: ['butterflys', 'butterflies', 'butterfly', 'butterflyes'], a: 1, e: 'consonant + y → ies.' },
      { q: 'A lion is a ___ animal.', o: ['wild', 'farm', 'pet only', 'small'], a: 0, e: 'Lions live in the wild.' },
      { q: 'One fish, two ___.', o: ['fishes', 'fish', 'fishs', 'fishies'], a: 1, e: '“fish” is the usual plural.' },
    ],
    practice: [
      { t: 'match', pairs: [['🦁', 'lion'], ['🐘', 'elephant'], ['🐧', 'penguin'], ['🐴', 'horse']] },
      { t: 'order', words: ['A', 'penguin', 'can’t', 'fly'], a: 'A penguin can’t fly' },
      { t: 'type', q: 'One butterfly, two ___.', a: ['butterflies'] },
    ],
    ww: ['animals', 'can-or-cant'],
    links: [{ ...BBC }],
  },
  {
    id: 'a1-food-order', level: 'A1', emoji: '🍔', title: 'Ordering food & drinks',
    intro: 'I’d like… / Can I have…? in a café.',
    lesson: `
      <p><span class="ex">Can I have a burger, please?</span> <span class="ex">I’d like a glass of milk.</span> <span class="ex">Anything else?</span> <span class="ex">That’s five euros.</span></p>
      <p><b>Containers</b>: a glass of milk, a cup of tea, a slice of pizza, a piece of cheese, a bottle of water.</p>
      <div class="tip">I like / I’d like: “I like pizza” (in general) vs “I’d like a pizza” (I want one now, polite).</div>`,
    images: [{ id: 'hamburger', caption: 'a burger' }, { id: 'milk', caption: 'a glass of milk' }, { id: 'cheese', caption: 'some cheese' }, { id: 'orange', caption: 'an orange' }, { id: 'strawberry', caption: 'a strawberry' }, { id: 'carrot', caption: 'carrots' }],
    quiz: [
      { q: 'I’d ___ a cup of tea, please.', o: ['like', 'likes', 'liking', 'to like'], a: 0, e: 'I’d like …' },
      { q: 'A ___ of milk', o: ['glass', 'slice', 'piece', 'bag'], a: 0, e: 'a glass of milk.' },
      { q: 'A ___ of pizza', o: ['glass', 'slice', 'cup', 'bottle'], a: 1, e: 'a slice of pizza.' },
      { q: 'Waiter: “Anything ___?”', o: ['other', 'else', 'more else', 'another'], a: 1, e: 'Anything else?' },
      { q: 'Which is polite?', o: ['Give me a burger.', 'I want burger.', 'Can I have a burger, please?', 'Burger now.'], a: 2, e: 'Can I have …, please?' },
      { q: 'An orange is a ___.', o: ['vegetable', 'fruit', 'drink', 'meat'], a: 1, e: 'fruit.' },
    ],
    practice: [
      { t: 'match', pairs: [['a glass of', 'milk'], ['a slice of', 'pizza'], ['a cup of', 'tea'], ['a bottle of', 'water']] },
      { t: 'order', words: ['Can', 'I', 'have', 'a', 'burger', 'please'], a: 'Can I have a burger please' },
      { t: 'type', q: 'I’d ___ a coffee, please. (like)', a: ['like'] },
    ],
    ww: ['food-and-drink', 'at-the-restaurant'],
    links: [{ ...BBC }],
  },
  {
    id: 'a1-days-time', level: 'A1', emoji: '🕒', title: 'Days, months & telling time',
    intro: 'Monday to Sunday, January to December, o’clock.',
    lesson: `
      <p><b>Days</b>: Monday, Tuesday, Wednesday, Thursday, Friday, Saturday, Sunday.</p>
      <p><b>Time</b>: <span class="ex">It’s three o’clock.</span> <span class="ex">It’s half past seven (7:30).</span> <span class="ex">It’s quarter to nine (8:45).</span></p>
      <p>Prepositions: <b>on</b> Monday, <b>in</b> July, <b>at</b> 6 o’clock.</p>
      <div class="tip">What time is it? — It’s 10:15 = “quarter past ten”.</div>`,
    images: [{ id: 'sun', caption: 'The sun rises in the morning.' }, { id: 'moon', caption: 'The moon is out at night.' }],
    quiz: [
      { q: 'The day after Monday is …', o: ['Sunday', 'Tuesday', 'Wednesday', 'Friday'], a: 1, e: 'Tuesday.' },
      { q: 'I have English ___ Monday.', o: ['in', 'at', 'on', 'to'], a: 2, e: 'on + day.' },
      { q: 'My birthday is ___ July.', o: ['on', 'at', 'in', 'to'], a: 2, e: 'in + month.' },
      { q: '7:30 is …', o: ['half past seven', 'half to seven', 'seven past half', 'quarter past seven'], a: 0, e: 'half past seven.' },
      { q: 'The lesson starts ___ nine o’clock.', o: ['on', 'in', 'at', 'to'], a: 2, e: 'at + time.' },
      { q: '8:45 is …', o: ['quarter past eight', 'quarter to nine', 'half past eight', 'quarter to eight'], a: 1, e: 'quarter to nine.' },
    ],
    practice: [
      { t: 'match', pairs: [['on', 'Monday'], ['in', 'July'], ['at', '6 o’clock'], ['at', 'night']] },
      { t: 'type', q: 'It’s 7:30. It’s half ___ seven.', a: ['past'] },
      { t: 'order', words: ['What', 'time', 'is', 'it'], a: 'What time is it' },
    ],
    ww: ['telling-the-time', 'days-and-months'],
    links: [{ ...EF }],
  },

  // ───────────── A2 ─────────────
  {
    id: 'a2-weather', level: 'A2', emoji: '⛅', title: 'Weather & seasons',
    intro: 'It’s sunny, it’s raining — and what we’ll do.',
    lesson: `
      <p><b>Weather</b>: sunny, cloudy, rainy, windy, snowy, foggy, hot, cold, warm, cool.</p>
      <p><span class="ex">What’s the weather like? — It’s sunny and warm.</span> <span class="ex">It’s raining at the moment.</span> <span class="ex">It’ll be cold tomorrow.</span></p>
      <p><b>Seasons</b>: spring, summer, autumn (US: fall), winter.</p>
      <div class="tip">“It’s rain” ✗ → “It’s <b>rainy</b>” / “It <b>rains</b>” / “It’s <b>raining</b>”.</div>`,
    images: [{ id: 'sun', caption: 'It’s sunny.' }, { id: 'rain', caption: 'It’s raining.' }, { id: 'beach', caption: 'It’s hot — let’s go to the beach!' }, { id: 'rainbow', caption: 'a rainbow after the rain' }],
    quiz: [
      { q: 'What’s the weather ___ today?', o: ['like', 'as', 'alike', 'how'], a: 0, e: 'What’s the weather like?' },
      { q: 'Look! It ___.', o: ['rain', 'rains', 'is raining', 'is rain'], a: 2, e: 'happening now → continuous.' },
      { q: 'It’s ___ in winter. (low temperature)', o: ['hot', 'cold', 'sunny', 'windy'], a: 1, e: 'cold.' },
      { q: 'Tomorrow it ___ be sunny.', o: ['will', 'is', 'does', 'has'], a: 0, e: 'prediction → will.' },
      { q: 'Adjective from “rain”:', o: ['rainful', 'rainy', 'rainly', 'raining'], a: 1, e: 'rainy.' },
      { q: 'US word for “autumn”:', o: ['spring', 'fall', 'summer', 'harvest'], a: 1, e: 'fall.' },
    ],
    practice: [
      { t: 'match', pairs: [['☀️', 'sunny'], ['🌧️', 'rainy'], ['❄️', 'snowy'], ['💨', 'windy']] },
      { t: 'type', q: 'It’s ___ now. (rain, -ing form)', a: ['raining'] },
      { t: 'order', words: ['It', 'will', 'be', 'cold', 'tomorrow'], a: 'It will be cold tomorrow' },
    ],
    ww: ['weather', 'seasons'],
    links: [{ ...BBC }],
  },
  {
    id: 'a2-jobs', level: 'A2', emoji: '👩‍🏫', title: 'Jobs & workplaces',
    intro: 'What do you do? Where do you work?',
    lesson: `
      <p><span class="ex">What do you do? — I’m a teacher.</span> <span class="ex">She works in a hospital.</span> <span class="ex">He drives a taxi.</span></p>
      <p><b>Jobs</b>: teacher, doctor, nurse, firefighter, chef, pilot, farmer, driver.</p>
      <p><b>Places</b>: school, hospital, restaurant, fire station, farm, airport.</p>
      <div class="tip">With jobs use <b>a / an</b>: “She’s <b>a</b> doctor”, “He’s <b>an</b> engineer”.</div>`,
    images: [{ id: 'teacher', caption: 'A teacher works in a school.' }, { id: 'firefighter', caption: 'Firefighters fight fires.' }, { id: 'taxi', caption: 'A taxi driver drives a taxi.' }, { id: 'hospital', caption: 'Doctors work in a hospital.' }, { id: 'restaurant', caption: 'A chef works in a restaurant.' }],
    quiz: [
      { q: 'She’s ___ engineer.', o: ['a', 'an', 'the', '—'], a: 1, e: 'vowel sound → an.' },
      { q: 'A doctor works in a ___.', o: ['school', 'hospital', 'farm', 'restaurant'], a: 1, e: 'hospital.' },
      { q: '___ do you do? — I’m a teacher.', o: ['Who', 'What', 'Where', 'How'], a: 1, e: 'What do you do?' },
      { q: 'He ___ a taxi.', o: ['drive', 'drives', 'driving', 'is drive'], a: 1, e: 'he + drives.' },
      { q: 'A person who cooks in a restaurant:', o: ['pilot', 'chef', 'farmer', 'nurse'], a: 1, e: 'chef.' },
      { q: 'Firefighters work at a fire ___.', o: ['house', 'station', 'office', 'school'], a: 1, e: 'fire station.' },
    ],
    practice: [
      { t: 'match', pairs: [['teacher', 'school'], ['doctor', 'hospital'], ['chef', 'restaurant'], ['pilot', 'airport']] },
      { t: 'order', words: ['What', 'do', 'you', 'do'], a: 'What do you do' },
      { t: 'type', q: 'He drives a taxi. He is a taxi ___. (driver)', a: ['driver'] },
    ],
    ww: ['jobs', 'occupations'],
    links: [{ ...BBC }, { ...EF }],
  },
  {
    id: 'a2-directions', level: 'A2', emoji: '🧭', title: 'Asking for & giving directions',
    intro: 'Turn left, go straight on, it’s next to…',
    lesson: `
      <p><span class="ex">Excuse me, how do I get to the station?</span> <span class="ex">Go straight on.</span> <span class="ex">Turn left at the traffic lights.</span> <span class="ex">It’s on your right, opposite the bank.</span></p>
      <p><b>Useful</b>: turn left/right, go straight on, take the second turning, cross the bridge, at the corner, opposite, next to, behind.</p>
      <div class="tip">Polite: “Excuse me, could you tell me where the bank is?”</div>`,
    images: [{ id: 'eiffel', caption: 'Go straight on and you’ll see the tower.' }, { id: 'towerbridge', caption: 'Cross the bridge.' }, { id: 'taxi', caption: 'Take a taxi.' }],
    quiz: [
      { q: 'Excuse me, how ___ I get to the museum?', o: ['do', 'am', 'can to', 'does'], a: 0, e: 'How do I get to …?' },
      { q: '___ left at the traffic lights.', o: ['Turn', 'Go', 'Cross', 'Take'], a: 0, e: 'Turn left.' },
      { q: 'The bank is ___ the café. (across the street from)', o: ['opposite', 'on', 'between', 'under'], a: 0, e: 'opposite.' },
      { q: 'Go ___ on for two hundred metres.', o: ['straight', 'right', 'back', 'up'], a: 0, e: 'go straight on.' },
      { q: 'It’s on your ___. (the side of your right hand)', o: ['right', 'light', 'rite', 'write'], a: 0, e: 'right.' },
      { q: 'Which sentence is the most polite?', o: ['Where is bank?', 'Tell me the bank.', 'Could you tell me where the bank is?', 'Bank where?'], a: 2, e: 'Indirect question, polite.' },
    ],
    practice: [
      { t: 'match', pairs: [['⬅️', 'turn left'], ['➡️', 'turn right'], ['⬆️', 'go straight on'], ['🌉', 'cross the bridge']] },
      { t: 'order', words: ['Turn', 'left', 'at', 'the', 'traffic', 'lights'], a: 'Turn left at the traffic lights' },
      { t: 'type', q: 'The bank is ___ the café. (across the street)', a: ['opposite'] },
    ],
    ww: ['directions', 'prepositions-of-movement'],
    links: [{ ...BBC }],
  },

  // ───────────── B1 ─────────────
  {
    id: 'b1-opinions', level: 'B1', emoji: '🗣️', title: 'Giving opinions & agreeing',
    intro: 'In my opinion… I see what you mean, but…',
    lesson: `
      <ul>
        <li><b>Opinion</b>: I think / believe…, In my opinion…, As far as I’m concerned…</li>
        <li><b>Agree</b>: I agree. / Exactly! / You’re absolutely right. / So do I.</li>
        <li><b>Disagree politely</b>: I see what you mean, but… / I’m afraid I don’t agree. / That’s true, however…</li>
      </ul>
      <p><span class="ex">I’m not sure I agree.</span> <span class="ex">So do I. / Neither do I.</span></p>
      <div class="tip">“So + auxiliary + subject” agrees with a positive; “Neither + auxiliary + subject” with a negative.</div>`,
    images: [{ id: 'castle', caption: 'In my opinion, old castles are fascinating.' }, { id: 'colosseum', caption: 'I think the Colosseum is amazing.' }],
    quiz: [
      { q: '“I love pizza.” — “___ do I.”', o: ['So', 'Neither', 'Too', 'Also'], a: 0, e: 'positive → So do I.' },
      { q: '“I don’t like horror films.” — “___ do I.”', o: ['So', 'Neither', 'Either', 'Not'], a: 1, e: 'negative → Neither do I.' },
      { q: 'Which is a polite disagreement?', o: ['You’re wrong.', 'That’s stupid.', 'I see what you mean, but…', 'No way.'], a: 2, e: 'Softer.' },
      { q: '___ my opinion, it’s too expensive.', o: ['On', 'In', 'At', 'For'], a: 1, e: 'In my opinion.' },
      { q: '“I’ve never been to Rome.” — “___ have I.”', o: ['So', 'Neither', 'Either', 'Nor do'], a: 1, e: 'Neither have I.' },
      { q: 'As far as I’m ___, it’s a great idea.', o: ['concerned', 'concerning', 'concern', 'concerns'], a: 0, e: 'As far as I’m concerned.' },
    ],
    practice: [
      { t: 'match', pairs: [['I love pizza.', 'So do I.'], ['I don’t like rain.', 'Neither do I.'], ['I can swim.', 'So can I.'], ['I haven’t seen it.', 'Neither have I.']] },
      { t: 'type', q: '“I’m tired.” — “So ___ I.” (am / do)', a: ['am'] },
      { t: 'order', words: ['I', 'see', 'what', 'you', 'mean', 'but', 'I', 'disagree'], a: 'I see what you mean but I disagree' },
    ],
    ww: ['giving-opinions', 'agree-and-disagree'],
    links: [{ ...bbc('intermediate', 'Intermediate speaking units.') }],
  },
  {
    id: 'b1-health', level: 'B1', emoji: '🏊', title: 'Health, sport & advice',
    intro: 'Symptoms, sports and giving advice with should and ought to.',
    lesson: `
      <p><b>Sports</b>: play tennis/football, go swimming/running, do yoga.</p>
      <p><b>Health</b>: I have a headache / a cold / a sore throat. I feel dizzy.</p>
      <p><b>Advice</b>: <span class="ex">You should see a doctor.</span> <span class="ex">You’d better rest.</span> <span class="ex">If I were you, I’d drink more water.</span></p>
      <div class="tip">play + ball games, go + -ing activities, do + non-team activities.</div>`,
    images: [{ id: 'swimming', caption: 'go swimming' }, { id: 'tennis', caption: 'play tennis' }, { id: 'hospital', caption: 'see a doctor' }],
    quiz: [
      { q: 'I like to ___ tennis at weekends.', o: ['go', 'do', 'play', 'make'], a: 2, e: 'play + ball game.' },
      { q: 'She ___ swimming every Sunday.', o: ['plays', 'goes', 'does', 'makes'], a: 1, e: 'go swimming.' },
      { q: 'You look ill. You ___ see a doctor.', o: ['should', 'would', 'can', 'did'], a: 0, e: 'advice → should.' },
      { q: 'If I ___ you, I’d rest more.', o: ['am', 'was being', 'were', 'will be'], a: 2, e: 'If I were you…' },
      { q: 'You’d ___ take an umbrella.', o: ['better', 'best', 'good', 'rather to'], a: 0, e: 'You’d better + base verb.' },
      { q: 'I have a ___. My throat hurts.', o: ['headache', 'sore throat', 'toothache', 'backache'], a: 1, e: 'sore throat.' },
    ],
    practice: [
      { t: 'match', pairs: [['play', 'tennis'], ['go', 'swimming'], ['do', 'yoga'], ['have', 'a headache']] },
      { t: 'type', q: 'If I ___ you, I’d see a doctor. (be)', a: ['were'] },
      { t: 'order', words: ['You', 'should', 'see', 'a', 'doctor'], a: 'You should see a doctor' },
    ],
    ww: ['health-problems', 'sports'],
    links: [{ ...BBC }, { ...CAMBRIDGE }],
  },
  {
    id: 'b1-question-tags', level: 'B1', emoji: '❓', title: 'Question tags & indirect questions',
    intro: 'It’s a nice day, isn’t it? Could you tell me where…?',
    lesson: `
      <p><b>Tag</b> = opposite polarity: positive → negative tag, negative → positive tag.</p>
      <p><span class="ex">It’s beautiful, isn’t it?</span> <span class="ex">You don’t like fish, do you?</span> <span class="ex">She can swim, can’t she?</span></p>
      <p>Special: <i>I am → aren’t I?</i> / <i>Let’s → shall we?</i> / imperative → <i>will you?</i></p>
      <p><b>Indirect question</b>: <span class="ex">Could you tell me where the station is?</span> (no inversion)</p>`,
    images: [{ id: 'niagara', caption: 'It’s amazing, isn’t it?' }, { id: 'fuji', caption: 'You’ve been to Japan, haven’t you?' }],
    quiz: [
      { q: 'It’s a lovely day, ___?', o: ['is it', 'isn’t it', 'doesn’t it', 'wasn’t it'], a: 1, e: 'positive → negative tag.' },
      { q: 'You don’t like fish, ___?', o: ['don’t you', 'do you', 'are you', 'did you'], a: 1, e: 'negative → positive tag.' },
      { q: 'She can swim, ___?', o: ['can she', 'can’t she', 'doesn’t she', 'isn’t she'], a: 1, e: 'can → can’t she.' },
      { q: 'I’m right, ___?', o: ['amn’t I', 'aren’t I', 'isn’t I', 'don’t I'], a: 1, e: 'special: aren’t I.' },
      { q: 'Could you tell me where ___?', o: ['is the station', 'the station is', 'does the station is', 'the station does'], a: 1, e: 'Indirect: normal word order.' },
      { q: 'Let’s go, ___?', o: ['will we', 'shall we', 'don’t we', 'let we'], a: 1, e: 'Let’s … shall we?' },
    ],
    practice: [
      { t: 'match', pairs: [['It’s nice,', 'isn’t it?'], ['You like tea,', 'don’t you?'], ['He can’t swim,', 'can he?'], ['Let’s go,', 'shall we?']] },
      { t: 'type', q: 'They’ve arrived, ___ they? (haven’t / have)', a: ['haven’t', "haven't"] },
      { t: 'order', words: ['Could', 'you', 'tell', 'me', 'where', 'the', 'station', 'is'], a: 'Could you tell me where the station is' },
    ],
    ww: ['question-tags', 'indirect-questions'],
    links: [{ ...EF }],
  },

  // ───────────── B2 ─────────────
  {
    id: 'b2-deduction', level: 'B2', emoji: '🕵️', title: 'Modals of deduction',
    intro: 'It must be… It can’t have been… She might have left.',
    lesson: `
      <ul>
        <li><b>Present certain</b>: must be / can’t be — <i>He must be tired.</i> <i>That can’t be true.</i></li>
        <li><b>Present possible</b>: may / might / could be — <i>It might be a fake.</i></li>
        <li><b>Past</b>: must / can’t / might + <b>have + pp</b> — <i>She must have left early.</i> <i>They can’t have known.</i></li>
      </ul>
      <div class="tip">For deduction use <b>can’t</b> (not “mustn’t”): “He can’t be at home — his car isn’t here.”</div>`,
    images: [{ id: 'castle', caption: 'It must be very old.' }, { id: 'tajmahal', caption: 'It must have taken years to build.' }],
    quiz: [
      { q: 'The lights are on. They ___ at home.', o: ['must be', 'can’t be', 'mustn’t be', 'should be'], a: 0, e: 'strong deduction.' },
      { q: 'He ___ be at work — I just saw him in town.', o: ['mustn’t', 'can’t', 'might not to', 'couldn’t to'], a: 1, e: 'impossible → can’t.' },
      { q: 'She ___ have left early. Her desk is empty.', o: ['must', 'can', 'will', 'would'], a: 0, e: 'must have + pp.' },
      { q: 'I’m not sure, but it ___ be a mistake.', o: ['must', 'might', 'can’t', 'shall'], a: 1, e: 'possibility → might.' },
      { q: 'They ___ have known. Nobody told them.', o: ['can’t', 'must', 'will', 'should to'], a: 0, e: 'can’t have + pp = impossible in the past.' },
      { q: 'It was dark; he ___ not have seen us.', o: ['might', 'must to', 'shall', 'will'], a: 0, e: 'might not have + pp.' },
    ],
    practice: [
      { t: 'match', pairs: [['100% sure it’s true', 'must be'], ['100% sure it’s false', 'can’t be'], ['maybe', 'might be'], ['past, certain', 'must have + pp']] },
      { t: 'type', q: 'She isn’t answering — she ___ be asleep. (must / mustn’t)', a: ['must'] },
      { t: 'order', words: ['They', 'can’t', 'have', 'known'], a: 'They can’t have known' },
    ],
    ww: ['modals-of-deduction', 'must-have-might-have'],
    links: [{ ...bbc('upper-intermediate', 'Modals of deduction.') }, { ...CAMBRIDGE }],
  },
  {
    id: 'b2-gerund-infinitive', level: 'B2', emoji: '🔁', title: 'Gerund or infinitive?',
    intro: 'stop doing / stop to do, remember, try, forget…',
    lesson: `
      <ul>
        <li>+ <b>-ing</b>: enjoy, avoid, suggest, finish, mind, keep, can’t help</li>
        <li>+ <b>to</b>: want, decide, hope, plan, manage, refuse, afford</li>
        <li><b>Meaning changes</b>:
          <i>stop doing</i> (quit) vs <i>stop to do</i> (pause in order to);
          <i>remember doing</i> (memory) vs <i>remember to do</i> (not forget);
          <i>try doing</i> (experiment) vs <i>try to do</i> (make an effort).</li>
      </ul>
      <p><span class="ex">I stopped smoking.</span> <span class="ex">I stopped to buy coffee.</span></p>`,
    images: [{ id: 'coffee', caption: 'I stopped to buy a coffee.' }],
    quiz: [
      { q: 'I enjoy ___ in the sea.', o: ['to swim', 'swimming', 'swim', 'swam'], a: 1, e: 'enjoy + -ing.' },
      { q: 'She decided ___ abroad.', o: ['studying', 'to study', 'study', 'studied'], a: 1, e: 'decide + to.' },
      { q: 'He stopped ___ because it was unhealthy. (he quit)', o: ['smoking', 'to smoke', 'smoke', 'to smoking'], a: 0, e: 'stop + -ing = quit.' },
      { q: 'I stopped ___ a coffee. (I paused to buy one)', o: ['buying', 'to buy', 'buy', 'bought'], a: 1, e: 'stop + to = in order to.' },
      { q: 'Remember ___ the door! (don’t forget)', o: ['locking', 'to lock', 'lock', 'locked'], a: 1, e: 'remember + to.' },
      { q: 'I remember ___ him last year. (memory)', o: ['meeting', 'to meet', 'meet', 'met to'], a: 0, e: 'remember + -ing = recall.' },
    ],
    practice: [
      { t: 'match', pairs: [['enjoy', '+ -ing'], ['decide', '+ to'], ['avoid', '+ -ing'], ['manage', '+ to']] },
      { t: 'type', q: 'She suggested ___ a taxi. (take)', a: ['taking'] },
      { t: 'order', words: ['I', 'stopped', 'to', 'buy', 'a', 'coffee'], a: 'I stopped to buy a coffee' },
    ],
    ww: ['gerund-or-infinitive', 'verb-patterns'],
    links: [{ ...EF }, { ...CAMBRIDGE }],
  },
  {
    id: 'b2-narrative', level: 'B2', emoji: '📖', title: 'Narrative tenses',
    intro: 'Past simple, past continuous and past perfect in a story.',
    lesson: `
      <ul>
        <li><b>Past simple</b> — main events: <i>We arrived at midnight.</i></li>
        <li><b>Past continuous</b> — background / interrupted: <i>It was raining when we arrived.</i></li>
        <li><b>Past perfect</b> — earlier than the main past: <i>The train had already left.</i></li>
        <li><b>Past perfect continuous</b> — duration before: <i>We had been walking for hours.</i></li>
      </ul>
      <div class="tip">Story starter: “It was a cold night. The wind was blowing and the streets were empty. Nobody had expected the storm.”</div>`,
    images: [{ id: 'rain', caption: 'It was raining heavily.' }, { id: 'moon', caption: 'The moon was shining.' }],
    quiz: [
      { q: 'When I arrived, the film ___ already ___.', o: ['was / starting', 'had / started', 'has / started', 'did / start'], a: 1, e: 'earlier past → past perfect.' },
      { q: 'I ___ TV when the phone rang.', o: ['watched', 'was watching', 'had watched', 'watch'], a: 1, e: 'background action → past continuous.' },
      { q: 'She was tired because she ___ all day.', o: ['worked', 'was working', 'had been working', 'has worked'], a: 2, e: 'duration before → past perfect continuous.' },
      { q: 'We ___ dinner when the lights went out.', o: ['had', 'were having', 'have had', 'having'], a: 1, e: 'interrupted action.' },
      { q: 'After he ___ his homework, he went out.', o: ['finished', 'had finished', 'was finishing', 'finishes'], a: 1, e: 'after + past perfect.' },
      { q: 'Which tense gives background description?', o: ['past simple', 'past continuous', 'present perfect', 'future'], a: 1, e: 'past continuous.' },
    ],
    practice: [
      { t: 'match', pairs: [['main event', 'past simple'], ['background', 'past continuous'], ['earlier event', 'past perfect'], ['long action before', 'past perfect continuous']] },
      { t: 'type', q: 'The train ___ already ___ when we arrived. (leave) Write: “had left”.', a: ['had left'] },
      { t: 'order', words: ['It', 'was', 'raining', 'when', 'we', 'arrived'], a: 'It was raining when we arrived' },
    ],
    ww: ['narrative-tenses', 'past-perfect'],
    links: [{ ...bbc('upper-intermediate', 'Storytelling units.') }, { ...EF }],
  },

  // ───────────── C1 ─────────────
  {
    id: 'c1-subjunctive', level: 'C1', emoji: '🎓', title: 'Subjunctive & formal structures',
    intro: 'It’s essential that he be on time. If it were not for…',
    lesson: `
      <ul>
        <li><b>Mandative subjunctive</b>: <i>I suggest that he <u>go</u> home. It’s vital that she <u>be</u> informed.</i> (base verb, no -s)</li>
        <li><b>Were-subjunctive</b>: <i>If I <u>were</u> you…; as if he <u>were</u> a king.</i></li>
        <li><b>Formal conditionals</b>: <i><u>Should</u> you need help, call us. <u>Were</u> she to resign, …</i></li>
        <li><b>It’s high time</b> + past: <i>It’s high time we left.</i></li>
      </ul>`,
    images: [{ id: 'bigben', caption: 'Formal English in official documents.' }],
    quiz: [
      { q: 'I suggest that he ___ the doctor.', o: ['sees', 'see', 'saw', 'seeing'], a: 1, e: 'mandative subjunctive: base verb.' },
      { q: 'It’s essential that she ___ informed.', o: ['is', 'be', 'was', 'being'], a: 1, e: 'be.' },
      { q: '___ you need any help, please call us.', o: ['If', 'Should', 'Would', 'Will'], a: 1, e: 'Should you need = If you need.' },
      { q: 'It’s high time we ___.', o: ['leave', 'left', 'will leave', 'are leaving'], a: 1, e: 'It’s time + past simple.' },
      { q: '___ she to resign, the company would suffer.', o: ['Was', 'Were', 'Is', 'Had'], a: 1, e: 'Were she to… = If she were to…' },
      { q: 'He talks as if he ___ the boss.', o: ['is', 'were', 'will be', 'has been'], a: 1, e: 'as if + were.' },
    ],
    practice: [
      { t: 'match', pairs: [['If you need help…', 'Should you need help…'], ['If she resigned…', 'Were she to resign…'], ['If he had known…', 'Had he known…']] },
      { t: 'type', q: 'It’s vital that every student ___ on time. (be)', a: ['be'] },
      { t: 'order', words: ['Should', 'you', 'need', 'help', 'call', 'us'], a: 'Should you need help call us' },
    ],
    ww: ['subjunctive', 'formal-english'],
    links: [{ ...CAMBRIDGE }, { ...EF }],
  },
  {
    id: 'c1-phrasal-advanced', level: 'C1', emoji: '🧗', title: 'Advanced phrasal verbs',
    intro: 'Come up with, get away with, put up with.',
    lesson: `
      <ul>
        <li><b>come up with</b> — think of an idea</li>
        <li><b>get away with</b> — avoid punishment</li>
        <li><b>put up with</b> — tolerate</li>
        <li><b>live up to</b> — meet expectations</li>
        <li><b>look into</b> — investigate</li>
        <li><b>bring about</b> — cause</li>
        <li><b>pull off</b> — succeed in something difficult</li>
        <li><b>fall through</b> — fail to happen</li>
      </ul>
      <div class="tip">Three-word phrasal verbs are inseparable: “I can’t put up with <b>it</b>.”</div>`,
    images: [{ id: 'everest', caption: 'They pulled off an amazing climb.' }],
    quiz: [
      { q: 'She came ___ with a brilliant idea.', o: ['up', 'out', 'over', 'in'], a: 0, e: 'come up with.' },
      { q: 'I can’t put ___ with the noise any longer.', o: ['up', 'on', 'off', 'in'], a: 0, e: 'put up with = tolerate.' },
      { q: 'The plan fell ___ at the last minute.', o: ['through', 'over', 'out', 'back'], a: 0, e: 'fall through.' },
      { q: 'The police are ___ into the case.', o: ['looking', 'putting', 'pulling', 'falling'], a: 0, e: 'look into.' },
      { q: 'He got away ___ lying to the teacher.', o: ['with', 'from', 'by', 'on'], a: 0, e: 'get away with.' },
      { q: 'The product didn’t live up ___ our expectations.', o: ['to', 'with', 'for', 'at'], a: 0, e: 'live up to.' },
    ],
    practice: [
      { t: 'match', pairs: [['come up with', 'think of'], ['put up with', 'tolerate'], ['look into', 'investigate'], ['pull off', 'succeed']] },
      { t: 'type', q: 'I can’t put ___ with this noise. (up)', a: ['up'] },
      { t: 'order', words: ['She', 'came', 'up', 'with', 'a', 'great', 'idea'], a: 'She came up with a great idea' },
    ],
    ww: ['phrasal-verbs-advanced', 'phrasal-verbs'],
    links: [{ ...CAMBRIDGE }, { ...BBC }],
  },
  {
    id: 'c1-formal-writing', level: 'C1', emoji: '✉️', title: 'Formal writing & nominalisation',
    intro: 'Turn verbs into nouns for a formal, academic style.',
    lesson: `
      <p><b>Nominalisation</b>: <i>People decided quickly.</i> → <i>The rapid <u>decision</u> by the board…</i></p>
      <ul>
        <li>The company expanded. → <b>The expansion of</b> the company…</li>
        <li>Because prices rose, … → <b>The rise in</b> prices…</li>
      </ul>
      <p><b>Formal email openers</b>: <i>I am writing to enquire about…</i> / <i>I would be grateful if you could…</i> / <i>Please find attached…</i> / <i>I look forward to hearing from you.</i></p>
      <div class="tip">Avoid contractions (don’t, it’s) and phrasal verbs in formal writing: “find out” → “discover”, “get” → “obtain”.</div>`,
    images: [{ id: 'library', caption: 'Academic writing is often nominal.' }],
    quiz: [
      { q: 'Formal verb for “find out”:', o: ['discover', 'figure', 'work', 'look'], a: 0, e: 'discover.' },
      { q: 'Best opening for a formal letter:', o: ['Hi there,', 'I am writing to enquire about…', 'Hey,', 'So,'], a: 1, e: 'formal opener.' },
      { q: 'Nominalise: “The company expanded rapidly.”', o: ['The company’s rapid expansion…', 'The expand of company…', 'Companying expanded…', 'The expanded rapid…'], a: 0, e: 'expand → expansion.' },
      { q: 'Closing: “I look forward to ___ from you.”', o: ['hear', 'hearing', 'heard', 'to hear'], a: 1, e: 'look forward to + -ing.' },
      { q: 'Which is more formal?', o: ['I’d like to ask…', 'I would like to enquire…', 'Wanna know…', 'Can I ask…'], a: 1, e: 'no contractions.' },
      { q: '“Please find ___.”', o: ['attached', 'attaching', 'attach', 'to attach'], a: 0, e: 'Please find attached.' },
    ],
    practice: [
      { t: 'match', pairs: [['decide', 'decision'], ['expand', 'expansion'], ['develop', 'development'], ['increase', 'increase / rise']] },
      { t: 'type', q: '“get” in formal writing: ___ (obtain / want)', a: ['obtain'] },
      { t: 'order', words: ['I', 'am', 'writing', 'to', 'enquire', 'about', 'your', 'course'], a: 'I am writing to enquire about your course' },
    ],
    ww: ['formal-letters', 'formal-and-informal'],
    links: [{ ...CAMBRIDGE }, { ...BBC }],
  },

  // ───────────── C2 ─────────────
  {
    id: 'c2-proverbs', level: 'C2', emoji: '📜', title: 'Proverbs & sayings',
    intro: 'A stitch in time saves nine — wisdom in one sentence.',
    lesson: `
      <ul>
        <li><b>A stitch in time saves nine</b> — fix small problems early.</li>
        <li><b>Actions speak louder than words</b> — what you do matters more than what you say.</li>
        <li><b>Don’t judge a book by its cover</b> — appearances can deceive.</li>
        <li><b>The early bird catches the worm</b> — those who start early succeed.</li>
        <li><b>Rome wasn’t built in a day</b> — great things take time.</li>
        <li><b>Every cloud has a silver lining</b> — there’s something good in every bad situation.</li>
      </ul>`,
    images: [{ id: 'colosseum', caption: 'Rome wasn’t built in a day.' }, { id: 'rainbow', caption: 'Every cloud has a silver lining.' }, { id: 'library', caption: 'Don’t judge a book by its cover.' }],
    quiz: [
      { q: '“Rome wasn’t built in a day” means …', o: ['Rome is old', 'great things take time', 'builders are slow', 'it was a hot day'], a: 1, e: 'Patience.' },
      { q: '“Don’t judge a book by its cover.”', o: ['Don’t read books', 'Appearances can mislead', 'Buy more books', 'Covers are important'], a: 1, e: 'Appearances deceive.' },
      { q: 'Complete: “Actions speak ___ than words.”', o: ['louder', 'better', 'more', 'longer'], a: 0, e: 'Actions speak louder than words.' },
      { q: '“Every cloud has a silver lining.” — Meaning:', o: ['It always rains', 'Something good in bad things', 'Silver is rare', 'Clouds are beautiful'], a: 1, e: 'Optimism.' },
      { q: 'Complete: “The early bird catches the ___.”', o: ['worm', 'fish', 'cat', 'sun'], a: 0, e: 'worm.' },
      { q: '“A stitch in time saves nine” encourages you to …', o: ['sew well', 'act early on small problems', 'save money', 'wait'], a: 1, e: 'Prevention.' },
    ],
    practice: [
      { t: 'match', pairs: [['The early bird…', 'catches the worm'], ['Actions speak…', 'louder than words'], ['Rome wasn’t…', 'built in a day'], ['Every cloud has…', 'a silver lining']] },
      { t: 'type', q: 'A stitch in time saves ___.', a: ['nine'] },
    ],
    ww: ['proverbs', 'english-proverbs'],
    links: [{ title: 'Wikipedia — Proverb', url: 'https://en.wikipedia.org/wiki/Proverb', note: 'Background reading (CC BY-SA).' }, { ...BBC }],
  },
  {
    id: 'c2-varieties', level: 'C2', emoji: '🌐', title: 'British vs American English',
    intro: 'Flat or apartment? Lift or elevator? Spelling and vocabulary.',
    lesson: `
      <ul>
        <li><b>Vocabulary</b>: flat / apartment, lift / elevator, lorry / truck, biscuit / cookie, petrol / gas, holiday / vacation, pavement / sidewalk, boot / trunk, taxi / cab.</li>
        <li><b>Spelling</b>: colour / color, centre / center, travelling / traveling, organise / organize, grey / gray.</li>
        <li><b>Grammar</b>: BrE “Have you got…?” / AmE “Do you have…?”; BrE “in hospital” / AmE “in the hospital”; “at the weekend” / “on the weekend”.</li>
      </ul>
      <div class="tip">Be consistent! Choose one variety in a piece of writing.</div>`,
    images: [{ id: 'taxi', caption: 'taxi (UK) / cab (US)' }, { id: 'bigben', caption: 'London — British English' }, { id: 'liberty', caption: 'New York — American English' }],
    quiz: [
      { q: 'American word for “lift”:', o: ['elevator', 'escalator', 'stairs', 'crane'], a: 0, e: 'elevator.' },
      { q: 'British word for “cookie”:', o: ['biscuit', 'cracker', 'bun', 'tart'], a: 0, e: 'biscuit.' },
      { q: 'American spelling of “colour”:', o: ['colour', 'color', 'colur', 'colore'], a: 1, e: 'color.' },
      { q: 'British word for “apartment”:', o: ['flat', 'floor', 'block', 'unit'], a: 0, e: 'flat.' },
      { q: 'AmE for “petrol”:', o: ['gas', 'fuel only', 'oil', 'diesel only'], a: 0, e: 'gas (gasoline).' },
      { q: 'BrE “pavement” = AmE …', o: ['road', 'sidewalk', 'street', 'path only'], a: 1, e: 'sidewalk.' },
    ],
    practice: [
      { t: 'match', pairs: [['flat', 'apartment'], ['lift', 'elevator'], ['lorry', 'truck'], ['holiday', 'vacation']] },
      { t: 'type', q: 'American spelling of “centre”: ___', a: ['center'] },
      { t: 'match', pairs: [['biscuit', 'cookie'], ['petrol', 'gas'], ['pavement', 'sidewalk'], ['boot (car)', 'trunk']] },
    ],
    ww: ['british-vs-american-english', 'uk-and-us-words'],
    links: [{ title: 'Wikipedia — American and British English differences', url: 'https://en.wikipedia.org/wiki/American_and_British_English_spelling_differences', note: 'Background reading (CC BY-SA).' }, { ...BBC }],
  },
  {
    id: 'c2-rhetoric', level: 'C2', emoji: '🎤', title: 'Rhetoric & persuasive devices',
    intro: 'Rule of three, anaphora, rhetorical questions.',
    lesson: `
      <ul>
        <li><b>Rule of three</b>: <i>Veni, vidi, vici.</i> / “Education, education, education.”</li>
        <li><b>Anaphora</b> (repeated start): <i>We shall fight on the beaches, we shall fight on the landing grounds…</i></li>
        <li><b>Rhetorical question</b>: <i>Who wouldn’t want a better future?</i></li>
        <li><b>Antithesis</b>: <i>Ask not what your country can do for you — ask what you can do for your country.</i></li>
        <li><b>Inclusive “we”</b>: <i>Together we can…</i></li>
      </ul>`,
    images: [{ id: 'bigben', caption: 'Famous speeches were made near here.' }],
    quiz: [
      { q: '“Stop, look and listen.” is an example of …', o: ['rule of three', 'antithesis', 'anaphora', 'irony'], a: 0, e: 'three items.' },
      { q: '“Who doesn’t want to be happy?” is a …', o: ['rhetorical question', 'metaphor', 'simile', 'hyperbole'], a: 0, e: 'no answer expected.' },
      { q: 'Repeating the same words at the start of clauses is …', o: ['anaphora', 'ellipsis', 'inversion', 'irony'], a: 0, e: 'anaphora.' },
      { q: '“Ask not what your country can do for you…” uses …', o: ['antithesis', 'simile', 'ellipsis', 'understatement'], a: 0, e: 'contrasting ideas.' },
      { q: 'Using “we” and “together” creates …', o: ['distance', 'a sense of unity', 'irony', 'formality only'], a: 1, e: 'inclusive.' },
      { q: 'Which is the strongest rhetorical effect for a speech ending?', o: ['A list of three powerful words', 'A long sentence with details', 'A joke only', 'A question to nobody'], a: 0, e: 'Triads sound memorable.' },
    ],
    practice: [
      { t: 'match', pairs: [['Veni, vidi, vici', 'rule of three'], ['We shall fight… We shall fight…', 'anaphora'], ['Who wouldn’t want peace?', 'rhetorical question'], ['not what… but what…', 'antithesis']] },
      { t: 'type', q: 'A question asked for effect, not for an answer is a ___ question.', a: ['rhetorical'] },
    ],
    ww: ['rhetorical-devices', 'persuasive-language'],
    links: [{ title: 'Wikipedia — Rhetorical device', url: 'https://en.wikipedia.org/wiki/Rhetorical_device', note: 'Background reading (CC BY-SA).' }, { ...CAMBRIDGE }],
  },
];
