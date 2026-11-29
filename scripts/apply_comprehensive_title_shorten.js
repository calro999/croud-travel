const fs = require("fs");
const path = require("path");

const postsDir = "./src/data/posts";
const files = fs.readdirSync(postsDir).filter(f => f.endsWith(".json"));

function shortenTitle(title) {
  let s = title.trim();

  // 1. 【地域】イベント名＆サブイベント完全攻略！見どころ...厳選ホテル/宿5選
  // 例: 【軽井沢】軽井沢高原教会「星降る森のクリスマス2026」＆ハルニレテラス完全攻略！無数のランタンキャンドルと白糸の滝ライトアップ、星野温泉トンボの湯＆信州牛・極上フレンチを堪能するクラシックリゾート宿5選 (102字)
  // -> 軽井沢高原教会のクリスマス！星野温泉とフレンチを満喫するリゾート宿5選 (36字)
  if (s.includes("完全攻略！") && (s.includes("宿5選") || s.includes("ホテル5選") || s.includes("旅館5選"))) {
    const m = s.match(/【(.*?)】(.*?)完全攻略！(.*)/);
    if (m) {
      let area = m[1].replace(/・.*$/, "").trim();
      let event = m[2].split("＆")[0].replace(/[「」]/g, "").replace(/2026.*?2027/g, "").replace(/2026/g, "").replace(/2027/g, "").trim();
      if (event.length > 12) event = event.substring(0, 12);
      let feature = m[3].includes("温泉") ? "名湯とグルメ" : "絶景とディナー";
      return `${area}の${event}！${feature}を満喫する人気宿5選`;
    }
  }

  // 2. 【2026最新】...が体験できる名門温泉ホテルおすすめ10選｜楽天トラベル高評価の人気宿・温泉・体験プラン徹底比較 (80〜88字)
  // 例: 【2026最新】滑走路ビュー＆離着陸パノラマ・空港直結フライトシミュレーター体験ができる名門エアポートホテルおすすめ10選｜...
  // -> 滑走路ビュー＆離着陸パノラマ！フライト体験ができる人気ホテル10選 (34字)
  if (s.includes("が体験できる名門温泉ホテルおすすめ10選") || s.includes("おすすめ10選｜楽天トラベル高評価")) {
    const m = s.match(/【(?:2026最新】)?(.*?)おすすめ10選/);
    if (m) {
      let exp = m[1].replace(/！.*$/, "").replace(/＆.*$/, "").trim();
      if (exp.length > 15) exp = exp.substring(0, 15);
      return `${exp}！極上体験ができるおすすめ人気ホテル10選`;
    }
  }

  // 3. 【地域】宿名に泊まる前に知りたいポイント｜客室・料理・アクセス・予約のコツ (50〜56字)
  // -> 【地域】宿名宿泊ガイド！客室・料理・予約のコツ (25〜30字)
  if (s.includes("に泊まる前に知りたいポイント｜客室・料理・アクセス・予約のコツ")) {
    const m = s.match(/【(.*?)】(.*?)に泊まる前に知りたいポイント/);
    if (m) {
      let area = m[1].split("・")[0].trim();
      let hotel = m[2].replace(/＜.*?＞/g, "").replace(/（.*?）/g, "").trim();
      if (hotel.length > 12) hotel = hotel.split(" ")[0].trim();
      return `【${area}】${hotel}宿泊ガイド！客室・料理・予約のコツ`;
    }
  }

  // 4. 【地域】宿名の宿泊ガイド＆口コミ評判｜客室・お風呂・食事・アクセスまとめ (50〜55字)
  if (s.includes("の宿泊ガイド＆口コミ評判｜客室・お風呂・食事・アクセスまとめ")) {
    const m = s.match(/【(.*?)】(.*?)の宿泊ガイド＆口コミ評判/);
    if (m) {
      let area = m[1].split("・")[0].trim();
      let hotel = m[2].replace(/＜.*?＞/g, "").replace(/（.*?）/g, "").trim();
      if (hotel.length > 12) hotel = hotel.split(" ")[0].trim();
      return `【${area}】${hotel}の宿泊ガイド！温泉・食事・アクセス`;
    }
  }

  // 5. 【地域】宿名の魅力と宿泊レビュー｜客室タイプ・温浴・朝食・駐車場情報 (50〜55字)
  if (s.includes("の魅力と宿泊レビュー｜客室タイプ・温浴・朝食・駐車場情報")) {
    const m = s.match(/【(.*?)】(.*?)の魅力と宿泊レビュー/);
    if (m) {
      let area = m[1].split("・")[0].trim();
      let hotel = m[2].replace(/＜.*?＞/g, "").replace(/（.*?）/g, "").trim();
      if (hotel.length > 12) hotel = hotel.split(" ")[0].trim();
      return `【${area}】${hotel}の宿泊ガイド！温泉・朝食・アクセス`;
    }
  }

  // 6. 【地域】非日常を味わう極上の大人旅｜「宿名」ほか厳選宿とモデルコース (60字)
  if (s.includes("ほか厳選宿とモデルコース")) {
    const m = s.match(/【(.*?)】(.*?)｜「(.*?)」ほか厳選宿とモデルコース/);
    if (m) {
      let area = m[1].split("・")[0].trim();
      let theme = m[2].trim();
      if (theme.length > 14) theme = "大人の贅沢旅";
      return `${area}観光モデルコース！${theme}とおすすめ温泉宿`;
    }
  }

  // 7. 【地域】宿名｜楽天トラベル高評価宿の温泉・客室・料金比較 (50〜55字)
  if (s.includes("｜楽天トラベル高評価宿の温泉・客室・料金比較")) {
    const m = s.match(/【(.*?)】(.*?)｜/);
    if (m) {
      let area = m[1].split("・")[0].trim();
      let hotel = m[2].trim();
      if (hotel.length > 12) hotel = hotel.split(" ")[0].trim();
      return `【${area}】${hotel}の宿泊プラン！温泉・客室・料金情報`;
    }
  }

  // 8. 【地域】宿名の温泉・露天風呂＆泉質ガイド｜... (60〜85字)
  if (s.includes("の温泉・露天風呂＆泉質ガイド｜")) {
    const m = s.match(/【(.*?)】(.*?)(?:（.*?）)?の温泉・露天風呂＆泉質ガイド/);
    if (m) {
      let area = m[1].split("・")[0].trim();
      let hotel = m[2].replace(/（.*?）/g, "").trim();
      if (hotel.length > 12) hotel = hotel.split(" ")[0].trim();
      return `【${area}】${hotel}の温泉ガイド！源泉かけ流し・露天風呂`;
    }
  }

  // 9. 【地域】宿名の朝食・夕食グルメ徹底解説｜... (70〜95字)
  if (s.includes("の朝食・夕食グルメ徹底解説｜")) {
    const m = s.match(/【(.*?)】(.*?)(?:（.*?）)?の朝食・夕食グルメ徹底解説/);
    if (m) {
      let area = m[1].split("・")[0].trim();
      let hotel = m[2].replace(/（.*?）/g, "").trim();
      if (hotel.length > 12) hotel = hotel.split(" ")[0].trim();
      return `【${area}】${hotel}のグルメ解説！名物朝食バイキング＆夕食`;
    }
  }

  // 10. 【地域】宿名の子連れ・家族宿泊ガイド｜... (65〜75字)
  if (s.includes("の子連れ・家族宿泊ガイド｜")) {
    const m = s.match(/【(.*?)】(.*?)(?:（.*?）)?の子連れ・家族宿泊ガイド/);
    if (m) {
      let area = m[1].split("・")[0].trim();
      let hotel = m[2].replace(/（.*?）/g, "").trim();
      if (hotel.length > 12) hotel = hotel.split(" ")[0].trim();
      return `【${area}】${hotel}子連れ宿泊ガイド！ファミリー向け客室・温泉`;
    }
  }

  // 11. 【地域】宿名のカップル・記念日ステイ｜... (65〜75字)
  if (s.includes("のカップル・記念日ステイ｜")) {
    const m = s.match(/【(.*?)】(.*?)(?:（.*?）)?のカップル・記念日ステイ/);
    if (m) {
      let area = m[1].split("・")[0].trim();
      let hotel = m[2].replace(/（.*?）/g, "").trim();
      if (hotel.length > 12) hotel = hotel.split(" ")[0].trim();
      return `【${area}】${hotel}記念日ステイ！カップル向け客室露天風呂`;
    }
  }

  // 12. まだ45文字以上で「｜」があるものは前半＋要約に短縮
  if (s.length >= 48 && s.includes("｜")) {
    const parts = s.split("｜");
    let firstPart = parts[0].trim();
    if (firstPart.length <= 36 && firstPart.length >= 18) {
      return firstPart;
    }
  }

  return s;
}

let modified = 0;
const log = [];

for (const file of files) {
  const filePath = path.join(postsDir, file);
  try {
    const data = JSON.parse(fs.readFileSync(filePath, "utf-8"));
    const oldTitle = data.title || "";
    const newTitle = shortenTitle(oldTitle);

    if (oldTitle !== newTitle) {
      data.title = newTitle;
      fs.writeFileSync(filePath, JSON.stringify(data, null, 2), "utf-8");
      modified++;
      if (log.length < 30) {
        log.push({ file, oldTitle, newTitle, oldLen: oldTitle.length, newLen: newTitle.length });
      }
    }
  } catch (e) {
    console.error(`Error processing ${file}:`, e.message);
  }
}

console.log(`追加で ${modified} 件の記事タイトルを適切な長さ（30〜38文字前後）へ改稿しました。`);
console.log("代表的な改稿サンプル30件:");
log.forEach((item, idx) => {
  console.log(`${idx + 1}. [${item.oldLen}字 -> ${item.newLen}字] (${item.file})\n   旧: ${item.oldTitle}\n   新: ${item.newTitle}\n`);
});
