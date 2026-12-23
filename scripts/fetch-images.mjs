// Fetches title, author and license for Wikimedia Commons files and writes data/images.json.
// Usage: node scripts/fetch-images.mjs
import { readFileSync, writeFileSync, existsSync } from 'node:fs';

const FILES = {
  apple: 'Red Apple.jpg',
  banana: 'Banana-Single.jpg',
  pizza: 'Pizza-3007395.jpg',
  coffee: 'Cup of Coffee.jpg',
  cat: 'Cat November 2010-1a.jpg',
  dog: 'Golden Retriever Dukedestiny01 drvd.jpg',
  bicycle: 'Bicycle reflections.jpg',
  plane: 'Aeroflot Airbus A330 Kustov.jpg',
  balloon: 'Hot air balloon.jpg',
  bigben: 'Big Ben London.jpg',
  towerbridge: 'Tower Bridge from Shad Thames.jpg',
  liberty: 'Statue of Liberty, NY.jpg',
  sydney: 'Sydney Opera House - Dec 2008.jpg',
  tajmahal: 'Taj Mahal (Edited).jpeg',
  rainbow: 'Double-alaskan-rainbow.jpg',
  flower: 'Magnolia grandiflora - flower 1.jpg',
  livingroom: 'Sittingroom-edit1.jpg',
  bread: 'Korb mit Brötchen.JPG',
  tea: 'Longjing tea steeping in gaiwan.jpg',
  supermarket: 'Stop&Shop.jpg',
  money: 'Euro coins and banknotes (cropped).jpg',
  suitcase: 'Suitcase1.jpg',
  passport: 'Passports-assorted.jpg',
  everest: 'Mt. Everest from Gokyo Ri November 5, 2012.jpg',
  rain: 'Hard rain on a roof.jpg',
  library: 'SanDiegoCityCollegeLearningResource - bookshelf.jpg',
  eiffel: 'Tour Eiffel Wikimedia Commons (cropped).jpg',
  colosseum: 'Colosseo 2020.jpg',
  greatwall: 'The Great Wall of China at Jinshanling-edit.jpg',
  fuji: 'View of Mount Fuji from Ōwakudani 20211202.jpg',
  niagara: '3Falls Niagara.jpg',
  hamburger: 'RedDot Burger.jpg',
  orange: 'Oranges - whole-halved-segment.jpg',
  strawberry: 'Garden strawberry (Fragaria × ananassa) single2.jpg',
  carrot: 'Vegetable-Carrot-Bundle-wStalks.jpg',
  milk: 'Glass of Milk (33657535532).jpg',
  cheese: 'International cheese platters.jpg',
  horse: 'Nokota Horses cropped.jpg',
  elephant: 'African Bush Elephant.jpg',
  lion: '020 The lion king Snyggve in the Serengeti National Park Photo by Giles Laurent.jpg',
  penguin: 'South Shetland-2016-Deception Island–Chinstrap penguin (Pygoscelis antarctica) 04.jpg',
  butterfly: 'Fesoj - Papilio machaon (by).jpg',
  moon: 'FullMoon2010.jpg',
  beach: 'Race point (308191326).jpg',
  desert: 'Rub al Khali 002.JPG',
  island: 'Oahu.jpg',
  lake: 'Lake Idro Italy 2005-08-16.jpg',
  piano: 'Steinway Vienna 002.JPG',
  castle: 'Panorámica Otoño Alcázar de Segovia.jpg',
  egg: 'Adolphe Millot oeufs-fixed.jpg',
  sandwich: 'Bacon, lettuce, tomato, and avocado.jpg',
  tennis: '2013 Australian Open - Guillaume Rufin.jpg',
  swimming: '40. Schwimmzonen- und Mastersmeeting Enns 2017 100m Brust Herren USC Traun-9897.jpg',
  teacher: 'A public high school teacher in a classroom in the United States 08.jpg',
  firefighter: 'FiremenFightBurningBarn.jpg',
  taxi: 'TAXI.jpg',
  restaurant: 'Barbieri - ViaSophia25668.jpg',
  garden: 'Brooklyn Botanic Garden New York May 2015 010.jpg',
  sun: 'The Sun in white light.jpg',
  tree: 'Usamljeni jasen - panoramio (cropped).jpg',
  hospital: 'Hospital-de-Bellvitge.jpg',
};

const API = 'https://commons.wikimedia.org/w/api.php';
const strip = (h = '') => h.replace(/<[^>]+>/g, '').replace(/&amp;/g, '&').replace(/\s+/g, ' ').trim();
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

async function info(title) {
  const url = `${API}?${new URLSearchParams({
    action: 'query', format: 'json', prop: 'imageinfo', iiprop: 'extmetadata', titles: `File:${title}`,
  })}`;
  for (let i = 0; i < 8; i++) {
    const res = await fetch(url, { headers: { 'User-Agent': 'english-tutor-static-app/1.0' } });
    if (res.ok) {
      const page = Object.values((await res.json()).query.pages)[0];
      if (page.imageinfo) return page.imageinfo[0].extmetadata;
      throw new Error(`Missing file: ${title}`);
    }
    await sleep(6000 * (i + 1));
  }
  throw new Error(`Failed: ${title}`);
}

const OUT = new URL('../data/images.json', import.meta.url);
const out = existsSync(OUT) ? JSON.parse(readFileSync(OUT, 'utf8')) : {};
// Hand-cleaned author credits (Commons metadata is messy for these files).
const AUTHOR_FIX = {
  dog: 'Janneke Vreugdenhil; derivative work: Anka Friedrich',
  livingroom: 'Mruk20', passport: 'Normadic', money: 'Avij',
  horse: 'François Marchal; derivative work: Dana boomer', elephant: 'Muhammad Mahdi Karim', lake: 'Marius (Commons user)',
};
for (const [id, file] of Object.entries(FILES)) {
  if (out[id]) continue; // already fetched; delete the entry to refresh it
  try {
  const m = await info(file);
  out[id] = {
    src: `https://commons.wikimedia.org/wiki/Special:FilePath/${encodeURIComponent(file.replaceAll(' ', '_'))}?width=640`,
    page: `https://commons.wikimedia.org/wiki/File:${encodeURIComponent(file.replaceAll(' ', '_'))}`,
    author: strip(m.Artist?.value) || 'Unknown',
    license: m.LicenseShortName?.value || 'See file page',
    licenseUrl: m.LicenseUrl?.value || null,
  };
  if (AUTHOR_FIX[id]) out[id].author = AUTHOR_FIX[id];
  console.log(id, out[id].license, '-', out[id].author.slice(0, 40));
  } catch (e) { console.warn('SKIP', id, e.message); }
  await sleep(2500);
  writeFileSync(OUT, JSON.stringify(out, null, 2) + '\n');
}
