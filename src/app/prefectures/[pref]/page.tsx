import fs from "fs";
import QuestBanner from "@/components/QuestBanner";
import path from "path";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Metadata } from "next";
import { PREFECTURES_DATA, getPrefectureBySlug, SubAreaInfo } from "@/data/prefecturesData";
import { getCitiesByPrefectures } from "@/data/citiesData";
import { SPOTS_DATA } from "@/data/spotsData";
import NextSearchQuestions, { NextQuestionItem } from "@/app/components/NextSearchQuestions";
import { getRecommendedFeatureHubs } from "@/data/featureHubsData";
import { getTransitGuidesForPrefecture } from "@/data/transitGuidesData";
import SpecialCouponBanner from "@/app/components/SpecialCouponBanner";
import FloatingMobileCTA from "@/app/components/FloatingMobileCTA";
import ShareButtons from "@/app/components/ShareButtons";
import { PREFECTURE_PROPER_NOUN_GUIDES } from "@/data/prefectureProperNounGuides";

interface Post {
  id: string;
  title: string;
  hotel_name: string;
  description?: string;
  review: string;
  image: string;
  other_images: string[];
  affiliate_url: string;
  prefecture: string;
  area: string;
  categories: string[];
  price: string | number;
  rating: string | number;
  date: string;
}

export const dynamicParams = false;

// 47都道府県の全slugでSSG静的生成
export async function generateStaticParams() {
  const allSlugs = [
    "hokkaido", "aomori", "iwate", "miyagi", "akita", "yamagata", "fukushima",
    "ibaraki", "tochigi", "gunma", "saitama", "chiba", "tokyo", "kanagawa",
    "niigata", "toyama", "ishikawa", "fukui", "yamanashi", "nagano", "gifu", "shizuoka",
    "aichi", "mie", "shiga", "kyoto", "osaka", "hyogo", "nara", "wakayama",
    "tottori", "shimane", "okayama", "hiroshima", "yamaguchi", "tokushima", "kagawa", "ehime",
    "kochi", "fukuoka", "saga", "nagasaki", "kumamoto", "oita", "miyazaki", "kagoshima", "okinawa"
  ];
  return allSlugs.map((pref) => ({ pref }));
}

export async function generateMetadata({ params }: { params: Promise<{ pref: string }> }): Promise<Metadata> {
  const { pref } = await params;
  const prefInfo = getPrefectureBySlug(pref);
  const baseUrl = process.env.NEXT_PUBLIC_BASE_URL || 'https://croud-travel.pages.dev';

  if (!prefInfo) {
    return { title: "都道府県が見つかりません" };
  }

  const subAreaNames = (prefInfo.subAreas || []).map(s => s.areaName).join("・");
  const cleanName = prefInfo.name.replace(/(県|府|東京都)$/, "").replace("東京都", "東京");
  const spotNames = (prefInfo.famousSpots || []).slice(0, 2).map(s => s.name.split("（")[0]);
  const spotHook = spotNames.length > 0 ? spotNames.join("・") : subAreaNames;
  const gourmetHook = (prefInfo.gourmet || []).slice(0, 2).join("・");
  const souvenirHook = (prefInfo.souvenirs || []).slice(0, 2).map(s => s.name.split("（")[0]).join("・");
  const TITLE_OVERRIDES: Record<string, string> = {
    tokyo: "東京都の人気ホテル・温泉旅館ガイド｜口コミ件数TOP10・エリア別の選び方",
    kyoto: "京都府の人気ホテル・温泉旅館ガイド｜口コミ件数TOP10・エリア別の選び方",
    hokkaido: "北海道の人気ホテル・温泉旅館ガイド｜口コミ件数TOP10・エリア別の選び方",
    niigata: "新潟県の人気ホテル・温泉旅館ガイド｜口コミ件数TOP10・エリア別の選び方",
    tochigi: "栃木県の人気ホテル・温泉旅館ガイド｜口コミ件数TOP10・エリア別の選び方",
    mie: "三重県の人気ホテル・温泉旅館ガイド｜口コミ件数TOP10・エリア別の選び方",
    shiga: "滋賀県の人気ホテル・温泉旅館ガイド｜口コミ件数TOP10・エリア別の選び方",
    kanagawa: "神奈川県の人気ホテル・温泉旅館ガイド｜口コミ件数TOP10・エリア別の選び方",
    gunma: "群馬県の人気ホテル・温泉旅館ガイド｜口コミ件数TOP10・エリア別の選び方",
    fukuoka: "福岡県の人気ホテル・温泉旅館ガイド｜口コミ件数TOP10・エリア別の選び方",
    hyogo: "兵庫県の人気ホテル・温泉旅館ガイド｜口コミ件数TOP10・エリア別の選び方",
    ehime: "愛媛県の人気ホテル・温泉旅館ガイド｜口コミ件数TOP10・エリア別の選び方",
    nagasaki: "長崎県の人気ホテル・温泉旅館ガイド｜口コミ件数TOP10・エリア別の選び方",
    gifu: "岐阜県の人気ホテル・温泉旅館ガイド｜口コミ件数TOP10・エリア別の選び方",
    nagano: "長野県の人気ホテル・温泉旅館ガイド｜口コミ件数TOP10・エリア別の選び方",
    hiroshima: "広島県の人気ホテル・温泉旅館ガイド｜口コミ件数TOP10・エリア別の選び方",
    kagoshima: "鹿児島県の人気ホテル・温泉旅館ガイド｜口コミ件数TOP10・エリア別の選び方",
    yamaguchi: "山口県の人気ホテル・温泉旅館ガイド｜口コミ件数TOP10・エリア別の選び方",
    wakayama: "和歌山県の人気ホテル・温泉旅館ガイド｜口コミ件数TOP10・エリア別の選び方",
    aomori: "青森県の人気ホテル・温泉旅館ガイド｜口コミ件数TOP10・エリア別の選び方",
    iwate: "岩手県の人気ホテル・温泉旅館ガイド｜口コミ件数TOP10・エリア別の選び方",
    miyagi: "宮城県の人気ホテル・温泉旅館ガイド｜口コミ件数TOP10・エリア別の選び方",
    akita: "秋田県の人気ホテル・温泉旅館ガイド｜口コミ件数TOP10・エリア別の選び方",
    yamagata: "山形県の人気ホテル・温泉旅館ガイド｜口コミ件数TOP10・エリア別の選び方",
    fukushima: "福島県の人気ホテル・温泉旅館ガイド｜口コミ件数TOP10・エリア別の選び方",
    ibaraki: "茨城県の人気ホテル・温泉旅館ガイド｜口コミ件数TOP10・エリア別の選び方",
    saitama: "埼玉県の人気ホテル・温泉旅館ガイド｜口コミ件数TOP10・エリア別の選び方",
    chiba: "千葉県の人気ホテル・温泉旅館ガイド｜口コミ件数TOP10・エリア別の選び方",
    toyama: "富山県の人気ホテル・温泉旅館ガイド｜口コミ件数TOP10・エリア別の選び方",
    ishikawa: "石川県の人気ホテル・温泉旅館ガイド｜口コミ件数TOP10・エリア別の選び方",
    fukui: "福井県の人気ホテル・温泉旅館ガイド｜口コミ件数TOP10・エリア別の選び方",
    yamanashi: "山梨県の人気ホテル・温泉旅館ガイド｜口コミ件数TOP10・エリア別の選び方",
    shizuoka: "静岡県の人気ホテル・温泉旅館ガイド｜口コミ件数TOP10・エリア別の選び方",
    aichi: "愛知県の人気ホテル・温泉旅館ガイド｜口コミ件数TOP10・エリア別の選び方",
    osaka: "大阪府の人気ホテル・温泉旅館ガイド｜口コミ件数TOP10・エリア別の選び方",
    nara: "奈良県の人気ホテル・温泉旅館ガイド｜口コミ件数TOP10・エリア別の選び方",
    tottori: "鳥取県の人気ホテル・温泉旅館ガイド｜口コミ件数TOP10・エリア別の選び方",
    shimane: "島根県の人気ホテル・温泉旅館ガイド｜口コミ件数TOP10・エリア別の選び方",
    okayama: "岡山県の人気ホテル・温泉旅館ガイド｜口コミ件数TOP10・エリア別の選び方",
    tokushima: "徳島県の人気ホテル・温泉旅館ガイド｜口コミ件数TOP10・エリア別の選び方",
    kagawa: "香川県の人気ホテル・温泉旅館ガイド｜口コミ件数TOP10・エリア別の選び方",
    kochi: "高知県の人気ホテル・温泉旅館ガイド｜口コミ件数TOP10・エリア別の選び方",
    saga: "佐賀県の人気ホテル・温泉旅館ガイド｜口コミ件数TOP10・エリア別の選び方",
    kumamoto: "熊本県の人気ホテル・温泉旅館ガイド｜口コミ件数TOP10・エリア別の選び方",
    oita: "大分県の人気ホテル・温泉旅館ガイド｜口コミ件数TOP10・エリア別の選び方",
    miyazaki: "宮崎県の人気ホテル・温泉旅館ガイド｜口コミ件数TOP10・エリア別の選び方",
    okinawa: "沖縄県の人気ホテル・温泉旅館ガイド｜口コミ件数TOP10・エリア別の選び方",
  };

  return {
    title: TITLE_OVERRIDES[pref] ?? `【${cleanName}観光名所＆名物】${spotHook}・人気温泉ホテルガイド`,
    description: `「${prefInfo.name}で有名なものは何？」${spotHook}などの王道名所や名物グルメ（${gourmetHook}）、定番お土産（${souvenirHook}）、人気温泉宿・ホテルまで網羅！2026年秋冬の紅葉・冬味覚・年末年始旅行ガイド。`,
    keywords: [
      prefInfo.name,
      `${prefInfo.name} 有名なもの`,
      `${cleanName} 有名なもの`,
      `${cleanName} 名物`,
      `${prefInfo.name} 観光`,
      `${cleanName} 観光`,
      `${prefInfo.name} 温泉 おすすめ`,
      `${cleanName} ホテル おすすめ`,
      `${prefInfo.name} お土産 定番 日持ち`,
      `${prefInfo.name} 日本酒 おすすめ`,
      ...spotNames,
      ...(prefInfo.gourmet || []),
      subAreaNames,
      "観光ガイド", "絶景カフェ", "トレンドお土産", "地酒日本酒", "温泉宿", "ホテル予約", "楽天トラベル"
    ].join(", "),
    alternates: {
      canonical: `${baseUrl}/prefectures/${prefInfo.slug}/`,
    },
    openGraph: {
      type: "website",
      title: `【${cleanName}の有名なもの＆観光名所】${spotHook}・${gourmetHook}・人気温泉ホテル完全ガイド`,
      description: prefInfo.description,
      url: `${baseUrl}/prefectures/${prefInfo.slug}/`,
      siteName: "日本全国・旅宿クラウド",
      images: prefInfo.bannerImage ? [{ url: prefInfo.bannerImage, alt: prefInfo.name }] : [],
    },
  };
}

// 実際にローカルディスクに存在する全記事を取得
function loadAllPosts(): Post[] {
  try {
    const dataPath = path.join(process.cwd(), "public", "data", "posts.json");
    if (fs.existsSync(dataPath)) {
      const fileContents = fs.readFileSync(dataPath, "utf8");
      return JSON.parse(fileContents);
    }
  } catch (e) {
    console.error("Failed to load posts in prefecture detail page:", e);
  }
  return [];
}

// 特定のpostIdから実在するPostを安全にロード
function loadSinglePost(postId: string): Post | undefined {
  try {
    const postPath = path.join(process.cwd(), "src", "data", "posts", `${postId}.json`);
    if (fs.existsSync(postPath)) {
      const content = fs.readFileSync(postPath, "utf-8");
      return JSON.parse(content);
    }
  } catch (e) {
    console.error(`Failed to load single post ${postId}:`, e);
  }
  return undefined;
}

function loadSubAreaRakutenHotels(): Record<string, any[]> {
  try {
    const p1 = path.join(process.cwd(), "src", "data", "subareas_rakuten_hotels.json");
    if (fs.existsSync(p1)) {
      return JSON.parse(fs.readFileSync(p1, "utf8"));
    }
  } catch (e) {
    console.error("Failed to load subarea rakuten hotels:", e);
  }
  return {};
}

const subAreaRakutenData = loadSubAreaRakutenHotels();

// ミクロエリアに対して、公式最新データまたは実在Postオブジェクトを厳選抽出する関数
function getRealPostsForSubArea(subArea: SubAreaInfo, allPosts: Post[], prefName: string, prefSlug: string): any[] {
  const result: any[] = [];
  const safePrefName = prefName || "";
  const cleanPref = safePrefName.replace(/(県|府|東京都)$/, "");

  // 1. 公式最新データから最優先で取得（公式ホテルデータ）
  const directKey = `${prefSlug}_${subArea.slug}`;
  if (subAreaRakutenData[directKey] && subAreaRakutenData[directKey].length > 0) {
    for (const h of subAreaRakutenData[directKey]) {
      result.push({
        id: `rakuten-${h.hotelNo}`,
        hotel_name: h.hotelName,
        image: h.hotelImageUrl,
        price: h.hotelMinCharge,
        rating: h.reviewAverage,
        area: subArea.areaName,
        prefecture: safePrefName,
        affiliate_url: h.affiliateUrl,
        hotelSpecial: h.hotelSpecial || h.access,
        isDirectRakuten: true
      });
      if (result.length >= 3) return result;
    }
  }

  // 2. subAreaHotelsのpostIdから実在ポストを取得
  if (subArea.subAreaHotels) {
    for (const item of subArea.subAreaHotels) {
      if (item.postId) {
        const post = loadSinglePost(item.postId);
        if (post && !result.some(r => r.id === post.id)) {
          result.push(post);
        }
      }
    }
  }

  // 3. 3件に満たない場合、該当都道府県内の実在ポストからキーワードマッチ
  if (result.length < 3) {
    const prefPosts = allPosts.filter(p => {
      if (!p.prefecture) return false;
      return p.prefecture === safePrefName || p.prefecture.replace(/(県|府|東京都)$/, "") === cleanPref;
    });

    const matched = prefPosts.filter(post => {
      const textToSearch = (post.title + " " + post.hotel_name + " " + post.area + " " + post.review).toLowerCase();
      return subArea.keywords.some(kw => textToSearch.includes(kw.toLowerCase()));
    });

    for (const p of matched) {
      if (!result.some(r => r.id === p.id)) {
        result.push(p);
        if (result.length >= 3) break;
      }
    }
  }

  return result.slice(0, 3);
}

export default async function PrefectureDetailPage({ params }: { params: Promise<{ pref: string }> }) {
  const { pref } = await params;
  const prefInfo = getPrefectureBySlug(pref);

  if (!prefInfo) {
    notFound();
  }

  const allPosts = loadAllPosts();
  const safePrefName = prefInfo.name || "";
  const cleanPref = safePrefName.replace(/(県|府|東京都)$/, "");
  const allPrefPosts = allPosts.filter(
    (p) => p.prefecture && (p.prefecture === safePrefName || p.prefecture.replace(/(県|府|東京都)$/, "") === cleanPref)
  );

  const baseUrl = process.env.NEXT_PUBLIC_BASE_URL || 'https://croud-travel.pages.dev';

  // JSON-LD Breadcrumb
  const jsonLdBreadcrumb = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    "itemListElement": [
      { "@type": "ListItem", "position": 1, "name": "ホーム", "item": `${baseUrl}/` },
      { "@type": "ListItem", "position": 2, "name": "47都道府県一覧", "item": `${baseUrl}/prefectures/` },
      { "@type": "ListItem", "position": 3, "name": `${prefInfo.name}観光ハブ`, "item": `${baseUrl}/prefectures/${prefInfo.slug}/` }
    ]
  };

  // JSON-LD ItemList（都道府県内の高評価おすすめ宿・特集ランキング）
  const topPrefPostsForSchema = [...allPrefPosts]
    .sort((a, b) => (Number(b.rating) || 0) - (Number(a.rating) || 0))
    .slice(0, 10);

  const jsonLdItemList = topPrefPostsForSchema.length > 0 ? {
    "@context": "https://schema.org",
    "@type": "ItemList",
    "name": `${prefInfo.name}で今泊まるべきおすすめ温泉旅館・人気ホテル厳選ランキング`,
    "description": `${prefInfo.name}の観光名所・ご当地グルメ・温泉旅行の拠点として高評価を得ている厳選宿リスト`,
    "numberOfItems": topPrefPostsForSchema.length,
    "itemListElement": topPrefPostsForSchema.map((p, idx) => ({
      "@type": "ListItem",
      "position": idx + 1,
      "name": p.hotel_name || p.title,
      "url": `${baseUrl}/posts/${p.id}/`,
      ...(p.image ? { "image": p.image } : {})
    }))
  } : null;

  // 固有FAQの読み込み
  const faqPath = path.join(process.cwd(), 'src', 'data', 'faqs', `${prefInfo.slug}.json`);
  let faqList: any[] = [];
  try {
    if (fs.existsSync(faqPath)) {
      faqList = JSON.parse(fs.readFileSync(faqPath, 'utf8'));
    }
  } catch (err) {
    console.error('Error reading FAQ for', prefInfo.slug, err);
  }

  // JSON-LD FAQ
  const jsonLdFaq = faqList.length > 0 ? {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "mainEntity": faqList.map((item: any) => ({
      "@type": "Question",
      "name": item.q,
      "acceptedAnswer": {
        "@type": "Answer",
        "text": item.a
      }
    }))
  } : null;

  return (
    <div id="top" className="space-y-12 max-w-5xl mx-auto">
      {/* 構造化データ */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLdBreadcrumb) }}
      />
      {jsonLdItemList && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLdItemList) }}
        />
      )}
      ,{jsonLdFaq && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLdFaq) }}
        />
      )}

      ,{/* パンくずナビ */}
      <nav aria-label="Breadcrumb" className="text-xs font-bold text-teal-900/60 flex items-center gap-2">
        <Link href="/" className="hover:text-teal-800 transition">ホーム</Link>
        <span>/</span>
        <Link href="/prefectures/" className="hover:text-teal-800 transition">都道府県一覧</Link>
        <span>/</span>
        <span className="text-emerald-950 font-bold">{prefInfo.name} 観光ガイド</span>
      </nav>

      {/* 都道府県 ヒーローパネル */}
      <section className="relative rounded-3xl overflow-hidden bg-gradient-to-r from-teal-950 via-emerald-900 to-amber-950 p-8 md:p-12 text-white shadow-xl space-y-6">
        <div className="flex flex-wrap items-center gap-3">
          <span className="text-[10px] font-extrabold tracking-widest bg-amber-400 text-teal-950 px-3.5 py-1 rounded-full uppercase shadow">
            {prefInfo.region}エリア 🗺️
          </span>
          <span className="text-xs font-bold text-amber-200 bg-white/10 px-3 py-1 rounded-full border border-white/20">
            全 {prefInfo.subAreas.length} エリア完全網羅
          </span>
          <span className="text-xs font-bold text-emerald-200 bg-white/10 px-3 py-1 rounded-full border border-white/20">
            厳選宿数: {allPrefPosts.length}件
          </span>
        </div>

        <h1 className="text-3xl md:text-5xl font-black font-journal-serif leading-tight text-white">「{prefInfo.name}」有名な場所・名物ご当地グルメ（有名なもの）・おすすめ絶景宿 厳選ガイド</h1>
        <div className="my-2 flex items-center gap-2">
          <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded text-[11px] font-bold bg-stone-100 text-stone-600 border border-stone-200">
            <span>PR</span>
            <span>※本記事にはプロモーション（広告）が含まれています。</span>
          </span>
          <span className="text-xs text-stone-500 font-bold ml-2">最終更新日: {(() => { const d = (prefInfo.lastUpdated || "2026-11-30").split("-"); return `${d[0]}年${Number(d[1])}月${Number(d[2])}日`; })()}</span>
        </div>

        <p className="text-emerald-100/90 text-xs md:text-sm max-w-3xl leading-relaxed font-medium">
          {prefInfo.description}
        </p>

        {/* 著名なハイライト＆ご当地グルメ */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-4 border-t border-white/10 text-xs">
          <div className="space-y-1.5">
            <span className="text-[10px] font-extrabold text-amber-300 uppercase tracking-widest block">
              📍 【{prefInfo.name}】有名な場所・代表的絶景観光スポット
            </span>
            <div className="flex flex-wrap gap-1.5">
              {prefInfo.highlights.map((h) => (
                <span key={h} className="bg-white/10 border border-white/20 px-3 py-1 rounded-full text-white font-bold text-[11px]">
                  {h}
                </span>
              ))}
            </div>
          </div>

          <div className="space-y-1.5">
            <span className="text-[10px] font-extrabold text-amber-300 uppercase tracking-widest block">
              🍱 【{prefInfo.name}】有名なもの・名物ご当地グルメ＆特産品
            </span>
            <div className="flex flex-wrap gap-1.5">
              {prefInfo.gourmet.map((g) => (
                <span key={g} className="bg-amber-500/20 border border-amber-500/30 px-3 py-1 rounded-full text-amber-200 font-bold text-[11px]">
                  {g}
                </span>
              ))}
            </div>
          </div>
        </div>
      </section>

      {PREFECTURE_PROPER_NOUN_GUIDES[prefInfo.slug] && (() => {
        const pn = PREFECTURE_PROPER_NOUN_GUIDES[prefInfo.slug];
        return (
          <section className="my-10 p-6 md:p-8 rounded-3xl bg-white border border-stone-200 shadow-sm space-y-6">
            <div>
              <h2 className="text-xl md:text-2xl font-black font-journal-serif text-emerald-950 border-b border-emerald-100 pb-3 mb-4">
                {pn.h2_1}
              </h2>
              <p className="text-sm text-stone-700 leading-relaxed mb-6">{pn.intro}</p>
              <div className="overflow-x-auto border border-stone-200 rounded-xl">
                <table className="w-full text-left border-collapse text-xs md:text-sm">
                  <thead>
                    <tr className="bg-stone-100 border-b border-stone-200 text-stone-700">
                      <th className="p-3 font-bold">宿泊施設名</th>
                      <th className="p-3 font-bold">最安料金目安</th>
                      <th className="p-3 font-bold">口コミ評価・件数</th>
                      <th className="p-3 font-bold">最寄り駅</th>
                    </tr>
                  </thead>
                  <tbody>
                    {pn.hotels.map((h) => (
                      <tr key={h.hotelNo} className="border-b border-stone-100 hover:bg-stone-50/60">
                        <td className="p-3 font-bold text-teal-800">
                          <a href={h.url} target="_blank" rel="sponsored noopener noreferrer" className="underline hover:text-teal-600">
                            {h.hotelName}
                          </a>
                        </td>
                        <td className="p-3 font-bold text-amber-700 whitespace-nowrap">
                          {h.hotelMinCharge ? `¥${h.hotelMinCharge.toLocaleString()}〜` : "プラン参照"}
                        </td>
                        <td className="p-3 text-stone-700 whitespace-nowrap">
                          {h.reviewAverage ? `★${h.reviewAverage} (${h.reviewCount ?? 0}件)` : "集計中"}
                        </td>
                        <td className="p-3 text-stone-600">{h.nearestStation || "公式サイト確認"}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
            <div className="pt-2">
              <h2 className="text-lg md:text-xl font-black font-journal-serif text-emerald-950 mb-3">
                {pn.h2_2}
              </h2>
              <p className="text-sm text-stone-700 leading-relaxed bg-stone-50 p-4 rounded-xl border border-stone-200/70">
                {pn.qa}
              </p>
            </div>
          </section>
        );
      })()}

      <ShareButtons
        url={`https://croud-travel.pages.dev/prefectures/${prefInfo.slug}/`}
        title={`【${prefInfo.name}】観光名所・ご当地グルメ・お土産・厳選温泉宿ガイド`}
      />

      {/* 🎁 楽天トラベル公式 5と0のつく日＆ふるさと納税限定クーポン特大バナー */}
      <SpecialCouponBanner />

      {/* 📝 東京ページ限定 編集層（選び方＋実データTOP10） */}
      {prefInfo.slug === "tokyo" && (
        <section className="bg-white border border-slate-200 rounded-3xl p-6 md:p-8 shadow-xs space-y-8">
          <div className="space-y-2 border-b border-slate-100 pb-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="text-[11px] font-black uppercase tracking-wider text-emerald-800 bg-emerald-50 px-2.5 py-1 rounded inline-block">
                TOKYO HOTEL SELECTION GUIDE
              </span>
              <span className="text-xs font-bold text-slate-500">2026年12月7日更新</span>
            </div>
            <h2 className="text-xl md:text-2xl font-black text-slate-900">
              東京で失敗しない宿の選び方（エリア別・目的別の向き不向き）
            </h2>
            <p className="text-sm text-slate-600 leading-relaxed">
              東京の宿泊施設はエリアごとに街の雰囲気や交通の便が大きく異なります。出張・観光・記念日など、旅の目的に合わせて拠点を選ぶのが満足度を高める近道です。
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200 space-y-2">
              <h3 className="font-bold text-slate-900 text-sm md:text-base">① 東京駅・銀座・浜松町エリア</h3>
              <p className="text-xs text-slate-600 leading-relaxed">
                新幹線や羽田空港からのアクセスに優れ、ビジネス出張や荷物の多い旅行に向いています。落ち着いた雰囲気のホテルが多く、銀座での食事や皇居周辺の散策にも便利です。
              </p>
            </div>
            <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200 space-y-2">
              <h3 className="font-bold text-slate-900 text-sm md:text-base">② 新宿・渋谷・都心副都心エリア</h3>
              <p className="text-xs text-slate-600 leading-relaxed">
                JR・私鉄・地下鉄が集中し、都内各所への移動やショッピング、グルメ重視の観光に最適です。駅直結や駅徒歩圏内のホテルを選べば、雨の日や深夜の移動も快適です。
              </p>
            </div>
            <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200 space-y-2">
              <h3 className="font-bold text-slate-900 text-sm md:text-base">③ お台場・有明・浅草エリア</h3>
              <p className="text-xs text-slate-600 leading-relaxed">
                高層階からの夜景やイベント会場（東京ビッグサイト等）へのアクセスを重視するなら湾岸エリア、下町情緒や和の雰囲気を楽しみたいなら浅草エリアが適しています。
              </p>
            </div>
          </div>

          <div className="space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 pb-2">
              <h3 className="text-lg md:text-xl font-black text-slate-900">
                東京都内の人気ホテル 口コミ件数TOP10（2026年12月7日更新）
              </h3>
              <span className="text-xs text-slate-500">※東京都所在・評価ありの楽天トラベル実データより集計</span>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-xs md:text-sm text-left border-collapse border border-slate-200 min-w-[640px]">
                <thead>
                  <tr className="bg-slate-100 text-slate-800 font-bold">
                    <th className="border border-slate-200 p-3 w-14 text-center">順位</th>
                    <th className="border border-slate-200 p-3">ホテル名・所在地</th>
                    <th className="border border-slate-200 p-3 w-28">主な特徴</th>
                    <th className="border border-slate-200 p-3 w-24 text-center">評価</th>
                    <th className="border border-slate-200 p-3 w-28 text-right">口コミ件数</th>
                    <th className="border border-slate-200 p-3 w-28 text-right">料金目安</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  <tr>
                    <td className="border border-slate-200 p-3 text-center font-black text-emerald-800">1位</td>
                    <td className="border border-slate-200 p-3"><span className="font-bold text-slate-900">東京ベイ有明ワシントンホテル</span><br/><span className="text-[11px] text-slate-500">東京都江東区有明3-7-11</span></td>
                    <td className="border border-slate-200 p-3 text-xs text-slate-600">湾岸・夜景</td>
                    <td className="border border-slate-200 p-3 text-center font-bold text-amber-700">★4.22</td>
                    <td className="border border-slate-200 p-3 text-right font-mono">11,708件</td>
                    <td className="border border-slate-200 p-3 text-right font-mono">¥4,750〜</td>
                  </tr>
                  <tr className="bg-slate-50/50">
                    <td className="border border-slate-200 p-3 text-center font-black text-emerald-800">2位</td>
                    <td className="border border-slate-200 p-3"><span className="font-bold text-slate-900">ホテルイースト２１東京（オークラホテルズ＆リゾーツ）</span><br/><span className="text-[11px] text-slate-500">東京都江東区東陽6-3-3</span></td>
                    <td className="border border-slate-200 p-3 text-xs text-slate-600">高層階・夜景</td>
                    <td className="border border-slate-200 p-3 text-center font-bold text-amber-700">★4.42</td>
                    <td className="border border-slate-200 p-3 text-right font-mono">4,943件</td>
                    <td className="border border-slate-200 p-3 text-right font-mono">¥5,088〜</td>
                  </tr>
                  <tr>
                    <td className="border border-slate-200 p-3 text-center font-black text-emerald-800">3位</td>
                    <td className="border border-slate-200 p-3"><span className="font-bold text-slate-900">高濃度炭酸泉 八重桜の湯 スーパーホテルPremier東京駅八重洲中央口</span><br/><span className="text-[11px] text-slate-500">東京都中央区八重洲2-2-7</span></td>
                    <td className="border border-slate-200 p-3 text-xs text-slate-600">東京駅・大浴場</td>
                    <td className="border border-slate-200 p-3 text-center font-bold text-amber-700">★4.45</td>
                    <td className="border border-slate-200 p-3 text-right font-mono">4,176件</td>
                    <td className="border border-slate-200 p-3 text-right font-mono">¥9,230〜</td>
                  </tr>
                  <tr className="bg-slate-50/50">
                    <td className="border border-slate-200 p-3 text-center font-bold text-slate-700">4位</td>
                    <td className="border border-slate-200 p-3"><span className="font-bold text-slate-900">ＪＲ東日本ホテルメッツ渋谷</span><br/><span className="text-[11px] text-slate-500">東京都渋谷区渋谷3-29-17</span></td>
                    <td className="border border-slate-200 p-3 text-xs text-slate-600">渋谷駅・観光拠点</td>
                    <td className="border border-slate-200 p-3 text-center font-bold text-amber-700">★4.34</td>
                    <td className="border border-slate-200 p-3 text-right font-mono">3,812件</td>
                    <td className="border border-slate-200 p-3 text-right font-mono">¥7,700〜</td>
                  </tr>
                  <tr>
                    <td className="border border-slate-200 p-3 text-center font-bold text-slate-700">5位</td>
                    <td className="border border-slate-200 p-3"><span className="font-bold text-slate-900">渋谷エクセルホテル東急</span><br/><span className="text-[11px] text-slate-500">東京都渋谷区道玄坂1-12-2（渋谷マークシティ内）</span></td>
                    <td className="border border-slate-200 p-3 text-xs text-slate-600">渋谷直結・眺望</td>
                    <td className="border border-slate-200 p-3 text-center font-bold text-amber-700">★4.26</td>
                    <td className="border border-slate-200 p-3 text-right font-mono">1,684件</td>
                    <td className="border border-slate-200 p-3 text-right font-mono">¥16,640〜</td>
                  </tr>
                  <tr className="bg-slate-50/50">
                    <td className="border border-slate-200 p-3 text-center font-bold text-slate-700">6位</td>
                    <td className="border border-slate-200 p-3"><span className="font-bold text-slate-900">渋谷東急ＲＥＩホテル</span><br/><span className="text-[11px] text-slate-500">東京都渋谷区渋谷1-24-10</span></td>
                    <td className="border border-slate-200 p-3 text-xs text-slate-600">渋谷・ビジネス</td>
                    <td className="border border-slate-200 p-3 text-center font-bold text-amber-700">★4.07</td>
                    <td className="border border-slate-200 p-3 text-right font-mono">1,396件</td>
                    <td className="border border-slate-200 p-3 text-right font-mono">¥11,300〜</td>
                  </tr>
                  <tr>
                    <td className="border border-slate-200 p-3 text-center font-bold text-slate-700">7位</td>
                    <td className="border border-slate-200 p-3"><span className="font-bold text-slate-900">変なホテル東京 浜松町</span><br/><span className="text-[11px] text-slate-500">東京都港区浜松町1-24-11</span></td>
                    <td className="border border-slate-200 p-3 text-xs text-slate-600">浜松町・空港アクセス</td>
                    <td className="border border-slate-200 p-3 text-center font-bold text-amber-700">★4.07</td>
                    <td className="border border-slate-200 p-3 text-right font-mono">1,222件</td>
                    <td className="border border-slate-200 p-3 text-right font-mono">¥4,880〜</td>
                  </tr>
                  <tr className="bg-slate-50/50">
                    <td className="border border-slate-200 p-3 text-center font-bold text-slate-700">8位</td>
                    <td className="border border-slate-200 p-3"><span className="font-bold text-slate-900">変なホテルプレミア東京 浅草田原町</span><br/><span className="text-[11px] text-slate-500">東京都台東区寿3-19-8</span></td>
                    <td className="border border-slate-200 p-3 text-xs text-slate-600">浅草・観光拠点</td>
                    <td className="border border-slate-200 p-3 text-center font-bold text-amber-700">★4.32</td>
                    <td className="border border-slate-200 p-3 text-right font-mono">564件</td>
                    <td className="border border-slate-200 p-3 text-right font-mono">¥4,920〜</td>
                  </tr>
                  <tr>
                    <td className="border border-slate-200 p-3 text-center font-bold text-slate-700">9位</td>
                    <td className="border border-slate-200 p-3"><span className="font-bold text-slate-900">ホテルリソル秋葉原</span><br/><span className="text-[11px] text-slate-500">東京都千代田区神田須田町2-25-12</span></td>
                    <td className="border border-slate-200 p-3 text-xs text-slate-600">秋葉原・東京駅圏</td>
                    <td className="border border-slate-200 p-3 text-center font-bold text-amber-700">★4.41</td>
                    <td className="border border-slate-200 p-3 text-right font-mono">369件</td>
                    <td className="border border-slate-200 p-3 text-right font-mono">¥7,300〜</td>
                  </tr>
                  <tr className="bg-slate-50/50">
                    <td className="border border-slate-200 p-3 text-center font-bold text-slate-700">10位</td>
                    <td className="border border-slate-200 p-3"><span className="font-bold text-slate-900">ＴＨＥ ＧＡＴＥ ＨＯＴＥＬ（ザ・ゲートホテル）東京 by HULIC</span><br/><span className="text-[11px] text-slate-500">東京都千代田区有楽町2-2-3</span></td>
                    <td className="border border-slate-200 p-3 text-xs text-slate-600">有楽町・銀座</td>
                    <td className="border border-slate-200 p-3 text-center font-bold text-amber-700">★3.63</td>
                    <td className="border border-slate-200 p-3 text-right font-mono">325件</td>
                    <td className="border border-slate-200 p-3 text-right font-mono">¥19,998〜</td>
                  </tr>
                </tbody>
              </table>
            </div>
            <p className="text-[11px] text-slate-500">
              ※上記は2026年12月7日更新時点の楽天トラベル登録データ（東京都所在・評価および口コミ件数あり）に基づく集計です。料金は1名あたりの目安であり、宿泊日やプランにより変動します。
            </p>
          </div>
        </section>
      )}



      {/* 🏆 ファーストビュー直下：楽天トラベル公式データによる都道府県トップ3名宿＆3大特集ピラー導線 */}
      ,{prefInfo.subAreas && prefInfo.subAreas.length > 0 && (() => {
        const topHeroes = getRealPostsForSubArea(prefInfo.subAreas[0], allPosts, prefInfo.name, prefInfo.slug);
        if (!topHeroes || topHeroes.length === 0) return null;
        return (
          <section className="bg-gradient-to-br from-amber-50/90 via-white to-orange-50/60 border-2 border-amber-300/70 rounded-3xl p-6 md:p-8 shadow-md space-y-6">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-3 border-b border-amber-200 pb-4">
              <div className="space-y-1">
                <span className="inline-block text-[10px] font-black text-white bg-gradient-to-r from-red-600 to-amber-600 px-3 py-0.5 rounded-full uppercase tracking-widest shadow-2xs">
                  🔥 2026年10月〜2027年1月（紅葉・冬味覚・年末年始）予約人気トップ3
                </span>
                <h2 className="text-xl md:text-2xl font-black font-journal-serif text-stone-900">{prefInfo.name}で今泊まるべき高評価ホテル・温泉旅館ベスト3</h2>
                <p className="text-xs text-stone-600 font-medium">
                  宿泊施設データのクチコミ評価・宿泊満足度データから、{prefInfo.name}観光の拠点に間違いのない名宿を厳選しました。
                </p>
              </div>
              <div className="flex flex-wrap gap-2">
                <Link
                  href={`/posts/${prefInfo.slug}-onsen-ranking-hotels-guide/`}
                  className="text-xs font-black text-amber-950 bg-amber-200/80 hover:bg-amber-300 px-3.5 py-2 rounded-xl transition shadow-2xs"
                >
                  ♨️ {cleanPref}の温泉ランキング10選 →
                </Link>
                <Link
                  href={prefInfo.slug === "ishikawa" ? "/kanazawa/" : `/posts/${prefInfo.slug}-hotels-selection-guide/`}
                  className="text-xs font-black text-teal-950 bg-teal-100 hover:bg-teal-200 px-3.5 py-2 rounded-xl transition shadow-2xs"
                >
                  🏨 {cleanPref}の厳選名宿10選 →
                </Link>
                <Link
                  href={`/posts/${prefInfo.slug}-famous-things-gourmet-spots-guide/`}
                  className="text-xs font-black text-rose-950 bg-rose-100 hover:bg-rose-200 px-3.5 py-2 rounded-xl transition shadow-2xs"
                >
                  🍱 {cleanPref}の有名なもの・名物 →
                </Link>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
              {topHeroes.map((h, i) => (
                <div
                  key={h.id || i}
                  className="bg-white rounded-2xl border border-amber-200/80 shadow-sm hover:shadow-md transition overflow-hidden flex flex-col justify-between"
                >
                  <div>
                    <div className="aspect-video relative overflow-hidden bg-stone-100">
                      {h.image && (
                        <img
                          src={h.image}
                          alt={`${h.hotel_name}（${h.area || prefInfo.name}）`}
                          width={600}
                          height={338}
                          className="w-full h-full object-cover"
                          loading="eager" fetchPriority="high"
                          decoding="async"
                        />
                      )}
                      <span className="absolute top-2 left-2 text-[10px] font-black bg-gradient-to-r from-amber-600 to-orange-600 text-white px-2.5 py-0.5 rounded-full shadow">
                        人気 第{i + 1}位
                      </span>
                      {h.price && (
                        <span className="absolute bottom-2 right-2 text-[10px] font-black bg-stone-950/90 text-amber-300 px-2.5 py-0.5 rounded-md">
                          目安 {Number.isFinite(Number(h.price)) && Number(h.price) > 0 ? (Number.isFinite(Number(h.price)) && Number(h.price) > 0 ? `¥${Number(h.price).toLocaleString()}〜` : "料金は要確認") : "料金は要確認"}
                        </span>
                      )}
                    </div>
                    <div className="p-4 space-y-1.5">
                      <div className="flex items-center justify-between text-[11px] font-bold">
                        <span className="text-stone-500">{h.area || prefInfo.name}</span>
                        {h.rating && (
                          <span className="text-amber-600 font-black">⭐ {h.rating}</span>
                        )}
                      </div>
                      <h3 className="text-sm font-black text-stone-900 leading-snug">{h.hotel_name}</h3>
                      {h.hotelSpecial && (
                        <p className="text-[11px] text-stone-600 leading-relaxed">
                          {h.hotelSpecial}
                        </p>
                      )}
                    </div>
                  </div>
                  <div className="p-4 pt-0">
                    <a
                      href={h.affiliate_url}
                      target="_blank"
                      rel="sponsored noopener noreferrer"
                      className="block w-full text-center py-2.5 text-xs font-black text-white bg-gradient-to-r from-red-600 to-amber-600 hover:opacity-95 rounded-xl shadow transition"
                    >
                      楽天トラベルで空室・プランを見る ≫
                    </a>
                  </div>
                </div>
              ))}
            </div>
          </section>
        );
      })()}

      ,{/* 目次アンカーナビゲーション */}
      <section className="bg-white border border-emerald-950/10 rounded-2xl p-6 shadow-sm space-y-4">
        <h2 className="text-xs font-extrabold text-teal-900/60 uppercase tracking-widest flex items-center gap-1.5"><span>目的のエリア・特集へ即座にスキップ</span></h2>
        
        {/* 特設ハブページへのダイレクトリンク */}
        ,{(() => {
          const hubLinks: Record<string, { title: string; desc: string; href: string; badge: string }> = {
            kyoto: { title: "京都旅行 厳選ガイド：1泊2日・2泊3日モデルコース＆おすすめホテル・温泉旅館", desc: "カップル・子連れ・女子旅・穴場・雨の日・夜観光・京都駅ホテル選びまで完全網羅", href: "/kyoto/", badge: "特集 🍁" },
            okinawa: { title: "沖縄旅行 厳選ガイド：2泊3日・3泊4日モデルコース＆ビーチリゾートホテル", desc: "那覇国際通り・恩納村・美ら海水族館・子連れプール付き宿・レンタカー情報完全網羅", href: "/okinawa/", badge: "特集 🌺" },
            hokkaido: { title: "北海道旅行 厳選ガイド：2泊3日・3泊4日モデルコース＆札幌・函館朝食・温泉宿", desc: "札幌・小樽・函館・富良野広域ルート・絶品海鮮バイキング・登別定山渓温泉完全網羅", href: "/hokkaido/", badge: "特集 🏔️" },
            tokyo: { title: "東京観光 厳選ガイド：1泊2日・2泊3日モデルコース＆夜景・朝食ビュッフェ宿", desc: "東京駅・新宿・渋谷・浅草・銀座・お台場・高層階夜景ホテル選び完全網羅", href: "/tokyo/", badge: "特集 🗼" },
            osaka: { title: "大阪観光 厳選ガイド：1泊2日・2泊3日モデルコース＆梅田・なんば・USJ宿", desc: "道頓堀グルメ食べ歩き・USJ周辺オフィシャルホテル・駅チカ人気宿完全網羅", href: "/osaka/", badge: "特集 🐙" },
            fukuoka: { title: "福岡・博多旅行 厳選ガイド：1泊2日・2泊3日モデルコース＆博多駅直結宿", desc: "中洲屋台・もつ鍋・太宰府糸島・明太子朝食バイキング・温泉旅館完全網羅", href: "/fukuoka/", badge: "特集 🍜" },
            kanagawa: { title: "箱根温泉 厳選ガイド：1泊2日王道モデルコース＆客室露天風呂・記念日宿", desc: "箱根湯本駅チカ・強羅・芦ノ湖絶景リゾート・カップル向け極上温泉宿完全網羅", href: "/hakone/", badge: "特集 ♨️" },
            ishikawa: { title: "金沢・能登旅行 厳選ガイド：モデルコース＆海鮮グルメ・おすすめ宿", desc: "兼六園・ひがし茶屋街・近江町市場・のどぐろ・和倉温泉・露天風呂宿完全網羅", href: "/kanazawa/", badge: "特集 🌸" },
          };
          const currentHub = hubLinks[prefInfo.slug];
          if (!currentHub) return null;
          return (
            <div className="p-4 rounded-2xl bg-gradient-to-r from-stone-900 via-rose-950 to-amber-950 text-white flex flex-col sm:flex-row items-center justify-between gap-3 shadow-md border border-white/10">
              <div className="space-y-1 text-center sm:text-left">
                <span className="text-[10px] font-extrabold text-amber-300 bg-white/10 px-2.5 py-0.5 rounded-full border border-white/20">
                  {currentHub.badge}
                </span>
                <h3 className="text-sm md:text-base font-black font-journal-serif text-white">{currentHub.title}</h3>
                <p className="text-xs text-amber-100/80">
                  {currentHub.desc}
                </p>
              </div>
              <Link
                href={currentHub.href}
                className="px-6 py-2.5 text-xs font-black text-stone-950 bg-gradient-to-r from-amber-400 to-amber-300 hover:from-amber-300 hover:to-amber-200 rounded-xl shadow whitespace-nowrap transition"
              >
                特設ハブガイドを見る →
              </Link>
            </div>
          );
        })()}

        {prefInfo.slug === "okinawa" && (
          <div className="flex flex-wrap gap-2 pt-1">
            <a
              href="#naha-guide"
              className="px-3 py-1.5 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-950 text-xs font-bold hover:bg-emerald-100 transition"
            >
              🌺 那覇・国際通り 徹底観光ガイドへ ↓
            </a>
          </div>
        )}

        ,{/* 先行3県：観光地単位のジャンプリンク */}
        {(() => {
          const pilotJumpSpots: Record<string, { name: string; id: string }[]> = {
            tokyo: [
              { name: "浅草寺・雷門", id: "sensoji-kaminarimon" },
              { name: "東京タワー", id: "tokyo-tower" },
              { name: "東京スカイツリー", id: "tokyo-skytree" },
              { name: "明治神宮", id: "meiji-jingu" },
            ],
            kyoto: [
              { name: "清水寺", id: "kiyomizu-dera" },
              { name: "金閣寺（鹿苑寺）", id: "kinkaku-ji" },
              { name: "伏見稲荷大社", id: "fushimi-inari" },
              { name: "嵐山 竹林の小径", id: "arashiyama-bamboo-grove" },
              { name: "天橋立", id: "amanohashidate" },
            ],
            hokkaido: [
              { name: "函館山（夜景）", id: "mount-hakodate" },
              { name: "富良野 ファーム富田", id: "farm-tomita" },
              { name: "小樽運河", id: "otaru-canal" },
              { name: "旭川市旭山動物園", id: "asahiyama-zoo" },
              { name: "知床国立公園", id: "shiretoko-national-park" },
            ],
            osaka: [
              { name: "大阪城公園（大阪城天守閣）", id: "osaka-castle" },
              { name: "道頓堀・グリコサイン", id: "dotonbori-glico" },
              { name: "ユニバーサル・スタジオ・ジャパン（USJ）", id: "universal-studios-japan" },
              { name: "通天閣・新世界", id: "tsutenkaku-shinsekai" },
            ],
            okinawa: [
              { name: "沖縄美ら海水族館", id: "churaumi-aquarium" },
              { name: "首里城公園", id: "shurijo-castle" },
              { name: "古宇利島（古宇利大橋）", id: "kouri-island" },
              { name: "万座毛（まんざも）", id: "manzamo" },
              { name: "石垣島・川平湾", id: "kabira-bay" },
            ],
            chiba: [
              { name: "東京ディズニーリゾート", id: "tokyo-disney-resort" },
              { name: "鴨川シーワールド", id: "kamogawa-seaworld" },
              { name: "成田山新勝寺", id: "naritasan-shinshoji" },
              { name: "鋸山（日本寺・地獄のぞき）", id: "nokogiriyama" },
            ],
            fukuoka: [
              { name: "太宰府天満宮", id: "dazaifu-tenmangu" },
              { name: "糸島（桜井二見ヶ浦）", id: "itoshima-futamigaura" },
              { name: "門司港レトロ", id: "mojiko-retro" },
              { name: "中洲の屋台街", id: "nakasu-yatai" },
            ],
            kanagawa: [
              { name: "横浜みなとみらい21", id: "minatomirai" },
              { name: "鎌倉大仏（高徳院）", id: "kamakura-daibutsu" },
              { name: "箱根 芦ノ湖・大涌谷", id: "hakone-ashinoko" },
              { name: "江の島", id: "enoshima" },
            ],
            aichi: [
              { name: "名古屋城", id: "nagoya-castle" },
              { name: "国宝 犬山城", id: "inuyama-castle" },
              { name: "熱田神宮", id: "atsuta-jingu" },
              { name: "オアシス21・中日ビル", id: "oasis21" },
            ],
            niigata: [
              { name: "清津峡渓谷トンネル（Tunnel of Light）", id: "kiyotsukyo" },
              { name: "佐渡金山", id: "sado-kinzan" },
              { name: "苗場山・越後湯沢温泉", id: "naeba-yuzawa" },
              { name: "萬代橋（ばんだいばし）", id: "bandai-bashi" },
            ],
            miyagi: [
              { name: "松島（日本三景）", id: "matsushima" },
              { name: "仙台城跡（青葉城）", id: "sendai-castle" },
              { name: "蔵王の御釜", id: "zao-okama" },
              { name: "瑞鳳殿", id: "zuihoden" },
            ],
            shizuoka: [
              { name: "三島スカイウォーク", id: "mishima-skywalk" },
              { name: "熱海温泉・サンビーチ", id: "atami-onsen" },
              { name: "伊豆シャボテン動物公園", id: "izu-shaboten" },
              { name: "白糸の滝", id: "shiraito-falls" },
            ],
            hyogo: [
              { name: "国宝 姫路城（白鷺城）", id: "himeji-castle" },
              { name: "神戸ポートタワー・ハーバーランド", id: "kobe-port-tower" },
              { name: "城崎温泉（外湯めぐり）", id: "kinosaki-onsen" },
              { name: "竹田城跡（天空の城）", id: "takeda-castle" },
            ],
            nagano: [
              { name: "上高地（河童橋）", id: "kamikochi" },
              { name: "国宝 松本城", id: "matsumoto-castle" },
              { name: "善光寺", id: "zenkoji" },
              { name: "軽井沢プリンスショッピングプラザ", id: "karuizawa-psp" },
            ],
            kagawa: [
              { name: "栗林公園（りつりんこうえん）", id: "ritsurin-park" },
              { name: "金刀比羅宮（こんぴらさん）", id: "kotohira-gu" },
              { name: "小豆島（エンジェルロード・オリーブ公園）", id: "shodoshima" },
              { name: "直島（現代アートの島）", id: "naoshima" },
            ],
            hiroshima: [
              { name: "厳島神社（宮島）", id: "itsukushima" },
              { name: "原爆ドーム・平和記念公園", id: "genbaku-dome" },
              { name: "尾道（千光寺公園）", id: "onomichi" },
              { name: "呉・大和ミュージアム", id: "kure-yamato" },
            ],
            gifu: [
              { name: "白川郷 合掌造り集落", id: "shirakawago" },
              { name: "飛騨高山（古い町並み）", id: "hida-takayama" },
              { name: "岐阜城・長良川鵜飼", id: "gifu-castle" },
              { name: "下呂温泉", id: "gero-onsen" },
            ],
            kumamoto: [
              { name: "日本三名城 熊本城", id: "kumamoto-castle" },
              { name: "阿蘇山（草千里ヶ浜・中岳火口）", id: "aso" },
              { name: "黒川温泉", id: "kurokawa-onsen" },
              { name: "天草五橋（あまくさごきょう）", id: "amakusa-gokyo" },
            ],
            kagoshima: [
              { name: "桜島（有村溶岩展望所）", id: "sakurajima" },
              { name: "指宿温泉（砂むし温泉）", id: "ibusuki-onsen" },
              { name: "屋久島（縄文杉）", id: "yakushima" },
              { name: "仙厳園（磯庭園）", id: "sengan-en" },
            ],
            mie: [
              { name: "伊勢神宮（内宮・外宮）", id: "ise-jingu" },
              { name: "ナガシマスパーランド", id: "nagashima-spa" },
              { name: "おかげ横丁・おはらい町", id: "okage-yokocho" },
              { name: "熊野古道（伊勢路）", id: "kumano-kodo" },
            ],
            ishikawa: [
              { name: "兼六園", id: "kenrokuen" },
              { name: "金沢21世紀美術館", id: "kanazawa-21st" },
              { name: "ひがし茶屋街", id: "higashi-chaya" },
              { name: "白米千枚田（しろよねせんまいだ）", id: "shirayone-senmaida" },
            ],
            shimane: [
              { name: "出雲大社（いづもたいしゃ）", id: "izumo-taisha" },
              { name: "国宝 松江城", id: "matsue-castle" },
              { name: "足立美術館", id: "adachi-museum" },
              { name: "石見銀山遺跡（大森の町並み）", id: "iwami-ginzan" },
              { name: "玉造温泉", id: "tamatsukuri-onsen" },
            ],
            ibaraki: [
              { name: "国営ひたち海浜公園", id: "hitachi-seaside" },
              { name: "水戸偕楽園", id: "kairakuen" },
              { name: "袋田の滝", id: "fukuroda-falls" },
              { name: "筑波山", id: "tsukuba-san" },
            ],
            tochigi: [
              { name: "日光東照宮", id: "nikko-toshogu" },
              { name: "華厳の滝", id: "kegon-falls" },
              { name: "あしかがフラワーパーク", id: "ashikaga-flower" },
              { name: "那須高原", id: "nasu-kogen" },
            ],
            yamanashi: [
              { name: "富士山（吉田ルート/五合目）", id: "fujisan" },
              { name: "新倉山浅間公園（忠霊塔）", id: "arakurayama" },
              { name: "富士五湖（河口湖）", id: "fujigoko" },
              { name: "勝沼ぶどうの丘", id: "katsunuma-budo" },
            ],
            oita: [
              { name: "別府地獄めぐり", id: "beppu-jigoku" },
              { name: "由布院（金鱗湖・辻馬車）", id: "yufuin" },
              { name: "九重“夢”大吊橋", id: "kokonoe-yume" },
              { name: "宇佐神宮", id: "usa-jingu" },
            ],
            gunma: [
              { name: "草津温泉（湯畑）", id: "kusatsu-onsen" },
              { name: "伊香保温泉（石段街）", id: "ikaho-onsen" },
              { name: "富岡製糸場", id: "tomioka-seishijo" },
              { name: "吹割の滝（ふきわれのたき）", id: "fukiware-falls" },
            ],
            ehime: [
              { name: "道後温泉本館", id: "dogo-onsen" },
              { name: "松山城", id: "matsuyama-castle" },
              { name: "しまなみ海道（来島海峡大橋）", id: "shimanami-kaido" },
              { name: "佐田岬（さだみさき）", id: "sadamisaki" },
            ],
            nagasaki: [
              { name: "ハウステンボス", id: "huis-ten-bosch" },
              { name: "長崎原爆資料館・平和公園", id: "nagasaki-genbaku" },
              { name: "グラバー園・大浦天主堂", id: "glover-garden" },
              { name: "軍艦島（端島）", id: "gunkanjima" },
            ],
            fukushima: [
              { name: "大内宿", id: "ouchijuku" },
              { name: "鶴ヶ城（会津若松城）", id: "tsurugajo" },
              { name: "五色沼湖沼群（裏磐梯）", id: "goshikinuma" },
              { name: "猪苗代湖", id: "inawashiro-ko" },
            ],
            saitama: [
              { name: "川越 小江戸（時の鐘）", id: "kawagoe-koedo" },
              { name: "長瀞渓谷（ラインくだり）", id: "nagatoro" },
              { name: "鉄道博物館（てっぱく）", id: "tetsudo-hakubutsukan" },
              { name: "羊山公園（芝桜の丘）", id: "hitsujiyama" },
            ],
            okayama: [
              { name: "倉敷美観地区", id: "kurashiki-bikan" },
              { name: "岡山後楽園", id: "okayama-korakuen" },
              { name: "国宝 岡山城（烏城）", id: "okayama-castle" },
              { name: "瀬戸大橋（鷲羽山）", id: "seto-ohashi" },
            ],
            nara: [
              { name: "東大寺（大仏殿）", id: "todaiji" },
              { name: "奈良公園（鹿）", id: "nara-park" },
              { name: "法隆寺", id: "horyuji" },
              { name: "吉野山（千本桜）", id: "yoshinoyama" },
            ],
            aomori: [
              { name: "弘前公園（弘前城）", id: "hirosaki-park" },
              { name: "奥入瀬渓流", id: "oirase" },
              { name: "ねぶたの家 ワ・ラッセ", id: "nebuta-warasse" },
              { name: "仏ヶ浦（ほとけがうら）", id: "hotokegaura" },
            ],
            akita: [
              { name: "乳頭温泉郷", id: "nyuto-onsen" },
              { name: "角館の武家屋敷通り", id: "kakunodate" },
              { name: "田沢湖", id: "tazawako" },
              { name: "男鹿半島・入道崎", id: "oga-nyudozaki" },
            ],
            toyama: [
              { name: "立山黒部アルペンルート（雪の大谷）", id: "tateyama-kurobe" },
              { name: "黒部ダム", id: "kurobe-dam" },
              { name: "雨晴海岸（あまはらしかいがん）", id: "amaharashi" },
              { name: "五箇山 合掌造り集落", id: "gokayama" },
            ],
            iwate: [
              { name: "中尊寺金色堂（平泉）", id: "chusonji" },
              { name: "浄土ヶ浜", id: "jodogahama" },
              { name: "龍泉洞", id: "ryusendo" },
              { name: "小岩井農場", id: "koiwai" },
            ],
            yamagata: [
              { name: "宝珠山 立石寺（山寺）", id: "yamadera" },
              { name: "銀山温泉", id: "ginzan-onsen" },
              { name: "蔵王の樹氷", id: "zao-juhyo" },
              { name: "羽黒山 三重塔", id: "hagurosan" },
            ],
            fukui: [
              { name: "福井県立恐竜博物館", id: "dino-museum" },
              { name: "東尋坊", id: "tojinbo" },
              { name: "大本山 永平寺", id: "eiheiji" },
              { name: "三方五湖（レインボーライン）", id: "mikatagoko" },
            ],
            yamaguchi: [
              { name: "角島大橋（つのしまおおはし）", id: "tsunoshima" },
              { name: "元乃隅神社（もとのすみじんじゃ）", id: "motonosumi" },
              { name: "秋吉台・秋芳洞（あきよしだい・あきよしどう）", id: "akiyoshidai" },
              { name: "錦帯橋（きんたいきょう）", id: "kintaikyo" },
            ],
            tokushima: [
              { name: "鳴門の渦潮（大鳴門橋）", id: "naruto-uzushio" },
              { name: "祖谷のかずら橋（秘境・祖谷）", id: "kazurabashi" },
              { name: "大塚国際美術館", id: "otsuka-museum" },
              { name: "眉山（びざん）", id: "bizan" },
            ],
            kochi: [
              { name: "桂浜（坂本龍馬像）", id: "katsurahama" },
              { name: "高知城", id: "kochi-castle" },
              { name: "四万十川（沈下橋）", id: "shimanto" },
              { name: "柏島（かしわじま）", id: "kashiwajima" },
            ],
            shiga: [
              { name: "琵琶湖（白髭神社・竹生島）", id: "biwako" },
              { name: "国宝 彦根城", id: "hikone-castle" },
              { name: "比叡山 延暦寺", id: "enryakuji" },
              { name: "近江八幡の水郷めぐり", id: "omihachiman" },
            ],
            wakayama: [
              { name: "高野山（奥の院・壇上伽藍）", id: "koyasan" },
              { name: "熊野那智大社・那智の滝", id: "nachi" },
              { name: "南紀白浜・千畳敷・三段壁", id: "shirahama" },
              { name: "和歌山城", id: "wakayama-castle" },
            ],
            tottori: [
              { name: "鳥取砂丘", id: "tottori-sakyu" },
              { name: "水木しげるロード（境港）", id: "mizuki-road" },
              { name: "大山（伯耆富士）", id: "daisen" },
              { name: "浦富海岸（うらどみかいがん）", id: "uradome" },
            ],
            saga: [
              { name: "吉野ヶ里歴史公園", id: "yoshinogari" },
              { name: "御船山楽園（武雄温泉）", id: "mifuneyama" },
              { name: "呼子の朝市・七ツ釜", id: "yobuko" },
              { name: "有田ポーセリンパーク", id: "arita" },
            ],
            miyazaki: [
              { name: "高千穂峡（真名井の滝）", id: "takachiho" },
              { name: "サンメッセ日南（モアイ像）", id: "sunmesse" },
              { name: "青島神社・鬼の洗濯板", id: "aoshima" },
              { name: "鵜戸神宮（うどじんぐう）", id: "udo-jingu" },
            ],
          };
          const jumpList = pilotJumpSpots[prefInfo.slug];
          if (!jumpList) return null;
          return (
            <div className="space-y-2 pt-2 border-t border-emerald-950/5">
              <span className="text-[10px] font-bold text-rose-900 block">【有名観光スポットへ直接ジャンプ】</span>
              <div className="flex flex-wrap gap-2">
                {jumpList.map((sp) => (
                  <a
                    key={sp.id}
                    href={`#${sp.id}`}
                    className="px-3 py-1.5 rounded-lg bg-rose-50 hover:bg-rose-100 text-rose-900 border border-rose-200 text-xs font-bold transition"
                  >
                    📍 {sp.name}
                  </a>
                ))}
              </div>
            </div>
          );
        })()}

        ,{/* 市町村別サブハブリンク */}
        ,{getCitiesByPrefectures(prefInfo.slug).length > 0 && (
          <div className="space-y-2 pt-2 border-t border-emerald-950/5">
            <span className="text-[10px] font-bold text-amber-900 block">【市町村別 おすすめ・観光・名物料理特化ガイド】</span>
            <div className="flex flex-wrap gap-2">
              {getCitiesByPrefectures(prefInfo.slug).map((city) => (
                <Link
                  key={city.citySlug}
                  href={`/prefectures/${city.prefSlug}/${city.citySlug}/`}
                  className="text-xs font-bold text-amber-950 bg-amber-50 hover:bg-amber-600 hover:text-white border border-amber-300/60 px-3.5 py-1.5 rounded-xl transition flex items-center gap-1.5 shadow-sm"
                >
                  <span>📍</span>
                  <span>{city.cityName} 観光・料理</span>
                </Link>
              ))}
            </div>
          </div>
        )}

        ,{/* エリアボタン */}
        <div className="space-y-2">
          <span className="text-[10px] font-bold text-emerald-950/50 block">【広域エリア別ガイド】</span>
          <div className="flex flex-wrap gap-2">
            {prefInfo.subAreas.map((subArea) => (
              <a
                key={subArea.slug}
                href={`#${subArea.slug}`}
                className="text-xs font-bold text-teal-900 bg-teal-50 hover:bg-teal-800 hover:text-white border border-teal-800/20 px-3.5 py-1.5 rounded-xl transition flex items-center gap-1"
              >
                <span>🧭</span>
                <span>{subArea.areaName}</span>
              </a>
            ))}
          </div>
        </div>

        {/* 特設テーマボタン */}
        <div className="pt-2 border-t border-emerald-950/5 flex flex-wrap gap-2">
          {prefInfo.famousSpots && prefInfo.famousSpots.length > 0 && (
            <a
              href="#famous-spots"
              className="text-xs font-bold text-rose-950 bg-rose-50 hover:bg-rose-700 hover:text-white border border-rose-300/40 px-4 py-2 rounded-xl transition flex items-center gap-1.5"
            >
              <span>🏰</span>
              <span>絶景・王道！有名な場所・名所特集</span>
            </a>
          )}
          <a
            href="#cafes"
            className="text-xs font-bold text-amber-900 bg-amber-50 hover:bg-amber-600 hover:text-white border border-amber-400/30 px-4 py-2 rounded-xl transition flex items-center gap-1.5"
          >
            <span>☕</span>
            <span>オススメ絶景・レトロカフェ特集</span>
          </a>
          <a
            href="#souvenirs"
            className="text-xs font-bold text-emerald-900 bg-emerald-50 hover:bg-emerald-700 hover:text-white border border-emerald-400/30 px-4 py-2 rounded-xl transition flex items-center gap-1.5"
          >
            <span>🛍️</span>
            <span>トレンドお土産・銘菓特集</span>
          </a>
          <a
            href="#sakes"
            className="text-xs font-bold text-indigo-950 bg-indigo-50 hover:bg-indigo-800 hover:text-white border border-indigo-300/40 px-4 py-2 rounded-xl transition flex items-center gap-1.5"
          >
            <span>🍶</span>
            <span>銘酒・地酒・日本酒特集</span>
          </a>
        </div>
      </section>

      {/* 0. 🏰 【都道府県】一度は訪れたい有名な場所・王道名所ガイド */}
      ,{prefInfo.famousSpots && prefInfo.famousSpots.length > 0 && (
        <section id="famous-spots" className="scroll-mt-24 bg-gradient-to-br from-rose-50/60 via-amber-50/40 to-orange-50/30 border border-rose-300/40 rounded-3xl p-6 md:p-10 space-y-6 shadow-sm">
          <div className="space-y-2 border-b border-rose-300/40 pb-4">
            <span className="text-[10px] font-extrabold text-rose-800 bg-rose-200/60 px-3 py-0.5 rounded-full uppercase tracking-widest inline-block">
              MUST-VISIT FAMOUS SPOTS
            </span>
            <h2 className="text-2xl md:text-3xl font-black font-journal-serif text-rose-950 flex items-center gap-2"><span>【{prefInfo.name}】一度は訪れたい有名な場所・王道観光名所まとめ</span></h2>
            <p className="text-xs text-rose-900/80 leading-relaxed font-medium">
              {prefInfo.name}を象徴する世界遺産・国宝・歴史名所から絶景景勝地まで、「{prefInfo.name}旅行で見逃せない有名な場所」を厳選ガイド。
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {prefInfo.famousSpots.map((spot, i) => {
              const pilotSpotConfigs: Record<string, Record<string, { id: string; spotSlug?: string; keywords: string[] }>> = {
                tokyo: {
                  "浅草寺・雷門": { id: "sensoji-kaminarimon", keywords: ["浅草", "雷門"] },
                  "東京タワー": { id: "tokyo-tower", keywords: ["東京タワー", "芝公園", "浜松町", "六本木", "港区", "赤坂", "新橋"] },
                  "東京スカイツリー": { id: "tokyo-skytree", keywords: ["スカイツリー", "押上", "錦糸町"] },
                  "明治神宮": { id: "meiji-jingu", keywords: ["明治神宮", "原宿", "表参道", "渋谷"] },
                },
                kyoto: {
                  "清水寺": { id: "kiyomizu-dera", spotSlug: "kiyomizu-dera", keywords: ["清水寺", "東山", "祇園"] },
                  "金閣寺（鹿苑寺）": { id: "kinkaku-ji", keywords: ["金閣寺", "北野", "京都駅"] },
                  "伏見稲荷大社": { id: "fushimi-inari", keywords: ["伏見稲荷", "伏見"] },
                  "嵐山 竹林の小径": { id: "arashiyama-bamboo-grove", keywords: ["嵐山", "嵯峨野"] },
                  "天橋立（日本三景）": { id: "amanohashidate", keywords: ["天橋立", "宮津", "舞鶴"] },
                },
                hokkaido: {
                  "函館山（夜景）": { id: "mount-hakodate", keywords: ["函館山", "函館"] },
                  "富良野 ファーム富田": { id: "farm-tomita", keywords: ["富良野", "ファーム富田", "美瑛"] },
                  "小樽運河": { id: "otaru-canal", keywords: ["小樽運河", "小樽"] },
                  "旭川市旭山動物園": { id: "asahiyama-zoo", keywords: ["旭山動物園", "旭川"] },
                  "知床国立公園": { id: "shiretoko-national-park", keywords: ["知床", "ウトロ"] },
                },
                osaka: {
                  "大阪城公園（大阪城天守閣）": { id: "osaka-castle", keywords: ["大阪城", "森ノ宮", "谷町", "京橋", "天満橋"] },
                  "道頓堀・グリコサイン": { id: "dotonbori-glico", keywords: ["道頓堀", "難波", "心斎橋"] },
                  "ユニバーサル・スタジオ・ジャパン（USJ）": { id: "universal-studios-japan", keywords: ["USJ", "ユニバーサル", "此花"] },
                  "通天閣・新世界": { id: "tsutenkaku-shinsekai", keywords: ["通天閣", "新世界", "天王寺"] },
                },
                okinawa: {
                  "沖縄美ら海水族館": { id: "churaumi-aquarium", keywords: ["美ら海", "本部町", "海洋博"] },
                  "首里城公園": { id: "shurijo-castle", keywords: ["首里", "那覇"] },
                  "古宇利島（古宇利大橋）": { id: "kouri-island", keywords: ["古宇利", "今帰仁"] },
                  "万座毛（まんざも）": { id: "manzamo", keywords: ["万座毛", "恩納"] },
                  "石垣島・川平湾": { id: "kabira-bay", keywords: ["川平湾", "石垣"] },
                },
                chiba: {
                  "東京ディズニーリゾート": { id: "tokyo-disney-resort", keywords: ["ディズニー", "舞浜", "浦安"] },
                  "鴨川シーワールド": { id: "kamogawa-seaworld", keywords: ["鴨川シー", "鴨川"] },
                  "成田山新勝寺": { id: "naritasan-shinshoji", keywords: ["成田山", "成田"] },
                  "鋸山（日本寺・地獄のぞき）": { id: "nokogiriyama", keywords: ["鋸山", "富津", "金谷"] },
                },
                fukuoka: {
                  "太宰府天満宮": { id: "dazaifu-tenmangu", keywords: ["太宰府"] },
                  "糸島（桜井二見ヶ浦）": { id: "itoshima-futamigaura", keywords: ["糸島", "二見ヶ浦"] },
                  "門司港レトロ": { id: "mojiko-retro", keywords: ["門司港", "北九州"] },
                  "中洲の屋台街": { id: "nakasu-yatai", keywords: ["中洲", "博多", "天神"] },
                },
                kanagawa: {
                  "横浜みなとみらい21": { id: "minatomirai", keywords: ["みなとみらい", "横浜", "桜木町"] },
                  "鎌倉大仏（高徳院）": { id: "kamakura-daibutsu", keywords: ["鎌倉", "長谷"] },
                  "箱根 芦ノ湖・大涌谷": { id: "hakone-ashinoko", keywords: ["箱根", "芦ノ湖", "大涌谷", "湯本"] },
                  "江の島": { id: "enoshima", keywords: ["江の島", "江ノ島", "藤沢", "湘南"] },
                },
                aichi: {
                  "名古屋城": { id: "nagoya-castle", spotSlug: "nagoya-castle", keywords: ["名古屋城", "名古屋"] },
                  "国宝 犬山城": { id: "inuyama-castle", keywords: ["犬山"] },
                  "熱田神宮": { id: "atsuta-jingu", keywords: ["熱田", "名古屋"] },
                  "オアシス21・中日ビル": { id: "oasis21", keywords: ["栄", "オアシス", "久屋大通"] },
                },
                niigata: {
                  "清津峡渓谷トンネル（Tunnel of Light）": { id: "kiyotsukyo", keywords: ["清津峡", "十日町", "津南"] },
                  "佐渡金山": { id: "sado-kinzan", keywords: ["佐渡"] },
                  "苗場山・越後湯沢温泉": { id: "naeba-yuzawa", keywords: ["越後湯沢", "湯沢", "苗場"] },
                  "萬代橋（ばんだいばし）": { id: "bandai-bashi", keywords: ["新潟市", "万代", "萬代", "古町"] },
                },
                miyagi: {
                  "松島（日本三景）": { id: "matsushima", keywords: ["松島"] },
                  "仙台城跡（青葉城）": { id: "sendai-castle", keywords: ["仙台城", "青葉城", "仙台"] },
                  "蔵王の御釜": { id: "zao-okama", keywords: ["蔵王", "御釜", "遠刈田"] },
                  "瑞鳳殿": { id: "zuihoden", keywords: ["瑞鳳殿", "仙台"] },
                },
                shizuoka: {
                  "三島スカイウォーク": { id: "mishima-skywalk", keywords: ["三島", "スカイウォーク"] },
                  "熱海温泉・サンビーチ": { id: "atami-onsen", keywords: ["熱海"] },
                  "伊豆シャボテン動物公園": { id: "izu-shaboten", keywords: ["シャボテン", "伊豆高原", "伊東"] },
                  "白糸の滝": { id: "shiraito-falls", keywords: ["白糸", "富士宮"] },
                },
                hyogo: {
                  "国宝 姫路城（白鷺城）": { id: "himeji-castle", keywords: ["姫路"] },
                  "神戸ポートタワー・ハーバーランド": { id: "kobe-port-tower", keywords: ["神戸", "ハーバーランド", "三宮"] },
                  "城崎温泉（外湯めぐり）": { id: "kinosaki-onsen", keywords: ["城崎"] },
                  "竹田城跡（天空の城）": { id: "takeda-castle", keywords: ["竹田城", "朝来"] },
                },
                nagano: {
                  "上高地（河童橋）": { id: "kamikochi", keywords: ["上高地", "河童橋"] },
                  "国宝 松本城": { id: "matsumoto-castle", keywords: ["松本"] },
                  "善光寺": { id: "zenkoji", keywords: ["善光寺", "長野市", "長野"] },
                  "軽井沢プリンスショッピングプラザ": { id: "karuizawa-psp", keywords: ["軽井沢"] },
                },
                kagawa: {
                  "栗林公園（りつりんこうえん）": { id: "ritsurin-park", keywords: ["栗林", "高松"] },
                  "金刀比羅宮（こんぴらさん）": { id: "kotohira-gu", keywords: ["こんぴら", "琴平", "金刀比羅"] },
                  "小豆島（エンジェルロード・オリーブ公園）": { id: "shodoshima", keywords: ["小豆島"] },
                  "直島（現代アートの島）": { id: "naoshima", keywords: ["直島"] },
                },
                hiroshima: {
                  "厳島神社（宮島）": { id: "itsukushima", keywords: ["宮島", "厳島"] },
                  "原爆ドーム・平和記念公園": { id: "genbaku-dome", keywords: ["原爆ドーム", "平和記念", "広島市"] },
                  "尾道（千光寺公園）": { id: "onomichi", keywords: ["尾道"] },
                  "呉・大和ミュージアム": { id: "kure-yamato", keywords: ["呉", "大和ミュージアム"] },
                },
                gifu: {
                  "白川郷 合掌造り集落": { id: "shirakawago", keywords: ["白川郷", "白川村"] },
                  "飛騨高山（古い町並み）": { id: "hida-takayama", keywords: ["高山", "飛騨"] },
                  "岐阜城・長良川鵜飼": { id: "gifu-castle", keywords: ["岐阜城", "岐阜市", "長良川"] },
                  "下呂温泉": { id: "gero-onsen", keywords: ["下呂"] },
                },
                kumamoto: {
                  "日本三名城 熊本城": { id: "kumamoto-castle", keywords: ["熊本城", "熊本市"] },
                  "阿蘇山（草千里ヶ浜・中岳火口）": { id: "aso", keywords: ["阿蘇"] },
                  "黒川温泉": { id: "kurokawa-onsen", keywords: ["黒川"] },
                  "天草五橋（あまくさごきょう）": { id: "amakusa-gokyo", keywords: ["天草"] },
                },
                kagoshima: {
                  "桜島（有村溶岩展望所）": { id: "sakurajima", keywords: ["桜島", "鹿児島市"] },
                  "指宿温泉（砂むし温泉）": { id: "ibusuki-onsen", keywords: ["指宿"] },
                  "屋久島（縄文杉）": { id: "yakushima", keywords: ["屋久島", "縄文杉"] },
                  "仙厳園（磯庭園）": { id: "sengan-en", keywords: ["仙厳園", "磯庭園", "鹿児島市"] },
                },
                mie: {
                  "伊勢神宮（内宮・外宮）": { id: "ise-jingu", keywords: ["伊勢", "お伊勢"] },
                  "ナガシマスパーランド": { id: "nagashima-spa", keywords: ["ナガシマ", "長島", "桑名"] },
                  "おかげ横丁・おはらい町": { id: "okage-yokocho", keywords: ["おかげ横丁", "おはらい町", "伊勢"] },
                  "熊野古道（伊勢路）": { id: "kumano-kodo", keywords: ["熊野古道", "熊野", "尾鷲"] },
                },
                ishikawa: {
                  "兼六園": { id: "kenrokuen", spotSlug: "kenrokuen", keywords: ["兼六園", "金沢"] },
                  "金沢21世紀美術館": { id: "kanazawa-21st", spotSlug: "kanazawa-21st-century-museum", keywords: ["21世紀美術館", "金沢"] },
                  "ひがし茶屋街": { id: "higashi-chaya", spotSlug: "higashi-chaya", keywords: ["ひがし茶屋", "茶屋街", "金沢"] },
                  "白米千枚田（しろよねせんまいだ）": { id: "shirayone-senmaida", keywords: ["千枚田", "輪島"] },
                },
                shimane: {
                  "出雲大社（いづもたいしゃ）": { id: "izumo-taisha", spotSlug: "izumo-taisha", keywords: ["出雲"] },
                  "国宝 松江城": { id: "matsue-castle", keywords: ["松江"] },
                  "足立美術館": { id: "adachi-museum", keywords: ["足立美術館", "安来"] },
                  "石見銀山遺跡（大森の町並み）": { id: "iwami-ginzan", keywords: ["石見銀山", "大田", "大森"] },
                  "玉造温泉": { id: "tamatsukuri-onsen", keywords: ["玉造"] },
                },
                ibaraki: {
                  "国営ひたち海浜公園": { id: "hitachi-seaside", keywords: ["ひたち", "ひたちなか"] },
                  "水戸偕楽園": { id: "kairakuen", keywords: ["偕楽園", "水戸"] },
                  "袋田の滝": { id: "fukuroda-falls", keywords: ["袋田", "大子"] },
                  "筑波山": { id: "tsukuba-san", keywords: ["筑波", "つくば"] },
                },
                tochigi: {
                  "日光東照宮": { id: "nikko-toshogu", keywords: ["日光"] },
                  "華厳の滝": { id: "kegon-falls", keywords: ["華厳", "中禅寺湖", "日光"] },
                  "あしかがフラワーパーク": { id: "ashikaga-flower", keywords: ["あしかが", "足利"] },
                  "那須高原": { id: "nasu-kogen", keywords: ["那須"] },
                },
                yamanashi: {
                  "富士山（吉田ルート/五合目）": { id: "fujisan", keywords: ["富士山", "富士吉田"] },
                  "新倉山浅間公園（忠霊塔）": { id: "arakurayama", keywords: ["新倉山", "忠霊塔", "富士吉田"] },
                  "富士五湖（河口湖）": { id: "fujigoko", keywords: ["河口湖", "富士五湖", "山中湖"] },
                  "勝沼ぶどうの丘": { id: "katsunuma-budo", keywords: ["勝沼", "甲州", "ワイン"] },
                },
                oita: {
                  "別府地獄めぐり": { id: "beppu-jigoku", keywords: ["別府"] },
                  "由布院（金鱗湖・辻馬車）": { id: "yufuin", keywords: ["由布院", "湯布院"] },
                  "九重“夢”大吊橋": { id: "kokonoe-yume", keywords: ["九重", "大吊橋"] },
                  "宇佐神宮": { id: "usa-jingu", keywords: ["宇佐"] },
                },
                gunma: {
                  "草津温泉（湯畑）": { id: "kusatsu-onsen", keywords: ["草津"] },
                  "伊香保温泉（石段街）": { id: "ikaho-onsen", keywords: ["伊香保"] },
                  "富岡製糸場": { id: "tomioka-seishijo", keywords: ["富岡"] },
                  "吹割の滝（ふきわれのたき）": { id: "fukiware-falls", keywords: ["吹割", "沼田", "片品"] },
                },
                ehime: {
                  "道後温泉本館": { id: "dogo-onsen", keywords: ["道後"] },
                  "松山城": { id: "matsuyama-castle", keywords: ["松山"] },
                  "しまなみ海道（来島海峡大橋）": { id: "shimanami-kaido", keywords: ["しまなみ", "今治"] },
                  "佐田岬（さだみさき）": { id: "sadamisaki", keywords: ["佐田岬", "伊方", "八幡浜"] },
                },
                nagasaki: {
                  "ハウステンボス": { id: "huis-ten-bosch", keywords: ["ハウステンボス", "佐世保"] },
                  "長崎原爆資料館・平和公園": { id: "nagasaki-genbaku", keywords: ["原爆", "平和公園", "長崎市"] },
                  "グラバー園・大浦天主堂": { id: "glover-garden", keywords: ["グラバー", "大浦天主堂", "長崎市"] },
                  "軍艦島（端島）": { id: "gunkanjima", keywords: ["軍艦島", "端島", "伊王島"] },
                },
                fukushima: {
                  "大内宿": { id: "ouchijuku", keywords: ["大内宿", "下郷"] },
                  "鶴ヶ城（会津若松城）": { id: "tsurugajo", keywords: ["鶴ヶ城", "会津"] },
                  "五色沼湖沼群（裏磐梯）": { id: "goshikinuma", keywords: ["五色沼", "裏磐梯", "磐梯"] },
                  "猪苗代湖": { id: "inawashiro-ko", keywords: ["猪苗代"] },
                },
                saitama: {
                  "川越 小江戸（時の鐘）": { id: "kawagoe-koedo", keywords: ["川越"] },
                  "長瀞渓谷（ラインくだり）": { id: "nagatoro", keywords: ["長瀞", "秩父"] },
                  "鉄道博物館（てっぱく）": { id: "tetsudo-hakubutsukan", keywords: ["鉄道博物館", "大宮"] },
                  "羊山公園（芝桜の丘）": { id: "hitsujiyama", keywords: ["羊山", "芝桜", "秩父"] },
                },
                okayama: {
                  "倉敷美観地区": { id: "kurashiki-bikan", keywords: ["倉敷"] },
                  "岡山後楽園": { id: "okayama-korakuen", keywords: ["後楽園", "岡山"] },
                  "国宝 岡山城（烏城）": { id: "okayama-castle", keywords: ["岡山城", "岡山市", "岡山"] },
                  "瀬戸大橋（鷲羽山）": { id: "seto-ohashi", keywords: ["瀬戸大橋", "鷲羽山", "児島"] },
                },
                nara: {
                  "東大寺（大仏殿）": { id: "todaiji", keywords: ["東大寺", "奈良"] },
                  "奈良公園（鹿）": { id: "nara-park", keywords: ["奈良公園", "奈良"] },
                  "法隆寺": { id: "horyuji", keywords: ["法隆寺", "斑鳩"] },
                  "吉野山（千本桜）": { id: "yoshinoyama", keywords: ["吉野"] },
                },
                aomori: {
                  "弘前公園（弘前城）": { id: "hirosaki-park", keywords: ["弘前"] },
                  "奥入瀬渓流": { id: "oirase", keywords: ["奥入瀬", "十和田"] },
                  "ねぶたの家 ワ・ラッセ": { id: "nebuta-warasse", keywords: ["ねぶた", "青森"] },
                  "仏ヶ浦（ほとけがうら）": { id: "hotokegaura", keywords: ["仏ヶ浦", "下北"] },
                },
                akita: {
                  "乳頭温泉郷": { id: "nyuto-onsen", keywords: ["乳頭"] },
                  "角館の武家屋敷通り": { id: "kakunodate", keywords: ["角館"] },
                  "田沢湖": { id: "tazawako", keywords: ["田沢湖"] },
                  "男鹿半島・入道崎": { id: "oga-nyudozaki", keywords: ["男鹿", "入道崎"] },
                },
                toyama: {
                  "立山黒部アルペンルート（雪の大谷）": { id: "tateyama-kurobe", keywords: ["立山", "アルペンルート"] },
                  "黒部ダム": { id: "kurobe-dam", keywords: ["黒部ダム", "黒部"] },
                  "雨晴海岸（あまはらしかいがん）": { id: "amaharashi", keywords: ["雨晴", "氷見"] },
                  "五箇山 合掌造り集落": { id: "gokayama", keywords: ["五箇山", "合掌"] },
                },
                iwate: {
                  "中尊寺金色堂（平泉）": { id: "chusonji", keywords: ["中尊寺", "平泉"] },
                  "浄土ヶ浜": { id: "jodogahama", keywords: ["浄土ヶ浜", "宮古"] },
                  "龍泉洞": { id: "ryusendo", keywords: ["龍泉洞", "岩泉", "宮古"] },
                  "小岩井農場": { id: "koiwai", keywords: ["小岩井"] },
                },
                yamagata: {
                  "宝珠山 立石寺（山寺）": { id: "yamadera", keywords: ["山寺", "立石寺"] },
                  "銀山温泉": { id: "ginzan-onsen", keywords: ["銀山温泉", "尾花沢"] },
                  "蔵王の樹氷": { id: "zao-juhyo", keywords: ["蔵王", "樹氷"] },
                  "羽黒山 三重塔": { id: "hagurosan", keywords: ["羽黒山", "鶴岡"] },
                },
                fukui: {
                  "福井県立恐竜博物館": { id: "dino-museum", keywords: ["恐竜博物館", "勝山"] },
                  "東尋坊": { id: "tojinbo", keywords: ["東尋坊", "三国"] },
                  "大本山 永平寺": { id: "eiheiji", keywords: ["永平寺"] },
                  "三方五湖（レインボーライン）": { id: "mikatagoko", keywords: ["三方五湖", "若狭"] },
                },
                yamaguchi: {
                  "角島大橋（つのしまおおはし）": { id: "tsunoshima", keywords: ["角島", "下関"] },
                  "元乃隅神社（もとのすみじんじゃ）": { id: "motonosumi", keywords: ["元乃隅", "長門"] },
                  "秋吉台・秋芳洞（あきよしだい・あきよしどう）": { id: "akiyoshidai", keywords: ["秋吉台", "秋芳洞", "美祢"] },
                  "錦帯橋（きんたいきょう）": { id: "kintaikyo", keywords: ["錦帯橋", "岩国"] },
                },
                tokushima: {
                  "鳴門の渦潮（大鳴門橋）": { id: "naruto-uzushio", keywords: ["鳴門", "渦潮"] },
                  "祖谷のかずら橋（秘境・祖谷）": { id: "kazurabashi", keywords: ["かずら橋", "祖谷"] },
                  "大塚国際美術館": { id: "otsuka-museum", keywords: ["大塚国際美術館", "鳴門"] },
                  "眉山（びざん）": { id: "bizan", keywords: ["眉山", "徳島市"] },
                },
                kochi: {
                  "桂浜（坂本龍馬像）": { id: "katsurahama", keywords: ["桂浜", "龍馬"] },
                  "高知城": { id: "kochi-castle", keywords: ["高知城", "高知市"] },
                  "四万十川（沈下橋）": { id: "shimanto", keywords: ["四万十", "沈下橋"] },
                  "柏島（かしわじま）": { id: "kashiwajima", keywords: ["柏島", "宿毛", "土佐清水"] },
                },
                shiga: {
                  "琵琶湖（白髭神社・竹生島）": { id: "biwako", keywords: ["琵琶湖", "白髭", "竹生島"] },
                  "国宝 彦根城": { id: "hikone-castle", keywords: ["彦根城", "彦根"] },
                  "比叡山 延暦寺": { id: "enryakuji", keywords: ["延暦寺", "比叡山"] },
                  "近江八幡の水郷めぐり": { id: "omihachiman", keywords: ["近江八幡", "水郷"] },
                },
                wakayama: {
                  "高野山（奥の院・壇上伽藍）": { id: "koyasan", keywords: ["高野山", "奥の院"] },
                  "熊野那智大社・那智の滝": { id: "nachi", keywords: ["那智", "熊野"] },
                  "南紀白浜・千畳敷・三段壁": { id: "shirahama", keywords: ["白浜", "千畳敷", "三段壁"] },
                  "和歌山城": { id: "wakayama-castle", keywords: ["和歌山城", "和歌山市"] },
                },
                tottori: {
                  "鳥取砂丘": { id: "tottori-sakyu", keywords: ["鳥取砂丘", "砂丘"] },
                  "水木しげるロード（境港）": { id: "mizuki-road", keywords: ["水木しげる", "境港"] },
                  "大山（伯耆富士）": { id: "daisen", keywords: ["大山", "伯耆"] },
                  "浦富海岸（うらどみかいがん）": { id: "uradome", keywords: ["浦富海岸", "岩美"] },
                },
                saga: {
                  "吉野ヶ里歴史公園": { id: "yoshinogari", keywords: ["吉野ヶ里"] },
                  "御船山楽園（武雄温泉）": { id: "mifuneyama", keywords: ["御船山", "武雄"] },
                  "呼子の朝市・七ツ釜": { id: "yobuko", keywords: ["呼子", "七ツ釜"] },
                  "有田ポーセリンパーク": { id: "arita", keywords: ["有田"] },
                },
                miyazaki: {
                  "高千穂峡（真名井の滝）": { id: "takachiho", keywords: ["高千穂"] },
                  "サンメッセ日南（モアイ像）": { id: "sunmesse", keywords: ["サンメッセ", "日南"] },
                  "青島神社・鬼の洗濯板": { id: "aoshima", keywords: ["青島"] },
                  "鵜戸神宮（うどじんぐう）": { id: "udo-jingu", keywords: ["鵜戸"] },
                },
              };
              const spotMeta = pilotSpotConfigs[prefInfo.slug]?.[spot.name];
              const relatedSpotPosts = spotMeta
                ? allPrefPosts
                    .filter((p) => {
                      const txt = `${p.title || ""} ${p.area || ""} ${p.hotel_name || ""}`;
                      return spotMeta.keywords.some((kw) => txt.includes(kw));
                    })
                    .slice(0, 3)
                : [];

              return (
              <div key={i} className="bg-white p-6 rounded-2xl border border-rose-200/60 shadow-sm space-y-3 flex flex-col justify-between hover:shadow-md transition">
                <div className="space-y-2">
                  <div className="flex items-center gap-2">
                    <span className="w-6 h-6 rounded-full bg-rose-700 text-white text-xs font-black flex items-center justify-center">
                      {i + 1}
                    </span>
                    <h3 id={spotMeta?.id} className={`text-lg font-black font-journal-serif text-rose-950${spotMeta ? " scroll-mt-24" : ""}`}>{spot.name}</h3>
                  </div>
                  <p className="text-xs text-stone-700 leading-relaxed font-medium">
                    {spot.description}
                  </p>
                </div>
                {spotMeta ? (
                  <div className="pt-3 border-t border-rose-100 space-y-2 text-xs">
                    {spotMeta.spotSlug && (
                      <div>
                        <Link
                          href={`/spots/${spotMeta.spotSlug}/`}
                          className="inline-flex items-center gap-1 font-bold text-rose-800 hover:text-rose-950 underline"
                        >
                          📍 {spot.name}の観光・周辺宿ガイドを見る →
                        </Link>
                      </div>
                    )}
                    {relatedSpotPosts.length > 0 && (
                      <ul className="space-y-1">
                        {relatedSpotPosts.map((rp) => (
                          <li key={rp.id}>
                            <Link
                              href={`/posts/${rp.id}/`}
                              className="text-teal-800 hover:text-teal-950 font-medium underline line-clamp-1"
                            >
                              {rp.title}
                            </Link>
                          </li>
                        ))}
                      </ul>
                    )}
                  </div>
                ) : (
                  <div className="pt-3 border-t border-rose-100 flex items-center justify-between text-[11px] font-bold text-rose-900">
                    <span className="bg-rose-50 border border-rose-200 px-2.5 py-0.5 rounded-md text-rose-800 font-bold">
                      📍 {prefInfo.name}の有名スポット
                    </span>
                    <span className="text-rose-700">★ 王道おすすめ名所</span>
                  </div>
                )}
              </div>
              );
            })}
          </div>
        </section>
      )}

      ,{/* 0.5 🎯 【都道府県】旅の目的・こだわり条件・同行者から探す */}
      <section id="style-search" className="scroll-mt-24 bg-white border border-teal-900/10 rounded-3xl p-6 md:p-10 space-y-6 shadow-sm">
        <div className="space-y-2 border-b border-teal-900/10 pb-4">
          <span className="text-[10px] font-extrabold text-teal-800 bg-teal-50 border border-teal-200 px-3 py-0.5 rounded-full uppercase tracking-widest inline-block">
            SEARCH BY TRAVEL STYLE
          </span>
          <h2 className="text-2xl md:text-3xl font-black font-journal-serif text-teal-950 flex items-center gap-2"><span>【{prefInfo.name}】旅の目的・こだわり条件・同行者別おすすめスタイル</span></h2>
          <p className="text-xs text-teal-900/80 leading-relaxed font-medium">
            子連れファミリー、カップル露天風呂、一人旅サウナ、両親プレゼントなど、ご希望の滞在スタイルに最適な{prefInfo.name}の旅をご提案。
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="p-5 rounded-2xl bg-amber-50/60 border border-amber-200 space-y-2">
            <h3 className="text-sm font-bold text-amber-950 flex items-center gap-1.5"><span></span><span>子連れ・ファミリー旅行</span></h3>
            <p className="text-xs text-stone-700 leading-relaxed">
              キッズアメニティや和洋室完備、プールや大浴場があるファミリー歓迎の安心ホテル。
            </p>
            <span className="inline-block text-[10px] font-extrabold text-amber-800 bg-white border border-amber-300 px-2.5 py-0.5 rounded-md">
              #子連れ #ウェルカムベビー #プール
            </span>
          </div>

          <div className="p-5 rounded-2xl bg-rose-50/60 border border-rose-200 space-y-2">
            <h3 className="text-sm font-bold text-rose-950 flex items-center gap-1.5"><span></span><span>カップル・露天風呂付き客室</span></h3>
            <p className="text-xs text-stone-700 leading-relaxed">
              プライベートな時間を愉しめる露天風呂付き客室や、部屋食で味わう美味しい会席料理が人気。
            </p>
            <span className="inline-block text-[10px] font-extrabold text-rose-800 bg-white border border-rose-300 px-2.5 py-0.5 rounded-md">
              #客室露天風呂 #記念日 #部屋食
            </span>
          </div>

          <div className="p-5 rounded-2xl bg-indigo-50/60 border border-indigo-200 space-y-2">
            <h3 className="text-sm font-bold text-indigo-950 flex items-center gap-1.5"><span>一人旅・ビジネス・サウナ宿</span></h3>
            <p className="text-xs text-stone-700 leading-relaxed">
              駅チカ好立地、本格サウナ・水風呂付き大浴場完備、静かな住空間でリフレッシュ。
            </p>
            <span className="inline-block text-[10px] font-extrabold text-indigo-800 bg-white border border-indigo-300 px-2.5 py-0.5 rounded-md">
              #一人旅 #サウナ #格安コスパ
            </span>
          </div>
        </div>
      </section>

      {/* 1. サブエリアごとの詳細観光名所ガイド＆実在の確実な近隣宿セクション */}
      <div className="space-y-16">
        {prefInfo.subAreas.map((subArea) => {
          const realHotelPosts = getRealPostsForSubArea(subArea, allPosts, prefInfo.name, prefInfo.slug);

          return (
            <section
              key={subArea.slug}
              id={subArea.slug}
              className="scroll-mt-24 space-y-8 bg-white border border-emerald-950/10 rounded-3xl p-6 md:p-10 shadow-sm"
            >
              {/* エリア見出し */}
              <div className="space-y-3 border-b border-emerald-950/10 pb-5">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="text-[10px] font-extrabold text-amber-700 bg-amber-50 border border-amber-200 px-3 py-0.5 rounded-full uppercase tracking-wider">
                    {prefInfo.name} ＞ {subArea.areaName}
                  </span>
                  <a href="#top" className="text-[10px] font-bold text-teal-900/50 hover:text-teal-800">
                    ▲ 目次へ戻る
                  </a>
                </div>

                <h2 className="text-2xl md:text-3xl font-black font-journal-serif text-emerald-950">{subArea.areaName} 徹底観光ガイド</h2>

                <p className="text-xs md:text-sm text-emerald-950/80 leading-relaxed font-medium">
                  {subArea.description}
                </p>
              </div>

              {/* 🌸 石川県「金沢・ひがし茶屋街・兼六園周辺」タイムテーブル型エリアガイド */}
              {prefInfo.slug === "ishikawa" && subArea.areaName === "金沢・ひがし茶屋街・兼六園周辺" && (
                <div className="space-y-8 bg-stone-50/70 border border-stone-200 rounded-2xl p-5 md:p-6">
                  {/* セクション内目次 */}
                  <p className="text-xs md:text-sm text-emerald-950/80 leading-relaxed font-medium">金沢で有名なものといえば、近江町市場の海鮮と加賀料理。この周辺で評価の高い名物グルメを、口コミ件数つきで紹介します。</p>
                  <nav aria-label="金沢エリアガイド目次" className="bg-white border border-stone-200 rounded-xl p-4 space-y-2">
                    <p className="text-xs font-black text-emerald-950">📌 このエリアガイドの目次（ページ内ジャンプ）</p>
                    <div className="flex flex-wrap gap-2 text-xs">
                      <a href="#kanazawa-timetable" className="px-2.5 py-1 bg-emerald-50 text-emerald-900 rounded-lg hover:bg-emerald-100 font-bold">1. 観光タイムテーブル</a>
                      <a href="#kanazawa-gourmet" className="px-2.5 py-1 bg-emerald-50 text-emerald-900 rounded-lg hover:bg-emerald-100 font-bold">2. 近江町市場・金沢グルメ</a>
                      <a href="#kanazawa-cafe" className="px-2.5 py-1 bg-emerald-50 text-emerald-900 rounded-lg hover:bg-emerald-100 font-bold">3. ひがし茶屋街・兼六園カフェ</a>
                      <a href="#kanazawa-izakaya" className="px-2.5 py-1 bg-emerald-50 text-emerald-900 rounded-lg hover:bg-emerald-100 font-bold">4. 片町・香林坊の居酒屋</a>
                      <a href="#kanazawa-spots" className="px-2.5 py-1 bg-emerald-50 text-emerald-900 rounded-lg hover:bg-emerald-100 font-bold">5. 周辺スポット一覧</a>
                      <a href="#kanazawa-transport" className="px-2.5 py-1 bg-emerald-50 text-emerald-900 rounded-lg hover:bg-emerald-100 font-bold">6. 移動の選択肢・レンタカー</a>
                      <a href="#chirihama" className="px-2.5 py-1 bg-amber-50 text-amber-900 rounded-lg hover:bg-amber-100 font-bold">7. 千里浜なぎさドライブウェイ</a>
                    </div>
                  </nav>

                  {/* 1. 観光タイムテーブル */}
                  <div id="kanazawa-timetable" className="space-y-4">
                    <h3 className="text-lg font-black text-emerald-950 border-b border-stone-200 pb-2">
                      1. 兼六園・金沢中心部の観光タイムテーブル（時刻は目安）
                    </h3>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div className="bg-white border border-stone-200 rounded-xl p-4 space-y-2">
                        <h4 className="font-bold text-sm text-teal-900">🚶 観光客パターン（徒歩とバス）</h4>
                        <ul className="text-xs text-stone-700 space-y-1.5 leading-relaxed">
                          <li><strong>10:00</strong> 金沢駅（鼓門）集合・スタート</li>
                          <li><strong>10:30</strong> 近江町市場で海鮮の早めランチ（市場の朝ごはん・朝食代わりにもぴったり。昼は行列のため早めがおすすめ）</li>
                          <li><strong>12:30</strong> 香林坊・大和／金沢フォーラスで買い物</li>
                          <li><strong>14:00</strong> 兼六園を散策</li>
                          <li><strong>15:30</strong> 金沢城公園を見学</li>
                          <li><strong>16:30</strong> ひがし茶屋街の街並み散策とカフェ休憩</li>
                          <li><strong>18:30</strong> 片町・香林坊の居酒屋で加賀料理と地酒</li>
                          <li><strong>夜</strong> <a href="#subarea-hotels" className="text-teal-800 underline font-bold">観光拠点にぴったりのおすすめ宿</a>（徒歩圏）へチェックイン</li>
                        </ul>
                      </div>
                      <div className="bg-white border border-stone-200 rounded-xl p-4 space-y-2">
                        <h4 className="font-bold text-sm text-amber-900">🚗 地元デートパターン（日帰り・車が基本）</h4>
                        <ul className="text-xs text-stone-700 space-y-1.5 leading-relaxed">
                          <li><strong>11:00</strong> 車で兼六園へ</li>
                          <li><strong>12:30</strong> 近江町市場で海鮮ランチ</li>
                          <li><strong>14:00</strong> 金沢21世紀美術館を鑑賞</li>
                          <li><strong>15:30</strong> ひがし茶屋街のカフェで休憩</li>
                          <li><strong>17:00</strong> 香林坊・フォーラスで買い物</li>
                          <li><strong>18:30</strong> 片町の居酒屋でディナー</li>
                        </ul>
                        <p className="text-[11px] text-amber-900 bg-amber-50 border border-amber-200 rounded-lg p-2.5 leading-relaxed">
                          <strong>週末ドライブ版：</strong>午後早めに切り上げて車で千里浜へ。夕日のなぎさドライブウェイ（車で約40分・目安）。→ <a href="#chirihama" className="underline font-bold">千里浜とは？</a>
                        </p>
                      </div>
                    </div>
                  </div>

                  {/* 2. 金沢グルメ */}
                  <div id="kanazawa-gourmet" className="space-y-3">
                    <h3 className="text-lg font-black text-emerald-950 border-b border-stone-200 pb-2">
                      2. 近江町市場・兼六園周辺で食べたい金沢グルメ
                    </h3>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                      <div className="bg-white border border-stone-200 rounded-xl p-4 space-y-1.5">
                        <h4 className="font-bold text-sm text-stone-900">森もり寿司 近江町店</h4>
                        <p className="text-xs text-stone-600">回転寿司の人気店。</p>
                        <p className="text-xs font-bold text-amber-700">★4.0（口コミ2,943件）</p>
                        <a href="https://www.google.com/maps/search/?api=1&query=%E6%A3%AE%E3%82%82%E3%82%8A%E5%AF%BF%E5%8F%B8+%E8%BF%91%E6%B1%9F%E7%94%BA%E5%BA%97+%E9%87%91%E6%B2%A2%E5%B8%82" target="_blank" rel="noopener noreferrer" className="inline-block text-xs text-teal-800 underline font-semibold">Googleマップで見る ↗</a>
                      </div>
                      <div className="bg-white border border-stone-200 rounded-xl p-4 space-y-1.5">
                        <h4 className="font-bold text-sm text-stone-900">地物屋</h4>
                        <p className="text-xs text-stone-600">近江町市場内の地物海鮮の店。</p>
                        <p className="text-xs font-bold text-amber-700">★4.3（口コミ588件）</p>
                        <a href="https://www.google.com/maps/search/?api=1&query=%E5%9C%B0%E7%89%A9%E5%B1%8B+%E8%BF%91%E6%B1%9F%E7%94%BA%E5%B8%82%E5%A0%B4+%E9%87%91%E6%B2%A2%E5%B8%82" target="_blank" rel="noopener noreferrer" className="inline-block text-xs text-teal-800 underline font-semibold">Googleマップで見る ↗</a>
                      </div>
                      <div className="bg-white border border-stone-200 rounded-xl p-4 space-y-1.5">
                        <h4 className="font-bold text-sm text-stone-900">口福</h4>
                        <p className="text-xs text-stone-600">かにづくしコース17,380円〜（予算目安）。</p>
                        <p className="text-xs font-bold text-amber-700">★4.0（口コミ702件）</p>
                        <a href="https://www.google.com/maps/search/?api=1&query=%E5%8F%A3%E7%A6%8F+%E8%BF%91%E6%B1%9F%E7%94%BA+%E9%87%91%E6%B2%A2%E5%B8%82" target="_blank" rel="noopener noreferrer" className="inline-block text-xs text-teal-800 underline font-semibold">Googleマップで見る ↗</a>
                      </div>
                      <div className="bg-white border border-stone-200 rounded-xl p-4 space-y-1.5">
                        <h4 className="font-bold text-sm text-stone-900">ゆたか水産</h4>
                        <p className="text-xs text-stone-600">魚屋直営の海鮮丼。「近江町ゆたか最強丼」が看板。</p>
                        <a href="https://www.google.com/maps/search/?api=1&query=%E3%82%86%E3%81%9F%E3%81%8B%E6%B0%B4%E7%94%A3+%E8%BF%91%E6%B1%9F%E7%94%BA%E5%B8%82%E5%A0%B4+%E9%87%91%E6%B2%A2%E5%B8%82" target="_blank" rel="noopener noreferrer" className="inline-block text-xs text-teal-800 underline font-semibold">Googleマップで見る ↗</a>
                      </div>
                    </div>
                  </div>

                  {/* 3. カフェ */}
                  <div id="kanazawa-cafe" className="space-y-3">
                    <h3 className="text-lg font-black text-emerald-950 border-b border-stone-200 pb-2">
                      3. ひがし茶屋街・兼六園周辺のカフェ
                    </h3>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                      <div className="bg-white border border-stone-200 rounded-xl p-4 space-y-1.5">
                        <h4 className="font-bold text-sm text-stone-900">Cafe 多聞</h4>
                        <p className="text-xs text-stone-600">町家の米粉パンケーキ。</p>
                        <p className="text-xs font-bold text-amber-700">★4.1（口コミ1,251件）</p>
                        <a href="https://www.google.com/maps/search/?api=1&query=Cafe+%E5%A4%9A%E8%81%9E+%E9%87%91%E6%B2%A2%E5%B8%82" target="_blank" rel="noopener noreferrer" className="inline-block text-xs text-teal-800 underline font-semibold">Googleマップで見る ↗</a>
                      </div>
                      <div className="bg-white border border-stone-200 rounded-xl p-4 space-y-1.5">
                        <h4 className="font-bold text-sm text-stone-900">茶房 一笑</h4>
                        <p className="text-xs text-stone-600">お茶屋の並びの茶房。</p>
                        <p className="text-xs font-bold text-amber-700">★4.7（口コミ189件）</p>
                        <a href="https://www.google.com/maps/search/?api=1&query=%E8%8C%B6%E6%88%BF+%E4%B8%80%E7%AC%91+%E9%87%91%E6%B2%A2%E5%B8%82" target="_blank" rel="noopener noreferrer" className="inline-block text-xs text-teal-800 underline font-semibold">Googleマップで見る ↗</a>
                      </div>
                      <div className="bg-white border border-stone-200 rounded-xl p-4 space-y-1.5">
                        <h4 className="font-bold text-sm text-stone-900">Nonstop Coffee Stand &amp; Roastery</h4>
                        <p className="text-xs font-bold text-amber-700">★4.8（口コミ327件）</p>
                        <a href="https://www.google.com/maps/search/?api=1&query=Nonstop+Coffee+Stand+%26+Roastery+%E9%87%91%E6%B2%A2%E5%B8%82" target="_blank" rel="noopener noreferrer" className="inline-block text-xs text-teal-800 underline font-semibold">Googleマップで見る ↗</a>
                      </div>
                      <div className="bg-white border border-stone-200 rounded-xl p-4 space-y-1.5">
                        <h4 className="font-bold text-sm text-stone-900">見城亭カフェ</h4>
                        <p className="text-xs text-stone-600">兼六園・桂坂口そば。抹茶パフェ。</p>
                        <div className="flex flex-wrap gap-3 text-xs">
                          <a href="https://www.google.com/maps/search/?api=1&query=%E8%A6%8B%E5%9F%8E%E4%BA%AD%E3%82%AB%E3%83%95%E3%82%A7+%E9%87%91%E6%B2%A2%E5%B8%82" target="_blank" rel="noopener noreferrer" className="text-teal-800 underline font-semibold">Googleマップで見る ↗</a>
                          <a href="https://kenrokuen.jp/cafe/" target="_blank" rel="noopener noreferrer" className="text-stone-700 underline font-semibold">公式サイト ↗</a>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* 4. 居酒屋 */}
                  <div id="kanazawa-izakaya" className="space-y-3">
                    <h3 className="text-lg font-black text-emerald-950 border-b border-stone-200 pb-2">
                      4. 夜は片町・香林坊の居酒屋で
                    </h3>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                      <div className="bg-white border border-stone-200 rounded-xl p-4 space-y-1.5">
                        <h4 className="font-bold text-sm text-stone-900">いたる 香林坊店</h4>
                        <p className="text-xs text-stone-600">のどぐろ・加賀野菜・地酒の代表的居酒屋。夜の予算5,000円〜。</p>
                        <p className="text-xs font-bold text-amber-700">★4.2（口コミ64件）</p>
                        <a href="https://www.google.com/maps/search/?api=1&query=%E3%81%84%E3%81%9F%E3%82%8B+%E9%A6%99%E6%9E%97%E5%9D%8A%E5%BA%97+%E9%87%91%E6%B2%A2%E5%B8%82" target="_blank" rel="noopener noreferrer" className="inline-block text-xs text-teal-800 underline font-semibold">Googleマップで見る ↗</a>
                      </div>
                      <div className="bg-white border border-stone-200 rounded-xl p-4 space-y-1.5">
                        <h4 className="font-bold text-sm text-stone-900">金沢居酒屋 かかし 片町店</h4>
                        <p className="text-xs font-bold text-amber-700">★4.3（口コミ525件）</p>
                        <a href="https://www.google.com/maps/search/?api=1&query=%E9%87%91%E6%B2%A2%E5%B1%85%E9%85%92%E5%B1%8B+%E3%81%8B%E3%81%8B%E3%81%97+%E7%89%87%E7%94%BA%E5%BA%97+%E9%87%91%E6%B2%A2%E5%B8%82" target="_blank" rel="noopener noreferrer" className="inline-block text-xs text-teal-800 underline font-semibold">Googleマップで見る ↗</a>
                      </div>
                      <div className="bg-white border border-stone-200 rounded-xl p-4 space-y-1.5">
                        <h4 className="font-bold text-sm text-stone-900">片町居酒屋まごころ</h4>
                        <p className="text-xs text-stone-600">金沢おでんと北陸の海鮮。</p>
                        <p className="text-xs font-bold text-amber-700">★4.3（口コミ471件）</p>
                        <a href="https://www.google.com/maps/search/?api=1&query=%E7%89%87%E7%94%BA%E5%B1%85%E9%85%92%E5%B1%8B%E3%81%BE%E3%81%94%E3%81%93%E3%82%8D+%E9%87%91%E6%B2%A2%E5%B8%82" target="_blank" rel="noopener noreferrer" className="inline-block text-xs text-teal-800 underline font-semibold">Googleマップで見る ↗</a>
                      </div>
                      <div className="bg-white border border-stone-200 rounded-xl p-4 space-y-1.5">
                        <h4 className="font-bold text-sm text-stone-900">地酒 金沢旬菜 なごみや</h4>
                        <p className="text-xs font-bold text-amber-700">★4.4（口コミ82件）</p>
                        <a href="https://www.google.com/maps/search/?api=1&query=%E5%9C%B0%E9%85%92+%E9%87%91%E6%B2%A2%E6%97%AC%E8%8F%9C+%E3%81%AA%E3%81%94%E3%81%BF%E3%82%84+%E9%87%91%E6%B2%A2%E5%B8%82" target="_blank" rel="noopener noreferrer" className="inline-block text-xs text-teal-800 underline font-semibold">Googleマップで見る ↗</a>
                      </div>
                    </div>
                  </div>

                  {/* 5. 周辺スポット一覧 */}
                  <p className="text-xs text-stone-600 leading-relaxed bg-white border border-stone-200 rounded-xl p-4">
                    金沢の和風旅館や町家宿では客室ドライヤーの風量が控えめなこともあるため、ヘアケアにこだわる方は事前に<a href="/posts/ryokan-hair-dryer-iron-rental-guide/" className="text-teal-800 underline font-semibold">旅館のドライヤー・ヘアアイロン貸出ガイド</a>を確認しておくと安心です。
                  </p>
                  <div id="kanazawa-spots" className="space-y-3">
                    <h3 className="text-lg font-black text-emerald-950 border-b border-stone-200 pb-2">
                      5. 周辺スポット一覧
                    </h3>
                    <ul className="grid grid-cols-1 md:grid-cols-3 gap-2.5 text-xs">
                      <li className="bg-white border border-stone-200 rounded-xl p-3 space-y-1">
                        <p className="font-bold text-stone-900">金沢駅（鼓門）</p>
                        <p className="text-stone-600">北陸新幹線の玄関口。待ち合わせやバス移動の起点。</p>
                        <a href="https://www.google.com/maps/search/?api=1&query=%E9%87%91%E6%B2%A2%E9%A7%85+%E9%BC%93%E9%96%80+%E9%87%91%E6%B2%A2%E5%B8%82" target="_blank" rel="noopener noreferrer" className="text-teal-800 underline font-semibold">Googleマップ ↗</a>
                      </li>
                      <li className="bg-white border border-stone-200 rounded-xl p-3 space-y-1">
                        <p className="font-bold text-stone-900">近江町市場</p>
                        <p className="text-stone-600">鮮魚・海鮮丼・食べ歩きが揃う金沢市民の台所。</p>
                        <a href="https://www.google.com/maps/search/?api=1&query=%E8%BF%91%E6%B1%9F%E7%94%BA%E5%B8%82%E5%A0%B4+%E9%87%91%E6%B2%A2%E5%B8%82" target="_blank" rel="noopener noreferrer" className="text-teal-800 underline font-semibold">Googleマップ ↗</a>
                      </li>
                      <li className="bg-white border border-stone-200 rounded-xl p-3 space-y-1">
                        <p className="font-bold text-stone-900">香林坊</p>
                        <p className="text-stone-600">ショッピングと夜の飲食が集まる金沢の中心繁華街。</p>
                        <a href="https://www.google.com/maps/search/?api=1&query=%E9%A6%99%E6%9E%97%E5%9D%8A+%E9%87%91%E6%B2%A2%E5%B8%82" target="_blank" rel="noopener noreferrer" className="text-teal-800 underline font-semibold">Googleマップ ↗</a>
                      </li>
                      <li className="bg-white border border-stone-200 rounded-xl p-3 space-y-1">
                        <p className="font-bold text-stone-900">大和 香林坊店（地元客に親しまれる穴場のデパ地下グルメも充実）</p>
                        <p className="text-stone-600">北陸土産やデパ地下グルメが充実する老舗百貨店。</p>
                        <a href="https://www.google.com/maps/search/?api=1&query=%E5%A4%A7%E5%92%8C+%E9%A6%99%E6%9E%97%E5%9D%8A%E5%BA%97+%E9%87%91%E6%B2%A2%E5%B8%82" target="_blank" rel="noopener noreferrer" className="text-teal-800 underline font-semibold">Googleマップ ↗</a>
                      </li>
                      <li className="bg-white border border-stone-200 rounded-xl p-3 space-y-1">
                        <p className="font-bold text-stone-900">金沢フォーラス</p>
                        <p className="text-stone-600">金沢駅直結の商業施設。買い物や映画・食事に便利。</p>
                        <a href="https://www.google.com/maps/search/?api=1&query=%E9%87%91%E6%B2%A2%E3%83%95%E3%82%A9%E3%83%BC%E3%83%A9%E3%82%B9+%E9%87%91%E6%B2%A2%E5%B8%82" target="_blank" rel="noopener noreferrer" className="text-teal-800 underline font-semibold">Googleマップ ↗</a>
                      </li>
                      <li className="bg-white border border-stone-200 rounded-xl p-3 space-y-1">
                        <p className="font-bold text-stone-900">兼六園</p>
                        <p className="text-stone-600">日本三名園のひとつ。四季の景観を楽しめる名所。</p>
                        <a href="https://www.google.com/maps/search/?api=1&query=%E5%85%BC%E5%85%AD%E5%9C%92+%E9%87%91%E6%B2%A2%E5%B8%82" target="_blank" rel="noopener noreferrer" className="text-teal-800 underline font-semibold">Googleマップ ↗</a>
                      </li>
                      <li className="bg-white border border-stone-200 rounded-xl p-3 space-y-1">
                        <p className="font-bold text-stone-900">金沢城公園</p>
                        <p className="text-stone-600">兼六園に隣接し、菱櫓や広大な城址を散策できる公園。</p>
                        <a href="https://www.google.com/maps/search/?api=1&query=%E9%87%91%E6%B2%A2%E5%9F%8E%E5%85%AC%E5%9C%92+%E9%87%91%E6%B2%A2%E5%B8%82" target="_blank" rel="noopener noreferrer" className="text-teal-800 underline font-semibold">Googleマップ ↗</a>
                      </li>
                      <li className="bg-white border border-stone-200 rounded-xl p-3 space-y-1">
                        <p className="font-bold text-stone-900">金沢21世紀美術館</p>
                        <p className="text-stone-600">現代アートを体験できる人気美術館。</p>
                        <a href="https://www.google.com/maps/search/?api=1&query=%E9%87%91%E6%B2%A221%E4%B8%96%E7%B4%80%E7%BE%8E%E8%A1%93%E9%A4%A8+%E9%87%91%E6%B2%A2%E5%B8%82" target="_blank" rel="noopener noreferrer" className="text-teal-800 underline font-semibold">Googleマップ ↗</a>
                      </li>
                      <li className="bg-white border border-stone-200 rounded-xl p-3 space-y-1">
                        <p className="font-bold text-stone-900">ひがし茶屋街</p>
                        <p className="text-stone-600">出格子の町家が並ぶ伝統的な茶屋街・カフェエリア。</p>
                        <a href="https://www.google.com/maps/search/?api=1&query=%E3%81%B2%E3%81%8C%E3%81%97%E8%8C%B6%E5%B1%8B%E8%A1%97+%E9%87%91%E6%B2%A2%E5%B8%82" target="_blank" rel="noopener noreferrer" className="text-teal-800 underline font-semibold">Googleマップ ↗</a>
                      </li>
                    </ul>
                  </div>

                  {/* 6. 移動の選択肢ブロック */}
                  <div id="kanazawa-transport" className="bg-white border border-stone-200 rounded-xl p-4 space-y-2">
                    <h3 className="text-base font-black text-emerald-950">
                      6. 移動の選択肢（市内は車基本・バス徒歩も可／郊外はレンタカー推奨）
                    </h3>
                    <p className="text-xs text-stone-700 leading-relaxed">
                      地元目線では金沢中心部の移動は車が基本ですが、主要観光スポットが半径数km圏内にまとまっているため、路線バスや徒歩でも十分に周遊可能です。一方、千里浜・能登・白川郷など郊外へ足を延ばす場合は、レンタカーがあると移動時間を大きく節約できます。
                    </p>
                    <div className="flex flex-wrap items-center gap-3 pt-1">
                      <a
                        href="https://hb.afl.rakuten.co.jp/hgc/54d2a438.4bc4abc2.54d2a439.aa1be583/?pc=https%3A%2F%2Ftravel.rakuten.co.jp%2Fcars%2Fcoupon%2F%3Fscid%3Dwi_trv_CouponTOP_cars_coupon"
                        target="_blank"
                        rel="sponsored noopener noreferrer"
                        className="px-3.5 py-2 bg-amber-700 text-white text-xs font-bold rounded-lg hover:bg-amber-800 transition"
                      >
                        楽天トラベル レンタカー割引クーポンを見る ↗（PR）
                      </a>
                      <Link href="/posts/rakuten-cars-coupon/" className="text-xs text-teal-800 underline font-bold">
                        → 楽天レンタカークーポンの使い方ガイドを見る
                      </Link>
                    </div>
                  </div>

                  {/* 7. 千里浜スポットブロック */}
                  <div id="chirihama" className="bg-amber-50/70 border border-amber-200 rounded-xl p-4 space-y-2">
                    <h3 className="text-base font-black text-amber-950">
                      7. 千里浜なぎさドライブウェイ（能登・羽咋エリア）
                    </h3>
                    <p className="text-xs text-stone-700 leading-relaxed">
                      国内唯一、世界でも珍しい「波打ち際を車で走れる砂浜」で、全長は約8km（宝達志水町今浜〜羽咋市千里浜）におよびます。砂が細かく水を吸って締め固まるため、普通車・ノーマルタイヤでも走行でき、通行料無料・原則24時間通行可能です。夕日の時間帯は特に絶景で、金沢中心部から車で約40分（目安）でアクセスできます。
                    </p>
                    <p className="text-xs text-amber-900 font-semibold leading-relaxed">
                      ※波が高い日や荒天時は通行規制がかかるため、出発前に「石川みち情報ネット」での確認が必要です。
                    </p>
                    <div className="flex flex-wrap items-center gap-3 text-xs pt-1">
                      <a href="https://www.pref.ishikawa.lg.jp/nakanotopublic/chirihama/driveway_info.html" target="_blank" rel="noopener noreferrer" className="text-amber-950 underline font-bold">
                        石川県 通行規制情報ページ（石川みち情報ネット） ↗
                      </a>
                      <a href="https://www.google.com/maps/search/?api=1&query=%E5%8D%83%E9%87%8C%E6%B5%9C%E3%81%AA%E3%81%8E%E3%81%95%E3%83%89%E3%83%A9%E3%82%A4%E3%83%96%E3%82%A6%E3%82%A7%E3%82%A4+%E7%9F%B3%E5%B7%9D%E7%9C%8C" target="_blank" rel="noopener noreferrer" className="text-teal-800 underline font-bold">
                        Googleマップで見る ↗
                      </a>
                      <Link href="/posts/noto-hotels-selection-guide/" className="text-teal-800 underline font-bold">
                        → 能登エリアのおすすめ宿ガイドを見る
                      </Link>
                    </div>
                  </div>

                  <p className="text-[11px] text-stone-500 border-t border-stone-200 pt-3">
                    ※情報の確認日：2026年12月8日。価格・営業時間は変更される場合があります。最新の営業時間はGoogleマップでご確認ください。
                  </p>
                </div>
              )}

              {/* 🐙 大阪府「道頓堀・なんば（ミナミ）」タイムテーブル型エリアガイド */}
              {prefInfo.slug === "osaka" && subArea.areaName === "難波・梅田・ベイエリア" && (
                <div className="space-y-8 bg-stone-50/70 border border-stone-200 rounded-2xl p-5 md:p-6">
                  {/* セクション内目次 */}
                  <p className="text-xs md:text-sm text-emerald-950/80 leading-relaxed font-medium">大阪ミナミで有名なものといえば、たこ焼き・お好み焼きの粉もん名物。道頓堀周辺で人気の名物店を実データとともに紹介します。</p>
                  <nav aria-label="ミナミエリアガイド目次" className="bg-white border border-stone-200 rounded-xl p-4 space-y-2">
                    <p className="text-xs font-black text-emerald-950">📌 道頓堀・なんば（ミナミ）エリアガイド目次（ページ内ジャンプ）</p>
                    <div className="flex flex-wrap gap-2 text-xs">
                      <a href="#minami-timetable" className="px-2.5 py-1 bg-emerald-50 text-emerald-900 rounded-lg hover:bg-emerald-100 font-bold">1. 観光タイムテーブル</a>
                      <a href="#minami-takoyaki" className="px-2.5 py-1 bg-emerald-50 text-emerald-900 rounded-lg hover:bg-emerald-100 font-bold">2. 道頓堀のたこ焼き</a>
                      <a href="#minami-okonomiyaki" className="px-2.5 py-1 bg-emerald-50 text-emerald-900 rounded-lg hover:bg-emerald-100 font-bold">3. お好み焼き</a>
                      <a href="#minami-cafe" className="px-2.5 py-1 bg-emerald-50 text-emerald-900 rounded-lg hover:bg-emerald-100 font-bold">4. 道頓堀・心斎橋カフェ</a>
                      <a href="#minami-izakaya" className="px-2.5 py-1 bg-emerald-50 text-emerald-900 rounded-lg hover:bg-emerald-100 font-bold">5. 夜は法善寺横丁・道頓堀</a>
                      <a href="#minami-hotels" className="px-2.5 py-1 bg-emerald-50 text-emerald-900 rounded-lg hover:bg-emerald-100 font-bold">6. なんば・道頓堀徒歩圏の宿</a>
                      <a href="#minami-spots" className="px-2.5 py-1 bg-emerald-50 text-emerald-900 rounded-lg hover:bg-emerald-100 font-bold">7. 周辺スポット一覧</a>
                      <a href="#minami-transport" className="px-2.5 py-1 bg-emerald-50 text-emerald-900 rounded-lg hover:bg-emerald-100 font-bold">8. 移動の選択肢</a>
                    </div>
                  </nav>

                  {/* 1. 観光タイムテーブル */}
                  <div id="minami-timetable" className="space-y-4">
                    <h3 className="text-lg font-black text-emerald-950 border-b border-stone-200 pb-2">
                      1. 道頓堀・なんばの観光タイムテーブル（時刻は目安）
                    </h3>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div className="bg-white border border-stone-200 rounded-xl p-4 space-y-2">
                        <h4 className="font-bold text-sm text-teal-900">🚶 観光客パターン（ミナミ完結・電車と徒歩）</h4>
                        <ul className="text-xs text-stone-700 space-y-1.5 leading-relaxed">
                          <li><strong>11:00</strong> なんば着 → 黒門市場で朝ごはん・朝食代わりの食べ歩き</li>
                          <li><strong>12:30</strong> 道頓堀でたこ焼き・お好み焼きの食べ比べ</li>
                          <li><strong>14:00</strong> 心斎橋筋商店街・アメリカ村で買い物</li>
                          <li><strong>16:00</strong> 法善寺横丁を散策しカフェ休憩</li>
                          <li><strong>18:00</strong> 道頓堀川沿いで夕食</li>
                          <li><strong>20:00</strong> 夜の道頓堀（グリコサインと川沿いの夜景）</li>
                          <li><strong>夜</strong> <a href="#minami-hotels" className="text-teal-800 underline font-bold">なんばの宿（徒歩圏）</a>へ</li>
                        </ul>
                      </div>
                      <div className="bg-white border border-stone-200 rounded-xl p-4 space-y-2">
                        <h4 className="font-bold text-sm text-amber-900">🎭 地元デートパターン</h4>
                        <ul className="text-xs text-stone-700 space-y-1.5 leading-relaxed">
                          <li><strong>13:00</strong> なんばグランド花月で笑う</li>
                          <li><strong>15:30</strong> 心斎橋・アメリカ村で買い物とカフェ</li>
                          <li><strong>17:30</strong> 法善寺横丁を歩く</li>
                          <li><strong>18:30</strong> 法善寺の割烹で少し良いディナー</li>
                          <li><strong>20:30</strong> 道頓堀の夜景で締め</li>
                        </ul>
                      </div>
                    </div>
                  </div>

                  {/* 2. 道頓堀のたこ焼き */}
                  <div id="minami-takoyaki" className="space-y-3">
                    <h3 className="text-lg font-black text-emerald-950 border-b border-stone-200 pb-2">
                      2. 道頓堀のたこ焼き（5軒）
                    </h3>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                      <div className="bg-white border border-stone-200 rounded-xl p-4 space-y-1.5">
                        <h4 className="font-bold text-sm text-stone-900">たこ焼き道楽 わなか 道頓堀店</h4>
                        <p className="text-xs font-bold text-amber-700">★4.2（口コミ1,687件）</p>
                        <a href="https://www.google.com/maps/search/?api=1&query=%E3%81%9F%E3%81%93%E7%84%BC%E3%81%8D%E9%81%93%E6%A5%BD+%E3%82%8F%E3%81%AA%E3%81%8B+%E9%81%93%E9%A0%93%E5%A0%80%E5%BA%97+%E5%A4%A7%E9%98%AA%E5%B8%82" target="_blank" rel="noopener noreferrer" className="inline-block text-xs text-teal-800 underline font-semibold">Googleマップで見る ↗</a>
                      </div>
                      <div className="bg-white border border-stone-200 rounded-xl p-4 space-y-1.5">
                        <h4 className="font-bold text-sm text-stone-900">たこ焼十八番 道頓堀店</h4>
                        <p className="text-xs font-bold text-amber-700">★4.1（口コミ2,114件）</p>
                        <a href="https://www.google.com/maps/search/?api=1&query=%E3%81%9F%E3%81%93%E7%84%BC%E5%8D%81%E5%85%AB%E7%95%AA+%E9%81%93%E9%A0%93%E5%A0%80%E5%BA%97+%E5%A4%A7%E9%98%AA%E5%B8%82" target="_blank" rel="noopener noreferrer" className="inline-block text-xs text-teal-800 underline font-semibold">Googleマップで見る ↗</a>
                      </div>
                      <div className="bg-white border border-stone-200 rounded-xl p-4 space-y-1.5">
                        <h4 className="font-bold text-sm text-stone-900">あっちち本舗 道頓堀本店</h4>
                        <p className="text-xs font-bold text-amber-700">★3.9（口コミ2,762件）</p>
                        <a href="https://www.google.com/maps/search/?api=1&query=%E3%81%82%E3%81%A3%E3%81%A1%E3%81%A1%E6%9C%AC%E8%88%97+%E9%81%93%E9%A0%93%E5%A0%80%E6%9C%AC%E5%BA%97+%E5%A4%A7%E9%98%AA%E5%B8%82" target="_blank" rel="noopener noreferrer" className="inline-block text-xs text-teal-800 underline font-semibold">Googleマップで見る ↗</a>
                      </div>
                      <div className="bg-white border border-stone-200 rounded-xl p-4 space-y-1.5">
                        <h4 className="font-bold text-sm text-stone-900">本家大たこ 道頓堀本店</h4>
                        <p className="text-xs font-bold text-amber-700">★3.9（口コミ1,449件）</p>
                        <a href="https://www.google.com/maps/search/?api=1&query=%E6%9C%AC%E5%AE%B6%E5%A4%A7%E3%81%9F%E3%81%93+%E9%81%93%E9%A0%93%E5%A0%80%E6%9C%AC%E5%BA%97+%E5%A4%A7%E9%98%AA%E5%B8%82" target="_blank" rel="noopener noreferrer" className="inline-block text-xs text-teal-800 underline font-semibold">Googleマップで見る ↗</a>
                      </div>
                      <div className="bg-white border border-stone-200 rounded-xl p-4 space-y-1.5">
                        <h4 className="font-bold text-sm text-stone-900">踊りだこ</h4>
                        <p className="text-xs text-stone-600">イイダコが丸ごと入る。</p>
                        <p className="text-xs font-bold text-amber-700">★3.8（口コミ369件）</p>
                        <a href="https://www.google.com/maps/search/?api=1&query=%E8%B8%8A%E3%82%8A%E3%81%A0%E3%81%93+%E9%81%93%E9%A0%93%E5%A0%80+%E5%A4%A7%E9%98%AA%E5%B8%82" target="_blank" rel="noopener noreferrer" className="inline-block text-xs text-teal-800 underline font-semibold">Googleマップで見る ↗</a>
                      </div>
                    </div>
                  </div>

                  {/* 3. お好み焼き */}
                  <div id="minami-okonomiyaki" className="space-y-3">
                    <h3 className="text-lg font-black text-emerald-950 border-b border-stone-200 pb-2">
                      3. 道頓堀・なんばのお好み焼き（5軒）
                    </h3>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                      <div className="bg-white border border-stone-200 rounded-xl p-4 space-y-1.5">
                        <h4 className="font-bold text-sm text-stone-900">美津の</h4>
                        <p className="text-xs text-stone-600">道頓堀1-4-15。昭和20年創業、ミシュラン ビブグルマン掲載。名物「山芋焼」（小麦粉を使わない生地）。</p>
                        <a href="https://www.google.com/maps/search/?api=1&query=%E7%BE%8E%E6%B4%A5%E3%81%AE+%E5%A4%A7%E9%98%AA%E5%B8%82%E4%B8%AD%E5%A4%AE%E5%8C%BA%E9%81%93%E9%A0%93%E5%A0%801-4-15" target="_blank" rel="noopener noreferrer" className="inline-block text-xs text-teal-800 underline font-semibold">Googleマップで見る ↗</a>
                      </div>
                      <div className="bg-white border border-stone-200 rounded-xl p-4 space-y-1.5">
                        <h4 className="font-bold text-sm text-stone-900">味乃家 本店</h4>
                        <p className="text-xs text-stone-600">難波1-7-16。なんばの老舗。豚お好み焼き1,100円。</p>
                        <a href="https://www.google.com/maps/search/?api=1&query=%E5%91%B3%E4%B9%83%E5%AE%B6+%E6%9C%AC%E5%BA%97+%E5%A4%A7%E9%98%AA%E5%B8%82%E4%B8%AD%E5%A4%AE%E5%8C%BA%E9%9B%A3%E6%B3%A21-7-16" target="_blank" rel="noopener noreferrer" className="inline-block text-xs text-teal-800 underline font-semibold">Googleマップで見る ↗</a>
                      </div>
                      <div className="bg-white border border-stone-200 rounded-xl p-4 space-y-1.5">
                        <h4 className="font-bold text-sm text-stone-900">千房 道頓堀ビル店</h4>
                        <p className="text-xs text-stone-600">名物「道頓堀焼」。全国区の知名度で入りやすい。</p>
                        <a href="https://www.google.com/maps/search/?api=1&query=%E5%8D%83%E6%88%BF+%E9%81%93%E9%A0%93%E5%A0%80%E3%83%93%E3%83%AB%E5%BA%97+%E5%A4%A7%E9%98%AA%E5%B8%82" target="_blank" rel="noopener noreferrer" className="inline-block text-xs text-teal-800 underline font-semibold">Googleマップで見る ↗</a>
                      </div>
                      <div className="bg-white border border-stone-200 rounded-xl p-4 space-y-1.5">
                        <h4 className="font-bold text-sm text-stone-900">福太郎 本店</h4>
                        <p className="text-xs text-stone-600">千日前。ねぎ焼きと豚玉で有名。</p>
                        <a href="https://www.google.com/maps/search/?api=1&query=%E7%A6%8F%E5%A4%AA%E9%83%8E+%E6%9C%AC%E5%BA%97+%E5%A4%A7%E9%98%AA%E5%B8%82%E4%B8%AD%E5%A4%AE%E5%8C%BA%E5%8D%83%E6%97%A5%E5%89%8D" target="_blank" rel="noopener noreferrer" className="inline-block text-xs text-teal-800 underline font-semibold">Googleマップで見る ↗</a>
                      </div>
                      <div className="bg-white border border-stone-200 rounded-xl p-4 space-y-1.5">
                        <h4 className="font-bold text-sm text-stone-900">おかる</h4>
                        <p className="text-xs text-stone-600">千日前1-9-19。豚玉1,000円。マヨネーズアートで有名。</p>
                        <a href="https://www.google.com/maps/search/?api=1&query=%E3%81%8A%E3%81%8B%E3%82%8B+%E5%A4%A7%E9%98%AA%E5%B8%82%E4%B8%AD%E5%A4%AE%E5%8C%BA%E5%8D%83%E6%97%A5%E5%89%8D1-9-19" target="_blank" rel="noopener noreferrer" className="inline-block text-xs text-teal-800 underline font-semibold">Googleマップで見る ↗</a>
                      </div>
                    </div>
                  </div>

                  {/* 4. カフェ */}
                  <div id="minami-cafe" className="space-y-3">
                    <h3 className="text-lg font-black text-emerald-950 border-b border-stone-200 pb-2">
                      4. 道頓堀・心斎橋のカフェ（2軒）
                    </h3>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                      <div className="bg-white border border-stone-200 rounded-xl p-4 space-y-1.5">
                        <h4 className="font-bold text-sm text-stone-900">Pivot BASE Cafe &amp; Bar @Dotonbori</h4>
                        <p className="text-xs text-stone-600">道頓堀川沿い。</p>
                        <p className="text-xs font-bold text-amber-700">★4.6（口コミ1,407件）</p>
                        <a href="https://www.google.com/maps/search/?api=1&query=Pivot+BASE+Cafe+%26+Bar+%40Dotonbori+%E5%A4%A7%E9%98%AA%E5%B8%82" target="_blank" rel="noopener noreferrer" className="inline-block text-xs text-teal-800 underline font-semibold">Googleマップで見る ↗</a>
                      </div>
                      <div className="bg-white border border-stone-200 rounded-xl p-4 space-y-1.5">
                        <h4 className="font-bold text-sm text-stone-900">STREAMER COFFEE COMPANY 心斎橋店</h4>
                        <p className="text-xs text-stone-600">アメリカ村。ラテアートの世界チャンピオンが創業した店。</p>
                        <a href="https://www.google.com/maps/search/?api=1&query=STREAMER+COFFEE+COMPANY+%E5%BF%83%E6%96%8E%E6%A9%8B%E5%BA%97+%E5%A4%A7%E9%98%AA%E5%B8%82" target="_blank" rel="noopener noreferrer" className="inline-block text-xs text-teal-800 underline font-semibold">Googleマップで見る ↗</a>
                      </div>
                    </div>
                  </div>

                  {/* 5. 夜は法善寺横丁・道頓堀で */}
                  <div id="minami-izakaya" className="space-y-3">
                    <h3 className="text-lg font-black text-emerald-950 border-b border-stone-200 pb-2">
                      5. 夜は法善寺横丁・道頓堀で（4軒）
                    </h3>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                      <div className="bg-white border border-stone-200 rounded-xl p-4 space-y-1.5">
                        <h4 className="font-bold text-sm text-stone-900">道頓堀酒場 くれおーる</h4>
                        <p className="text-xs text-stone-600">粉もんも食べられる居酒屋。</p>
                        <p className="text-xs font-bold text-amber-700">★4.7（口コミ1,210件）</p>
                        <a href="https://www.google.com/maps/search/?api=1&query=%E9%81%93%E9%A0%93%E5%A0%80%E9%85%92%E5%A0%B4+%E3%81%8F%E3%82%8C%E3%81%8A%E3%83%BC%E3%82%8B+%E5%A4%A7%E9%98%AA%E5%B8%82" target="_blank" rel="noopener noreferrer" className="inline-block text-xs text-teal-800 underline font-semibold">Googleマップで見る ↗</a>
                      </div>
                      <div className="bg-white border border-stone-200 rounded-xl p-4 space-y-1.5">
                        <h4 className="font-bold text-sm text-stone-900">かに源 法善寺店</h4>
                        <p className="text-xs text-stone-600">カニ料理。</p>
                        <p className="text-xs font-bold text-amber-700">★4.7（口コミ548件）</p>
                        <a href="https://www.google.com/maps/search/?api=1&query=%E3%81%8B%E3%81%AB%E6%BA%90+%E6%B3%95%E5%96%84%E5%AF%BA%E5%BA%97+%E5%A4%A7%E9%98%AA%E5%B8%82" target="_blank" rel="noopener noreferrer" className="inline-block text-xs text-teal-800 underline font-semibold">Googleマップで見る ↗</a>
                      </div>
                      <div className="bg-white border border-stone-200 rounded-xl p-4 space-y-1.5">
                        <h4 className="font-bold text-sm text-stone-900">現代割烹 法善寺 momo</h4>
                        <p className="text-xs text-stone-600">法善寺横丁の割烹。コース7,000円〜。</p>
                        <p className="text-xs font-bold text-amber-700">★4.4（口コミ86件）</p>
                        <div className="flex flex-wrap gap-3 text-xs">
                          <a href="https://www.google.com/maps/search/?api=1&query=%E7%8F%BE%E4%BB%A3%E5%89%B2%E7%83%B9+%E6%B3%95%E5%96%84%E5%AF%BA+momo+%E5%A4%A7%E9%98%AA%E5%B8%82" target="_blank" rel="noopener noreferrer" className="text-teal-800 underline font-semibold">Googleマップで見る ↗</a>
                          <a href="https://houzenji-momo.owst.jp/" target="_blank" rel="noopener noreferrer" className="text-stone-700 underline font-semibold">公式サイト ↗</a>
                        </div>
                      </div>
                      <div className="bg-white border border-stone-200 rounded-xl p-4 space-y-1.5">
                        <h4 className="font-bold text-sm text-stone-900">法善寺 浅草</h4>
                        <p className="text-xs text-stone-600">横丁で80年余りのてっちり（ふぐ）の老舗。</p>
                        <p className="text-xs font-bold text-amber-700">★4.6（口コミ156件）</p>
                        <a href="https://www.google.com/maps/search/?api=1&query=%E6%B3%95%E5%96%84%E5%AF%BA+%E6%B5%85%E8%8D%89+%E5%A4%A7%E9%98%AA%E5%B8%82" target="_blank" rel="noopener noreferrer" className="inline-block text-xs text-teal-800 underline font-semibold">Googleマップで見る ↗</a>
                      </div>
                    </div>
                  </div>

                  {/* 6. なんば・道頓堀から徒歩圏の宿 */}
                  <div id="minami-hotels" className="space-y-3">
                    <h3 className="text-lg font-black text-emerald-950 border-b border-stone-200 pb-2">
                      6. なんば・道頓堀から徒歩圏の宿（4軒）
                    </h3>
              <p className="text-xs text-stone-600 leading-relaxed">
                大阪・難波周辺の都市型ホテルはリファやダイソンなど高機能ドライヤーを導入する宿も増えているため、宿選びの際は<a href="/posts/hotel-dryer-power-refa-dyson-hotels-guide/" className="text-teal-800 underline font-semibold">ホテルのドライヤー出力・リファ／ダイソン導入ガイド</a>も参考にしてみてください。
              </p>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                      <div className="bg-white border border-stone-200 rounded-xl p-4 space-y-1">
                        <h4 className="font-bold text-sm text-stone-900">スイスホテル南海大阪</h4>
                        <p className="text-xs text-stone-600">なんば駅直結。</p>
                        <p className="text-xs font-bold text-amber-700">★4.6 ／ ¥17,100〜</p>
                      </div>
                      <div className="bg-white border border-stone-200 rounded-xl p-4 space-y-1">
                        <h4 className="font-bold text-sm text-stone-900">ホテルロイヤルクラシック大阪</h4>
                        <p className="text-xs font-bold text-amber-700">★4.65 ／ ¥15,200〜</p>
                      </div>
                      <div className="bg-white border border-stone-200 rounded-xl p-4 space-y-1">
                        <h4 className="font-bold text-sm text-stone-900">ホテル日航大阪</h4>
                        <p className="text-xs text-stone-600">心斎橋。</p>
                        <p className="text-xs font-bold text-amber-700">★4.51 ／ ¥5,525〜</p>
                      </div>
                      <div className="bg-white border border-stone-200 rounded-xl p-4 space-y-1">
                        <h4 className="font-bold text-sm text-stone-900">KOKO HOTEL 大阪心斎橋</h4>
                        <p className="text-xs font-bold text-amber-700">★4.4 ／ ¥3,300〜</p>
                      </div>
                    </div>
                    <p className="text-xs pt-1">
                      <Link href="/posts/autumn-osaka-minami-10selection/" className="text-teal-800 underline font-bold">
                        → ミナミ・なんば周辺のおすすめ宿10選特集を見る
                      </Link>
                    </p>
                  </div>

                  {/* 7. 周辺スポット一覧 */}
                  <div id="minami-spots" className="space-y-3">
                    <h3 className="text-lg font-black text-emerald-950 border-b border-stone-200 pb-2">
                      7. 周辺スポット一覧
                    </h3>
                    <ul className="grid grid-cols-1 md:grid-cols-3 gap-2.5 text-xs">
                      <li className="bg-white border border-stone-200 rounded-xl p-3 space-y-1">
                        <p className="font-bold text-stone-900">道頓堀・戎橋（グリコサイン）</p>
                        <p className="text-stone-600">ミナミの象徴的な撮影スポット・川沿い散策エリア。</p>
                        <a href="https://www.google.com/maps/search/?api=1&query=%E9%81%93%E9%A0%93%E5%A0%80+%E6%88%8E%E6%A9%8B+%E5%A4%A7%E9%98%AA%E5%B8%82" target="_blank" rel="noopener noreferrer" className="text-teal-800 underline font-semibold">Googleマップ ↗</a>
                      </li>
                      <li className="bg-white border border-stone-200 rounded-xl p-3 space-y-1">
                        <p className="font-bold text-stone-900">心斎橋筋商店街</p>
                        <p className="text-stone-600">雨でも歩ける大型アーケード商店街。</p>
                        <a href="https://www.google.com/maps/search/?api=1&query=%E5%BF%83%E6%96%8E%E6%A9%8B%E7%AD%8B%E5%95%86%E5%BA%97%E8%A1%97+%E5%A4%A7%E9%98%AA%E5%B8%82" target="_blank" rel="noopener noreferrer" className="text-teal-800 underline font-semibold">Googleマップ ↗</a>
                      </li>
                      <li className="bg-white border border-stone-200 rounded-xl p-3 space-y-1">
                        <p className="font-bold text-stone-900">アメリカ村</p>
                        <p className="text-stone-600">古着・カフェ・カルチャーが集まる若者の街。</p>
                        <a href="https://www.google.com/maps/search/?api=1&query=%E3%82%A2%E3%83%A1%E3%83%AA%E3%82%AB%E6%9D%91+%E5%A4%A7%E9%98%AA%E5%B8%82%E4%B8%AD%E5%A4%AE%E5%8C%BA" target="_blank" rel="noopener noreferrer" className="text-teal-800 underline font-semibold">Googleマップ ↗</a>
                      </li>
                      <li className="bg-white border border-stone-200 rounded-xl p-3 space-y-1">
                        <p className="font-bold text-stone-900">なんばグランド花月</p>
                        <p className="text-stone-600">吉本新喜劇や漫才を毎日楽しめるお笑いの殿堂。</p>
                        <a href="https://www.google.com/maps/search/?api=1&query=%E3%81%AA%E3%82%93%E3%81%B0%E3%82%B0%E3%83%A9%E3%83%B3%E3%83%89%E8%8A%B1%E6%9C%88+%E5%A4%A7%E9%98%AA%E5%B8%82" target="_blank" rel="noopener noreferrer" className="text-teal-800 underline font-semibold">Googleマップ ↗</a>
                      </li>
                      <li className="bg-white border border-stone-200 rounded-xl p-3 space-y-1">
                        <p className="font-bold text-stone-900">法善寺・法善寺横丁</p>
                        <p className="text-stone-600">水掛不動尊と石畳の老舗飲食店が並ぶ風情ある横丁。</p>
                        <a href="https://www.google.com/maps/search/?api=1&query=%E6%B3%95%E5%96%84%E5%AF%BA%E6%A8%AA%E4%B8%81+%E5%A4%A7%E9%98%AA%E5%B8%82" target="_blank" rel="noopener noreferrer" className="text-teal-800 underline font-semibold">Googleマップ ↗</a>
                      </li>
                      <li className="bg-white border border-stone-200 rounded-xl p-3 space-y-1">
                        <p className="font-bold text-stone-900">黒門市場</p>
                        <p className="text-stone-600">鮮魚・果物・食べ歩きグルメが揃う大阪の台所。</p>
                        <a href="https://www.google.com/maps/search/?api=1&query=%E9%BB%92%E9%96%80%E5%B8%82%E5%A0%B4+%E5%A4%A7%E9%98%AA%E5%B8%82" target="_blank" rel="noopener noreferrer" className="text-teal-800 underline font-semibold">Googleマップ ↗</a>
                      </li>
                      <li className="bg-white border border-stone-200 rounded-xl p-3 space-y-1">
                        <p className="font-bold text-stone-900">千日前道具屋筋商店街（料理好きに人気の穴場スポット）</p>
                        <p className="text-stone-600">たこ焼き器や調理器具・食品サンプルが並ぶ専門商店街。</p>
                        <a href="https://www.google.com/maps/search/?api=1&query=%E5%8D%83%E6%97%A5%E5%89%8D%E9%81%93%E5%85%B7%E5%B1%8B%E7%AD%8B%E5%95%86%E5%BA%97%E8%A1%97+%E5%A4%A7%E9%98%AA%E5%B8%82" target="_blank" rel="noopener noreferrer" className="text-teal-800 underline font-semibold">Googleマップ ↗</a>
                      </li>
                      <li className="bg-white border border-stone-200 rounded-xl p-3 space-y-1">
                        <p className="font-bold text-stone-900">なんばパークス</p>
                        <p className="text-stone-600">南海なんば駅直結の複合商業施設・屋上庭園。</p>
                        <a href="https://www.google.com/maps/search/?api=1&query=%E3%81%AA%E3%82%93%E3%81%B0%E3%83%91%E3%83%BC%E3%82%AF%E3%82%B9+%E5%A4%A7%E9%98%AA%E5%B8%82" target="_blank" rel="noopener noreferrer" className="text-teal-800 underline font-semibold">Googleマップ ↗</a>
                      </li>
                      <li className="bg-white border border-stone-200 rounded-xl p-3 space-y-1">
                        <p className="font-bold text-stone-900">大阪高島屋</p>
                        <p className="text-stone-600">なんば駅直上の老舗百貨店・お土産購入に便利。</p>
                        <a href="https://www.google.com/maps/search/?api=1&query=%E5%A4%A7%E9%98%AA%E9%AB%98%E5%B3%B6%E5%B1%8B+%E5%A4%A7%E9%98%AA%E5%B8%82" target="_blank" rel="noopener noreferrer" className="text-teal-800 underline font-semibold">Googleマップ ↗</a>
                      </li>
                    </ul>
                  </div>

                  {/* 8. 移動の選択肢ブロック */}
                  <div id="minami-transport" className="bg-white border border-stone-200 rounded-xl p-4 space-y-2">
                    <h3 className="text-base font-black text-emerald-950">
                      8. 移動の選択肢
                    </h3>
                    <p className="text-xs text-stone-700 leading-relaxed">
                      ミナミの市内観光は、駐車場が高く数も少ないため<strong>電車・徒歩が基本</strong>です。一方、箕面・奈良・神戸方面へ日帰りドライブに出かける場合は、レンタカーがあると足を延ばしやすくなります。
                    </p>
                    <p className="text-xs">
                      <a
                        href="https://hb.afl.rakuten.co.jp/hgc/54d2a438.4bc4abc2.54d2a439.aa1be583/?pc=https%3A%2F%2Ftravel.rakuten.co.jp%2Fcars%2Fcoupon%2F%3Fscid%3Dwi_trv_CouponTOP_cars_coupon"
                        target="_blank"
                        rel="sponsored noopener noreferrer"
                        className="text-amber-800 underline font-bold"
                      >
                        楽天トラベル レンタカー割引クーポンを見る ↗（PR）
                      </a>
                    </p>
                  </div>

                  <p className="text-[11px] text-stone-500 border-t border-stone-200 pt-3">
                    ※情報の確認日：2026年12月8日。価格・営業時間は変更される場合があります。最新の営業時間はGoogleマップでご確認ください。
                  </p>
                </div>
              )}

              {/* 🗺️ エリア徹底解説＆アクセス・所要時間比較ガイド */}
              <div className="space-y-4">
                <h3 className="text-base font-bold font-journal-serif text-emerald-950 flex items-center gap-2"><span>{subArea.areaName}の絶対外せない観光名所＆みどころ</span></h3>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {subArea.spots.map((spot, idx) => (
                    <div
                      key={idx}
                      className="p-5 rounded-2xl bg-emerald-50/30 border border-emerald-950/5 space-y-2 flex flex-col justify-between"
                    >
                      <div className="space-y-1.5">
                        <h4 className="text-sm font-extrabold text-teal-950 flex items-center gap-2"><span className="w-5 h-5 rounded-full bg-teal-800 text-white text-[10px] font-black flex items-center justify-center">
 {idx + 1}
 </span><span>{spot.name}</span></h4>
                        <p className="text-xs text-emerald-950/80 leading-relaxed font-medium">
                          {spot.description}
                        </p>
                      </div>
                      <div className="pt-2 border-t border-emerald-950/5 flex items-center justify-between text-[10px] font-bold text-teal-800">
                        <span>見学目安: 1〜2時間</span>
                        <span>アクセス: {subArea.areaName}拠点からスムーズ</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* 🧭 旅の目的と宿泊拠点としてのメリット解説 */}
              <div className="p-6 rounded-2xl bg-teal-50/40 border border-teal-900/10 space-y-3 text-xs">
                <span className="text-[10px] font-extrabold text-teal-900 uppercase tracking-widest block">
                  💡 {subArea.areaName}を宿泊拠点に選ぶメリット＆おすすめの過ごし方
                </span>
                <p className="text-emerald-950/80 leading-relaxed font-medium">
                  {subArea.areaName}は、{prefInfo.name}観光の中でも特に「{subArea.spots.map(s => s.name).slice(0, 2).join('や')}」へのアクセスが抜群。朝の混雑前に名所を訪れたり、夕暮れのライトアップやご当地ディナーをゆったり堪能した後にすぐ宿へ戻れるのが最大の魅力です。
                </p>
                <div className="flex flex-wrap gap-2 pt-1 text-[11px] font-bold text-teal-950">
                  <span className="bg-white border border-teal-800/10 px-3 py-1 rounded-lg">🚅 主要駅・ICからのアクセス良好</span>
                  <span className="bg-white border border-teal-800/10 px-3 py-1 rounded-lg">🌃 夜の街歩きや温泉街散策に便利</span>
                  <span className="bg-white border border-teal-800/10 px-3 py-1 rounded-lg">👨‍👩‍👧‍👦 ファミリー・カップル・一人旅対応</span>
                </div>
              </div>

              {/* 🍱 名物グルメ */}
              ,{subArea.gourmet && subArea.gourmet.length > 0 && (
                <div className="p-4 rounded-2xl bg-amber-500/10 border border-amber-500/20 space-y-2">
                  <span className="text-[10px] font-extrabold text-amber-800 uppercase tracking-widest block">
                    🍱 {subArea.areaName}で味わいたい名物グルメ・特産品
                  </span>
                  <div className="flex flex-wrap gap-2 text-xs font-bold text-emerald-950">
                    {subArea.gourmet.map((g) => (
                      <span key={g} className="bg-white border border-amber-500/30 px-3 py-1 rounded-xl text-amber-900 shadow-sm">
                        🍴 {g}
                      </span>
                    ))}
                  </div>
                </div>
              )}

              ,{/* 🏨 このエリアの厳選宿・ホテル */}
              <div className="space-y-6 pt-4 border-t border-emerald-950/10">
                <div className="flex items-center justify-between">
                  <div>
                    <h3 id="subarea-hotels" className="text-base md:text-lg font-bold font-journal-serif text-emerald-950 flex items-center gap-2"><span>{subArea.areaName}の観光拠点にぴったりのおすすめ宿</span></h3>
                    <p className="text-[11px] text-emerald-950/60 font-medium">
                      名所への移動効率、クチコミ評価、温泉・朝食の評判を考慮して厳選
                    </p>
                  </div>
                  <span className="text-xs font-bold text-teal-800 bg-teal-50 border border-teal-200 px-3 py-1 rounded-full whitespace-nowrap">
                    厳選 3選
                  </span>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  {realHotelPosts.map((post) => (
                    <article
                      key={post.id}
                      className="flex flex-col justify-between border border-emerald-950/10 bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-md transition duration-200"
                    >
                      <div>
                        {/* 楽天アイキャッチ画像 */}
                        <div className="aspect-video relative overflow-hidden bg-emerald-50 border-b border-emerald-950/5">
                          {post.image ? (
                            <img
                              src={post.image}
                              alt={`${post.hotel_name}（${post.area || prefInfo.name}）`}
                              width={600}
                              height={338}
                              className="w-full h-full object-cover"
                              loading="lazy"
                              decoding="async"
                            />
                          ) : (
                            <div className="w-full h-full flex items-center justify-center text-emerald-950/30 text-xs font-bold">
                              {post.hotel_name}
                            </div>
                          )}
                          <span className="absolute top-2 left-2 text-[9px] font-extrabold bg-teal-800 text-white px-2.5 py-0.5 rounded-full shadow">
                            {post.area || prefInfo.name}
                          </span>
                          {post.price && (
                            <span className="absolute bottom-2 right-2 text-[9px] font-black bg-slate-900/90 text-amber-300 px-2 py-0.5 rounded">
                              {Number.isFinite(Number(post.price)) && Number(post.price) > 0 ? (Number.isFinite(Number(post.price)) && Number(post.price) > 0 ? `¥${Number(post.price).toLocaleString()}〜` : "料金は要確認") : "料金は要確認"}
                            </span>
                          )}
                        </div>

                        {/* 宿情報 */}
                        <div className="p-4 space-y-2">
                          <div className="flex items-center justify-between text-[9px] font-bold text-emerald-950/40">
                            <span>{post.area || prefInfo.name}</span>
                            {post.rating && (
                              <span className="text-amber-600 font-extrabold">
                                ⭐ {post.rating}
                              </span>
                            )}
                          </div>
                          <h4 className="text-xs md:text-sm font-black font-journal-serif text-emerald-950">{post.hotel_name}</h4>
                          {post.hotelSpecial && (
                            <p className="text-[11px] text-emerald-950/70 font-medium">
                              {post.hotelSpecial}
                            </p>
                          )}
                        </div>
                      </div>

                      {/* 予約＆ルポ記事導線 */}
                      <div className="p-4 pt-0 space-y-2">
                        <a
                          href={post.affiliate_url}
                          target="_blank"
                          rel="sponsored noopener noreferrer"
                          className="block w-full text-center py-2.5 text-xs font-black text-white bg-gradient-to-r from-red-600 via-rose-600 to-amber-600 hover:from-red-500 hover:to-amber-500 rounded-xl shadow-md transition duration-200 border border-white/20 flex items-center justify-center gap-1"
                        >
                          <span>空室・最安値プランを見る</span>
                          <span className="text-[11px]">≫</span>
                        </a>
                        {!post.isDirectRakuten && (
                          <Link
                            href={`/posts/${post.id}/`}
                            className="block w-full text-center py-2 text-[11px] font-bold text-teal-900 bg-teal-50 hover:bg-teal-100 rounded-xl transition border border-teal-800/20"
                          >
                            🧭 宿泊ルポ記事を読む
                          </Link>
                        )}
                      </div>
                    </article>
                  ))}
                </div>
              </div>

              {/* ◯◯県の他のおすすめ情報を見る ボタン */}
              <div className="pt-2 text-center">
                <Link
                  href="/prefectures/"
                  className="inline-flex items-center gap-2 text-xs font-bold text-teal-900 bg-emerald-50/80 hover:bg-teal-100 border border-teal-800/20 px-6 py-2.5 rounded-full transition shadow-sm"
                >
                  <span>🧭</span>
                  <span>{prefInfo.name}の他のおすすめ観光・宿情報を見る</span>
                  <span>→</span>
                </Link>
              </div>
            </section>
          );
        })}
      </div>

      {/* 🏮 東京「浅草 徹底観光ガイド」新設セクション */}
      {prefInfo.slug === "tokyo" && (
        <section id="asakusa-guide" className="bg-white border border-slate-200 rounded-3xl p-6 md:p-8 shadow-xs space-y-8">
          <div className="space-y-2 border-b border-slate-100 pb-4">
            <span className="text-[11px] font-black uppercase tracking-wider text-emerald-800 bg-emerald-50 px-2.5 py-1 rounded inline-block">
              ASAKUSA AREA GUIDE
            </span>
            <h2 className="text-2xl md:text-3xl font-black font-journal-serif text-emerald-950">
              浅草 徹底観光ガイド
            </h2>
            <p className="text-xs md:text-sm text-emerald-950/80 leading-relaxed font-medium">
              浅草で有名なものといえば、仲見世の揚げまんじゅう・大学いもと江戸前天丼。下町の名物グルメを実データとともに紹介します。
            </p>
          </div>

          <div className="space-y-8 bg-stone-50/70 border border-stone-200 rounded-2xl p-5 md:p-6">
            {/* セクション内目次 */}
            <nav aria-label="浅草エリアガイド目次" className="bg-white border border-stone-200 rounded-xl p-4 space-y-2">
              <p className="text-xs font-black text-emerald-950">📌 浅草エリアガイド目次（ページ内ジャンプ）</p>
              <div className="flex flex-wrap gap-2 text-xs">
                <a href="#asakusa-timetable" className="px-2.5 py-1 bg-emerald-50 text-emerald-900 rounded-lg hover:bg-emerald-100 font-bold">1. 観光タイムテーブル</a>
                <a href="#asakusa-tabearuki" className="px-2.5 py-1 bg-emerald-50 text-emerald-900 rounded-lg hover:bg-emerald-100 font-bold">2. 仲見世・浅草の食べ歩き</a>
                <a href="#asakusa-lunch" className="px-2.5 py-1 bg-emerald-50 text-emerald-900 rounded-lg hover:bg-emerald-100 font-bold">3. 浅草の老舗で昼食</a>
                <a href="#asakusa-cafe" className="px-2.5 py-1 bg-emerald-50 text-emerald-900 rounded-lg hover:bg-emerald-100 font-bold">4. 浅草の喫茶・甘味</a>
                <a href="#asakusa-hoppy" className="px-2.5 py-1 bg-emerald-50 text-emerald-900 rounded-lg hover:bg-emerald-100 font-bold">5. 夜はホッピー通り</a>
                <a href="#asakusa-hotels" className="px-2.5 py-1 bg-emerald-50 text-emerald-900 rounded-lg hover:bg-emerald-100 font-bold">6. 浅草・田原町周辺の宿</a>
                <a href="#asakusa-spots" className="px-2.5 py-1 bg-emerald-50 text-emerald-900 rounded-lg hover:bg-emerald-100 font-bold">7. 周辺スポット一覧</a>
                <a href="#asakusa-transport" className="px-2.5 py-1 bg-emerald-50 text-emerald-900 rounded-lg hover:bg-emerald-100 font-bold">8. 移動の選択肢</a>
              </div>
            </nav>

            {/* 1. 観光タイムテーブル */}
            <div id="asakusa-timetable" className="space-y-4">
              <h3 className="text-lg font-black text-emerald-950 border-b border-stone-200 pb-2">
                1. 浅草の観光タイムテーブル（時刻は目安）
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="bg-white border border-stone-200 rounded-xl p-4 space-y-2">
                  <h4 className="font-bold text-sm text-teal-900">🚶 観光客パターン</h4>
                  <ul className="text-xs text-stone-700 space-y-1.5 leading-relaxed">
                    <li><strong>9:00</strong> 雷門から仲見世通りへ</li>
                    <li><strong>9:30</strong> 浅草寺にお参り</li>
                    <li><strong>10:30</strong> 仲見世で名物を食べ比べ</li>
                    <li><strong>12:00</strong> 老舗の天丼で昼食</li>
                    <li><strong>14:00</strong> かっぱ橋道具街</li>
                    <li><strong>15:30</strong> フルーツパーラーでパフェ</li>
                    <li><strong>17:00</strong> 隅田川沿いから東京スカイツリーの夕景</li>
                    <li><strong>18:30</strong> ホッピー通りで煮込みと一杯</li>
                    <li><strong>夜</strong> <a href="#asakusa-hotels" className="text-teal-800 underline font-bold">浅草・田原町周辺の宿</a>へ</li>
                  </ul>
                </div>
                <div className="bg-white border border-stone-200 rounded-xl p-4 space-y-2">
                  <h4 className="font-bold text-sm text-amber-900">🏮 地元デートパターン</h4>
                  <ul className="text-xs text-stone-700 space-y-1.5 leading-relaxed">
                    <li><strong>13:00</strong> 浅草集合</li>
                    <li><strong>14:00</strong> 仲見世と新仲見世をぶらぶら</li>
                    <li><strong>15:00</strong> フルーツパーラーでお茶</li>
                    <li><strong>16:30</strong> 隅田川沿いを散歩</li>
                    <li><strong>18:00</strong> ホッピー通りではしご酒、締めに牛めし</li>
                  </ul>
                </div>
              </div>
              <p className="text-xs text-stone-600 bg-white border border-stone-200 rounded-lg p-3">
                ※仲見世通りのマナーとして、食べ物は歩きながら食べず、買った店の前で食べるようにしてください。
              </p>
            </div>

            {/* 2. 仲見世・浅草の食べ歩き名物 */}
            <div id="asakusa-tabearuki" className="space-y-3">
              <h3 className="text-lg font-black text-emerald-950 border-b border-stone-200 pb-2">
                2. 仲見世・浅草の食べ歩き名物（5軒）
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                <div className="bg-white border border-stone-200 rounded-xl p-4 space-y-1.5">
                  <h4 className="font-bold text-sm text-stone-900">大学いも千葉屋</h4>
                  <p className="text-xs text-stone-600">花やしき裏手・言問通り。昭和25年創業。蜜たっぷりの大学いもと切り揚げ。</p>
                  <p className="text-xs font-bold text-amber-700">★4.5（口コミ1,045件）</p>
                  <a href="https://www.google.com/maps/search/?api=1&query=%E5%A4%A7%E5%AD%A6%E3%81%84%E3%82%82%E5%8D%83%E8%91%89%E5%B1%8B+%E5%8F%B0%E6%9D%B1%E5%8C%BA%E6%B5%85%E8%8D%89" target="_blank" rel="noopener noreferrer" className="inline-block text-xs text-teal-800 underline font-semibold">Googleマップ ↗</a>
                </div>
                <div className="bg-white border border-stone-200 rounded-xl p-4 space-y-1.5">
                  <h4 className="font-bold text-sm text-stone-900">杵屋 仲見世本店</h4>
                  <p className="text-xs text-stone-600">揚げおかきが看板。週末は店頭で揚げたても。</p>
                  <p className="text-xs font-bold text-amber-700">★4.4（口コミ102件）</p>
                  <a href="https://www.google.com/maps/search/?api=1&query=%E6%9D%B5%E5%B1%8B+%E4%BB%B2%E8%A6%8B%E4%B8%96%E6%9C%AC%E5%BA%97+%E5%8F%B0%E6%9D%B1%E5%8C%BA%E6%B5%85%E8%8D%89" target="_blank" rel="noopener noreferrer" className="inline-block text-xs text-teal-800 underline font-semibold">Googleマップ ↗</a>
                </div>
                <div className="bg-white border border-stone-200 rounded-xl p-4 space-y-1.5">
                  <h4 className="font-bold text-sm text-stone-900">木村家人形焼本舗</h4>
                  <p className="text-xs text-stone-600">人形焼の老舗。</p>
                  <p className="text-xs font-bold text-amber-700">★4.2（口コミ145件）</p>
                  <a href="https://www.google.com/maps/search/?api=1&query=%E6%9C%A8%E6%9D%91%E5%AE%B6%E4%BA%BA%E5%BD%A2%E7%84%BC%E6%9C%AC%E8%88%97+%E5%8F%B0%E6%9D%B1%E5%8C%BA%E6%B5%85%E8%8D%89" target="_blank" rel="noopener noreferrer" className="inline-block text-xs text-teal-800 underline font-semibold">Googleマップ ↗</a>
                </div>
                <div className="bg-white border border-stone-200 rounded-xl p-4 space-y-1.5">
                  <h4 className="font-bold text-sm text-stone-900">浅草九重</h4>
                  <p className="text-xs text-stone-600">最高級のごま油でその場で揚げるあげまんじゅう。1個200円〜、味は13種類。</p>
                  <a href="https://www.google.com/maps/search/?api=1&query=%E6%B5%85%E8%8D%89%E4%B9%9D%E9%87%8D+%E5%8F%B0%E6%9D%B1%E5%8C%BA%E6%B5%85%E8%8D%89" target="_blank" rel="noopener noreferrer" className="inline-block text-xs text-teal-800 underline font-semibold">Googleマップ ↗</a>
                </div>
                <div className="bg-white border border-stone-200 rounded-xl p-4 space-y-1.5">
                  <h4 className="font-bold text-sm text-stone-900">おいもやさん興伸 浅草仲見世店</h4>
                  <p className="text-xs text-stone-600">大学いも200g 740円〜。スイートポテト1個370円。</p>
                  <a href="https://www.google.com/maps/search/?api=1&query=%E3%81%8A%E3%81%84%E3%82%82%E3%82%84%E3%81%95%E3%82%93%E8%88%88%E4%BC%B8+%E6%B5%85%E8%8D%89%E4%BB%B2%E8%A6%8B%E4%B8%96%E5%BA%97+%E5%8F%B0%E6%9D%B1%E5%8C%BA%E6%B5%85%E8%8D%89" target="_blank" rel="noopener noreferrer" className="inline-block text-xs text-teal-800 underline font-semibold">Googleマップ ↗</a>
                </div>
              </div>
            </div>

            {/* 3. 浅草の老舗で昼食 */}
            <div id="asakusa-lunch" className="space-y-3">
              <h3 className="text-lg font-black text-emerald-950 border-b border-stone-200 pb-2">
                3. 浅草の老舗で昼食（2軒）
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                <div className="bg-white border border-stone-200 rounded-xl p-4 space-y-1.5">
                  <h4 className="font-bold text-sm text-stone-900">大黒家天麩羅 本店</h4>
                  <p className="text-xs text-stone-600">明治20年創業。ごま油だけで揚げ、濃い甘辛ダレにくぐらせる江戸前天丼が名物。予算の目安2,000円〜。</p>
                  <a href="https://www.google.com/maps/search/?api=1&query=%E5%A4%A7%E9%BB%92%E5%AE%B6%E5%A4%A9%E9%BA%A9%E7%BE%85+%E6%9C%AC%E5%BA%97+%E5%8F%B0%E6%9D%B1%E5%8C%BA%E6%B5%85%E8%8D%89" target="_blank" rel="noopener noreferrer" className="inline-block text-xs text-teal-800 underline font-semibold">Googleマップ ↗</a>
                </div>
                <div className="bg-white border border-stone-200 rounded-xl p-4 space-y-1.5">
                  <h4 className="font-bold text-sm text-stone-900">雷門 三定</h4>
                  <p className="text-xs text-stone-600">天保8年（1837年）創業。現存する日本最古の天ぷら屋として知られる。</p>
                  <a href="https://www.google.com/maps/search/?api=1&query=%E9%9B%B7%E9%96%80+%E4%B8%89%E5%AE%9A+%E5%8F%B0%E6%9D%B1%E5%8C%BA%E6%B5%85%E8%8D%89" target="_blank" rel="noopener noreferrer" className="inline-block text-xs text-teal-800 underline font-semibold">Googleマップ ↗</a>
                </div>
              </div>
            </div>

            {/* 4. 浅草の喫茶・甘味 */}
            <div id="asakusa-cafe" className="space-y-3">
              <h3 className="text-lg font-black text-emerald-950 border-b border-stone-200 pb-2">
                4. 浅草の喫茶・甘味（2軒）
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                <div className="bg-white border border-stone-200 rounded-xl p-4 space-y-1.5">
                  <h4 className="font-bold text-sm text-stone-900">フルーツパーラーゴトー</h4>
                  <p className="text-xs text-stone-600">昭和21年創業。季節の果物のパフェとフルーツサンド。</p>
                  <a href="https://www.google.com/maps/search/?api=1&query=%E3%83%95%E3%83%AB%E3%83%BC%E3%83%84%E3%83%91%E3%83%BC%E3%83%A9%E3%83%BC%E3%82%B4%E3%83%88%E3%83%BC+%E5%8F%B0%E6%9D%B1%E5%8C%BA%E6%B5%85%E8%8D%89" target="_blank" rel="noopener noreferrer" className="inline-block text-xs text-teal-800 underline font-semibold">Googleマップ ↗</a>
                </div>
                <div className="bg-white border border-stone-200 rounded-xl p-4 space-y-1.5">
                  <h4 className="font-bold text-sm text-stone-900">パンのペリカン</h4>
                  <p className="text-xs text-stone-600">昭和17年創業。食パンとロールパンだけを焼き続けるパン店。</p>
                  <a href="https://www.google.com/maps/search/?api=1&query=%E3%83%91%E3%83%B3%E3%81%AE%E3%83%9A%E3%83%AA%E3%82%AB%E3%83%B3+%E5%8F%B0%E6%9D%B1%E5%8C%BA" target="_blank" rel="noopener noreferrer" className="inline-block text-xs text-teal-800 underline font-semibold">Googleマップ ↗</a>
                </div>
              </div>
            </div>

            {/* 5. 夜はホッピー通り */}
            <div id="asakusa-hoppy" className="space-y-3">
              <h3 className="text-lg font-black text-emerald-950 border-b border-stone-200 pb-2">
                5. 夜はホッピー通り（2軒）
              </h3>
              <p className="text-xs text-stone-700 leading-relaxed">
                浅草寺の西側に大衆酒場が並ぶ通りで、牛すじ煮込みとホッピー（焼酎を割るビールテイスト飲料）が名物です。「煮込み通り」の別名があり、昼から店先の席で飲めるのも魅力です。
              </p>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                <div className="bg-white border border-stone-200 rounded-xl p-4 space-y-1.5">
                  <h4 className="font-bold text-sm text-stone-900">正ちゃん</h4>
                  <p className="text-xs text-stone-600">1951年（昭和26年）創業。創業時から継ぎ足す牛煮込みが看板で、ご飯にかけた「牛めし」も名物。住所：台東区浅草2-7-13。</p>
                  <a href="https://www.google.com/maps/search/?api=1&query=%E6%AD%A3%E3%81%A1%E3%82%83%E3%82%93+%E5%8F%B0%E6%9D%B1%E5%8C%BA%E6%B5%85%E8%8D%892-7-13" target="_blank" rel="noopener noreferrer" className="inline-block text-xs text-teal-800 underline font-semibold">Googleマップ ↗</a>
                </div>
                <div className="bg-white border border-stone-200 rounded-xl p-4 space-y-1.5">
                  <h4 className="font-bold text-sm text-stone-900">鈴芳</h4>
                  <p className="text-xs text-stone-600">韓国風のピリ辛牛すじ煮込み。正ちゃんの甘辛と食べ比べるはしごが定番。</p>
                  <a href="https://www.google.com/maps/search/?api=1&query=%E9%88%B4%E8%8A%B3+%E5%8F%B0%E6%9D%B1%E5%8C%BA%E6%B5%85%E8%8D%89" target="_blank" rel="noopener noreferrer" className="inline-block text-xs text-teal-800 underline font-semibold">Googleマップ ↗</a>
                </div>
              </div>
            </div>

            {/* 6. 浅草・田原町周辺の宿 */}
            <div id="asakusa-hotels" className="space-y-3">
              <h3 className="text-lg font-black text-emerald-950 border-b border-stone-200 pb-2">
                6. 浅草・田原町周辺の宿（4軒／朝食プランのある宿で朝の浅草散策も快適）
              </h3>
              <p className="text-xs text-stone-600 leading-relaxed">
                浅草周辺の新しいホテルでは美容家電を揃えた客室も多いため、ドライヤーの風量やブランドが気になる方は<a href="/posts/hotel-dryer-power-refa-dyson-hotels-guide/" className="text-teal-800 underline font-semibold">ホテルのドライヤー出力・リファ／ダイソン導入ガイド</a>をあわせてご覧ください。
              </p>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                <div className="bg-white border border-stone-200 rounded-xl p-4 space-y-1">
                  <h4 className="font-bold text-sm text-stone-900">変なホテルプレミア東京 浅草田原町</h4>
                  <p className="text-xs font-bold text-amber-700">★4.32（口コミ564件）／ ¥4,920〜</p>
                </div>
                <div className="bg-white border border-stone-200 rounded-xl p-4 space-y-1">
                  <h4 className="font-bold text-sm text-stone-900">
                    <a href="https://hb.afl.rakuten.co.jp/hgc/54d2a438.4bc4abc2.54d2a439.aa1be583/?pc=https%3A%2F%2Ftravel.rakuten.co.jp%2FHOTEL%2F176643%2F176643.html" target="_blank" rel="sponsored noopener noreferrer" className="text-teal-900 underline hover:text-teal-700">
                      天然温泉 凌雲の湯 御宿 野乃浅草（ドーミーイン・御宿野乃 ホテルズグループ） ↗（PR）
                    </a>
                  </h4>
                  <p className="text-xs font-bold text-amber-700">★4.47（口コミ950件）／ ¥13,280〜</p>
                </div>
                <div className="bg-white border border-stone-200 rounded-xl p-4 space-y-1">
                  <h4 className="font-bold text-sm text-stone-900">
                    <a href="https://hb.afl.rakuten.co.jp/hgc/54d2a438.4bc4abc2.54d2a439.aa1be583/?pc=https%3A%2F%2Ftravel.rakuten.co.jp%2FHOTEL%2F179075%2F179075.html" target="_blank" rel="sponsored noopener noreferrer" className="text-teal-900 underline hover:text-teal-700">
                      浅草東武ホテル ↗（PR）
                    </a>
                  </h4>
                  <p className="text-xs font-bold text-amber-700">★4.21（口コミ481件）／ ¥11,890〜</p>
                </div>
                <div className="bg-white border border-stone-200 rounded-xl p-4 space-y-1">
                  <h4 className="font-bold text-sm text-stone-900">
                    <a href="https://hb.afl.rakuten.co.jp/hgc/54d2a438.4bc4abc2.54d2a439.aa1be583/?pc=https%3A%2F%2Ftravel.rakuten.co.jp%2FHOTEL%2F819%2F819.html" target="_blank" rel="sponsored noopener noreferrer" className="text-teal-900 underline hover:text-teal-700">
                      展望大浴場あさひ湯 ドーミーインＥＸＰＲＥＳＳ浅草（ドーミーイン・御宿野乃 ホテルズグループ） ↗（PR）
                    </a>
                  </h4>
                  <p className="text-xs font-bold text-amber-700">★4.18（口コミ3,991件）／ ¥8,222〜</p>
                </div>
              </div>
            </div>

            {/* 7. 周辺スポット一覧 */}
            <div id="asakusa-spots" className="space-y-3">
              <h3 className="text-lg font-black text-emerald-950 border-b border-stone-200 pb-2">
                7. 周辺スポット一覧
              </h3>
              <ul className="grid grid-cols-1 md:grid-cols-3 gap-2.5 text-xs">
                <li className="bg-white border border-stone-200 rounded-xl p-3 space-y-1">
                  <p className="font-bold text-stone-900">雷門</p>
                  <p className="text-stone-600">大提灯で知られる浅草の象徴的な入口。</p>
                  <a href="https://www.google.com/maps/search/?api=1&query=%E9%9B%B7%E9%96%80+%E5%8F%B0%E6%9D%B1%E5%8C%BA%E6%B5%85%E8%8D%89" target="_blank" rel="noopener noreferrer" className="text-teal-800 underline font-semibold">Googleマップ ↗</a>
                </li>
                <li className="bg-white border border-stone-200 rounded-xl p-3 space-y-1">
                  <p className="font-bold text-stone-900">仲見世通り</p>
                  <p className="text-stone-600">雷門から浅草寺へ続く日本有数の門前商店街。</p>
                  <a href="https://www.google.com/maps/search/?api=1&query=%E4%BB%B2%E8%A6%8B%E4%B8%96%E9%80%9A%E3%82%8A+%E5%8F%B0%E6%9D%B1%E5%8C%BA%E6%B5%85%E8%8D%89" target="_blank" rel="noopener noreferrer" className="text-teal-800 underline font-semibold">Googleマップ ↗</a>
                </li>
                <li className="bg-white border border-stone-200 rounded-xl p-3 space-y-1">
                  <p className="font-bold text-stone-900">浅草寺・宝蔵門</p>
                  <p className="text-stone-600">都内最古の寺院・本堂と大わらじの宝蔵門。</p>
                  <a href="https://www.google.com/maps/search/?api=1&query=%E6%B5%85%E8%8D%89%E5%AF%BA+%E5%8F%B0%E6%9D%B1%E5%8C%BA%E6%B5%85%E8%8D%89" target="_blank" rel="noopener noreferrer" className="text-teal-800 underline font-semibold">Googleマップ ↗</a>
                </li>
                <li className="bg-white border border-stone-200 rounded-xl p-3 space-y-1">
                  <p className="font-bold text-stone-900">浅草文化観光センター（8階展望テラスは雷門を見下ろす穴場ビュー）</p>
                  <p className="text-stone-600">雷門向かい。8階展望テラスから浅草を一望。</p>
                  <a href="https://www.google.com/maps/search/?api=1&query=%E6%B5%85%E8%8D%89%E6%96%87%E5%8C%96%E8%A6%B3%E5%85%89%E3%82%BB%E3%83%B3%E3%82%BF%E3%83%BC+%E5%8F%B0%E6%9D%B1%E5%8C%BA%E6%B5%85%E8%8D%89" target="_blank" rel="noopener noreferrer" className="text-teal-800 underline font-semibold">Googleマップ ↗</a>
                </li>
                <li className="bg-white border border-stone-200 rounded-xl p-3 space-y-1">
                  <p className="font-bold text-stone-900">浅草花やしき</p>
                  <p className="text-stone-600">日本最古の遊園地。レトロなアトラクションが人気。</p>
                  <a href="https://www.google.com/maps/search/?api=1&query=%E6%B5%85%E8%8D%89%E8%8A%B1%E3%82%84%E3%81%97%E3%81%8D+%E5%8F%B0%E6%9D%B1%E5%8C%BA%E6%B5%85%E8%8D%89" target="_blank" rel="noopener noreferrer" className="text-teal-800 underline font-semibold">Googleマップ ↗</a>
                </li>
                <li className="bg-white border border-stone-200 rounded-xl p-3 space-y-1">
                  <p className="font-bold text-stone-900">隅田川・吾妻橋</p>
                  <p className="text-stone-600">スカイツリーと川沿いの夕景を望む散策スポット。</p>
                  <a href="https://www.google.com/maps/search/?api=1&query=%E5%90%BE%E5%A6%BB%E6%A9%8B+%E5%8F%B0%E6%9D%B1%E5%8C%BA" target="_blank" rel="noopener noreferrer" className="text-teal-800 underline font-semibold">Googleマップ ↗</a>
                </li>
                <li className="bg-white border border-stone-200 rounded-xl p-3 space-y-1">
                  <p className="font-bold text-stone-900">東京スカイツリー</p>
                  <p className="text-stone-600">浅草から徒歩や東武線でアクセスできる展望塔。</p>
                  <a href="https://www.google.com/maps/search/?api=1&query=%E6%9D%B1%E4%BA%AC%E3%82%B9%E3%82%AB%E3%82%A4%E3%83%84%E3%83%AA%E3%83%BC" target="_blank" rel="noopener noreferrer" className="text-teal-800 underline font-semibold">Googleマップ ↗</a>
                </li>
                <li className="bg-white border border-stone-200 rounded-xl p-3 space-y-1">
                  <p className="font-bold text-stone-900">かっぱ橋道具街</p>
                  <p className="text-stone-600">調理器具や食器、食品サンプルが揃う問屋街。</p>
                  <a href="https://www.google.com/maps/search/?api=1&query=%E3%81%8B%E3%81%A3%E3%81%B1%E6%A9%8B%E9%81%93%E5%85%B7%E8%A1%97+%E5%8F%B0%E6%9D%B1%E5%8C%BA" target="_blank" rel="noopener noreferrer" className="text-teal-800 underline font-semibold">Googleマップ ↗</a>
                </li>
                <li className="bg-white border border-stone-200 rounded-xl p-3 space-y-1">
                  <p className="font-bold text-stone-900">ホッピー通り</p>
                  <p className="text-stone-600">牛すじ煮込みとホッピーで賑わう大衆酒場街。</p>
                  <a href="https://www.google.com/maps/search/?api=1&query=%E3%83%9B%E3%83%83%E3%83%94%E3%83%BC%E9%80%9A%E3%82%8A+%E5%8F%B0%E6%9D%B1%E5%8C%BA%E6%B5%85%E8%8D%89" target="_blank" rel="noopener noreferrer" className="text-teal-800 underline font-semibold">Googleマップ ↗</a>
                </li>
              </ul>
            </div>

            {/* 8. 移動の選択肢ブロック */}
            <div id="asakusa-transport" className="bg-white border border-stone-200 rounded-xl p-4 space-y-2">
              <h3 className="text-base font-black text-emerald-950">
                8. 移動の選択肢
              </h3>
              <p className="text-xs text-stone-700 leading-relaxed">
                浅草周辺は<strong>電車（銀座線・都営浅草線・東武スカイツリーライン・つくばエクスプレス）と徒歩が基本</strong>で、レンタカーは不要です。なお、浅草寺の早朝は人が少なく、仲見世の店が開く前の静かな参拝ができます。
              </p>
            </div>

            <p className="text-[11px] text-stone-500 border-t border-stone-200 pt-3">
              ※情報の確認日：2026年12月8日。価格・営業時間は変更される場合があります。最新の営業時間はGoogleマップでご確認ください。
            </p>
          </div>
        </section>
      )}

      {/* 📝 北海道ページ限定 編集層（選び方＋実データTOP10） */}
      {prefInfo.slug === "hokkaido" && (
        <section className="bg-white border border-slate-200 rounded-3xl p-6 md:p-8 shadow-xs space-y-8">
          <div className="space-y-2 border-b border-slate-100 pb-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="text-[11px] font-black uppercase tracking-wider text-emerald-800 bg-emerald-50 px-2.5 py-1 rounded inline-block">
                HOKKAIDO HOTEL SELECTION GUIDE
              </span>
              <span className="text-xs font-bold text-slate-500">2026年12月7日更新</span>
            </div>
            <h2 className="text-xl md:text-2xl font-black text-slate-900">
              北海道で失敗しない宿の選び方（エリア別・目的別の向き不向き）
            </h2>
            <p className="text-sm text-slate-600 leading-relaxed">
              広大な北海道では、移動時間や冬の路面状況も踏まえて拠点エリアを決めることが重要です。都市観光・温泉療養・海鮮グルメなど、旅の目的に合わせてエリアを選びましょう。
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200 space-y-2">
              <h3 className="font-bold text-slate-900 text-sm md:text-base">① 札幌駅・大通・すすきのエリア</h3>
              <p className="text-xs text-slate-600 leading-relaxed">
                新千歳空港からのJRアクセスが良く、ビジネス出張や道内周遊の拠点に最適です。地下歩行空間で駅直結のホテルも多く、雪の日でも快適に移動できます。
              </p>
            </div>
            <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200 space-y-2">
              <h3 className="font-bold text-slate-900 text-sm md:text-base">② 函館・湯の川・小樽エリア</h3>
              <p className="text-xs text-slate-600 leading-relaxed">
                海鮮朝食が人気のホテルや異国情緒あふれる街並みを楽しみたい方に向いています。函館では湯の川温泉と市街地観光の両立も可能です。
              </p>
            </div>
            <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200 space-y-2">
              <h3 className="font-bold text-slate-900 text-sm md:text-base">③ 登別・定山渓・洞爺湖エリア</h3>
              <p className="text-xs text-slate-600 leading-relaxed">
                豊富な泉質と大型温泉旅館を満喫する温泉目的の旅行に最適です。札幌や新千歳空港からの送迎バスを運行する宿も多く、冬場の移動も安心です。
              </p>
            </div>
          </div>

          <div className="space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 pb-2">
              <h3 className="text-lg md:text-xl font-black text-slate-900">
                北海道内の人気ホテル・温泉宿 口コミ件数TOP10（2026年12月7日更新）
              </h3>
              <span className="text-xs text-slate-500">※北海道所在・評価ありの楽天トラベル実データより集計</span>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-xs md:text-sm text-left border-collapse border border-slate-200 min-w-[640px]">
                <thead>
                  <tr className="bg-slate-100 text-slate-800 font-bold">
                    <th className="border border-slate-200 p-3 w-14 text-center">順位</th>
                    <th className="border border-slate-200 p-3">ホテル・宿名・所在地</th>
                    <th className="border border-slate-200 p-3 w-28">主な特徴</th>
                    <th className="border border-slate-200 p-3 w-24 text-center">評価</th>
                    <th className="border border-slate-200 p-3 w-28 text-right">口コミ件数</th>
                    <th className="border border-slate-200 p-3 w-28 text-right">料金目安</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  <tr>
                    <td className="border border-slate-200 p-3 text-center font-black text-emerald-800">1位</td>
                    <td className="border border-slate-200 p-3"><span className="font-bold text-slate-900">ホテルグレイスリー札幌</span><br/><span className="text-[11px] text-slate-500">北海道札幌市中央区北4条西4丁目</span></td>
                    <td className="border border-slate-200 p-3 text-xs text-slate-600">札幌駅直結</td>
                    <td className="border border-slate-200 p-3 text-center font-bold text-amber-700">★4.36</td>
                    <td className="border border-slate-200 p-3 text-right font-mono">5,383件</td>
                    <td className="border border-slate-200 p-3 text-right font-mono">¥6,450〜</td>
                  </tr>
                  <tr className="bg-slate-50/50">
                    <td className="border border-slate-200 p-3 text-center font-black text-emerald-800">2位</td>
                    <td className="border border-slate-200 p-3"><span className="font-bold text-slate-900">リッチモンドホテル札幌駅前</span><br/><span className="text-[11px] text-slate-500">北海道札幌市中央区北3西1丁目1-7</span></td>
                    <td className="border border-slate-200 p-3 text-xs text-slate-600">札幌駅前</td>
                    <td className="border border-slate-200 p-3 text-center font-bold text-amber-700">★4.32</td>
                    <td className="border border-slate-200 p-3 text-right font-mono">4,788件</td>
                    <td className="border border-slate-200 p-3 text-right font-mono">¥6,150〜</td>
                  </tr>
                  <tr>
                    <td className="border border-slate-200 p-3 text-center font-black text-emerald-800">3位</td>
                    <td className="border border-slate-200 p-3"><span className="font-bold text-slate-900">ホテルルートイン 札幌駅前北口</span><br/><span className="text-[11px] text-slate-500">北海道札幌市北区北7条西4-2-2</span></td>
                    <td className="border border-slate-200 p-3 text-xs text-slate-600">札幌駅・大浴場</td>
                    <td className="border border-slate-200 p-3 text-center font-bold text-amber-700">★4.05</td>
                    <td className="border border-slate-200 p-3 text-right font-mono">3,969件</td>
                    <td className="border border-slate-200 p-3 text-right font-mono">¥8,250〜</td>
                  </tr>
                  <tr className="bg-slate-50/50">
                    <td className="border border-slate-200 p-3 text-center font-bold text-slate-700">4位</td>
                    <td className="border border-slate-200 p-3"><span className="font-bold text-slate-900">登別温泉 第一滝本館</span><br/><span className="text-[11px] text-slate-500">北海道登別市登別温泉町55</span></td>
                    <td className="border border-slate-200 p-3 text-xs text-slate-600">登別・名湯</td>
                    <td className="border border-slate-200 p-3 text-center font-bold text-amber-700">★4.56</td>
                    <td className="border border-slate-200 p-3 text-right font-mono">3,787件</td>
                    <td className="border border-slate-200 p-3 text-right font-mono">¥13,000〜</td>
                  </tr>
                  <tr>
                    <td className="border border-slate-200 p-3 text-center font-bold text-slate-700">5位</td>
                    <td className="border border-slate-200 p-3"><span className="font-bold text-slate-900">ホテル京阪 札幌</span><br/><span className="text-[11px] text-slate-500">北海道札幌市北区北6条西6丁目1-9</span></td>
                    <td className="border border-slate-200 p-3 text-xs text-slate-600">札幌駅・大浴場</td>
                    <td className="border border-slate-200 p-3 text-center font-bold text-amber-700">★4.38</td>
                    <td className="border border-slate-200 p-3 text-right font-mono">3,638件</td>
                    <td className="border border-slate-200 p-3 text-right font-mono">¥6,000〜</td>
                  </tr>
                  <tr className="bg-slate-50/50">
                    <td className="border border-slate-200 p-3 text-center font-bold text-slate-700">6位</td>
                    <td className="border border-slate-200 p-3"><span className="font-bold text-slate-900">天然温泉 空沼の湯 スーパーホテル札幌・すすきの</span><br/><span className="text-[11px] text-slate-500">北海道札幌市中央区南6条西2丁目8-1</span></td>
                    <td className="border border-slate-200 p-3 text-xs text-slate-600">すすきの・温泉</td>
                    <td className="border border-slate-200 p-3 text-center font-bold text-amber-700">★4.15</td>
                    <td className="border border-slate-200 p-3 text-right font-mono">3,225件</td>
                    <td className="border border-slate-200 p-3 text-right font-mono">¥4,670〜</td>
                  </tr>
                  <tr>
                    <td className="border border-slate-200 p-3 text-center font-bold text-slate-700">7位</td>
                    <td className="border border-slate-200 p-3"><span className="font-bold text-slate-900">イマジンホテル＆リゾート函館</span><br/><span className="text-[11px] text-slate-500">北海道函館市湯川町3-1-17</span></td>
                    <td className="border border-slate-200 p-3 text-xs text-slate-600">函館・湯の川</td>
                    <td className="border border-slate-200 p-3 text-center font-bold text-amber-700">★4.44</td>
                    <td className="border border-slate-200 p-3 text-right font-mono">2,336件</td>
                    <td className="border border-slate-200 p-3 text-right font-mono">¥5,259〜</td>
                  </tr>
                  <tr className="bg-slate-50/50">
                    <td className="border border-slate-200 p-3 text-center font-bold text-slate-700">8位</td>
                    <td className="border border-slate-200 p-3"><span className="font-bold text-slate-900">プレミアホテル－ＴＳＵＢＡＫＩ－札幌</span><br/><span className="text-[11px] text-slate-500">北海道札幌市豊平区豊平4条1丁目1-1</span></td>
                    <td className="border border-slate-200 p-3 text-xs text-slate-600">札幌・高級感</td>
                    <td className="border border-slate-200 p-3 text-center font-bold text-amber-700">★4.47</td>
                    <td className="border border-slate-200 p-3 text-right font-mono">2,151件</td>
                    <td className="border border-slate-200 p-3 text-right font-mono">¥4,400〜</td>
                  </tr>
                  <tr>
                    <td className="border border-slate-200 p-3 text-center font-bold text-slate-700">9位</td>
                    <td className="border border-slate-200 p-3"><span className="font-bold text-slate-900">ホテルリソル函館</span><br/><span className="text-[11px] text-slate-500">北海道函館市若松町6-3</span></td>
                    <td className="border border-slate-200 p-3 text-xs text-slate-600">函館駅前</td>
                    <td className="border border-slate-200 p-3 text-center font-bold text-amber-700">★4.1</td>
                    <td className="border border-slate-200 p-3 text-right font-mono">2,030件</td>
                    <td className="border border-slate-200 p-3 text-right font-mono">¥4,000〜</td>
                  </tr>
                  <tr className="bg-slate-50/50">
                    <td className="border border-slate-200 p-3 text-center font-bold text-slate-700">10位</td>
                    <td className="border border-slate-200 p-3"><span className="font-bold text-slate-900">ＦＯＲＺＡ ホテルフォルツァ札幌駅前</span><br/><span className="text-[11px] text-slate-500">北海道札幌市中央区北三条西2丁目1-1</span></td>
                    <td className="border border-slate-200 p-3 text-xs text-slate-600">札幌駅前</td>
                    <td className="border border-slate-200 p-3 text-center font-bold text-amber-700">★4.45</td>
                    <td className="border border-slate-200 p-3 text-right font-mono">1,029件</td>
                    <td className="border border-slate-200 p-3 text-right font-mono">¥6,460〜</td>
                  </tr>
                </tbody>
              </table>
            </div>
            <p className="text-[11px] text-slate-500">
              ※上記は2026年12月7日更新時点の楽天トラベル登録データ（北海道所在・評価ありの楽天トラベル実データより集計）です。料金は1名あたりの目安であり、宿泊日やプランにより変動します。
            </p>
          </div>
        </section>
      )}



      {/* 🌺 沖縄「那覇・国際通り 徹底観光ガイド」新設セクション */}
      {prefInfo.slug === "okinawa" && (
        <section id="naha-guide" className="bg-white border border-slate-200 rounded-3xl p-6 md:p-8 shadow-xs space-y-8">
          <div className="space-y-2 border-b border-slate-100 pb-4">
            <span className="text-[11px] font-black uppercase tracking-wider text-emerald-800 bg-emerald-50 px-2.5 py-1 rounded inline-block">
              NAHA &amp; KOKUSAI-DORI AREA GUIDE
            </span>
            <h2 className="text-2xl md:text-3xl font-black font-journal-serif text-emerald-950">
              那覇・国際通り 徹底観光ガイド
            </h2>
            <p className="text-xs md:text-sm text-emerald-950/80 leading-relaxed font-medium">
              那覇・国際通りで有名なものといえば、老舗ステーキ・沖縄そば・第一牧志公設市場。沖縄らしい名物グルメと宿を紹介します。
            </p>
          </div>

          <div className="space-y-8 bg-stone-50/70 border border-stone-200 rounded-2xl p-5 md:p-6">
            {/* セクション内目次 */}
            <nav aria-label="那覇・国際通りエリアガイド目次" className="bg-white border border-stone-200 rounded-xl p-4 space-y-2">
              <p className="text-xs font-black text-emerald-950">📌 那覇・国際通りガイド目次（ページ内ジャンプ）</p>
              <div className="flex flex-wrap gap-2 text-xs">
                <a href="#naha-timetable" className="px-2.5 py-1 bg-emerald-50 text-emerald-900 rounded-lg hover:bg-emerald-100 font-bold">1. 観光タイムテーブル</a>
                <a href="#naha-steak" className="px-2.5 py-1 bg-emerald-50 text-emerald-900 rounded-lg hover:bg-emerald-100 font-bold">2. ステーキ</a>
                <a href="#naha-soba" className="px-2.5 py-1 bg-emerald-50 text-emerald-900 rounded-lg hover:bg-emerald-100 font-bold">3. 沖縄そばと食堂</a>
                <a href="#naha-market" className="px-2.5 py-1 bg-emerald-50 text-emerald-900 rounded-lg hover:bg-emerald-100 font-bold">4. 市場の味と食べ歩き</a>
                <a href="#naha-hotels" className="px-2.5 py-1 bg-emerald-50 text-emerald-900 rounded-lg hover:bg-emerald-100 font-bold">5. 那覇の宿</a>
                <a href="#naha-spots" className="px-2.5 py-1 bg-emerald-50 text-emerald-900 rounded-lg hover:bg-emerald-100 font-bold">6. 周辺スポット一覧</a>
                <a href="#naha-transport" className="px-2.5 py-1 bg-emerald-50 text-emerald-900 rounded-lg hover:bg-emerald-100 font-bold">7. 移動の選択肢</a>
              </div>
            </nav>

            {/* 1. 観光タイムテーブル */}
            <div id="naha-timetable" className="space-y-4">
              <h3 className="text-lg font-black text-emerald-950 border-b border-stone-200 pb-2">
                1. 那覇・国際通りの観光タイムテーブル（時刻は目安）
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="bg-white border border-stone-200 rounded-xl p-4 space-y-2">
                  <h4 className="font-bold text-sm text-teal-900">🚗 レンタカーで回るパターン</h4>
                  <ul className="text-xs text-stone-700 space-y-1.5 leading-relaxed">
                    <li><strong>9:00</strong> 那覇空港でレンタカーを受け取る</li>
                    <li><strong>10:00</strong> 首里城公園</li>
                    <li><strong>12:00</strong> 牧志そばで昼食（車は近隣のコインパーキングへ）</li>
                    <li><strong>13:30</strong> 第一牧志公設市場と国際通り</li>
                    <li><strong>16:00</strong> 瀬長島ウミカジテラスへドライブ</li>
                    <li><strong>18:30</strong> 那覇市内に戻ってジャッキーステーキハウスで夕食</li>
                  </ul>
                </div>
                <div className="bg-white border border-stone-200 rounded-xl p-4 space-y-2">
                  <h4 className="font-bold text-sm text-amber-900">🚝 ゆいレール・デートパターン（車なし）</h4>
                  <ul className="text-xs text-stone-700 space-y-1.5 leading-relaxed">
                    <li><strong>11:00</strong> 県庁前駅でブルーシールのアイス</li>
                    <li><strong>11:30</strong> 国際通りをぶらぶら</li>
                    <li><strong>12:30</strong> 沖縄そばの昼食</li>
                    <li><strong>15:00</strong> 壺屋やちむん通り（国際通りから一歩入った静かな穴場散策路）</li>
                    <li><strong>18:00</strong> ステーキハウス88で夕食</li>
                    <li><strong>夜</strong> 夜の国際通りを散歩して<a href="#naha-hotels" className="text-teal-800 underline font-bold">那覇の宿</a>へ</li>
                  </ul>
                </div>
              </div>
            </div>

            {/* 2. ステーキ */}
            <div id="naha-steak" className="space-y-3">
              <h3 className="text-lg font-black text-emerald-950 border-b border-stone-200 pb-2">
                2. ステーキ（2軒）
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                <div className="bg-white border border-stone-200 rounded-xl p-4 space-y-1.5">
                  <h4 className="font-bold text-sm text-stone-900">ジャッキーステーキハウス</h4>
                  <p className="text-xs text-stone-600">那覇市西で1953年から続く老舗。テンダーロインが看板で、戦後の沖縄に根づいたステーキ文化の原点とされる店。</p>
                  <a href="https://www.google.com/maps/search/?api=1&query=%E3%82%B8%E3%83%A3%E3%83%83%E3%82%AD%E3%83%BC%E3%82%B9%E3%83%86%E3%83%BC%E3%82%AD%E3%83%8F%E3%82%A6%E3%82%B9+%E9%82%A3%E8%A6%87%E5%B8%82%E8%A5%BF" target="_blank" rel="noopener noreferrer" className="inline-block text-xs text-teal-800 underline font-semibold">Googleマップ ↗</a>
                </div>
                <div className="bg-white border border-stone-200 rounded-xl p-4 space-y-1.5">
                  <h4 className="font-bold text-sm text-stone-900">ステーキハウス88 国際通り店</h4>
                  <p className="text-xs text-stone-600">国際通りにある老舗ステーキチェーンの店。部位と量を選べる。</p>
                  <a href="https://www.google.com/maps/search/?api=1&query=%E3%82%B9%E3%83%86%E3%83%BC%E3%82%AD%E3%83%8F%E3%82%A6%E3%82%B988+%E5%9B%BD%E9%9A%9B%E9%80%9A%E3%82%8A%E5%BA%97+%E9%82%A3%E8%A6%87%E5%B8%82" target="_blank" rel="noopener noreferrer" className="inline-block text-xs text-teal-800 underline font-semibold">Googleマップ ↗</a>
                </div>
              </div>
            </div>

            {/* 3. 沖縄そばと食堂 */}
            <div id="naha-soba" className="space-y-3">
              <h3 className="text-lg font-black text-emerald-950 border-b border-stone-200 pb-2">
                3. 沖縄そばと食堂（3軒）
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                <div className="bg-white border border-stone-200 rounded-xl p-4 space-y-1.5">
                  <h4 className="font-bold text-sm text-stone-900">牧志そば</h4>
                  <p className="text-xs text-stone-600">国際通りの裏路地の沖縄そば店。名物のソーキそば700円、ネギそば500円と手頃で、セルフサービス。</p>
                  <a href="https://www.google.com/maps/search/?api=1&query=%E7%89%A7%E5%BF%97%E3%81%9D%E3%81%B0+%E9%82%A3%E8%A6%87%E5%B8%82" target="_blank" rel="noopener noreferrer" className="inline-block text-xs text-teal-800 underline font-semibold">Googleマップ ↗</a>
                </div>
                <div className="bg-white border border-stone-200 rounded-xl p-4 space-y-1.5">
                  <h4 className="font-bold text-sm text-stone-900">そば街角</h4>
                  <p className="text-xs text-stone-600">昭和36年創業とされる沖縄そばの店。大きな三枚肉の三枚肉そばと、ゴーヤチャンプルー等の沖縄料理。</p>
                  <a href="https://www.google.com/maps/search/?api=1&query=%E3%81%9D%E3%81%B0%E8%A1%97%E8%A7%92+%E9%82%A3%E8%A6%87%E5%B8%82" target="_blank" rel="noopener noreferrer" className="inline-block text-xs text-teal-800 underline font-semibold">Googleマップ ↗</a>
                </div>
                <div className="bg-white border border-stone-200 rounded-xl p-4 space-y-1.5">
                  <h4 className="font-bold text-sm text-stone-900">花笠食堂</h4>
                  <p className="text-xs text-stone-600">牧志の沖縄料理の食堂。地元の人も通う定食の店。</p>
                  <a href="https://www.google.com/maps/search/?api=1&query=%E8%8A%B1%E7%AC%A0%E9%A3%9F%E5%A0%82+%E9%82%A3%E8%A6%87%E5%B8%82%E7%89%A7%E5%BF%97" target="_blank" rel="noopener noreferrer" className="inline-block text-xs text-teal-800 underline font-semibold">Googleマップ ↗</a>
                </div>
              </div>
            </div>

            {/* 4. 市場の味と食べ歩き */}
            <div id="naha-market" className="space-y-3">
              <h3 className="text-lg font-black text-emerald-950 border-b border-stone-200 pb-2">
                4. 市場の味と食べ歩き（市場＋2軒）
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                <div className="bg-white border border-stone-200 rounded-xl p-4 space-y-1.5">
                  <h4 className="font-bold text-sm text-stone-900">第一牧志公設市場</h4>
                  <p className="text-xs text-stone-600">1階で買った魚介を2階の食堂で調理してもらえる「持ち上げ」が名物。市場そのものが見どころ。</p>
                  <a href="https://www.google.com/maps/search/?api=1&query=%E7%AC%AC%E4%B8%80%E7%89%A7%E5%BF%97%E5%85%AC%E8%A8%AD%E5%B8%82%E5%A0%B4+%E9%82%A3%E8%A6%87%E5%B8%82" target="_blank" rel="noopener noreferrer" className="inline-block text-xs text-teal-800 underline font-semibold">Googleマップ ↗</a>
                </div>
                <div className="bg-white border border-stone-200 rounded-xl p-4 space-y-1.5">
                  <h4 className="font-bold text-sm text-stone-900">ポーたま 牧志市場店</h4>
                  <p className="text-xs text-stone-600">ポークたまごおにぎりの専門店。注文を受けてから作るできたてが看板。</p>
                  <a href="https://www.google.com/maps/search/?api=1&query=%E3%83%9D%E3%83%BC%E3%81%9F%E3%81%BE+%E7%89%A7%E5%BF%97%E5%B8%82%E5%A0%B4%E5%BA%97+%E9%82%A3%E8%A6%87%E5%B8%82" target="_blank" rel="noopener noreferrer" className="inline-block text-xs text-teal-800 underline font-semibold">Googleマップ ↗</a>
                </div>
                <div className="bg-white border border-stone-200 rounded-xl p-4 space-y-1.5">
                  <h4 className="font-bold text-sm text-stone-900">ブルーシール パレットくもじ店</h4>
                  <p className="text-xs text-stone-600">県庁前駅すぐ、国際通りの入り口。紅イモやシークヮーサーなど沖縄らしいフレーバーがそろう。</p>
                  <a href="https://www.google.com/maps/search/?api=1&query=%E3%83%96%E3%83%AB%E3%83%BC%E3%82%B7%E3%83%BC%E3%83%AB+%E3%83%91%E3%83%AC%E3%83%83%E3%83%88%E3%81%8F%E3%82%82%E3%81%98%E5%BA%97+%E9%82%A3%E8%A6%87%E5%B8%82" target="_blank" rel="noopener noreferrer" className="inline-block text-xs text-teal-800 underline font-semibold">Googleマップ ↗</a>
                </div>
              </div>
            </div>

            {/* 5. 那覇の宿 */}
            <div id="naha-hotels" className="space-y-3">
              <h3 className="text-lg font-black text-emerald-950 border-b border-stone-200 pb-2">
                5. 那覇の宿（4軒／朝食プランのある宿や公設市場周辺での朝ごはんもおすすめ）
              </h3>
              <p className="text-xs text-stone-600 leading-relaxed">
                那覇・国際通り周辺のリゾートやシティホテルでは海風や湿気対策としてドライヤーの性能が重要になるため、<a href="/posts/hotel-dryer-power-refa-dyson-hotels-guide/" className="text-teal-800 underline font-semibold">ホテルのドライヤー出力・リファ／ダイソン導入ガイド</a>もチェックしてみてください。
              </p>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                <div className="bg-white border border-stone-200 rounded-xl p-4 space-y-1">
                  <h4 className="font-bold text-sm text-stone-900">
                    <a href="https://hb.afl.rakuten.co.jp/hgc/54d2a438.4bc4abc2.54d2a439.aa1be583/?pc=https%3A%2F%2Ftravel.rakuten.co.jp%2FHOTEL%2F166949%2F166949.html" target="_blank" rel="sponsored noopener noreferrer" className="text-teal-900 underline hover:text-teal-700">
                      ワイズキャビン＆ホテル那覇国際通り ↗（PR）
                    </a>
                  </h4>
                  <p className="text-xs font-bold text-amber-700">★4.28（口コミ738件）／ ¥2,975〜</p>
                </div>
                <div className="bg-white border border-stone-200 rounded-xl p-4 space-y-1">
                  <h4 className="font-bold text-sm text-stone-900">
                    <a href="https://hb.afl.rakuten.co.jp/hgc/54d2a438.4bc4abc2.54d2a439.aa1be583/?pc=https%3A%2F%2Ftravel.rakuten.co.jp%2FHOTEL%2F2906%2F2906.html" target="_blank" rel="sponsored noopener noreferrer" className="text-teal-900 underline hover:text-teal-700">
                      琉球オリオンホテル 那覇国際通り（旧：オリオンホテル那覇） ↗（PR）
                    </a>
                  </h4>
                  <p className="text-xs font-bold text-amber-700">★4.21（口コミ837件）／ ¥5,400〜</p>
                </div>
                <div className="bg-white border border-stone-200 rounded-xl p-4 space-y-1">
                  <h4 className="font-bold text-sm text-stone-900">
                    <a href="https://hb.afl.rakuten.co.jp/hgc/54d2a438.4bc4abc2.54d2a439.aa1be583/?pc=https%3A%2F%2Ftravel.rakuten.co.jp%2FHOTEL%2F50220%2F50220.html" target="_blank" rel="sponsored noopener noreferrer" className="text-teal-900 underline hover:text-teal-700">
                      ホテルＪＡＬシティ那覇（国際通り） ↗（PR）
                    </a>
                  </h4>
                  <p className="text-xs font-bold text-amber-700">★4.27（口コミ1,503件）／ ¥7,863〜</p>
                </div>
                <div className="bg-white border border-stone-200 rounded-xl p-4 space-y-1">
                  <h4 className="font-bold text-sm text-stone-900">
                    <a href="https://hb.afl.rakuten.co.jp/hgc/54d2a438.4bc4abc2.54d2a439.aa1be583/?pc=https%3A%2F%2Ftravel.rakuten.co.jp%2FHOTEL%2F52511%2F52511.html" target="_blank" rel="sponsored noopener noreferrer" className="text-teal-900 underline hover:text-teal-700">
                      ホテル サン・クイーン（那覇／国際通り沿い） ↗（PR）
                    </a>
                  </h4>
                  <p className="text-xs font-bold text-amber-700">★3.9（口コミ597件）／ ¥2,800〜</p>
                </div>
              </div>
            </div>

            {/* 6. 周辺スポット一覧 */}
            <div id="naha-spots" className="space-y-3">
              <h3 className="text-lg font-black text-emerald-950 border-b border-stone-200 pb-2">
                6. 周辺スポット一覧
              </h3>
              <ul className="grid grid-cols-1 md:grid-cols-3 gap-2.5 text-xs">
                <li className="bg-white border border-stone-200 rounded-xl p-3 space-y-1">
                  <p className="font-bold text-stone-900">那覇空港</p>
                  <p className="text-stone-600">ゆいレールとレンタカー各社が接続する沖縄の玄関口。</p>
                  <a href="https://www.google.com/maps/search/?api=1&query=%E9%82%A3%E8%A6%87%E7%A9%BA%E6%B8%AF+%E9%82%A3%E8%A6%87%E5%B8%82" target="_blank" rel="noopener noreferrer" className="text-teal-800 underline font-semibold">Googleマップ ↗</a>
                </li>
                <li className="bg-white border border-stone-200 rounded-xl p-3 space-y-1">
                  <p className="font-bold text-stone-900">国際通り</p>
                  <p className="text-stone-600">土産店や飲食店が約1.6kmにわたって並ぶ那覇のメインストリート。</p>
                  <a href="https://www.google.com/maps/search/?api=1&query=%E5%9B%BD%E9%9A%9B%E9%80%9A%E3%82%8A+%E9%82%A3%E8%A6%87%E5%B8%82" target="_blank" rel="noopener noreferrer" className="text-teal-800 underline font-semibold">Googleマップ ↗</a>
                </li>
                <li className="bg-white border border-stone-200 rounded-xl p-3 space-y-1">
                  <p className="font-bold text-stone-900">第一牧志公設市場</p>
                  <p className="text-stone-600">沖縄の鮮魚・精肉・島野菜が揃う那覇の台所。</p>
                  <a href="https://www.google.com/maps/search/?api=1&query=%E7%AC%AC%E4%B8%80%E7%89%A7%E5%BF%97%E5%85%AC%E8%A8%AD%E5%B8%82%E5%A0%B4+%E9%82%A3%E8%A6%87%E5%B8%82" target="_blank" rel="noopener noreferrer" className="text-teal-800 underline font-semibold">Googleマップ ↗</a>
                </li>
                <li className="bg-white border border-stone-200 rounded-xl p-3 space-y-1">
                  <p className="font-bold text-stone-900">首里城</p>
                  <p className="text-stone-600">琉球王国の歴史を伝える世界遺産の城跡公園。</p>
                  <a href="https://www.google.com/maps/search/?api=1&query=%E9%A6%96%E9%87%8C%E5%9F%8E+%E9%82%A3%E8%A6%87%E5%B8%82" target="_blank" rel="noopener noreferrer" className="text-teal-800 underline font-semibold">Googleマップ ↗</a>
                </li>
                <li className="bg-white border border-stone-200 rounded-xl p-3 space-y-1">
                  <p className="font-bold text-stone-900">壺屋やちむん通り</p>
                  <p className="text-stone-600">琉球焼（やちむん）の窯元や器店が並ぶ石畳の通り。</p>
                  <a href="https://www.google.com/maps/search/?api=1&query=%E5%A3%BA%E5%B1%8B%E3%82%84%E3%81%A1%E3%82%80%E3%82%93%E9%80%9A%E3%82%8A+%E9%82%A3%E8%A6%87%E5%B8%82" target="_blank" rel="noopener noreferrer" className="text-teal-800 underline font-semibold">Googleマップ ↗</a>
                </li>
                <li className="bg-white border border-stone-200 rounded-xl p-3 space-y-1">
                  <p className="font-bold text-stone-900">瀬長島ウミカジテラス</p>
                  <p className="text-stone-600">那覇空港近く、海と飛行機の離着陸を望むリゾート商業施設。</p>
                  <a href="https://www.google.com/maps/search/?api=1&query=%E7%80%AC%E9%95%B7%E5%B3%B6%E3%82%A6%E3%83%9F%E3%82%AB%E3%82%B8%E3%83%86%E3%83%A9%E3%82%B9+%E8%B1%8A%E8%A6%8B%E5%9F%8E%E5%B8%82" target="_blank" rel="noopener noreferrer" className="text-teal-800 underline font-semibold">Googleマップ ↗</a>
                </li>
                <li className="bg-white border border-stone-200 rounded-xl p-3 space-y-1">
                  <p className="font-bold text-stone-900">波の上ビーチ</p>
                  <p className="text-stone-600">那覇市街から徒歩圏でアクセスできる都市型ビーチ。</p>
                  <a href="https://www.google.com/maps/search/?api=1&query=%E6%B3%A2%E3%81%AE%E4%B8%8A%E3%83%93%E3%83%BC%E3%83%81+%E9%82%A3%E8%A6%87%E5%B8%82" target="_blank" rel="noopener noreferrer" className="text-teal-800 underline font-semibold">Googleマップ ↗</a>
                </li>
              </ul>
            </div>

            {/* 7. 移動の選択肢ブロック */}
            <div id="naha-transport" className="bg-white border border-stone-200 rounded-xl p-4 space-y-2">
              <h3 className="text-base font-black text-emerald-950">
                7. 移動の選択肢（沖縄はレンタカーが基本＋市内はゆいレール）
              </h3>
              <p className="text-xs text-stone-700 leading-relaxed">
                沖縄本島の観光は<strong>レンタカーが基本</strong>で、那覇空港で借りるのが標準の動線です。ただし国際通りの周辺は駐車場が少なく道も混むため、市内観光の日は<strong>ゆいレールと徒歩に切り替え</strong>、郊外（美ら海水族館・古宇利島・瀬長島など）へ行く日に車を使う組み立てが正解です。なお、泡盛を飲む夜は車を使わないようにしてください。
              </p>
              <div className="flex flex-wrap items-center gap-3 pt-1">
                <a
                  href="https://hb.afl.rakuten.co.jp/hgc/54d2a438.4bc4abc2.54d2a439.aa1be583/?pc=https%3A%2F%2Ftravel.rakuten.co.jp%2Fcars%2Fcoupon%2F%3Fscid%3Dwi_trv_CouponTOP_cars_coupon"
                  target="_blank"
                  rel="sponsored noopener noreferrer"
                  className="px-3.5 py-2 bg-amber-700 text-white text-xs font-bold rounded-lg hover:bg-amber-800 transition"
                >
                  楽天トラベル レンタカー割引クーポンを見る ↗（PR）
                </a>
                <Link href="/posts/rakuten-cars-coupon/" className="text-xs text-teal-800 underline font-bold">
                  → 楽天レンタカークーポンの使い方ガイドを見る
                </Link>
              </div>
            </div>

            <p className="text-[11px] text-stone-500 border-t border-stone-200 pt-3">
              ※情報の確認日：2026年12月9日。価格・営業時間は変更される場合があります。最新の営業時間はGoogleマップでご確認ください。
            </p>
          </div>
        </section>
      )}

      {/* 🦀 北海道「札幌・大通／すすきの 徹底観光ガイド」新設セクション */}
      {prefInfo.slug === "hokkaido" && (
        <section id="sapporo-guide" className="bg-white border border-slate-200 rounded-3xl p-6 md:p-8 shadow-xs space-y-8">
          <div className="space-y-2 border-b border-slate-100 pb-4">
            <span className="text-[11px] font-black uppercase tracking-wider text-emerald-800 bg-emerald-50 px-2.5 py-1 rounded inline-block">
              SAPPORO AREA GUIDE
            </span>
            <h2 className="text-2xl md:text-3xl font-black font-journal-serif text-emerald-950">
              札幌・大通／すすきの 徹底観光ガイド
            </h2>
            <p className="text-xs md:text-sm text-emerald-950/80 leading-relaxed font-medium">
              札幌で有名なものといえば、二条市場の海鮮丼とすすきののジンギスカン・味噌ラーメン。定番の名物グルメをまとめて紹介します。
            </p>
          </div>

          <div className="space-y-8 bg-stone-50/70 border border-stone-200 rounded-2xl p-5 md:p-6">
            {/* セクション内目次 */}
            <nav aria-label="札幌エリアガイド目次" className="bg-white border border-stone-200 rounded-xl p-4 space-y-2">
              <p className="text-xs font-black text-emerald-950">📌 札幌・大通／すすきのガイド目次（ページ内ジャンプ）</p>
              <div className="flex flex-wrap gap-2 text-xs">
                <a href="#sapporo-timetable" className="px-2.5 py-1 bg-emerald-50 text-emerald-900 rounded-lg hover:bg-emerald-100 font-bold">1. 観光タイムテーブル</a>
                <a href="#sapporo-kaisen" className="px-2.5 py-1 bg-emerald-50 text-emerald-900 rounded-lg hover:bg-emerald-100 font-bold">2. 二条市場の海鮮丼</a>
                <a href="#sapporo-jingisukan" className="px-2.5 py-1 bg-emerald-50 text-emerald-900 rounded-lg hover:bg-emerald-100 font-bold">3. すすきののジンギスカン</a>
                <a href="#sapporo-ramen-curry" className="px-2.5 py-1 bg-emerald-50 text-emerald-900 rounded-lg hover:bg-emerald-100 font-bold">4. 札幌ラーメン・スープカレー</a>
                <a href="#sapporo-kissaten" className="px-2.5 py-1 bg-emerald-50 text-emerald-900 rounded-lg hover:bg-emerald-100 font-bold">5. 大通の喫茶</a>
                <a href="#sapporo-shimeparfait" className="px-2.5 py-1 bg-emerald-50 text-emerald-900 rounded-lg hover:bg-emerald-100 font-bold">6. 夜の〆パフェ</a>
                <a href="#sapporo-hotels" className="px-2.5 py-1 bg-emerald-50 text-emerald-900 rounded-lg hover:bg-emerald-100 font-bold">7. 札幌駅・大通・すすきの宿</a>
                <a href="#sapporo-spots" className="px-2.5 py-1 bg-emerald-50 text-emerald-900 rounded-lg hover:bg-emerald-100 font-bold">8. 周辺スポット一覧</a>
                <a href="#sapporo-transport" className="px-2.5 py-1 bg-emerald-50 text-emerald-900 rounded-lg hover:bg-emerald-100 font-bold">9. 移動の選択肢</a>
              </div>
            </nav>

            {/* 1. 観光タイムテーブル */}
            <div id="sapporo-timetable" className="space-y-4">
              <h3 className="text-lg font-black text-emerald-950 border-b border-stone-200 pb-2">
                1. 札幌中心部の観光タイムテーブル（時刻は目安）
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="bg-white border border-stone-200 rounded-xl p-4 space-y-2">
                  <h4 className="font-bold text-sm text-teal-900">🚶 観光客パターン（札幌駅・大通・すすきの完結）</h4>
                  <ul className="text-xs text-stone-700 space-y-1.5 leading-relaxed">
                    <li><strong>9:00</strong> 二条市場で海鮮丼の朝ごはん（札幌らしい贅沢な朝食タイム）</li>
                    <li><strong>10:30</strong> 時計台と旧道庁（赤れんが庁舎）</li>
                    <li><strong>12:00</strong> 大通公園・さっぽろテレビ塔</li>
                    <li><strong>13:00</strong> スープカレーで昼食</li>
                    <li><strong>15:00</strong> 狸小路商店街で買い物</li>
                    <li><strong>17:30</strong> すすきのでジンギスカン</li>
                    <li><strong>20:00</strong> 〆パフェで締め</li>
                    <li><strong>夜</strong> <a href="#sapporo-hotels" className="text-teal-800 underline font-bold">札幌駅・大通・すすきの周辺の宿</a>へ</li>
                  </ul>
                </div>
                <div className="bg-white border border-stone-200 rounded-xl p-4 space-y-2">
                  <h4 className="font-bold text-sm text-amber-900">❄️ 地元デートパターン</h4>
                  <ul className="text-xs text-stone-700 space-y-1.5 leading-relaxed">
                    <li><strong>14:00</strong> 大通で買い物</li>
                    <li><strong>15:30</strong> 喫茶店でお茶</li>
                    <li><strong>17:00</strong> 冬の大通公園を散策</li>
                    <li><strong>18:30</strong> ジンギスカン</li>
                    <li><strong>20:30</strong> 〆パフェで締め</li>
                  </ul>
                </div>
              </div>
            </div>

            {/* 2. 二条市場の海鮮丼 */}
            <div id="sapporo-kaisen" className="space-y-3">
              <h3 className="text-lg font-black text-emerald-950 border-b border-stone-200 pb-2">
                2. 二条市場の海鮮丼（3軒）
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                <div className="bg-white border border-stone-200 rounded-xl p-4 space-y-1.5">
                  <h4 className="font-bold text-sm text-stone-900">大磯</h4>
                  <p className="text-xs text-stone-600">二条市場の海鮮丼の代表店。うにへのこだわりで知られる。</p>
                  <p className="text-xs font-bold text-amber-700">★4.1（口コミ1,740件）</p>
                  <div className="flex flex-wrap gap-3 text-xs">
                    <a href="https://www.google.com/maps/search/?api=1&query=%E5%A4%A7%E7%A3%AF+%E4%BA%8C%E6%9D%A1%E5%B8%82%E5%A0%B4+%E6%9C%AD%E5%B9%8C%E5%B8%82" target="_blank" rel="noopener noreferrer" className="text-teal-800 underline font-semibold">Googleマップ ↗</a>
                    <a href="https://ohiso.jp/" target="_blank" rel="noopener noreferrer" className="text-stone-700 underline font-semibold">公式サイト ↗</a>
                  </div>
                </div>
                <div className="bg-white border border-stone-200 rounded-xl p-4 space-y-1.5">
                  <h4 className="font-bold text-sm text-stone-900">どんぶり茶屋 二条市場店</h4>
                  <p className="text-xs font-bold text-amber-700">★4.4（口コミ1,424件）</p>
                  <a href="https://www.google.com/maps/search/?api=1&query=%E3%81%A9%E3%82%93%E3%81%B6%E3%82%8A%E8%8C%B6%E5%B1%8B+%E4%BA%8C%E6%9D%A1%E5%B8%82%E5%A0%B4%E5%BA%97+%E6%9C%AD%E5%B9%8C%E5%B8%82" target="_blank" rel="noopener noreferrer" className="inline-block text-xs text-teal-800 underline font-semibold">Googleマップ ↗</a>
                </div>
                <div className="bg-white border border-stone-200 rounded-xl p-4 space-y-1.5">
                  <h4 className="font-bold text-sm text-stone-900">小熊商店</h4>
                  <p className="text-xs text-stone-600">海鮮丼とあら汁。夕張メロンソフトもある。</p>
                  <p className="text-xs font-bold text-amber-700">★4.4（口コミ645件）</p>
                  <a href="https://www.google.com/maps/search/?api=1&query=%E5%B0%8F%E7%86%8A%E5%95%86%E5%BA%97+%E4%BA%8C%E6%9D%A1%E5%B8%82%E5%A0%B4+%E6%9C%AD%E5%B9%8C%E5%B8%82" target="_blank" rel="noopener noreferrer" className="inline-block text-xs text-teal-800 underline font-semibold">Googleマップ ↗</a>
                </div>
              </div>
            </div>

            {/* 3. すすきののジンギスカン */}
            <div id="sapporo-jingisukan" className="space-y-3">
              <h3 className="text-lg font-black text-emerald-950 border-b border-stone-200 pb-2">
                3. すすきののジンギスカン（3軒）
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                <div className="bg-white border border-stone-200 rounded-xl p-4 space-y-1.5">
                  <h4 className="font-bold text-sm text-stone-900">成吉思汗だるま 本店</h4>
                  <p className="text-xs text-stone-600">南5条西4。1954年（昭和29年）創業の老舗。一度も冷凍しない生マトンと秘伝のタレ。予算の目安4,000円〜4,999円。</p>
                  <p className="text-xs font-bold text-amber-700">★4.0（口コミ3,214件）</p>
                  <div className="flex flex-wrap gap-3 text-xs">
                    <a href="https://www.google.com/maps/search/?api=1&query=%E6%88%90%E5%90%89%E6%80%9D%E6%B1%97%E3%81%A0%E3%82%8B%E3%81%BE+%E6%9C%AC%E5%BA%97+%E6%9C%AD%E5%B9%8C%E5%B8%82%E4%B8%AD%E5%A4%AE%E5%8C%BA%E5%8D%975%E6%9D%A1%E8%A5%BF4" target="_blank" rel="noopener noreferrer" className="text-teal-800 underline font-semibold">Googleマップ ↗</a>
                    <a href="https://sapporo-jingisukan.info/" target="_blank" rel="noopener noreferrer" className="text-stone-700 underline font-semibold">公式サイト ↗</a>
                  </div>
                </div>
                <div className="bg-white border border-stone-200 rounded-xl p-4 space-y-1.5">
                  <h4 className="font-bold text-sm text-stone-900">北海道ジンギスカン MASAJIN すすきの本店</h4>
                  <p className="text-xs font-bold text-amber-700">★4.8（口コミ3,343件）</p>
                  <a href="https://www.google.com/maps/search/?api=1&query=%E5%8C%97%E6%B5%B7%E9%81%93%E3%82%B8%E3%83%B3%E3%82%AE%E3%82%B9%E3%82%AB%E3%83%B3+MASAJIN+%E3%81%99%E3%81%99%E3%81%8D%E3%81%AE%E6%9C%AC%E5%BA%97+%E6%9C%AD%E5%B9%8C%E5%B8%82" target="_blank" rel="noopener noreferrer" className="inline-block text-xs text-teal-800 underline font-semibold">Googleマップ ↗</a>
                </div>
                <div className="bg-white border border-stone-200 rounded-xl p-4 space-y-1.5">
                  <h4 className="font-bold text-sm text-stone-900">旭川成吉思汗 大黒屋 札幌店</h4>
                  <p className="text-xs font-bold text-amber-700">★4.7（口コミ1,149件）</p>
                  <a href="https://www.google.com/maps/search/?api=1&query=%E6%97%AD%E5%B7%9D%E6%88%90%E5%90%89%E6%80%9D%E6%B1%97+%E5%A4%A7%E9%BB%92%E5%B1%8B+%E6%9C%AD%E5%B9%8C%E5%BA%97+%E6%9C%AD%E5%B9%8C%E5%B8%82" target="_blank" rel="noopener noreferrer" className="inline-block text-xs text-teal-800 underline font-semibold">Googleマップ ↗</a>
                </div>
              </div>
            </div>

            {/* 4. 札幌ラーメンとスープカレー */}
            <div id="sapporo-ramen-curry" className="space-y-3">
              <h3 className="text-lg font-black text-emerald-950 border-b border-stone-200 pb-2">
                4. 札幌ラーメンとスープカレー（4軒）
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                <div className="bg-white border border-stone-200 rounded-xl p-4 space-y-1.5">
                  <h4 className="font-bold text-sm text-stone-900">Sapporo Ramen Haruka</h4>
                  <p className="text-xs text-stone-600">元祖さっぽろラーメン横丁。</p>
                  <p className="text-xs font-bold text-amber-700">★4.8（口コミ4,411件）</p>
                  <a href="https://www.google.com/maps/search/?api=1&query=Sapporo+Ramen+Haruka+%E6%9C%AD%E5%B9%8C%E5%B8%82" target="_blank" rel="noopener noreferrer" className="inline-block text-xs text-teal-800 underline font-semibold">Googleマップ ↗</a>
                </div>
                <div className="bg-white border border-stone-200 rounded-xl p-4 space-y-1.5">
                  <h4 className="font-bold text-sm text-stone-900">らーめん空 札幌すすきの店</h4>
                  <p className="text-xs text-stone-600">味噌ラーメン。</p>
                  <p className="text-xs font-bold text-amber-700">★4.5（口コミ1,735件）</p>
                  <a href="https://www.google.com/maps/search/?api=1&query=%E3%82%89%E3%83%BC%E3%82%81%E3%82%93%E7%A9%BA+%E6%9C%AD%E5%B9%8C%E3%81%99%E3%81%99%E3%81%8D%E3%81%AE%E5%BA%97+%E6%9C%AD%E5%B9%8C%E5%B8%82" target="_blank" rel="noopener noreferrer" className="inline-block text-xs text-teal-800 underline font-semibold">Googleマップ ↗</a>
                </div>
                <div className="bg-white border border-stone-200 rounded-xl p-4 space-y-1.5">
                  <h4 className="font-bold text-sm text-stone-900">スープカレー奥芝商店 奥&apos;clock</h4>
                  <p className="text-xs text-stone-600">札幌時計台ビル地下。</p>
                  <p className="text-xs font-bold text-amber-700">★4.8（口コミ388件）</p>
                  <a href="https://www.google.com/maps/search/?api=1&query=%E3%82%B9%E3%83%BC%E3%83%97%E3%82%AB%E3%83%AC%E3%83%BC%E5%A5%A5%E8%8A%9D%E5%95%86%E5%BA%97+%E5%A5%A5%27clock+%E6%9C%AD%E5%B9%8C%E5%B8%82" target="_blank" rel="noopener noreferrer" className="inline-block text-xs text-teal-800 underline font-semibold">Googleマップ ↗</a>
                </div>
                <div className="bg-white border border-stone-200 rounded-xl p-4 space-y-1.5">
                  <h4 className="font-bold text-sm text-stone-900">スープカレーGARAKU sitatte sapporo店</h4>
                  <p className="text-xs text-stone-600">やわらかチキンレッグと野菜が定番。</p>
                  <p className="text-xs font-bold text-amber-700">★4.3（口コミ416件）</p>
                  <a href="https://www.google.com/maps/search/?api=1&query=%E3%82%B9%E3%83%BC%E3%83%97%E3%82%AB%E3%83%AC%E3%83%BCGARAKU+sitatte+sapporo%E5%BA%97+%E6%9C%AD%E5%B9%8C%E5%B8%82" target="_blank" rel="noopener noreferrer" className="inline-block text-xs text-teal-800 underline font-semibold">Googleマップ ↗</a>
                </div>
              </div>
            </div>

            {/* 5. 大通の喫茶 */}
            <div id="sapporo-kissaten" className="space-y-3">
              <h3 className="text-lg font-black text-emerald-950 border-b border-stone-200 pb-2">
                5. 大通の喫茶（1軒）
              </h3>
              <div className="bg-white border border-stone-200 rounded-xl p-4 space-y-1.5">
                <h4 className="font-bold text-sm text-stone-900">珈琲とサンドイッチの店 さえら</h4>
                <p className="text-xs text-stone-600">大通西2丁目・都心ビル地下3階。1975年創業の老舗。名物はタラバガニサンドとフルーツサンド。</p>
                <a href="https://www.google.com/maps/search/?api=1&query=%E7%8F%88%E7%90%B2%E3%81%A8%E3%82%B5%E3%83%B3%E3%83%89%E3%82%A4%E3%83%83%E3%83%81%E3%81%AE%E5%BA%97+%E3%81%95%E3%81%88%E3%82%89+%E6%9C%AD%E5%B9%8C%E5%B8%82%E4%B8%AD%E5%A4%AE%E5%8C%BA%E5%A4%A7%E9%80%9A%E8%A5%BF2%E4%B8%81%E7%9B%AE" target="_blank" rel="noopener noreferrer" className="inline-block text-xs text-teal-800 underline font-semibold">Googleマップ ↗</a>
              </div>
            </div>

            {/* 6. 夜の〆パフェ */}
            <div id="sapporo-shimeparfait" className="space-y-3">
              <h3 className="text-lg font-black text-emerald-950 border-b border-stone-200 pb-2">
                6. 夜の〆パフェ（2軒）
              </h3>
              <p className="text-xs text-stone-700 leading-relaxed">
                札幌では、お酒や食事を楽しんだ後の1日の終わりにパフェを食べる「シメパフェ」が夜の食文化として定着しています。
              </p>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                <div className="bg-white border border-stone-200 rounded-xl p-4 space-y-1.5">
                  <h4 className="font-bold text-sm text-stone-900">パフェ、珈琲、酒、佐藤</h4>
                  <p className="text-xs text-stone-600">南2条西1丁目。2016年オープンでシメパフェブームの火付け役。看板は「塩キャラメルとピスタチオ」。</p>
                  <a href="https://www.google.com/maps/search/?api=1&query=%E3%83%91%E3%83%95%E3%82%A7%E3%80%81%E7%8F%88%E7%90%B2%E3%80%81%E9%85%92%E3%80%81%E4%BD%90%E8%97%A4+%E6%9C%AD%E5%B9%8C%E5%B8%82%E4%B8%AD%E5%A4%AE%E5%8C%BA%E5%8D%972%E6%9D%A1%E8%A5%BF1%E4%B8%81%E7%9B%AE" target="_blank" rel="noopener noreferrer" className="inline-block text-xs text-teal-800 underline font-semibold">Googleマップ ↗</a>
                </div>
                <div className="bg-white border border-stone-200 rounded-xl p-4 space-y-1.5">
                  <h4 className="font-bold text-sm text-stone-900">パフェ、珈琲、酒、佐々木</h4>
                  <p className="text-xs text-stone-600">佐藤の姉妹店。大通駅から徒歩2分。</p>
                  <a href="https://www.google.com/maps/search/?api=1&query=%E3%83%91%E3%83%95%E3%82%A7%E3%80%81%E7%8F%88%E7%90%B2%E3%80%81%E9%85%92%E3%80%81%E4%BD%90%E3%80%85%E6%9C%A8+%E6%9C%AD%E5%B9%8C%E5%B8%82" target="_blank" rel="noopener noreferrer" className="inline-block text-xs text-teal-800 underline font-semibold">Googleマップ ↗</a>
                </div>
              </div>
            </div>

            {/* 7. 札幌駅・大通・すすきの周辺の宿 */}
            <div id="sapporo-hotels" className="space-y-3">
              <h3 className="text-lg font-black text-emerald-950 border-b border-stone-200 pb-2">
                7. 札幌駅・大通・すすきの周辺の宿（4軒）
              </h3>
              <p className="text-xs text-stone-600 leading-relaxed">
                冬の札幌・小樽ステイでは湯冷めを防ぐためにも速乾性の高いドライヤーが重宝します。客室設備の目安は<a href="/posts/hotel-dryer-power-refa-dyson-hotels-guide/" className="text-teal-800 underline font-semibold">ホテルのドライヤー出力・リファ／ダイソン導入ガイド</a>でチェックできます。
              </p>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                <div className="bg-white border border-stone-200 rounded-xl p-4 space-y-1">
                  <h4 className="font-bold text-sm text-stone-900">ホテルグレイスリー札幌</h4>
                  <p className="text-xs text-stone-600">札幌駅前。</p>
                  <p className="text-xs font-bold text-amber-700">★4.36（口コミ5,383件）／ ¥6,450〜</p>
                </div>
                <div className="bg-white border border-stone-200 rounded-xl p-4 space-y-1">
                  <h4 className="font-bold text-sm text-stone-900">ホテル京阪 札幌</h4>
                  <p className="text-xs font-bold text-amber-700">★4.38（口コミ3,638件）／ ¥6,000〜</p>
                </div>
                <div className="bg-white border border-stone-200 rounded-xl p-4 space-y-1">
                  <h4 className="font-bold text-sm text-stone-900">プレミアホテル－TSUBAKI－札幌</h4>
                  <p className="text-xs font-bold text-amber-700">★4.47（口コミ2,151件）／ ¥4,400〜</p>
                </div>
                <div className="bg-white border border-stone-200 rounded-xl p-4 space-y-1">
                  <h4 className="font-bold text-sm text-stone-900">天然温泉 空沼の湯 スーパーホテル札幌・すすきの</h4>
                  <p className="text-xs text-stone-600">すすきの。</p>
                  <p className="text-xs font-bold text-amber-700">★4.15（口コミ3,225件）／ ¥4,670〜</p>
                </div>
              </div>
            </div>

            {/* 8. 周辺スポット一覧 */}
            <div id="sapporo-spots" className="space-y-3">
              <h3 className="text-lg font-black text-emerald-950 border-b border-stone-200 pb-2">
                8. 周辺スポット一覧
              </h3>
              <ul className="grid grid-cols-1 md:grid-cols-3 gap-2.5 text-xs">
                <li className="bg-white border border-stone-200 rounded-xl p-3 space-y-1">
                  <p className="font-bold text-stone-900">札幌駅</p>
                  <p className="text-stone-600">道内各地・新千歳空港を結ぶ交通と商業の中心。</p>
                  <a href="https://www.google.com/maps/search/?api=1&query=%E6%9C%AD%E5%B9%8C%E9%A7%85+%E6%9C%AD%E5%B9%8C%E5%B8%82" target="_blank" rel="noopener noreferrer" className="text-teal-800 underline font-semibold">Googleマップ ↗</a>
                </li>
                <li className="bg-white border border-stone-200 rounded-xl p-3 space-y-1">
                  <p className="font-bold text-stone-900">札幌市時計台</p>
                  <p className="text-stone-600">札幌の象徴的な歴史的木造建築。</p>
                  <a href="https://www.google.com/maps/search/?api=1&query=%E6%9C%AD%E5%B9%8C%E5%B8%82%E6%99%82%E8%A8%88%E5%8F%B0+%E6%9C%AD%E5%B9%8C%E5%B8%82" target="_blank" rel="noopener noreferrer" className="text-teal-800 underline font-semibold">Googleマップ ↗</a>
                </li>
                <li className="bg-white border border-stone-200 rounded-xl p-3 space-y-1">
                  <p className="font-bold text-stone-900">旧北海道庁赤れんが庁舎</p>
                  <p className="text-stone-600">明治時代のネオ・バロック様式を伝える名所。</p>
                  <a href="https://www.google.com/maps/search/?api=1&query=%E6%97%A7%E5%8C%97%E6%B5%B7%E9%81%93%E5%BA%81%E8%B5%A4%E3%82%8C%E3%82%93%E3%81%8C%E5%BA%81%E8%88%8E+%E6%9C%AD%E5%B9%8C%E5%B8%82" target="_blank" rel="noopener noreferrer" className="text-teal-800 underline font-semibold">Googleマップ ↗</a>
                </li>
                <li className="bg-white border border-stone-200 rounded-xl p-3 space-y-1">
                  <p className="font-bold text-stone-900">大通公園</p>
                  <p className="text-stone-600">東西に伸びる都心のオアシス・季節イベントの会場。</p>
                  <a href="https://www.google.com/maps/search/?api=1&query=%E5%A4%A7%E9%80%9A%E5%85%AC%E5%9C%92+%E6%9C%AD%E5%B9%8C%E5%B8%82" target="_blank" rel="noopener noreferrer" className="text-teal-800 underline font-semibold">Googleマップ ↗</a>
                </li>
                <li className="bg-white border border-stone-200 rounded-xl p-3 space-y-1">
                  <p className="font-bold text-stone-900">さっぽろテレビ塔</p>
                  <p className="text-stone-600">大通公園を一望できる展望スポット。</p>
                  <a href="https://www.google.com/maps/search/?api=1&query=%E3%81%95%E3%81%A3%E3%81%BD%E3%82%8D%E3%83%86%E3%83%AC%E3%83%93%E5%A1%94+%E6%9C%AD%E5%B9%8C%E5%B8%82" target="_blank" rel="noopener noreferrer" className="text-teal-800 underline font-semibold">Googleマップ ↗</a>
                </li>
                <li className="bg-white border border-stone-200 rounded-xl p-3 space-y-1">
                  <p className="font-bold text-stone-900">狸小路商店街</p>
                  <p className="text-stone-600">全天候型アーケードで土産店や飲食店が並ぶ商店街。</p>
                  <a href="https://www.google.com/maps/search/?api=1&query=%E7%8B%B8%E5%B0%8F%E8%B7%AF%E5%95%86%E5%BA%97%E8%A1%97+%E6%9C%AD%E5%B9%8C%E5%B8%82" target="_blank" rel="noopener noreferrer" className="text-teal-800 underline font-semibold">Googleマップ ↗</a>
                </li>
                <li className="bg-white border border-stone-200 rounded-xl p-3 space-y-1">
                  <p className="font-bold text-stone-900">すすきの交差点</p>
                  <p className="text-stone-600">北海道最大の繁華街のランドマーク。</p>
                  <a href="https://www.google.com/maps/search/?api=1&query=%E3%81%99%E3%81%99%E3%81%8D%E3%81%AE%E4%BA%A4%E5%B7%AE%E7%82%B9+%E6%9C%AD%E5%B9%8C%E5%B8%82" target="_blank" rel="noopener noreferrer" className="text-teal-800 underline font-semibold">Googleマップ ↗</a>
                </li>
                <li className="bg-white border border-stone-200 rounded-xl p-3 space-y-1">
                  <p className="font-bold text-stone-900">二条市場</p>
                  <p className="text-stone-600">海鮮丼や海産物の買い物を楽しめる市民の市場。</p>
                  <a href="https://www.google.com/maps/search/?api=1&query=%E4%BA%8C%E6%9D%A1%E5%B8%82%E5%A0%B4+%E6%9C%AD%E5%B9%8C%E5%B8%82" target="_blank" rel="noopener noreferrer" className="text-teal-800 underline font-semibold">Googleマップ ↗</a>
                </li>
                <li className="bg-white border border-stone-200 rounded-xl p-3 space-y-1">
                  <p className="font-bold text-stone-900">中島公園（すすきの南側の静かな穴場散歩スポット）</p>
                  <p className="text-stone-600">すすきの南側に広がる水と緑の都市公園。</p>
                  <a href="https://www.google.com/maps/search/?api=1&query=%E4%B8%AD%E5%B3%B6%E5%85%AC%E5%9C%92+%E6%9C%AD%E5%B9%8C%E5%B8%82" target="_blank" rel="noopener noreferrer" className="text-teal-800 underline font-semibold">Googleマップ ↗</a>
                </li>
              </ul>
            </div>

            {/* 9. 移動の選択肢ブロック */}
            <div id="sapporo-transport" className="bg-white border border-stone-200 rounded-xl p-4 space-y-2">
              <h3 className="text-base font-black text-emerald-950">
                9. 移動の選択肢
              </h3>
              <p className="text-xs text-stone-700 leading-relaxed">
                札幌中心部の観光は<strong>地下鉄・徒歩が基本</strong>です。冬は路面が凍結するため、滑りにくい靴と時間の余裕を持って移動することをおすすめします。なお、支笏湖・洞爺湖・富良野方面へ足を延ばす場合は、レンタカーがあると動きやすいです（ただし冬の雪道運転に慣れていない場合は無理をしないでください）。
              </p>
              <p className="text-xs">
                <a
                  href="https://hb.afl.rakuten.co.jp/hgc/54d2a438.4bc4abc2.54d2a439.aa1be583/?pc=https%3A%2F%2Ftravel.rakuten.co.jp%2Fcars%2Fcoupon%2F%3Fscid%3Dwi_trv_CouponTOP_cars_coupon"
                  target="_blank"
                  rel="sponsored noopener noreferrer"
                  className="text-amber-800 underline font-bold"
                >
                  楽天トラベル レンタカー割引クーポンを見る ↗（PR）
                </a>
              </p>
            </div>

            <p className="text-[11px] text-stone-500 border-t border-stone-200 pt-3">
              ※情報の確認日：2026年12月8日。価格・営業時間は変更される場合があります。最新の営業時間はGoogleマップでご確認ください。
            </p>
          </div>
        </section>
      )}

      {/* 📝 京都ページ限定 編集層（選び方＋実データTOP10） */}
      {prefInfo.slug === "kyoto" && (
        <section className="bg-white border border-slate-200 rounded-3xl p-6 md:p-8 shadow-xs space-y-8">
          <div className="space-y-2 border-b border-slate-100 pb-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="text-[11px] font-black uppercase tracking-wider text-emerald-800 bg-emerald-50 px-2.5 py-1 rounded inline-block">
                KYOTO HOTEL SELECTION GUIDE
              </span>
              <span className="text-xs font-bold text-slate-500">2026年12月7日更新</span>
            </div>
            <h2 className="text-xl md:text-2xl font-black text-slate-900">
              京都で失敗しない宿の選び方（エリア別・目的別の向き不向き）
            </h2>
            <p className="text-sm text-slate-600 leading-relaxed">
              京都は市街地の観光名所から日本海側の温泉地までエリアが広く、目的に応じて宿泊エリアを選ぶことで移動の負担を大きく減らせます。
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200 space-y-2">
              <h3 className="font-bold text-slate-900 text-sm md:text-base">① 京都駅・梅小路・伏見エリア</h3>
              <p className="text-xs text-slate-600 leading-relaxed">
                新幹線やJR在来線の拠点として移動効率が高く、ビジネス出張や家族連れ・寺社巡りのベースキャンプに最適です。伏見稲荷大社方面へのアクセスも良好です。
              </p>
            </div>
            <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200 space-y-2">
              <h3 className="font-bold text-slate-900 text-sm md:text-base">② 四条河原町・祇園・山科エリア</h3>
              <p className="text-xs text-slate-600 leading-relaxed">
                飲食店や百貨店が集まる繁華街に近く、夜の食事や東山・祇園の散策を楽しみたい方に向いています。大浴場付きのシティホテルも充実しています。
              </p>
            </div>
            <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200 space-y-2">
              <h3 className="font-bold text-slate-900 text-sm md:text-base">③ 嵐山・天橋立・伊根エリア</h3>
              <p className="text-xs text-slate-600 leading-relaxed">
                景勝地でのんびり過ごしたい方や温泉旅館・オーベルジュでの滞在を重視する方に最適です。海の京都（天橋立・伊根）では客室露天風呂付きの宿も人気です。
              </p>
            </div>
          </div>

          <div className="space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 pb-2">
              <h3 className="text-lg md:text-xl font-black text-slate-900">
                京都府内の人気ホテル・温泉宿 口コミ件数TOP10（2026年12月7日更新）
              </h3>
              <span className="text-xs text-slate-500">※京都府所在・評価ありの実データより集計</span>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-xs md:text-sm text-left border-collapse border border-slate-200 min-w-[640px]">
                <thead>
                  <tr className="bg-slate-100 text-slate-800 font-bold">
                    <th className="border border-slate-200 p-3 w-14 text-center">順位</th>
                    <th className="border border-slate-200 p-3">ホテル・宿名・所在地</th>
                    <th className="border border-slate-200 p-3 w-28">主な特徴</th>
                    <th className="border border-slate-200 p-3 w-24 text-center">評価</th>
                    <th className="border border-slate-200 p-3 w-28 text-right">口コミ件数</th>
                    <th className="border border-slate-200 p-3 w-28 text-right">料金目安</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  <tr>
                    <td className="border border-slate-200 p-3 text-center font-black text-emerald-800">1位</td>
                    <td className="border border-slate-200 p-3"><span className="font-bold text-slate-900">アーバンホテル京都</span><br/><span className="text-[11px] text-slate-500">京都府京都市伏見区深草西浦町4-59</span></td>
                    <td className="border border-slate-200 p-3 text-xs text-slate-600">伏見・観光拠点</td>
                    <td className="border border-slate-200 p-3 text-center font-bold text-amber-700">★3.99</td>
                    <td className="border border-slate-200 p-3 text-right font-mono">4,621件</td>
                    <td className="border border-slate-200 p-3 text-right font-mono">¥4,356〜</td>
                  </tr>
                  <tr className="bg-slate-50/50">
                    <td className="border border-slate-200 p-3 text-center font-black text-emerald-800">2位</td>
                    <td className="border border-slate-200 p-3"><span className="font-bold text-slate-900">天然温泉 御所の湯 スーパーホテル京都・四条河原町</span><br/><span className="text-[11px] text-slate-500">京都府京都市中京区裏寺町通四条上る中之町538-1</span></td>
                    <td className="border border-slate-200 p-3 text-xs text-slate-600">四条河原町・温泉</td>
                    <td className="border border-slate-200 p-3 text-center font-bold text-amber-700">★4.34</td>
                    <td className="border border-slate-200 p-3 text-right font-mono">3,951件</td>
                    <td className="border border-slate-200 p-3 text-right font-mono">¥6,230〜</td>
                  </tr>
                  <tr>
                    <td className="border border-slate-200 p-3 text-center font-black text-emerald-800">3位</td>
                    <td className="border border-slate-200 p-3"><span className="font-bold text-slate-900">天橋立温泉 天橋立ホテル</span><br/><span className="text-[11px] text-slate-500">京都府宮津市文珠310</span></td>
                    <td className="border border-slate-200 p-3 text-xs text-slate-600">天橋立・温泉</td>
                    <td className="border border-slate-200 p-3 text-center font-bold text-amber-700">★4.3</td>
                    <td className="border border-slate-200 p-3 text-right font-mono">1,123件</td>
                    <td className="border border-slate-200 p-3 text-right font-mono">¥11,550〜</td>
                  </tr>
                  <tr className="bg-slate-50/50">
                    <td className="border border-slate-200 p-3 text-center font-bold text-slate-700">4位</td>
                    <td className="border border-slate-200 p-3"><span className="font-bold text-slate-900">ホテル ビナリオ嵯峨嵐山</span><br/><span className="text-[11px] text-slate-500">京都府京都市右京区嵯峨天龍寺広道町3-4</span></td>
                    <td className="border border-slate-200 p-3 text-xs text-slate-600">嵐山・駅前</td>
                    <td className="border border-slate-200 p-3 text-center font-bold text-amber-700">★4.26</td>
                    <td className="border border-slate-200 p-3 text-right font-mono">932件</td>
                    <td className="border border-slate-200 p-3 text-right font-mono">¥3,840〜</td>
                  </tr>
                  <tr>
                    <td className="border border-slate-200 p-3 text-center font-bold text-slate-700">5位</td>
                    <td className="border border-slate-200 p-3"><span className="font-bold text-slate-900">京都山科 ホテル山楽</span><br/><span className="text-[11px] text-slate-500">京都府京都市山科区安朱桟敷町23</span></td>
                    <td className="border border-slate-200 p-3 text-xs text-slate-600">山科・京都駅1駅</td>
                    <td className="border border-slate-200 p-3 text-center font-bold text-amber-700">★4.51</td>
                    <td className="border border-slate-200 p-3 text-right font-mono">794件</td>
                    <td className="border border-slate-200 p-3 text-right font-mono">¥4,500〜</td>
                  </tr>
                  <tr className="bg-slate-50/50">
                    <td className="border border-slate-200 p-3 text-center font-bold text-slate-700">6位</td>
                    <td className="border border-slate-200 p-3"><span className="font-bold text-slate-900">オーベルジュ天橋立</span><br/><span className="text-[11px] text-slate-500">京都府宮津市文珠191-1</span></td>
                    <td className="border border-slate-200 p-3 text-xs text-slate-600">天橋立・美食</td>
                    <td className="border border-slate-200 p-3 text-center font-bold text-amber-700">★3.84</td>
                    <td className="border border-slate-200 p-3 text-right font-mono">767件</td>
                    <td className="border border-slate-200 p-3 text-right font-mono">¥5,265〜</td>
                  </tr>
                  <tr>
                    <td className="border border-slate-200 p-3 text-center font-bold text-slate-700">7位</td>
                    <td className="border border-slate-200 p-3"><span className="font-bold text-slate-900">奥伊根温泉 油屋本館</span><br/><span className="text-[11px] text-slate-500">京都府与謝郡伊根町津母570</span></td>
                    <td className="border border-slate-200 p-3 text-xs text-slate-600">伊根・温泉旅館</td>
                    <td className="border border-slate-200 p-3 text-center font-bold text-amber-700">★4.67</td>
                    <td className="border border-slate-200 p-3 text-right font-mono">664件</td>
                    <td className="border border-slate-200 p-3 text-right font-mono">¥31,460〜</td>
                  </tr>
                  <tr className="bg-slate-50/50">
                    <td className="border border-slate-200 p-3 text-center font-bold text-slate-700">8位</td>
                    <td className="border border-slate-200 p-3"><span className="font-bold text-slate-900">ホテルエミオン京都</span><br/><span className="text-[11px] text-slate-500">京都府京都市下京区朱雀堂ノ口町20-4</span></td>
                    <td className="border border-slate-200 p-3 text-xs text-slate-600">梅小路・大浴場</td>
                    <td className="border border-slate-200 p-3 text-center font-bold text-amber-700">★4.68</td>
                    <td className="border border-slate-200 p-3 text-right font-mono">661件</td>
                    <td className="border border-slate-200 p-3 text-right font-mono">¥4,200〜</td>
                  </tr>
                  <tr>
                    <td className="border border-slate-200 p-3 text-center font-bold text-slate-700">9位</td>
                    <td className="border border-slate-200 p-3"><span className="font-bold text-slate-900">客室露天風呂の宿 奥伊根温泉 油屋別館 和亭</span><br/><span className="text-[11px] text-slate-500">京都府与謝郡伊根町津母570</span></td>
                    <td className="border border-slate-200 p-3 text-xs text-slate-600">伊根・客室露天</td>
                    <td className="border border-slate-200 p-3 text-center font-bold text-amber-700">★4.67</td>
                    <td className="border border-slate-200 p-3 text-right font-mono">646件</td>
                    <td className="border border-slate-200 p-3 text-right font-mono">¥46,200〜</td>
                  </tr>
                  <tr className="bg-slate-50/50">
                    <td className="border border-slate-200 p-3 text-center font-bold text-slate-700">10位</td>
                    <td className="border border-slate-200 p-3"><span className="font-bold text-slate-900">ザ ロイヤルパークホテル 京都梅小路</span><br/><span className="text-[11px] text-slate-500">京都府京都市下京区観喜寺町9-3</span></td>
                    <td className="border border-slate-200 p-3 text-xs text-slate-600">梅小路・駅直結</td>
                    <td className="border border-slate-200 p-3 text-center font-bold text-amber-700">★4.57</td>
                    <td className="border border-slate-200 p-3 text-right font-mono">598件</td>
                    <td className="border border-slate-200 p-3 text-right font-mono">¥5,000〜</td>
                  </tr>
                </tbody>
              </table>
            </div>
            <p className="text-[11px] text-slate-500">
              ※上記は2026年12月7日更新時点の京都府所在・評価ありの実データより集計しています。料金は1名あたりの目安であり、宿泊日やプランにより変動します。
            </p>
          </div>
        </section>
      )}

      {/* 🎋 京都「嵐山・嵯峨野 徹底観光ガイド」新設セクション */}
      {prefInfo.slug === "kyoto" && (
        <section id="arashiyama-guide" className="bg-white border border-slate-200 rounded-3xl p-6 md:p-8 shadow-xs space-y-8">
          <div className="space-y-2 border-b border-slate-100 pb-4">
            <span className="text-[11px] font-black uppercase tracking-wider text-emerald-800 bg-emerald-50 px-2.5 py-1 rounded inline-block">
              ARASHIYAMA AREA GUIDE
            </span>
            <h2 className="text-2xl md:text-3xl font-black font-journal-serif text-emerald-950">
              嵐山・嵯峨野 徹底観光ガイド
            </h2>
            <p className="text-xs md:text-sm text-emerald-950/80 leading-relaxed font-medium">
              嵐山で有名なものといえば、竹林の小径の景観と名物の湯豆腐・豆腐懐石。散策とあわせて楽しめる実力店を紹介します。
            </p>
          </div>

          <div className="space-y-8 bg-stone-50/70 border border-stone-200 rounded-2xl p-5 md:p-6">
            {/* セクション内目次 */}
            <nav aria-label="嵐山エリアガイド目次" className="bg-white border border-stone-200 rounded-xl p-4 space-y-2">
              <p className="text-xs font-black text-emerald-950">📌 嵐山・嵯峨野ガイド目次（ページ内ジャンプ）</p>
              <div className="flex flex-wrap gap-2 text-xs">
                <a href="#arashiyama-timetable" className="px-2.5 py-1 bg-emerald-50 text-emerald-900 rounded-lg hover:bg-emerald-100 font-bold">1. 観光タイムテーブル</a>
                <a href="#arashiyama-yudofu" className="px-2.5 py-1 bg-emerald-50 text-emerald-900 rounded-lg hover:bg-emerald-100 font-bold">2. 嵐山の湯豆腐と食事</a>
                <a href="#arashiyama-cafe" className="px-2.5 py-1 bg-emerald-50 text-emerald-900 rounded-lg hover:bg-emerald-100 font-bold">3. 嵐山のカフェ・甘味</a>
                <a href="#arashiyama-kaiseki" className="px-2.5 py-1 bg-emerald-50 text-emerald-900 rounded-lg hover:bg-emerald-100 font-bold">4. 夕食の豆腐懐石</a>
                <a href="#arashiyama-hotels" className="px-2.5 py-1 bg-emerald-50 text-emerald-900 rounded-lg hover:bg-emerald-100 font-bold">5. 嵐山周辺の宿</a>
                <a href="#arashiyama-spots" className="px-2.5 py-1 bg-emerald-50 text-emerald-900 rounded-lg hover:bg-emerald-100 font-bold">6. 周辺スポット一覧</a>
                <a href="#arashiyama-transport" className="px-2.5 py-1 bg-emerald-50 text-emerald-900 rounded-lg hover:bg-emerald-100 font-bold">7. 移動の選択肢</a>
              </div>
            </nav>

            {/* 1. 観光タイムテーブル */}
            <div id="arashiyama-timetable" className="space-y-4">
              <h3 className="text-lg font-black text-emerald-950 border-b border-stone-200 pb-2">
                1. 嵐山の観光タイムテーブル（時刻は目安）
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="bg-white border border-stone-200 rounded-xl p-4 space-y-2">
                  <h4 className="font-bold text-sm text-teal-900">🚶 観光客パターン</h4>
                  <ul className="text-xs text-stone-700 space-y-1.5 leading-relaxed">
                    <li><strong>8:30</strong> 竹林の小径（朝は人が少なく歩きやすい）</li>
                    <li><strong>9:15</strong> 世界遺産・天龍寺</li>
                    <li><strong>11:00</strong> 湯豆腐の昼食</li>
                    <li><strong>13:00</strong> 大河内山荘庭園</li>
                    <li><strong>14:30</strong> 嵯峨野トロッコ列車か桂川沿いの散策</li>
                    <li><strong>16:00</strong> カフェで抹茶スイーツ</li>
                    <li><strong>17:30</strong> 渡月橋の夕景</li>
                    <li><strong>夜</strong> 夕食か <a href="#arashiyama-hotels" className="text-teal-800 underline font-bold">嵐山周辺の宿</a>へ</li>
                  </ul>
                </div>
                <div className="bg-white border border-stone-200 rounded-xl p-4 space-y-2">
                  <h4 className="font-bold text-sm text-amber-900">🎋 地元デートパターン</h4>
                  <ul className="text-xs text-stone-700 space-y-1.5 leading-relaxed">
                    <li><strong>10:00</strong> 嵐電・嵐山駅（キモノフォレストと駅の足湯）</li>
                    <li><strong>11:30</strong> 湯豆腐ランチ</li>
                    <li><strong>13:30</strong> 竹林の小径と野宮神社</li>
                    <li><strong>15:00</strong> 古民家カフェでお茶</li>
                    <li><strong>17:00</strong> 渡月橋を散歩</li>
                    <li><strong>18:30</strong> 豆腐懐石で夕食</li>
                  </ul>
                </div>
              </div>
            </div>

            {/* 2. 嵐山の湯豆腐と食事 */}
            <div id="arashiyama-yudofu" className="space-y-3">
              <h3 className="text-lg font-black text-emerald-950 border-b border-stone-200 pb-2">
                2. 嵐山の湯豆腐と食事（5軒）
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                <div className="bg-white border border-stone-200 rounded-xl p-4 space-y-1.5">
                  <h4 className="font-bold text-sm text-stone-900">湯豆腐 嵯峨野</h4>
                  <p className="text-xs text-stone-600">竹林の中の純日本建築。メニューは湯豆腐定食が中心。</p>
                  <p className="text-xs font-bold text-amber-700">★4.3（口コミ1,238件）</p>
                  <a href="https://www.google.com/maps/search/?api=1&query=%E6%B9%AF%E8%B1%86%E8%85%90+%E5%B5%AF%E5%B3%A8%E9%87%8E+%E4%BA%AC%E9%83%BD%E5%B8%82%E5%8F%B3%E4%BA%AC%E5%8C%BA" target="_blank" rel="noopener noreferrer" className="inline-block text-xs text-teal-800 underline font-semibold">Googleマップ ↗</a>
                </div>
                <div className="bg-white border border-stone-200 rounded-xl p-4 space-y-1.5">
                  <h4 className="font-bold text-sm text-stone-900">湯豆腐 竹村</h4>
                  <p className="text-xs text-stone-600">昭和37年創業の老舗湯豆腐店。嵯峨の名店「森嘉」の豆腐を使い、胡麻豆腐や柚子釜などが付く湯豆腐コースを味わえます。</p>
                  <p className="text-xs font-bold text-amber-700">★4.1（口コミ610件）</p>
                  <a href="https://www.google.com/maps/search/?api=1&query=%E6%B9%AF%E8%B1%86%E8%85%90+%E7%AB%B9%E6%9D%91+%E4%BA%AC%E9%83%BD%E5%B8%82%E5%8F%B3%E4%BA%AC%E5%8C%BA" target="_blank" rel="noopener noreferrer" className="inline-block text-xs text-teal-800 underline font-semibold">Googleマップ ↗</a>
                </div>
                <div className="bg-white border border-stone-200 rounded-xl p-4 space-y-1.5">
                  <h4 className="font-bold text-sm text-stone-900">嵯峨とうふ 稲 北店</h4>
                  <p className="text-xs text-stone-600">自家製の嵯峨とうふと湯葉の店。</p>
                  <p className="text-xs font-bold text-amber-700">★3.9（口コミ813件）</p>
                  <a href="https://www.google.com/maps/search/?api=1&query=%E5%B5%AF%E5%B3%A8%E3%81%A8%E3%81%86%E3%81%B5+%E7%A8%B2+%E5%8C%97%E5%BA%97+%E4%BA%AC%E9%83%BD%E5%B8%82%E5%8F%B3%E4%BA%AC%E5%8C%BA" target="_blank" rel="noopener noreferrer" className="inline-block text-xs text-teal-800 underline font-semibold">Googleマップ ↗</a>
                </div>
                <div className="bg-white border border-stone-200 rounded-xl p-4 space-y-1.5">
                  <h4 className="font-bold text-sm text-stone-900">嵐山よしむら</h4>
                  <p className="text-xs text-stone-600">渡月橋と桂川を店内から望める蕎麦店。国産の玄蕎麦を石臼挽きして打つ手打ち蕎麦と、観光の中心にありながら落ち着いた和の空間が魅力です。</p>
                  <a href="https://www.google.com/maps/search/?api=1&query=%E5%B5%90%E5%B1%B1%E3%82%88%E3%81%97%E3%82%80%E3%82%89+%E4%BA%AC%E9%83%BD%E5%B8%82%E5%8F%B3%E4%BA%AC%E5%8C%BA" target="_blank" rel="noopener noreferrer" className="inline-block text-xs text-teal-800 underline font-semibold">Googleマップ ↗</a>
                </div>
                <div className="bg-white border border-stone-200 rounded-xl p-4 space-y-1.5">
                  <h4 className="font-bold text-sm text-stone-900">うなぎ屋 廣川</h4>
                  <p className="text-xs text-stone-600">蒸してから紀州備長炭で焼き上げる江戸焼うなぎの名店。ふっくらとした食感と秘伝のタレが特徴で、事前予約して訪れるのが確実です。</p>
                  <a href="https://www.google.com/maps/search/?api=1&query=%E3%81%86%E3%81%AA%E3%81%8E%E5%B1%8B+%E5%BB%A3%E5%B7%9D+%E4%BA%AC%E9%83%BD%E5%B8%82%E5%8F%B3%E4%BA%AC%E5%8C%BA" target="_blank" rel="noopener noreferrer" className="inline-block text-xs text-teal-800 underline font-semibold">Googleマップ ↗</a>
                </div>
              </div>
            </div>

            {/* 3. 嵐山のカフェ・甘味 */}
            <div id="arashiyama-cafe" className="space-y-3">
              <h3 className="text-lg font-black text-emerald-950 border-b border-stone-200 pb-2">
                3. 嵐山のカフェ・甘味（4軒）
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                <div className="bg-white border border-stone-200 rounded-xl p-4 space-y-1.5">
                  <h4 className="font-bold text-sm text-stone-900">よーじやカフェ 嵯峨野嵐山店</h4>
                  <p className="text-xs text-stone-600">あぶらとり紙で知られる「よーじや」のカフェ。顔のラテアートのカプチーノと抹茶ロールケーキ。野宮神社の近く。</p>
                  <a href="https://www.google.com/maps/search/?api=1&query=%E3%82%88%E3%83%BC%E3%81%98%E3%82%84%E3%82%AB%E3%83%95%E3%82%A7+%E5%B5%AF%E5%B3%A8%E9%87%8E%E5%B5%90%E5%B1%B1%E5%BA%97+%E4%BA%AC%E9%83%BD%E5%B8%82%E5%8F%B3%E4%BA%AC%E5%8C%BA" target="_blank" rel="noopener noreferrer" className="inline-block text-xs text-teal-800 underline font-semibold">Googleマップ ↗</a>
                </div>
                <div className="bg-white border border-stone-200 rounded-xl p-4 space-y-1.5">
                  <h4 className="font-bold text-sm text-stone-900">パンとエスプレッソと嵐山庭園</h4>
                  <p className="text-xs text-stone-600">茅葺き屋根の古民家を改装したベーカリーカフェ。</p>
                  <a href="https://www.google.com/maps/search/?api=1&query=%E3%83%91%E3%83%B3%E3%81%A8%E3%82%A8%E3%82%B9%E3%83%97%E3%83%AC%E3%83%83%E3%82%BD%E3%81%A8%E5%B5%90%E5%B1%B1%E5%BA%AD%E5%9C%92+%E4%BA%AC%E9%83%BD%E5%B8%82%E5%8F%B3%E4%BA%AC%E5%8C%BA" target="_blank" rel="noopener noreferrer" className="inline-block text-xs text-teal-800 underline font-semibold">Googleマップ ↗</a>
                </div>
                <div className="bg-white border border-stone-200 rounded-xl p-4 space-y-1.5">
                  <h4 className="font-bold text-sm text-stone-900">京豆庵 京都嵯峨嵐山店</h4>
                  <p className="text-xs text-stone-600">逆さにしても落ちないお豆腐ソフトクリームで知られる。嵐山店限定の黒ごまきな粉豆腐ソフト。</p>
                  <a href="https://www.google.com/maps/search/?api=1&query=%E4%BA%AC%E8%B1%86%E5%BA%B5+%E4%BA%AC%E9%83%BD%E5%B5%AF%E5%B3%A8%E5%B5%90%E5%B1%B1%E5%BA%97+%E4%BA%AC%E9%83%BD%E5%B8%82%E5%8F%B3%E4%BA%AC%E5%8C%BA" target="_blank" rel="noopener noreferrer" className="inline-block text-xs text-teal-800 underline font-semibold">Googleマップ ↗</a>
                </div>
                <div className="bg-white border border-stone-200 rounded-xl p-4 space-y-1.5">
                  <h4 className="font-bold text-sm text-stone-900">eX cafe（イクスカフェ）京都嵐山本店</h4>
                  <p className="text-xs text-stone-600">昭和初期の旧邸宅をリノベーションした和モダンカフェ。日本庭園を眺めながらミニ七輪で自分で焼く「ほくほく、お団子セット」が人気です。</p>
                  <a href="https://www.google.com/maps/search/?api=1&query=eX+cafe+%E4%BA%AC%E9%83%BD%E5%B5%90%E5%B1%B1%E6%9C%AC%E5%BA%97" target="_blank" rel="noopener noreferrer" className="inline-block text-xs text-teal-800 underline font-semibold">Googleマップ ↗</a>
                </div>
              </div>
            </div>

            {/* 4. 夕食の豆腐懐石 */}
            <div id="arashiyama-kaiseki" className="space-y-3">
              <h3 className="text-lg font-black text-emerald-950 border-b border-stone-200 pb-2">
                4. 夕食の豆腐懐石（1軒）
              </h3>
              <p className="text-xs text-stone-700 leading-relaxed">
                嵐山の夜は静かで、飲食店も早く閉まる所が多いため、夕食は事前に候補を決めておくと安心です。特に渡月橋周辺は17時以降に閉店する土産店や茶屋が増えるため、ランチを少し遅めに取るか、宿泊先の夕食付きプランと組み合わせて動線を組むと無理なく過ごせます。また、嵯峨野トロッコ列車や保津川下りを利用する場合は、季節や天候によって運行本数や最終便が変わるため、午前中のうちに竹林の小径と天龍寺を回り、午後に乗り物やカフェを配置するのが混雑を避けるコツです。阪急嵐山駅・JR嵯峨嵐山駅・嵐電嵐山駅はそれぞれ徒歩10〜15分ほど離れているため、帰りの路線に合わせて最後の立ち寄りスポットを決めておくと移動がスムーズになります。
              </p>
              <div className="bg-white border border-stone-200 rounded-xl p-4 space-y-1.5">
                <h4 className="font-bold text-sm text-stone-900">松籟庵</h4>
                <p className="text-xs text-stone-600">渡月橋の上流、近衛文麿の別邸と伝わる建物でいただく豆腐懐石。昼の豆腐懐石コースは4,104円〜（要予約の枠がある）。</p>
                <a href="https://www.google.com/maps/search/?api=1&query=%E6%9D%BE%E7%B1%9F%E5%BA%B5+%E4%BA%AC%E9%83%BD%E5%B8%82%E5%8F%B3%E4%BA%AC%E5%8C%BA" target="_blank" rel="noopener noreferrer" className="inline-block text-xs text-teal-800 underline font-semibold">Googleマップ ↗</a>
              </div>
            </div>

            {/* 5. 嵐山周辺の宿 */}
            <div id="arashiyama-hotels" className="space-y-3">
              <h3 className="text-lg font-black text-emerald-950 border-b border-stone-200 pb-2">
                5. 嵐山周辺の宿（4軒／朝の静かな竹林散策には朝食付き宿泊が便利）
              </h3>
              <p className="text-xs text-stone-600 leading-relaxed">
                嵐山の温泉旅館では大浴場と客室でドライヤーの機種が異なる場合があるため、貸出備品の確認ポイントは<a href="/posts/ryokan-hair-dryer-iron-rental-guide/" className="text-teal-800 underline font-semibold">旅館のドライヤー・ヘアアイロン貸出ガイド</a>にまとめています。
              </p>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                <div className="bg-white border border-stone-200 rounded-xl p-4 space-y-1">
                  <h4 className="font-bold text-sm text-stone-900">
                    <a href="https://hb.afl.rakuten.co.jp/hgc/54d2a438.4bc4abc2.54d2a439.aa1be583/?pc=https%3A%2F%2Ftravel.rakuten.co.jp%2FHOTEL%2F8838%2F8838.html" target="_blank" rel="sponsored noopener noreferrer" className="text-teal-900 underline hover:text-teal-700">
                      京都 嵐山温泉 渡月亭 ↗（PR）
                    </a>
                  </h4>
                  <p className="text-xs font-bold text-amber-700">★4.15（口コミ256件）／ ¥23,400〜</p>
                </div>
                <div className="bg-white border border-stone-200 rounded-xl p-4 space-y-1">
                  <h4 className="font-bold text-sm text-stone-900">
                    <a href="https://hb.afl.rakuten.co.jp/hgc/54d2a438.4bc4abc2.54d2a439.aa1be583/?pc=https%3A%2F%2Ftravel.rakuten.co.jp%2FHOTEL%2F130702%2F130702.html" target="_blank" rel="sponsored noopener noreferrer" className="text-teal-900 underline hover:text-teal-700">
                      京都 嵐山温泉 花伝抄（共立リゾート） ↗（PR）
                    </a>
                  </h4>
                  <p className="text-xs font-bold text-amber-700">★4.45（口コミ1,999件）／ ¥25,900〜</p>
                </div>
                <div className="bg-white border border-stone-200 rounded-xl p-4 space-y-1">
                  <h4 className="font-bold text-sm text-stone-900">
                    <a href="https://hb.afl.rakuten.co.jp/hgc/54d2a438.4bc4abc2.54d2a439.aa1be583/?pc=https%3A%2F%2Ftravel.rakuten.co.jp%2FHOTEL%2F158466%2F158466.html" target="_blank" rel="sponsored noopener noreferrer" className="text-teal-900 underline hover:text-teal-700">
                      翠嵐ラグジュアリーコレクションホテル京都 ↗（PR）
                    </a>
                  </h4>
                  <p className="text-xs font-bold text-amber-700">★4.71（口コミ31件）／ ¥60,088〜</p>
                </div>
                <div className="bg-white border border-stone-200 rounded-xl p-4 space-y-1">
                  <h4 className="font-bold text-sm text-stone-900">
                    <a href="https://hb.afl.rakuten.co.jp/hgc/54d2a438.4bc4abc2.54d2a439.aa1be583/?pc=https%3A%2F%2Ftravel.rakuten.co.jp%2FHOTEL%2F168472%2F168472.html" target="_blank" rel="sponsored noopener noreferrer" className="text-teal-900 underline hover:text-teal-700">
                      ホーム・ステイ・椛 嵐山 京都 ↗（PR）
                    </a>
                  </h4>
                  <p className="text-xs font-bold text-amber-700">★4.8（口コミ18件）／ ¥7,442〜</p>
                </div>
              </div>
            </div>

            {/* 6. 周辺スポット一覧 */}
            <div id="arashiyama-spots" className="space-y-3">
              <h3 className="text-lg font-black text-emerald-950 border-b border-stone-200 pb-2">
                6. 周辺スポット一覧
              </h3>
              <ul className="grid grid-cols-1 md:grid-cols-3 gap-2.5 text-xs">
                <li className="bg-white border border-stone-200 rounded-xl p-3 space-y-1">
                  <p className="font-bold text-stone-900">渡月橋</p>
                  <p className="text-stone-600">桂川に架かる嵐山の象徴的な木造欄干の橋。</p>
                  <a href="https://www.google.com/maps/search/?api=1&query=%E6%B8%A1%E6%9C%88%E6%A9%8B+%E4%BA%AC%E9%83%BD%E5%B8%82%E5%8F%B3%E4%BA%AC%E5%8C%BA" target="_blank" rel="noopener noreferrer" className="text-teal-800 underline font-semibold">Googleマップ ↗</a>
                </li>
                <li className="bg-white border border-stone-200 rounded-xl p-3 space-y-1">
                  <p className="font-bold text-stone-900">竹林の小径</p>
                  <p className="text-stone-600">天龍寺北側から大河内山荘へ続く人気の散策路。</p>
                  <a href="https://www.google.com/maps/search/?api=1&query=%E7%AB%B9%E6%9E%97%E3%81%AE%E5%B0%8F%E5%BE%84+%E4%BA%AC%E9%83%BD%E5%B8%82%E5%8F%B3%E4%BA%AC%E5%8C%BA" target="_blank" rel="noopener noreferrer" className="text-teal-800 underline font-semibold">Googleマップ ↗</a>
                </li>
                <li className="bg-white border border-stone-200 rounded-xl p-3 space-y-1">
                  <p className="font-bold text-stone-900">天龍寺</p>
                  <p className="text-stone-600">曹源池庭園で知られる世界遺産の禅寺。</p>
                  <a href="https://www.google.com/maps/search/?api=1&query=%E5%A4%A9%E9%BE%8D%E5%AF%BA+%E4%BA%AC%E9%83%BD%E5%B8%82%E5%8F%B3%E4%BA%AC%E5%8C%BA" target="_blank" rel="noopener noreferrer" className="text-teal-800 underline font-semibold">Googleマップ ↗</a>
                </li>
                <li className="bg-white border border-stone-200 rounded-xl p-3 space-y-1">
                  <p className="font-bold text-stone-900">野宮神社</p>
                  <p className="text-stone-600">竹林の中に鎮座する縁結び・学業成就の神社。</p>
                  <a href="https://www.google.com/maps/search/?api=1&query=%E9%87%8E%E5%AE%AE%E7%A5%9E%E7%A4%BE+%E4%BA%AC%E9%83%BD%E5%B8%82%E5%8F%B3%E4%BA%AC%E5%8C%BA" target="_blank" rel="noopener noreferrer" className="text-teal-800 underline font-semibold">Googleマップ ↗</a>
                </li>
                <li className="bg-white border border-stone-200 rounded-xl p-3 space-y-1">
                  <p className="font-bold text-stone-900">嵐電嵐山駅</p>
                  <p className="text-stone-600">キモノフォレストや駅の足湯がある観光拠点駅。</p>
                  <a href="https://www.google.com/maps/search/?api=1&query=%E5%B5%90%E9%9B%BB%E5%B5%90%E5%B1%B1%E9%A7%85+%E4%BA%AC%E9%83%BD%E5%B8%82%E5%8F%B3%E4%BA%AC%E5%8C%BA" target="_blank" rel="noopener noreferrer" className="text-teal-800 underline font-semibold">Googleマップ ↗</a>
                </li>
                <li className="bg-white border border-stone-200 rounded-xl p-3 space-y-1">
                  <p className="font-bold text-stone-900">大河内山荘庭園</p>
                  <p className="text-stone-600">京都盆地や嵐山を望む回遊式庭園。</p>
                  <a href="https://www.google.com/maps/search/?api=1&query=%E5%A4%A7%E6%B2%B3%E5%86%85%E5%B1%B1%E8%8D%98%E5%BA%AD%E5%9C%92+%E4%BA%AC%E9%83%BD%E5%B8%82%E5%8F%B3%E4%BA%AC%E5%8C%BA" target="_blank" rel="noopener noreferrer" className="text-teal-800 underline font-semibold">Googleマップ ↗</a>
                </li>
                <li className="bg-white border border-stone-200 rounded-xl p-3 space-y-1">
                  <p className="font-bold text-stone-900">常寂光寺（人混みを避けて静かに歩ける嵯峨野の穴場古刹）</p>
                  <p className="text-stone-600">小倉山の中腹に佇む静かな古刹。</p>
                  <a href="https://www.google.com/maps/search/?api=1&query=%E5%B8%B8%E5%AF%82%E5%85%89%E5%AF%BA+%E4%BA%AC%E9%83%BD%E5%B8%82%E5%8F%B3%E4%BA%AC%E5%8C%BA" target="_blank" rel="noopener noreferrer" className="text-teal-800 underline font-semibold">Googleマップ ↗</a>
                </li>
                <li className="bg-white border border-stone-200 rounded-xl p-3 space-y-1">
                  <p className="font-bold text-stone-900">嵯峨野トロッコ列車（トロッコ嵯峨駅）</p>
                  <p className="text-stone-600">保津川沿いの渓谷美を走る観光列車の発着駅。</p>
                  <a href="https://www.google.com/maps/search/?api=1&query=%E3%83%88%E3%83%AD%E3%83%83%E3%82%B3%E5%B5%AF%E5%B3%A8%E9%A7%85+%E4%BA%AC%E9%83%BD%E5%B8%82%E5%8F%B3%E4%BA%AC%E5%8C%BA" target="_blank" rel="noopener noreferrer" className="text-teal-800 underline font-semibold">Googleマップ ↗</a>
                </li>
                <li className="bg-white border border-stone-200 rounded-xl p-3 space-y-1">
                  <p className="font-bold text-stone-900">保津川下り</p>
                  <p className="text-stone-600">亀岡から嵐山・渡月橋付近まで下る伝統の舟下り。</p>
                  <a href="https://www.google.com/maps/search/?api=1&query=%E4%BF%9D%E6%B4%A5%E5%B7%9D%E4%B8%8B%E3%82%8A+%E4%BA%AC%E9%83%BD%E5%B8%82%E5%8F%B3%E4%BA%AC%E5%8C%BA" target="_blank" rel="noopener noreferrer" className="text-teal-800 underline font-semibold">Googleマップ ↗</a>
                </li>
              </ul>
            </div>

            {/* 7. 移動の選択肢ブロック */}
            <div id="arashiyama-transport" className="bg-white border border-stone-200 rounded-xl p-4 space-y-2">
              <h3 className="text-base font-black text-emerald-950">
                7. 移動の選択肢
              </h3>
              <p className="text-xs text-stone-700 leading-relaxed">
                京都駅からは<strong>JR嵯峨野線で嵯峨嵐山駅</strong>、四条・河原町方面からは<strong>嵐電</strong>が便利です。嵐山は道が狭く駐車場も少ないため、車より<strong>電車が正解</strong>で、レンタカーは不要です。なお、竹林の小径と渡月橋は午前中が空いていて歩きやすいので早めの出発がおすすめです。
              </p>
            </div>

            <p className="text-[11px] text-stone-500 border-t border-stone-200 pt-3">
              ※情報の確認日：2026年12月8日。価格・営業時間は変更される場合があります。最新の営業時間はGoogleマップでご確認ください。
            </p>

            <div className="bg-emerald-50/60 border border-emerald-200 rounded-xl p-4 space-y-1.5">
              <h4 className="font-bold text-xs text-emerald-950">嵐山・嵯峨野を快適に回るための季節・服装メモ</h4>
              <p className="text-xs text-stone-700 leading-relaxed">
                嵐山・嵯峨野エリアは竹林の小径や天龍寺の庭園、渡月橋周辺など屋外を歩く時間が長いため、歩きやすいスニーカーやローヒールの靴が適しています。春（桜）と秋（紅葉）のピークシーズンは午前10時頃から歩道や橋の上が混み合うため、早朝に到着して竹林から先に巡ると写真を撮りやすく快適です。夏場は川沿いの日差しが強く、冬場は桂川からの風が冷え込むため、季節に応じた羽織ものや日除けを用意しておくと安心です。また、店舗の営業時間や定休日は季節により変動するため、訪問前にGoogleマップ等で最新情報をご確認ください。
              </p>
            </div>
          </div>
        </section>
      )}

      {/* 🦀 兵庫「城崎温泉 徹底観光ガイド」新設セクション */}
      {prefInfo.slug === "hyogo" && (
        <section id="kinosaki-guide" className="bg-white border border-slate-200 rounded-3xl p-6 md:p-8 shadow-xs space-y-8">
          <div className="space-y-2 border-b border-slate-100 pb-4">
            <span className="text-[11px] font-black uppercase tracking-wider text-emerald-800 bg-emerald-50 px-2.5 py-1 rounded inline-block">
              KINOSAKI ONSEN AREA GUIDE
            </span>
            <h2 className="text-2xl md:text-3xl font-black font-journal-serif text-emerald-950">
              城崎温泉 徹底観光ガイド
            </h2>
            <p className="text-xs md:text-sm text-emerald-950/80 leading-relaxed font-medium">
              城崎温泉で有名なものといえば、7つの外湯めぐりと冬の名物・松葉ガニ。温泉街の歩き方とカニ料理店を紹介します。
            </p>
          </div>

          <div className="space-y-8 bg-stone-50/70 border border-stone-200 rounded-2xl p-5 md:p-6">
            {/* セクション内目次 */}
            <nav aria-label="城崎温泉エリアガイド目次" className="bg-white border border-stone-200 rounded-xl p-4 space-y-2">
              <p className="text-xs font-black text-emerald-950">📌 城崎温泉ガイド目次（ページ内ジャンプ）</p>
              <div className="flex flex-wrap gap-2 text-xs">
                <a href="#kinosaki-timetable" className="px-2.5 py-1 bg-emerald-50 text-emerald-900 rounded-lg hover:bg-emerald-100 font-bold">1. 観光タイムテーブル</a>
                <a href="#kinosaki-kani" className="px-2.5 py-1 bg-emerald-50 text-emerald-900 rounded-lg hover:bg-emerald-100 font-bold">2. 城崎のカニ料理</a>
                <a href="#kinosaki-sotoyu" className="px-2.5 py-1 bg-emerald-50 text-emerald-900 rounded-lg hover:bg-emerald-100 font-bold">3. 外湯めぐりの歩き方</a>
                <a href="#kinosaki-cafe" className="px-2.5 py-1 bg-emerald-50 text-emerald-900 rounded-lg hover:bg-emerald-100 font-bold">4. カフェ・甘味</a>
                <a href="#kinosaki-hotels" className="px-2.5 py-1 bg-emerald-50 text-emerald-900 rounded-lg hover:bg-emerald-100 font-bold">5. 城崎温泉の宿</a>
                <a href="#kinosaki-spots" className="px-2.5 py-1 bg-emerald-50 text-emerald-900 rounded-lg hover:bg-emerald-100 font-bold">6. 周辺スポット一覧</a>
                <a href="#kinosaki-transport" className="px-2.5 py-1 bg-emerald-50 text-emerald-900 rounded-lg hover:bg-emerald-100 font-bold">7. 移動の選択肢</a>
              </div>
            </nav>

            {/* 1. 観光タイムテーブル */}
            <div id="kinosaki-timetable" className="space-y-4">
              <h3 className="text-lg font-black text-emerald-950 border-b border-stone-200 pb-2">
                1. 城崎温泉の観光タイムテーブル（時刻は目安）
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="bg-white border border-stone-200 rounded-xl p-4 space-y-2">
                  <h4 className="font-bold text-sm text-teal-900">♨️ 宿泊パターン</h4>
                  <ul className="text-xs text-stone-700 space-y-1.5 leading-relaxed">
                    <li><strong>14:00</strong> 城崎温泉駅に到着、<a href="#kinosaki-hotels" className="text-teal-800 underline font-bold">城崎温泉の宿</a>にチェックイン</li>
                    <li><strong>15:00</strong> 浴衣に着替えて外湯めぐり1湯目</li>
                    <li><strong>16:30</strong> カフェでひと息</li>
                    <li><strong>18:00</strong> 宿でカニ尽くしの夕食</li>
                    <li><strong>20:30</strong> 夜の外湯と大谿川の柳並木を散歩</li>
                    <li><strong>翌朝</strong> 朝風呂と温泉街の散策</li>
                  </ul>
                </div>
                <div className="bg-white border border-stone-200 rounded-xl p-4 space-y-2">
                  <h4 className="font-bold text-sm text-amber-900">🦀 日帰りパターン</h4>
                  <ul className="text-xs text-stone-700 space-y-1.5 leading-relaxed">
                    <li><strong>11:00</strong> 城崎温泉駅に到着</li>
                    <li><strong>11:30</strong> 海鮮の店でカニの昼食</li>
                    <li><strong>13:00</strong> 外湯を2湯めぐる</li>
                    <li><strong>15:00</strong> 足湯カフェでジェラート</li>
                    <li><strong>16:00</strong> 玄武洞へ足を延ばす（※時間が押した場合は玄武洞を省略しても問題ありません）</li>
                    <li><strong>17:30</strong> 駅から帰路</li>
                  </ul>
                </div>
              </div>
            </div>

            {/* 2. 城崎のカニ料理 */}
            <div id="kinosaki-kani" className="space-y-3">
              <h3 className="text-lg font-black text-emerald-950 border-b border-stone-200 pb-2">
                2. 城崎のカニ料理（5軒）
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                <div className="bg-white border border-stone-200 rounded-xl p-4 space-y-1.5">
                  <h4 className="font-bold text-sm text-stone-900">さんぽう西村屋 本店</h4>
                  <p className="text-xs text-stone-600">老舗旅館・西村屋の食事処。ランチ限定の特撰活松葉蟹コース「初花」38,500円。</p>
                  <a href="https://www.google.com/maps/search/?api=1&query=%E3%81%95%E3%82%93%E3%81%BD%E3%81%86%E8%A5%BF%E6%9D%91%E5%B1%8B+%E6%9C%AC%E5%BA%97+%E8%B1%8A%E5%B2%A1%E5%B8%82%E5%9F%8E%E5%B4%8E%E7%94%BA" target="_blank" rel="noopener noreferrer" className="inline-block text-xs text-teal-800 underline font-semibold">Googleマップ ↗</a>
                </div>
                <div className="bg-white border border-stone-200 rounded-xl p-4 space-y-1.5">
                  <h4 className="font-bold text-sm text-stone-900">湯楽（Yuraku Kinosaki Spa＆Gardens）</h4>
                  <p className="text-xs text-stone-600">カニ尽くしコース28,980円。日帰りでも内湯入浴つきで利用できる。</p>
                  <a href="https://www.google.com/maps/search/?api=1&query=%E6%B9%AF%E6%A5%BD+%E8%B1%8A%E5%B2%A1%E5%B8%82%E5%9F%8E%E5%B4%8E%E7%94%BA" target="_blank" rel="noopener noreferrer" className="inline-block text-xs text-teal-800 underline font-semibold">Googleマップ ↗</a>
                </div>
                <div className="bg-white border border-stone-200 rounded-xl p-4 space-y-1.5">
                  <h4 className="font-bold text-sm text-stone-900">かど家</h4>
                  <p className="text-xs text-stone-600">カニ鍋5,500円〜、冷凍カニのフルコース15,000円と予算に合わせやすい。</p>
                  <a href="https://www.google.com/maps/search/?api=1&query=%E3%81%8B%E3%81%A9%E5%AE%B6+%E8%B1%8A%E5%B2%A1%E5%B8%82%E5%9F%8E%E5%B4%8E%E7%94%BA" target="_blank" rel="noopener noreferrer" className="inline-block text-xs text-teal-800 underline font-semibold">Googleマップ ↗</a>
                </div>
                <div className="bg-white border border-stone-200 rounded-xl p-4 space-y-1.5">
                  <h4 className="font-bold text-sm text-stone-900">てら川</h4>
                  <p className="text-xs text-stone-600">津居山港産タグ付き松葉ガニ専門。鮮魚店「鮮魚てらかわ」直営で、駅から徒歩2分。</p>
                  <a href="https://www.google.com/maps/search/?api=1&query=%E3%81%A6%E3%82%89%E5%B7%9D+%E8%B1%8A%E5%B2%A1%E5%B8%82%E5%9F%8E%E5%B4%8E%E7%94%BA" target="_blank" rel="noopener noreferrer" className="inline-block text-xs text-teal-800 underline font-semibold">Googleマップ ↗</a>
                </div>
                <div className="bg-white border border-stone-200 rounded-xl p-4 space-y-1.5">
                  <h4 className="font-bold text-sm text-stone-900">おけしょう鮮魚の海中苑</h4>
                  <p className="text-xs text-stone-600">1階の鮮魚店で選んだ魚介を2階の食事処で調理してもらえる。かに刺しとかに・えび丼。駅から徒歩3分。</p>
                  <a href="https://www.google.com/maps/search/?api=1&query=%E3%81%8A%E3%81%91%E3%81%97%E3%82%87%E3%81%86%E9%AE%AE%E9%AD%9A%E3%81%AE%E6%B5%B7%E4%B8%AD%E8%8B%91+%E8%B1%8A%E5%B2%A1%E5%B8%82%E5%9F%8E%E5%B4%8E%E7%94%BA" target="_blank" rel="noopener noreferrer" className="inline-block text-xs text-teal-800 underline font-semibold">Googleマップ ↗</a>
                </div>
              </div>
            </div>

            {/* 3. 外湯めぐりの歩き方 */}
            <div id="kinosaki-sotoyu" className="bg-white border border-stone-200 rounded-xl p-4 space-y-2">
              <h3 className="text-lg font-black text-emerald-950 border-b border-stone-200 pb-2">
                3. 外湯めぐりの歩き方
              </h3>
              <p className="text-xs text-stone-700 leading-relaxed">
                城崎温泉では、7つの外湯を浴衣と下駄でめぐるのが昔からの流儀です。温泉街に宿泊すると外湯めぐりのパス（ゆめぱ）等を利用しやすく、夜や早朝も含めてゆったりと湯巡りできます。
              </p>
              <ul className="text-xs text-stone-700 space-y-1 leading-relaxed list-disc pl-5">
                <li><strong>一の湯</strong>：天然の岩盤をくり抜いた「洞窟風呂」が名物で、温泉街の中心に佇む象徴的な外湯です。</li>
                <li><strong>御所の湯</strong>：京都御所を思わせる優美な建築と、滝を望む開放的な露天風呂が特徴です。</li>
                <li><strong>鴻の湯</strong>：城崎最古の湯と伝わり、落ち着いた庭園露天風呂で静かに温まれます。</li>
                <li><strong>まんだら湯</strong>：道智上人の伝説が残る唐破風造りの外観で、木桶の露天風呂が魅力です。</li>
                <li><strong>地蔵湯</strong>：和風灯籠をモチーフにしたモダンな外観と、広々とした内湯が親しまれています。</li>
                <li><strong>柳湯</strong>：大谿川の柳並木沿いにあり、こぢんまりとした深めの湯船が通好みの外湯です。</li>
                <li><strong>駅舎温泉 さとの湯</strong>：JR城崎温泉駅の隣に位置し、展望露天風呂を備えます（※営業状況は事前確認推奨）。</li>
              </ul>
              <p className="text-xs text-stone-700 leading-relaxed pt-1">
                7つの外湯はそれぞれ定休日（週1日程度）が設定されているため、お目当ての湯がある場合は事前に営業日を確認しておくと安心です。夕方はチェックイン直後の宿泊客で賑わいやすいため、夕食後の夜時間帯や翌朝の開湯直後を狙うと比較的落ち着いて入浴できます。冬場の松葉ガニシーズンは駅周辺から大谿川沿いにかけて混み合うため、ランチや土産選びは少し早めの時間帯に動くと快適です。
              </p>
            </div>

            {/* 4. 外湯めぐりの合間のカフェ・甘味 */}
            <div id="kinosaki-cafe" className="space-y-3">
              <h3 className="text-lg font-black text-emerald-950 border-b border-stone-200 pb-2">
                4. 外湯めぐりの合間のカフェ・甘味・土産（4軒）
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                <div className="bg-white border border-stone-200 rounded-xl p-4 space-y-1.5">
                  <h4 className="font-bold text-sm text-stone-900">短編喫茶Un</h4>
                  <p className="text-xs text-stone-600">駅から徒歩2分のブックカフェ。約3,000冊の短編小説が並び、生バターどら焼きが名物。</p>
                  <div className="flex flex-wrap gap-3 text-xs">
                    <a href="https://www.google.com/maps/search/?api=1&query=%E7%9F%AD%E7%B7%A8%E5%96%AB%E8%8C%B6Un+%E8%B1%8A%E5%B2%A1%E5%B8%82%E5%9F%8E%E5%B4%8E%E7%94%BA" target="_blank" rel="noopener noreferrer" className="text-teal-800 underline font-semibold">Googleマップ ↗</a>
                    <a href="https://www.kinosaki-un.com/" target="_blank" rel="noopener noreferrer" className="text-stone-700 underline font-semibold">公式サイト ↗</a>
                  </div>
                </div>
                <div className="bg-white border border-stone-200 rounded-xl p-4 space-y-1.5">
                  <h4 className="font-bold text-sm text-stone-900">城崎ジェラートカフェChaya</h4>
                  <p className="text-xs text-stone-600">元湯のそばで足湯につかりながら、手作りの城崎ジェラートと「ぷるぷる温泉たまご」が楽しめる。</p>
                  <a href="https://www.google.com/maps/search/?api=1&query=%E5%9F%8E%E5%B4%8E%E3%82%B8%E3%82%A7%E3%83%A9%E3%83%BC%E3%83%88%E3%82%AB%E3%83%95%E3%82%A7Chaya+%E8%B1%8A%E5%B2%A1%E5%B8%82%E5%9F%8E%E5%B4%8E%E7%94%BA" target="_blank" rel="noopener noreferrer" className="inline-block text-xs text-teal-800 underline font-semibold">Googleマップ ↗</a>
                </div>
                <div className="bg-white border border-stone-200 rounded-xl p-4 space-y-1.5">
                  <h4 className="font-bold text-sm text-stone-900">OFF. KINOSAKI</h4>
                  <p className="text-xs text-stone-600">木屋町通りの閑静な場所にあるおしゃれなカフェ・バー。こだわりのコーヒーやケーキを味わいながら静かな大人の時間を過ごせます。</p>
                  <a href="https://www.google.com/maps/search/?api=1&query=OFF.+KINOSAKI+%E8%B1%8A%E5%B2%A1%E5%B8%82%E5%9F%8E%E5%B4%8E%E7%94%BA" target="_blank" rel="noopener noreferrer" className="inline-block text-xs text-teal-800 underline font-semibold">Googleマップ ↗</a>
                </div>
                <div className="bg-white border border-stone-200 rounded-xl p-4 space-y-1.5">
                  <h4 className="font-bold text-sm text-stone-900">城崎温泉みなとや</h4>
                  <p className="text-xs text-stone-600">豊岡市城崎町湯島416にある老舗菓子・土産店。銘菓「綾たちばな」や「かに最中」、城崎伝統の麦わら細工など手土産選びに重宝します。</p>
                  <p className="text-xs font-bold text-amber-700">★4.84（口コミ49件）</p>
                  <a href="https://www.google.com/maps/search/?api=1&query=%E5%9F%8E%E5%B4%8E%E6%B8%A9%E6%B3%89%E3%81%BF%E3%81%AA%E3%81%A8%E3%82%84+%E8%B1%8A%E5%B2%A1%E5%B8%82%E5%9F%8E%E5%B4%8E%E7%94%BA%E6%B9%AF%E5%B3%B6416" target="_blank" rel="noopener noreferrer" className="inline-block text-xs text-teal-800 underline font-semibold">Googleマップ ↗</a>
                </div>
              </div>
            </div>

            {/* 5. 城崎温泉の宿 */}
            <div id="kinosaki-hotels" className="space-y-3">
              <h3 className="text-lg font-black text-emerald-950 border-b border-stone-200 pb-2">
                5. 城崎温泉の宿（4軒／朝風呂と宿の朝食を楽しんでから外湯へ）
              </h3>
              <p className="text-xs text-stone-600 leading-relaxed">
                城崎温泉で外湯めぐりや朝風呂を繰り返す日は髪を乾かす回数も増えるため、宿のドライヤー事情は<a href="/posts/ryokan-hair-dryer-iron-rental-guide/" className="text-teal-800 underline font-semibold">旅館のドライヤー・ヘアアイロン貸出ガイド</a>で事前に把握しておくと便利です。
              </p>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                <div className="bg-white border border-stone-200 rounded-xl p-4 space-y-1">
                  <h4 className="font-bold text-sm text-stone-900">
                    <a href="https://hb.afl.rakuten.co.jp/hgc/54d2a438.4bc4abc2.54d2a439.aa1be583/?pc=https%3A%2F%2Ftravel.rakuten.co.jp%2FHOTEL%2F18819%2F18819.html" target="_blank" rel="sponsored noopener noreferrer" className="text-teal-900 underline hover:text-teal-700">
                      城崎温泉 旅館 お宿 白山 ↗（PR）
                    </a>
                  </h4>
                  <p className="text-xs font-bold text-amber-700">★4.26（口コミ2,734件）／ ¥15,400〜</p>
                </div>
                <div className="bg-white border border-stone-200 rounded-xl p-4 space-y-1">
                  <h4 className="font-bold text-sm text-stone-900">
                    <a href="https://hb.afl.rakuten.co.jp/hgc/54d2a438.4bc4abc2.54d2a439.aa1be583/?pc=https%3A%2F%2Ftravel.rakuten.co.jp%2FHOTEL%2F8766%2F8766.html" target="_blank" rel="sponsored noopener noreferrer" className="text-teal-900 underline hover:text-teal-700">
                      城崎温泉 つちや旅館 ↗（PR）
                    </a>
                  </h4>
                  <p className="text-xs font-bold text-amber-700">★4.61（口コミ255件）／ ¥17,600〜</p>
                </div>
                <div className="bg-white border border-stone-200 rounded-xl p-4 space-y-1">
                  <h4 className="font-bold text-sm text-stone-900">
                    <a href="https://hb.afl.rakuten.co.jp/hgc/54d2a438.4bc4abc2.54d2a439.aa1be583/?pc=https%3A%2F%2Ftravel.rakuten.co.jp%2FHOTEL%2F8509%2F8509.html" target="_blank" rel="sponsored noopener noreferrer" className="text-teal-900 underline hover:text-teal-700">
                      城崎温泉 小林屋 ↗（PR）
                    </a>
                  </h4>
                  <p className="text-xs font-bold text-amber-700">★4.92（口コミ145件）／ ¥52,800〜</p>
                </div>
                <div className="bg-white border border-stone-200 rounded-xl p-4 space-y-1">
                  <h4 className="font-bold text-sm text-stone-900">
                    <a href="https://hb.afl.rakuten.co.jp/hgc/54d2a438.4bc4abc2.54d2a439.aa1be583/?pc=https%3A%2F%2Ftravel.rakuten.co.jp%2FHOTEL%2F41857%2F41857.html" target="_blank" rel="sponsored noopener noreferrer" className="text-teal-900 underline hover:text-teal-700">
                      城崎温泉 みつわ旅館 ↗（PR）
                    </a>
                  </h4>
                  <p className="text-xs font-bold text-amber-700">★4.82（口コミ215件）／ ¥10,200〜</p>
                </div>
              </div>
            </div>

            {/* 6. 周辺スポット一覧 */}
            <div id="kinosaki-spots" className="space-y-3">
              <h3 className="text-lg font-black text-emerald-950 border-b border-stone-200 pb-2">
                6. 周辺スポット一覧
              </h3>
              <ul className="grid grid-cols-1 md:grid-cols-3 gap-2.5 text-xs">
                <li className="bg-white border border-stone-200 rounded-xl p-3 space-y-1">
                  <p className="font-bold text-stone-900">城崎温泉駅</p>
                  <p className="text-stone-600">特急列車が発着する温泉街の玄関口。</p>
                  <a href="https://www.google.com/maps/search/?api=1&query=%E5%9F%8E%E5%B4%8E%E6%B8%A9%E6%B3%89%E9%A7%85+%E8%B1%8A%E5%B2%A1%E5%B8%82%E5%9F%8E%E5%B4%8E%E7%94%BA" target="_blank" rel="noopener noreferrer" className="text-teal-800 underline font-semibold">Googleマップ ↗</a>
                </li>
                <li className="bg-white border border-stone-200 rounded-xl p-3 space-y-1">
                  <p className="font-bold text-stone-900">大谿川・柳並木</p>
                  <p className="text-stone-600">太鼓橋と柳並木が続く城崎温泉の代表的な景観。</p>
                  <a href="https://www.google.com/maps/search/?api=1&query=%E5%A4%A7%E8%B0%BF%E5%B7%9D+%E8%B1%8A%E5%B2%A1%E5%B8%82%E5%9F%8E%E5%B4%8E%E7%94%BA" target="_blank" rel="noopener noreferrer" className="text-teal-800 underline font-semibold">Googleマップ ↗</a>
                </li>
                <li className="bg-white border border-stone-200 rounded-xl p-3 space-y-1">
                  <p className="font-bold text-stone-900">温泉寺・城崎温泉ロープウェイ</p>
                  <p className="text-stone-600">大師山山頂から温泉街と日本海を望む名所。</p>
                  <a href="https://www.google.com/maps/search/?api=1&query=%E5%9F%8E%E5%B4%8E%E6%B8%A9%E6%B3%89%E3%83%AD%E3%83%BC%E3%83%97%E3%82%A6%E3%82%A7%E3%82%A4+%E8%B1%8A%E5%B2%A1%E5%B8%82%E5%9F%8E%E5%B4%8E%E7%94%BA" target="_blank" rel="noopener noreferrer" className="text-teal-800 underline font-semibold">Googleマップ ↗</a>
                </li>
                <li className="bg-white border border-stone-200 rounded-xl p-3 space-y-1">
                  <p className="font-bold text-stone-900">木屋町小路（大谿川沿いの散策で立ち寄りたい風情ある穴場小路）</p>
                  <p className="text-stone-600">風情ある木造の軒先に土産店や甘味処が並ぶ小路。</p>
                  <a href="https://www.google.com/maps/search/?api=1&query=%E6%9C%A8%E5%B1%8B%E7%94%BA%E5%B0%8F%E8%B7%AF+%E8%B1%8A%E5%B2%A1%E5%B8%82%E5%9F%8E%E5%B4%8E%E7%94%BA" target="_blank" rel="noopener noreferrer" className="text-teal-800 underline font-semibold">Googleマップ ↗</a>
                </li>
                <li className="bg-white border border-stone-200 rounded-xl p-3 space-y-1">
                  <p className="font-bold text-stone-900">玄武洞</p>
                  <p className="text-stone-600">柱状節理の絶壁が見られる山陰海岸ジオパークの名所。</p>
                  <a href="https://www.google.com/maps/search/?api=1&query=%E7%8E%84%E6%AD%A6%E6%B4%9E+%E8%B1%8A%E5%B2%A1%E5%B8%82" target="_blank" rel="noopener noreferrer" className="text-teal-800 underline font-semibold">Googleマップ ↗</a>
                </li>
                <li className="bg-white border border-stone-200 rounded-xl p-3 space-y-1">
                  <p className="font-bold text-stone-900">城崎マリンワールド</p>
                  <p className="text-stone-600">日本海に面した体験型の水族館。</p>
                  <a href="https://www.google.com/maps/search/?api=1&query=%E5%9F%8E%E5%B4%8E%E3%83%9E%E3%83%AA%E3%83%B3%E3%83%AF%E3%83%BC%E3%83%AB%E3%83%89+%E8%B1%8A%E5%B2%A1%E5%B8%82" target="_blank" rel="noopener noreferrer" className="text-teal-800 underline font-semibold">Googleマップ ↗</a>
                </li>
              </ul>
            </div>

            {/* 7. 移動の選択肢ブロック */}
            <div id="kinosaki-transport" className="bg-white border border-stone-200 rounded-xl p-4 space-y-2">
              <h3 className="text-base font-black text-emerald-950">
                7. 移動の選択肢
              </h3>
              <p className="text-xs text-stone-700 leading-relaxed">
                大阪・神戸からは<strong>特急列車が基本</strong>で、温泉街の中は浴衣で歩ける距離に全てまとまっています。なお、玄武洞・城崎マリンワールド・竹野浜など周辺へ足を延ばす場合は車があると動きやすいです。
              </p>
              <p className="text-xs">
                <a
                  href="https://hb.afl.rakuten.co.jp/hgc/54d2a438.4bc4abc2.54d2a439.aa1be583/?pc=https%3A%2F%2Ftravel.rakuten.co.jp%2Fcars%2Fcoupon%2F%3Fscid%3Dwi_trv_CouponTOP_cars_coupon"
                  target="_blank"
                  rel="sponsored noopener noreferrer"
                  className="text-amber-800 underline font-bold"
                >
                  楽天トラベル レンタカー割引クーポンを見る ↗（PR）
                </a>
              </p>
            </div>

            <p className="text-[11px] text-stone-500 border-t border-stone-200 pt-3">
              ※情報の確認日：2026年12月8日。カニの価格は城崎温泉観光協会の公開情報に基づきます。価格・営業時間は変更される場合があります。最新の営業時間はGoogleマップでご確認ください。
            </p>

            <div className="bg-emerald-50/60 border border-emerald-200 rounded-xl p-4 space-y-1.5">
              <h4 className="font-bold text-xs text-emerald-950">城崎温泉の外湯めぐり・持ち物と湯冷め対策</h4>
              <p className="text-xs text-stone-700 leading-relaxed">
                外湯めぐりでは宿で貸し出される湯かごにフェイスタオルと小銭を入れて持ち歩くのが基本です。温泉街は道が平坦で歩きやすいものの、湯上がり後に大谿川沿いを歩くと冬場や夜は湯冷めしやすいため、宿の羽織やマフラーを活用してください。日帰り利用の場合は、各外湯でタオルを購入できるほか、1日入り放題のパス「ゆめぱ」を利用すると複数の外湯を効率よく巡れます。
              </p>
            </div>
          </div>
        </section>
      )}

      {/* ♨️ 神奈川「箱根湯本 徹底観光ガイド」新設セクション */}
      {prefInfo.slug === "kanagawa" && (
        <section id="hakone-yumoto-guide" className="bg-white border border-slate-200 rounded-3xl p-6 md:p-8 shadow-xs space-y-8">
          <div className="space-y-2 border-b border-slate-100 pb-4">
            <span className="text-[11px] font-black uppercase tracking-wider text-emerald-800 bg-emerald-50 px-2.5 py-1 rounded inline-block">
              HAKONE YUMOTO AREA GUIDE
            </span>
            <h2 className="text-2xl md:text-3xl font-black font-journal-serif text-emerald-950">
              箱根湯本 徹底観光ガイド
            </h2>
            <p className="text-xs md:text-sm text-emerald-950/80 leading-relaxed font-medium">
              箱根湯本で有名なものといえば、温泉まんじゅうの食べ歩きと名物の自然薯そば。駅周辺から芦ノ湖までの周遊ルートを紹介します。
            </p>
          </div>

          <div className="space-y-8 bg-stone-50/70 border border-stone-200 rounded-2xl p-5 md:p-6">
            {/* セクション内目次 */}
            <nav aria-label="箱根湯本エリアガイド目次" className="bg-white border border-stone-200 rounded-xl p-4 space-y-2">
              <p className="text-xs font-black text-emerald-950">📌 箱根湯本ガイド目次（ページ内ジャンプ）</p>
              <div className="flex flex-wrap gap-2 text-xs">
                <a href="#hakone-timetable" className="px-2.5 py-1 bg-emerald-50 text-emerald-900 rounded-lg hover:bg-emerald-100 font-bold">1. 観光タイムテーブル</a>
                <a href="#hakone-tabearuki" className="px-2.5 py-1 bg-emerald-50 text-emerald-900 rounded-lg hover:bg-emerald-100 font-bold">2. 箱根湯本の食べ歩き</a>
                <a href="#hakone-lunch" className="px-2.5 py-1 bg-emerald-50 text-emerald-900 rounded-lg hover:bg-emerald-100 font-bold">3. 箱根湯本の昼食</a>
                <a href="#hakone-cafe" className="px-2.5 py-1 bg-emerald-50 text-emerald-900 rounded-lg hover:bg-emerald-100 font-bold">4. 甘味喫茶</a>
                <a href="#hakone-night" className="px-2.5 py-1 bg-emerald-50 text-emerald-900 rounded-lg hover:bg-emerald-100 font-bold">5. 夜と夕食について</a>
                <a href="#hakone-hotels" className="px-2.5 py-1 bg-emerald-50 text-emerald-900 rounded-lg hover:bg-emerald-100 font-bold">6. 箱根湯本周辺の宿</a>
                <a href="#hakone-spots" className="px-2.5 py-1 bg-emerald-50 text-emerald-900 rounded-lg hover:bg-emerald-100 font-bold">7. 周辺スポット一覧</a>
                <a href="#hakone-transport" className="px-2.5 py-1 bg-emerald-50 text-emerald-900 rounded-lg hover:bg-emerald-100 font-bold">8. 移動の選択肢</a>
              </div>
            </nav>

            {/* 1. 観光タイムテーブル */}
            <div id="hakone-timetable" className="space-y-4">
              <h3 className="text-lg font-black text-emerald-950 border-b border-stone-200 pb-2">
                1. 箱根湯本の観光タイムテーブル（時刻は目安）
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="bg-white border border-stone-200 rounded-xl p-4 space-y-2">
                  <h4 className="font-bold text-sm text-teal-900">♨️ 宿泊パターン</h4>
                  <ul className="text-xs text-stone-700 space-y-1.5 leading-relaxed">
                    <li><strong>11:00</strong> 箱根湯本駅に到着、温泉街の商店街で食べ歩き</li>
                    <li><strong>12:30</strong> 自然薯そばの昼食</li>
                    <li><strong>14:00</strong> 箱根登山鉄道で強羅・大涌谷方面へ</li>
                    <li><strong>17:00</strong> <a href="#hakone-hotels" className="text-teal-800 underline font-bold">箱根湯本周辺の宿</a>にチェックインして温泉</li>
                    <li><strong>夜</strong> 夕食は宿でゆっくり</li>
                  </ul>
                </div>
                <div className="bg-white border border-stone-200 rounded-xl p-4 space-y-2">
                  <h4 className="font-bold text-sm text-amber-900">🚃 日帰りデートパターン</h4>
                  <ul className="text-xs text-stone-700 space-y-1.5 leading-relaxed">
                    <li><strong>10:30</strong> 箱根湯本駅</li>
                    <li><strong>11:00</strong> 商店街で温泉まんじゅうの食べ比べ</li>
                    <li><strong>12:00</strong> 自然薯そばの昼食</li>
                    <li><strong>13:00</strong> 箱根登山鉄道で強羅・大涌谷方面へ</li>
                    <li><strong>15:00</strong> ロープウェイで桃源台へ、芦ノ湖で遊覧船</li>
                    <li><strong>16:30</strong> 元箱根からバスで湯本へ戻る</li>
                    <li><strong>17:30</strong> 湯本で甘味喫茶か日帰り温泉で締め → 帰路</li>
                  </ul>
                  <p className="text-[11px] text-amber-900 bg-amber-50 border border-amber-200 rounded-lg p-2">
                    ※遊覧船とロープウェイは最終便の時刻を事前にご確認ください。
                  </p>
                </div>
              </div>
            </div>

            {/* 2. 箱根湯本の食べ歩き */}
            <div id="hakone-tabearuki" className="space-y-3">
              <h3 className="text-lg font-black text-emerald-950 border-b border-stone-200 pb-2">
                2. 箱根湯本の食べ歩き（4軒）
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                <div className="bg-white border border-stone-200 rounded-xl p-4 space-y-1.5">
                  <h4 className="font-bold text-sm text-stone-900">まんじゅう屋・菜の花</h4>
                  <p className="text-xs text-stone-600">波照間産黒糖の皮で包んだ「箱根のお月さま。」が看板。蒸したてを1個120円から。</p>
                  <p className="text-xs font-bold text-amber-700">★4.2（口コミ171件）</p>
                  <a href="https://www.google.com/maps/search/?api=1&query=%E3%81%BE%E3%82%93%E3%81%98%E3%82%85%E3%81%86%E5%B1%8B%E3%83%BB%E8%8F%9C%E3%81%AE%E8%8A%B1+%E7%AE%B1%E6%A0%B9%E7%94%BA%E6%B9%AF%E6%9C%AC" target="_blank" rel="noopener noreferrer" className="inline-block text-xs text-teal-800 underline font-semibold">Googleマップ ↗</a>
                </div>
                <div className="bg-white border border-stone-200 rounded-xl p-4 space-y-1.5">
                  <h4 className="font-bold text-sm text-stone-900">湯もち本舗 ちもと</h4>
                  <p className="text-xs text-stone-600">求肥で包んだ「湯もち」で知られる和菓子の老舗。</p>
                  <p className="text-xs font-bold text-amber-700">★4.2（口コミ977件）</p>
                  <a href="https://www.google.com/maps/search/?api=1&query=%E6%B9%AF%E3%82%82%E3%81%A1%E6%9C%AC%E8%88%97+%E3%81%A1%E3%82%82%E3%81%A8+%E7%AE%B1%E6%A0%B9%E7%94%BA%E6%B9%AF%E6%9C%AC" target="_blank" rel="noopener noreferrer" className="inline-block text-xs text-teal-800 underline font-semibold">Googleマップ ↗</a>
                </div>
                <div className="bg-white border border-stone-200 rounded-xl p-4 space-y-1.5">
                  <h4 className="font-bold text-sm text-stone-900">丸嶋本店</h4>
                  <p className="text-xs text-stone-600">創業120年、変わらない味の「元祖箱根温泉饅頭」。</p>
                  <p className="text-xs font-bold text-amber-700">★4.0（口コミ125件）</p>
                  <a href="https://www.google.com/maps/search/?api=1&query=%E4%B8%B8%E5%B6%8B%E6%9C%AC%E5%BA%97+%E7%AE%B1%E6%A0%B9%E7%94%BA%E6%B9%AF%E6%9C%AC" target="_blank" rel="noopener noreferrer" className="inline-block text-xs text-teal-800 underline font-semibold">Googleマップ ↗</a>
                </div>
                <div className="bg-white border border-stone-200 rounded-xl p-4 space-y-1.5">
                  <h4 className="font-bold text-sm text-stone-900">菊川商店</h4>
                  <p className="text-xs text-stone-600">店頭の機械で焼き上げるカステラ焼の箱根まんじゅう。駅から徒歩2分。</p>
                  <a href="https://www.google.com/maps/search/?api=1&query=%E8%8F%8A%E5%B7%9D%E5%95%86%E5%BA%97+%E7%AE%B1%E6%A0%B9%E7%94%BA%E6%B9%AF%E6%9C%AC" target="_blank" rel="noopener noreferrer" className="inline-block text-xs text-teal-800 underline font-semibold">Googleマップ ↗</a>
                </div>
              </div>
            </div>

            {/* 3. 箱根湯本の昼食 */}
            <div id="hakone-lunch" className="space-y-3">
              <h3 className="text-lg font-black text-emerald-950 border-b border-stone-200 pb-2">
                3. 箱根湯本の昼食（1軒）
              </h3>
              <div className="bg-white border border-stone-200 rounded-xl p-4 space-y-1.5">
                <h4 className="font-bold text-sm text-stone-900">はつ花そば 本店</h4>
                <p className="text-xs text-stone-600">昭和9年創業。水を使わず卵と自然薯で打つ自然薯そばが名物。</p>
                <a href="https://www.google.com/maps/search/?api=1&query=%E3%81%AF%E3%81%A4%E8%8A%B1%E3%81%9D%E3%81%B0+%E6%9C%AC%E5%BA%97+%E7%AE%B1%E6%A0%B9%E7%94%BA%E6%B9%AF%E6%9C%AC" target="_blank" rel="noopener noreferrer" className="inline-block text-xs text-teal-800 underline font-semibold">Googleマップ ↗</a>
              </div>
            </div>

            {/* 4. 甘味喫茶 */}
            <div id="hakone-cafe" className="space-y-3">
              <h3 className="text-lg font-black text-emerald-950 border-b border-stone-200 pb-2">
                4. 甘味喫茶（1軒）
              </h3>
              <div className="bg-white border border-stone-200 rounded-xl p-4 space-y-1.5">
                <h4 className="font-bold text-sm text-stone-900">甘味喫茶 萩</h4>
                <p className="text-xs text-stone-600">湯本の甘味処。</p>
                <p className="text-xs font-bold text-amber-700">★4.5（口コミ37件）</p>
                <a href="https://www.google.com/maps/search/?api=1&query=%E7%94%98%E5%91%B3%E5%96%AB%E8%8C%B6+%E8%90%A9+%E7%AE%B1%E6%A0%B9%E7%94%BA%E6%B9%AF%E6%9C%AC" target="_blank" rel="noopener noreferrer" className="inline-block text-xs text-teal-800 underline font-semibold">Googleマップ ↗</a>
              </div>
            </div>

            {/* 5. 夜と夕食について */}
            <div id="hakone-night" className="bg-white border border-stone-200 rounded-xl p-4 space-y-2">
              <h3 className="text-lg font-black text-emerald-950 border-b border-stone-200 pb-2">
                5. 夜と夕食について
              </h3>
              <p className="text-xs text-stone-700 leading-relaxed">
                箱根湯本の夜は静かで、夕食は宿の会席料理を楽しむのが基本です。日帰りの場合は、夕方までに湯本の日帰り温泉に入ってから帰路につく流れがおすすめです。
              </p>
            </div>

            {/* 6. 箱根湯本周辺の宿 */}
            <div id="hakone-hotels" className="space-y-3">
              <h3 className="text-lg font-black text-emerald-950 border-b border-stone-200 pb-2">
                6. 箱根湯本周辺の宿（4軒／朝食プランのある宿でゆったり朝の温泉を）
              </h3>
              <p className="text-xs text-stone-600 leading-relaxed">
                箱根の温泉宿では脱衣所のアメニティやヘアアイロン貸出の有無が宿ごとに異なるため、準備の際は<a href="/posts/ryokan-hair-dryer-iron-rental-guide/" className="text-teal-800 underline font-semibold">旅館のドライヤー・ヘアアイロン貸出ガイド</a>が役立ちます。
              </p>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                <div className="bg-white border border-stone-200 rounded-xl p-4 space-y-1">
                  <h4 className="font-bold text-sm text-stone-900">
                    <a href="https://hb.afl.rakuten.co.jp/hgc/54d2a438.4bc4abc2.54d2a439.aa1be583/?pc=https%3A%2F%2Ftravel.rakuten.co.jp%2FHOTEL%2F84721%2F84721.html" target="_blank" rel="sponsored noopener noreferrer" className="text-teal-900 underline hover:text-teal-700">
                      箱根湯本温泉 天成園 ↗（PR）
                    </a>
                  </h4>
                  <p className="text-xs font-bold text-amber-700">★4.28（口コミ4,926件）／ ¥10,769〜</p>
                </div>
                <div className="bg-white border border-stone-200 rounded-xl p-4 space-y-1">
                  <h4 className="font-bold text-sm text-stone-900">
                    <a href="https://hb.afl.rakuten.co.jp/hgc/54d2a438.4bc4abc2.54d2a439.aa1be583/?pc=https%3A%2F%2Ftravel.rakuten.co.jp%2FHOTEL%2F70712%2F70712.html" target="_blank" rel="sponsored noopener noreferrer" className="text-teal-900 underline hover:text-teal-700">
                      箱根湯本温泉 ホテル仙景 ↗（PR）
                    </a>
                  </h4>
                  <p className="text-xs font-bold text-amber-700">★4.5（口コミ408件）／ ¥14,450〜</p>
                </div>
                <div className="bg-white border border-stone-200 rounded-xl p-4 space-y-1">
                  <h4 className="font-bold text-sm text-stone-900">
                    <a href="https://hb.afl.rakuten.co.jp/hgc/54d2a438.4bc4abc2.54d2a439.aa1be583/?pc=https%3A%2F%2Ftravel.rakuten.co.jp%2FHOTEL%2F187989%2F187989.html" target="_blank" rel="sponsored noopener noreferrer" className="text-teal-900 underline hover:text-teal-700">
                      箱根湯本 温泉旅館「大和館」 ↗（PR）
                    </a>
                  </h4>
                  <p className="text-xs font-bold text-amber-700">★4.76（口コミ26件）／ ¥9,800〜</p>
                </div>
                <div className="bg-white border border-stone-200 rounded-xl p-4 space-y-1">
                  <h4 className="font-bold text-sm text-stone-900">
                    <a href="https://hb.afl.rakuten.co.jp/hgc/54d2a438.4bc4abc2.54d2a439.aa1be583/?pc=https%3A%2F%2Ftravel.rakuten.co.jp%2FHOTEL%2F19985%2F19985.html" target="_blank" rel="sponsored noopener noreferrer" className="text-teal-900 underline hover:text-teal-700">
                      箱根湯本温泉 箱根 花紋 ↗（PR）
                    </a>
                  </h4>
                  <p className="text-xs font-bold text-amber-700">★4.73（口コミ852件）／ ¥31,900〜</p>
                </div>
              </div>
            </div>

            {/* 7. 周辺スポット一覧 */}
            <div id="hakone-spots" className="space-y-3">
              <h3 className="text-lg font-black text-emerald-950 border-b border-stone-200 pb-2">
                7. 周辺スポット一覧
              </h3>
              <ul className="grid grid-cols-1 md:grid-cols-3 gap-2.5 text-xs">
                <li className="bg-white border border-stone-200 rounded-xl p-3 space-y-1">
                  <p className="font-bold text-stone-900">箱根湯本駅</p>
                  <p className="text-stone-600">ロマンスカーと登山鉄道が接続する箱根の玄関口。</p>
                  <a href="https://www.google.com/maps/search/?api=1&query=%E7%AE%B1%E6%A0%B9%E6%B9%AF%E6%9C%AC%E9%A7%85+%E7%AE%B1%E6%A0%B9%E7%94%BA%E6%B9%AF%E6%9C%AC" target="_blank" rel="noopener noreferrer" className="text-teal-800 underline font-semibold">Googleマップ ↗</a>
                </li>
                <li className="bg-white border border-stone-200 rounded-xl p-3 space-y-1">
                  <p className="font-bold text-stone-900">あじさい橋・早川</p>
                  <p className="text-stone-600">湯本駅前から温泉街へ渡るシンボル的な橋と清流。</p>
                  <a href="https://www.google.com/maps/search/?api=1&query=%E3%81%82%E3%81%98%E3%81%95%E3%81%84%E6%A9%8B+%E7%AE%B1%E6%A0%B9%E7%94%BA%E6%B9%AF%E6%9C%AC" target="_blank" rel="noopener noreferrer" className="text-teal-800 underline font-semibold">Googleマップ ↗</a>
                </li>
                <li className="bg-white border border-stone-200 rounded-xl p-3 space-y-1">
                  <p className="font-bold text-stone-900">箱根登山鉄道</p>
                  <p className="text-stone-600">急勾配をスイッチバックで登る山岳鉄道。</p>
                  <a href="https://www.google.com/maps/search/?api=1&query=%E7%AE%B1%E6%A0%B9%E7%99%BB%E5%B1%B1%E9%89%84%E9%81%93+%E7%AE%B1%E6%A0%B9%E7%94%BA" target="_blank" rel="noopener noreferrer" className="text-teal-800 underline font-semibold">Googleマップ ↗</a>
                </li>
                <li className="bg-white border border-stone-200 rounded-xl p-3 space-y-1">
                  <p className="font-bold text-stone-900">強羅公園（登山鉄道の終点近くにある落ち着いた穴場庭園）</p>
                  <p className="text-stone-600">日本初のフランス式整型庭園。</p>
                  <a href="https://www.google.com/maps/search/?api=1&query=%E5%BC%B7%E7%BE%85%E5%85%AC%E5%9C%92+%E7%AE%B1%E6%A0%B9%E7%94%BA" target="_blank" rel="noopener noreferrer" className="text-teal-800 underline font-semibold">Googleマップ ↗</a>
                </li>
                <li className="bg-white border border-stone-200 rounded-xl p-3 space-y-1">
                  <p className="font-bold text-stone-900">大涌谷</p>
                  <p className="text-stone-600">噴煙が立ち上る箱根火山の景勝地。</p>
                  <a href="https://www.google.com/maps/search/?api=1&query=%E5%A4%A7%E6%B6%8C%E8%B0%B7+%E7%AE%B1%E6%A0%B9%E7%94%BA" target="_blank" rel="noopener noreferrer" className="text-teal-800 underline font-semibold">Googleマップ ↗</a>
                </li>
                <li className="bg-white border border-stone-200 rounded-xl p-3 space-y-1">
                  <p className="font-bold text-stone-900">芦ノ湖・箱根海賊船</p>
                  <p className="text-stone-600">桃源台と元箱根・箱根町を結ぶ遊覧船。</p>
                  <a href="https://www.google.com/maps/search/?api=1&query=%E8%8A%A6%E3%83%8E%E6%B9%96+%E7%AE%B1%E6%A0%B9%E7%94%BA" target="_blank" rel="noopener noreferrer" className="text-teal-800 underline font-semibold">Googleマップ ↗</a>
                </li>
                <li className="bg-white border border-stone-200 rounded-xl p-3 space-y-1">
                  <p className="font-bold text-stone-900">箱根神社</p>
                  <p className="text-stone-600">芦ノ湖畔に平和の鳥居が立つ古社。</p>
                  <a href="https://www.google.com/maps/search/?api=1&query=%E7%AE%B1%E6%A0%B9%E7%A5%9E%E7%A4%BE+%E7%AE%B1%E6%A0%B9%E7%94%BA" target="_blank" rel="noopener noreferrer" className="text-teal-800 underline font-semibold">Googleマップ ↗</a>
                </li>
                <li className="bg-white border border-stone-200 rounded-xl p-3 space-y-1">
                  <p className="font-bold text-stone-900">彫刻の森美術館</p>
                  <p className="text-stone-600">自然の中で彫刻作品を鑑賞できる野外美術館。</p>
                  <a href="https://www.google.com/maps/search/?api=1&query=%E5%BD%AB%E5%88%BB%E3%81%AE%E6%A3%AE%E7%BE%8E%E8%A1%93%E9%A4%A8+%E7%AE%B1%E6%A0%B9%E7%94%BA" target="_blank" rel="noopener noreferrer" className="text-teal-800 underline font-semibold">Googleマップ ↗</a>
                </li>
              </ul>
            </div>

            {/* 8. 移動の選択肢ブロック */}
            <div id="hakone-transport" className="bg-white border border-stone-200 rounded-xl p-4 space-y-2">
              <h3 className="text-base font-black text-emerald-950">
                8. 移動の選択肢
              </h3>
              <p className="text-xs text-stone-700 leading-relaxed">
                新宿からは<strong>小田急ロマンスカーで箱根湯本まで乗り換えなし</strong>でアクセスできます。箱根の中は登山鉄道・ケーブルカー・ロープウェイ・バスの周遊が基本です。週末の湯本周辺は道路渋滞が激しいため、車より<strong>電車が正解</strong>で、レンタカーは不要です。
              </p>
            </div>

            <p className="text-[11px] text-stone-500 border-t border-stone-200 pt-3">
              ※情報の確認日：2026年12月8日。価格・営業時間は変更される場合があります。最新の営業時間はGoogleマップでご確認ください。
            </p>
          </div>
        </section>
      )}

      {/* 🍜 福岡「博多・中洲 徹底観光ガイド」新設セクション */}
      {prefInfo.slug === "fukuoka" && (
        <section id="hakata-nakasu-guide" className="bg-white border border-slate-200 rounded-3xl p-6 md:p-8 shadow-xs space-y-8">
          <div className="space-y-2 border-b border-slate-100 pb-4">
            <span className="text-[11px] font-black uppercase tracking-wider text-emerald-800 bg-emerald-50 px-2.5 py-1 rounded inline-block">
              HAKATA &amp; NAKASU AREA GUIDE
            </span>
            <h2 className="text-2xl md:text-3xl font-black font-journal-serif text-emerald-950">
              博多・中洲 徹底観光ガイド
            </h2>
            <p className="text-xs md:text-sm text-emerald-950/80 leading-relaxed font-medium">
              博多・中洲で有名なものといえば、とんこつラーメン・もつ鍋・中洲の屋台。名物グルメを昼から夜まで網羅して紹介します。
            </p>
          </div>

          <div className="space-y-8 bg-stone-50/70 border border-stone-200 rounded-2xl p-5 md:p-6">
            {/* セクション内目次 */}
            <nav aria-label="博多・中洲エリアガイド目次" className="bg-white border border-stone-200 rounded-xl p-4 space-y-2">
              <p className="text-xs font-black text-emerald-950">📌 博多・中洲ガイド目次（ページ内ジャンプ）</p>
              <div className="flex flex-wrap gap-2 text-xs">
                <a href="#hakata-timetable" className="px-2.5 py-1 bg-emerald-50 text-emerald-900 rounded-lg hover:bg-emerald-100 font-bold">1. 観光タイムテーブル</a>
                <a href="#hakata-ramen" className="px-2.5 py-1 bg-emerald-50 text-emerald-900 rounded-lg hover:bg-emerald-100 font-bold">2. 博多ラーメン総本店</a>
                <a href="#hakata-motsunabe" className="px-2.5 py-1 bg-emerald-50 text-emerald-900 rounded-lg hover:bg-emerald-100 font-bold">3. もつ鍋</a>
                <a href="#hakata-yatai" className="px-2.5 py-1 bg-emerald-50 text-emerald-900 rounded-lg hover:bg-emerald-100 font-bold">4. 中洲の屋台</a>
                <a href="#hakata-mentaiko" className="px-2.5 py-1 bg-emerald-50 text-emerald-900 rounded-lg hover:bg-emerald-100 font-bold">5. 明太子とお土産</a>
                <a href="#hakata-hotels" className="px-2.5 py-1 bg-emerald-50 text-emerald-900 rounded-lg hover:bg-emerald-100 font-bold">6. 博多・中洲周辺の宿</a>
                <a href="#hakata-spots" className="px-2.5 py-1 bg-emerald-50 text-emerald-900 rounded-lg hover:bg-emerald-100 font-bold">7. 周辺スポット一覧</a>
                <a href="#hakata-transport" className="px-2.5 py-1 bg-emerald-50 text-emerald-900 rounded-lg hover:bg-emerald-100 font-bold">8. 移動の選択肢</a>
              </div>
            </nav>

            {/* 1. 観光タイムテーブル */}
            <div id="hakata-timetable" className="space-y-4">
              <h3 className="text-lg font-black text-emerald-950 border-b border-stone-200 pb-2">
                1. 博多・中洲の観光タイムテーブル（時刻は目安）
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="bg-white border border-stone-200 rounded-xl p-4 space-y-2">
                  <h4 className="font-bold text-sm text-teal-900">🚶 宿泊・観光パターン</h4>
                  <ul className="text-xs text-stone-700 space-y-1.5 leading-relaxed">
                    <li><strong>12:00</strong> 博多駅に到着、櫛田神社へ</li>
                    <li><strong>13:00</strong> 博多ラーメンの昼食</li>
                    <li><strong>15:00</strong> 天神・大名で買い物</li>
                    <li><strong>18:30</strong> もつ鍋の夕食</li>
                    <li><strong>20:30</strong> 中洲の屋台で〆の一杯</li>
                    <li><strong>夜</strong> <a href="#hakata-hotels" className="text-teal-800 underline font-bold">博多・中洲周辺の宿</a>へ</li>
                  </ul>
                </div>
                <div className="bg-white border border-stone-200 rounded-xl p-4 space-y-2">
                  <h4 className="font-bold text-sm text-amber-900">🏮 地元デートパターン</h4>
                  <ul className="text-xs text-stone-700 space-y-1.5 leading-relaxed">
                    <li><strong>16:00</strong> 天神で合流、カフェと買い物</li>
                    <li><strong>18:00</strong> 大名でラーメンか早めの夕食</li>
                    <li><strong>19:30</strong> 那珂川沿いを散歩</li>
                    <li><strong>20:00</strong> 中洲の屋台で一杯</li>
                    <li><strong>21:30</strong> 解散</li>
                  </ul>
                </div>
              </div>
            </div>

            {/* 2. 博多ラーメンの総本店めぐり */}
            <div id="hakata-ramen" className="space-y-3">
              <h3 className="text-lg font-black text-emerald-950 border-b border-stone-200 pb-2">
                2. 博多ラーメンの総本店めぐり（3軒）
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                <div className="bg-white border border-stone-200 rounded-xl p-4 space-y-1.5">
                  <h4 className="font-bold text-sm text-stone-900">一蘭 本社総本店</h4>
                  <p className="text-xs text-stone-600">中洲5-3-2。「天然とんこつラーメン」専門店の総本山で、味集中カウンターで知られる。</p>
                  <a href="https://www.google.com/maps/search/?api=1&query=%E4%B8%80%E8%98%AD+%E6%9C%AC%E7%A4%BE%E7%B7%8F%E6%9C%AC%E5%BA%97+%E7%A6%8F%E5%B2%A1%E5%B8%82%E5%8D%9A%E5%A4%9A%E5%8C%BA%E4%B8%AD%E6%B4%B25-3-2" target="_blank" rel="noopener noreferrer" className="inline-block text-xs text-teal-800 underline font-semibold">Googleマップ ↗</a>
                </div>
                <div className="bg-white border border-stone-200 rounded-xl p-4 space-y-1.5">
                  <h4 className="font-bold text-sm text-stone-900">一風堂 大名本店</h4>
                  <p className="text-xs text-stone-600">大名1-13-14。1985年に大名で生まれた一風堂の本店。「白丸元味」「赤丸新味」が看板。</p>
                  <a href="https://www.google.com/maps/search/?api=1&query=%E4%B8%80%E9%A2%A8%E5%A0%82+%E5%A4%A7%E5%90%8D%E6%9C%AC%E5%BA%97+%E7%A6%8F%E5%B2%A1%E5%B8%82%E4%B8%AD%E5%A4%AE%E5%8C%BA%E5%A4%A7%E5%90%8D1-13-14" target="_blank" rel="noopener noreferrer" className="inline-block text-xs text-teal-800 underline font-semibold">Googleマップ ↗</a>
                </div>
                <div className="bg-white border border-stone-200 rounded-xl p-4 space-y-1.5">
                  <h4 className="font-bold text-sm text-stone-900">博多らーめん ShinShin 天神本店</h4>
                  <p className="text-xs text-stone-600">天神3-2-19。屋台出身の店主が作る、あっさり系の博多ラーメンで地元の支持が厚い。</p>
                  <a href="https://www.google.com/maps/search/?api=1&query=%E5%8D%9A%E5%A4%9A%E3%82%89%E3%83%BC%E3%82%81%E3%82%93+ShinShin+%E5%A4%A9%E7%A5%9E%E6%9C%AC%E5%BA%97+%E7%A6%8F%E5%B2%A1%E5%B8%82%E4%B8%AD%E5%A4%AE%E5%8C%BA%E5%A4%A9%E7%A5%9E3-2-19" target="_blank" rel="noopener noreferrer" className="inline-block text-xs text-teal-800 underline font-semibold">Googleマップ ↗</a>
                </div>
              </div>
            </div>

            {/* 3. もつ鍋 */}
            <div id="hakata-motsunabe" className="space-y-3">
              <h3 className="text-lg font-black text-emerald-950 border-b border-stone-200 pb-2">
                3. もつ鍋（2軒）
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                <div className="bg-white border border-stone-200 rounded-xl p-4 space-y-1.5">
                  <h4 className="font-bold text-sm text-stone-900">博多もつ鍋 もつ雄</h4>
                  <p className="text-xs text-stone-600">中洲の人気店。</p>
                  <p className="text-xs font-bold text-amber-700">★4.8（口コミ566件）</p>
                  <a href="https://www.google.com/maps/search/?api=1&query=%E5%8D%9A%E5%A4%9A%E3%82%82%E3%81%A4%E9%8D%8B+%E3%82%82%E3%81%A4%E9%9B%84+%E7%A6%8F%E5%B2%A1%E5%B8%82%E5%8D%9A%E5%A4%9A%E5%8C%BA%E4%B8%AD%E6%B4%B2" target="_blank" rel="noopener noreferrer" className="inline-block text-xs text-teal-800 underline font-semibold">Googleマップ ↗</a>
                </div>
                <div className="bg-white border border-stone-200 rounded-xl p-4 space-y-1.5">
                  <h4 className="font-bold text-sm text-stone-900">博多もつ鍋 おおやま</h4>
                  <p className="text-xs text-stone-600">福岡発のもつ鍋専門店。味噌味が看板。</p>
                  <a href="https://www.google.com/maps/search/?api=1&query=%E5%8D%9A%E5%A4%9A%E3%82%82%E3%81%A4%E9%8D%8B+%E3%81%8A%E3%81%8A%E3%82%84%E3%81%BE+%E7%A6%8F%E5%B2%A1%E5%B8%82" target="_blank" rel="noopener noreferrer" className="inline-block text-xs text-teal-800 underline font-semibold">Googleマップ ↗</a>
                </div>
              </div>
            </div>

            {/* 4. 中洲の屋台 */}
            <div id="hakata-yatai" className="space-y-3">
              <h3 className="text-lg font-black text-emerald-950 border-b border-stone-200 pb-2">
                4. 中洲の屋台（3軒）
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                <div className="bg-white border border-stone-200 rounded-xl p-4 space-y-1.5">
                  <h4 className="font-bold text-sm text-stone-900">博多屋台 中洲 十番</h4>
                  <p className="text-xs text-stone-600">清流公園そばの屋台。</p>
                  <p className="text-xs font-bold text-amber-700">★3.6（口コミ287件）</p>
                  <a href="https://www.google.com/maps/search/?api=1&query=%E5%8D%9A%E5%A4%9A%E5%B1%8B%E5%8F%B0+%E4%B8%AD%E6%B4%B2+%E5%8D%81%E7%95%AA+%E7%A6%8F%E5%B2%A1%E5%B8%82" target="_blank" rel="noopener noreferrer" className="inline-block text-xs text-teal-800 underline font-semibold">Googleマップ ↗</a>
                </div>
                <div className="bg-white border border-stone-200 rounded-xl p-4 space-y-1.5">
                  <h4 className="font-bold text-sm text-stone-900">小島商店</h4>
                  <p className="text-xs text-stone-600">キャナルシティ博多の近く。明太オムレツ700円が人気。</p>
                  <a href="https://www.google.com/maps/search/?api=1&query=%E5%B0%8F%E5%B3%B6%E5%95%86%E5%BA%97+%E5%B1%8B%E5%8F%B0+%E7%A6%8F%E5%B2%A1%E5%B8%82%E5%8D%9A%E5%A4%9A%E5%8C%BA" target="_blank" rel="noopener noreferrer" className="inline-block text-xs text-teal-800 underline font-semibold">Googleマップ ↗</a>
                </div>
                <div className="bg-white border border-stone-200 rounded-xl p-4 space-y-1.5">
                  <h4 className="font-bold text-sm text-stone-900">とん吉</h4>
                  <p className="text-xs text-stone-600">中洲中島町の屋台。昭和50年創業で、母娘で切り盛りするアットホームな店。</p>
                  <a href="https://www.google.com/maps/search/?api=1&query=%E3%81%A8%E3%82%93%E5%90%89+%E4%B8%AD%E6%B4%B2%E4%B8%AD%E5%B3%B6%E7%94%BA+%E7%A6%8F%E5%B2%A1%E5%B8%82" target="_blank" rel="noopener noreferrer" className="inline-block text-xs text-teal-800 underline font-semibold">Googleマップ ↗</a>
                </div>
              </div>
              <p className="text-xs text-stone-600 bg-white border border-stone-200 rounded-lg p-3">
                ※屋台の歩き方：現金を用意しておき、席数が限られるため長居しすぎないのがマナーです。また、雨天や悪天候の日は休みになることがあります。
              </p>
            </div>

            {/* 5. 明太子とお土産 */}
            <div id="hakata-mentaiko" className="space-y-3">
              <h3 className="text-lg font-black text-emerald-950 border-b border-stone-200 pb-2">
                5. 明太子とお土産（1軒）
              </h3>
              <div className="bg-white border border-stone-200 rounded-xl p-4 space-y-1.5">
                <h4 className="font-bold text-sm text-stone-900">味の明太子 ふくや 中洲本店</h4>
                <p className="text-xs text-stone-600">昭和24年に日本で初めて明太子を製造販売したとされる老舗。本店では試食もできる。</p>
                <a href="https://www.google.com/maps/search/?api=1&query=%E5%91%B3%E3%81%AE%E6%98%8E%E5%A4%AA%E5%AD%90+%E3%81%B5%E3%81%8F%E3%82%84+%E4%B8%AD%E6%B4%B2%E6%9C%AC%E5%BA%97+%E7%A6%8F%E5%B2%A1%E5%B8%82" target="_blank" rel="noopener noreferrer" className="inline-block text-xs text-teal-800 underline font-semibold">Googleマップ ↗</a>
              </div>
            </div>

            {/* 6. 博多・中洲周辺の宿 */}
            <div id="hakata-hotels" className="space-y-3">
              <h3 className="text-lg font-black text-emerald-950 border-b border-stone-200 pb-2">
                6. 博多・中洲周辺の宿（4軒／博多駅周辺は朝食付きプランも豊富）
              </h3>
              <p className="text-xs text-stone-600 leading-relaxed">
                博多・天神のビジネスホテルやシティホテルを拠点にする際は、客室ドライヤーの出力や導入機種の見分け方を<a href="/posts/hotel-dryer-power-refa-dyson-hotels-guide/" className="text-teal-800 underline font-semibold">ホテルのドライヤー出力・リファ／ダイソン導入ガイド</a>で確認しておくと快適です。
              </p>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                <div className="bg-white border border-stone-200 rounded-xl p-4 space-y-1">
                  <h4 className="font-bold text-sm text-stone-900">
                    <a href="https://hb.afl.rakuten.co.jp/hgc/54d2a438.4bc4abc2.54d2a439.aa1be583/?pc=https%3A%2F%2Ftravel.rakuten.co.jp%2FHOTEL%2F1017%2F1017.html" target="_blank" rel="sponsored noopener noreferrer" className="text-teal-900 underline hover:text-teal-700">
                      ホテルニューオータニ博多 ↗（PR）
                    </a>
                  </h4>
                  <p className="text-xs font-bold text-amber-700">★4.42（口コミ3,765件）／ ¥10,000〜</p>
                </div>
                <div className="bg-white border border-stone-200 rounded-xl p-4 space-y-1">
                  <h4 className="font-bold text-sm text-stone-900">
                    <a href="https://hb.afl.rakuten.co.jp/hgc/54d2a438.4bc4abc2.54d2a439.aa1be583/?pc=https%3A%2F%2Ftravel.rakuten.co.jp%2FHOTEL%2F65439%2F65439.html" target="_blank" rel="sponsored noopener noreferrer" className="text-teal-900 underline hover:text-teal-700">
                      博多天然温泉「旅人の湯」ホテルルートイン博多駅前 －博多口－ ↗（PR）
                    </a>
                  </h4>
                  <p className="text-xs font-bold text-amber-700">★3.97（口コミ3,340件）／ ¥9,950〜</p>
                </div>
                <div className="bg-white border border-stone-200 rounded-xl p-4 space-y-1">
                  <h4 className="font-bold text-sm text-stone-900">
                    <a href="https://hb.afl.rakuten.co.jp/hgc/54d2a438.4bc4abc2.54d2a439.aa1be583/?pc=https%3A%2F%2Ftravel.rakuten.co.jp%2FHOTEL%2F163065%2F163065.html" target="_blank" rel="sponsored noopener noreferrer" className="text-teal-900 underline hover:text-teal-700">
                      スーパーホテルＰｒｅｍｉｅｒ博多駅・筑紫口天然温泉 ↗（PR）
                    </a>
                  </h4>
                  <p className="text-xs font-bold text-amber-700">★4.29（口コミ2,383件）／ ¥6,700〜</p>
                </div>
                <div className="bg-white border border-stone-200 rounded-xl p-4 space-y-1">
                  <h4 className="font-bold text-sm text-stone-900">
                    <a href="https://hb.afl.rakuten.co.jp/hgc/54d2a438.4bc4abc2.54d2a439.aa1be583/?pc=https%3A%2F%2Ftravel.rakuten.co.jp%2FHOTEL%2F172310%2F172310.html" target="_blank" rel="sponsored noopener noreferrer" className="text-teal-900 underline hover:text-teal-700">
                      都ホテル博多 ↗（PR）
                    </a>
                  </h4>
                  <p className="text-xs font-bold text-amber-700">★4.62（口コミ1,234件）／ ¥18,400〜</p>
                </div>
              </div>
            </div>

            {/* 7. 周辺スポット一覧 */}
            <div id="hakata-spots" className="space-y-3">
              <h3 className="text-lg font-black text-emerald-950 border-b border-stone-200 pb-2">
                7. 周辺スポット一覧
              </h3>
              <ul className="grid grid-cols-1 md:grid-cols-3 gap-2.5 text-xs">
                <li className="bg-white border border-stone-200 rounded-xl p-3 space-y-1">
                  <p className="font-bold text-stone-900">博多駅</p>
                  <p className="text-stone-600">新幹線・空港地下鉄が集まる九州最大のターミナル。</p>
                  <a href="https://www.google.com/maps/search/?api=1&query=%E5%8D%9A%E5%A4%9A%E9%A7%85+%E7%A6%8F%E5%B2%A1%E5%B8%82" target="_blank" rel="noopener noreferrer" className="text-teal-800 underline font-semibold">Googleマップ ↗</a>
                </li>
                <li className="bg-white border border-stone-200 rounded-xl p-3 space-y-1">
                  <p className="font-bold text-stone-900">櫛田神社</p>
                  <p className="text-stone-600">博多の総鎮守。飾り山笠が一年中展示されている。</p>
                  <a href="https://www.google.com/maps/search/?api=1&query=%E6%AB%9B%E7%94%B0%E7%A5%9E%E7%A4%BE+%E7%A6%8F%E5%B2%A1%E5%B8%82" target="_blank" rel="noopener noreferrer" className="text-teal-800 underline font-semibold">Googleマップ ↗</a>
                </li>
                <li className="bg-white border border-stone-200 rounded-xl p-3 space-y-1">
                  <p className="font-bold text-stone-900">キャナルシティ博多</p>
                  <p className="text-stone-600">運河が流れる大型複合商業施設・ラーメンスタジアム。</p>
                  <a href="https://www.google.com/maps/search/?api=1&query=%E3%82%AD%E3%83%A3%E3%83%8A%E3%83%AB%E3%82%B7%E3%83%86%E3%82%A3%E5%8D%9A%E5%A4%9A+%E7%A6%8F%E5%B2%A1%E5%B8%82" target="_blank" rel="noopener noreferrer" className="text-teal-800 underline font-semibold">Googleマップ ↗</a>
                </li>
                <li className="bg-white border border-stone-200 rounded-xl p-3 space-y-1">
                  <p className="font-bold text-stone-900">天神・大名</p>
                  <p className="text-stone-600">百貨店やセレクトショップ・カフェが集まる繁華街。</p>
                  <a href="https://www.google.com/maps/search/?api=1&query=%E5%A4%A9%E7%A5%9E+%E5%A4%A7%E5%90%8D+%E7%A6%8F%E5%B2%A1%E5%B8%82" target="_blank" rel="noopener noreferrer" className="text-teal-800 underline font-semibold">Googleマップ ↗</a>
                </li>
                <li className="bg-white border border-stone-200 rounded-xl p-3 space-y-1">
                  <p className="font-bold text-stone-900">中洲・那珂川</p>
                  <p className="text-stone-600">屋台とネオンが川面に映える福岡の夜の名所。</p>
                  <a href="https://www.google.com/maps/search/?api=1&query=%E4%B8%AD%E6%B4%B2+%E9%82%A3%E7%8F%82%E5%B7%9D+%E7%A6%8F%E5%B2%A1%E5%B8%82" target="_blank" rel="noopener noreferrer" className="text-teal-800 underline font-semibold">Googleマップ ↗</a>
                </li>
                <li className="bg-white border border-stone-200 rounded-xl p-3 space-y-1">
                  <p className="font-bold text-stone-900">大濠公園（都心からすぐの開放的な穴場散歩スポット）</p>
                  <p className="text-stone-600">大きな池を囲む都心のオアシス・散歩スポット。</p>
                  <a href="https://www.google.com/maps/search/?api=1&query=%E5%A4%A7%E6%BF%A0%E5%85%AC%E5%9C%92+%E7%A6%8F%E5%B2%A1%E5%B8%82" target="_blank" rel="noopener noreferrer" className="text-teal-800 underline font-semibold">Googleマップ ↗</a>
                </li>
                <li className="bg-white border border-stone-200 rounded-xl p-3 space-y-1">
                  <p className="font-bold text-stone-900">福岡タワー</p>
                  <p className="text-stone-600">博多湾を一望できる海浜タワー。</p>
                  <a href="https://www.google.com/maps/search/?api=1&query=%E7%A6%8F%E5%B2%A1%E3%82%BF%E3%83%AF%E3%83%BC+%E7%A6%8F%E5%B2%A1%E5%B8%82" target="_blank" rel="noopener noreferrer" className="text-teal-800 underline font-semibold">Googleマップ ↗</a>
                </li>
                <li className="bg-white border border-stone-200 rounded-xl p-3 space-y-1">
                  <p className="font-bold text-stone-900">太宰府天満宮</p>
                  <p className="text-stone-600">学問の神様として知られる全国天満宮の総本宮。</p>
                  <a href="https://www.google.com/maps/search/?api=1&query=%E5%A4%AA%E5%AE%B0%E5%BA%9C%E5%A4%A9%E6%BA%80%E5%AE%AE+%E7%A6%8F%E5%B2%A1%E7%9C%8C" target="_blank" rel="noopener noreferrer" className="text-teal-800 underline font-semibold">Googleマップ ↗</a>
                </li>
              </ul>
            </div>

            {/* 8. 移動の選択肢ブロック */}
            <div id="hakata-transport" className="bg-white border border-stone-200 rounded-xl p-4 space-y-2">
              <h3 className="text-base font-black text-emerald-950">
                8. 移動の選択肢
              </h3>
              <p className="text-xs text-stone-700 leading-relaxed">
                福岡空港から博多駅は<strong>地下鉄で約5分、天神まで約11分</strong>とアクセス抜群で、博多・天神・中洲の移動は地下鉄と徒歩で完結します。太宰府へは西鉄電車が便利です。市内の移動に車は不要で、レンタカーは使いません。
              </p>
            </div>

            <p className="text-[11px] text-stone-500 border-t border-stone-200 pt-3">
              ※情報の確認日：2026年12月8日。価格・営業時間は変更される場合があります。最新の営業時間はGoogleマップでご確認ください（屋台は天候により休業する場合があります）。
            </p>
          </div>
        </section>
      )}

      {/* ♨️ 静岡「熱海 徹底観光ガイド」新設セクション */}
      {prefInfo.slug === "shizuoka" && (
        <section id="atami-guide" className="bg-white border border-slate-200 rounded-3xl p-6 md:p-8 shadow-xs space-y-8">
          <div className="space-y-2 border-b border-slate-100 pb-4">
            <span className="text-[11px] font-black uppercase tracking-wider text-emerald-800 bg-emerald-50 px-2.5 py-1 rounded inline-block">
              ATAMI AREA GUIDE
            </span>
            <h2 className="text-2xl md:text-3xl font-black font-journal-serif text-emerald-950">
              熱海 徹底観光ガイド
            </h2>
            <p className="text-xs md:text-sm text-emerald-950/80 leading-relaxed font-medium">
              熱海で有名なものといえば、駅前商店街の温泉まんじゅう・熱海プリンと新鮮な海鮮丼。名物グルメと温泉宿を紹介します。
            </p>
          </div>

          <div className="space-y-8 bg-stone-50/70 border border-stone-200 rounded-2xl p-5 md:p-6">
            {/* セクション内目次 */}
            <nav aria-label="熱海エリアガイド目次" className="bg-white border border-stone-200 rounded-xl p-4 space-y-2">
              <p className="text-xs font-black text-emerald-950">📌 熱海ガイド目次（ページ内ジャンプ）</p>
              <div className="flex flex-wrap gap-2 text-xs">
                <a href="#atami-timetable" className="px-2.5 py-1 bg-emerald-50 text-emerald-900 rounded-lg hover:bg-emerald-100 font-bold">1. 観光タイムテーブル</a>
                <a href="#atami-tabearuki" className="px-2.5 py-1 bg-emerald-50 text-emerald-900 rounded-lg hover:bg-emerald-100 font-bold">2. 駅前商店街の食べ歩き</a>
                <a href="#atami-kaisendon" className="px-2.5 py-1 bg-emerald-50 text-emerald-900 rounded-lg hover:bg-emerald-100 font-bold">3. 海鮮丼・海鮮料理</a>
                <a href="#atami-cafe" className="px-2.5 py-1 bg-emerald-50 text-emerald-900 rounded-lg hover:bg-emerald-100 font-bold">4. カフェ・甘味</a>
                <a href="#atami-hotels" className="px-2.5 py-1 bg-emerald-50 text-emerald-900 rounded-lg hover:bg-emerald-100 font-bold">5. 熱海の宿</a>
                <a href="#atami-spots" className="px-2.5 py-1 bg-emerald-50 text-emerald-900 rounded-lg hover:bg-emerald-100 font-bold">6. 周辺スポット一覧</a>
                <a href="#atami-transport" className="px-2.5 py-1 bg-emerald-50 text-emerald-900 rounded-lg hover:bg-emerald-100 font-bold">7. 移動の選択肢</a>
              </div>
            </nav>

            {/* 1. 観光タイムテーブル */}
            <div id="atami-timetable" className="space-y-4">
              <h3 className="text-lg font-black text-emerald-950 border-b border-stone-200 pb-2">
                1. 熱海の観光タイムテーブル（時刻は目安）
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="bg-white border border-stone-200 rounded-xl p-4 space-y-2">
                  <h4 className="font-bold text-sm text-teal-900">♨️ 宿泊パターン</h4>
                  <ul className="text-xs text-stone-700 space-y-1.5 leading-relaxed">
                    <li><strong>11:30</strong> 熱海駅に到着</li>
                    <li><strong>12:00</strong> 駅前商店街で食べ歩きと海鮮丼の昼食</li>
                    <li><strong>14:00</strong> サンビーチを散歩し、起雲閣（または熱海城）を見学</li>
                    <li><strong>15:30</strong> <a href="#atami-hotels" className="text-teal-800 underline font-bold">熱海の宿</a>にチェックインして温泉</li>
                    <li><strong>夜</strong> 夕食は宿で金目鯛を</li>
                  </ul>
                </div>
                <div className="bg-white border border-stone-200 rounded-xl p-4 space-y-2">
                  <h4 className="font-bold text-sm text-amber-900">🌊 日帰りデートパターン</h4>
                  <ul className="text-xs text-stone-700 space-y-1.5 leading-relaxed">
                    <li><strong>10:30</strong> 熱海駅</li>
                    <li><strong>11:00</strong> 商店街で温泉まんじゅうとプリンの食べ歩き</li>
                    <li><strong>12:30</strong> 海鮮丼の昼食</li>
                    <li><strong>14:00</strong> MOA美術館</li>
                    <li><strong>16:00</strong> 来宮神社で大楠を参拝</li>
                    <li><strong>17:00</strong> 熱海駅前で土産選びと甘味でひと息</li>
                    <li><strong>17:45</strong> 日帰り温泉に入って帰路</li>
                  </ul>
                </div>
              </div>
            </div>

            {/* 2. 駅前商店街の食べ歩き */}
            <div id="atami-tabearuki" className="space-y-3">
              <h3 className="text-lg font-black text-emerald-950 border-b border-stone-200 pb-2">
                2. 駅前商店街の食べ歩き（4軒）
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                <div className="bg-white border border-stone-200 rounded-xl p-4 space-y-1.5">
                  <h4 className="font-bold text-sm text-stone-900">亀山社中</h4>
                  <p className="text-xs text-stone-600">串に刺さったミニサイズの温泉まんじゅうが食べ歩きの定番。</p>
                  <p className="text-xs font-bold text-amber-700">★4.3（口コミ38件）</p>
                  <a href="https://www.google.com/maps/search/?api=1&query=%E4%BA%80%E5%B1%B1%E7%A4%BE%E4%B8%AD+%E7%86%B1%E6%B5%B7%E5%B8%82" target="_blank" rel="noopener noreferrer" className="inline-block text-xs text-teal-800 underline font-semibold">Googleマップ ↗</a>
                </div>
                <div className="bg-white border border-stone-200 rounded-xl p-4 space-y-1.5">
                  <h4 className="font-bold text-sm text-stone-900">磯揚げまる天 熱海店</h4>
                  <p className="text-xs text-stone-600">たこ棒400円。揚げたての磯揚げが串で楽しめる。</p>
                  <a href="https://www.google.com/maps/search/?api=1&query=%E7%A3%AF%E6%8F%9A%E3%81%92%E3%81%BE%E3%82%8B%E5%A4%A9+%E7%86%B1%E6%B5%B7%E5%BA%97+%E7%86%B1%E6%B5%B7%E5%B8%82" target="_blank" rel="noopener noreferrer" className="inline-block text-xs text-teal-800 underline font-semibold">Googleマップ ↗</a>
                </div>
                <div className="bg-white border border-stone-200 rounded-xl p-4 space-y-1.5">
                  <h4 className="font-bold text-sm text-stone-900">熱海プリン</h4>
                  <p className="text-xs text-stone-600">レトロな瓶に入ったなめらかプリン。熱海の新しい名物スイーツ。</p>
                  <a href="https://www.google.com/maps/search/?api=1&query=%E7%86%B1%E6%B5%B7%E3%83%97%E3%83%AA%E3%83%B3+%E7%86%B1%E6%B5%B7%E5%B8%82" target="_blank" rel="noopener noreferrer" className="inline-block text-xs text-teal-800 underline font-semibold">Googleマップ ↗</a>
                </div>
                <div className="bg-white border border-stone-200 rounded-xl p-4 space-y-1.5">
                  <h4 className="font-bold text-sm text-stone-900">魚とや</h4>
                  <p className="text-xs text-stone-600">自家製干物の店。買った干物をプラス100円でその場で焼いてもらえる。</p>
                  <a href="https://www.google.com/maps/search/?api=1&query=%E9%AD%9A%E3%81%A8%E3%82%84+%E7%86%B1%E6%B5%B7%E5%B8%82" target="_blank" rel="noopener noreferrer" className="inline-block text-xs text-teal-800 underline font-semibold">Googleマップ ↗</a>
                </div>
              </div>
            </div>

            {/* 3. 海鮮丼・海鮮料理 */}
            <div id="atami-kaisendon" className="space-y-3">
              <h3 className="text-lg font-black text-emerald-950 border-b border-stone-200 pb-2">
                3. 海鮮丼・海鮮料理（4軒）
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                <div className="bg-white border border-stone-200 rounded-xl p-4 space-y-1.5">
                  <h4 className="font-bold text-sm text-stone-900">海鮮丼専門 五鉄 熱海店</h4>
                  <p className="text-xs text-stone-600">熱海銀座の海鮮丼専門店。</p>
                  <p className="text-xs font-bold text-amber-700">★4.3（口コミ310件）</p>
                  <a href="https://www.google.com/maps/search/?api=1&query=%E6%B5%B7%E9%AE%AE%E4%B8%BC%E5%B0%82%E9%96%80+%E4%BA%94%E9%89%84+%E7%86%B1%E6%B5%B7%E5%BA%97+%E7%86%B1%E6%B5%B7%E5%B8%82" target="_blank" rel="noopener noreferrer" className="inline-block text-xs text-teal-800 underline font-semibold">Googleマップ ↗</a>
                </div>
                <div className="bg-white border border-stone-200 rounded-xl p-4 space-y-1.5">
                  <h4 className="font-bold text-sm text-stone-900">どろめ</h4>
                  <p className="text-xs text-stone-600">駅前の海鮮料理店。地魚の料理が中心。</p>
                  <p className="text-xs font-bold text-amber-700">★4.2（口コミ312件）</p>
                  <a href="https://www.google.com/maps/search/?api=1&query=%E3%81%A9%E3%82%8D%E3%82%81+%E7%86%B1%E6%B5%B7%E5%B8%82" target="_blank" rel="noopener noreferrer" className="inline-block text-xs text-teal-800 underline font-semibold">Googleマップ ↗</a>
                </div>
                <div className="bg-white border border-stone-200 rounded-xl p-4 space-y-1.5">
                  <h4 className="font-bold text-sm text-stone-900">熱海銀座 おさかな食堂</h4>
                  <p className="text-xs text-stone-600">熱海銀座商店街にある活気あふれる海鮮食堂。地魚をふんだんに使った海鮮丼や定食が揃い、ランチタイムは行列ができる人気店。</p>
                  <a href="https://www.google.com/maps/search/?api=1&query=%E7%86%B1%E6%B5%B7%E9%8A%80%E5%BA%A7+%E3%81%8A%E3%81%95%E3%81%8B%E3%81%AA%E9%A3%9F%E5%A0%82+%E7%86%B1%E6%B5%B7%E5%B8%82" target="_blank" rel="noopener noreferrer" className="inline-block text-xs text-teal-800 underline font-semibold">Googleマップ ↗</a>
                </div>
                <div className="bg-white border border-stone-200 rounded-xl p-4 space-y-1.5">
                  <h4 className="font-bold text-sm text-stone-900">和食処 こばやし</h4>
                  <p className="text-xs text-stone-600">熱海駅から徒歩約1分の老舗和食処。店頭のいけすが目印で、数量限定の「夢ちらし寿司」や「特製生しらす丼」など落ち着いた雰囲気で味わえる。</p>
                  <a href="https://www.google.com/maps/search/?api=1&query=%E5%92%8C%E9%A3%9F%E5%87%A6+%E3%81%93%E3%81%B0%E3%82%84%E3%81%97+%E7%86%B1%E6%B5%B7%E5%B8%82" target="_blank" rel="noopener noreferrer" className="inline-block text-xs text-teal-800 underline font-semibold">Googleマップ ↗</a>
                </div>
              </div>
            </div>

            {/* 4. カフェ・甘味 */}
            <div id="atami-cafe" className="space-y-3">
              <h3 className="text-lg font-black text-emerald-950 border-b border-stone-200 pb-2">
                4. カフェ・甘味（3軒）
              </h3>
              <p className="text-xs text-stone-700 leading-relaxed">
                商店街の食べ歩きとは別に、店内でゆっくり腰を落ち着けて和菓子やコーヒーを楽しめる熱海の甘味処・カフェをまとめました。熱海駅前の平和通り商店街・仲見世商店街は午前10時頃から賑わい始め、昼前後には海鮮丼店や人気スイーツ店に行列ができやすくなります。効率よく回るなら、到着後すぐに商店街で食べ歩きや昼食を済ませ、午後はサンビーチや起雲閣、MOA美術館、来宮神社といった海側・山側の観光スポットへ移動するのがおすすめです。熱海は坂道が多いため、駅から離れたエリアへは路線バス（湯〜遊〜バスなど）やタクシーを組み合わせると体力を温存できます。帰りの新幹線や在来線に乗る前は、駅ビル「ラスカ熱海」や駅前商店街で干物・温泉まんじゅうなどの土産をまとめて購入できるため、発車30分前には駅周辺へ戻っておくと安心です。
              </p>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                <div className="bg-white border border-stone-200 rounded-xl p-4 space-y-1.5">
                  <h4 className="font-bold text-sm text-stone-900">常盤木羊羹店 茶房 陣</h4>
                  <p className="text-xs text-stone-600">熱海銀座にある老舗羊羹店の奥に併設された和カフェ。看板の鶴吉羊羹と抹茶のセットで静かな休憩時間を過ごせます。</p>
                  <a href="https://www.google.com/maps/search/?api=1&query=%E5%B8%B8%E7%9B%A4%E6%9C%A8%E7%BE%8A%E7%BE%B9%E5%BA%97+%E8%8C%B6%E6%88%BF+%E9%99%A3+%E7%86%B1%E6%B5%B7%E5%B8%82" target="_blank" rel="noopener noreferrer" className="inline-block text-xs text-teal-800 underline font-semibold">Googleマップ ↗</a>
                </div>
                <div className="bg-white border border-stone-200 rounded-xl p-4 space-y-1.5">
                  <h4 className="font-bold text-sm text-stone-900">菓子舗 間瀬 熱海咲見町店（間瀬CAFE）</h4>
                  <p className="text-xs text-stone-600">老舗和菓子店が手がけるカフェ。あんみつや季節の和スイーツのほか、土産選びにも立ち寄りやすい一軒です。</p>
                  <a href="https://www.google.com/maps/search/?api=1&query=%E8%8F%93%E5%AD%90%E8%88%97+%E9%96%93%E7%80%AC+%E7%86%B1%E6%B5%B7%E5%92%B2%E8%A6%8B%E7%94%BA%E5%BA%97" target="_blank" rel="noopener noreferrer" className="inline-block text-xs text-teal-800 underline font-semibold">Googleマップ ↗</a>
                </div>
                <div className="bg-white border border-stone-200 rounded-xl p-4 space-y-1.5">
                  <h4 className="font-bold text-sm text-stone-900">CAFE KICHI</h4>
                  <p className="text-xs text-stone-600">熱海駅近くの路地にある古民家風カフェ。自家製シフォンケーキやサイフォンコーヒーなど、散策の合間に落ち着ける空間です。</p>
                  <a href="https://www.google.com/maps/search/?api=1&query=CAFE+KICHI+%E7%86%B1%E6%B5%B7%E5%B8%82" target="_blank" rel="noopener noreferrer" className="inline-block text-xs text-teal-800 underline font-semibold">Googleマップ ↗</a>
                </div>
              </div>
            </div>

            {/* 4. 熱海の宿 */}
            <div id="atami-hotels" className="space-y-3">
              <h3 className="text-lg font-black text-emerald-950 border-b border-stone-200 pb-2">
                5. 熱海の宿（4軒／海を望む温泉と朝食プランのある宿が人気）
              </h3>
              <p className="text-xs text-stone-600 leading-relaxed">
                熱海の温泉旅館や海沿いホテルでは大浴場上がりのヘアケア設備も宿選びのポイントになるため、<a href="/posts/ryokan-hair-dryer-iron-rental-guide/" className="text-teal-800 underline font-semibold">旅館のドライヤー・ヘアアイロン貸出ガイド</a>もぜひご覧ください。
              </p>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                <div className="bg-white border border-stone-200 rounded-xl p-4 space-y-1">
                  <h4 className="font-bold text-sm text-stone-900">
                    <a href="https://hb.afl.rakuten.co.jp/hgc/54d2a438.4bc4abc2.54d2a439.aa1be583/?pc=https%3A%2F%2Ftravel.rakuten.co.jp%2FHOTEL%2F1656%2F1656.html" target="_blank" rel="sponsored noopener noreferrer" className="text-teal-900 underline hover:text-teal-700">
                      熱海温泉 熱海後楽園ホテル ↗（PR）
                    </a>
                  </h4>
                  <p className="text-xs font-bold text-amber-700">★4.4（口コミ3,312件）／ ¥12,320〜</p>
                </div>
                <div className="bg-white border border-stone-200 rounded-xl p-4 space-y-1">
                  <h4 className="font-bold text-sm text-stone-900">
                    <a href="https://hb.afl.rakuten.co.jp/hgc/54d2a438.4bc4abc2.54d2a439.aa1be583/?pc=https%3A%2F%2Ftravel.rakuten.co.jp%2FHOTEL%2F7666%2F7666.html" target="_blank" rel="sponsored noopener noreferrer" className="text-teal-900 underline hover:text-teal-700">
                      熱海温泉 秀花園湯の花膳 ↗（PR）
                    </a>
                  </h4>
                  <p className="text-xs font-bold text-amber-700">★4.59（口コミ1,494件）／ ¥8,000〜</p>
                </div>
                <div className="bg-white border border-stone-200 rounded-xl p-4 space-y-1">
                  <h4 className="font-bold text-sm text-stone-900">
                    <a href="https://hb.afl.rakuten.co.jp/hgc/54d2a438.4bc4abc2.54d2a439.aa1be583/?pc=https%3A%2F%2Ftravel.rakuten.co.jp%2FHOTEL%2F16668%2F16668.html" target="_blank" rel="sponsored noopener noreferrer" className="text-teal-900 underline hover:text-teal-700">
                      熱海温泉 古屋旅館 ↗（PR）
                    </a>
                  </h4>
                  <p className="text-xs font-bold text-amber-700">★4.84（口コミ577件）／ ¥39,930〜</p>
                </div>
                <div className="bg-white border border-stone-200 rounded-xl p-4 space-y-1">
                  <h4 className="font-bold text-sm text-stone-900">
                    <a href="https://hb.afl.rakuten.co.jp/hgc/54d2a438.4bc4abc2.54d2a439.aa1be583/?pc=https%3A%2F%2Ftravel.rakuten.co.jp%2FHOTEL%2F7616%2F7616.html" target="_blank" rel="sponsored noopener noreferrer" className="text-teal-900 underline hover:text-teal-700">
                      熱海温泉 味と湯の宿 ニューとみよし ↗（PR）
                    </a>
                  </h4>
                  <p className="text-xs font-bold text-amber-700">★4.58（口コミ2,338件）／ ¥30,800〜</p>
                </div>
              </div>
            </div>

            {/* 6. 周辺スポット一覧 */}
            <div id="atami-spots" className="space-y-3">
              <h3 className="text-lg font-black text-emerald-950 border-b border-stone-200 pb-2">
                6. 周辺スポット一覧
              </h3>
              <ul className="grid grid-cols-1 md:grid-cols-3 gap-2.5 text-xs">
                <li className="bg-white border border-stone-200 rounded-xl p-3 space-y-1">
                  <p className="font-bold text-stone-900">熱海駅・平和通り商店街</p>
                  <p className="text-stone-600">駅前に広がる屋根付きの食べ歩き・土産商店街。</p>
                  <a href="https://www.google.com/maps/search/?api=1&query=%E5%B9%B3%E5%92%8C%E9%80%9A%E3%82%8A%E5%95%86%E5%BA%97%E8%A1%97+%E7%86%B1%E6%B5%B7%E5%B8%82" target="_blank" rel="noopener noreferrer" className="text-teal-800 underline font-semibold">Googleマップ ↗</a>
                </li>
                <li className="bg-white border border-stone-200 rounded-xl p-3 space-y-1">
                  <p className="font-bold text-stone-900">熱海サンビーチ</p>
                  <p className="text-stone-600">ヤシ並木が続く開放的な海辺の散策スポット。</p>
                  <a href="https://www.google.com/maps/search/?api=1&query=%E7%86%B1%E6%B5%B7%E3%82%B5%E3%83%B3%E3%83%93%E3%83%BC%E3%83%81+%E7%86%B1%E6%B5%B7%E5%B8%82" target="_blank" rel="noopener noreferrer" className="text-teal-800 underline font-semibold">Googleマップ ↗</a>
                </li>
                <li className="bg-white border border-stone-200 rounded-xl p-3 space-y-1">
                  <p className="font-bold text-stone-900">MOA美術館</p>
                  <p className="text-stone-600">相模灘を一望できる高台に建つ美術館。</p>
                  <a href="https://www.google.com/maps/search/?api=1&query=MOA%E7%BE%8E%E8%A1%93%E9%A4%A8+%E7%86%B1%E6%B5%B7%E5%B8%82" target="_blank" rel="noopener noreferrer" className="text-teal-800 underline font-semibold">Googleマップ ↗</a>
                </li>
                <li className="bg-white border border-stone-200 rounded-xl p-3 space-y-1">
                  <p className="font-bold text-stone-900">来宮神社</p>
                  <p className="text-stone-600">樹齢2,000年超の大楠で知られるパワースポット。</p>
                  <a href="https://www.google.com/maps/search/?api=1&query=%E6%9D%A5%E5%AE%AE%E7%A5%9E%E7%A4%BE+%E7%86%B1%E6%B5%B7%E5%B8%82" target="_blank" rel="noopener noreferrer" className="text-teal-800 underline font-semibold">Googleマップ ↗</a>
                </li>
                <li className="bg-white border border-stone-200 rounded-xl p-3 space-y-1">
                  <p className="font-bold text-stone-900">起雲閣（文豪ゆかりの庭園を静かに鑑賞できる熱海の穴場名所）</p>
                  <p className="text-stone-600">大正・昭和の文豪にも愛された歴史的建造物と庭園。</p>
                  <a href="https://www.google.com/maps/search/?api=1&query=%E8%B5%B7%E9%9B%B2%E9%96%A3+%E7%86%B1%E6%B5%B7%E5%B8%82" target="_blank" rel="noopener noreferrer" className="text-teal-800 underline font-semibold">Googleマップ ↗</a>
                </li>
                <li className="bg-white border border-stone-200 rounded-xl p-3 space-y-1">
                  <p className="font-bold text-stone-900">熱海城</p>
                  <p className="text-stone-600">錦ヶ浦の山頂から熱海市街と海を見渡す展望スポット。</p>
                  <a href="https://www.google.com/maps/search/?api=1&query=%E7%86%B1%E6%B5%B7%E5%9F%8E+%E7%86%B1%E6%B5%B7%E5%B8%82" target="_blank" rel="noopener noreferrer" className="text-teal-800 underline font-semibold">Googleマップ ↗</a>
                </li>
                <li className="bg-white border border-stone-200 rounded-xl p-3 space-y-1">
                  <p className="font-bold text-stone-900">熱海梅園</p>
                  <p className="text-stone-600">早咲きの梅や秋の紅葉で知られる自然公園。</p>
                  <a href="https://www.google.com/maps/search/?api=1&query=%E7%86%B1%E6%B5%B7%E6%A2%85%E5%9C%92+%E7%86%B1%E6%B5%B7%E5%B8%82" target="_blank" rel="noopener noreferrer" className="text-teal-800 underline font-semibold">Googleマップ ↗</a>
                </li>
              </ul>
            </div>

            {/* 7. 移動の選択肢ブロック */}
            <div id="atami-transport" className="bg-white border border-stone-200 rounded-xl p-4 space-y-2">
              <h3 className="text-base font-black text-emerald-950">
                7. 移動の選択肢
              </h3>
              <p className="text-xs text-stone-700 leading-relaxed">
                東京からは<strong>東海道新幹線で熱海まで約40分</strong>で到着し、駅から商店街と海までは徒歩圏内です。熱海は坂の町なので、歩くルートは「上って下る」より<strong>「バスで上がって歩いて下る」</strong>組み立てが楽です。市内の移動に車は不要で、レンタカーは使いません。
              </p>
            </div>

            <p className="text-[11px] text-stone-500 border-t border-stone-200 pt-3">
              ※情報の確認日：2026年12月8日。価格・営業時間は変更される場合があります。最新の営業時間はGoogleマップでご確認ください。
            </p>

            <div className="bg-emerald-50/60 border border-emerald-200 rounded-xl p-4 space-y-1.5">
              <h4 className="font-bold text-xs text-emerald-950">熱海観光の季節ごとの楽しみ方と移動のコツ</h4>
              <p className="text-xs text-stone-700 leading-relaxed">
                熱海は年間を通じて開催される海上花火大会や、冬の早咲き「あたみ桜」、初夏のジャカランダなど季節ごとの見どころが豊富です。駅前からサンビーチ方面へは下り坂で徒歩約15分ほどですが、帰りは上り坂になるため、歩き疲れた場合は路線バスやタクシーを利用すると無理なく駅へ戻れます。週末や連休は駅前周辺道路が渋滞しやすいため、電車でのアクセスが時間を読みやすくおすすめです。各店舗の営業時間や定休日は時期によって変更される場合があるため、お出かけ前にGoogleマップで最新情報を確認しておくと安心です。また、人気店は昼前後に整理券対応や行列になることがあるため、少し時間をずらして訪れると、待ち時間を抑えて食事を楽しめます。
              </p>
            </div>
          </div>
        </section>
      )}

      {/* ⛩️ 広島「宮島 徹底観光ガイド」新設セクション */}
      {prefInfo.slug === "hiroshima" && (
        <section id="miyajima-guide" className="bg-white border border-slate-200 rounded-3xl p-6 md:p-8 shadow-xs space-y-8">
          <div className="space-y-2 border-b border-slate-100 pb-4">
            <span className="text-[11px] font-black uppercase tracking-wider text-emerald-800 bg-emerald-50 px-2.5 py-1 rounded inline-block">
              MIYAJIMA AREA GUIDE
            </span>
            <h2 className="text-2xl md:text-3xl font-black font-journal-serif text-emerald-950">
              宮島 徹底観光ガイド
            </h2>
            <p className="text-xs md:text-sm text-emerald-950/80 leading-relaxed font-medium">
              宮島で有名なものといえば、厳島神社の大鳥居と名物のあなごめし・焼き牡蠣・もみじ饅頭。島内完結のガイドを紹介します。
            </p>
          </div>

          <div className="space-y-8 bg-stone-50/70 border border-stone-200 rounded-2xl p-5 md:p-6">
            {/* セクション内目次 */}
            <nav aria-label="宮島エリアガイド目次" className="bg-white border border-stone-200 rounded-xl p-4 space-y-2">
              <p className="text-xs font-black text-emerald-950">📌 宮島ガイド目次（ページ内ジャンプ）</p>
              <div className="flex flex-wrap gap-2 text-xs">
                <a href="#miyajima-timetable" className="px-2.5 py-1 bg-emerald-50 text-emerald-900 rounded-lg hover:bg-emerald-100 font-bold">1. 観光タイムテーブル</a>
                <a href="#miyajima-anago" className="px-2.5 py-1 bg-emerald-50 text-emerald-900 rounded-lg hover:bg-emerald-100 font-bold">2. あなごめし</a>
                <a href="#miyajima-kaki" className="px-2.5 py-1 bg-emerald-50 text-emerald-900 rounded-lg hover:bg-emerald-100 font-bold">3. 牡蠣</a>
                <a href="#miyajima-momiji" className="px-2.5 py-1 bg-emerald-50 text-emerald-900 rounded-lg hover:bg-emerald-100 font-bold">4. もみじ饅頭・食べ歩き</a>
                <a href="#miyajima-hotels" className="px-2.5 py-1 bg-emerald-50 text-emerald-900 rounded-lg hover:bg-emerald-100 font-bold">5. 宮島の宿</a>
                <a href="#miyajima-spots" className="px-2.5 py-1 bg-emerald-50 text-emerald-900 rounded-lg hover:bg-emerald-100 font-bold">6. 周辺スポット一覧</a>
                <a href="#miyajima-transport" className="px-2.5 py-1 bg-emerald-50 text-emerald-900 rounded-lg hover:bg-emerald-100 font-bold">7. 移動の選択肢</a>
              </div>
            </nav>

            {/* 1. 観光タイムテーブル */}
            <div id="miyajima-timetable" className="space-y-4">
              <h3 className="text-lg font-black text-emerald-950 border-b border-stone-200 pb-2">
                1. 宮島の観光タイムテーブル（時刻は目安）
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="bg-white border border-stone-200 rounded-xl p-4 space-y-2">
                  <h4 className="font-bold text-sm text-teal-900">⛩️ 島に泊まるパターン</h4>
                  <ul className="text-xs text-stone-700 space-y-1.5 leading-relaxed">
                    <li><strong>14:00</strong> フェリーで宮島へ、<a href="#miyajima-hotels" className="text-teal-800 underline font-bold">宮島の宿</a>に荷物を預ける</li>
                    <li><strong>15:00</strong> 表参道商店街で焼き牡蠣ともみじ饅頭</li>
                    <li><strong>16:00</strong> 厳島神社を参拝</li>
                    <li><strong>夕方</strong> 日帰り客が引けた境内で大鳥居をゆっくり</li>
                    <li><strong>夜</strong> 夕食は宿で、食後は夜の静かな宮島を散歩</li>
                  </ul>
                </div>
                <div className="bg-white border border-stone-200 rounded-xl p-4 space-y-2">
                  <h4 className="font-bold text-sm text-amber-900">⛴️ 日帰りデートパターン</h4>
                  <ul className="text-xs text-stone-700 space-y-1.5 leading-relaxed">
                    <li><strong>10:30</strong> 宮島口で「あなごめし うえの」の早めの昼食</li>
                    <li><strong>11:30</strong> フェリーで宮島へ</li>
                    <li><strong>12:00</strong> 厳島神社と大鳥居（干潮なら鳥居の近くまで歩ける）</li>
                    <li><strong>13:30</strong> 商店街で食べ歩き</li>
                    <li><strong>15:00</strong> ロープウェイで弥山へ</li>
                    <li><strong>17:00</strong> フェリーで宮島口へ戻る</li>
                  </ul>
                </div>
              </div>
              <p className="text-xs text-stone-600 bg-white border border-stone-200 rounded-lg p-3">
                ※大鳥居の景観は潮の満ち引きで大きく変わるため、干潮・満潮の時刻によって散策の組み立てが変わります。あわせて、弥山へ上がるロープウェイの最終時刻も事前にご確認ください。
              </p>
            </div>

            {/* 2. あなごめし */}
            <div id="miyajima-anago" className="space-y-3">
              <h3 className="text-lg font-black text-emerald-950 border-b border-stone-200 pb-2">
                2. あなごめし（1軒）
              </h3>
              <div className="bg-white border border-stone-200 rounded-xl p-4 space-y-1.5">
                <h4 className="font-bold text-sm text-stone-900">あなごめし うえの</h4>
                <p className="text-xs text-stone-600">宮島口の老舗。明治34年創業とされ、穴子の骨で取った出汁で炊くご飯と蒲焼きが看板。宮島に渡る前後の昼食の定番。</p>
                <p className="text-xs font-bold text-amber-700">★4.3（口コミ509件）</p>
                <a href="https://www.google.com/maps/search/?api=1&query=%E3%81%82%E3%81%AA%E3%81%94%E3%82%81%E3%81%97+%E3%81%86%E3%81%88%E3%81%AE+%E5%BB%BF%E6%97%A5%E5%B8%82%E5%B8%82%E5%AE%AE%E5%B3%B6%E5%8F%A3" target="_blank" rel="noopener noreferrer" className="inline-block text-xs text-teal-800 underline font-semibold">Googleマップ ↗</a>
              </div>
            </div>

            {/* 3. 牡蠣 */}
            <div id="miyajima-kaki" className="space-y-3">
              <h3 className="text-lg font-black text-emerald-950 border-b border-stone-200 pb-2">
                3. 牡蠣（2軒）
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                <div className="bg-white border border-stone-200 rounded-xl p-4 space-y-1.5">
                  <h4 className="font-bold text-sm text-stone-900">牡蠣屋</h4>
                  <p className="text-xs text-stone-600">宮島の牡蠣専門店。焼き牡蠣から牡蠣フライまで牡蠣づくしの定食が名物。</p>
                  <a href="https://www.google.com/maps/search/?api=1&query=%E7%89%A1%E8%A0%A3%E5%B1%8B+%E5%BB%BF%E6%97%A5%E5%B8%82%E5%B8%82%E5%AE%AE%E5%B3%B6%E7%94%BA" target="_blank" rel="noopener noreferrer" className="inline-block text-xs text-teal-800 underline font-semibold">Googleマップ ↗</a>
                </div>
                <div className="bg-white border border-stone-200 rounded-xl p-4 space-y-1.5">
                  <h4 className="font-bold text-sm text-stone-900">焼がきのはやし</h4>
                  <p className="text-xs text-stone-600">表参道商店街の牡蠣料理の老舗。目の前で焼き上げる焼がきが看板。</p>
                  <a href="https://www.google.com/maps/search/?api=1&query=%E7%84%BC%E3%81%8C%E3%81%8D%E3%81%AE%E3%81%AF%E3%82%84%E3%81%97+%E5%BB%BF%E6%97%A5%E5%B8%82%E5%B8%82%E5%AE%AE%E5%B3%B6%E7%94%BA" target="_blank" rel="noopener noreferrer" className="inline-block text-xs text-teal-800 underline font-semibold">Googleマップ ↗</a>
                </div>
              </div>
            </div>

            {/* 4. もみじ饅頭と食べ歩き */}
            <div id="miyajima-momiji" className="space-y-3">
              <h3 className="text-lg font-black text-emerald-950 border-b border-stone-200 pb-2">
                4. もみじ饅頭と食べ歩き（2軒）
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                <div className="bg-white border border-stone-200 rounded-xl p-4 space-y-1.5">
                  <h4 className="font-bold text-sm text-stone-900">紅葉堂本店</h4>
                  <p className="text-xs text-stone-600">サクサクの「揚げもみじ」で知られる店。</p>
                  <a href="https://www.google.com/maps/search/?api=1&query=%E7%B4%85%E8%91%89%E5%A0%82%E6%9C%AC%E5%BA%97+%E5%BB%BF%E6%97%A5%E5%B8%82%E5%B8%82%E5%AE%AE%E5%B3%B6%E7%94%BA" target="_blank" rel="noopener noreferrer" className="inline-block text-xs text-teal-800 underline font-semibold">Googleマップ ↗</a>
                </div>
                <div className="bg-white border border-stone-200 rounded-xl p-4 space-y-1.5">
                  <h4 className="font-bold text-sm text-stone-900">やまだ屋</h4>
                  <p className="text-xs text-stone-600">もみじ饅頭の老舗。手焼き体験ができる店舗もある。</p>
                  <a href="https://www.google.com/maps/search/?api=1&query=%E3%82%84%E3%81%BE%E3%81%A0%E5%B1%8B+%E5%BB%BF%E6%97%A5%E5%B8%82%E5%B8%82%E5%AE%AE%E5%B3%B6%E7%94%BA" target="_blank" rel="noopener noreferrer" className="inline-block text-xs text-teal-800 underline font-semibold">Googleマップ ↗</a>
                </div>
              </div>
              <p className="text-xs text-stone-600 bg-white border border-stone-200 rounded-lg p-3">
                ※島内のマナー：島の鹿には食べ物を与えないでください。また、食べ歩きのゴミは各自で持ち帰るようご協力ください。
              </p>
            </div>

            {/* 5. 宮島の宿 */}
            <div id="miyajima-hotels" className="space-y-3">
              <h3 className="text-lg font-black text-emerald-950 border-b border-stone-200 pb-2">
                5. 宮島の宿（4軒／島内に泊まれば朝の静かな参拝と宿の朝食が楽しめる）
              </h3>
              <p className="text-xs text-stone-600 leading-relaxed">
                宮島の旅館に宿泊する際は、客室や大浴場のドライヤー・ヘアアイロン貸出状況について<a href="/posts/ryokan-hair-dryer-iron-rental-guide/" className="text-teal-800 underline font-semibold">旅館のドライヤー・ヘアアイロン貸出ガイド</a>で事前確認のコツを押さえておくと安心です。
              </p>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                <div className="bg-white border border-stone-200 rounded-xl p-4 space-y-1">
                  <h4 className="font-bold text-sm text-stone-900">
                    <a href="https://hb.afl.rakuten.co.jp/hgc/54d2a438.4bc4abc2.54d2a439.aa1be583/?pc=https%3A%2F%2Ftravel.rakuten.co.jp%2FHOTEL%2F6271%2F6271.html" target="_blank" rel="sponsored noopener noreferrer" className="text-teal-900 underline hover:text-teal-700">
                      宮島潮湯温泉 錦水館 ↗（PR）
                    </a>
                  </h4>
                  <p className="text-xs font-bold text-amber-700">★4.7（口コミ1,066件）／ ¥29,700〜</p>
                </div>
                <div className="bg-white border border-stone-200 rounded-xl p-4 space-y-1">
                  <h4 className="font-bold text-sm text-stone-900">
                    <a href="https://hb.afl.rakuten.co.jp/hgc/54d2a438.4bc4abc2.54d2a439.aa1be583/?pc=https%3A%2F%2Ftravel.rakuten.co.jp%2FHOTEL%2F7754%2F7754.html" target="_blank" rel="sponsored noopener noreferrer" className="text-teal-900 underline hover:text-teal-700">
                      安芸グランドホテル ↗（PR）
                    </a>
                  </h4>
                  <p className="text-xs font-bold text-amber-700">★3.97（口コミ2,131件）／ ¥11,000〜</p>
                </div>
                <div className="bg-white border border-stone-200 rounded-xl p-4 space-y-1">
                  <h4 className="font-bold text-sm text-stone-900">
                    <a href="https://hb.afl.rakuten.co.jp/hgc/54d2a438.4bc4abc2.54d2a439.aa1be583/?pc=https%3A%2F%2Ftravel.rakuten.co.jp%2FHOTEL%2F6030%2F6030.html" target="_blank" rel="sponsored noopener noreferrer" className="text-teal-900 underline hover:text-teal-700">
                      宮浜温泉 旅館 かんざき ↗（PR）
                    </a>
                  </h4>
                  <p className="text-xs font-bold text-amber-700">★4.54（口コミ285件）／ ¥8,250〜</p>
                </div>
                <div className="bg-white border border-stone-200 rounded-xl p-4 space-y-1">
                  <h4 className="font-bold text-sm text-stone-900">
                    <a href="https://hb.afl.rakuten.co.jp/hgc/54d2a438.4bc4abc2.54d2a439.aa1be583/?pc=https%3A%2F%2Ftravel.rakuten.co.jp%2FHOTEL%2F18848%2F18848.html" target="_blank" rel="sponsored noopener noreferrer" className="text-teal-900 underline hover:text-teal-700">
                      宮島グランドホテル 有もと ↗（PR）
                    </a>
                  </h4>
                  <p className="text-xs font-bold text-amber-700">★4.59（口コミ1,315件）／ ¥14,200〜</p>
                </div>
              </div>
            </div>

            {/* 6. 周辺スポット一覧 */}
            <div id="miyajima-spots" className="space-y-3">
              <h3 className="text-lg font-black text-emerald-950 border-b border-stone-200 pb-2">
                6. 周辺スポット一覧
              </h3>
              <ul className="grid grid-cols-1 md:grid-cols-3 gap-2.5 text-xs">
                <li className="bg-white border border-stone-200 rounded-xl p-3 space-y-1">
                  <p className="font-bold text-stone-900">厳島神社・大鳥居</p>
                  <p className="text-stone-600">海上に建つ社殿と大鳥居で知られる世界遺産。</p>
                  <a href="https://www.google.com/maps/search/?api=1&query=%E5%8E%B3%E5%B3%B6%E7%A5%9E%E7%A4%BE+%E5%BB%BF%E6%97%A5%E5%B8%82%E5%B8%82%E5%AE%AE%E5%B3%B6%E7%94%BA" target="_blank" rel="noopener noreferrer" className="text-teal-800 underline font-semibold">Googleマップ ↗</a>
                </li>
                <li className="bg-white border border-stone-200 rounded-xl p-3 space-y-1">
                  <p className="font-bold text-stone-900">宮島表参道商店街</p>
                  <p className="text-stone-600">焼き牡蠣やもみじ饅頭、土産店が並ぶメイン通り。</p>
                  <a href="https://www.google.com/maps/search/?api=1&query=%E5%AE%AE%E5%B3%B6%E8%A1%A8%E5%8F%82%E9%81%93%E5%95%86%E5%BA%97%E8%A1%97+%E5%BB%BF%E6%97%A5%E5%B8%82%E5%B8%82%E5%AE%AE%E5%B3%B6%E7%94%BA" target="_blank" rel="noopener noreferrer" className="text-teal-800 underline font-semibold">Googleマップ ↗</a>
                </li>
                <li className="bg-white border border-stone-200 rounded-xl p-3 space-y-1">
                  <p className="font-bold text-stone-900">弥山・宮島ロープウェイ</p>
                  <p className="text-stone-600">瀬戸内海の多島美を一望できる宮島の最高峰。</p>
                  <a href="https://www.google.com/maps/search/?api=1&query=%E5%AE%AE%E5%B3%B6%E3%83%AD%E3%83%BC%E3%83%97%E3%82%A6%E3%82%A7%E3%82%A4+%E5%BB%BF%E6%97%A5%E5%B8%82%E5%B8%82%E5%AE%AE%E5%B3%B6%E7%94%BA" target="_blank" rel="noopener noreferrer" className="text-teal-800 underline font-semibold">Googleマップ ↗</a>
                </li>
                <li className="bg-white border border-stone-200 rounded-xl p-3 space-y-1">
                  <p className="font-bold text-stone-900">五重塔・千畳閣</p>
                  <p className="text-stone-600">厳島神社を見下ろす高台に建つ歴史的建造物。</p>
                  <a href="https://www.google.com/maps/search/?api=1&query=%E5%8D%83%E7%95%B3%E9%96%A3+%E5%BB%BF%E6%97%A5%E5%B8%82%E5%B8%82%E5%AE%AE%E5%B3%B6%E7%94%BA" target="_blank" rel="noopener noreferrer" className="text-teal-800 underline font-semibold">Googleマップ ↗</a>
                </li>
                <li className="bg-white border border-stone-200 rounded-xl p-3 space-y-1">
                  <p className="font-bold text-stone-900">大聖院（厳島神社の奥に佇む静かな穴場寺院）</p>
                  <p className="text-stone-600">宮島最古の寺院。弥山登山の起点にも近い。</p>
                  <a href="https://www.google.com/maps/search/?api=1&query=%E5%A4%A7%E8%81%96%E9%99%A2+%E5%BB%BF%E6%97%A5%E5%B8%82%E5%B8%82%E5%AE%AE%E5%B3%B6%E7%94%BA" target="_blank" rel="noopener noreferrer" className="text-teal-800 underline font-semibold">Googleマップ ↗</a>
                </li>
                <li className="bg-white border border-stone-200 rounded-xl p-3 space-y-1">
                  <p className="font-bold text-stone-900">宮島水族館</p>
                  <p className="text-stone-600">瀬戸内海の生き物を展示する体験型水族館。</p>
                  <a href="https://www.google.com/maps/search/?api=1&query=%E5%AE%AE%E5%B3%B6%E6%B0%B4%E6%97%8F%E9%A4%A8+%E5%BB%BF%E6%97%A5%E5%B8%82%E5%B8%82%E5%AE%AE%E5%B3%B6%E7%94%BA" target="_blank" rel="noopener noreferrer" className="text-teal-800 underline font-semibold">Googleマップ ↗</a>
                </li>
                <li className="bg-white border border-stone-200 rounded-xl p-3 space-y-1">
                  <p className="font-bold text-stone-900">宮島桟橋・宮島口</p>
                  <p className="text-stone-600">JR・広電とフェリーが接続する宮島観光の玄関口。</p>
                  <a href="https://www.google.com/maps/search/?api=1&query=%E5%AE%AE%E5%B3%B6%E6%A1%9F%E6%A9%8B+%E5%BB%BF%E6%97%A5%E5%B8%82%E5%B8%82" target="_blank" rel="noopener noreferrer" className="text-teal-800 underline font-semibold">Googleマップ ↗</a>
                </li>
              </ul>
            </div>

            {/* 7. 移動の選択肢ブロック */}
            <div id="miyajima-transport" className="bg-white border border-stone-200 rounded-xl p-4 space-y-2">
              <h3 className="text-base font-black text-emerald-950">
                7. 移動の選択肢
              </h3>
              <p className="text-xs text-stone-700 leading-relaxed">
                広島駅からは<strong>JR山陽本線で宮島口まで約30分、そこからフェリーで約10分</strong>で到着します（路面電車・広電でもアクセス可能）。島内は徒歩が基本で、車は宮島口に置いて渡るのが正解のため、島内でのレンタカーは不要です。
              </p>
            </div>

            <p className="text-[11px] text-stone-500 border-t border-stone-200 pt-3">
              ※情報の確認日：2026年12月8日。価格・営業時間は変更される場合があります。最新の営業時間はGoogleマップでご確認ください。また、潮の満ち引きで大鳥居の見え方が変わるため、干潮・満潮の時刻は事前にご確認ください。
            </p>
          </div>
        </section>
      )}

      {/* 🏯 愛知「名古屋 徹底観光ガイド」新設セクション */}
      {prefInfo.slug === "aichi" && (
        <section id="nagoya-guide" className="bg-white border border-slate-200 rounded-3xl p-6 md:p-8 shadow-xs space-y-8">
          <div className="space-y-2 border-b border-slate-100 pb-4">
            <span className="text-[11px] font-black uppercase tracking-wider text-emerald-800 bg-emerald-50 px-2.5 py-1 rounded inline-block">
              NAGOYA AREA GUIDE
            </span>
            <h2 className="text-2xl md:text-3xl font-black font-journal-serif text-emerald-950">
              名古屋 徹底観光ガイド
            </h2>
            <p className="text-xs md:text-sm text-emerald-950/80 leading-relaxed font-medium">
              名古屋で有名なものといえば、ひつまぶし・味噌カツ・手羽先・モーニングなどの名古屋めし。定番の名物店をまとめて紹介します。
            </p>
          </div>

          <div className="space-y-8 bg-stone-50/70 border border-stone-200 rounded-2xl p-5 md:p-6">
            {/* セクション内目次 */}
            <nav aria-label="名古屋エリアガイド目次" className="bg-white border border-stone-200 rounded-xl p-4 space-y-2">
              <p className="text-xs font-black text-emerald-950">📌 名古屋ガイド目次（ページ内ジャンプ）</p>
              <div className="flex flex-wrap gap-2 text-xs">
                <a href="#nagoya-timetable" className="px-2.5 py-1 bg-emerald-50 text-emerald-900 rounded-lg hover:bg-emerald-100 font-bold">1. 観光タイムテーブル</a>
                <a href="#nagoya-hitsumabushi" className="px-2.5 py-1 bg-emerald-50 text-emerald-900 rounded-lg hover:bg-emerald-100 font-bold">2. ひつまぶし</a>
                <a href="#nagoya-miso" className="px-2.5 py-1 bg-emerald-50 text-emerald-900 rounded-lg hover:bg-emerald-100 font-bold">3. 味噌カツ・味噌煮込み</a>
                <a href="#nagoya-tebasaki" className="px-2.5 py-1 bg-emerald-50 text-emerald-900 rounded-lg hover:bg-emerald-100 font-bold">4. 手羽先・夜の名古屋めし</a>
                <a href="#nagoya-morning" className="px-2.5 py-1 bg-emerald-50 text-emerald-900 rounded-lg hover:bg-emerald-100 font-bold">5. モーニング</a>
                <a href="#nagoya-hotels" className="px-2.5 py-1 bg-emerald-50 text-emerald-900 rounded-lg hover:bg-emerald-100 font-bold">6. 名古屋の宿</a>
                <a href="#nagoya-spots" className="px-2.5 py-1 bg-emerald-50 text-emerald-900 rounded-lg hover:bg-emerald-100 font-bold">7. 周辺スポット一覧</a>
                <a href="#nagoya-transport" className="px-2.5 py-1 bg-emerald-50 text-emerald-900 rounded-lg hover:bg-emerald-100 font-bold">8. 移動の選択肢</a>
              </div>
            </nav>

            {/* 1. 観光タイムテーブル */}
            <div id="nagoya-timetable" className="space-y-4">
              <h3 className="text-lg font-black text-emerald-950 border-b border-stone-200 pb-2">
                1. 名古屋の観光タイムテーブル（時刻は目安）
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="bg-white border border-stone-200 rounded-xl p-4 space-y-2">
                  <h4 className="font-bold text-sm text-teal-900">🏯 観光・宿泊パターン</h4>
                  <ul className="text-xs text-stone-700 space-y-1.5 leading-relaxed">
                    <li><strong>10:00</strong> 名古屋駅着、荷物を<a href="#nagoya-hotels" className="text-teal-800 underline font-bold">名古屋の宿</a>へ</li>
                    <li><strong>10:30</strong> 名古屋城と本丸御殿</li>
                    <li><strong>13:00</strong> 矢場とんで味噌カツ</li>
                    <li><strong>15:00</strong> 大須商店街をぶらぶら</li>
                    <li><strong>18:00</strong> 世界の山ちゃんで手羽先とビール</li>
                    <li><strong>夜</strong> 栄の夜景で締め</li>
                  </ul>
                </div>
                <div className="bg-white border border-stone-200 rounded-xl p-4 space-y-2">
                  <h4 className="font-bold text-sm text-amber-900">☕ 日帰りデートパターン</h4>
                  <ul className="text-xs text-stone-700 space-y-1.5 leading-relaxed">
                    <li><strong>9:00</strong> 喫茶店でモーニング（名古屋ならではの朝食文化を体験）</li>
                    <li><strong>10:30</strong> 熱田神宮を参拝</li>
                    <li><strong>12:00</strong> あつた蓬莱軒でひつまぶし</li>
                    <li><strong>14:30</strong> 大須商店街</li>
                    <li><strong>17:00</strong> 味仙の台湾ラーメンで締め</li>
                  </ul>
                </div>
              </div>
            </div>

            {/* 2. ひつまぶし */}
            <div id="nagoya-hitsumabushi" className="space-y-3">
              <h3 className="text-lg font-black text-emerald-950 border-b border-stone-200 pb-2">
                2. ひつまぶし（1軒）
              </h3>
              <div className="bg-white border border-stone-200 rounded-xl p-4 space-y-1.5">
                <h4 className="font-bold text-sm text-stone-900">あつた蓬莱軒 本店</h4>
                <p className="text-xs text-stone-600">1873年創業の老舗うなぎ店。「ひつまぶし」の名付け親とされ、そのまま・薬味・出汁茶漬けの3通りの食べ方が定番。熱田神宮の近く。</p>
                <a href="https://www.google.com/maps/search/?api=1&query=%E3%81%82%E3%81%A4%E3%81%9F%E8%93%AC%E8%8E%B1%E8%BB%92+%E6%9C%AC%E5%BA%97+%E5%90%8D%E5%8F%A4%E5%B1%8B%E5%B8%82" target="_blank" rel="noopener noreferrer" className="inline-block text-xs text-teal-800 underline font-semibold">Googleマップ ↗</a>
              </div>
            </div>

            {/* 3. 味噌カツと味噌煮込み */}
            <div id="nagoya-miso" className="space-y-3">
              <h3 className="text-lg font-black text-emerald-950 border-b border-stone-200 pb-2">
                3. 味噌カツと味噌煮込み（2軒）
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                <div className="bg-white border border-stone-200 rounded-xl p-4 space-y-1.5">
                  <h4 className="font-bold text-sm text-stone-900">矢場とん 矢場町本店</h4>
                  <p className="text-xs text-stone-600">1947年創業のみそかつの老舗。わらじとんかつ定食2,000円。味噌ダレは1年半熟成させた豆味噌がベース。</p>
                  <a href="https://www.google.com/maps/search/?api=1&query=%E7%9F%A2%E5%A0%B4%E3%81%A8%E3%82%93+%E7%9F%A2%E5%A0%B4%E7%94%BA%E6%9C%AC%E5%BA%97+%E5%90%8D%E5%8F%A4%E5%B1%8B%E5%B8%82" target="_blank" rel="noopener noreferrer" className="inline-block text-xs text-teal-800 underline font-semibold">Googleマップ ↗</a>
                </div>
                <div className="bg-white border border-stone-200 rounded-xl p-4 space-y-1.5">
                  <h4 className="font-bold text-sm text-stone-900">山本屋総本家</h4>
                  <p className="text-xs text-stone-600">味噌煮込みうどんの老舗。土鍋でぐつぐつ煮えたうどんが看板。</p>
                  <a href="https://www.google.com/maps/search/?api=1&query=%E5%B1%B1%E6%9C%AC%E5%B1%8B%E7%B7%8F%E6%9C%AC%E5%AE%B6+%E5%90%8D%E5%8F%A4%E5%B1%8B%E5%B8%82" target="_blank" rel="noopener noreferrer" className="inline-block text-xs text-teal-800 underline font-semibold">Googleマップ ↗</a>
                </div>
              </div>
            </div>

            {/* 4. 手羽先と夜の名古屋めし */}
            <div id="nagoya-tebasaki" className="space-y-3">
              <h3 className="text-lg font-black text-emerald-950 border-b border-stone-200 pb-2">
                4. 手羽先と夜の名古屋めし（3軒）
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                <div className="bg-white border border-stone-200 rounded-xl p-4 space-y-1.5">
                  <h4 className="font-bold text-sm text-stone-900">世界の山ちゃん 本店</h4>
                  <p className="text-xs text-stone-600">「幻の手羽先」で知られる居酒屋。コショウの効いた秘伝のタレと二度揚げが特徴。</p>
                  <a href="https://www.google.com/maps/search/?api=1&query=%E4%B8%96%E7%95%8C%E3%81%AE%E5%B1%B1%E3%81%A1%E3%82%83%E3%82%93+%E6%9C%AC%E5%BA%97+%E5%90%8D%E5%8F%A4%E5%B1%8B%E5%B8%82" target="_blank" rel="noopener noreferrer" className="inline-block text-xs text-teal-800 underline font-semibold">Googleマップ ↗</a>
                </div>
                <div className="bg-white border border-stone-200 rounded-xl p-4 space-y-1.5">
                  <h4 className="font-bold text-sm text-stone-900">風来坊</h4>
                  <p className="text-xs text-stone-600">手羽先唐揚の元祖とされる店。甘辛ダレとゴマの風味。</p>
                  <a href="https://www.google.com/maps/search/?api=1&query=%E9%A2%A8%E6%9D%A5%E5%9D%8A+%E5%90%8D%E5%8F%A4%E5%B1%8B%E5%B8%82" target="_blank" rel="noopener noreferrer" className="inline-block text-xs text-teal-800 underline font-semibold">Googleマップ ↗</a>
                </div>
                <div className="bg-white border border-stone-200 rounded-xl p-4 space-y-1.5">
                  <h4 className="font-bold text-sm text-stone-900">味仙</h4>
                  <p className="text-xs text-stone-600">台湾ラーメンの発祥とされる店。唐辛子とニンニクの効いた辛口ミンチが看板。</p>
                  <a href="https://www.google.com/maps/search/?api=1&query=%E5%91%B3%E4%BB%99+%E5%90%8D%E5%8F%A4%E5%B1%8B%E5%B8%82" target="_blank" rel="noopener noreferrer" className="inline-block text-xs text-teal-800 underline font-semibold">Googleマップ ↗</a>
                </div>
              </div>
            </div>

            {/* 5. モーニング */}
            <div id="nagoya-morning" className="space-y-3">
              <h3 className="text-lg font-black text-emerald-950 border-b border-stone-200 pb-2">
                5. モーニング（1軒）
              </h3>
              <div className="bg-white border border-stone-200 rounded-xl p-4 space-y-1.5">
                <h4 className="font-bold text-sm text-stone-900">コンパル</h4>
                <p className="text-xs text-stone-600">名古屋の老舗喫茶チェーン。ドリンク代だけでトースト等が付くモーニングと、エビフライサンドで知られる。</p>
                <a href="https://www.google.com/maps/search/?api=1&query=%E3%82%B3%E3%83%B3%E3%83%91%E3%83%AB+%E5%90%8D%E5%8F%A4%E5%B1%8B%E5%B8%82" target="_blank" rel="noopener noreferrer" className="inline-block text-xs text-teal-800 underline font-semibold">Googleマップ ↗</a>
              </div>
            </div>

            {/* 6. 名古屋の宿 */}
            <div id="nagoya-hotels" className="space-y-3">
              <h3 className="text-lg font-black text-emerald-950 border-b border-stone-200 pb-2">
                6. 名古屋の宿（4軒）
              </h3>
              <p className="text-xs text-stone-600 leading-relaxed">
                名古屋駅・栄周辺のホテルは設備が充実した宿が多い一方、ドライヤーの風量に差があることもあるため、<a href="/posts/hotel-dryer-power-refa-dyson-hotels-guide/" className="text-teal-800 underline font-semibold">ホテルのドライヤー出力・リファ／ダイソン導入ガイド</a>を宿探しの参考にしてください。
              </p>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                <div className="bg-white border border-stone-200 rounded-xl p-4 space-y-1">
                  <h4 className="font-bold text-sm text-stone-900">
                    <a href="https://hb.afl.rakuten.co.jp/hgc/54d2a438.4bc4abc2.54d2a439.aa1be583/?pc=https%3A%2F%2Ftravel.rakuten.co.jp%2FHOTEL%2F2046%2F2046.html" target="_blank" rel="sponsored noopener noreferrer" className="text-teal-900 underline hover:text-teal-700">
                      名古屋観光ホテル ↗（PR）
                    </a>
                  </h4>
                  <p className="text-xs font-bold text-amber-700">★4.55（口コミ4,490件）／ ¥8,550〜</p>
                </div>
                <div className="bg-white border border-stone-200 rounded-xl p-4 space-y-1">
                  <h4 className="font-bold text-sm text-stone-900">
                    <a href="https://hb.afl.rakuten.co.jp/hgc/54d2a438.4bc4abc2.54d2a439.aa1be583/?pc=https%3A%2F%2Ftravel.rakuten.co.jp%2FHOTEL%2F12543%2F12543.html" target="_blank" rel="sponsored noopener noreferrer" className="text-teal-900 underline hover:text-teal-700">
                      名古屋マリオットアソシアホテル ↗（PR）
                    </a>
                  </h4>
                  <p className="text-xs font-bold text-amber-700">★4.63（口コミ5,032件）／ ¥16,500〜</p>
                </div>
                <div className="bg-white border border-stone-200 rounded-xl p-4 space-y-1">
                  <h4 className="font-bold text-sm text-stone-900">
                    <a href="https://hb.afl.rakuten.co.jp/hgc/54d2a438.4bc4abc2.54d2a439.aa1be583/?pc=https%3A%2F%2Ftravel.rakuten.co.jp%2FHOTEL%2F158556%2F158556.html" target="_blank" rel="sponsored noopener noreferrer" className="text-teal-900 underline hover:text-teal-700">
                      名古屋ＪＲゲートタワーホテル ↗（PR）
                    </a>
                  </h4>
                  <p className="text-xs font-bold text-amber-700">★4.48（口コミ1,381件）／ ¥12,370〜</p>
                </div>
                <div className="bg-white border border-stone-200 rounded-xl p-4 space-y-1">
                  <h4 className="font-bold text-sm text-stone-900">
                    <a href="https://hb.afl.rakuten.co.jp/hgc/54d2a438.4bc4abc2.54d2a439.aa1be583/?pc=https%3A%2F%2Ftravel.rakuten.co.jp%2FHOTEL%2F1410%2F1410.html" target="_blank" rel="sponsored noopener noreferrer" className="text-teal-900 underline hover:text-teal-700">
                      ヒルトン名古屋 ↗（PR）
                    </a>
                  </h4>
                  <p className="text-xs font-bold text-amber-700">★4.42（口コミ1,944件）／ ¥10,706〜</p>
                </div>
              </div>
            </div>

            {/* 7. 周辺スポット一覧 */}
            <div id="nagoya-spots" className="space-y-3">
              <h3 className="text-lg font-black text-emerald-950 border-b border-stone-200 pb-2">
                7. 周辺スポット一覧
              </h3>
              <ul className="grid grid-cols-1 md:grid-cols-3 gap-2.5 text-xs">
                <li className="bg-white border border-stone-200 rounded-xl p-3 space-y-1">
                  <p className="font-bold text-stone-900">名古屋駅</p>
                  <p className="text-stone-600">新幹線・私鉄・地下鉄が集まる東海地方の拠点駅。</p>
                  <a href="https://www.google.com/maps/search/?api=1&query=%E5%90%8D%E5%8F%A4%E5%B1%8B%E9%A7%85+%E5%90%8D%E5%8F%A4%E5%B1%8B%E5%B8%82" target="_blank" rel="noopener noreferrer" className="text-teal-800 underline font-semibold">Googleマップ ↗</a>
                </li>
                <li className="bg-white border border-stone-200 rounded-xl p-3 space-y-1">
                  <p className="font-bold text-stone-900">名古屋城・本丸御殿</p>
                  <p className="text-stone-600">金の鯱鉾と復元された豪華絢爛な本丸御殿が見どころ。</p>
                  <a href="https://www.google.com/maps/search/?api=1&query=%E5%90%8D%E5%8F%A4%E5%B1%8B%E5%9F%8E+%E5%90%8D%E5%8F%A4%E5%B1%8B%E5%B8%82" target="_blank" rel="noopener noreferrer" className="text-teal-800 underline font-semibold">Googleマップ ↗</a>
                </li>
                <li className="bg-white border border-stone-200 rounded-xl p-3 space-y-1">
                  <p className="font-bold text-stone-900">熱田神宮</p>
                  <p className="text-stone-600">三種の神器のひとつ草薙神剣を祀る由緒ある神社。</p>
                  <a href="https://www.google.com/maps/search/?api=1&query=%E7%86%B1%E7%94%B0%E7%A5%9E%E5%AE%AE+%E5%90%8D%E5%8F%A4%E5%B1%8B%E5%B8%82" target="_blank" rel="noopener noreferrer" className="text-teal-800 underline font-semibold">Googleマップ ↗</a>
                </li>
                <li className="bg-white border border-stone-200 rounded-xl p-3 space-y-1">
                  <p className="font-bold text-stone-900">大須商店街</p>
                  <p className="text-stone-600">食べ歩き・古着・サブカルチャーが混在する商店街。</p>
                  <a href="https://www.google.com/maps/search/?api=1&query=%E5%A4%A7%E9%A0%88%E5%95%86%E5%BA%97%E8%A1%97+%E5%90%8D%E5%8F%A4%E5%B1%8B%E5%B8%82" target="_blank" rel="noopener noreferrer" className="text-teal-800 underline font-semibold">Googleマップ ↗</a>
                </li>
                <li className="bg-white border border-stone-200 rounded-xl p-3 space-y-1">
                  <p className="font-bold text-stone-900">栄・オアシス21と中部電力 MIRAI TOWER</p>
                  <p className="text-stone-600">水の宇宙船とテレビ塔の夜景が楽しめる栄のランドマーク。</p>
                  <a href="https://www.google.com/maps/search/?api=1&query=%E3%82%AA%E3%82%A2%E3%82%B7%E3%82%B921+%E5%90%8D%E5%8F%A4%E5%B1%8B%E5%B8%82" target="_blank" rel="noopener noreferrer" className="text-teal-800 underline font-semibold">Googleマップ ↗</a>
                </li>
                <li className="bg-white border border-stone-200 rounded-xl p-3 space-y-1">
                  <p className="font-bold text-stone-900">トヨタ産業技術記念館（見応え十分の穴場博物館スポット）</p>
                  <p className="text-stone-600">繊維機械と自動車のものづくりの歴史を学べる博物館。</p>
                  <a href="https://www.google.com/maps/search/?api=1&query=%E3%83%88%E3%83%A8%E3%82%BF%E7%94%A3%E6%A5%AD%E6%8A%80%E8%A1%93%E8%A8%98%E5%BF%B5%E9%A4%A8+%E5%90%8D%E5%8F%A4%E5%B1%8B%E5%B8%82" target="_blank" rel="noopener noreferrer" className="text-teal-800 underline font-semibold">Googleマップ ↗</a>
                </li>
                <li className="bg-white border border-stone-200 rounded-xl p-3 space-y-1">
                  <p className="font-bold text-stone-900">名古屋港水族館</p>
                  <p className="text-stone-600">シャチやイルカのパフォーマンスが人気の大型水族館。</p>
                  <a href="https://www.google.com/maps/search/?api=1&query=%E5%90%8D%E5%8F%A4%E5%B1%8B%E6%B8%AF%E6%B0%B4%E6%97%8F%E9%A4%A8+%E5%90%8D%E5%8F%A4%E5%B1%8B%E5%B8%82" target="_blank" rel="noopener noreferrer" className="text-teal-800 underline font-semibold">Googleマップ ↗</a>
                </li>
              </ul>
            </div>

            {/* 8. 移動の選択肢ブロック */}
            <div id="nagoya-transport" className="bg-white border border-stone-200 rounded-xl p-4 space-y-2">
              <h3 className="text-base font-black text-emerald-950">
                8. 移動の選択肢
              </h3>
              <p className="text-xs text-stone-700 leading-relaxed">
                市内は名古屋駅を拠点に<strong>地下鉄と徒歩で完結</strong>します（名古屋城・大須・栄・熱田神宮は全て地下鉄圏内）。一方、知多半島（南知多温泉など）へ足を延ばす日帰りドライブには車が便利です。
              </p>
              <p className="text-xs">
                <a
                  href="https://hb.afl.rakuten.co.jp/hgc/54d2a438.4bc4abc2.54d2a439.aa1be583/?pc=https%3A%2F%2Ftravel.rakuten.co.jp%2Fcars%2Fcoupon%2F%3Fscid%3Dwi_trv_CouponTOP_cars_coupon"
                  target="_blank"
                  rel="sponsored noopener noreferrer"
                  className="text-amber-800 underline font-bold"
                >
                  楽天トラベル レンタカー割引クーポンを見る ↗（PR）
                </a>
              </p>
            </div>

            <p className="text-[11px] text-stone-500 border-t border-stone-200 pt-3">
              ※情報の確認日：2026年12月9日。価格・営業時間は変更される場合があります。最新の営業時間はGoogleマップでご確認ください。
            </p>
          </div>
        </section>
      )}

      {/* 2. ☕ オススメ絶景＆レトロカフェ・スイーツ特集セクション */}
      ,{prefInfo.cafes && prefInfo.cafes.length > 0 && (
        <section id="cafes" className="scroll-mt-24 bg-gradient-to-br from-amber-50/60 via-amber-100/30 to-orange-50/40 border border-amber-300/40 rounded-3xl p-6 md:p-10 space-y-6 shadow-sm">
          <div className="space-y-2 border-b border-amber-300/40 pb-4">
            <span className="text-[10px] font-extrabold text-amber-800 bg-amber-200/60 px-3 py-0.5 rounded-full uppercase tracking-widest inline-block">
              SPECIAL CAFE SELECTION
            </span>
            <h2 className="text-2xl md:text-3xl font-black font-journal-serif text-amber-950 flex items-center gap-2"><span>【{prefInfo.name}】絶景＆レトロ！旅先で絶対訪れたいおすすめカフェ・スイーツ特集</span></h2>
            <p className="text-xs text-amber-900/80 leading-relaxed font-medium">
              町家をリノベーションした風情ある和カフェから、絶景のロケーションを臨むテラスカフェまで、旅行の途中でほっと一息つける名店をご紹介。
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {prefInfo.cafes.map((cafe, i) => (
              <div key={i} className="bg-white p-6 rounded-2xl border border-amber-300/30 shadow-sm space-y-3 flex flex-col justify-between">
                <div className="space-y-2">
                  <span className="text-[9px] font-extrabold text-amber-800 bg-amber-50 border border-amber-200 px-2.5 py-0.5 rounded-full">
                    {cafe.type}
                  </span>
                  <h3 className="text-base font-bold font-journal-serif text-amber-950">{cafe.name}</h3>
                  <p className="text-xs text-emerald-950/80 leading-relaxed font-medium">
                    {cafe.description}
                  </p>
                </div>
                <div className="pt-3 border-t border-amber-100 text-xs font-bold text-amber-900 flex items-center justify-between">
                  <span className="text-[10px] text-amber-700 font-extrabold">おすすめ看板メニュー:</span>
                  <span className="text-amber-950 font-black">{cafe.recommend}</span>
                </div>
              </div>
            ))}
          </div>

          <div className="pt-2 text-center">
            <Link
              href={`/prefectures/${prefInfo.slug}/cafes/`}
              className="inline-flex items-center gap-2 text-xs font-bold text-amber-950 bg-white hover:bg-amber-100 border border-amber-400/40 px-6 py-2.5 rounded-full transition shadow-sm cursor-pointer"
            >
              <span>☕</span>
              <span>【2026年最新】{prefInfo.name}のおすすめカフェ・スイーツ比較ランキングを見る</span>
              <span>→</span>
            </Link>
          </div>
        </section>
      )}

      {prefInfo.slug === "iwate" && (<section className="bg-white border border-emerald-950/10 rounded-3xl p-6 md:p-10 space-y-4 shadow-sm"><h2 className="text-2xl md:text-3xl font-black font-journal-serif text-emerald-950">岩手県の名産</h2><p className="text-sm text-stone-700 leading-relaxed">岩手県の名産といえば、盛岡の三大麺であるわんこそば・盛岡冷麺・じゃじゃ麺がまず挙がります。沿岸部では三陸の海産物、内陸では前沢牛や小岩井農場の乳製品、銘菓では大船渡発祥のかもめの玉子が定番です。県土が広く、盛岡・花巻・平泉・三陸海岸で名産が入れ替わるため、車で回る行程に合わせて買う場所を決めると荷物が増えすぎません。日持ちする名産品や銘菓の比較は、<Link href="/prefectures/iwate/souvenirs/" className="text-teal-800 font-bold underline">岩手県の名産・お土産ランキング</Link>でまとめています。</p></section>)}
        
      ,{/* 3. 🛍️ トレンドお土産＆銘菓・工芸品特集セクション */}
      ,{prefInfo.souvenirs && prefInfo.souvenirs.length > 0 && (
        <section id="souvenirs" className="scroll-mt-24 bg-gradient-to-br from-emerald-50/60 via-teal-100/30 to-emerald-50/40 border border-emerald-300/40 rounded-3xl p-6 md:p-10 space-y-6 shadow-sm">
          <div className="space-y-2 border-b border-emerald-300/40 pb-4">
            <span className="text-[10px] font-extrabold text-emerald-800 bg-emerald-200/60 px-3 py-0.5 rounded-full uppercase tracking-widest inline-block">
              SOUVENIR & GIFTS
            </span>
            <h2 className="text-2xl md:text-3xl font-black font-journal-serif text-emerald-950 flex items-center gap-2"><span></span><span>【{prefInfo.name}】旅の思い出に買いたい！人気お土産・トレンド銘菓＆特産品</span></h2>
            <p className="text-xs text-emerald-900/80 leading-relaxed font-medium">
              定番の伝統銘菓から話題の最新おしゃれ手土産、お取り寄せグルメ、工芸品まで、旅の思い出に選ぶべきおすすめ商品をピックアップ。
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {prefInfo.souvenirs.map((item, i) => (
              <div key={i} className="bg-white p-6 rounded-2xl border border-emerald-300/30 shadow-sm space-y-3">
                <span className="text-[9px] font-extrabold text-emerald-800 bg-emerald-50 border border-emerald-200 px-2.5 py-0.5 rounded-full">
                  {item.category}
                </span>
                <h3 className="text-base font-bold font-journal-serif text-emerald-950">{item.name}</h3>
                <p className="text-xs text-emerald-950/80 leading-relaxed font-medium">
                  {item.description}
                </p>
              </div>
            ))}
          </div>

          <div className="pt-2 text-center">
            <Link
              href={`/prefectures/${prefInfo.slug}/souvenirs/`}
              className="inline-flex items-center gap-2 text-xs font-bold text-emerald-950 bg-white hover:bg-emerald-100 border border-emerald-400/40 px-6 py-2.5 rounded-full transition shadow-sm cursor-pointer"
            >
              <span>🛍️</span>
              <span>【2026年最新】{prefInfo.name}の人気お土産・銘菓比較ランキングを見る</span>
              <span>→</span>
            </Link>
          </div>
        </section>
      )}

      ,{/* 4. 🍶 銘酒・地酒＆地ビール・日本酒特集セクション */}
      ,{prefInfo.sakes && prefInfo.sakes.length > 0 && (
        <section id="sakes" className="scroll-mt-24 bg-gradient-to-br from-indigo-950/90 via-slate-900 to-teal-950 text-white border border-indigo-800/40 rounded-3xl p-6 md:p-10 space-y-6 shadow-xl">
          <div className="space-y-2 border-b border-white/10 pb-4">
            <span className="text-[10px] font-extrabold text-amber-300 bg-amber-500/20 border border-amber-500/30 px-3 py-0.5 rounded-full uppercase tracking-widest inline-block">
              SAKE & BREWERY
            </span>
            <h2 className="text-2xl md:text-3xl font-black font-journal-serif text-white flex items-center gap-2"><span>【{prefInfo.name}】蔵元直伝！今宵味わいたい地酒・日本酒＆名醸蔵特集</span></h2>
            <p className="text-xs text-slate-300 leading-relaxed font-medium">
              名水と伝統の技が生み出す各蔵元至高の日本酒。温泉宿の夕食や旅先の晩酌でぜひ味わいたい銘柄をご紹介。
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {prefInfo.sakes.map((sake, i) => (
              <div key={i} className="bg-white/5 border border-white/10 p-6 rounded-2xl backdrop-blur-md space-y-3 flex flex-col justify-between">
                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="text-[9px] font-bold text-amber-300 bg-amber-500/20 px-2.5 py-0.5 rounded-full">
                      {sake.type}
                    </span>
                    <span className="text-[10px] text-slate-400 font-bold">{sake.brewery}</span>
                  </div>
                  <h3 className="text-lg font-black font-journal-serif text-white">{sake.name}</h3>
                  <p className="text-xs text-slate-300 leading-relaxed font-medium">
                    {sake.description}
                  </p>
                </div>
              </div>
            ))}
          </div>

          <div className="pt-2 text-center">
            <Link
              href={`/prefectures/${prefInfo.slug}/sakes/`}
              className="inline-flex items-center gap-2 text-xs font-bold text-white bg-white/10 hover:bg-white/20 border border-white/30 px-6 py-2.5 rounded-full transition shadow-sm cursor-pointer"
            >
              <span>🍶</span>
              <span>【2026年最新】{prefInfo.name}の銘酒・地酒・日本酒比較ランキングを見る</span>
              <span>→</span>
            </Link>
          </div>
        </section>
      )}

      ,{/* 5. 旅のプロが厳選！よくある質問 (FAQ) */}
      ,{faqList.length > 0 && (
        <section className="bg-white border border-emerald-950/10 rounded-3xl p-6 md:p-10 shadow-sm space-y-6">
          <div className="space-y-2 border-b border-emerald-950/10 pb-4">
            <h2 className="text-xl md:text-2xl font-black font-journal-serif text-emerald-950 flex items-center gap-2"><span>{prefInfo.name}旅行のプロに聞く！よくある質問（FAQ）</span></h2>
            <p className="text-xs text-emerald-950/60 leading-relaxed font-medium">
              これから{prefInfo.name}への旅行を計画されている方から多く寄せられる質問に、旅行雑誌の編集部がお答えします。
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {faqList.map((faq: any, idx: number) => (
              <div key={idx} className="p-4 rounded-xl bg-teal-50/40 border border-teal-900/10 space-y-2">
                <h4 className="text-sm font-bold text-teal-950 flex items-start gap-2"><span className="text-teal-800 font-extrabold">Q.</span><span>{faq.q}</span></h4>
                <p className="text-xs text-emerald-950/80 leading-relaxed pl-6">
                  {faq.a}
                </p>
              </div>
            ))}
          </div>
        </section>
      )}

      ,{/* 🔍 次にユーザーが検索する疑問＆先回りガイド */}
      ,{(() => {
        const prefCities = getCitiesByPrefectures(prefInfo.slug);
        const prefSpots = SPOTS_DATA.filter(s => s.prefSlug === prefInfo.slug);
        const recommendedHubs = getRecommendedFeatureHubs({
          prefSlug: prefInfo.slug,
          keywords: [prefInfo.name, ...prefInfo.subAreas.map(s => s.areaName)],
          limit: 3
        });

        const nextQuestions: NextQuestionItem[] = [];

        if (prefCities.length > 0) {
          const firstCity = prefCities[0];
          nextQuestions.push({
            question: `【${firstCity.cityName}】おすすめ観光名所や名物グルメはどこ？`,
            badge: "人気市町村ガイド",
            answerSnippet: `${firstCity.cityName}の必見スポット（${firstCity.highlights.slice(0, 3).join('・')}）や、${firstCity.gourmet.slice(0, 2).join('・')}などの名物料理ガイド。`,
            linkText: `【${firstCity.cityName}】観光＆名物料理ガイドを見る`,
            href: `/prefectures/${prefInfo.slug}/${firstCity.citySlug}/`
          });
        }

        if (prefSpots.length > 0) {
          const firstSpot = prefSpots[0];
          nextQuestions.push({
            question: `【${firstSpot.name}】見どころ・アクセス・近くの宿は？`,
            badge: "有名観光地スポット解説",
            answerSnippet: `${firstSpot.subtitle}。${firstSpot.highlights.slice(0, 2).join('／')}`,
            linkText: `【${firstSpot.name}】徹底解説＆近くの宿を見る`,
            href: `/spots/${firstSpot.slug}/`
          });
        }

        if (allPrefPosts.length > 0) {
          const topHotel = allPrefPosts[0];
          nextQuestions.push({
            question: `【${prefInfo.name}】評価の高いおすすめ人気ホテル・温泉旅館は？`,
            badge: "厳選宿泊施設ルポ",
            answerSnippet: `「${topHotel.hotel_name}」をはじめ、${prefInfo.name}の極上ステイを叶える宿泊ルポ記事を公開中。`,
            linkText: `【${topHotel.hotel_name}】宿泊ルポ記事を見る`,
            href: `/posts/${topHotel.id}/`
          });
        }

        for (const hub of recommendedHubs) {
          nextQuestions.push({
            question: `【${hub.theme}】${prefInfo.name}旅行におすすめの目的別特集は？`,
            badge: "旅の目的・テーマ特集",
            answerSnippet: hub.description,
            linkText: `${hub.shortTitle}を見る`,
            href: `/${hub.slug}/`
          });
        }

        return (
          <NextSearchQuestions
            title={`「${prefInfo.name} 観光」を調べた人が次に検索している疑問＆先回りガイド`}
            subtitle={`${prefInfo.name}への旅行をより具体的にイメージできるよう、人気の市町村ガイド、有名観光地、おすすめホテル、旅行テーマ特集を先回り提示します。`}
            items={nextQuestions}
          />
        );
      })()}

      ,{/* 🚌 交通アクセス・高速バス・新幹線 比較＆1泊2日モデルコース */}
      ,{(() => {
        const transitGuides = getTransitGuidesForPrefecture(prefInfo.slug, 4);
        if (transitGuides.length === 0) return null;

        return (
          <section className="bg-gradient-to-br from-slate-900 via-sky-950 to-indigo-950 text-white rounded-3xl p-6 md:p-10 shadow-xl border border-white/10 space-y-6">
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/10 pb-4">
              <div>
                <div className="flex items-center gap-2">
                  <span className="text-[10px] md:text-xs font-black tracking-widest bg-cyan-400 text-slate-950 px-3 py-0.5 rounded-full uppercase">
                    TRANSIT & SMART TRAVEL
                  </span>
                  <span className="text-xs text-cyan-200 font-bold">
                    交通費を浮かせて贅沢旅
                  </span>
                </div>
                <h3 className="text-xl md:text-2xl font-black font-journal-serif text-white mt-1">【{prefInfo.name}発着】安く行く方法・新幹線 vs 高速バス徹底比較ガイド</h3>
              </div>
            </div>

            <p className="text-xs md:text-sm text-cyan-100/90 leading-relaxed">
              「新幹線と高速バス、どっちで行くのが正解？」「移動費を浮かせた分でいい宿に泊まりたい！」そんな旅行者のための交通比較＆1泊2日満喫モデルコース特集です。
            </p>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {transitGuides.map((guide) => (
                <Link
                  key={guide.slug}
                  href={`/${guide.slug}/`}
                  className="group block p-5 rounded-2xl bg-white/5 hover:bg-white/10 border border-white/10 hover:border-cyan-400/50 transition duration-200 space-y-2.5"
                >
                  <div className="flex items-center justify-between text-[11px]">
                    <span className="font-extrabold text-cyan-300 bg-cyan-950/80 px-2.5 py-0.5 rounded border border-cyan-800">
                      📍 {guide.fromTo}
                    </span>
                    <span className="text-[10px] font-bold text-amber-300">
                      {guide.priceNote}
                    </span>
                  </div>
                  <h4 className="text-sm font-black text-white group-hover:text-cyan-200 transition font-journal-serif">{guide.title}</h4>
                  <p className="text-xs text-slate-300 leading-relaxed font-medium">
                    {guide.description}
                  </p>
                  <div className="text-[11px] font-bold text-cyan-400 group-hover:translate-x-1 transition flex items-center gap-1 pt-1">
                    <span>徹底比較＆モデルコースを見る</span>
                    <span>→</span>
                  </div>
                </Link>
              ))}
            </div>
          </section>
        );
      })()}

      ,{/* 🏨 【全件完全インデックス】この都道府県の宿泊ルポ・特集記事一覧（孤立ページ完全解消） */}
      ,{(() => {
        const cleanPref = prefInfo.name.replace(/(県|府|東京都)$/, "");
        const prefPosts = allPosts
          .filter(p => p.prefecture === prefInfo.name || p.prefecture.includes(cleanPref))
          .sort((a, b) => Number(b.rating || 0) - Number(a.rating || 0))
          .slice(0, 60);
        if (prefPosts.length === 0) return null;

        // 全国キラー記事（全県共通の最重要トラフィックハブ）
        const nationalKillerGuides = allPosts.filter(p => 
          p.id === 'japan-onsen-ranking-best-hotels-guide' ||
          p.id === 'all-inclusive-onsen-resort-ranking-japan-hotels-guide' ||
          p.id === 'sauna-resort-hotels-ranking-japan-guide' ||
          p.id === 'japan-private-open-air-bath-onsen-hotels-ranking-guide' ||
          p.id === 'japan-infinity-sky-onsen-hotels-ranking-best-guide' ||
          p.id === 'newyear-hatsumode-sunrise-ryokan-ranking-japan-hotels-guide' ||
          p.id === 'furusato-tax-luxury-ryokan-ranking-japan-hotels-guide' ||
          p.id === 'winter-snow-onsen-roten-ranking-japan-hotels-guide' ||
          p.id === 'winter-crab-onsen-hotels-ranking-matuba-echizen-guide'
        );

        // 都道府県別の特化キラー記事（有名なもの・観光名所＆温泉ランキングなど）
        const prefFeaturePosts = prefPosts.filter(p => 
          p.id.includes('famous-things') || 
          p.id.includes('onsen-ranking') || 
          p.id.includes('guide') ||
          p.is_special_feature
        );

        // エリア別・個別ホテル宿泊ルポ記事
        const hotelReportPosts = prefPosts.filter(p => !prefFeaturePosts.some(fp => fp.id === p.id));

        return (
          <section className="scroll-mt-24 space-y-8 bg-white border border-emerald-950/10 rounded-3xl p-6 md:p-10 shadow-sm">
            {/* ハブヘッダー */}
            <div className="border-b border-emerald-950/10 pb-5 flex flex-wrap items-center justify-between gap-3">
              <div>
                <span className="text-[10px] font-extrabold text-teal-800 bg-teal-50 border border-teal-200 px-3.5 py-1 rounded-full uppercase tracking-wider">
                  PREFECTURE TRAVEL HUB & DIRECTORY
                </span>
                <h3 className="text-xl md:text-2xl font-black font-journal-serif text-emerald-950 mt-2">【{prefInfo.name}】完全攻略トラベルハブ＆全記事ディレクトリ（全{prefPosts.length}件）</h3>
              </div>
              <span className="text-xs text-stone-500 font-bold bg-stone-100 px-3 py-1.5 rounded-xl border border-stone-200">
                編集部厳選ガイド
              </span>
            </div>

            <p className="text-xs md:text-sm text-stone-700 leading-relaxed font-medium">
              {prefInfo.name}の観光名所、ご当地名物グルメ、お土産、地酒、そして厳選された温泉旅館やリゾートホテルの全記事インデックスです。目的やエリアに合わせて気になるガイド記事をチェックしてください。
            </p>

            {/* ① 都道府県の二大決定版キラー記事（有名なもの＆温泉ランキング） */}
            ,{prefFeaturePosts.length > 0 && (
              <div className="space-y-4">
                <div className="flex items-center gap-2 border-b border-amber-200 pb-2">
                  <span className="text-base font-bold text-amber-950">🌟 【{prefInfo.name}】必読の完全攻略決定版ガイド</span>
                  <span className="text-[10px] bg-amber-500 text-white font-extrabold px-2 py-0.5 rounded-full">人気TOP</span>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {prefFeaturePosts.slice(0, 4).map((post) => (
                    <Link
                      key={post.id}
                      href={`/posts/${post.id}/`}
                      className="group p-4 rounded-2xl bg-gradient-to-br from-amber-50/60 to-stone-50 hover:from-amber-100/60 hover:to-teal-50/60 border border-amber-300/60 hover:border-amber-500/60 shadow-xs hover:shadow-md transition duration-200 flex gap-4 items-center"
                    >
                      <div className="w-20 h-20 shrink-0 rounded-xl overflow-hidden bg-stone-200 shadow-xs">
                        {post.image ? (
                          <img
                            src={post.image}
                            alt={post.title}
                            width={80}
                            height={80}
                            className="w-full h-full object-cover group-hover:scale-105 transition duration-300"
                            loading="lazy"
                          />
                        ) : (
                          <div className="w-full h-full flex items-center justify-center text-stone-400 text-xs">No Pic</div>
                        )}
                      </div>
                      <div className="flex-grow min-w-0 space-y-1.5">
                        <span className="inline-block text-[9px] font-bold text-amber-800 bg-amber-100/80 px-2 py-0.5 rounded-md">
                          特設ガイド
                        </span>
                        <h4 className="text-xs md:text-sm font-bold text-stone-900 group-hover:text-amber-800 transition leading-snug">{post.title}</h4>
                        <div className="flex items-center justify-between text-[10px] text-stone-500 font-medium">
                          <span className="break-words max-w-[140px]">{post.area || post.prefecture}</span>
                          {post.rating && <span className="text-amber-600 font-bold shrink-0">⭐ {post.rating}</span>}
                        </div>
                      </div>
                    </Link>
                  ))}
                </div>
              </div>
            )}

            ,{/* ② 全国横断キラー特集への相互誘導バナー */}
            ,{nationalKillerGuides.length > 0 && (
              <div className="p-5 md:p-6 rounded-2xl bg-gradient-to-r from-stone-900 via-teal-950 to-stone-900 text-white space-y-3 shadow-md">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-amber-400 tracking-wider">🔥 日本全国メガヒットキラー特集</span>
                  <span className="text-[10px] text-stone-400 font-medium">全国ランキングで比較</span>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3 pt-1">
                  {nationalKillerGuides.map((guide) => (
                    <Link
                      key={guide.id}
                      href={`/posts/${guide.id}/`}
                      className="p-3 rounded-xl bg-white/10 hover:bg-white/20 border border-white/10 transition block space-y-1"
                    >
                      <span className="text-[10px] text-teal-300 font-bold block break-words">
                        {guide.categories ? guide.categories[0] : '全国特集'}
                      </span>
                      <p className="text-xs font-bold text-white leading-tight hover:text-amber-300 transition">
                        {guide.title}
                      </p>
                    </Link>
                  ))}
                </div>
              </div>
            )}

            ,{/* ③ 個別ホテル・宿泊ルポ・温泉宿ディレクトリ一覧 */}
            <div className="space-y-4 pt-2">
              <div className="flex items-center justify-between border-b border-stone-200 pb-2">
                <h4 className="text-sm md:text-base font-bold text-stone-900">【{prefInfo.name}】厳選ホテル・旅館宿泊ルポ＆エリア別記事一覧</h4>
                <span className="text-xs text-stone-500 font-medium">
                  {hotelReportPosts.length > 0 ? `${hotelReportPosts.length}件の宿ルポ` : '全記事一覧'}
                </span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3.5">
                {(hotelReportPosts.length > 0 ? hotelReportPosts : prefPosts).map((post) => (
                  <Link
                    key={post.id}
                    href={`/posts/${post.id}/`}
                    className="group p-3 rounded-xl bg-stone-50 hover:bg-teal-50/50 border border-stone-200 hover:border-teal-700/30 transition duration-200 flex gap-3 items-center"
                  >
                    <div className="w-14 h-14 shrink-0 rounded-lg overflow-hidden bg-stone-200">
                      {post.image ? (
                        <img
                          src={post.image}
                          alt={post.hotel_name || post.title}
                          width={56}
                          height={56}
                          className="w-full h-full object-cover group-hover:scale-105 transition"
                          loading="lazy"
                        />
                      ) : (
                        <div className="w-full h-full flex items-center justify-center text-stone-400 text-[10px]">No Pic</div>
                      )}
                    </div>
                    <div className="flex-grow min-w-0 space-y-0.5">
                      <h5 className="text-[11px] font-bold text-stone-900 group-hover:text-teal-800 transition leading-snug">{post.title}</h5>
                      <div className="flex items-center justify-between text-[10px] text-stone-500 font-medium">
                        <span className="break-words max-w-[110px]">{post.area || post.prefecture}</span>
                        {post.price && (
                          <span className="text-red-600 font-bold shrink-0">
                            {typeof post.price === 'number' ? `¥${post.price.toLocaleString()}〜` : post.price}
                          </span>
                        )}
                      </div>
                    </div>
                  </Link>
                ))}
              </div>
            </div>
          </section>
        );
      })()}

      ,{/* 他都道府県への簡単アクセス */}
      <section className="p-8 rounded-3xl bg-teal-50/50 border border-teal-900/10 text-center space-y-4">
        <h3 className="text-lg font-bold font-journal-serif text-emerald-950">全国他の都道府県の見所・絶景カフェ・地酒・近隣宿を探す</h3>
        <p className="text-xs text-emerald-950/70 max-w-xl mx-auto leading-relaxed">
          日本全国47都道府県の網羅的観光ガイドを展開中。次に出かけたい憧れの旅行先を簡単検索。
        </p>
        <div className="flex flex-wrap justify-center gap-4 pt-2">
          <Link
            href="/prefectures/"
            className="px-8 py-3 text-xs font-bold text-white bg-teal-800 hover:bg-teal-700 rounded-xl shadow transition"
          >
            🗾 47都道府県一覧ハブへ戻る
          </Link>
          <Link
            href="/campaigns/"
            className="px-8 py-3 text-xs font-bold text-amber-900 bg-amber-100 hover:bg-amber-200 rounded-xl border border-amber-300 transition"
          >
            🎁 開催中のお得キャンペーンを見る
          </Link>
        </div>
      </section>

      {PREFECTURE_PROPER_NOUN_GUIDES[prefInfo.slug] && (() => {
        const pn = PREFECTURE_PROPER_NOUN_GUIDES[prefInfo.slug];
        return (
          <section className="my-10 p-6 md:p-8 rounded-3xl bg-white border border-stone-200 shadow-sm space-y-6">
            <div>
              <h2 className="text-xl md:text-2xl font-black font-journal-serif text-emerald-950 border-b border-emerald-100 pb-3 mb-4">
                {pn.h2_1}
              </h2>
              <p className="text-sm text-stone-700 leading-relaxed mb-6">{pn.intro}</p>
              <div className="overflow-x-auto border border-stone-200 rounded-xl">
                <table className="w-full text-left border-collapse text-xs md:text-sm">
                  <thead>
                    <tr className="bg-stone-100 border-b border-stone-200 text-stone-700">
                      <th className="p-3 font-bold">宿泊施設名</th>
                      <th className="p-3 font-bold">最安料金目安</th>
                      <th className="p-3 font-bold">口コミ評価・件数</th>
                      <th className="p-3 font-bold">最寄り駅</th>
                    </tr>
                  </thead>
                  <tbody>
                    {pn.hotels.map((h) => (
                      <tr key={h.hotelNo} className="border-b border-stone-100 hover:bg-stone-50/60">
                        <td className="p-3 font-bold text-teal-800">
                          <a href={h.url} target="_blank" rel="sponsored noopener noreferrer" className="underline hover:text-teal-600">
                            {h.hotelName}
                          </a>
                        </td>
                        <td className="p-3 font-bold text-amber-700 whitespace-nowrap">
                          {h.hotelMinCharge ? `¥${h.hotelMinCharge.toLocaleString()}〜` : "プラン参照"}
                        </td>
                        <td className="p-3 text-stone-700 whitespace-nowrap">
                          {h.reviewAverage ? `★${h.reviewAverage} (${h.reviewCount ?? 0}件)` : "集計中"}
                        </td>
                        <td className="p-3 text-stone-600">{h.nearestStation || "公式サイト確認"}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
            <div className="pt-2">
              <h2 className="text-lg md:text-xl font-black font-journal-serif text-emerald-950 mb-3">
                {pn.h2_2}
              </h2>
              <p className="text-sm text-stone-700 leading-relaxed bg-stone-50 p-4 rounded-xl border border-stone-200/70">
                {pn.qa}
              </p>
            </div>
          </section>
        );
      })()}

      <ShareButtons
        url={`https://croud-travel.pages.dev/prefectures/${prefInfo.slug}/`}
        title={`【${prefInfo.name}】観光名所・ご当地グルメ・お土産・厳選温泉宿ガイド`}
      />

      {/* モバイル追従CTA（47都道府県ページでもスマホ予約導線を完全固定） */}
      <FloatingMobileCTA
        affiliateUrl={allPrefPosts[0]?.affiliate_url || "https://hb.afl.rakuten.co.jp/hgc/54d2a438.4bc4abc2.54d2a439.aa1be583/?pc=https%3A%2F%2Fsearch.travel.rakuten.co.jp%2Fds%2Fundated%2Fsearch%3Ff_query%3D%25E9%2583%25BD%25E9%2581%2593%25E5%25BA%259C%25E7%259C%258C%25E3%2581%258C%25E8%25A6%258B%25E3%2581%25A4%25E3%2581%258B%25E3%2582%258A%25E3%2581%25BE%25E3%2581%259B%25E3%2582%2593"}
        hotelName={`${prefInfo.name}の人気名宿・宿泊プラン`}
        isSpecialFeature={true}
      />
      <div className="my-8 max-w-5xl mx-auto px-4 sm:px-6">
        <h2 className="text-xl md:text-2xl font-bold text-stone-900 border-b border-amber-300 pb-2 mb-4 flex items-center gap-2">
          <span>❓</span> 都道府県が見つかりませんの旅行・宿泊先選びで失敗しないためのポイントは？
        </h2>
        <div className="p-4 md:p-5 rounded-2xl bg-amber-50/70 border border-amber-200 text-stone-800 text-sm leading-relaxed">
          <p className="font-bold text-amber-950 mb-1 flex items-center gap-1.5">💡 旅の専門家による結論とアドバイス</p>
          <p>【結論】旅の目的に応じて「温泉の泉質・眺望」「地産地消の旬の味覚」「主要観光地へのアクセスの良さ」を事前に比較し、楽天トラベルの口コミ評価4.0以上の高評価宿を選ぶことが満足度を高める最大の鍵です。</p>
        </div>
      </div>
      <QuestBanner href={`/quest/result/onsen-${prefInfo.slug}/`} title={`${prefInfo.name}の旅を旅宿クエストで診断`} ctaLabel={`⚔️ ${prefInfo.name}の結果を見る`} />
    </div>
  );
}
