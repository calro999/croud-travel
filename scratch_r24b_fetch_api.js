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
  { key: 'heated-infinity-onsen-pool-spa-resort-hotels-guide', region: '長野県', keywords: ['軽井沢プリンスホテル', '白馬東急ホテル'] },
  { key: 'hakuba-stellabella-alps-resort-guide', region: '長野県', keywords: ['白馬五竜 ステラベラ', '白馬東急ホテル'] },
  { key: 'autumn-hokkaido-otaru-herring-guide', region: '北海道', keywords: ['おたる ふる川', 'ホテルノルド小樽'] },
  { key: 'larc-link-location-travel-guide', region: '石川県', keywords: ['山代温泉 雄山閣', '山代温泉'] },
  { key: 'autumn-koshinetsu-matsutake-shinsu-guide', region: '長野県', keywords: ['上諏訪温泉 しんゆ', '上諏訪温泉 紅や'] },
  { key: 'shikotsuko-onsen-lake-view-bihada-guide', region: '北海道', keywords: ['支笏湖 翠山亭', '支笏湖温泉'] },
  { key: 'kiyosato-yatsugatake-highland-starry-onsen-guide', region: '山梨県', keywords: ['オーベルジュ清里', '清里 ホテル'] },
  { key: 'nishizawa-gorge-enzan-onsen-hotels-guide', region: '山梨県', keywords: ['塩山温泉', '石和温泉'] },
  { key: 'family-ryokan-packing-essential-checklist-guide', region: '群馬県', keywords: ['草津温泉 望雲', '伊香保温泉 ホテル木暮'] },
  { key: 'otaru-famous-things-gourmet-hotels-guide', region: '北海道', keywords: ['小樽 ホテル', 'おたる ふる川'] },
  { key: 'miyajima-famous-things-gourmet-hotels-guide', region: '広島県', keywords: ['宮島 錦水館', '宮島コーラルホテル'] },
  { key: 'hotel-free-parking-high-roof-drive-guide', region: '沖縄県', keywords: ['ハレクラニ沖縄', 'オリエンタルホテル 沖縄'] },
  { key: 'autumn-hokuriku-wajima-nodoguro-guide', region: '石川県', keywords: ['和倉温泉 お宿 すず花', '和倉温泉'] },
  { key: 'tohoku-shinkansen-silverweek-onsen-hotels-guide', region: '宮城県|岩手県|青森県', keywords: ['秋保温泉 佐勘', '花巻温泉 佳松園'] }
];

(async () => {
  const existing = JSON.parse(fs.readFileSync('scratch_r24_rakuten_evidence.json', 'utf8'));
  for (const item of queries) {
    existing[item.key] = [];
    for (const kw of item.keywords) {
      const res = await searchRakuten(kw, item.region, 3);
      existing[item.key].push(res);
      console.log(`[${item.key}] "${kw}" -> ${res.hotels.length} hotels (filter=${item.region})`);
      await sleep(1100);
    }
  }
  fs.writeFileSync('scratch_r24_rakuten_evidence.json', JSON.stringify(existing, null, 2), 'utf8');
  console.log('Appended 14 entries to scratch_r24_rakuten_evidence.json');
})();
