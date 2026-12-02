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
  { key: 'solo-travel-luxury-guide', region: '新潟県', keywords: ['月岡温泉 華鳳', '越後湯沢 温泉'] },
  { key: 'yame-hoshinomura-starry-sky-tea-hotels-guide', region: '福岡県', keywords: ['八女 星野村', '原鶴温泉 泰泉閣'] },
  { key: 'hyogo-souvenirs-sake-ranking-guide', region: '兵庫県', keywords: ['海のホテル島花', '有馬温泉 兵衛向陽閣'] },
  { key: 'kochi-famous-katsuo-tosa-sake-hotels-guide', region: '高知県', keywords: ['城西館', '三翠園'] },
  { key: 'toyama-famous-shiroebi-masuzushi-sake-hotels-guide', region: '富山県', keywords: ['宇奈月温泉 延楽', 'ANAクラウンプラザホテル富山'] },
  { key: 'gero-ogawaya-tatami-bath-spa-guide', region: '岐阜県', keywords: ['下呂温泉 小川屋', '下呂温泉 水明館'] },
  { key: 'arai-ryokan-shuzenji-cultural-heritage-guide', region: '静岡県', keywords: ['修善寺温泉 新井旅館', '修善寺温泉'] },
  { key: 'ginzan-onsen-taisho-roman-snow-view-guide', region: '山形県', keywords: ['銀山温泉 古勢起屋別館', '銀山温泉'] },
  { key: 'pool-resort-hotel-guide', region: '千葉県', keywords: ['龍宮城スパ ホテル三日月', 'シェラトン・グランデ・トーキョーベイ'] },
  { key: 'yunoko-onsen-sunset-ocean-view-tachiuo-hotels-guide', region: '熊本県', keywords: ['湯の児温泉 松原荘', '湯の児温泉'] },
  { key: 'hyogo-famous-kobe-beef-nada-sake-hotels-guide', region: '兵庫県', keywords: ['神戸北野ホテル', 'ホテルオークラ神戸'] },
  { key: 'relatives-group-travel-family-onsen-hotels-guide', region: '京都府', keywords: ['嵐山温泉 花伝抄', '京都センチュリーホテル'] },
  { key: 'free-shuttle-bus-access-no-car-onsen-hotels-guide', region: '群馬県', keywords: ['草津温泉 望雲', '伊香保温泉 ホテル木暮'] },
  { key: 'hotel-late-checkout-relax-guide', region: '京都府', keywords: ['京都センチュリーホテル', '嵐山温泉 花伝抄'] },
  { key: 'fukuoka-famous-tonkotsu-motsunabe-sake-hotels-guide', region: '福岡県', keywords: ['グランドハイアット福岡', '博多駅 ホテル'] }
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
  fs.writeFileSync('scratch_r26_rakuten_evidence.json', JSON.stringify(results, null, 2), 'utf8');
  console.log('Saved scratch_r26_rakuten_evidence.json');
})();
