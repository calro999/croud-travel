const https = require('https');
const fs = require('fs');
require('dotenv').config();

const appId = process.env.RAKUTEN_APPLICATION_ID;
const accessKey = process.env.RAKUTEN_ACCESS_KEY;
const affId = process.env.RAKUTEN_AFFILIATE_ID;

const sleep = ms => new Promise(r => setTimeout(r, ms));

async function searchRakuten(keyword, hits = 3) {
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
                hotelInformationUrl: b.hotelInformationUrl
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
  { page: '39515', keywords: ['大仁ホテル', '修善寺温泉'] },
  { page: 'famous-spots-and-souvenirs-japan-prefecture-guide', keywords: ['草津温泉 ホテル櫻井', '道後温泉'] },
  { page: '198012', keywords: ['ホテルリブマックス奈良駅前', '奈良駅 ホテル'] },
  { page: 'radium-radon-hormesis-metabolism-hotels-guide', keywords: ['三朝温泉 依山楼岩崎', '玉川温泉'] },
  { page: 'saitama-famous-things-gourmet-spots-guide', keywords: ['秩父 温泉', 'パレスホテル大宮'] },
  { page: '50242', keywords: ['あわら温泉 ゆ楽', 'あわら温泉 グランディア芳泉'] },
  { page: 'nagano-hotels-selection-guide', keywords: ['渋温泉 金具屋', '白馬東急ホテル'] },
  { page: 'kochi-sansuien-castle-history-tataki-guide', keywords: ['高知 三翠園', '高知パレスホテル'] },
  { page: '17769', keywords: ['宮島コーラルホテル', '厳島神社'] },
  { page: 'prefectures-yamaguchi', keywords: ['湯田温泉 西の雅常盤', '長門湯本温泉'] },
  { page: 'prefectures-tottori', keywords: ['皆生温泉 華水亭', '三朝温泉 斉木別館'] },
  { page: 'prefectures-wakayama', keywords: ['白浜温泉 浜千鳥の湯', '勝浦温泉'] },
  { page: 'prefectures-kagoshima', keywords: ['城山ホテル鹿児島', '霧島観光ホテル'] }
];

(async () => {
  const results = {};
  for (const item of queries) {
    results[item.page] = [];
    for (const kw of item.keywords) {
      const res = await searchRakuten(kw, 2);
      results[item.page].push(res);
      console.log(`[${item.page}] "${kw}" -> ${res.hotels.length} hotels`);
      await sleep(1100);
    }
  }
  fs.writeFileSync('scratch_r17_rakuten_evidence.json', JSON.stringify(results, null, 2), 'utf8');
  console.log('Saved scratch_r17_rakuten_evidence.json');
})();
