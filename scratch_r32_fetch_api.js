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

const TARGETS = [
  { slug: 'sado-island-gold-mine-world-heritage-hotels-guide', keyword: '佐渡 ホテル', prefs: ['新潟県'] },
  { slug: 'unazuki-kurobe-gorge-trolley-ryokan-guide', keyword: '宇奈月温泉', prefs: ['富山県'] },
  { slug: 'himi-onsen-tateyama-view-buri-guide', keyword: '氷見温泉', prefs: ['富山県'] },
  { slug: 'iseshima-oceanview-hotel-guide', keyword: '伊勢志摩', prefs: ['三重県'] },
  { slug: 'takeo-onsen-romon-saga-beef-guide', keyword: '武雄温泉', prefs: ['佐賀県'] },
  { slug: 'pet-friendly-hotel-guide', keyword: 'ペットと泊まれる 温泉', prefs: [] },
  { slug: 'shimanami-kaido-imabari-onsen-hotels-guide', keyword: '今治', prefs: ['愛媛県'] },
  { slug: 'kamogawakan-boso-ocean-view-spa-guide', keyword: '鴨川館', prefs: ['千葉県'] },
  { slug: 'autumn-shikoku-ehime-mikan-gourmet-guide', keyword: '道後温泉', prefs: ['愛媛県'] },
  { slug: 'sado-island-gold-mine-sunset-hotels-guide', keyword: '佐渡 温泉', prefs: ['新潟県'] },
  { slug: 'hotel-greenhill-kagoshima-stay-guide', keyword: 'ホテルグリーンヒル 鹿児島', prefs: ['鹿児島県'] },
  { slug: 'ibusuki-royal-hotel-ocean-view-guide', keyword: '指宿ロイヤルホテル', prefs: ['鹿児島県'] },
  { slug: 'nanjo-sefa-utaki-hyakuna-garan-resort-hotels-guide', keyword: '南城 沖縄 ホテル', prefs: ['沖縄県'] },
  { slug: 'autumn-hokkaido-shikotsuko-gourmet-guide', keyword: '支笏湖温泉', prefs: ['北海道'] },
  { slug: 'itoshima-futamigaura-sunset-ocean-hotels-guide', keyword: '糸島', prefs: ['福岡県'] },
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
  if (!res.ok) throw new Error(`HTTP ${res.status}: ${text.slice(0, 200)}`);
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
          address1: info.address1 || '',
          address2: info.address2 || '',
          address: `${info.address1 || ''}${info.address2 || ''}`,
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
      console.log(`OK ${t.slug}: raw=${hotels.length}, filtered=${filtered.length}, sample_hotelNo=${filtered[0]?.hotelNo}, sample_addr=${filtered[0]?.address}`);
    } catch (e) {
      console.error(`ERR ${t.slug}:`, e.message);
      evidence[t.slug] = { keyword: t.keyword, error: e.message, hotels: [] };
    }
    await sleep(1100);
  }
  fs.writeFileSync('scratch_r32_rakuten_evidence.json', JSON.stringify(evidence, null, 2));
  console.log('Saved scratch_r32_rakuten_evidence.json');
})();
