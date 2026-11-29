const fs = require("fs");
const path = require("path");

const postsDir = "./src/data/posts";
const files = fs.readdirSync(postsDir).filter(f => f.endsWith(".json"));

function cleanEventAndLongTitle(title) {
  let s = title.trim();

  // 1. 【地域】イベント名＆サブ名完全攻略！見どころ...厳選宿5選
  // 例: 【横浜】クリスマスマーケット in 横浜赤レンガ倉庫2026＆ヨコハマミライト完全攻略！本場ドイツのヒュッテ・巨大ツリーとみなとみらい100万ドルの冬夜景、バルコニー付き海見え客室＆豪華ディナーを満喫する厳選名ホテル5選 (110字)
  // -> 横浜赤レンガ倉庫クリスマスマーケット2026！夜景とディナーを満喫する人気ホテル5選 (43字)
  if (s.includes("完全攻略！") && (s.includes("厳選名ホテル5選") || s.includes("厳選宿5選") || s.includes("名門ホテル5選") || s.includes("極上ホテル5選") || s.includes("極上宿5選") || s.includes("名門宿5選") || s.includes("特等席ホテル5選"))) {
    const m = s.match(/【(.*?)】(.*?)完全攻略！(.*)/);
    if (m) {
      let area = m[1].replace(/・.*$/, "").trim();
      let event = m[2].split("＆")[0].replace(/「/g, "").replace(/」/g, "").replace(/2026.*?2027/g, "").replace(/2026/g, "").replace(/2027/g, "").trim();
      if (event.length > 16) event = event.substring(0, 16);
      return `${area}の${event}！冬の夜景とグルメを満喫するおすすめ宿5選`;
    }
  }

  // 2. 【地域・長大名（スポットA・スポットB...）】地域 テーマおすすめ宿厳選ガイド｜人気宿の温泉・客室・料理・料金徹底比較 (90〜100字)
  // 例: 【香川・坂出市・丸亀市・宇多津町（瀬戸大橋記念公園・丸亀城・日の出製麺所・ゴールドタワー）】坂出・丸亀 讃岐うどん巡り＆瀬戸大橋おすすめ宿厳選ガイド｜人気宿の温泉・客室・料理・料金徹底比較 (94字)
  // -> 坂出・丸亀の讃岐うどん巡り＆瀬戸大橋！温泉と料理を満喫するおすすめ宿 (34字)
  if (s.includes("おすすめ宿厳選ガイド｜人気宿の温泉・客室・料理・料金徹底比較") || s.includes("おすすめ厳選ガイド｜人気宿の温泉・客室・料理・料金徹底比較")) {
    const m = s.match(/】(.*?)(?:おすすめ宿厳選ガイド|おすすめ厳選ガイド)/);
    if (m) {
      let topic = m[1].replace(/＆/g, "と").trim();
      if (topic.length > 20) topic = topic.substring(0, 20);
      return `${topic}！温泉と料理を満喫するおすすめ宿`;
    }
  }

  // 3. 【地域】宿名の繁華街ルポ｜特徴A・特徴B｜「宿名」ほか厳選宿とモデルコース (100字)
  // 例: 【徳島市・秋田町】Tabist Hotel Tikiの繁華街ルポ｜徳島駅周辺の歓楽街すぐ・阿波尾鶏居酒屋めぐりとコスパ抜群のシンプルステイ｜「Ｔａｂｉｓｔ Ｈｏｔｅｌ Ｔｉｋｉ」ほか厳選宿とモデルコース (101字)
  // -> 徳島市・秋田町観光モデルコース！阿波尾鶏グルメとおすすめホテル (31字)
  if (s.includes("ほか厳選宿とモデルコース")) {
    const m = s.match(/【(.*?)】(.*?)(?:の.*?ルポ|宿泊ルポ)?｜(.*?)｜/);
    if (m) {
      let area = m[1].split("・")[0].trim();
      let highlight = m[3].split("・")[0].trim();
      if (highlight.length > 12) highlight = "ご当地グルメ";
      return `${area}観光モデルコース！${highlight}とおすすめ温泉ホテル`;
    }
  }

  // 4. ホテル名：特徴！地域で過ごす...ステイ厳選ガイド｜都道府県 (95字)
  // 例: ホテル・ザ・ウエストヒルズ・水戸（リッチモンドホテルズ提携ホテル）：オーシャンビュー展望風呂＆海の幸！茨城県で過ごす雄大な海景色と新鮮な海鮮グルメを満喫するシーサイドステイ厳選ガイド｜茨城県
  // -> 【水戸】ホテル・ザ・ウエストヒルズ・水戸の宿泊ガイド！展望風呂と海鮮グルメ (38字)
  if (s.includes("ステイ厳選ガイド｜") || s.includes("理由を満喫する旅ガイド｜")) {
    const m = s.match(/^(.*?)(?:（.*?）)?[:：](.*)/);
    if (m) {
      let hotel = m[1].trim();
      if (hotel.length > 16) hotel = hotel.split("・")[0].trim();
      return `${hotel}宿泊ガイド！観光・食事・おすすめ宿泊プラン`;
    }
  }

  return s;
}

let count = 0;
const log = [];

for (const file of files) {
  const filePath = path.join(postsDir, file);
  try {
    const data = JSON.parse(fs.readFileSync(filePath, "utf-8"));
    const oldTitle = data.title || "";
    const newTitle = cleanEventAndLongTitle(oldTitle);

    if (oldTitle !== newTitle) {
      data.title = newTitle;
      fs.writeFileSync(filePath, JSON.stringify(data, null, 2), "utf-8");
      count++;
      if (log.length < 25) {
        log.push({ file, oldTitle, newTitle, oldLen: oldTitle.length, newLen: newTitle.length });
      }
    }
  } catch (e) {
    console.error(`Error processing ${file}:`, e.message);
  }
}

console.log(`追加で ${count} 件の超長文タイトルをプラン・体験が伝わる適切な長さに改稿しました。`);
console.log("代表的な改稿サンプル25件:");
log.forEach((item, idx) => {
  console.log(`${idx + 1}. [${item.oldLen}字 -> ${item.newLen}字] (${item.file})\n   旧: ${item.oldTitle}\n   新: ${item.newTitle}\n`);
});
