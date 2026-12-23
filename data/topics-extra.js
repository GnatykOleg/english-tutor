// Additional topics (3 more per level). Same shape as topics.js, plus `practice` and `ww` (Wordwall keywords).
const BBC = { title: 'BBC Learning English', url: 'https://www.bbc.co.uk/learningenglish', note: 'Free lessons, videos and quizzes.' };
const CAMBRIDGE = { title: 'Cambridge English — free learning resources', url: 'https://www.cambridgeenglish.org/learning-english/', note: 'Practice activities and games.' };
const EF = { title: 'EF English grammar guides', url: 'https://www.ef.com/wwen/english-resources/english-grammar/', note: 'Short grammar explanations with examples.' };
const bbc = (slug, note) => ({ title: `BBC Learning English — ${slug} course`, url: `https://www.bbc.co.uk/learningenglish/english/course/${slug}`, note });

export const EXTRA = [
  // ───────────── A1 ─────────────
  {
    id: 'a1-numbers-colors', level: 'A1', emoji: '🔢', title: 'Numbers, colors & age',
    intro: 'Count, name colors and say how old you are.',
    lesson: `
      <p><b>1–10</b>: one, two, three, four, five, six, seven, eight, nine, ten. <b>Teens</b>: thirteen … nineteen. <b>Tens</b>: twenty, thirty, forty, fifty.</p>
      <p><b>Colors</b>: red, blue, green, yellow, orange, pink, black, white.</p>
      <p><span class="ex">How old are you? — I’m twenty-five.</span> <span class="ex">The apple is red.</span> <span class="ex">The banana is yellow.</span></p>
      <div class="tip">We say <b>I am 25</b>, not “I have 25 years”.</div>`,
    images: [{ id: 'apple', caption: 'a red apple' }, { id: 'banana', caption: 'a yellow banana' }, { id: 'balloon', caption: 'a colorful balloon' }],
    quiz: [
      { q: 'What is 7 + 5?', o: ['eleven', 'twelve', 'twenty', 'fifteen'], a: 1, e: '7 + 5 = 12 → twelve.' },
      { q: 'How old ___ you?', o: ['is', 'are', 'do', 'have'], a: 1, e: '“How old are you?”' },
      { q: 'Which number is 30?', o: ['thirteen', 'thirty', 'third', 'three'], a: 1, e: 'thirty = 30; thirteen = 13.' },
      { q: 'A banana is usually ___.', o: ['blue', 'yellow', 'black', 'pink'], a: 1, e: 'yellow.' },
      { q: 'I ___ twenty years old.', o: ['have', 'am', 'has', 'is'], a: 1, e: 'I am … years old.' },
      { q: 'Red + white = ?', o: ['green', 'orange', 'pink', 'brown'], a: 2, e: 'pink.' },
    ],
    practice: [
      { t: 'match', pairs: [['4', 'four'], ['13', 'thirteen'], ['20', 'twenty'], ['50', 'fifty']] },
      { t: 'type', q: 'How old are you? — I ___ twelve. (be)', a: ['am', "i'm", 'I am'] },
      { t: 'order', words: ['The', 'sky', 'is', 'blue'], a: 'The sky is blue' },
    ],
    ww: ['numbers', 'colours'],
    links: [{ ...BBC }],
  },
  {
    id: 'a1-family', level: 'A1', emoji: '👨‍👩‍👧', title: 'Family & possessives',
    intro: 'My mother, his dog, her brother — talk about people.',
    lesson: `
      <p><b>Family</b>: mother, father, sister, brother, grandmother, grandfather, aunt, uncle, cousin.</p>
      <p><b>Possessive adjectives</b>: my, your, his, her, its, our, their.</p>
      <p><span class="ex">This is my sister. Her name is Anna.</span> <span class="ex">He has got a dog. His dog is big.</span></p>
      <div class="tip">Possession with <b>’s</b>: “Anna’s cat”, “my brother’s car”.</div>`,
    images: [{ id: 'dog', caption: 'His dog is big.' }, { id: 'cat', caption: 'Anna’s cat' }],
    quiz: [
      { q: 'This is Tom. ___ sister is Kate.', o: ['His', 'Her', 'My', 'Their'], a: 0, e: 'Tom is a man → his.' },
      { q: 'Anna has a cat. ___ cat is black.', o: ['His', 'Her', 'Its', 'Their'], a: 1, e: 'Anna is a woman → her.' },
      { q: 'My mother’s brother is my ___.', o: ['uncle', 'cousin', 'grandfather', 'nephew'], a: 0, e: 'uncle.' },
      { q: 'We love ___ grandparents.', o: ['we', 'our', 'us', 'their'], a: 1, e: 'we → our.' },
      { q: 'This is the car of my brother. = This is my ___ car.', o: ['brothers', 'brother’s', 'brothers’', 'brother is'], a: 1, e: 'my brother’s car.' },
      { q: 'He ___ got two sisters.', o: ['have', 'has', 'is', 'do'], a: 1, e: 'he → has got.' },
    ],
    practice: [
      { t: 'match', pairs: [['I', 'my'], ['you', 'your'], ['she', 'her'], ['they', 'their']] },
      { t: 'type', q: 'She has a brother. ___ name is Max. (possessive)', a: ['her'] },
      { t: 'order', words: ['He', 'has', 'got', 'two', 'sisters'], a: 'He has got two sisters' },
    ],
    ww: ['family', 'possessive-adjectives'],
    links: [{ ...EF }],
  },
  {
    id: 'a1-there-is', level: 'A1', emoji: '🏠', title: 'There is / are & places',
    intro: 'Describe a room or a city and where things are.',
    lesson: `
      <p><b>There is</b> + one thing: <span class="ex">There is a cat on the sofa.</span></p>
      <p><b>There are</b> + many: <span class="ex">There are two dogs in the garden.</span></p>
      <p><b>Prepositions</b>: in, on, under, next to, between, behind, in front of.</p>
      <div class="tip">Questions: <b>Is there</b> a park near here? — Yes, there is. / No, there isn’t.</div>`,
    images: [{ id: 'bigben', caption: 'There is a famous clock tower in London.' }, { id: 'towerbridge', caption: 'There is a bridge over the river.' }],
    quiz: [
      { q: 'There ___ a book on the table.', o: ['are', 'is', 'am', 'be'], a: 1, e: 'singular → there is.' },
      { q: 'There ___ three apples in the bag.', o: ['is', 'are', 'has', 'have'], a: 1, e: 'plural → there are.' },
      { q: 'The cat is ___ the box. (inside)', o: ['on', 'in', 'under', 'at'], a: 1, e: 'in = inside.' },
      { q: '___ there a bank near here?', o: ['Are', 'Is', 'Do', 'Does'], a: 1, e: 'Is there …?' },
      { q: 'No, there ___.', o: ['isn’t', 'aren’t', 'not', 'doesn’t'], a: 0, e: 'there isn’t.' },
      { q: 'The lamp is ___ the sofa and the window.', o: ['between', 'behind', 'under', 'on'], a: 0, e: 'between A and B.' },
    ],
    practice: [
      { t: 'match', pairs: [['in', 'inside'], ['on', 'on top'], ['under', 'below'], ['between', 'in the middle of two']] },
      { t: 'order', words: ['There', 'are', 'two', 'dogs', 'in', 'the', 'garden'], a: 'There are two dogs in the garden' },
      { t: 'type', q: '___ there a park near here? (Is / Are)', a: ['is'] },
    ],
    ww: ['there-is-there-are', 'prepositions-of-place'],
    links: [{ ...BBC }],
  },

  // ───────────── A2 ─────────────
  {
    id: 'a2-comparatives', level: 'A2', emoji: '📏', title: 'Comparatives & superlatives',
    intro: 'Bigger, more expensive, the best.',
    lesson: `
      <p>Short adjectives: <b>-er / the -est</b> → <i>tall, taller, the tallest</i>; <i>big, bigger, the biggest</i>.</p>
      <p>Long adjectives: <b>more / the most</b> → <i>more expensive, the most beautiful</i>.</p>
      <p>Irregular: <i>good → better → the best; bad → worse → the worst</i>.</p>
      <p><span class="ex">A plane is faster than a bicycle.</span> <span class="ex">It is the biggest city in the country.</span></p>`,
    images: [{ id: 'plane', caption: 'A plane is faster than a bicycle.' }, { id: 'bicycle', caption: 'A bicycle is slower than a plane.' }],
    quiz: [
      { q: 'A plane is ___ than a bicycle.', o: ['fast', 'faster', 'more fast', 'fastest'], a: 1, e: 'fast → faster.' },
      { q: 'This is the ___ pizza in town.', o: ['better', 'best', 'most good', 'goodest'], a: 1, e: 'good → the best.' },
      { q: 'Gold is ___ than silver.', o: ['expensiver', 'more expensive', 'most expensive', 'expensive'], a: 1, e: 'long adjective → more expensive.' },
      { q: 'Today is ___ than yesterday. (bad)', o: ['badder', 'worse', 'worst', 'more bad'], a: 1, e: 'bad → worse.' },
      { q: 'Everest is the ___ mountain in the world.', o: ['high', 'higher', 'highest', 'most high'], a: 2, e: 'the highest.' },
      { q: 'He is as tall ___ his brother.', o: ['than', 'as', 'like', 'that'], a: 1, e: 'as … as.' },
    ],
    practice: [
      { t: 'match', pairs: [['big', 'bigger'], ['good', 'better'], ['bad', 'worse'], ['expensive', 'more expensive']] },
      { t: 'type', q: 'This is the ___ (beautiful) city I know. Write: most + adjective.', a: ['most beautiful'] },
      { t: 'order', words: ['She', 'is', 'taller', 'than', 'me'], a: 'She is taller than me' },
    ],
    ww: ['comparatives-and-superlatives', 'comparatives'],
    links: [{ ...EF }],
  },
  {
    id: 'a2-modals', level: 'A2', emoji: '🚦', title: 'Can, must & should',
    intro: 'Ability, rules and advice.',
    lesson: `
      <ul>
        <li><b>can / can’t</b> — ability, permission: <i>I can swim. Can I come in?</i></li>
        <li><b>must / mustn’t</b> — strong rule: <i>You must wear a seat belt.</i></li>
        <li><b>should / shouldn’t</b> — advice: <i>You should drink more water.</i></li>
        <li><b>don’t have to</b> — not necessary: <i>You don’t have to come.</i></li>
      </ul>
      <div class="tip">After a modal verb use the <b>base verb</b>, without “to”: “She can <b>swim</b>”, not “She can to swim”.</div>`,
    images: [{ id: 'bicycle', caption: 'You should wear a helmet.' }, { id: 'plane', caption: 'You must switch off your phone.' }],
    quiz: [
      { q: 'I ___ swim. I learned when I was five.', o: ['can', 'must', 'should to', 'cans'], a: 0, e: 'ability → can.' },
      { q: 'You ___ drive without a license. It’s illegal.', o: ['don’t have to', 'mustn’t', 'shouldn’t to', 'can’t to'], a: 1, e: 'mustn’t = forbidden.' },
      { q: 'You look tired. You ___ go to bed early.', o: ['must to', 'should', 'can to', 'are'], a: 1, e: 'advice → should.' },
      { q: 'You ___ come to the party if you don’t want to.', o: ['mustn’t', 'don’t have to', 'can’t', 'shouldn’t to'], a: 1, e: 'not necessary → don’t have to.' },
      { q: 'She can ___ French very well.', o: ['speaks', 'to speak', 'speak', 'speaking'], a: 2, e: 'can + base verb.' },
      { q: '___ I open the window? (permission)', o: ['Do', 'Can', 'Am', 'Must'], a: 1, e: 'Can I …?' },
    ],
    practice: [
      { t: 'match', pairs: [['ability', 'can'], ['strong rule', 'must'], ['advice', 'should'], ['not necessary', 'don’t have to']] },
      { t: 'order', words: ['You', 'should', 'drink', 'more', 'water'], a: 'You should drink more water' },
      { t: 'type', q: 'You ___ smoke here. It’s forbidden. (mustn’t / don’t have to)', a: ['mustn’t', "mustn't"] },
    ],
    ww: ['modal-verbs', 'can-must-should'],
    links: [{ ...BBC }],
  },
  {
    id: 'a2-shopping', level: 'A2', emoji: '🛒', title: 'Shopping & quantities',
    intro: 'Countable vs uncountable: some, any, much, many.',
    lesson: `
      <p><b>Countable</b> (apples, eggs, bananas) → <b>many, a few, how many</b>.</p>
      <p><b>Uncountable</b> (coffee, milk, water, bread) → <b>much, a little, how much</b>.</p>
      <p><b>some</b> in positive sentences: <i>I’d like some coffee.</i> — <b>any</b> in questions/negatives: <i>Do you have any apples? There isn’t any milk.</i></p>
      <div class="tip">Polite: <b>Could I have a pizza, please?</b> — <b>How much is it?</b></div>`,
    images: [{ id: 'pizza', caption: 'Could I have a pizza, please?' }, { id: 'coffee', caption: 'I’d like some coffee.' }, { id: 'apple', caption: 'How many apples?' }, { id: 'banana', caption: 'a few bananas' }],
    quiz: [
      { q: 'How ___ milk do we need?', o: ['many', 'much', 'a lot', 'few'], a: 1, e: 'milk is uncountable → much.' },
      { q: 'How ___ apples are there?', o: ['much', 'many', 'any', 'little'], a: 1, e: 'apples are countable → many.' },
      { q: 'I’d like ___ coffee, please.', o: ['some', 'any', 'many', 'a few'], a: 0, e: 'some in offers/requests.' },
      { q: 'There aren’t ___ bananas left.', o: ['some', 'any', 'a', 'much'], a: 1, e: 'negative → any.' },
      { q: 'Which word is uncountable?', o: ['egg', 'banana', 'bread', 'apple'], a: 2, e: 'bread (a slice of bread).' },
      { q: 'I have ___ time. I’m very busy.', o: ['a little', 'little', 'a few', 'many'], a: 1, e: '“little” = almost none; “a little” = some.' },
    ],
    practice: [
      { t: 'match', pairs: [['apple', 'countable'], ['milk', 'uncountable'], ['egg', 'countable'], ['water', 'uncountable']] },
      { t: 'type', q: 'How ___ sugar do you want? (much / many)', a: ['much'] },
      { t: 'order', words: ['Could', 'I', 'have', 'a', 'pizza', 'please', '?'], a: 'Could I have a pizza please' },
    ],
    ww: ['countable-and-uncountable', 'much-or-many'],
    links: [{ ...EF }],
  },

  // ───────────── B1 ─────────────
  {
    id: 'b1-used-to', level: 'B1', emoji: '⏪', title: 'Used to & past habits',
    intro: 'Talk about things that were true in the past but not now.',
    lesson: `
      <p><b>used to + base verb</b> — past habits or states: <span class="ex">I used to cycle to school.</span> <span class="ex">We didn’t use to have a car.</span></p>
      <p>Question: <span class="ex">Did you use to live here?</span></p>
      <div class="tip">For the present use <b>usually</b>, not “use to”. And <b>be used to + -ing</b> means “be accustomed to”: “I’m used to getting up early.”</div>`,
    images: [{ id: 'bicycle', caption: 'I used to cycle to school.' }],
    quiz: [
      { q: 'I ___ play football every weekend, but now I don’t.', o: ['used to', 'use to', 'am used to', 'would to'], a: 0, e: 'used to + base verb.' },
      { q: 'Did you ___ live in London?', o: ['used to', 'use to', 'used', 'using to'], a: 1, e: 'After did: use to.' },
      { q: 'She didn’t ___ like coffee.', o: ['used to', 'use to', 'use', 'used'], a: 1, e: 'After didn’t: use to.' },
      { q: 'I’m used ___ early.', o: ['to get up', 'to getting up', 'get up', 'getting up'], a: 1, e: 'be used to + -ing.' },
      { q: 'Which sentence is about a past habit?', o: ['I’m used to cold weather.', 'I used to walk to work.', 'I usually walk to work.', 'I am walking to work.'], a: 1, e: 'used to = past habit.' },
      { q: 'We ___ have a TV when I was a child.', o: ['didn’t use to', 'don’t used to', 'weren’t used to', 'didn’t used to'], a: 0, e: 'didn’t use to.' },
    ],
    practice: [
      { t: 'order', words: ['I', 'used', 'to', 'cycle', 'to', 'school'], a: 'I used to cycle to school' },
      { t: 'type', q: 'Did you ___ to live here? (use / used)', a: ['use'] },
      { t: 'match', pairs: [['used to + verb', 'past habit'], ['be used to + -ing', 'accustomed to'], ['usually + verb', 'present habit']] },
    ],
    ww: ['used-to', 'past-habits'],
    links: [{ ...bbc('intermediate', 'Intermediate units on past habits.') }],
  },
  {
    id: 'b1-relative', level: 'B1', emoji: '🔗', title: 'Relative clauses',
    intro: 'Who, which, that, where, whose — join ideas smoothly.',
    lesson: `
      <ul>
        <li><b>who / that</b> — people: <i>The man who lives next door is a doctor.</i></li>
        <li><b>which / that</b> — things: <i>The book which I bought is great.</i></li>
        <li><b>where</b> — places: <i>That’s the city where I was born.</i></li>
        <li><b>whose</b> — possession: <i>She’s the girl whose bag was stolen.</i></li>
      </ul>
      <div class="tip">You can drop <b>that / which / who</b> when it is the object: “The film (that) we saw was good.”</div>`,
    images: [{ id: 'bigben', caption: 'London is the city where Big Ben stands.' }, { id: 'sydney', caption: 'This is the building which Utzon designed.' }],
    quiz: [
      { q: 'The woman ___ lives upstairs is a teacher.', o: ['which', 'who', 'where', 'whose'], a: 1, e: 'who for people.' },
      { q: 'This is the museum ___ I work.', o: ['who', 'which', 'where', 'whose'], a: 2, e: 'where for places.' },
      { q: 'I met a man ___ car was stolen.', o: ['who', 'whose', 'which', 'that'], a: 1, e: 'whose shows possession.' },
      { q: 'The phone ___ I bought is great.', o: ['who', 'whose', 'which', 'where'], a: 2, e: 'which for things.' },
      { q: 'In which sentence can you omit the relative pronoun?', o: ['The man who called is here.', 'The film that we saw was good.', 'The dog which barks is loud.', 'The girl who sings is my sister.'], a: 1, e: '“that we saw” — that is the object, so it can be dropped.' },
      { q: 'That is the hotel ___ we stayed last year.', o: ['where', 'who', 'which where', 'that where'], a: 0, e: 'where.' },
    ],
    practice: [
      { t: 'match', pairs: [['people', 'who'], ['things', 'which'], ['places', 'where'], ['possession', 'whose']] },
      { t: 'type', q: 'This is the girl ___ bag was stolen. (who / whose)', a: ['whose'] },
      { t: 'order', words: ['The', 'man', 'who', 'lives', 'next', 'door', 'is', 'a', 'doctor'], a: 'The man who lives next door is a doctor' },
    ],
    ww: ['relative-clauses', 'relative-pronouns'],
    links: [{ ...EF }],
  },
  {
    id: 'b1-phrasal-verbs', level: 'B1', emoji: '🧳', title: 'Phrasal verbs for travel',
    intro: 'Check in, take off, set off — verbs with particles.',
    lesson: `
      <ul>
        <li><b>check in</b> — register at an airport/hotel</li>
        <li><b>take off</b> — (plane) leave the ground; (clothes) remove</li>
        <li><b>set off</b> — start a journey</li>
        <li><b>get on / get off</b> — a bus, train, plane</li>
        <li><b>look forward to</b> + -ing — wait with pleasure</li>
        <li><b>run out of</b> — have no more</li>
      </ul>
      <div class="tip">Some phrasal verbs are separable: “Turn <b>the light</b> off” = “Turn off <b>the light</b>”. Pronouns must go in the middle: “Turn <b>it</b> off”.</div>`,
    images: [{ id: 'plane', caption: 'The plane takes off at nine.' }, { id: 'balloon', caption: 'We set off early in the morning.' }],
    quiz: [
      { q: 'The plane ___ at 9:15.', o: ['takes off', 'takes on', 'gets off', 'sets in'], a: 0, e: 'take off.' },
      { q: 'We need to ___ at the hotel before 3 pm.', o: ['check in', 'check on', 'get in', 'set in'], a: 0, e: 'check in.' },
      { q: 'We ___ early to avoid the traffic.', o: ['set off', 'set in', 'took off', 'got up'], a: 0, e: 'set off = start a journey.' },
      { q: 'I’m looking forward ___ you.', o: ['to see', 'to seeing', 'seeing', 'see'], a: 1, e: 'look forward to + -ing.' },
      { q: 'We’ve ___ petrol! There’s a station ahead.', o: ['run out of', 'run into', 'run on', 'run up'], a: 0, e: 'run out of.' },
      { q: 'Choose the correct sentence.', o: ['Turn off it.', 'Turn it off.', 'Turn off it off.', 'Off turn it.'], a: 1, e: 'Pronoun goes between the verb and particle.' },
    ],
    practice: [
      { t: 'match', pairs: [['check in', 'register at a hotel'], ['take off', 'leave the ground'], ['set off', 'start a journey'], ['run out of', 'have no more']] },
      { t: 'type', q: 'I’m looking forward to ___ you. (see)', a: ['seeing'] },
      { t: 'order', words: ['Please', 'turn', 'it', 'off'], a: 'Please turn it off' },
    ],
    ww: ['phrasal-verbs', 'travel-phrasal-verbs'],
    links: [{ ...BBC }, { ...CAMBRIDGE }],
  },

  // ───────────── B2 ─────────────
  {
    id: 'b2-reported', level: 'B2', emoji: '💬', title: 'Reported speech',
    intro: 'Tell others what someone said — tenses step back.',
    lesson: `
      <p>Direct: “I <b>am</b> tired,” she said. → Reported: She said (that) she <b>was</b> tired.</p>
      <ul>
        <li>present simple → past simple</li>
        <li>present perfect → past perfect</li>
        <li>will → would; can → could</li>
        <li>now → then; today → that day; tomorrow → the next day</li>
      </ul>
      <p>Questions: “Where do you live?” → He asked me <b>where I lived</b>. (no inversion)</p>
      <div class="tip">Reporting verbs: <i>say, tell (+ person), ask, suggest, promise, warn.</i> “She <b>told me</b> …” but “She <b>said</b> …”</div>`,
    images: [{ id: 'bigben', caption: '“I live near Big Ben.” → She said she lived near Big Ben.' }],
    quiz: [
      { q: '“I am hungry,” he said. → He said he ___ hungry.', o: ['is', 'was', 'were', 'has been'], a: 1, e: 'present → past.' },
      { q: '“I will call you,” she said. → She said she ___ call me.', o: ['will', 'would', 'did', 'can'], a: 1, e: 'will → would.' },
      { q: '“Where do you live?” → He asked me where ___.', o: ['do I live', 'I live', 'I lived', 'did I live'], a: 2, e: 'No inversion; tense back-shift → lived.' },
      { q: 'She ___ me she was leaving.', o: ['said', 'told', 'spoke', 'asked'], a: 1, e: 'tell + person.' },
      { q: '“I have finished,” he said. → He said he ___ finished.', o: ['has', 'had', 'have', 'was'], a: 1, e: 'present perfect → past perfect.' },
      { q: '“Don’t touch it!” → He warned me ___ it.', o: ['not touch', 'not to touch', 'don’t touch', 'to not touching'], a: 1, e: 'warn + object + (not) to + verb.' },
    ],
    practice: [
      { t: 'match', pairs: [['am / is', 'was'], ['will', 'would'], ['can', 'could'], ['have done', 'had done']] },
      { t: 'type', q: '“I like tea,” she said. → She said she ___ tea. (like)', a: ['liked'] },
      { t: 'order', words: ['He', 'asked', 'me', 'where', 'I', 'lived'], a: 'He asked me where I lived' },
    ],
    ww: ['reported-speech', 'indirect-speech'],
    links: [{ ...bbc('upper-intermediate', 'Reported speech units.') }, { ...EF }],
  },
  {
    id: 'b2-wish', level: 'B2', emoji: '🌠', title: 'Wishes & regrets',
    intro: 'I wish I knew… If only I had…',
    lesson: `
      <ul>
        <li><b>wish + past simple</b> — present wish: <i>I wish I had more time.</i></li>
        <li><b>wish + past perfect</b> — regret about the past: <i>I wish I had studied harder.</i></li>
        <li><b>wish + would</b> — annoying habits: <i>I wish you would stop shouting.</i></li>
        <li><b>If only</b> = stronger wish: <i>If only I knew the answer!</i></li>
      </ul>
      <div class="tip">Use <b>I wish I were</b> (not “was”) in careful English.</div>`,
    images: [{ id: 'balloon', caption: 'I wish I could fly!' }],
    quiz: [
      { q: 'I wish I ___ more free time. (present wish)', o: ['have', 'had', 'will have', 'would have'], a: 1, e: 'wish + past simple.' },
      { q: 'I wish I ___ harder for the exam. (regret)', o: ['studied', 'had studied', 'study', 'would study'], a: 1, e: 'wish + past perfect.' },
      { q: 'I wish he ___ stop talking so loudly.', o: ['will', 'would', 'did', 'can'], a: 1, e: 'wish + would = complaint.' },
      { q: 'If only I ___ rich!', o: ['am', 'were', 'will be', 'have been'], a: 1, e: 'If only + past simple (were).' },
      { q: 'I wish I ___ you yesterday. (didn’t meet you)', o: ['met', 'had met', 'would meet', 'meet'], a: 1, e: 'past regret → had met.' },
      { q: 'Which sentence expresses a regret?', o: ['I wish it were sunny.', 'I wish I had listened.', 'I wish you would help.', 'I wish I had a car.'], a: 1, e: 'wish + past perfect.' },
    ],
    practice: [
      { t: 'match', pairs: [['wish + past simple', 'present wish'], ['wish + past perfect', 'regret'], ['wish + would', 'annoyance']] },
      { t: 'type', q: 'I wish I ___ a bigger house. (have)', a: ['had'] },
      { t: 'order', words: ['I', 'wish', 'I', 'had', 'studied', 'harder'], a: 'I wish I had studied harder' },
    ],
    ww: ['wish-and-if-only', 'regrets'],
    links: [{ ...CAMBRIDGE }, { ...EF }],
  },
  {
    id: 'b2-linking', level: 'B2', emoji: '🪢', title: 'Linking words',
    intro: 'Although, despite, however, therefore — connect ideas like a pro.',
    lesson: `
      <ul>
        <li><b>Contrast</b>: but, although / even though + clause, despite / in spite of + noun/-ing, however, whereas</li>
        <li><b>Result</b>: so, therefore, as a result</li>
        <li><b>Reason</b>: because, since, as, due to + noun</li>
        <li><b>Addition</b>: and, also, moreover, in addition, besides</li>
      </ul>
      <p><span class="ex">Although it was raining, we went out.</span> <span class="ex">Despite the rain, we went out.</span> <span class="ex">It was raining. However, we went out.</span></p>`,
    images: [{ id: 'towerbridge', caption: 'Despite the clouds, the view was beautiful.' }],
    quiz: [
      { q: '___ it was raining, we had a picnic.', o: ['Despite', 'Although', 'However', 'Because'], a: 1, e: 'Although + clause.' },
      { q: '___ the rain, we had a picnic.', o: ['Although', 'Despite', 'However', 'Even though'], a: 1, e: 'Despite + noun.' },
      { q: 'He was tired. ___, he kept working.', o: ['Therefore', 'However', 'Because', 'Despite'], a: 1, e: 'However = contrast between sentences.' },
      { q: 'It was late. ___, we took a taxi.', o: ['Although', 'As a result', 'Despite', 'Whereas'], a: 1, e: 'As a result = consequence.' },
      { q: 'The flight was cancelled ___ the storm.', o: ['due to', 'although', 'so', 'however'], a: 0, e: 'due to + noun.' },
      { q: 'Choose the correct sentence.', o: ['Despite he was ill, he came.', 'Despite being ill, he came.', 'Although being ill, he came.', 'In spite he was ill, he came.'], a: 1, e: 'Despite + -ing.' },
    ],
    practice: [
      { t: 'match', pairs: [['although', 'contrast + clause'], ['despite', 'contrast + noun / -ing'], ['therefore', 'result'], ['moreover', 'addition']] },
      { t: 'type', q: '___ the rain, we went out. (Despite / Although)', a: ['despite'] },
      { t: 'order', words: ['Although', 'it', 'was', 'raining', 'we', 'went', 'out'], a: 'Although it was raining we went out' },
    ],
    ww: ['linking-words', 'contrast-linkers'],
    links: [{ ...bbc('upper-intermediate', 'Upper-intermediate units.') }, { ...CAMBRIDGE }],
  },

  // ───────────── C1 ─────────────
  {
    id: 'c1-cleft', level: 'C1', emoji: '🔦', title: 'Cleft sentences',
    intro: 'It was Tom who… / What I need is… — put the spotlight on one idea.',
    lesson: `
      <ul>
        <li><b>It-cleft</b>: <i>It was <u>Maria</u> who solved the problem.</i> / <i>It is <u>patience</u> that matters.</i></li>
        <li><b>Wh-cleft</b>: <i>What I need is a holiday.</i> / <i>What she did was call the police.</i></li>
        <li><b>All / The thing</b>: <i>All I want is some peace.</i></li>
      </ul>
      <div class="tip">Compare the neutral “Maria solved the problem” with “<b>It was Maria who</b> solved the problem” — now the focus is Maria.</div>`,
    images: [{ id: 'sydney', caption: 'It was Utzon who designed the Opera House.' }],
    quiz: [
      { q: 'It was Maria ___ solved the problem.', o: ['which', 'who', 'what', 'whose'], a: 1, e: 'It was + person + who.' },
      { q: '___ I need is a good rest.', o: ['That', 'What', 'Which', 'It'], a: 1, e: 'Wh-cleft: What I need is…' },
      { q: 'It is patience ___ matters most.', o: ['what', 'that', 'who', 'where'], a: 1, e: 'It is + thing + that.' },
      { q: 'All she wanted ___ to go home.', o: ['was', 'were', 'is being', 'has'], a: 0, e: 'All she wanted was …' },
      { q: 'What he did ___ apologise.', o: ['was', 'is', 'were', 'did'], a: 0, e: 'What he did was (to) apologise.' },
      { q: 'Which sentence emphasises the place?', o: ['We met in Paris.', 'It was in Paris that we met.', 'Paris we met.', 'We in Paris met.'], a: 1, e: 'It was in Paris that …' },
    ],
    practice: [
      { t: 'order', words: ['What', 'I', 'need', 'is', 'a', 'holiday'], a: 'What I need is a holiday' },
      { t: 'type', q: 'It was Tom ___ broke the window. (who / which)', a: ['who'] },
      { t: 'order', words: ['It', 'was', 'in', 'Paris', 'that', 'we', 'met'], a: 'It was in Paris that we met' },
    ],
    ww: ['cleft-sentences', 'emphasis'],
    links: [{ ...CAMBRIDGE }, { ...bbc('towards-advanced', 'Advanced grammar units.') }],
  },
  {
    id: 'c1-participle', level: 'C1', emoji: '✂️', title: 'Participle clauses',
    intro: 'Having finished, she left. Written in 1925, the book…',
    lesson: `
      <ul>
        <li><b>-ing clause</b> (active, same time): <i>Walking home, I saw a fox.</i></li>
        <li><b>Having + pp</b> (finished first): <i>Having finished, she went home.</i></li>
        <li><b>past participle</b> (passive): <i>Built in 1632, the Taj Mahal is still stunning.</i></li>
      </ul>
      <div class="tip">The subject of the participle clause must be the <b>same</b> as the main clause. ✗ “Walking down the street, the rain started.” ✓ “Walking down the street, I felt the rain.”</div>`,
    images: [{ id: 'tajmahal', caption: 'Built in the 17th century, the Taj Mahal attracts millions.' }],
    quiz: [
      { q: '___ the exam, she felt relieved.', o: ['Finished', 'Having finished', 'Finishing', 'To finish'], a: 1, e: 'Having + pp: action completed first.' },
      { q: '___ in 1925, the novel is still popular.', o: ['Published', 'Publishing', 'Having publish', 'Publish'], a: 0, e: 'Passive meaning → past participle.' },
      { q: '___ home, I met an old friend.', o: ['Walk', 'Walking', 'Walked', 'To walk'], a: 1, e: 'Same time, active → -ing.' },
      { q: 'Which sentence is correct?', o: ['Walking home, it began to rain.', 'Walking home, I got wet.', 'Walked home, I got wet.', 'To walk home, got wet.'], a: 1, e: 'Same subject needed: I … I.' },
      { q: '___ the news, he called his mother.', o: ['Hearing', 'Heard', 'To hear', 'Hear'], a: 0, e: 'Hearing the news (immediately before).' },
      { q: 'Not ___ the answer, she stayed silent.', o: ['knew', 'knowing', 'known', 'to know'], a: 1, e: 'Not knowing …' },
    ],
    practice: [
      { t: 'match', pairs: [['Walking home, I …', 'at the same time'], ['Having eaten, I …', 'finished first'], ['Built in 1632, it …', 'passive meaning']] },
      { t: 'type', q: '___ (finish) his work, he went out. Use “Having …”.', a: ['having finished'] },
      { t: 'order', words: ['Not', 'knowing', 'the', 'answer', 'she', 'stayed', 'silent'], a: 'Not knowing the answer she stayed silent' },
    ],
    ww: ['participle-clauses', 'advanced-grammar'],
    links: [{ ...CAMBRIDGE }, { ...EF }],
  },
  {
    id: 'c1-word-formation', level: 'C1', emoji: '🧬', title: 'Word formation',
    intro: 'Prefixes and suffixes: unbelievable, development, reliability.',
    lesson: `
      <ul>
        <li><b>Prefixes</b>: un- / in- / im- / ir- / dis- (negative), re- (again), mis- (wrongly), over- / under-</li>
        <li><b>Noun suffixes</b>: -tion, -ment, -ness, -ity, -ance/-ence</li>
        <li><b>Adjective suffixes</b>: -able, -ful, -less, -ive, -ous, -al</li>
        <li><b>Verb suffixes</b>: -ise/-ize, -en, -ify</li>
      </ul>
      <p><span class="ex">reliable → unreliable → unreliability</span> <span class="ex">decide → decision → decisive</span></p>
      <div class="tip">Predict the part of speech first (noun? adjective?), then choose the suffix.</div>`,
    images: [{ id: 'coffee', caption: 'Coffee is addictive; caffeine addiction is real.' }],
    quiz: [
      { q: 'Noun from “develop”:', o: ['developing', 'development', 'developal', 'developness'], a: 1, e: 'develop → development.' },
      { q: 'Opposite of “possible”:', o: ['unpossible', 'dispossible', 'impossible', 'nonpossible'], a: 2, e: 'im- before p.' },
      { q: 'Adjective from “danger”:', o: ['dangerful', 'dangerous', 'dangerly', 'dangerable'], a: 1, e: 'danger → dangerous.' },
      { q: 'Verb from “short”:', o: ['shorten', 'shortify', 'shortise', 'shortion'], a: 0, e: 'short → shorten.' },
      { q: 'Noun from “reliable”:', o: ['reliability', 'reliableness', 'reliance', 'reliant'], a: 0, e: 'reliable → reliability.' },
      { q: 'The prefix “mis-” in “misunderstand” means …', o: ['again', 'wrongly', 'before', 'not'], a: 1, e: 'mis- = wrongly.' },
    ],
    practice: [
      { t: 'match', pairs: [['decide', 'decision'], ['happy', 'happiness'], ['employ', 'employment'], ['important', 'importance']] },
      { t: 'type', q: 'Opposite of “legal”: ___', a: ['illegal'] },
      { t: 'type', q: 'Adjective from “care” meaning “with care”: ___', a: ['careful'] },
    ],
    ww: ['word-formation', 'prefixes-and-suffixes'],
    links: [{ ...CAMBRIDGE }, { ...BBC }],
  },

  // ───────────── C2 ─────────────
  {
    id: 'c2-synonyms', level: 'C2', emoji: '🔍', title: 'Shades of meaning',
    intro: 'Glance, glimpse, peek, stare — pick the exact word.',
    lesson: `
      <ul>
        <li><b>look</b>: glance (quick), glimpse (brief, by chance), peek (secretly), stare (long, fixed), gaze (long, admiring), peer (with difficulty)</li>
        <li><b>walk</b>: stroll (relaxed), stride (confident), stumble (nearly fall), trudge (tired), wander (no goal)</li>
        <li><b>say</b>: whisper, mutter (unclear, annoyed), declare, murmur, exclaim</li>
      </ul>
      <div class="tip">Precise verbs replace verb + adverb: “walk slowly and tiredly” → “trudge”.</div>`,
    images: [{ id: 'bigben', caption: 'to gaze at a tower' }, { id: 'bicycle', caption: 'to glimpse a bicycle behind the glass' }],
    quiz: [
      { q: 'To look at something for a long time, with admiration:', o: ['glance', 'gaze', 'peek', 'glimpse'], a: 1, e: 'gaze.' },
      { q: 'To walk slowly in a relaxed way:', o: ['stride', 'stroll', 'trudge', 'stumble'], a: 1, e: 'stroll.' },
      { q: 'To say something quietly and unclearly, often annoyed:', o: ['declare', 'mutter', 'exclaim', 'announce'], a: 1, e: 'mutter.' },
      { q: 'To look at something secretly through a small opening:', o: ['peek', 'stare', 'gaze', 'glare'], a: 0, e: 'peek.' },
      { q: 'To walk wearily with heavy steps:', o: ['stroll', 'trudge', 'stride', 'march'], a: 1, e: 'trudge.' },
      { q: 'To look angrily:', o: ['glance', 'glare', 'peek', 'gaze'], a: 1, e: 'glare.' },
    ],
    practice: [
      { t: 'match', pairs: [['glance', 'a very quick look'], ['stare', 'look for a long time, fixed'], ['stroll', 'walk in a relaxed way'], ['whisper', 'speak very quietly']] },
      { t: 'type', q: 'He walked wearily with heavy steps: he ___ home. (trudged)', a: ['trudged'] },
    ],
    ww: ['synonyms', 'verbs-of-looking'],
    links: [{ ...CAMBRIDGE }, { ...BBC }],
  },
  {
    id: 'c2-figurative', level: 'C2', emoji: '🎭', title: 'Figurative language',
    intro: 'Metaphor, simile, irony, understatement, hyperbole.',
    lesson: `
      <ul>
        <li><b>Metaphor</b>: Time is a thief.</li>
        <li><b>Simile</b>: as brave as a lion; runs like the wind.</li>
        <li><b>Hyperbole</b> (exaggeration): I’ve told you a million times.</li>
        <li><b>Understatement</b>: “It’s a bit chilly” (during a blizzard).</li>
        <li><b>Irony</b>: saying the opposite: “Lovely weather!” in a storm.</li>
        <li><b>Personification</b>: The wind whispered through the trees.</li>
      </ul>`,
    images: [{ id: 'balloon', caption: 'Her mind was a balloon, floating away.' }],
    quiz: [
      { q: '“Life is a journey.” is a …', o: ['simile', 'metaphor', 'irony', 'understatement'], a: 1, e: 'Direct comparison without like/as.' },
      { q: '“As cold as ice” is a …', o: ['metaphor', 'simile', 'hyperbole', 'irony'], a: 1, e: 'Uses “as … as”.' },
      { q: '“I’m so hungry I could eat a horse.”', o: ['understatement', 'hyperbole', 'irony', 'simile'], a: 1, e: 'Exaggeration.' },
      { q: '“Just a scratch,” said the knight with no arm. This is …', o: ['understatement', 'hyperbole', 'metaphor', 'personification'], a: 0, e: 'Making something sound smaller.' },
      { q: 'Saying “Great job!” after a terrible mistake is …', o: ['irony', 'simile', 'metaphor', 'personification'], a: 0, e: 'Meaning the opposite.' },
      { q: '“The wind whispered” is …', o: ['personification', 'simile', 'understatement', 'irony'], a: 0, e: 'Human action given to the wind.' },
    ],
    practice: [
      { t: 'match', pairs: [['Time is money.', 'metaphor'], ['as light as a feather', 'simile'], ['I’ve waited forever.', 'hyperbole'], ['The sun smiled at us.', 'personification']] },
      { t: 'type', q: '“Not bad!” (about an amazing performance) is an example of ___ (understatement / hyperbole).', a: ['understatement'] },
    ],
    ww: ['figurative-language', 'metaphor-and-simile'],
    links: [{ title: 'Wikipedia — Figure of speech', url: 'https://en.wikipedia.org/wiki/Figure_of_speech', note: 'Background reading (CC BY-SA).' }, { ...CAMBRIDGE }],
  },
  {
    id: 'c2-ellipsis', level: 'C2', emoji: '✨', title: 'Ellipsis & stylistic devices',
    intro: 'Leave words out elegantly and vary your style.',
    lesson: `
      <ul>
        <li><b>Ellipsis</b>: leave out repeated words — <i>She said she would call, and she did.</i> → <i>She said she would call, and did.</i></li>
        <li><b>Substitution</b>: <i>I’ll take the red one.</i> (one = book/car/…); <i>so / not</i>: “Will it rain?” “I hope not / I think so.”</li>
        <li><b>Fronting</b>: <i>Rarely have I seen …</i>, <i>Such was his anger that …</i></li>
        <li><b>Parallelism</b>: <i>We came, we saw, we conquered.</i></li>
      </ul>
      <div class="tip">Native-like writing is often <b>shorter</b>, not longer: cut what the reader can guess.</div>`,
    images: [{ id: 'cat', caption: 'I like the black cat, not the white one.' }],
    quiz: [
      { q: '“Will it rain tomorrow?” — “I hope ___.”', o: ['so', 'not', 'it', 'no'], a: 1, e: '“I hope not” = I hope it won’t rain.' },
      { q: 'Which sentence uses ellipsis?', o: ['She called, and she called him.', 'She called and left.', 'She called, she left, she called.', 'Called she and left.'], a: 1, e: 'The subject “she” is omitted in the 2nd verb.' },
      { q: 'I like both cars, but I prefer the red ___.', o: ['car', 'one', 'it', 'that'], a: 1, e: 'one replaces “car”.' },
      { q: '“Such was his fury that he left.” is an example of …', o: ['fronting', 'ellipsis', 'substitution', 'a simile'], a: 0, e: 'Fronting: moving words to the beginning.' },
      { q: '“We came, we saw, we conquered.” shows …', o: ['parallelism', 'irony', 'understatement', 'cleft'], a: 0, e: 'Repeated parallel structure.' },
      { q: 'Choose the more concise version.', o: ['He said he would help and he helped.', 'He said he would help and did.', 'He said he would help, he did help.', 'He said he’d help, and he, he did.'], a: 1, e: '“and did” avoids repetition.' },
    ],
    practice: [
      { t: 'match', pairs: [['I hope so.', 'substitution'], ['and did', 'ellipsis'], ['Such was his anger…', 'fronting'], ['We came, we saw…', 'parallelism']] },
      { t: 'type', q: '“Is he coming?” — “I don’t think ___.” (so / not)', a: ['so'] },
      { t: 'order', words: ['Such', 'was', 'his', 'anger', 'that', 'he', 'left'], a: 'Such was his anger that he left' },
    ],
    ww: ['ellipsis', 'advanced-english'],
    links: [{ ...CAMBRIDGE }, { ...EF }],
  },
];
