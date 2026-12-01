const https = require('https');
const fs = require('fs');
require('dotenv').config();

const appId = process.env.RAKUTEN_APPLICATION_ID;
const accessKey = process.env.RAKUTEN_ACCESS_KEY;
const affId = process.env.RAKUTEN_AFFILIATE_ID;

const sleep = ms => new Promise(r => setTimeout(r, ms));

async function searchRakuten(keyword, hits = 5) {
  return new Promise((resolve) => {
    const url = `https://openapi.rakuten.co.jp/engine/api/Travel/KeywordHotelSearch/20260731?format=json&keyword=${encodeURIComponent(keyword)}&applicationId=${appId}&accessKey=${accessKey}&affiliateId=${affId}&hits=${hits}`;
    https.get(url, (res) => {
      const chunks = [];
      res.on('data', c => chunks.push(c));
      res.on('end', () => {
        try {
          const json = JSON.parse(Buffer.concat(chunks).toString('utf8'));
          if (json.hotels) {
            const list = json.hotels.map(h => {
              const b = h.hotel[0].hotelBasicInfo;
              return {
                hotelNo: b.hotelNo,
                hotelName: b.hotelName,
                hotelMinCharge: b.hotelMinCharge,
                reviewAverage: b.reviewAverage,
                reviewCount: b.reviewCount,
                address: (b.address1 || '') + (b.address2 || ''),
                access: b.access || '',
                nearestStation: b.nearestStation || '',
                hotelInformationUrl: b.hotelInformationUrl,
                planListUrl: b.planListUrl,
                hotelSpecial: b.hotelSpecial || ''
              };
            });
            resolve({ ok: true, fetchedAt: new Date().toISOString(), keyword, hotels: list });
          } else {
            resolve({ ok: false, fetchedAt: new Date().toISOString(), keyword, error: json.error || 'no_hotels', hotels: [] });
          }
        } catch (e) {
          resolve({ ok: false, fetchedAt: new Date().toISOString(), keyword, error: e.message, hotels: [] });
        }
      });
    }).on('error', e => resolve({ ok: false, fetchedAt: new Date().toISOString(), keyword, error: e.message, hotels: [] }));
  });
}

const queries = [
  { page: 'cave-bath-geothermal-secret-onsen-hotels-guide', keywords: ['洞窟風呂 温泉', '忘帰亭'] },
  { page: 'ibusuki-vs-kirishima-kagoshima-onsen-guide', keywords: ['指宿白水館', '霧島ホテル'] },
  { page: 'kochi-city-hirome-kochi-castle-hotels-guide', keywords: ['城西館 高知', 'リッチモンドホテル高知'] },
  { page: 'yu-kiroro-hokkaido-luxury-stay-guide', keywords: ['Yu Kiroro', 'キロロ'] },
  { page: 'otaru-furukawa-canal-view-retro-guide', keywords: ['おたる ふる川', 'ホテルノルド小樽'] },
  { page: 'takachiho-gorge-amanoiwayato-hotels-guide', keywords: ['ソレスト高千穂', '高千穂 神隠れ'] },
  { page: 'yunoko-onsen-matsubaraso-kumamoto-guide', keywords: ['湯の児温泉 松原荘', '湯の児温泉'] },
  { page: 'prefectures-shiga', keywords: ['びわ湖花街道', '彦根キャッスル'] },
  { page: 'prefectures-tochigi', keywords: ['鬼怒川温泉 あさや', '日光金谷ホテル'] },
  { page: 'prefectures-nagano', keywords: ['軽井沢プリンスホテル', '上諏訪温泉 紅や'] }
];

(async () => {
  const results = {};
  for (const item of queries) {
    results[item.page] = [];
    for (const kw of item.keywords) {
      const res = await searchRakuten(kw, 3);
      results[item.page].push(res);
      console.log(`[${item.page}] "${kw}" -> ${res.hotels.length} hotels (ok=${res.ok})`);
      await sleep(1100);
    }
  }
  fs.writeFileSync('scratch_r16_rakuten_evidence.json', JSON.stringify(results, null, 2), 'utf8');
  console.log('Saved scratch_r16_rakuten_evidence.json');
})();
