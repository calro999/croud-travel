const fs = require("fs");
const path = require("path");

const postsDir = "./src/data/posts";
const files = fs.readdirSync(postsDir).filter(f => f.endsWith(".json"));

function cleanTitle(title, slug) {
  let s = title.trim();

  // 1. 重複カッコバグ: 【【金沢】一度は泊まりたい厳選ホテル・温泉旅館10選...】一度は...
  if (s.startsWith("【【")) {
    const m = s.match(/【【(.*?)】.*?】/);
    if (m) {
      let area = m[1].replace(/一度は泊まりたい.*$/, "").replace(/｜.*$/, "").trim();
      return `${area}で一度は泊まりたい厳選ホテル＆温泉旅館10選`;
    }
  }

  // 2. kids-family: 【地域（県）の子連れ旅行＆家族向けホテル厳選】宿名A・宿名Bなど赤ちゃん・小学生歓迎宿と2026秋冬モデルコース
  if (s.includes("の子連れ旅行＆家族向けホテル厳選") && s.includes("など赤ちゃん・小学生歓迎宿")) {
    const areaMatch = s.match(/【(.*?)(?:（.*?）)?の子連れ旅行＆家族向けホテル厳選】/);
    let area = areaMatch ? areaMatch[1] : "";
    area = area.replace(/（.*?）/g, "").trim();
    if (area.length > 12) area = area.split("・").slice(0, 2).join("・");
    return `${area}子連れ家族旅行！赤ちゃん・小学生歓迎の温泉宿＆モデルコース`;
  }

  // 3. 10選系 & 比較系: 【テーマ・地域10選】宿名A・宿名Bなど...徹底比較
  if (s.includes("など楽天トラベル高評価の名宿を徹底比較") || s.includes("など高評価宿を厳選比較") || s.includes("の名宿を徹底比較")) {
    const m = s.match(/【(.*?)】/);
    if (m) {
      let core = m[1].trim();
      core = core.replace(/おすすめ(?:温泉宿・ホテル|ホテル・温泉旅館|ホテル・旅館|温泉旅館|高級温泉旅館|旅館|宿)?(?:10選|厳選)?$/, "");
      core = core.replace(/の厳選ホテル・温泉旅館10選$/, "");
      core = core.replace(/[のお]+$/, "").trim();
      if (core.length > 15) core = core.split("・").slice(0, 2).join("・");
      return `${core}おすすめ名宿10選！温泉と料理を満喫する宿泊プラン`;
    }
  }

  // 4. 【テーマ】...｜楽天トラベル高評価の名宿・温泉・口コミ徹底比較
  if (s.includes("｜楽天トラベル高評価の名宿・温泉・口コミ徹底比較")) {
    const m = s.match(/【(.*?)】/);
    if (m) {
      let topic = m[1].replace(/完全ガイド$/, "").replace(/おすすめホテル特集$/, "").trim();
      if (topic.length > 18) topic = topic.substring(0, 18);
      return `${topic}！温泉と名物グルメを満喫するおすすめ宿特集`;
    }
  }

  // 5. 【2026最新】...が体験できる名門温泉ホテルおすすめ10選｜楽天トラベル高評価の人気宿・温泉・体験プラン徹底比較
  if (s.includes("が体験できる名門温泉ホテルおすすめ10選") || s.includes("リゾートホテルおすすめ10選")) {
    const m = s.match(/【(?:2026最新】)?(.*?)おすすめ10選/);
    if (m) {
      let exp = m[1].replace(/！.*$/, "").replace(/おすすめ.*$/, "").trim();
      if (exp.length > 14) exp = exp.split("・").slice(0, 2).join("・");
      return `${exp}を満喫する人気ホテル10選！極上体験プラン`;
    }
  }

  // 6. 口コミ評判と施設案内｜宿泊ポイント・アクセス・設備まとめ (宿個別ファイル等)
  if (s.includes("の口コミ評判と施設案内｜宿泊ポイント・アクセス・設備まとめ")) {
    const m = s.match(/【(.*?)(?:・.*?)?】(.*?)(?:（.*?）)?の口コミ評判と施設案内/);
    if (m) {
      let pref = m[1].split("・")[0].trim();
      let hotel = m[2].trim();
      if (hotel.length > 14) hotel = hotel.split(" ")[0].trim();
      return `【${pref}】${hotel}の宿泊ガイド！温泉・食事・アクセスまとめ`;
    }
  }

  // 7. 観光モデルコース系: 【地域・観光モデルコース】宿名に泊まる1泊2日周遊ルート｜特徴A＆特徴B
  if (s.includes("に泊まる1泊2日周遊ルート｜")) {
    const m = s.match(/【(.*?)観光モデルコース】(.*?)に泊まる1泊2日周遊ルート｜(.*)/);
    if (m) {
      let area = m[1].replace(/・.*$/, "").trim();
      let highlight = m[3].split("＆")[0].replace(/.*好立地/g, "").replace(/[・＆].*$/, "").trim();
      if (!highlight || highlight.length > 12) highlight = "名所巡り";
      return `${area}観光1泊2日モデルコース！${highlight}とおすすめ温泉宿`;
    }
  }

  // 8. 【地域】...おすすめ名宿おすすめ厳選ガイド｜人気宿の温泉・客室・料理・料金徹底比較
  if (s.includes("おすすめ名宿おすすめ厳選ガイド｜人気宿の温泉・客室・料理・料金徹底比較") || s.includes("おすすめ厳選ガイド｜人気宿の温泉・客室・料理・料金徹底比較")) {
    const m = s.match(/【(.*?)】(.*?)おすすめ/);
    if (m) {
      let area = m[1].split("・")[0].trim();
      let theme = m[2].trim();
      if (theme.length > 14) theme = theme.split("・")[0].trim();
      return `${area}の${theme}おすすめ宿！温泉と客室を楽しむ厳選プラン`;
    }
  }

  // 9. 【地域】宿名の宿泊プラン＆施設案内｜客室・食事・駐車場・最安値予約術
  if (s.includes("の宿泊プラン＆施設案内｜客室・食事・駐車場・最安値予約術")) {
    const m = s.match(/【(.*?)】(.*?)(?:（.*?）)?の宿泊プラン＆施設案内/);
    if (m) {
      let area = m[1].split("・")[0].trim();
      let hotel = m[2].trim();
      if (hotel.length > 14) hotel = hotel.split(" ")[0].trim();
      return `【${area}】${hotel}の宿泊プラン！温泉・食事・予約情報`;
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
    const newTitle = cleanTitle(oldTitle, data.id || file.replace(".json", ""));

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

console.log(`合計 ${modified} 件の記事タイトルを適切な長さ・プラン訴求に改稿しました。`);
console.log("代表的な改稿サンプル30件:");
log.forEach((item, idx) => {
  console.log(`${idx + 1}. [${item.oldLen}字 -> ${item.newLen}字] (${item.file})\n   旧: ${item.oldTitle}\n   新: ${item.newTitle}\n`);
});
