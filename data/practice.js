// Interactive, ungraded exercises per topic id.
// type: { t:'type', q, a:[accepted answers] }   order: { t:'order', words, a }   match: { t:'match', pairs:[[left,right]] }
export const PRACTICE = {
  'a1-food-animals': [
    { t: 'match', pairs: [['🍎', 'an apple'], ['🍕', 'a pizza'], ['🐱', 'a cat'], ['☕', 'a coffee']] },
    { t: 'type', q: 'I have ___ egg. (a / an)', a: ['an'] },
    { t: 'order', words: ['I', 'like', 'pizza'], a: 'I like pizza' },
  ],
  'a1-be-countries': [
    { t: 'order', words: ['She', 'is', 'from', 'India'], a: 'She is from India' },
    { t: 'type', q: 'We ___ from Australia. (be)', a: ['are'] },
    { t: 'match', pairs: [['I', 'am'], ['he / she', 'is'], ['you / we / they', 'are']] },
  ],
  'a2-travel-past': [
    { t: 'match', pairs: [['go', 'went'], ['fly', 'flew'], ['see', 'saw'], ['ride', 'rode']] },
    { t: 'type', q: 'Last year we ___ (visit) Paris.', a: ['visited'] },
    { t: 'order', words: ['Did', 'you', 'see', 'the', 'plane', '?'], a: 'Did you see the plane' },
  ],
  'a2-routine': [
    { t: 'type', q: 'She usually ___ (walk) to work.', a: ['walks'] },
    { t: 'order', words: ['He', 'is', 'never', 'late'], a: 'He is never late' },
    { t: 'match', pairs: [['100%', 'always'], ['about 50%', 'sometimes'], ['0%', 'never']] },
  ],
  'b1-present-perfect': [
    { t: 'match', pairs: [['write', 'written'], ['see', 'seen'], ['be', 'been'], ['eat', 'eaten']] },
    { t: 'type', q: 'I have lived here ___ 2020. (for / since)', a: ['since'] },
    { t: 'order', words: ['Have', 'you', 'ever', 'been', 'to', 'London', '?'], a: 'Have you ever been to London' },
  ],
  'b1-future': [
    { t: 'type', q: 'Look at the sky! It ___ (be going to / rain) soon. Write the full phrase.', a: ['is going to rain'] },
    { t: 'match', pairs: [['quick decision', 'will'], ['plan', 'going to'], ['arrangement', 'present continuous']] },
    { t: 'order', words: ['I', 'will', 'help', 'you'], a: 'I will help you' },
  ],
  'b2-conditionals': [
    { t: 'match', pairs: [['Zero', 'If you heat ice, it melts.'], ['First', 'If it rains, we will stay in.'], ['Second', 'If I won, I would travel.'], ['Third', 'If I had left, I would have caught it.']] },
    { t: 'type', q: 'If I ___ you, I would apologise. (be)', a: ['were'] },
    { t: 'order', words: ['If', 'she', 'had', 'studied', 'she', 'would', 'have', 'passed'], a: 'If she had studied she would have passed' },
  ],
  'b2-passive': [
    { t: 'type', q: 'The bridge ___ (open) in 1894. Use the passive.', a: ['was opened'] },
    { t: 'order', words: ['The', 'statue', 'was', 'given', 'by', 'France'], a: 'The statue was given by France' },
    { t: 'match', pairs: [['They built it.', 'It was built.'], ['They speak English.', 'English is spoken.'], ['They will open it.', 'It will be opened.']] },
  ],
  'c1-inversion': [
    { t: 'order', words: ['Never', 'have', 'I', 'seen', 'such', 'a', 'view'], a: 'Never have I seen such a view' },
    { t: 'type', q: 'No sooner had we arrived ___ it began to rain. (than / when)', a: ['than'] },
    { t: 'order', words: ['Rarely', 'do', 'we', 'eat', 'out'], a: 'Rarely do we eat out' },
  ],
  'c1-collocations': [
    { t: 'match', pairs: [['make', 'a decision'], ['do', 'homework'], ['heavy', 'traffic'], ['deep', 'sleep']] },
    { t: 'type', q: 'She wants to ___ progress in French. (make / do)', a: ['make'] },
    { t: 'type', q: 'Could you do me a ___? (favour)', a: ['favour', 'favor'] },
  ],
  'c2-idioms': [
    { t: 'match', pairs: [['let the cat out of the bag', 'reveal a secret'], ['a dark horse', 'someone with hidden talents'], ['the elephant in the room', 'an ignored problem'], ['raining cats and dogs', 'raining heavily']] },
    { t: 'type', q: 'Don’t count your chickens before they ___.', a: ['hatch'] },
  ],
  'c2-register': [
    { t: 'match', pairs: [['buy', 'purchase'], ['start', 'commence'], ['help', 'assist'], ['enough', 'sufficient']] },
    { t: 'order', words: ['It', 'would', 'appear', 'that', 'the', 'results', 'are', 'inconclusive'], a: 'It would appear that the results are inconclusive' },
  ],
};
