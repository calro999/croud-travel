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
  { key: 'resort-oita-yufuin-bungogyu-asagiri-guide', region: '大分県', keywords: ['ゆふいん花由', '由布院温泉'] },
  { key: 'autumn-hokuriku-toyama-himi-buri-guide', region: '富山県', keywords: ['氷見温泉 うみあかり', '氷見温泉'] },
  { key: 'silverweek-sameday-lastminute-vacancy-guide', region: '長野県', keywords: ['軽井沢プリンスホテル', '上諏訪温泉'] },
  { key: 'daisen-resort-hotel-guide', region: '鳥取県', keywords: ['メルキュール鳥取大山', '皆生温泉'] },
  { key: 'theme-all-inclusive-drink-unlimited-onsen-guide', region: '三重県', keywords: ['TAOYA志摩', '鳥羽国際ホテル'] },
  { key: 'autumn-kyushu-amakuza-kurumaebi-guide', region: '熊本県', keywords: ['松島温泉 ホテル竜宮', '天草 温泉'] },
  { key: 'hakone-onsen-rotenburo-room-guide', region: '神奈川県', keywords: ['箱根小涌園 天悠', '箱根湯本温泉 天成園'] },
  { key: 'biwako-matsunoura-bettei-pet-luxury-guide', region: '滋賀県', keywords: ['びわ湖松の浦別邸', 'おごと温泉'] },
  { key: 'kusatsu-onsen-rotenburo-guide', region: '群馬県', keywords: ['草津温泉 ぬ志勇旅館', '草津温泉 望雲'] },
  { key: 'autumn-kyushu-kagoshima-kurobuta-guide', region: '鹿児島県', keywords: ['指宿白水館', '城山ホテル鹿児島'] },
  { key: 'ryokan-room-dining-private-meal-guide', region: '兵庫県', keywords: ['有馬温泉 兵衛向陽閣', '城崎温泉 西村屋'] },
  { key: 'autumn-hokuriku-wajima-noto-beef-guide', region: '石川県', keywords: ['和倉温泉 花ごよみ', '和倉温泉'] },
  { key: 'spring-vacation-family-pool-onsen-guide', region: '千葉県', keywords: ['龍宮城スパ ホテル三日月', '鴨川館'] },
  { key: 'ikaho-onsen-stone-steps-golden-bath-guide', region: '群馬県', keywords: ['伊香保温泉 森秋旅館', '伊香保温泉 ホテル木暮'] },
  { key: 'disney-hotels-api-guide', region: '千葉県', keywords: ['東京ベイ舞浜ホテル', 'シェラトン・グランデ・トーキョーベイ'] }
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
  fs.writeFileSync('scratch_r22_rakuten_evidence.json', JSON.stringify(results, null, 2), 'utf8');
  console.log('Saved scratch_r22_rakuten_evidence.json');
})();
