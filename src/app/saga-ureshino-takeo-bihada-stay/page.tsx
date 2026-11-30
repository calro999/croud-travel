import ShareButtons from "@/app/components/ShareButtons";
import HubRelatedPosts from "@/app/components/HubRelatedPosts";
import { Metadata } from "next";
import Link from "next/link";
import fs from "fs";
import path from "path";

export const metadata: Metadata = {
  alternates: { canonical: "https://croud-travel.pages.dev/saga-ureshino-takeo-bihada-stay/" },
  title: "佐賀・嬉野温泉＆武雄温泉：日本三大美肌の湯・温泉湯豆腐＆楼門・嬉野茶宿 厳選ガイド",
  description: "西九州の二大名湯・佐賀嬉野温泉＆武雄温泉エリア完全特化！日本三大美肌の湯「嬉野温泉」、とろける「温泉湯どうふ」、辰野金吾設計の国重要文化財「武雄温泉楼門」、御船山楽園、嬉野茶と老舗名門旅館を徹底解説。",
  keywords: ["佐賀", "嬉野温泉", "武雄温泉", "日本三大美肌の湯", "温泉湯豆腐", "楼門", "嬉野茶宿"],
  openGraph: {
    title: "佐賀・嬉野温泉＆武雄温泉：日本三大美肌の湯・温泉湯豆腐＆楼門・嬉野茶宿 厳選ガイド",
    description: "西九州の二大名湯・佐賀嬉野温泉＆武雄温泉エリア完全特化！日本三大美肌の湯「嬉野温泉」、とろける「温泉湯どうふ」、辰野金吾設計の国重要文化財「武雄温泉楼門」、御船山楽園、嬉野茶と老舗名門旅館を徹底解説。",
    type: "article",
  },
  twitter: {
    card: "summary_large_image",
    title: "佐賀・嬉野温泉＆武雄温泉：日本三大美肌の湯・温泉湯豆腐＆楼門・嬉野茶宿 厳選ガイド",
    description: "西九州の二大名湯・佐賀嬉野温泉＆武雄温泉エリア完全特化！日本三大美肌の湯「嬉野温泉」、とろける「温泉湯どうふ」、辰野金吾設計の国重要文化財「武雄温泉楼門」、御船山楽園、嬉野茶と老舗名門旅館を徹底解説。",
  }
};

function loadSeasonalHotels() {
  try {
    const filePath = path.join(process.cwd(), "src", "data", "all_seasonal_rakuten_hotels.json");
    if (fs.existsSync(filePath)) {
      const data = JSON.parse(fs.readFileSync(filePath, "utf8"));
      return data["saga-ureshino-takeo-bihada-stay"] || {};
    }
  } catch (e) {
    console.error("Failed to load hotels for saga-ureshino-takeo-bihada-stay", e);
  }
  return {};
}

export default function MicroTouristHubPage() {
  const sections = loadSeasonalHotels();

  const areaGuides = [
  {
    "key": "ureshino_bihada_tofu",
    "title": "1. 嬉野温泉街・嬉野川沿い（日本三大美肌の湯ととろける温泉湯どうふ）",
    "timing": "通年（春の嬉野茶新茶・秋の紅葉）",
    "desc": "島根の斐乃上温泉、栃木の喜連川温泉と並ぶ「日本三大美肌の湯・嬉野温泉」。ナトリウム-炭酸水素塩・塩化物泉のぬめりある名湯。弱アルカリ性の温泉水で豆腐を煮込むと豆乳のように白濁してとろける名物「温泉湯どうふ」。",
    "spots": "シーボルトの湯（大正レトロ公衆浴場）、湯宿広場（足蒸し湯・足湯）、豊玉姫神社（白なまず様美肌祈願）、うれしの茶交流館 チャオシル",
    "access": "西九州新幹線「嬉野温泉駅」下車。博多駅から新幹線・特急乗り継ぎで約1時間。長崎空港より車約40分。",
    "tip": "「豊玉姫神社」には美肌の神の使い「白なまず様」が祀られており、美肌祈願の水をかけて参拝するのが人気です。"
  },
  {
    "key": "takeo_romon_mifuneyama",
    "title": "2. 武雄温泉・楼門〜御船山楽園（東京駅設計・辰野金吾の楼門とチームラボの光）",
    "timing": "通年（春の御船山20万本のツツジ・秋の紅葉ライトアップ・夏のチームラボアート）",
    "desc": "宮本武蔵や伊達政宗も入浴した歴史ある「武雄温泉」。東京駅を手がけた辰野金吾設計の釘を一本も使わない朱塗りの「武雄温泉楼門（国重要文化財）」。断崖絶壁の御船山を借景にした50万平米の庭園「御船山楽園」。",
    "spots": "武雄温泉楼門・新館（元湯・殿様湯）、御船山楽園（チームラボ かみさまがすまう森）、武雄神社（樹齢3000年の武雄の大楠）、武雄市図書館",
    "access": "西九州新幹線・JR佐世保線「武雄温泉駅」下車。嬉野温泉より車で約20分。",
    "tip": "武雄温泉楼門の天井には「子・卯・午・酉」の4干支が彫られており、東京駅南北ドームの8干支と合わせて十二支が完成する歴史の謎解きが有名です。"
  },
  {
    "key": "saga_beef_tea_gourmet",
    "title": "3. 艶さしプレミアム「佐賀牛」＆香り高い嬉野茶（蒸し茶の香りと極上鉄板焼き）",
    "timing": "通年（全国屈指のブランド黒毛和牛）",
    "desc": "全国トップクラスの厳しい基準をクリアした最高峰黒毛和牛「佐賀牛」。美しい霜降りのサーロインステーキやしゃぶしゃぶ。室町時代から伝わる香り高く甘みの強い「うれしの茶」を使った茶粥やスイーツ。",
    "spots": "宗庵 よこ長（温泉湯どうふ発祥店）、嬉野茶カフェ、武雄温泉物産館",
    "access": "嬉野・武雄温泉街中心部。",
    "tip": "温泉街のカフェで提供される「嬉野茶ラテ」や「嬉野茶ジェラート」は、お茶の濃厚な風味と上品な苦味が楽しめます。"
  }
];


  const jsonLdArticle = {
    "@context": "https://schema.org",
    "@type": "Article",
    "headline": "【佐賀・嬉野温泉＆武雄温泉】日本三大美肌の湯・温泉湯豆腐＆楼門・嬉野茶宿 完全ガイド ｜ 日本全国・旅宿クラウド",
    "description": "西九州の二大名湯・佐賀嬉野温泉＆武雄温泉エリア完全特化！日本三大美肌の湯「嬉野温泉」、とろける「温泉湯どうふ」、辰野金吾設計の国重要文化財「武雄温泉楼門」、御船山楽園、嬉野茶と老舗名門旅館を徹底解説。",
    "url": "https://croud-travel.pages.dev/saga-ureshino-takeo-bihada-stay/",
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
      { "@type": "ListItem", "position": 2, "name": "【佐賀・嬉野温泉＆武雄温泉】日本三大美肌の湯・温泉湯豆腐＆楼門・嬉野茶宿 完全ガイド ｜ 日本全国・旅宿クラウド", "item": "https://croud-travel.pages.dev/saga-ureshino-takeo-bihada-stay/" }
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
            URESHINO & TAKEO ONSEN GUIDE
          </span>
          <h1 className="text-3xl md:text-5xl font-black font-journal-serif tracking-tight leading-tight text-white">「佐賀・嬉野温泉＆武雄温泉」日本三大美肌の湯・温泉湯豆腐＆楼門・嬉野茶宿 厳選ガイド</h1>
        <div className="my-2 flex items-center justify-center gap-2">
          <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded text-[11px] font-bold bg-stone-800 text-amber-400 border border-amber-500/30">
            <span>PR</span>
            <span>※本記事にはプロモーション（広告）が含まれています。</span>
          </span>
          <span className="text-xs text-stone-400 ml-2">最終更新日: 2026年11月30日</span>
        </div>
          <p className="text-xs md:text-sm text-amber-100/90 leading-relaxed">
            肌をつるつるに磨き上げる日本三大美肌の湯「嬉野温泉」と、1300年の歴史を誇る「武雄温泉」。温泉水で煮込んでとろとろに溶ける名物「温泉湯どうふ」。辰野金吾設計の朱塗り楼門と極上の嬉野茶に癒やされる旅。
          </p>
        </div>
      </div>
      <div className="max-w-5xl mx-auto px-4 sm:px-6 my-6">
        <ShareButtons title={"佐賀・嬉野温泉＆武雄温泉：日本三大美肌の湯・温泉湯豆腐＆楼門・嬉野茶宿 厳選ガイド"} url={"https://croud-travel.pages.dev/saga-ureshino-takeo-bihada-stay/"} />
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
        <ShareButtons title={"佐賀・嬉野温泉＆武雄温泉：日本三大美肌の湯・温泉湯豆腐＆楼門・嬉野茶宿 厳選ガイド"} url={"https://croud-travel.pages.dev/saga-ureshino-takeo-bihada-stay/"} />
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
      <HubRelatedPosts currentSlug="saga-ureshino-takeo-bihada-stay" />
</div>
  );
}
