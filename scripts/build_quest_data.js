const fs = require("fs");
const path = require("path");
const zlib = require("zlib");
const sharp = require("sharp");

const ROOT = path.resolve(__dirname, "..");
const POSTS_DIR = path.join(ROOT, "src/data/posts");
const PREF_DATA_FILE = path.join(ROOT, "src/data/prefecturesData.ts");
const OUT_DATA_DIR = path.join(ROOT, "public/quest-data");
const OUT_OGP_DIR = path.join(ROOT, "public/quest-ogp");
const COMBINATIONS_OUT = path.join(ROOT, "src/data/quest-combinations.json");

fs.mkdirSync(OUT_DATA_DIR, { recursive: true });
fs.mkdirSync(OUT_OGP_DIR, { recursive: true });

const PREFECTURES = [
  { slug: "hokkaido", name: "北海道", region: "北海道" },
  { slug: "aomori", name: "青森県", region: "東北" },
  { slug: "iwate", name: "岩手県", region: "東北" },
  { slug: "miyagi", name: "宮城県", region: "東北" },
  { slug: "akita", name: "秋田県", region: "東北" },
  { slug: "yamagata", name: "山形県", region: "東北" },
  { slug: "fukushima", name: "福島県", region: "東北" },
  { slug: "ibaraki", name: "茨城県", region: "関東" },
  { slug: "tochigi", name: "栃木県", region: "関東" },
  { slug: "gunma", name: "群馬県", region: "関東" },
  { slug: "saitama", name: "埼玉県", region: "関東" },
  { slug: "chiba", name: "千葉県", region: "関東" },
  { slug: "tokyo", name: "東京都", region: "関東" },
  { slug: "kanagawa", name: "神奈川県", region: "関東" },
  { slug: "niigata", name: "新潟県", region: "中部" },
  { slug: "toyama", name: "富山県", region: "中部" },
  { slug: "ishikawa", name: "石川県", region: "中部" },
  { slug: "fukui", name: "福井県", region: "中部" },
  { slug: "yamanashi", name: "山梨県", region: "中部" },
  { slug: "nagano", name: "長野県", region: "中部" },
  { slug: "gifu", name: "岐阜県", region: "中部" },
  { slug: "shizuoka", name: "静岡県", region: "中部" },
  { slug: "aichi", name: "愛知県", region: "中部" },
  { slug: "mie", name: "三重県", region: "関西" },
  { slug: "shiga", name: "滋賀県", region: "関西" },
  { slug: "kyoto", name: "京都府", region: "関西" },
  { slug: "osaka", name: "大阪府", region: "関西" },
  { slug: "hyogo", name: "兵庫県", region: "関西" },
  { slug: "nara", name: "奈良県", region: "関西" },
  { slug: "wakayama", name: "和歌山県", region: "関西" },
  { slug: "tottori", name: "鳥取県", region: "中国" },
  { slug: "shimane", name: "島根県", region: "中国" },
  { slug: "okayama", name: "岡山県", region: "中国" },
  { slug: "hiroshima", name: "広島県", region: "中国" },
  { slug: "yamaguchi", name: "山口県", region: "中国" },
  { slug: "tokushima", name: "徳島県", region: "四国" },
  { slug: "kagawa", name: "香川県", region: "四国" },
  { slug: "ehime", name: "愛媛県", region: "四国" },
  { slug: "kochi", name: "高知県", region: "四国" },
  { slug: "fukuoka", name: "福岡県", region: "九州・沖縄" },
  { slug: "saga", name: "佐賀県", region: "九州・沖縄" },
  { slug: "nagasaki", name: "長崎県", region: "九州・沖縄" },
  { slug: "kumamoto", name: "熊本県", region: "九州・沖縄" },
  { slug: "oita", name: "大分県", region: "九州・沖縄" },
  { slug: "miyazaki", name: "宮崎県", region: "九州・沖縄" },
  { slug: "kagoshima", name: "鹿児島県", region: "九州・沖縄" },
  { slug: "okinawa", name: "沖縄県", region: "九州・沖縄" },
];

const COURSES = {
  furusato: { label: "ふるさと納税でお得", bg: "bg-furusato.webp", color: "#047857" },
  family: { label: "家族旅行", bg: "bg-highland.webp", color: "#0369a1" },
  solo: { label: "一人旅", bg: "bg-town.webp", color: "#4338ca" },
  couple: { label: "カップル・記念日", bg: "bg-sea.webp", color: "#be123c" },
  onsen: { label: "温泉めぐり", bg: "bg-onsen.webp", color: "#b45309" },
  gourmet: { label: "グルメ旅", bg: "bg-town.webp", color: "#b91c1c" },
};

function detectPrefecture(post) {
  const slugAndArea = `${post.id || ""} ${post.area || ""} ${post.municipality || ""}`.toLowerCase();
  const titleStr = (post.title || "").toLowerCase();
  // 1. まずスラッグ・area・municipality・titleのフルネームまたはslugで厳密一致
  for (const p of PREFECTURES) {
    if (slugAndArea.includes(p.slug) || titleStr.includes(p.name) || slugAndArea.includes(p.name)) {
      return p;
    }
  }
  // 2. 次にtitle内の都道府県短縮名（例: 【東京】、福岡、沖縄）で一致
  for (const p of PREFECTURES) {
    const shortName = p.name.replace(/[都府県]$/, "");
    if (titleStr.includes(shortName)) {
      return p;
    }
  }
  return null;
}

function detectCourses(post) {
  const revHead = (post.review || "").replace(/<[^>]+>/g, " ");
  const hay = `${post.id || ""} ${post.title || ""} ${post.category || ""} ${(post.tags || []).join(" ")} ${revHead}`.toLowerCase();
  const matched = [];
  if (hay.includes("furusato") || hay.includes("ふるさと納税") || hay.includes("トラベルクーポン")) matched.push("furusato");
  if (hay.includes("family") || hay.includes("家族") || hay.includes("子連れ") || hay.includes("ファミリー")) matched.push("family");
  if (hay.includes("solo") || hay.includes("一人旅") || hay.includes("ひとり旅") || hay.includes("おひとりさま") || hay.includes("ソロ")) matched.push("solo");
  if (hay.includes("couple") || hay.includes("カップル") || hay.includes("記念日") || hay.includes("デート") || hay.includes("夫婦")) matched.push("couple");
  if (hay.includes("onsen") || hay.includes("温泉") || hay.includes("露天風呂") || hay.includes("湯めぐり")) matched.push("onsen");
  if (hay.includes("gourmet") || hay.includes("グルメ") || hay.includes("カニ") || hay.includes("蟹") || hay.includes("海鮮") || hay.includes("食べ歩き") || hay.includes("美食")) matched.push("gourmet");
  return matched;
}

function detectThemes(post) {
  const hay = `${post.id || ""} ${post.title || ""} ${post.category || ""} ${(post.tags || []).join(" ")}`.toLowerCase();
  const themes = [];
  if (hay.includes("温泉") || hay.includes("露天") || hay.includes("onsen")) themes.push("onsen");
  if (hay.includes("高級") || hay.includes("贅沢") || hay.includes("ラグジュアリー") || hay.includes("スイート") || hay.includes("luxury")) themes.push("luxury");
  if (hay.includes("リゾート") || hay.includes("海") || hay.includes("絶景") || hay.includes("オーシャン")) themes.push("resort");
  if (hay.includes("街歩き") || hay.includes("食べ歩き") || hay.includes("観光") || hay.includes("駅")) themes.push("town");
  if (hay.includes("グルメ") || hay.includes("カニ") || hay.includes("海鮮") || hay.includes("美食") || hay.includes("地酒")) themes.push("gourmet");
  if (hay.includes("サウナ") || hay.includes("sauna")) themes.push("sauna");
  if (hay.includes("コスパ") || hay.includes("格安") || hay.includes("素泊まり") || hay.includes("budget")) themes.push("budget");
  if (hay.includes("自然") || hay.includes("高原") || hay.includes("雪見")) themes.push("nature");
  return themes.length > 0 ? themes : ["onsen"];
}

function extractSummary(post) {
  const raw = (post.summary || post.description || post.review || "")
    .replace(/<[^>]+>/g, " ")
    .replace(/\s+/g, " ")
    .trim();
  return raw.slice(0, 80) + (raw.length > 80 ? "…" : "");
}

function extractHotelsByPref() {
  const tsText = fs.readFileSync(PREF_DATA_FILE, "utf-8");
  const result = {};
  for (const p of PREFECTURES) {
    result[p.slug] = [];
  }

  // 各都道府県ブロックから宿名・URL・価格を抽出
  const slugPattern = /slug:\s*"([a-z]+)"/g;
  const matches = [...tsText.matchAll(slugPattern)];
  for (let i = 0; i < matches.length; i++) {
    const slug = matches[i][1];
    if (!result[slug]) continue;
    const start = matches[i].index;
    const end = i + 1 < matches.length ? matches[i + 1].index : tsText.length;
    const block = tsText.slice(start, end);

    const hotelRegex = /\{\s*name:\s*"([^"]+)"[^}]*?price:\s*"([^"]+)"[^}]*?url:\s*"([^"]+)"/g;
    let hm;
    while ((hm = hotelRegex.exec(block)) !== null) {
      if (result[slug].length >= 6) break;
      const [, name, price, url] = hm;
      if (!result[slug].some((h) => h.name === name)) {
        result[slug].push({ name, price, url });
      }
    }
  }
  return result;
}

async function generateOgpImage(courseKey, pref, count) {
  const outPath = path.join(OUT_OGP_DIR, `${courseKey}-${pref.slug}.png`);
  if (fs.existsSync(outPath)) return;

  const course = COURSES[courseKey];
  const bgPath = path.join(ROOT, "public/quest-assets", course.bg);
  const svgOverlay = `
    <svg width="1200" height="630" xmlns="http://www.w3.org/2000/svg">
      <rect width="1200" height="630" fill="rgba(15, 23, 42, 0.58)" />
      <rect x="48" y="48" width="1104" height="534" rx="28" fill="none" stroke="#fbbf24" stroke-width="4" />
      <text x="600" y="160" font-family="sans-serif" font-size="34" font-weight="bold" fill="#fde68a" text-anchor="middle">旅宿クエスト 冒険結果</text>
      <text x="600" y="275" font-family="sans-serif" font-size="68" font-weight="bold" fill="#ffffff" text-anchor="middle">${pref.name} × ${course.label}</text>
      <text x="600" y="365" font-family="sans-serif" font-size="36" font-weight="bold" fill="#a7f3d0" text-anchor="middle">厳選おすすめ記事 ${count}件を収録</text>
      <text x="600" y="510" font-family="sans-serif" font-size="28" fill="#e2e8f0" text-anchor="middle">旅宿クラウド | croud-travel.pages.dev/quest/</text>
    </svg>
  `;

  await sharp(bgPath)
    .resize(1200, 630, { fit: "cover" })
    .composite([{ input: Buffer.from(svgOverlay), top: 0, left: 0 }])
    .png({ quality: 80 })
    .toFile(outPath);
}

async function main() {
  const files = fs.readdirSync(POSTS_DIR).filter((f) => f.endsWith(".json"));
  const byCourse = {
    furusato: [],
    family: [],
    solo: [],
    couple: [],
    onsen: [],
    gourmet: [],
  };
  const gachaIndex = [];

  for (const file of files) {
    try {
      const post = JSON.parse(fs.readFileSync(path.join(POSTS_DIR, file), "utf-8"));
      const slug = post.id || file.replace(/\.json$/, "");
      if (!post.title) continue;

      gachaIndex.push({ t: post.title, u: `/posts/${slug}/` });

      const courses = detectCourses(post);
      if (courses.length === 0) continue;

      const pref = detectPrefecture(post);
      if (!pref && !courses.includes("furusato")) continue;

      const themes = detectThemes(post);
      const item = {
        t: post.title,
        u: `/posts/${slug}/`,
        p: pref ? pref.slug : "all",
        pn: pref ? pref.name : "全国",
        r: pref ? pref.region : "全国",
        th: themes,
        d: extractSummary(post),
      };

      for (const c of courses) {
        byCourse[c].push(item);
      }
    } catch {
      // skip invalid json
    }
  }

  // コース別JSON出力（gzip 300KBチェック）
  for (const [course, items] of Object.entries(byCourse)) {
    const jsonStr = JSON.stringify(items);
    const gzSize = zlib.gzipSync(jsonStr).length;
    fs.writeFileSync(path.join(OUT_DATA_DIR, `articles-${course}.json`), jsonStr);
    console.log(`Course ${course}: ${items.length} items, ${(gzSize / 1024).toFixed(1)} KB (gzip)`);
  }

  // ガチャ軽量版
  const gachaStr = JSON.stringify(gachaIndex);
  fs.writeFileSync(path.join(OUT_DATA_DIR, "gacha-index.json"), gachaStr);
  console.log(`Gacha index: ${gachaIndex.length} items, ${(zlib.gzipSync(gachaStr).length / 1024).toFixed(1)} KB (gzip)`);

  // 宿データスナップショット（楽天API取得済みファイルがあれば優先利用）
  const hotelsJsonPath = path.join(OUT_DATA_DIR, "hotels-by-pref.json");
  let hotelsByPref;
  if (fs.existsSync(hotelsJsonPath)) {
    const existing = JSON.parse(fs.readFileSync(hotelsJsonPath, "utf-8"));
    const nonEmptyCount = Object.values(existing).filter((v) => Array.isArray(v) && v.length > 0).length;
    hotelsByPref = nonEmptyCount >= 40 ? existing : extractHotelsByPref();
  } else {
    hotelsByPref = extractHotelsByPref();
    fs.writeFileSync(hotelsJsonPath, JSON.stringify(hotelsByPref));
  }

  // コース × 都道府県で3件以上の組み合わせを抽出
  const combinations = [];
  for (const [course, items] of Object.entries(byCourse)) {
    for (const pref of PREFECTURES) {
      const matched = items.filter((it) => it.p === pref.slug);
      if (matched.length >= 3) {
        combinations.push({
          slug: `${course}-${pref.slug}`,
          course,
          courseLabel: COURSES[course].label,
          prefSlug: pref.slug,
          prefName: pref.name,
          region: pref.region,
          count: matched.length,
          articles: matched.slice(0, 12),
          hotels: hotelsByPref[pref.slug].slice(0, 3),
        });
      }
    }
  }

  fs.writeFileSync(COMBINATIONS_OUT, JSON.stringify(combinations, null, 2));
  console.log(`Generated ${combinations.length} result combinations (>=3 articles).`);

  // OGP画像生成（3件以上の組み合わせ分）
  for (const comb of combinations) {
    const pref = PREFECTURES.find((p) => p.slug === comb.prefSlug);
    await generateOgpImage(comb.course, pref, comb.count);
  }
  console.log(`OGP images ready in public/quest-ogp/.`);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
