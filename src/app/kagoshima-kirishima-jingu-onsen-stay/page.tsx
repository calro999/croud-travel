import ShareButtons from "@/app/components/ShareButtons";
import HubRelatedPosts from "@/app/components/HubRelatedPosts";
import { Metadata } from "next";
import Link from "next/link";
import fs from "fs";
import path from "path";

export const metadata: Metadata = {
  alternates: { canonical: "https://croud-travel.pages.dev/kagoshima-kirishima-jingu-onsen-stay/" },
  title: "鹿児島・霧島温泉郷＆霧島神宮：天孫降臨・国宝霧島神宮＆泥湯・黒豚しゃぶ宿 厳選ガイド",
  description: "神話の里とダイナミックな火山温泉・鹿児島霧島エリア完全特化！国宝指定「霧島神宮」、坂本龍馬の新婚旅行の地、霧島温泉郷（泥湯・硫黄泉）、霧島連山のトレッキング、本場かごしま黒豚しゃぶしゃぶ宿を徹底解説。",
  keywords: ["鹿児島", "霧島温泉郷", "霧島神宮", "天孫降臨", "国宝霧島神宮", "泥湯", "黒豚しゃぶ宿"],
  openGraph: {
    title: "鹿児島・霧島温泉郷＆霧島神宮：天孫降臨・国宝霧島神宮＆泥湯・黒豚しゃぶ宿 厳選ガイド",
    description: "神話の里とダイナミックな火山温泉・鹿児島霧島エリア完全特化！国宝指定「霧島神宮」、坂本龍馬の新婚旅行の地、霧島温泉郷（泥湯・硫黄泉）、霧島連山のトレッキング、本場かごしま黒豚しゃぶしゃぶ宿を徹底解説。",
    type: "article",
  },
  twitter: {
    card: "summary_large_image",
    title: "鹿児島・霧島温泉郷＆霧島神宮：天孫降臨・国宝霧島神宮＆泥湯・黒豚しゃぶ宿 厳選ガイド",
    description: "神話の里とダイナミックな火山温泉・鹿児島霧島エリア完全特化！国宝指定「霧島神宮」、坂本龍馬の新婚旅行の地、霧島温泉郷（泥湯・硫黄泉）、霧島連山のトレッキング、本場かごしま黒豚しゃぶしゃぶ宿を徹底解説。",
  }
};

function loadSeasonalHotels() {
  try {
    const filePath = path.join(process.cwd(), "src", "data", "all_seasonal_rakuten_hotels.json");
    if (fs.existsSync(filePath)) {
      const data = JSON.parse(fs.readFileSync(filePath, "utf8"));
      return data["kagoshima-kirishima-jingu-onsen-stay"] || {};
    }
  } catch (e) {
    console.error("Failed to load hotels for kagoshima-kirishima-jingu-onsen-stay", e);
  }
  return {};
}

export default function MicroTouristHubPage() {
  const sections = loadSeasonalHotels();

  const areaGuides = [
  {
    "key": "kirishima_jingu_heritage_onsen",
    "title": "1. 国宝・霧島神宮〜神話の森（朱塗りの社殿と樹齢800年の御神木杉）",
    "timing": "通年（春の桜・秋の紅葉・元旦の初詣・パワースポット参拝）",
    "desc": "令和4年に本殿・幣殿・拝殿が国宝に指定された「霧島神宮」。「西の日光」とも称される極彩色の彫刻美。境内奥にそびえる樹齢800年の御神木杉や「さざれ石」。「霧島神宮温泉郷」の静寂と、霧島山麓の大自然。",
    "spots": "国宝霧島神宮（本殿・神楽殿・展望所）、霧島民芸村、神話の里公園（ポッポ鉄道・スーパースライダー）",
    "access": "JR日豊本線「霧島神宮駅」より路線バスで約15分。鹿児島空港より車で約35分。",
    "tip": "霧島神宮の境内展望所からは、晴れた日には遠く錦江湾と桜島のシルエットを一望する絶景が広がります。"
  },
  {
    "key": "kirishima_mud_sulfur_onsen",
    "title": "2. 霧島温泉郷〜丸尾温泉・硫黄谷（坂本龍馬新婚旅行の地と湯けむりの山里）",
    "timing": "通年（温泉街至る所から噴気が上がる圧巻の景観）",
    "desc": "霧島連山の中腹に点在する丸尾温泉・硫黄谷温泉・林田温泉・新川温泉などの総称「霧島温泉郷」。慶応2年（1866年）坂本龍馬とおりょうが滞在した塩浸温泉龍馬公園。天然クレイを塗る泥パック温泉「さくらさくら温泉」。",
    "spots": "丸尾滝（温泉が流れる滝）、霧島温泉市場（足湯・温泉蒸し卵）、塩浸温泉龍馬公園、高千穂河原（古宮址）",
    "access": "鹿児島空港より霧島温泉郷行きバス約30分。",
    "tip": "「霧島温泉市場」の広場では、温泉の蒸気で蒸し上げた熱々の温泉卵やさつまいも、豚まんが販売されており食べ歩きに最適です。"
  },
  {
    "key": "kurobuta_shabu_kagoshima_stay",
    "title": "3. 本場「かごしま黒豚」＆鹿児島黒牛（白身と呼ばれる脂の甘みと旨味）",
    "timing": "通年（サツマイモを食べて育つキメ細やかな肉質）",
    "desc": "純粋バークシャー種のみに許される「かごしま黒豚」。筋繊維が細かく歯切れの良い肉質。特製鰹出汁にくぐらせてポン酢やそばつゆで食べる「黒豚しゃぶしゃぶ」。全国和牛能力共進会で日本一に輝いた「鹿児島黒牛」ステーキ。",
    "spots": "黒豚しゃぶしゃぶ専門店、霧島黒豚農場直営レストラン、黒酢レストラン（福山町）",
    "access": "霧島市・霧島温泉郷。",
    "tip": "黒豚しゃぶしゃぶは、ポン酢だけでなく「温かい特製鰹出汁＋刻みネギ＋柚子胡椒」でいただく鹿児島スタイルが絶品です。"
  }
];


  const jsonLdArticle = {
    "@context": "https://schema.org",
    "@type": "Article",
    "headline": "【鹿児島・霧島温泉郷＆霧島神宮】天孫降臨・国宝霧島神宮＆泥湯・黒豚しゃぶ宿 完全ガイド ｜ 日本全国・旅宿クラウド",
    "description": "神話の里とダイナミックな火山温泉・鹿児島霧島エリア完全特化！国宝指定「霧島神宮」、坂本龍馬の新婚旅行の地、霧島温泉郷（泥湯・硫黄泉）、霧島連山のトレッキング、本場かごしま黒豚しゃぶしゃぶ宿を徹底解説。",
    "url": "https://croud-travel.pages.dev/kagoshima-kirishima-jingu-onsen-stay/",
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
      { "@type": "ListItem", "position": 2, "name": "【鹿児島・霧島温泉郷＆霧島神宮】天孫降臨・国宝霧島神宮＆泥湯・黒豚しゃぶ宿 完全ガイド ｜ 日本全国・旅宿クラウド", "item": "https://croud-travel.pages.dev/kagoshima-kirishima-jingu-onsen-stay/" }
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
            KIRISHIMA & MYTH ONEN GUIDE
          </span>
          <h1 className="text-3xl md:text-5xl font-black font-journal-serif tracking-tight leading-tight text-white">「鹿児島・霧島温泉郷＆霧島神宮」天孫降臨・国宝霧島神宮＆泥湯・黒豚しゃぶ宿 厳選ガイド</h1>
        <div className="my-2 flex items-center justify-center gap-2">
          <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded text-[11px] font-bold bg-stone-800 text-amber-400 border border-amber-500/30">
            <span>PR</span>
            <span>※本記事にはプロモーション（広告）が含まれています。</span>
          </span>
          <span className="text-xs text-stone-400 ml-2">最終更新日: 2026年11月30日</span>
        </div>
          <p className="text-xs md:text-sm text-amber-100/90 leading-relaxed">
            ニニギノミコトが天孫降臨した神話の聖地「霧島」。朱塗りの極彩色が美しい国宝「霧島神宮」。坂本龍馬と妻おりょうが日本最初の新婚旅行で訪れた名湯「霧島温泉郷」。湯けむり立ち上る露天風呂と、極上かごしま黒豚を堪能する旅。
          </p>
        </div>
      </div>
      <div className="max-w-5xl mx-auto px-4 sm:px-6 my-6">
        <ShareButtons title={"鹿児島・霧島温泉郷＆霧島神宮：天孫降臨・国宝霧島神宮＆泥湯・黒豚しゃぶ宿 厳選ガイド"} url={"https://croud-travel.pages.dev/kagoshima-kirishima-jingu-onsen-stay/"} />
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
        <ShareButtons title={"鹿児島・霧島温泉郷＆霧島神宮：天孫降臨・国宝霧島神宮＆泥湯・黒豚しゃぶ宿 厳選ガイド"} url={"https://croud-travel.pages.dev/kagoshima-kirishima-jingu-onsen-stay/"} />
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
      <HubRelatedPosts currentSlug="kagoshima-kirishima-jingu-onsen-stay" />
</div>
  );
}
