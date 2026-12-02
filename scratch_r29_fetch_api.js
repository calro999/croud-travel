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
  { slug: 'summer-vacation-autumn-holidays-lastminute-hotels-guide', keyword: 'リゾート 温泉', prefs: [] },
  { slug: 'silverweek-shinkansen-discount-hotels-guide', keyword: '新幹線 駅近 ホテル', prefs: [] },
  { slug: 'wakayama-famous-kue-maguro-sake-hotels-guide', keyword: '白浜温泉', prefs: ['和歌山県'] },
  { slug: 'autumn-tokai-hida-beef-matsutake-guide', keyword: '高山 温泉', prefs: ['岐阜県'] },
  { slug: 'ibaraki-famous-natta-angko-sake-hotels-guide', keyword: '大洗 温泉', prefs: ['茨城県'] },
  { slug: 'tokushima-famous-naruto-sudachi-sake-hotels-guide', keyword: '鳴門', prefs: ['徳島県'] },
  { slug: 'theme-glamping-bonfire-dome-tent-guide', keyword: 'グランピング ドーム', prefs: [] },
  { slug: 'okunikko-yumoto-onsen-sulfur-springs-guide', keyword: '奥日光湯元温泉', prefs: ['栃木県'] },
  { slug: 'autumn-kanto-matsutake-gourmet-guide', keyword: '箱根 温泉', prefs: ['神奈川県', '群馬県', '栃木県', '埼玉県', '千葉県', '東京都', '茨城県'] },
  { slug: 'kagoshima-famous-kurobuta-shochu-hotels-guide', keyword: '鹿児島 温泉', prefs: ['鹿児島県'] },
  { slug: 'hokkaido-summer-resorts-guide', keyword: 'トマム 富良野', prefs: ['北海道'] },
  { slug: 'hotel-wifi-speed-remote-work-guide', keyword: 'ワーケーション ホテル', prefs: [] },
  { slug: 'nara-specialty-gourmet-hotels-guide', keyword: '奈良 温泉', prefs: ['奈良県'] },
  { slug: 'furano-biei-famous-things-hotels-guide', keyword: '富良野', prefs: ['北海道'] },
  { slug: 'hanamaki-onsen-rose-bath-kenji-guide', keyword: '花巻温泉', prefs: ['岩手県'] },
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
  fs.writeFileSync('scratch_r29_rakuten_evidence.json', JSON.stringify(evidence, null, 2));
  console.log('Saved scratch_r29_rakuten_evidence.json');
})();
