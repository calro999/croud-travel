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
  { key: 'kusatsu-famous-things-gourmet-hotels-guide', region: '群馬県', keywords: ['草津温泉 望雲', '草津温泉 ぬ志勇旅館'] },
  { key: 'japan-souvenir-ranking-best-hotels-guide', region: '北海道', keywords: ['札幌グランドホテル', '登別温泉 第一滝本館'] },
  { key: 'solo-business-sudomari-breakfast-hotels-guide', region: '山梨県', keywords: ['甲府駅 ホテル', '石和温泉'] },
  { key: 'autumn-hokkaido-crab-gourmet-guide', region: '北海道', keywords: ['定山渓万世閣', '定山渓温泉'] },
  { key: 'hirosaki-park-hotel-aomori-stay-guide', region: '青森県', keywords: ['弘前パークホテル', '弘前 ホテル'] },
  { key: 'kagawa-famous-sanuki-udon-olive-sake-hotels-guide', region: '香川県', keywords: ['高松国際ホテル', '小豆島 温泉'] },
  { key: 'gero-famous-things-gourmet-hotels-guide', region: '岐阜県', keywords: ['下呂温泉 水明館', '下呂温泉'] },
  { key: 'tottori-famous-crab-sand-dunes-sake-hotels-guide', region: '鳥取県', keywords: ['皆生温泉 華水亭', '三朝温泉 斉木別館'] },
  { key: 'chichibu-onsen-ryokan-guide', region: '埼玉県', keywords: ['新木鉱泉旅館', '秩父 温泉'] },
  { key: 'gifu-famous-hidagyu-takayama-sake-hotels-guide', region: '岐阜県', keywords: ['飛騨高山温泉', '高山グリーンホテル'] },
  { key: 'shirakawago-takayama-famous-things-hotels-guide', region: '岐阜県', keywords: ['高山グリーンホテル', '飛騨高山温泉'] },
  { key: 'ehime-famous-mikan-taimeshi-sake-hotels-guide', region: '愛媛県', keywords: ['道後温泉 ふなや', '道後プリンスホテル'] },
  { key: 'obon-solo-travel-guide', region: '兵庫県', keywords: ['有馬温泉 兵衛向陽閣', '城崎温泉 西村屋'] },
  { key: 'ikaho-famous-things-gourmet-hotels-guide', region: '群馬県', keywords: ['伊香保温泉 森秋旅館', '伊香保温泉 ホテル木暮'] },
  { key: 'dazaifu-futsukaichi-chikugo-hotels-guide', region: '福岡県', keywords: ['二日市温泉 大丸別荘', '原鶴温泉 泰泉閣'] }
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
  fs.writeFileSync('scratch_r25_rakuten_evidence.json', JSON.stringify(results, null, 2), 'utf8');
  console.log('Saved scratch_r25_rakuten_evidence.json');
})();
