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
  { slug: 'osaka-famous-takoyaki-kushikatsu-hotels-guide', keyword: '難波 ホテル', prefs: ['大阪府'] },
  { slug: 'autumn-koshinetsu-nagano-karuizawa-autumn-guide', keyword: '軽井沢 ホテル', prefs: ['長野県'] },
  { slug: 'setouchiso-sakaide-seto-bridge-udon-guide', keyword: '坂出', prefs: ['香川県'] },
  { slug: 'theme-kominka-hidden-luxury-onsen-guide', keyword: '古民家 温泉', prefs: [] },
  { slug: 'iwate-sake-famous-breweries-guide', keyword: '盛岡 温泉 ホテル', prefs: ['岩手県'] },
  { slug: 'yamanashi-katsunuma-grape-isawa-onsen-hotels-guide', keyword: '石和温泉', prefs: ['山梨県'] },
  { slug: 'tokyo-famous-monjayaki-edomae-sake-hotels-guide', keyword: '浅草 月島 ホテル', prefs: ['東京都'] },
  { slug: 'atsumi-bankokuya-guide', keyword: 'あつみ温泉 萬国屋', prefs: ['山形県'] },
  { slug: 'echigoyuzawa-famous-things-gourmet-hotels-guide', keyword: '越後湯沢温泉', prefs: ['新潟県'] },
  { slug: 'misasa-onsen-radium-healing-crab-guide', keyword: '三朝温泉', prefs: ['鳥取県'] },
  { slug: 'yamaguchi-famous-fugu-kawara-sake-hotels-guide', keyword: '下関 湯田温泉', prefs: ['山口県'] },
  { slug: 'girls-trip-guide', keyword: '女子旅 温泉', prefs: [] },
  { slug: 'ibusuki-famous-things-gourmet-hotels-guide', keyword: '指宿温泉', prefs: ['鹿児島県'] },
  { slug: 'okinawa-sheraton-halekulani-southern-village-guide', keyword: '恩納村 リゾート', prefs: ['沖縄県'] },
  { slug: 'hirugami-onsen-achi-starry-sky-bihada-guide', keyword: '昼神温泉', prefs: ['長野県'] },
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
      console.log(`OK ${t.slug}: raw=${hotels.length}, filtered=${filtered.length}, sample_hotelNo=${filtered[0]?.hotelNo}, sample_addr=${filtered[0]?.address1 || ''}${filtered[0]?.address2 || ''}`);
    } catch (e) {
      console.error(`ERR ${t.slug}:`, e.message);
      evidence[t.slug] = { keyword: t.keyword, error: e.message, hotels: [] };
    }
    await sleep(1100);
  }
  fs.writeFileSync('scratch_r31_rakuten_evidence.json', JSON.stringify(evidence, null, 2));
  console.log('Saved scratch_r31_rakuten_evidence.json');
})();
