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
  { slug: 'winter-yukimi-onsen-illumination-guide', keyword: '雪見温泉', prefs: [] },
  { slug: 'tohoku-shinkansen-silver-week-discount-guide', keyword: '仙台駅 ホテル', prefs: [] },
  { slug: 'okinawa-famous-agu-goya-awamori-hotels-guide', keyword: '那覇 温泉 ホテル', prefs: ['沖縄県'] },
  { slug: 'miyagi-famous-gyutan-matsushima-sake-hotels-guide', keyword: '松島温泉', prefs: ['宮城県'] },
  { slug: 'kurokawa-onsen-ryokan-guide', keyword: '黒川温泉', prefs: ['熊本県'] },
  { slug: 'yufuin-yunotsubo-street-walking-gourmet-guide', keyword: '由布院温泉', prefs: ['大分県'] },
  { slug: 'asamushi-tatsumikan-guide', keyword: '浅虫温泉', prefs: ['青森県'] },
  { slug: 'obon-lastminute-couples-family-guide', keyword: 'ファミリー リゾート 温泉', prefs: [] },
  { slug: 'aichi-famous-hitsumabushi-miso-sake-hotels-guide', keyword: '名古屋駅 ホテル', prefs: ['愛知県'] },
  { slug: 'historic-mikiya-hyakuhachiji-ryokan-guide', keyword: '城崎温泉 三木屋', prefs: ['兵庫県'] },
  { slug: 'newyear-onsen-reservation-crowd-avoidance-guide', keyword: '穴場 温泉宿', prefs: [] },
  { slug: 'kirishima-onsen-doroyu-sulfur-springs-guide', keyword: '霧島温泉', prefs: ['鹿児島県'] },
  { slug: 'autumn-november-matsushima-entuuin-kaki-guide', keyword: '松島', prefs: ['宮城県'] },
  { slug: 'tsukahara-onsen-yufuin-yakuto-guide', keyword: '塚原温泉', prefs: ['大分県'] },
  { slug: 'autumn-kyushu-kagoshima-kirishima-beef-guide', keyword: '霧島', prefs: ['鹿児島県'] },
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
      console.log(`OK ${t.slug}: raw=${hotels.length}, filtered=${filtered.length}, sample_addr=${filtered[0]?.address1 || ''}${filtered[0]?.address2 || ''}`);
    } catch (e) {
      console.error(`ERR ${t.slug}:`, e.message);
      evidence[t.slug] = { keyword: t.keyword, error: e.message, hotels: [] };
    }
    await sleep(1100);
  }
  fs.writeFileSync('scratch_r30_rakuten_evidence.json', JSON.stringify(evidence, null, 2));
  console.log('Saved scratch_r30_rakuten_evidence.json');
})();
