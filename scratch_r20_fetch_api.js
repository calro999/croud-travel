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
  { key: 'osaka', region: '大阪府', keywords: ['帝国ホテル大阪', 'リーガロイヤルホテル'] },
  { key: 'saga', region: '佐賀県', keywords: ['嬉野温泉 大正屋', '武雄温泉'] },
  { key: 'saitama', region: '埼玉県', keywords: ['秩父 温泉', 'パレスホテル大宮'] },
  { key: 'shimane', region: '島根県', keywords: ['玉造温泉 皆美', '松江しんじ湖温泉'] },
  { key: 'shizuoka', region: '静岡県', keywords: ['熱海温泉', '修善寺温泉'] },
  { key: 'tokushima', region: '徳島県', keywords: ['大歩危', '祖谷温泉'] },
  { key: 'tokyo', region: '東京都', keywords: ['帝国ホテル東京', 'ホテル椿山荘東京'] },
  { key: 'toyama', region: '富山県', keywords: ['宇奈月温泉 延楽', 'ANAクラウンプラザホテル富山'] },
  { key: 'yamagata', region: '山形県', keywords: ['銀山温泉', '蔵王温泉'] },
  { key: 'yamanashi', region: '山梨県', keywords: ['河口湖温泉', '石和温泉'] },
  { key: '5506', region: '兵庫県', keywords: ['神戸北野ホテル', 'ホテルオークラ神戸'] },
  { key: 'autumn-kyushu-brand-beef-guide', region: '佐賀県|大分県|熊本県|鹿児島県|長崎県|宮崎県|福岡県', keywords: ['嬉野温泉 大正屋', '黒川温泉'] },
  { key: 'arima-onsen-luxury-guide', region: '兵庫県', keywords: ['有馬グランドホテル', '兵衛向陽閣'] },
  { key: 'tour-ishikawa-2', region: '石川県', keywords: ['山代温泉', '片山津温泉'] },
  { key: 'autumn-kanto-chichibu-soba-guide', region: '埼玉県', keywords: ['新木鉱泉旅館', '秩父 温泉'] }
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
  fs.writeFileSync('scratch_r20_rakuten_evidence.json', JSON.stringify(results, null, 2), 'utf8');
  console.log('Saved scratch_r20_rakuten_evidence.json');
})();
