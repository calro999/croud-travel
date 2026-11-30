import ShareButtons from "@/app/components/ShareButtons";
import HubRelatedPosts from "@/app/components/HubRelatedPosts";
import { Metadata } from "next";
import Link from "next/link";
import fs from "fs";
import path from "path";

export const metadata: Metadata = {
  alternates: { canonical: "https://croud-travel.pages.dev/winter-snowshoe-frozen-waterfall/" },
  title: '【冬の自然探検】白銀の氷瀑＆スノーシュートレッキング宿 完全ガイド ｜ 日本全国・旅宿クラウド',
  description: '青く輝く巨大氷瀑とパウダースノー！青森・奥入瀬渓流氷瀑ツアー、福島・裏磐梯イエローフォール、栃木・奥日光戦場ヶ原、長野・志賀高原など、初心者でも楽しめる冬のアウトドア体験と名湯宿を徹底解説。',
  keywords: ["冬の自然探検", "白銀の氷瀑", "スノーシュートレッキング宿", "温泉宿", "宿泊予約", "楽天トラベル", "国内旅行"],
  openGraph: {
    title: "【冬の自然探検】白銀の氷瀑＆スノーシュートレッキング宿 完全ガイド ｜ 日本全国・旅宿クラウド",
    description: "青く輝く巨大氷瀑とパウダースノー！青森・奥入瀬渓流氷瀑ツアー、福島・裏磐梯イエローフォール、栃木・奥日光戦場ヶ原、長野・志賀高原など、初心者でも楽しめる冬のアウトドア体験と名湯宿を徹底解説。",
    type: "article",
  },
  twitter: {
    card: "summary_large_image",
    title: "【冬の自然探検】白銀の氷瀑＆スノーシュートレッキング宿 完全ガイド ｜ 日本全国・旅宿クラウド",
    description: "青く輝く巨大氷瀑とパウダースノー！青森・奥入瀬渓流氷瀑ツアー、福島・裏磐梯イエローフォール、栃木・奥日光戦場ヶ原、長野・志賀高原など、初心者でも楽しめる冬のアウトドア体験と名湯宿を徹底解説。",
  }
};

function loadSeasonalHotels() {
  try {
    const filePath = path.join(process.cwd(), "src", "data", "all_seasonal_rakuten_hotels.json");
    if (fs.existsSync(filePath)) {
      const data = JSON.parse(fs.readFileSync(filePath, "utf8"));
      return data["winter-snowshoe-frozen-waterfall"] || {};
    }
  } catch (e) {
    console.error("Failed to load seasonal hotels for winter-snowshoe-frozen-waterfall", e);
  }
  return {};
}

export default function SeasonalFeaturePage() {
  const sections = loadSeasonalHotels();

  const areaGuides = [
  {
    "key": "oirase_ice_fall",
    "title": "1. 青森・奥入瀬渓流（青く凍りつく巨大氷柱と渓流露天風呂リゾート）",
    "timing": "シーズン：1月上旬〜3月上旬（氷瀑の見頃）",
    "desc": "千筋の滝や雲井の滝が巨大な青い氷柱へと姿を変える奥入瀬渓流。ネイチャーガイドと歩く氷瀑スノーシューツアーや夜間のライトアップツアーが人気。星野リゾート奥入瀬渓流ホテルなどで贅沢ステイ。",
    "spots": "奥入瀬渓流（銚子大滝・雲井の滝・阿修羅の流れ）、十和田湖畔、蔦沼、八甲田山",
    "access": "JR八戸駅・青森駅より無料送迎バス（星野リゾート等）またはJRバス。",
    "tip": "ホテルの「氷瀑の湯（露天風呂に本物の氷瀑を再現）」に浸かりながらの入浴は一生に一度の体験です。"
  },
  {
    "key": "bandai_yellow_fall",
    "title": "2. 福島・裏磐梯＆磐梯山（幻の黄金氷瀑「イエローフォール」スノーシュートレッキング）",
    "timing": "シーズン：1月下旬〜2月下旬（厳冬期限定の奇観）",
    "desc": "磐梯山の火口壁に現れる、硫黄分を含んだ巨大な黄色い氷瀑「イエローフォール」。裏磐梯スキー場からリフトとスノーシューで目指す絶景アドベンチャー。裏磐梯高原温泉の白濁湯でリフレッシュ。",
    "spots": "磐梯山火口イエローフォール、五色沼湖沼群（雪景色）、裏磐梯スキー場、桧原湖（ワカサギ釣り）",
    "access": "JR磐越西線「猪苗代駅」より路線バス・送迎バス約30分。磐越道猪苗代磐梯高原IC約25分。",
    "tip": "ガイド付きスノーシューツアーに参加すると、安全に火口原の絶景ポイントまで案内してもらえます。"
  },
  {
    "key": "senjogahara_snowshoe",
    "title": "3. 栃木・奥日光戦場ヶ原＆小田代原（白銀の湿原クロスカントリー＆日光湯元温泉）",
    "timing": "シーズン：12月下旬〜3月上旬",
    "desc": "標高1,400m、一面の銀世界となった戦場ヶ原や小田代原の貴婦人（白樺の木）。平坦な木道や雪原をスノーシューで歩き、野生のシカや野鳥を観察。日光湯元温泉の濃厚な乳白色硫黄泉で温まります。",
    "spots": "戦場ヶ原、小田代原、庵滝（いおりのたき・青い氷瀑）、湯滝、日光湯元温泉",
    "access": "東武日光駅・JR日光駅より東武バス「湯元温泉行き」で約60〜70分。",
    "tip": "冬期限定で出現する奥日光の秘瀑「庵滝（いおり滝）」の巨大氷柱群ツアーが近年大注目を集めています。"
  },
  {
    "key": "shigakogen_snowshoe",
    "title": "4. 長野・志賀高原＆地獄谷（白樺原生林のパウダースノーとスノーモンキー）",
    "timing": "シーズン：12月中旬〜4月上旬",
    "desc": "上信越高原国立公園の広大な原生林。パウダースノーを踏みしめて原生林を歩くスノーシューツアーや、温泉に入る野生のニホンザル（スノーモンキー）で世界的に有名な地獄谷野猿公苑を巡る冬旅。",
    "spots": "地獄谷野猿公苑、志賀高原大沼池、一の瀬・焼額山、湯田中渋温泉郷",
    "access": "北陸新幹線「長野駅」より急行バス「志賀高原線」で約70分。",
    "tip": "スノーシューの後は、麓の渋温泉で厄除九湯めぐりや名物温泉まんじゅうを楽しむのが王道ルートです。"
  }
];


  const jsonLdArticle = {
    "@context": "https://schema.org",
    "@type": "Article",
    "headline": "【冬の自然探検】白銀の氷瀑＆スノーシュートレッキング宿 完全ガイド ｜ 日本全国・旅宿クラウド",
    "description": "青く輝く巨大氷瀑とパウダースノー！青森・奥入瀬渓流氷瀑ツアー、福島・裏磐梯イエローフォール、栃木・奥日光戦場ヶ原、長野・志賀高原など、初心者でも楽しめる冬のアウトドア体験と名湯宿を徹底解説。",
    "url": "https://croud-travel.pages.dev/winter-snowshoe-frozen-waterfall/",
    "publisher": {
      "@type": "Organization",
      "name": "日本全国・旅宿クラウド",
      "logo": { "@type": "ImageObject", "url": "https://croud-travel.pages.dev/icon.png" }
    }
  };
  const jsonLdBreadcrumb = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    "itemListElement": [
      { "@type": "ListItem", "position": 1, "name": "ホーム", "item": "https://croud-travel.pages.dev" },
      { "@type": "ListItem", "position": 2, "name": "【冬の自然探検】白銀の氷瀑＆スノーシュートレッキング宿 完全ガイド ｜ 日本全国・旅宿クラウド", "item": "https://croud-travel.pages.dev/winter-snowshoe-frozen-waterfall/" }
    ]
  };

  return (
    <div className="space-y-12 max-w-5xl mx-auto pb-16">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLdArticle) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLdBreadcrumb) }} />
      {/* ヒーローセクション */}
      <div className="relative rounded-3xl overflow-hidden bg-gradient-to-r from-stone-900 via-rose-950 to-amber-950 text-white p-8 md:p-14 shadow-xl border border-white/10">
        <div className="max-w-3xl space-y-4">
          <span className="text-[10px] md:text-xs font-black tracking-widest bg-amber-400 text-stone-950 px-3.5 py-1 rounded-full uppercase inline-block">
            SNOWSHOE & FROZEN WATERFALL
          </span>
          <h1 className="text-3xl md:text-5xl font-black font-journal-serif tracking-tight leading-tight text-white">「冬の自然探検」白銀の氷瀑＆スノーシュートレッキング宿 厳選ガイド</h1>
        <div className="my-2 flex items-center justify-center gap-2">
          <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded text-[11px] font-bold bg-stone-800 text-amber-400 border border-amber-500/30">
            <span>PR</span>
            <span>※本記事にはプロモーション（広告）が含まれています。</span>
          </span>
          <span className="text-xs text-stone-400 ml-2">最終更新日: 2026年11月30日</span>
        </div>
          <p className="text-xs md:text-sm text-amber-100/90 leading-relaxed">
            時が止まったかのように凍りつく巨大な滝「氷瀑（ひょうばく）」。スノーシューを履いて白銀の森を踏みしめ、大自然の神秘に出逢う感動のアクティビティ。探検の後は源泉かけ流しの温泉で体を温める極上の冬旅へ。
          </p>
        </div>
      </div>
      <div className="max-w-5xl mx-auto px-4 sm:px-6 my-6">
        <ShareButtons title={"【冬の自然探検】白銀の氷瀑＆スノーシュートレッキング宿 完全ガイド"} url={"https://croud-travel.pages.dev/winter-snowshoe-frozen-waterfall/"} />
      </div>

      {/* エリア別徹底ガイド＆おすすめ宿 */}
      <div className="space-y-16">
        {areaGuides.map((guide) => {
          const sectionData = sections[guide.key];
          const hotels = sectionData?.hotels || [];

          return (
            <section
              key={guide.key}
              id={guide.key}
              className="bg-white border border-emerald-950/10 rounded-3xl p-6 md:p-10 shadow-sm space-y-8"
            >
              {/* エリア見出し */}
              <div className="space-y-3 border-b border-emerald-950/10 pb-5">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="text-[10px] font-extrabold text-amber-700 bg-amber-50 border border-amber-200 px-3 py-0.5 rounded-full uppercase">
                    ✨ {guide.timing}
                  </span>
                </div>
                <h2 className="text-2xl md:text-3xl font-black font-journal-serif text-emerald-950">{guide.title}</h2>
                <p className="text-xs md:text-sm text-emerald-950/80 leading-relaxed font-medium">
                  {guide.desc}
                </p>
              </div>

              {/* 観光・アクセス・滞在ポイント */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs">
                <div className="p-4 rounded-2xl bg-amber-50/50 border border-amber-200 space-y-1.5">
                  <span className="font-bold text-amber-950 block text-[11px]">📍 おすすめ見どころ・スポット</span>
                  <p className="text-stone-700 leading-relaxed">{guide.spots}</p>
                </div>
                <div className="p-4 rounded-2xl bg-teal-50/50 border border-teal-200 space-y-1.5">
                  <span className="font-bold text-teal-950 block text-[11px]">🚅 アクセス＆移動目安</span>
                  <p className="text-stone-700 leading-relaxed">{guide.access}</p>
                </div>
                <div className="p-4 rounded-2xl bg-rose-50/50 border border-rose-200 space-y-1.5">
                  <span className="font-bold text-rose-950 block text-[11px]">💡 満足度を高める滞在のコツ</span>
                  <p className="text-stone-700 leading-relaxed">{guide.tip}</p>
                </div>
              </div>

              {/* 🏨 厳選宿カード */}
              <div className="space-y-4 pt-4 border-t border-emerald-950/10">
                <div className="flex items-center justify-between">
                  <div>
                    <h3 className="text-base font-bold font-journal-serif text-emerald-950 flex items-center gap-2"><span>{guide.title}周辺のおすすめ厳選宿</span></h3>
                  </div>
                  <span className="text-xs font-bold text-teal-800 bg-teal-50 border border-teal-200 px-3 py-1 rounded-full">
                    厳選宿
                  </span>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
                  {hotels.map((hotel: any) => (
                    <article
                      key={hotel.hotelNo}
                      className="flex flex-col justify-between border border-emerald-950/10 bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-md transition duration-200"
                    >
                      <div>
                        <div className="aspect-video relative overflow-hidden bg-emerald-50 border-b border-emerald-950/5">
                          {hotel.hotelImageUrl ? (
                            <img
                              src={hotel.hotelImageUrl}
                              alt={hotel.hotelName}
                              className="w-full h-full object-cover"
                              loading="eager" fetchPriority="high"
                            />
                          ) : (
                            <div className="w-full h-full flex items-center justify-center text-emerald-950/30 text-xs font-bold">
                              {hotel.hotelName}
                            </div>
                          )}
                          ,{hotel.hotelMinCharge > 0 && (
                            <span className="absolute bottom-2 right-2 text-[9px] font-black bg-slate-900/90 text-amber-300 px-2 py-0.5 rounded">
                              ¥{Number(hotel.hotelMinCharge).toLocaleString()}〜
                            </span>
                          )}
                        </div>

                        <div className="p-4 space-y-2">
                          {hotel.reviewAverage > 0 && (
                            <div className="flex items-center justify-between text-[9px] font-bold text-amber-600">
                              <span>⭐ {hotel.reviewAverage}点（{hotel.reviewCount}件）</span>
                            </div>
                          )}
                          <h4 className="text-xs md:text-sm font-black font-journal-serif text-emerald-950">{hotel.hotelName}</h4>
                          {hotel.hotelSpecial && (
                            <p className="text-[11px] text-emerald-950/70 font-medium">
                              {hotel.hotelSpecial}
                            </p>
                          )}
                        </div>
                      </div>

                      <div className="p-4 pt-0">
                        <a
                          href={hotel.affiliateUrl}
                          target="_blank"
                          rel="sponsored noopener noreferrer"
                          className="block w-full text-center py-2.5 text-xs font-black text-white bg-gradient-to-r from-amber-600 to-amber-700 hover:from-amber-500 hover:to-amber-600 rounded-xl shadow transition"
                        >
                          ✈️ 楽天トラベルで宿泊プラン・空室を見る
                        </a>
                      </div>
                    </article>
                  ))}
                </div>
              </div>
            </section>
          );
        })}
      </div>

      {/* 47都道府県トップへのリンク */}
      <div className="text-center pt-8">
        <Link
          href="/prefectures/"
          className="inline-flex items-center gap-2 text-xs font-bold text-emerald-950 bg-white hover:bg-emerald-50 border border-emerald-950/20 px-8 py-3.5 rounded-2xl transition shadow-sm"
        >
          <span>🗾</span>
          <span>全国47都道府県の観光＆宿泊ガイド一覧へ</span>
          <span>→</span>
        </Link>
      </div>
    
      <div className="max-w-5xl mx-auto px-4 sm:px-6 my-8">
        <ShareButtons title={"【冬の自然探検】白銀の氷瀑＆スノーシュートレッキング宿 完全ガイド"} url={"https://croud-travel.pages.dev/winter-snowshoe-frozen-waterfall/"} />
      </div>
      
      <div className="my-8 max-w-5xl mx-auto px-4 sm:px-6">
        <h2 className="text-xl md:text-2xl font-bold text-stone-900 border-b border-amber-300 pb-2 mb-4 flex items-center gap-2">
          <span>❓</span> 本特集の旅行・宿泊先選びで失敗しないためのポイントは？
        </h2>
        <div className="p-4 md:p-5 rounded-2xl bg-amber-50/70 border border-amber-200 text-stone-800 text-sm leading-relaxed">
          <p className="font-bold text-amber-950 mb-1 flex items-center gap-1.5">💡 旅の専門家による結論とアドバイス</p>
          <p>【結論】旅の目的に応じて「温泉の泉質・眺望」「地産地消の旬の味覚」「主要観光地へのアクセスの良さ」を事前に比較し、楽天トラベルの口コミ評価4.0以上の高評価宿を選ぶことが満足度を高める最大の鍵です。</p>
        </div>
      </div>
      <HubRelatedPosts currentSlug="winter-snowshoe-frozen-waterfall" />
</div>
  );
}
