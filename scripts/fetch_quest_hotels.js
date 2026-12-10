const fs = require("fs");
const path = require("path");

// Load .env
const envPath = path.resolve(__dirname, "../.env");
if (fs.existsSync(envPath)) {
  for (const line of fs.readFileSync(envPath, "utf-8").split("\n")) {
    const m = line.match(/^([A-Z0-9_]+)=(.*)$/);
    if (m && !process.env[m[1]]) {
      process.env[m[1]] = m[2].replace(/^['"]|['"]$/g, "").trim();
    }
  }
}

const APP_ID = process.env.RAKUTEN_APPLICATION_ID;
const AFF_ID = process.env.RAKUTEN_AFFILIATE_ID;
const ACCESS_KEY = process.env.RAKUTEN_ACCESS_KEY;
if (!APP_ID) {
  console.error("RAKUTEN_APPLICATION_ID missing");
  process.exit(1);
}

const PREF_CODES = [
  { slug: "hokkaido", name: "北海道", large: "japan", middle: "hokkaido" },
  { slug: "aomori", name: "青森県", large: "japan", middle: "aomori" },
  { slug: "iwate", name: "岩手県", large: "japan", middle: "iwate" },
  { slug: "miyagi", name: "宮城県", large: "japan", middle: "miyagi" },
  { slug: "akita", name: "秋田県", large: "japan", middle: "akita" },
  { slug: "yamagata", name: "山形県", large: "japan", middle: "yamagata" },
  { slug: "fukushima", name: "福島県", large: "japan", middle: "fukushima" },
  { slug: "ibaraki", name: "茨城県", large: "japan", middle: "ibaraki" },
  { slug: "tochigi", name: "栃木県", large: "japan", middle: "tochigi" },
  { slug: "gunma", name: "群馬県", large: "japan", middle: "gunma" },
  { slug: "saitama", name: "埼玉県", large: "japan", middle: "saitama" },
  { slug: "chiba", name: "千葉県", large: "japan", middle: "chiba" },
  { slug: "tokyo", name: "東京都", large: "japan", middle: "tokyo" },
  { slug: "kanagawa", name: "神奈川県", large: "japan", middle: "kanagawa" },
  { slug: "niigata", name: "新潟県", large: "japan", middle: "niigata" },
  { slug: "toyama", name: "富山県", large: "japan", middle: "toyama" },
  { slug: "ishikawa", name: "石川県", large: "japan", middle: "ishikawa" },
  { slug: "fukui", name: "福井県", large: "japan", middle: "fukui" },
  { slug: "yamanashi", name: "山梨県", large: "japan", middle: "yamanashi" },
  { slug: "nagano", name: "長野県", large: "japan", middle: "nagano" },
  { slug: "gifu", name: "岐阜県", large: "japan", middle: "gifu" },
  { slug: "shizuoka", name: "静岡県", large: "japan", middle: "shizuoka" },
  { slug: "aichi", name: "愛知県", large: "japan", middle: "aichi" },
  { slug: "mie", name: "三重県", large: "japan", middle: "mie" },
  { slug: "shiga", name: "滋賀県", large: "japan", middle: "shiga" },
  { slug: "kyoto", name: "京都府", large: "japan", middle: "kyoto" },
  { slug: "osaka", name: "大阪府", large: "japan", middle: "osaka" },
  { slug: "hyogo", name: "兵庫県", large: "japan", middle: "hyogo" },
  { slug: "nara", name: "奈良県", large: "japan", middle: "nara" },
  { slug: "wakayama", name: "和歌山県", large: "japan", middle: "wakayama" },
  { slug: "tottori", name: "鳥取県", large: "japan", middle: "tottori" },
  { slug: "shimane", name: "島根県", large: "japan", middle: "shimane" },
  { slug: "okayama", name: "岡山県", large: "japan", middle: "okayama" },
  { slug: "hiroshima", name: "広島県", large: "japan", middle: "hiroshima" },
  { slug: "yamaguchi", name: "山口県", large: "japan", middle: "yamaguchi" },
  { slug: "tokushima", name: "徳島県", large: "japan", middle: "tokushima" },
  { slug: "kagawa", name: "香川県", large: "japan", middle: "kagawa" },
  { slug: "ehime", name: "愛媛県", large: "japan", middle: "ehime" },
  { slug: "kochi", name: "高知県", large: "japan", middle: "kochi" },
  { slug: "fukuoka", name: "福岡県", large: "japan", middle: "fukuoka" },
  { slug: "saga", name: "佐賀県", large: "japan", middle: "saga" },
  { slug: "nagasaki", name: "長崎県", large: "japan", middle: "nagasaki" },
  { slug: "kumamoto", name: "熊本県", large: "japan", middle: "kumamoto" },
  { slug: "oita", name: "大分県", large: "japan", middle: "oita" },
  { slug: "miyazaki", name: "宮崎県", large: "japan", middle: "miyazaki" },
  { slug: "kagoshima", name: "鹿児島県", large: "japan", middle: "kagoshima" },
  { slug: "okinawa", name: "沖縄県", large: "japan", middle: "okinawa" },
];

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

async function main() {
  const outPath = path.resolve(__dirname, "../public/quest-data/hotels-by-pref.json");
  const result = {};
  let totalHotels = 0;

  for (const pref of PREF_CODES) {
    const params = new URLSearchParams({
      applicationId: APP_ID,
      keyword: pref.name,
      hits: "3",
      formatVersion: "2",
    });
    if (ACCESS_KEY) params.set("accessKey", ACCESS_KEY);
    if (AFF_ID) params.set("affiliateId", AFF_ID);

    const url = `https://openapi.rakuten.co.jp/engine/api/Travel/KeywordHotelSearch/20170426?${params.toString()}`;
    try {
      const res = await fetch(url);
      const data = await res.json();
      const hotels = (data.hotels || []).map((item) => {
        const info = item[0]?.hotelBasicInfo || {};
        const minCharge = info.hotelMinCharge;
        return {
          name: info.hotelName || "",
          area: info.address2 ? `${pref.name}${info.address2}` : pref.name,
          price: minCharge ? `¥${Number(minCharge).toLocaleString()}〜` : "楽天トラベルで確認",
          url: info.hotelInformationUrl || "",
        };
      }).filter((h) => h.name && h.url);

      result[pref.slug] = hotels;
      totalHotels += hotels.length;
      console.log(`${pref.slug}: ${hotels.length} hotels`);
    } catch (e) {
      console.error(`Error ${pref.slug}:`, e.message);
      result[pref.slug] = [];
    }
    await sleep(350);
  }

  fs.writeFileSync(outPath, JSON.stringify(result, null, 2));
  console.log(`Done. Total hotels: ${totalHotels}, prefs with hotels: ${Object.values(result).filter((v) => v.length > 0).length}/47`);
}

main();
