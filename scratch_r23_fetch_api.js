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
  { key: 'autumn-kansai-shiga-lake-biwa-matsutake-guide', region: '滋賀県', keywords: ['びわ湖花街道', 'おごと温泉'] },
  { key: 'autumn-kyushu-unzen-maple-beef-guide', region: '長崎県', keywords: ['雲仙温泉 九州ホテル', '雲仙温泉'] },
  { key: 'yunoko-matsubaraso-ocean-sunset-guide', region: '熊本県', keywords: ['湯の児温泉 松原荘', '湯の児温泉'] },
  { key: 'hotel-private-open-air-bath-24hours-guide', region: '埼玉県|神奈川県|静岡県', keywords: ['秩父 温泉', '箱根小涌園 天悠'] },
  { key: 'noto-airport-pokemon-footbath-guide', region: '石川県', keywords: ['和倉温泉', '輪島 温泉'] },
  { key: 'hotel-smart-tv-youtube-netflix-guide', region: '福岡県', keywords: ['博多駅 ホテル', 'グランドハイアット福岡'] },
  { key: 'hotel-non-smoking-clean-room-guide', region: '山梨県', keywords: ['河口湖温泉', '甲府 ホテル'] },
  { key: 'sudomari-room-drinking-local-gourmet-guide', region: '山梨県', keywords: ['甲府駅 ホテル', '石和温泉'] },
  { key: 'okinawa-luxury-resorts-guide', region: '沖縄県', keywords: ['ハレクラニ沖縄', 'オリエンタルホテル 沖縄'] },
  { key: 'nachikatsuura-urashima-bokido-cave-bath-guide', region: '和歌山県', keywords: ['ホテル浦島', '勝浦温泉'] },
  { key: 'yu-kiroro-luxury-condo-hokkaido-stay-guide', region: '北海道', keywords: ['Yu Kiroro', 'キロロ'] },
  { key: 'yugawara-onsen-bungo-retreat-luxury-guide', region: '神奈川県', keywords: ['湯河原温泉 伊藤屋', '湯河原温泉'] },
  { key: 'hotel-humidifier-air-cleaner-dry-guide', region: '山梨県', keywords: ['富士河口湖温泉', '甲府 ホテル'] },
  { key: 'kyoto-ryokan-guide', region: '京都府', keywords: ['嵐山温泉 花伝抄', '京都センチュリーホテル'] },
  { key: 'kaike-onsen-ocean-front-crab-daisen-guide', region: '鳥取県', keywords: ['皆生シーサイドホテル', '皆生温泉 華水亭'] }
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
  fs.writeFileSync('scratch_r23_rakuten_evidence.json', JSON.stringify(results, null, 2), 'utf8');
  console.log('Saved scratch_r23_rakuten_evidence.json');
})();
