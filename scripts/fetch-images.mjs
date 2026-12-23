// Fetches title, author and license for Wikimedia Commons files and writes data/images.json.
// Usage: node scripts/fetch-images.mjs
import { writeFileSync } from 'node:fs';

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

const out = {};
for (const [id, file] of Object.entries(FILES)) {
  const m = await info(file);
  out[id] = {
    src: `https://commons.wikimedia.org/wiki/Special:FilePath/${encodeURIComponent(file.replaceAll(' ', '_'))}?width=640`,
    page: `https://commons.wikimedia.org/wiki/File:${encodeURIComponent(file.replaceAll(' ', '_'))}`,
    author: strip(m.Artist?.value) || 'Unknown',
    license: m.LicenseShortName?.value || 'See file page',
    licenseUrl: m.LicenseUrl?.value || null,
  };
  console.log(id, out[id].license, '-', out[id].author.slice(0, 40));
  await sleep(2500);
}
writeFileSync(new URL('../data/images.json', import.meta.url), JSON.stringify(out, null, 2) + '\n');
