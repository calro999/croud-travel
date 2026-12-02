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
  { key: 'autumn-tokai-shizuhama-maguro-guide', region: '静岡県', keywords: ['焼津温泉', '静岡駅 ホテル'] },
  { key: 'chiba-famous-boso-seafood-sake-hotels-guide', region: '千葉県', keywords: ['鴨川館', '鴨川グランドホテル'] },
  { key: 'ligare-kasugano-nara-park-todaiji-guide', region: '奈良県', keywords: ['奈良ホテル', 'ホテルリブマックス奈良駅前'] },
  { key: 'tsuwano-iwamiginzan-historic-inn-hotels-guide', region: '島根県', keywords: ['津和野 温泉', '玉造温泉 皆美'] },
  { key: 'mie-famous-matsusaka-beef-ise-sake-hotels-guide', region: '三重県', keywords: ['伊勢外宮参道 伊勢神泉', '鳥羽国際ホテル'] },
  { key: 'saga-famous-sagagyu-squid-sake-hotels-guide', region: '佐賀県', keywords: ['嬉野温泉 大正屋', '唐津 温泉'] },
  { key: 'autumn-kansai-shirahama-kue-guide', region: '和歌山県', keywords: ['白浜温泉 むさし', '南紀白浜マリオットホテル'] },
  { key: 'hakodate-famous-things-gourmet-hotels-guide', region: '北海道', keywords: ['ラビスタ函館ベイ', '函館国際ホテル'] },
  { key: 'autumn-kyushu-yufuin-bungogyu-hanare-guide', region: '大分県', keywords: ['ゆふいん花由', '由布院温泉'] },
  { key: 'candeo-hotels-omiya-sky-spa-guide', region: '埼玉県', keywords: ['カンデオホテルズ大宮', 'パレスホテル大宮'] },
  { key: 'zao-ginzan-akyu-matsushima-naruko-tohoku-onsen-guide', region: '宮城県|山形県', keywords: ['秋保温泉 佐勘', '銀山温泉'] },
  { key: 'ishikawa-famous-nodoguro-notogyu-sake-hotels-guide', region: '石川県', keywords: ['金沢東急ホテル', '山代温泉'] },
  { key: 'autumn-hokuriku-kanazawa-sweet-shrimp-guide', region: '石川県', keywords: ['金沢東急ホテル', 'ホテル日航金沢'] },
  { key: 'okayama-famous-peach-muscat-sake-hotels-guide', region: '岡山県', keywords: ['倉敷アイビースクエア', 'ホテルグランヴィア岡山'] },
  { key: 'kumamoto-famous-basashi-akaushi-sake-hotels-guide', region: '熊本県', keywords: ['熊本ホテルキャッスル', '黒川温泉'] }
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
  fs.writeFileSync('scratch_r27_rakuten_evidence.json', JSON.stringify(results, null, 2), 'utf8');
  console.log('Saved scratch_r27_rakuten_evidence.json');
})();
