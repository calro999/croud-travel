const https = require('https');
const fs = require('fs');
require('dotenv').config();

const appId = process.env.RAKUTEN_APPLICATION_ID;
const accessKey = process.env.RAKUTEN_ACCESS_KEY;
const affId = process.env.RAKUTEN_AFFILIATE_ID;

const sleep = ms => new Promise(r => setTimeout(r, ms));

async function searchRakuten(keyword, regionRegex, hits = 3) {
  return new Promise((resolve) => {
    const url = `https://openapi.rakuten.co.jp/engine/api/Travel/KeywordHotelSearch/20260731?format=json&keyword=${encodeURIComponent(keyword)}&applicationId=${appId}&accessKey=${accessKey}&affiliateId=${affId}&hits=${hits}`;
    https.get(url, (res) => {
      const chunks = [];
      res.on('data', c => chunks.push(c));
      res.on('end', () => {
        try {
          const json = JSON.parse(Buffer.concat(chunks).toString('utf8'));
          if (json.hotels) {
            const re = new RegExp('^(' + regionRegex + ')');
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
            }).filter(h => re.test(h.address));
            resolve({ ok: list.length > 0, fetchedAt: new Date().toISOString(), keyword, regionFilter: regionRegex, hotels: list });
          } else {
            resolve({ ok: false, fetchedAt: new Date().toISOString(), keyword, regionFilter: regionRegex, error: json.error || 'no_hotels', hotels: [] });
          }
        } catch (e) {
          resolve({ ok: false, fetchedAt: new Date().toISOString(), keyword, regionFilter: regionRegex, error: e.message, hotels: [] });
        }
      });
    }).on('error', e => resolve({ ok: false, fetchedAt: new Date().toISOString(), keyword, regionFilter: regionRegex, error: e.message, hotels: [] }));
  });
}

const queries = [
  { key: 'autumn-chugoku-matsutake-shimane-guide', region: '島根県', keywords: ['玉造温泉 佳翠苑', '松江しんじ湖温泉'] },
  { key: 'biwako-resort-hotel-guide', region: '滋賀県', keywords: ['グランドメルキュール琵琶湖', '琵琶湖ホテル'] },
  { key: 'autumn-koshinetsu-apple-sweets-guide', region: '長野県', keywords: ['あぶらや燈千', '湯田中温泉'] },
  { key: 'autumn-hokuriku-sweet-shrimp-guide', region: '富山県', keywords: ['延対寺荘', '宇奈月温泉'] },
  { key: 'autumn-kansai-tajima-beef-guide', region: '兵庫県', keywords: ['城崎温泉 西村屋', '湯村温泉'] },
  { key: 'autumn-kanto-chiba-kamogawa-seafood-guide', region: '千葉県', keywords: ['鴨川館', '鴨川グランドホテル'] },
  { key: 'autumn-tohoku-iwate-salmon-gourmet-guide', region: '岩手県', keywords: ['浄土ヶ浜パークホテル', '宮古 温泉'] },
  { key: 'family-welcome-baby-guide', region: '静岡県', keywords: ['熱海温泉', '伊豆稲取温泉'] },
  { key: 'kirishima-akamatsuso-onsen-minshuku-guide', region: '鹿児島県', keywords: ['霧島温泉 天テラス', '霧島観光ホテル'] },
  { key: 'autumn-tokai-iseebi-gourmet-guide', region: '三重県', keywords: ['鳥羽国際ホテル', '志摩観光ホテル'] },
  { key: 'autumn-tohoku-maitake-beef-guide', region: '山形県', keywords: ['深山荘 高見屋', '蔵王温泉'] },
  { key: 'autumn-kyushu-iseebi-gourmet-guide', region: '宮崎県', keywords: ['宮崎観光ホテル', '青島温泉'] },
  { key: 'tanada-onsen-infinity-bath-japan-guide', region: '愛媛県', keywords: ['道後温泉 ふなや', '奥道後 壱湯の守'] },
  { key: 'autumn-chugoku-crab-gourmet-guide', region: '鳥取県', keywords: ['皆生温泉 湯喜望 白扇', '皆生温泉 華水亭'] },
  { key: 'autumn-kansai-wakayama-mikan-kue-guide', region: '和歌山県', keywords: ['白浜温泉 むさし', '南紀白浜マリオットホテル'] }
];

(async () => {
  const results = {};
  for (const item of queries) {
    results[item.key] = [];
    for (const kw of item.keywords) {
      const res = await searchRakuten(kw, item.region, 3);
      results[item.key].push(res);
      console.log(`[${item.key}] "${kw}" -> ${res.hotels.length} hotels (filter=${item.region})`);
      await sleep(1100);
    }
  }
  fs.writeFileSync('scratch_r21_rakuten_evidence.json', JSON.stringify(results, null, 2), 'utf8');
  console.log('Saved scratch_r21_rakuten_evidence.json');
})();
