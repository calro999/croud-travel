const https = require('https');
const fs = require('fs');
require('dotenv').config();

const appId = process.env.RAKUTEN_APPLICATION_ID;
const accessKey = process.env.RAKUTEN_ACCESS_KEY;
const affId = process.env.RAKUTEN_AFFILIATE_ID;

const sleep = ms => new Promise(r => setTimeout(r, ms));

async function searchRakuten(keyword, prefJa, hits = 3) {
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
              const addr = (b.address1 || '') + (b.address2 || '');
              return {
                hotelNo: b.hotelNo,
                hotelName: b.hotelName,
                hotelMinCharge: b.hotelMinCharge,
                reviewAverage: b.reviewAverage,
                reviewCount: b.reviewCount,
                address: addr,
                access: b.access || '',
                nearestStation: b.nearestStation || '',
                hotelInformationUrl: b.hotelInformationUrl
              };
            }).filter(h => h.address.startsWith(prefJa));
            resolve({ ok: list.length > 0, fetchedAt: new Date().toISOString(), keyword, prefJa, hotels: list });
          } else {
            resolve({ ok: false, fetchedAt: new Date().toISOString(), keyword, prefJa, error: json.error || 'no_hotels', hotels: [] });
          }
        } catch (e) {
          resolve({ ok: false, fetchedAt: new Date().toISOString(), keyword, prefJa, error: e.message, hotels: [] });
        }
      });
    }).on('error', e => resolve({ ok: false, fetchedAt: new Date().toISOString(), keyword, prefJa, error: e.message, hotels: [] }));
  });
}

const queries = [
  { pref: 'iwate', prefJa: '岩手県', keywords: ['花巻温泉 佳松園', '盛岡グランドホテル'] },
  { pref: 'kagawa', prefJa: '香川県', keywords: ['琴平温泉 紅梅亭', '高松国際ホテル'] },
  { pref: 'kanagawa', prefJa: '神奈川県', keywords: ['箱根湯本温泉 天成園', '横浜ロイヤルパークホテル'] },
  { pref: 'kochi', prefJa: '高知県', keywords: ['城西館', '三翠園'] },
  { pref: 'kumamoto', prefJa: '熊本県', keywords: ['黒川温泉', '熊本ホテルキャッスル'] },
  { pref: 'kyoto', prefJa: '京都府', keywords: ['嵐山温泉 花伝抄', '京都センチュリーホテル'] },
  { pref: 'mie', prefJa: '三重県', keywords: ['鳥羽国際ホテル', '伊勢外宮参道 伊勢神泉'] },
  { pref: 'miyagi', prefJa: '宮城県', keywords: ['秋保温泉 佐勘', 'ホテルメトロポリタン仙台'] },
  { pref: 'miyazaki', prefJa: '宮崎県', keywords: ['シェラトン・グランデ・オーシャンリゾート', 'ソレスト高千穂'] },
  { pref: 'nagasaki', prefJa: '長崎県', keywords: ['雲仙温泉 九州ホテル', 'ホテルニュー長崎'] },
  { pref: 'nara', prefJa: '奈良県', keywords: ['奈良ホテル', 'ホテルリブマックス奈良駅前'] },
  { pref: 'niigata', prefJa: '新潟県', keywords: ['月岡温泉 華鳳', 'ホテルオークラ新潟'] },
  { pref: 'oita', prefJa: '大分県', keywords: ['杉乃井ホテル', '由布院温泉'] },
  { pref: 'okayama', prefJa: '岡山県', keywords: ['倉敷アイビースクエア', '湯郷温泉'] },
  { pref: 'okinawa', prefJa: '沖縄県', keywords: ['ハレクラニ沖縄', 'オリエンタルホテル 沖縄'] }
];

(async () => {
  const results = {};
  for (const item of queries) {
    results[item.pref] = [];
    for (const kw of item.keywords) {
      const res = await searchRakuten(kw, item.prefJa, 3);
      results[item.pref].push(res);
      console.log(`[${item.pref}] "${kw}" -> ${res.hotels.length} hotels (filtered by ${item.prefJa})`);
      await sleep(1100);
    }
  }
  fs.writeFileSync('scratch_r19_rakuten_evidence.json', JSON.stringify(results, null, 2), 'utf8');
  console.log('Saved scratch_r19_rakuten_evidence.json');
})();
