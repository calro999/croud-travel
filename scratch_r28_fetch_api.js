const fs = require('fs');

const envContent = fs.readFileSync('.env', 'utf8');
const env = {};
for (const line of envContent.split('\n')) {
  const m = line.match(/^([^=]+)=(.*)$/);
  if (m) env[m[1].trim()] = m[2].trim().replace(/^["']|["']$/g, '');
}

const APP_ID = env.RAKUTEN_APPLICATION_ID;
const ACCESS_KEY = env.RAKUTEN_ACCESS_KEY;
const AFFILIATE_ID = env.RAKUTEN_AFFILIATE_ID || '';

if (!APP_ID || !ACCESS_KEY) {
  console.error('Missing RAKUTEN_APPLICATION_ID or RAKUTEN_ACCESS_KEY');
  process.exit(1);
}

const TARGETS = [
  { slug: 'autumn-tohoku-yonezawagyu-sukiyaki-guide', keyword: '米沢 温泉', prefs: ['山形県'] },
  { slug: 'fukui-famous-echizen-crab-sauce-sake-hotels-guide', keyword: 'あわら温泉', prefs: ['福井県'] },
  { slug: 'autumn-kyushu-beppu-seafood-guide', keyword: '別府温泉', prefs: ['大分県'] },
  { slug: 'nasu-famous-things-gourmet-hotels-guide', keyword: '那須温泉', prefs: ['栃木県'] },
  { slug: 'autumn-kanto-gunma-ikaho-momiji-guide', keyword: '伊香保温泉', prefs: ['群馬県'] },
  { slug: 'noboribetsu-famous-things-gourmet-hotels-guide', keyword: '登別温泉', prefs: ['北海道'] },
  { slug: 'autumn-kanto-hakone-matsutake-gourmet-guide', keyword: '箱根湯本温泉', prefs: ['神奈川県'] },
  { slug: 'mud-onsen-doroyu-pack-japan-guide', keyword: '泥湯', prefs: [] },
  { slug: 'shinkansen-station-free-shuttle-bus-hotels-guide', keyword: '新幹線 送迎 温泉', prefs: [] },
  { slug: 'tochigi-famous-nikko-strawberry-sake-hotels-guide', keyword: '日光 温泉', prefs: ['栃木県'] },
  { slug: 'ibusuki-onsen-sand-bath-kaimondake-guide', keyword: '指宿温泉', prefs: ['鹿児島県'] },
  { slug: 'munakata-fukutsu-hikari-no-michi-hotels-guide', keyword: '宗像', prefs: ['福岡県'] },
  { slug: 'autumn-hokuriku-crab-gourmet-guide', keyword: '加賀温泉', prefs: ['石川県', '福井県', '富山県'] },
  { slug: 'autumn-tohoku-salmon-gourmet-guide', keyword: '三陸 温泉', prefs: ['岩手県', '宮城県', '青森県', '秋田県', '山形県', '福島県'] },
  { slug: 'glamping-guide', keyword: 'グランピング', prefs: [] },
];

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

async function fetchRakuten(keyword) {
  const params = new URLSearchParams({
    applicationId: APP_ID,
    accessKey: ACCESS_KEY,
    keyword,
    hits: '15',
    formatVersion: '2',
    responseType: 'middle',
  });
  if (AFFILIATE_ID) params.set('affiliateId', AFFILIATE_ID);
  const url = `https://openapi.rakuten.co.jp/engine/api/Travel/KeywordHotelSearch/20170426?${params.toString()}`;
  const res = await fetch(url, {
    headers: {
      'User-Agent': 'croud-travel/1.0',
      'Referer': 'https://croud-travel.pages.dev/',
      'Origin': 'https://croud-travel.pages.dev',
    },
  });
  const text = await res.text();
  if (!res.ok) {
    throw new Error(`HTTP ${res.status}: ${text.slice(0, 200)}`);
  }
  return JSON.parse(text);
}

(async () => {
  const evidence = {};
  for (const t of TARGETS) {
    try {
      const data = await fetchRakuten(t.keyword);
      const hotels = (data.hotels || []).map((h) => {
        const info = h[0]?.hotelBasicInfo || h.hotel?.[0]?.hotelBasicInfo || h.hotelBasicInfo || {};
        return {
          hotelNo: info.hotelNo,
          hotelName: info.hotelName,
          address1: info.address1,
          address2: info.address2,
          hotelMinCharge: info.hotelMinCharge,
          reviewAverage: info.reviewAverage,
          reviewCount: info.reviewCount,
          access: info.access,
          nearestStation: info.nearestStation,
          hotelInformationUrl: info.hotelInformationUrl,
        };
      }).filter((h) => h.hotelName);

      const filtered = t.prefs.length > 0
        ? hotels.filter((h) => t.prefs.some((p) => (h.address1 || '').includes(p)))
        : hotels;

      evidence[t.slug] = {
        keyword: t.keyword,
        prefs: t.prefs,
        fetchedAt: new Date().toISOString(),
        totalRaw: hotels.length,
        filteredCount: filtered.length,
        hotels: filtered.slice(0, 6),
      };
      console.log(`OK ${t.slug}: raw=${hotels.length}, filtered=${filtered.length}`);
    } catch (e) {
      console.error(`ERR ${t.slug}:`, e.message);
      evidence[t.slug] = { keyword: t.keyword, error: e.message, hotels: [] };
    }
    await sleep(1100);
  }
  fs.writeFileSync('scratch_r28_rakuten_evidence.json', JSON.stringify(evidence, null, 2));
  console.log('Saved scratch_r28_rakuten_evidence.json');
})();
