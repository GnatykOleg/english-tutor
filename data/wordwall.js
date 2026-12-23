// Wordwall (https://wordwall.net) community search pages by keyword, one or more per topic.
// Wordwall blocks automated requests, so these links follow its public URL pattern and are not auto-verified.
export const WORDWALL = {
  'a1-food-animals': ['food', 'animals'],
  'a1-be-countries': ['verb-to-be', 'countries'],
  'a2-travel-past': ['past-simple', 'irregular-verbs'],
  'a2-routine': ['daily-routine', 'adverbs-of-frequency'],
  'b1-present-perfect': ['present-perfect', 'have-you-ever'],
  'b1-future': ['will-going-to', 'future-forms'],
  'b2-conditionals': ['conditionals', 'second-conditional'],
  'b2-passive': ['passive-voice', 'landmarks'],
  'c1-inversion': ['inversion', 'advanced-grammar'],
  'c1-collocations': ['collocations', 'make-or-do'],
  'c2-idioms': ['idioms', 'animal-idioms'],
  'c2-register': ['formal-and-informal', 'register'],
};

export const wordwallLinks = (id, extra) =>
  (extra || WORDWALL[id] || []).map((k) => ({
    title: `Wordwall — “${k.replaceAll('-', ' ')}” games`,
    url: `https://wordwall.net/community/${k}`,
    note: 'Free interactive games made by teachers.',
  }));
