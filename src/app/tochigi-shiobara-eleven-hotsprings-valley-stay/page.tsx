import ShareButtons from "@/app/components/ShareButtons";
import HubRelatedPosts from "@/app/components/HubRelatedPosts";
import { Metadata } from "next";
import Link from "next/link";
import fs from "fs";
import path from "path";

export const metadata: Metadata = {
  alternates: { canonical: "https://croud-travel.pages.dev/tochigi-shiobara-eleven-hotsprings-valley-stay/" },
  title: "栃木・那須塩原：塩原十一湯・もみじ谷大吊橋＆箒川渓谷露天宿 厳選ガイド",
  description: "1200年の歴史を誇る開湯伝説と七色の名湯「塩原十一湯」、箒川渓谷美と「もみじ谷大吊橋」、名物スープ入り焼きそばを巡る那須塩原特化ガイド。渓流沿い露天風呂や源泉かけ流し宿を厳選。",
  keywords: ["栃木", "那須塩原", "塩原十一湯", "もみじ谷大吊橋", "箒川渓谷露天宿", "温泉宿", "宿泊予約"],
  openGraph: {
    title: "栃木・那須塩原：塩原十一湯・もみじ谷大吊橋＆箒川渓谷露天宿 厳選ガイド",
    description: "1200年の歴史を誇る開湯伝説と七色の名湯「塩原十一湯」、箒川渓谷美と「もみじ谷大吊橋」、名物スープ入り焼きそばを巡る那須塩原特化ガイド。渓流沿い露天風呂や源泉かけ流し宿を厳選。",
    type: "article",
  },
  twitter: {
    card: "summary_large_image",
    title: "栃木・那須塩原：塩原十一湯・もみじ谷大吊橋＆箒川渓谷露天宿 厳選ガイド",
    description: "1200年の歴史を誇る開湯伝説と七色の名湯「塩原十一湯」、箒川渓谷美と「もみじ谷大吊橋」、名物スープ入り焼きそばを巡る那須塩原特化ガイド。渓流沿い露天風呂や源泉かけ流し宿を厳選。",
  }
};

function loadSeasonalHotels() {
  try {
    const filePath = path.join(process.cwd(), "src", "data", "all_seasonal_rakuten_hotels.json");
    if (fs.existsSync(filePath)) {
      const data = JSON.parse(fs.readFileSync(filePath, "utf8"));
      return data["tochigi-shiobara-eleven-hotsprings-valley-stay"] || {};
    }
  } catch (e) {
    console.error("Failed to load hotels for tochigi-shiobara-eleven-hotsprings-valley-stay", e);
  }
  return {};
}

export default function MicroTouristHubPage() {
  const sections = loadSeasonalHotels();

  const areaGuides = [
  {
    "key": "shiobara_valley_bridge_stay",
    "title": "1. 塩原渓谷〜もみじ谷大吊橋・回顧の吊橋（箒川の清流と断崖パノラマ）",
    "timing": "通年（春の新緑・夏のエメラルド渓谷・秋の紅葉（10月中旬〜11月中旬）・冬の雪渓谷）",
    "desc": "塩原ダム湖に架かる長さ320mの無補剛桁歩道吊橋「もみじ谷大吊橋」。空中散歩を楽しみながら、360度の大パノラマと鏡のような湖面に映る四季折々の山並みを堪能できます。遊歩道沿いの「回顧（みかえり）の吊橋」や「竜化の滝」など名瀑巡りも人気です。",
    "spots": "もみじ谷大吊橋、回顧の吊橋・回顧の滝、竜化の滝、七ツ岩吊橋、塩原もの語り館",
    "access": "東北新幹線「那須塩原駅」よりJRバス「塩原温泉行き」で約40〜50分。東北道「西那須野塩原IC」より国道400号経由で約15〜25分。",
    "tip": "もみじ谷大吊橋は「恋人の聖地」にも認定されており、橋のたもとには愛を誓うモニュメントが設置されています。"
  },
  {
    "key": "shiobara_eleven_springs_stay",
    "title": "2. 塩原十一湯めぐり〜七色の天然温泉（乳白・エメラルド・黒湯の秘湯体験）",
    "timing": "通年（冬の雪見露天、秋の紅葉風呂、初夏の新緑湯浴み）",
    "desc": "大網・福渡・塩釜・塩の湯・畑下・門前・古町・中塩原・上塩原・新湯・元湯の11エリアからなる塩原十一湯。硫黄泉の乳白色濁り湯（新湯・元湯）、重曹泉の美肌湯、塩化物泉の温まりの湯など、約150箇所の源泉から湧き出る多彩な湯巡りが叶います。",
    "spots": "塩原新湯温泉（湯荘白樺・寺の湯）、元湯温泉（ゑびすや）、古町温泉、不動の湯・岩の湯",
    "access": "塩原温泉バスターミナル周辺を中心に各温泉地が点在。車や路線バス、宿の送迎が便利。",
    "tip": "塩原温泉観光協会で販売している「湯めぐり手形」を購入すると、参画旅館の立ち寄り湯をお得に湯巡りできます。"
  },
  {
    "key": "shiobara_yuta_soup_yakisoba_stay",
    "title": "3. 塩原ご当地グルメ「スープ入り焼きそば」＆那須高原和牛（醤油スープとソースの奇跡）",
    "timing": "通年（塩原高原大根キャンペーンは秋9月下旬〜11月）",
    "desc": "炒めた香ばしいソース焼きそばに、鶏ガラと醤油ベースのラーメンスープを注いだ塩原温泉発祥のソウルフード「スープ入り焼きそば」。不思議とクセになる絶妙なハーモニーは全国のファンを魅了。秋には瑞々しく甘い特産「塩原高原大根」や那須牛ステーキも絶品です。",
    "spots": "釜彦、こばや食堂（スープ入り焼きそば二大名店）、道の駅湯の香しおばら（アグリパル塩原）",
    "access": "塩原温泉街（古町・中塩原周辺）。",
    "tip": "釜彦（スパイシーなスープ）とこばや食堂（マイルドな出汁スープ）で風味が異なるため、食べ比べも人気です。"
  }
];


  const jsonLdArticle = {
    "@context": "https://schema.org",
    "@type": "Article",
    "headline": "【栃木・那須塩原】塩原十一湯・もみじ谷大吊橋＆箒川渓谷露天宿 完全ガイド ｜ 日本全国・旅宿クラウド",
    "description": "1200年の歴史を誇る開湯伝説と七色の名湯「塩原十一湯」、箒川渓谷美と「もみじ谷大吊橋」、名物スープ入り焼きそばを巡る那須塩原特化ガイド。渓流沿い露天風呂や源泉かけ流し宿を厳選。",
    "url": "https://croud-travel.pages.dev/tochigi-shiobara-eleven-hotsprings-valley-stay/",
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
      { "@type": "ListItem", "position": 2, "name": "【栃木・那須塩原】塩原十一湯・もみじ谷大吊橋＆箒川渓谷露天宿 完全ガイド ｜ 日本全国・旅宿クラウド", "item": "https://croud-travel.pages.dev/tochigi-shiobara-eleven-hotsprings-valley-stay/" }
    ]
  };

  return (
    <div className="space-y-12 max-w-5xl mx-auto pb-16">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLdArticle) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLdBreadcrumb) }} />
      {/* ヒーローセクション */}
      <div className="relative rounded-3xl overflow-hidden bg-gradient-to-r from-stone-900 via-teal-950 to-blue-950 text-white p-8 md:p-14 shadow-xl border border-white/10">
        <div className="max-w-3xl space-y-4">
          <span className="text-[10px] md:text-xs font-black tracking-widest bg-amber-400 text-stone-950 px-3.5 py-1 rounded-full uppercase inline-block">
            渓谷露天＆十一湯名湯特集 ♨️
          </span>
          <h1 className="text-3xl md:text-5xl font-black font-journal-serif tracking-tight leading-tight text-white">「栃木・那須塩原」塩原十一湯名湯めぐり・もみじ谷大吊橋＆箒川渓谷露天宿 厳選ガイド</h1>
        <div className="my-2 flex items-center justify-center gap-2">
          <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded text-[11px] font-bold bg-stone-800 text-amber-400 border border-amber-500/30">
            <span>PR</span>
            <span>※本記事にはプロモーション（広告）が含まれています。</span>
          </span>
          <span className="text-xs text-stone-400 ml-2">最終更新日: 2026年11月30日</span>
        </div>
          <p className="text-xs md:text-sm text-teal-100/90 leading-relaxed">
            平安時代から続く1200年の歴史を誇る「塩原温泉郷」。箒川（ほうきがわ）の美しい渓谷沿いに広がる11の温泉地（塩原十一湯）は、乳白色・緑色・黒色・透明など泉質も効能も多彩。吊橋から眺める紅葉や新緑のパノラマ、そして名湯が注ぐ渓流露天風呂で心身を解きほぐす大自然ステイへご案内します。
          </p>
        </div>
      </div>
      <div className="max-w-5xl mx-auto px-4 sm:px-6 my-6">
        <ShareButtons title={"栃木・那須塩原：塩原十一湯・もみじ谷大吊橋＆箒川渓谷露天宿 厳選ガイド"} url={"https://croud-travel.pages.dev/tochigi-shiobara-eleven-hotsprings-valley-stay/"} />
      </div>

      {/* エリア別徹底ガイド＆おすすめ宿 */}
      <div className="space-y-16">
        {areaGuides.map((guide: any) => {
          const sectionData = sections[guide.key];
          const hotels = sectionData?.hotels || [];

          return (
            <section
              key={guide.key}
              id={guide.key}
              className="bg-white border border-teal-950/10 rounded-3xl p-6 md:p-10 shadow-sm space-y-8"
            >
              {/* エリア見出し */}
              <div className="space-y-3 border-b border-teal-950/10 pb-5">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="text-[10px] font-extrabold text-teal-800 bg-teal-50 border border-teal-200 px-3 py-0.5 rounded-full uppercase">
                    ✨ {guide.timing}
                  </span>
                </div>
                <h2 className="text-2xl md:text-3xl font-black font-journal-serif text-teal-950">{guide.title}</h2>
                <p className="text-xs md:text-sm text-teal-950/80 leading-relaxed font-medium">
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
              <div className="space-y-4 pt-4 border-t border-teal-950/10">
                <div className="flex items-center justify-between">
                  <div>
                    <h3 className="text-base font-bold font-journal-serif text-teal-950 flex items-center gap-2"><span>{guide.title}周辺のおすすめ厳選宿</span></h3>
                  </div>
                  <span className="text-xs font-bold text-teal-800 bg-teal-50 border border-teal-200 px-3 py-1 rounded-full">
                    厳選宿
                  </span>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
                  {hotels.length > 0 ? (
                    hotels.map((hotel: any) => (
                      <article
                        key={hotel.hotelNo}
                        className="flex flex-col justify-between border border-teal-950/10 bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-md transition duration-200"
                      >
                        <div>
                          <div className="aspect-video relative overflow-hidden bg-teal-50 border-b border-teal-950/5">
                            {hotel.hotelImageUrl ? (
                              <img
                                src={hotel.hotelImageUrl}
                                alt={hotel.hotelName}
                                className="w-full h-full object-cover"
                                loading="eager" fetchPriority="high"
                              />
                            ) : (
                              <div className="w-full h-full flex items-center justify-center text-teal-950/30 text-xs font-bold">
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
                            <h4 className="text-xs md:text-sm font-black font-journal-serif text-teal-950">{hotel.hotelName}</h4>
                            {hotel.hotelSpecial && (
                              <p className="text-[11px] text-teal-950/70 font-medium">
                                {hotel.hotelSpecial}
                              </p>
                            )}
                          </div>
                        </div>

                        <div className="p-4 pt-0">
                          <a
                            href={hotel.affiliateUrl || hotel.hotelInformationUrl}
                            target="_blank"
                            rel="sponsored noopener noreferrer"
                            className="block w-full text-center py-2.5 text-xs font-black text-white bg-gradient-to-r from-teal-700 to-teal-800 hover:from-teal-600 hover:to-teal-700 rounded-xl shadow transition"
                          >
                            ✈️ 楽天トラベルで宿泊プラン・空室を見る
                          </a>
                        </div>
                      </article>
                    ))
                  ) : (
                    <div className="col-span-3 p-6 bg-stone-50 rounded-2xl text-center text-xs text-stone-500">
                      現在おすすめの宿泊施設情報を更新中です。
                    </div>
                  )}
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
          className="inline-flex items-center gap-2 text-xs font-bold text-teal-950 bg-white hover:bg-teal-50 border border-teal-950/20 px-8 py-3.5 rounded-2xl transition shadow-sm"
        >
          <span>🗾</span>
          <span>全国47都道府県の観光＆宿泊ガイド一覧へ</span>
          <span>→</span>
        </Link>
      </div>
    
      <div className="max-w-5xl mx-auto px-4 sm:px-6 my-8">
        <ShareButtons title={"栃木・那須塩原：塩原十一湯・もみじ谷大吊橋＆箒川渓谷露天宿 厳選ガイド"} url={"https://croud-travel.pages.dev/tochigi-shiobara-eleven-hotsprings-valley-stay/"} />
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
      <HubRelatedPosts currentSlug="tochigi-shiobara-eleven-hotsprings-valley-stay" />
</div>
  );
}
