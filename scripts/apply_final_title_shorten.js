const fs = require("fs");
const path = require("path");

const postsDir = "./src/data/posts";
const files = fs.readdirSync(postsDir).filter(f => f.endsWith(".json"));

function shortenTitleDeep(title) {
  let s = title.trim();

  // 1. 【冬休み子連れ旅・地域】特徴A＆特徴B！見どころ...ファミリー名宿5選（2026-2027）
  // 例: 【冬休み子連れ旅・福島裏磐梯】そり遊びゲレンデ＆室内温水プール直結！猪苗代・磐梯山の雪景色と赤べこ絵付け体験が楽しいファミリー温泉宿5選（2026-2027） (79字)
  // -> 福島裏磐梯の子連れ家族旅行！雪遊びと温泉を満喫する人気宿5選 (31字)
  if (s.includes("【冬休み子連れ旅・") || s.includes("冬休みの")) {
    const m = s.match(/(?:【冬休み子連れ旅・(.*?)】|冬休みの(.*?)(?:子連れ旅|家族旅行|子連れ家族旅行))/);
    if (m) {
      let area = (m[1] || m[2] || "").trim();
      area = area.replace(/世界遺産・/, "").replace(/厳島神社/, "").trim();
      if (area.length > 12) area = area.split("・")[0].trim();
      return `${area}冬休み子連れ家族旅行！雪遊び・体験と人気温泉宿5選`;
    }
  }

  // 2. 宿名（グループ名）：都道府県で出会う「...」の魅力を満喫する旅ガイド｜都道府県 (80字)
  if (s.includes("の魅力を満喫する旅ガイド｜") || s.includes("の宿泊予約＆アクセス・観光魅力ガイド｜")) {
    const m = s.match(/^(.*?)(?:（.*?）)?[:：]?(.*)/);
    if (m) {
      let hotel = m[1].replace(/（.*?）/g, "").replace(/【.*?】/g, "").trim();
      if (hotel.length > 15) hotel = hotel.split(" ")[0].trim();
      return `${hotel}の宿泊ガイド！観光・温泉・アクセス情報`;
    }
  }

  // 3. 【都道府県の有名なもの＆名物グルメ完全ガイド】都道府県の王道名所・人気お土産・地酒・おすすめ温泉宿（...） (60字)
  // 例: 【兵庫の有名なもの＆名物グルメ完全ガイド】兵庫の王道名所・人気お土産・地酒・おすすめ温泉宿（世界に誇る神戸ビーフ鉄板焼）
  // -> 兵庫の名物グルメ＆観光ガイド！おすすめ温泉宿と厳選プラン
  if (s.includes("の有名なもの＆名物グルメ完全ガイド") || s.includes("の有名なもの・ご当地名物グルメ")) {
    const m = s.match(/【(.*?)の有名なもの/);
    if (m) {
      let pref = m[1].trim();
      return `${pref}の名物グルメ＆観光ガイド！おすすめ温泉宿と宿泊プラン`;
    }
  }

  // 4. 【都道府県の温泉ランキング10選】地域A・地域B・地域Cの人気旅館・露天風呂付き客室＆名物料理の宿 (60〜75字)
  // 例: 【大阪の温泉ランキング10選】犬鳴山・伏尾・箕面・牛滝・大阪ベイエリア天然温泉ホテルの人気旅館・露天風呂付き客室＆本場道頓堀のたこ焼き・お好み焼きの宿
  // -> 大阪おすすめ温泉宿ランキング10選！露天風呂と名物グルメ
  if (s.includes("の温泉ランキング10選】") || s.includes("おすすめ温泉宿ランキング】")) {
    const m = s.match(/【(.*?)の温泉ランキング10選】/);
    if (m) {
      let pref = m[1].trim();
      return `${pref}おすすめ温泉宿ランキング10選！名湯と露天風呂付き客室`;
    }
  }

  // 5. 【〇月-〇月の地域】見どころと泉質！名物料理を味わう極上ホテル5選 (60〜75字)
  if (s.match(/【\d+月.*?の(.*?)】/)) {
    const m = s.match(/【\d+月.*?の(.*?)】(.*)/);
    if (m) {
      let area = m[1].split("・")[0].trim();
      return `${area}の旬を楽しむ旅！温泉と名物グルメを満喫する人気宿5選`;
    }
  }

  // 6. 宿名（地域）：「宿名（地域）」都道府県観光のベスト拠点を満喫する旅ガイド (76字)
  if (s.includes("観光のベスト拠点を満喫する旅ガイド")) {
    const m = s.match(/^(.*?)(?:（.*?）)?[:：]/);
    if (m) {
      let hotel = m[1].trim();
      if (hotel.length > 15) hotel = hotel.split(" ")[0].trim();
      return `${hotel}宿泊ガイド！観光拠点とおすすめプラン`;
    }
  }

  // 7. 【ユキロロ（Yu Kiroro）口コミ評判】... (76字)
  if (s.includes("【ユキロロ（Yu Kiroro）口コミ評判】")) {
    return "ユキロロ宿泊ガイド！キロロゲレンデ直結コンドミニアムと天然温泉";
  }

  // 8. 【1月・2月・3月】国内旅行おすすめ完全攻略2027！... (75字)
  if (s.includes("【1月・2月・3月】国内旅行おすすめ完全攻略")) {
    return "冬〜春（1・2・3月）国内旅行おすすめ名宿！雪見温泉と早春の絶景";
  }

  // 9. 【銀座・日比谷】...クリスマスディナーと極上ホテル5選 (75字)
  if (s.includes("クリスマス") && s.includes("ホテル5選")) {
    const m = s.match(/【(.*?)】(.*?)クリスマス(.*)/);
    if (m) {
      let area = m[1].split("・")[0].trim();
      return `${area}のクリスマス！夜景とディナーを楽しむ極上ホテル5選`;
    }
  }

  // 10. 【地域（スポット群）】地域 おすすめホテル厳選ガイド｜...
  if (s.includes("おすすめホテル厳選ガイド｜人気宿の温泉・客室・料理・料金徹底比較")) {
    const m = s.match(/】(.*?)おすすめホテル厳選ガイド/);
    if (m) {
      let topic = m[1].replace(/・.*$/, "").trim();
      return `${topic}おすすめホテル厳選ガイド！温泉・客室・宿泊プラン`;
    }
  }

  // 11. 長さ50文字以上で「！」や「｜」で分割して前半がちょうど良い長さ（20〜36文字）なら前半を採用
  if (s.length >= 48) {
    if (s.includes("｜")) {
      let p0 = s.split("｜")[0].trim();
      if (p0.length >= 20 && p0.length <= 38) return p0;
    }
    if (s.includes("！")) {
      let p0 = s.split("！")[0].trim();
      if (p0.length >= 20 && p0.length <= 38) return `${p0}！おすすめ温泉宿ガイド`;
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
    const newTitle = shortenTitleDeep(oldTitle);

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

console.log(`追加で ${modified} 件の記事タイトルを適切な長さ（30〜36文字前後）へ改稿しました。`);
console.log("代表的な改稿サンプル30件:");
log.forEach((item, idx) => {
  console.log(`${idx + 1}. [${item.oldLen}字 -> ${item.newLen}字] (${item.file})\n   旧: ${item.oldTitle}\n   新: ${item.newTitle}\n`);
});
