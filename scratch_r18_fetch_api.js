const https = require('https');
const fs = require('fs');
require('dotenv').config();

const appId = process.env.RAKUTEN_APPLICATION_ID;
const accessKey = process.env.RAKUTEN_ACCESS_KEY;
const affId = process.env.RAKUTEN_AFFILIATE_ID;

const sleep = ms => new Promise(r => setTimeout(r, ms));

async function searchRakuten(keyword, hits = 2) {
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
  { pref: 'aichi', keywords: ['名古屋マリオットアソシア', '南知多温泉'] },
  { pref: 'akita', keywords: ['乳頭温泉', '秋田キャッスルホテル'] },
  { pref: 'aomori', keywords: ['酸ヶ湯温泉', '青森屋'] },
  { pref: 'chiba', keywords: ['鴨川館', '東京ベイ舞浜ホテル'] },
  { pref: 'ehime', keywords: ['道後温泉 ふなや', '道後プリンスホテル'] },
  { pref: 'fukui', keywords: ['グランディア芳泉', 'あわら温泉 清風荘'] },
  { pref: 'fukuoka', keywords: ['グランドハイアット福岡', '原鶴温泉 泰泉閣'] },
  { pref: 'fukushima', keywords: ['磐梯熱海温泉', '東山温泉 御宿東鳳'] },
  { pref: 'gifu', keywords: ['下呂温泉 水明館', '飛騨高山温泉'] },
  { pref: 'gunma', keywords: ['草津温泉 望雲', '伊香保温泉 ホテル木暮'] },
  { pref: 'hiroshima', keywords: ['宮島 錦水館', 'リーガロイヤルホテル広島'] },
  { pref: 'hokkaido', keywords: ['札幌グランドホテル', '登別温泉 第一滝本館'] },
  { pref: 'hyogo', keywords: ['有馬温泉 兵衛向陽閣', '城崎温泉 西村屋'] },
  { pref: 'ibaraki', keywords: ['大洗ホテル', '袋田温泉 思い出浪漫館'] },
  { pref: 'ishikawa', keywords: ['山代温泉', '金沢東急ホテル'] }
];

(async () => {
  const results = {};
  for (const item of queries) {
    results[item.pref] = [];
    for (const kw of item.keywords) {
      const res = await searchRakuten(kw, 2);
      results[item.pref].push(res);
      console.log(`[${item.pref}] "${kw}" -> ${res.hotels.length} hotels`);
      await sleep(1100);
    }
  }
  fs.writeFileSync('scratch_r18_rakuten_evidence.json', JSON.stringify(results, null, 2), 'utf8');
  console.log('Saved scratch_r18_rakuten_evidence.json');
})();
