import ShareButtons from "@/app/components/ShareButtons";
import HubRelatedPosts from "@/app/components/HubRelatedPosts";
import { Metadata } from "next";
import Link from "next/link";
import fs from "fs";
import path from "path";

export const metadata: Metadata = {
  alternates: { canonical: "https://croud-travel.pages.dev/hyogo-kinosaki-onsen-stay/" },
  title: "兵庫・城崎温泉：七田外湯めぐり＆松葉ガニ・浴衣街歩き極上宿 厳選ガイド",
  description: "兵庫・城崎温泉エリア完全特化！大谿川の柳並木、一の湯・御所の湯など7つの外湯めぐり、津居山・柴山港タグ付き松葉ガニと老舗木造旅館を徹底解説。",
  keywords: ["兵庫", "城崎温泉", "七田外湯めぐり", "松葉ガニ", "浴衣街歩き極上宿", "温泉宿", "宿泊予約"],
  openGraph: {
    title: "兵庫・城崎温泉：七田外湯めぐり＆松葉ガニ・浴衣街歩き極上宿 厳選ガイド",
    description: "兵庫・城崎温泉エリア完全特化！大谿川の柳並木、一の湯・御所の湯など7つの外湯めぐり、津居山・柴山港タグ付き松葉ガニと老舗木造旅館を徹底解説。",
    type: "article",
  },
  twitter: {
    card: "summary_large_image",
    title: "兵庫・城崎温泉：七田外湯めぐり＆松葉ガニ・浴衣街歩き極上宿 厳選ガイド",
    description: "兵庫・城崎温泉エリア完全特化！大谿川の柳並木、一の湯・御所の湯など7つの外湯めぐり、津居山・柴山港タグ付き松葉ガニと老舗木造旅館を徹底解説。",
  }
};

function loadSeasonalHotels() {
  try {
    const filePath = path.join(process.cwd(), "src", "data", "all_seasonal_rakuten_hotels.json");
    if (fs.existsSync(filePath)) {
      const data = JSON.parse(fs.readFileSync(filePath, "utf8"));
      return data["hyogo-kinosaki-onsen-stay"] || {};
    }
  } catch (e) {
    console.error("Failed to load hotels for hyogo-kinosaki-onsen-stay", e);
  }
  return {};
}

export default function MicroTouristHubPage() {
  const sections = loadSeasonalHotels();

  const areaGuides = [
  {
    "key": "kinosaki_river_walk",
    "title": "1. 大谿川・柳並木通り（川沿いの石造太鼓橋と大正レトロな木造景観）",
    "timing": "通年（冬の雪景色と湯けむりが最高潮）",
    "desc": "城崎温泉を象徴する大谿川（おおたにがわ）沿いの柳並木。川沿いに佇む登録有形文化財の木造旅館やレトロカフェを巡り、夜にはライトアップされた太鼓橋を眺めながらそぞろ歩き。",
    "spots": "大谿川柳並木、一の湯（洞窟風呂）、柳湯、城崎文芸館、木屋町小路",
    "access": "JR山陰本線「城崎温泉駅」下車徒歩約5〜10分。",
    "tip": "浴衣のレンタルや着付けサービス付きの旅館を選ぶと、お気に入りの色浴衣で温泉街散策を楽しめます。"
  },
  {
    "key": "kinosaki_crab_luxury",
    "title": "2. 津居山・柴山港直送（タグ付き本松葉ガニのフルコースと地酒ペアリング）",
    "timing": "松葉ガニシーズン：11月6日〜翌年3月下旬",
    "desc": "近隣の津居山港や柴山港で水揚げされた最高ランクの「津居山ガニ」「柴山ガニ」。花咲くカニ刺し、香ばしい焼きガニ、濃厚なカニ味噌甲羅焼き、カニすき鍋まで、本場の活カニ料理を堪能。",
    "spots": "城崎温泉ロープウェイ、温泉寺（本堂・宝物館）、御所の湯（滝見露天風呂）",
    "access": "城崎温泉駅より各旅館の無料送迎バス運行。",
    "tip": "「姿茹でガニ」をお土産用に宿や駅前のお魚ストリートで手配するのが城崎旅行の定番です。"
  },
  {
    "key": "kinosaki_station_sotoyu",
    "title": "3. 城崎温泉駅前〜さとの湯（足湯・飲泉場と7つの外湯完全制覇）",
    "timing": "通年（デジタル外湯券「ゆめぱ」で何度でも入浴可能）",
    "desc": "駅舎のすぐ隣にある「さとの湯（展望露天風呂）」からスタート。駅前の飲泉場や足湯、お土産ストリートで名物の城崎地ビールや但馬牛まんを味わい、鴻の湯や曼荼羅湯へ。",
    "spots": "さとの湯、鴻の湯（庭園露天風呂）、まんだら湯、地蔵湯、駅前飲泉場",
    "access": "JR城崎温泉駅下車すぐ。大阪・京都から特急で約2時間40分。",
    "tip": "「一の湯」の隣にある足湯や「城崎スイーツ本店」の米粉ジェラートが湯上がりの休憩に大人気です。"
  }
];


  const jsonLdArticle = {
    "@context": "https://schema.org",
    "@type": "Article",
    "headline": "【兵庫・城崎温泉】七田外湯めぐり＆松葉ガニ・浴衣街歩き極上宿 完全ガイド ｜ 日本全国・旅宿クラウド",
    "description": "兵庫・城崎温泉エリア完全特化！大谿川の柳並木、一の湯・御所の湯など7つの外湯めぐり、津居山・柴山港タグ付き松葉ガニと老舗木造旅館を徹底解説。",
    "url": "https://croud-travel.pages.dev/hyogo-kinosaki-onsen-stay/",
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
      { "@type": "ListItem", "position": 2, "name": "【兵庫・城崎温泉】七田外湯めぐり＆松葉ガニ・浴衣街歩き極上宿 完全ガイド ｜ 日本全国・旅宿クラウド", "item": "https://croud-travel.pages.dev/hyogo-kinosaki-onsen-stay/" }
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
            KINOSAKI ONSEN MICRO GUIDE
          </span>
          <h1 className="text-3xl md:text-5xl font-black font-journal-serif tracking-tight leading-tight text-white">「兵庫・城崎温泉」七田外湯めぐり＆松葉ガニ・浴衣街歩き極上宿 厳選ガイド</h1>
        <div className="my-2 flex items-center justify-center gap-2">
          <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded text-[11px] font-bold bg-stone-800 text-amber-400 border border-amber-500/30">
            <span>PR</span>
            <span>※本記事にはプロモーション（広告）が含まれています。</span>
          </span>
          <span className="text-xs text-stone-400 ml-2">最終更新日: 2026年11月30日</span>
        </div>
          <p className="text-xs md:text-sm text-amber-100/90 leading-relaxed">
            浴衣に丹前を羽織り、カランコロンと下駄を鳴らして太鼓橋を渡る。1300年の歴史を誇る名湯・城崎温泉で、7つの外湯めぐりと冬の味覚の王者・松葉ガニに酔いしれる至福の旅。
          </p>
        </div>
      </div>
      <div className="max-w-5xl mx-auto px-4 sm:px-6 my-6">
        <ShareButtons title={"兵庫・城崎温泉：七田外湯めぐり＆松葉ガニ・浴衣街歩き極上宿 厳選ガイド"} url={"https://croud-travel.pages.dev/hyogo-kinosaki-onsen-stay/"} />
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
        <ShareButtons title={"兵庫・城崎温泉：七田外湯めぐり＆松葉ガニ・浴衣街歩き極上宿 厳選ガイド"} url={"https://croud-travel.pages.dev/hyogo-kinosaki-onsen-stay/"} />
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
      <HubRelatedPosts currentSlug="hyogo-kinosaki-onsen-stay" />
</div>
  );
}
