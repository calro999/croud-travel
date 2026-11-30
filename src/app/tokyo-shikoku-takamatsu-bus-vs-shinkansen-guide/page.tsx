import ShareButtons from "@/app/components/ShareButtons";
import HubRelatedPosts from "@/app/components/HubRelatedPosts";
import { Metadata } from "next";
import Link from "next/link";
import fs from "fs";
import path from "path";

export const metadata: Metadata = {
  alternates: { canonical: "https://croud-travel.pages.dev/tokyo-shikoku-takamatsu-bus-vs-shinkansen-guide/" },
  title: "東京〜高松・香川：寝台特急サンライズ vs 新幹線 vs 夜行バス徹底比較",
  description: "東京から高松・香川へ安く行くには？新幹線（岡山乗換マリンライナー）、寝台特急サンライズ瀬戸、夜行高速バスの料金・所要時間比較！早朝6時台から本場讃岐うどんの名店巡り、栗林公園、金刀比羅宮を巡る1泊2日モデルコース。",
  keywords: ["東京〜高松", "香川", "寝台特急サンライズ", "vs", "新幹線", "温泉宿", "宿泊予約"],
  openGraph: {
    title: "東京〜高松・香川：寝台特急サンライズ vs 新幹線 vs 夜行バス徹底比較",
    description: "東京から高松・香川へ安く行くには？新幹線（岡山乗換マリンライナー）、寝台特急サンライズ瀬戸、夜行高速バスの料金・所要時間比較！早朝6時台から本場讃岐うどんの名店巡り、栗林公園、金刀比羅宮を巡る1泊2日モデルコース。",
    type: "article",
  },
  twitter: {
    card: "summary_large_image",
    title: "東京〜高松・香川：寝台特急サンライズ vs 新幹線 vs 夜行バス徹底比較",
    description: "東京から高松・香川へ安く行くには？新幹線（岡山乗換マリンライナー）、寝台特急サンライズ瀬戸、夜行高速バスの料金・所要時間比較！早朝6時台から本場讃岐うどんの名店巡り、栗林公園、金刀比羅宮を巡る1泊2日モデルコース。",
  }
};

function loadHotels() {
  try {
    const filePath = path.join(process.cwd(), "src", "data", "all_seasonal_rakuten_hotels.json");
    if (fs.existsSync(filePath)) {
      const data = JSON.parse(fs.readFileSync(filePath, "utf8"));
      return data["tokyo-shikoku-takamatsu-bus-vs-shinkansen-guide"]?.hotels || [];
    }
  } catch (e) {
    console.error("Failed to load hotels for tokyo-shikoku-takamatsu-bus-vs-shinkansen-guide", e);
  }
  return [];
}

export default function HighwayBusArticlePage() {
  const hotels = loadHotels();

  const tableData = [
  {
    "mode": "夜行高速バス（ハローブリッジ号・ドリーム高松号）",
    "price": "片道 約5,000円〜9,800円",
    "roundPrice": "往復 約10,000円〜19,600円",
    "duration": "約10時間30分〜11時間",
    "feature": "最安値！新宿・東京・横浜から高松駅・瓦町へ直行。朝6:30〜7:00到着で朝うどんに直行！",
    "recommendFor": "讃岐うどん爆食・学生・20代・女子旅・コスパ重視"
  },
  {
    "mode": "寝台特急 サンライズ瀬戸（東京〜高松直通）",
    "price": "片道 約15,500円（ノビノビ座席）/ 約23,000円（シングル個室）",
    "roundPrice": "往復 約31,000円〜46,000円",
    "duration": "約9時間30分",
    "feature": "日本唯一の定期寝台特急。個室ベッドで寝ながら移動できるロマンあふれる列車旅。",
    "recommendFor": "鉄道ファン・記念日旅行・快適寝台希望"
  },
  {
    "mode": "東海道・山陽新幹線＋快速マリンライナー（岡山乗換）",
    "price": "片道 約18,300円（指定席）",
    "roundPrice": "往復 約36,600円",
    "duration": "約4時間15分（岡山乗換）",
    "feature": "日中移動の定番。瀬戸大橋を渡るマリンライナーの前面展望が美しい。",
    "recommendFor": "時短重視・昼間移動"
  }
];
  const busDetails = {
  "busUrl": "https://hb.afl.rakuten.co.jp/hgc/54d2a438.4bc4abc2.54d2a439.aa1be583/?pc=https%3A%2F%2Ftravel.rakuten.co.jp%2Fbus%2F",
  "ctaText": "🚌 楽天トラベルで「東京 ⇄ 高松・香川」の高速バス最安値を検索・予約する",
  "points": [
    "バスタ新宿・東京駅八重洲口・横浜駅から高松駅高速BT・ゆめタウン高松へ直行。",
    "明石海峡大橋・大鳴門橋・高松自動車道を経由するスムーズな夜行ルート。",
    "高松駅前はレンタサイクル（1日200円）が超充実しており、車なしうどん巡りに最適！"
  ]
};
  const itinerary = [
  {
    "day": "1日目（早朝高松着〜名店「朝うどん」はしご〜特別名勝「栗林公園」）",
    "steps": [
      {
        "time": "06:45",
        "title": "高松駅高速バスターミナル到着＆駅前レンタサイクル",
        "desc": "夜行バスを降りてすぐに駅前地下のレンタサイクルポートへ。"
      },
      {
        "time": "07:15",
        "title": "1軒目：早朝営業の老舗「うどんバカ一代」で名物釜バターうどん",
        "desc": "熱々の釜揚げ麺にバターと粗挽き黒胡椒、生卵を絡める絶品カルボナーラ風うどん。"
      },
      {
        "time": "09:30",
        "title": "国の特別名勝・日本一の庭園美「栗林公園（りつりんこうえん）」",
        "desc": "ミシュラン・グリーンガイド三つ星。「一歩一景」の美しい大名庭園を歩き、掬月亭でお抹茶。"
      },
      {
        "time": "12:00",
        "title": "2軒目：「竹清（ちくせい）」で揚げたて半熟卵天うどんランチ",
        "desc": "注文を受けてから揚げるサクサクの半熟卵天とちくわ天をセルフうどんにトッピング。"
      },
      {
        "time": "15:30",
        "title": "高松駅前・瓦町の天然温泉付きホテルチェックイン",
        "desc": "夜行バスと自転車移動の疲れを天然温泉大浴場でじっくり癒やす。"
      },
      {
        "time": "18:30",
        "title": "高松名物「骨付鳥 一鶴（いっかく）」＆香川の地酒「金陵」",
        "desc": "スパイシーな特製スパイスで焼き上げたパリパリ皮のおやどり・ひなどりと生ビール。"
      }
    ]
  },
  {
    "day": "2日目（ことでん電車で「金刀比羅宮（こんぴらさん）」参拝〜帰路）",
    "steps": [
      {
        "time": "08:30",
        "title": "レトロな高松琴平電気鉄道（ことでん）で琴平へ",
        "desc": "ことちゃん電車に揺られて約1時間で琴電琴平駅へ。"
      },
      {
        "time": "09:45",
        "title": "785段の石段を登る「金刀比羅宮」参拝＆資生堂パーラー神椿",
        "desc": "海の神様こんぴらさんへお参り。500段目のカフェ神椿で特製パフェ休憩。"
      },
      {
        "time": "13:00",
        "title": "琴平参道で3軒目：「こんぴらうどん」しょうゆうどんランチ",
        "desc": "すだちと特製だし醤油でシンプルに小麦の香りを味わう極上の一杯。"
      },
      {
        "time": "15:30",
        "title": "高松駅ビルでお土産購入（讃岐うどん生麺・和三盆糖・オリーブオイル）",
        "desc": "お土産用うどんセットや「名物かまど」「灸まん」を購入。"
      },
      {
        "time": "17:00",
        "title": "帰路（夜行バスまたは新幹線で東京へ）",
        "desc": "讃岐うどんの余韻に浸りながら東京へ帰還。"
      }
    ]
  }
];


  const jsonLdArticle = {
    "@context": "https://schema.org",
    "@type": "Article",
    "headline": "【東京〜高松・香川】寝台特急サンライズ vs 新幹線 vs 夜行バス徹底比較！片道5,000円〜行く本場讃岐うどん爆食1泊2日モデルコース ｜ 日本全国・旅宿クラウド",
    "description": "東京から高松・香川へ安く行くには？新幹線（岡山乗換マリンライナー）、寝台特急サンライズ瀬戸、夜行高速バスの料金・所要時間比較！早朝6時台から本場讃岐うどんの名店巡り、栗林公園、金刀比羅宮を巡る1泊2日モデルコース。",
    "url": "https://croud-travel.pages.dev/tokyo-shikoku-takamatsu-bus-vs-shinkansen-guide/",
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
      { "@type": "ListItem", "position": 2, "name": "【東京〜高松・香川】寝台特急サンライズ vs 新幹線 vs 夜行バス徹底比較！片道5,000円〜行く本場讃岐うどん爆食1泊2日モデルコース ｜ 日本全国・旅宿クラウド", "item": "https://croud-travel.pages.dev/tokyo-shikoku-takamatsu-bus-vs-shinkansen-guide/" }
    ]
  };

  return (
    <div className="space-y-12 max-w-5xl mx-auto pb-16">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLdArticle) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLdBreadcrumb) }} />
      {/* ヒーローセクション */}
      <div className="relative rounded-3xl overflow-hidden bg-gradient-to-r from-teal-900 via-slate-900 to-sky-900 text-white p-8 md:p-14 shadow-xl border border-white/10">
        <div className="max-w-3xl space-y-4">
          <div className="flex flex-wrap items-center gap-2">
            <span className="text-[10px] md:text-xs font-black tracking-widest bg-cyan-400 text-slate-950 px-3.5 py-1 rounded-full uppercase inline-block">
              四国・讃岐うどん直行比較
            </span>
            <span className="text-[10px] md:text-xs font-bold bg-white/10 text-white/90 px-3 py-1 rounded-full">
              交通手段の徹底比較＆最適ルート
            </span>
          </div>
          <h1 className="text-2xl md:text-4xl font-black font-journal-serif tracking-tight leading-tight text-white">「東京〜高松・香川」寝台特急サンライズ vs 新幹線 vs 夜行バス徹底比較！片道5,000円〜行く本場讃岐うどん爆食1泊2日モデルコース</h1>
        <div className="my-2 flex items-center justify-center gap-2">
          <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded text-[11px] font-bold bg-stone-800 text-amber-400 border border-amber-500/30">
            <span>PR</span>
            <span>※本記事にはプロモーション（広告）が含まれています。</span>
          </span>
          <span className="text-xs text-stone-400 ml-2">最終更新日: 2026年11月30日</span>
        </div>
          <p className="text-xs md:text-sm text-cyan-100/90 leading-relaxed font-medium">
            新幹線だと岡山乗り換えで東京〜高松片道約18,000円（往復約36,000円）。夜行高速バスなら片道約5,000円〜9,500円！往復で2万円以上浮くため、早朝6時から営業する讃岐うどんの名店を3軒はしごし、特別名勝「栗林公園」や琴平温泉の露天風呂を満喫できます。
          </p>
        </div>
      </div>
      <div className="max-w-5xl mx-auto px-4 sm:px-6 my-6">
        <ShareButtons title={"東京〜高松・香川：寝台特急サンライズ vs 新幹線 vs 夜行バス徹底比較"} url={"https://croud-travel.pages.dev/tokyo-shikoku-takamatsu-bus-vs-shinkansen-guide/"} />
      </div>

      {/* 📊 交通手段・料金・所要時間の徹底比較テーブル */}
      <section className="bg-white border border-slate-200 rounded-3xl p-6 md:p-10 shadow-sm space-y-6">
        <div className="border-b border-slate-100 pb-4">
          <div className="flex items-center gap-2 text-cyan-700 font-extrabold text-xs uppercase tracking-wider mb-1">
            <span>⚡ COST & TIME COMPARISON</span>
          </div>
          <h2 className="text-xl md:text-2xl font-black font-journal-serif text-slate-900">交通手段の徹底比較（料金・所要時間・特徴）</h2>
          <p className="text-xs md:text-sm text-slate-600 mt-1">それぞれの交通機関のメリット・デメリットを整理しました。旅の目的や予算に合わせて最適な移動手段を選びましょう。
          </p>
        </div>

        {/* 比較テーブル */}
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs md:text-sm border-collapse">
            <thead>
              <tr className="bg-slate-50 border-b border-slate-200 text-slate-700">
                <th className="py-3.5 px-4 font-black">移動手段</th>
                <th className="py-3.5 px-4 font-black">片道・往復目安</th>
                <th className="py-3.5 px-4 font-black">所要時間</th>
                <th className="py-3.5 px-4 font-black">メリット・特徴</th>
                <th className="py-3.5 px-4 font-black">こんな人におすすめ</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {tableData.map((row: any, idx: number) => (
                <tr key={idx} className={idx === 0 ? "bg-amber-50/50 hover:bg-amber-50" : "hover:bg-slate-50/60"}>
                  <td className="py-4 px-4 font-black text-slate-900 whitespace-nowrap">
                    {idx === 0 && <span className="mr-1 text-amber-600 font-black">★最安</span>}
                    ,{row.mode}
                  </td>
                  <td className="py-4 px-4 font-bold text-amber-700 whitespace-nowrap">
                    <div>{row.price}</div>
                    <div className="text-[11px] text-slate-500 font-normal">{row.roundPrice}</div>
                  </td>
                  <td className="py-4 px-4 font-bold text-slate-800 whitespace-nowrap">
                    {row.duration}
                  </td>
                  <td className="py-4 px-4 text-slate-600 text-xs leading-relaxed min-w-[200px]">
                    {row.feature}
                  </td>
                  <td className="py-4 px-4 text-xs font-semibold text-sky-900 min-w-[180px]">
                    {row.recommendFor}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* 高速バスのメリット・予約導線 */}
        <div className="bg-gradient-to-br from-amber-50 via-orange-50 to-amber-100/60 border border-amber-200 rounded-2xl p-6 space-y-4">
          <div className="flex items-center gap-2">
            <span className="text-xl">🚌</span>
            <h3 className="text-base font-black text-amber-950 font-journal-serif">高速バスを選ぶ3つの大きなメリット</h3>
          </div>
          <ul className="space-y-2 text-xs md:text-sm text-amber-950/90 font-medium list-disc list-inside">
            {busDetails.points.map((pt: string, idx: number) => (
              <li key={idx} className="leading-relaxed">{pt}</li>
            ))}
          </ul>
          <div className="pt-2">
            <a
              href={busDetails.busUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 w-full md:w-auto px-8 py-4 bg-gradient-to-r from-amber-600 via-orange-600 to-amber-700 text-white font-black text-sm rounded-xl shadow-lg hover:shadow-xl hover:brightness-110 transition duration-200"
            >
              <span>{busDetails.ctaText}</span>
              <span>→</span>
            </a>
          </div>
        </div>
      </section>

      {/* 🗺️ 1泊2日 満喫モデルコース */}
      <section className="bg-white border border-slate-200 rounded-3xl p-6 md:p-10 shadow-sm space-y-8">
        <div className="border-b border-slate-100 pb-4">
          <div className="flex items-center gap-2 text-indigo-700 font-extrabold text-xs uppercase tracking-wider mb-1">
            <span>🗺️ RECOMMENDED ITINERARY</span>
          </div>
          <h2 className="text-xl md:text-2xl font-black font-journal-serif text-slate-900">交通費を浮かせて贅沢に楽しむ！1泊2日おすすめモデルコース</h2>
          <p className="text-xs md:text-sm text-slate-600 mt-1">移動スケジュールと見どころ、グルメスポットをスムーズに巡る時間配分プランです。
          </p>
        </div>

        <div className="space-y-8">
          {itinerary.map((dayPlan: any, dIdx: number) => (
            <div key={dIdx} className="space-y-4">
              <h3 className="text-base md:text-lg font-black text-slate-900 border-l-4 border-cyan-600 pl-3 py-0.5">{dayPlan.day}</h3>
              <div className="relative pl-6 space-y-6 before:absolute before:left-2 before:top-3 before:bottom-3 before:w-0.5 before:bg-slate-200">
                {dayPlan.steps.map((step: any, sIdx: number) => (
                  <div key={sIdx} className="relative space-y-1">
                    <div className="absolute -left-[27px] top-1 w-3 h-3 rounded-full bg-cyan-600 border-2 border-white shadow-sm" />
                    <div className="flex flex-wrap items-baseline gap-2">
                      <span className="text-xs font-black text-cyan-800 bg-cyan-50 px-2 py-0.5 rounded border border-cyan-200">
                        {step.time}
                      </span>
                      <h4 className="text-sm font-bold text-slate-900">{step.title}</h4>
                    </div>
                    <p className="text-xs text-slate-600 leading-relaxed pt-0.5 pl-0.5">
                      {step.desc}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 🏨 厳選宿カードセクション */}
      <section className="bg-white border border-slate-200 rounded-3xl p-6 md:p-10 shadow-sm space-y-8">
        <div className="border-b border-slate-100 pb-4">
          <div className="flex items-center gap-2 text-amber-700 font-extrabold text-xs uppercase tracking-wider mb-1">
            <span>🏨 RECOMMENDED HOTELS & RYOKAN</span>
          </div>
          <h2 className="text-xl md:text-2xl font-black font-journal-serif text-slate-900">高松駅・瓦町駅徒歩5分！天然温泉大浴場＆讃岐うどん朝食の宿</h2>
          <p className="text-xs md:text-sm text-slate-600 mt-1">バス停や駅からのアクセスが抜群で、浮いた交通費でワンランク上の滞在が叶う人気宿泊施設です。
          </p>
        </div>

        {hotels.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
            {hotels.map((hotel: any) => (
              <article
                key={hotel.hotelNo}
                className="flex flex-col justify-between border border-slate-200 bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-md transition duration-200"
              >
                <div>
                  <div className="aspect-video relative overflow-hidden bg-slate-100 border-b border-slate-100">
                    {hotel.hotelImageUrl ? (
                      <img
                        src={hotel.hotelImageUrl}
                        alt={hotel.hotelName}
                        className="w-full h-full object-cover"
                        loading="eager" fetchPriority="high"
                      />
                    ) : (
                      <div className="w-full h-full flex items-center justify-center text-slate-400 text-xs font-bold">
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
                    <h3 className="text-xs md:text-sm font-black font-journal-serif text-slate-900">{hotel.hotelName}</h3>
                    {hotel.hotelSpecial && (
                      <p className="text-[11px] text-slate-600 font-medium">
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
        ) : (
          <div className="p-8 text-center text-slate-500 text-xs">
            ホテル情報を読み込み中または該当ホテルを検索中です。
          </div>
        )}
      </section>

      {/* 🚌 楽天トラベル 観光バスツアー・フェリー・観光列車 クロスセルセクション */}
      <section className="bg-gradient-to-br from-amber-900 via-stone-900 to-teal-950 text-white rounded-3xl p-6 md:p-10 shadow-xl border border-white/10 space-y-6">
        <div className="space-y-2 border-b border-white/10 pb-4">
          <div className="flex items-center gap-2">
            <span className="text-[10px] md:text-xs font-black tracking-widest bg-amber-400 text-stone-950 px-3 py-0.5 rounded-full uppercase">
              RAKUTEN TRAVEL SPECIAL TOUR
            </span>
            <span className="text-xs text-amber-200 font-bold">
              手ぶらで名所めぐり＆絶景旅
            </span>
          </div>
          <h2 className="text-xl md:text-2xl font-black font-journal-serif text-white">楽天トラベル 日帰りバスツアー＆観光特集でさらに旅を満喫！</h2>
          <p className="text-xs md:text-sm text-amber-100/80 leading-relaxed font-medium">個人手配が難しい季節のフルーツ狩り・絶景ライトアップ・ご当地名物食べ放題など、添乗員付きで安心して楽しめる人気バスツアーやテーマ別特集も要チェック。
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <a
            href="https://hb.afl.rakuten.co.jp/hgc/54d2a438.4bc4abc2.54d2a439.aa1be583/?pc=https%3A%2F%2Ftravel.rakuten.co.jp%2Fbus%2Ftour%2F"
            target="_blank"
            rel="sponsored noopener noreferrer"
            className="p-4 rounded-2xl bg-white/10 hover:bg-white/15 border border-white/10 hover:border-amber-400 transition space-y-2 group"
          >
            <div className="text-2xl">🍓</div>
            <h3 className="text-xs md:text-sm font-bold text-white group-hover:text-amber-300 transition">季節の味覚＆日帰りバスツアー</h3>
            <p className="text-[11px] text-stone-300 leading-relaxed">いちご・ぶどう・松茸など旬の味覚狩りや名所巡りがセットでお得。
            </p>
            <div className="text-[11px] font-bold text-amber-400 pt-1 flex items-center gap-1">
              <span>バスツアーを見る</span>
              <span>→</span>
            </div>
          </a>

          <a
            href="https://hb.afl.rakuten.co.jp/hgc/54d2a438.4bc4abc2.54d2a439.aa1be583/?pc=https%3A%2F%2Ftravel.rakuten.co.jp%2Fbus%2F"
            target="_blank"
            rel="sponsored noopener noreferrer"
            className="p-4 rounded-2xl bg-white/10 hover:bg-white/15 border border-white/10 hover:border-amber-400 transition space-y-2 group"
          >
            <div className="text-2xl">🎫</div>
            <h3 className="text-xs md:text-sm font-bold text-white group-hover:text-amber-300 transition">高速バス タイムセール＆クーポン</h3>
            <p className="text-[11px] text-stone-300 leading-relaxed">楽天トラベル限定の高速バス割引クーポン＆お得な夜行便セール。
            </p>
            <div className="text-[11px] font-bold text-amber-400 pt-1 flex items-center gap-1">
              <span>クーポンを見る</span>
              <span>→</span>
            </div>
          </a>

          <Link
            href="/scenic-tourist-train-onsen-trip-stay/"
            className="p-4 rounded-2xl bg-white/10 hover:bg-white/15 border border-white/10 hover:border-amber-400 transition space-y-2 group"
          >
            <div className="text-2xl">🚅</div>
            <h3 className="text-xs md:text-sm font-bold text-white group-hover:text-amber-300 transition">人気観光列車＆極上名旅館</h3>
            <p className="text-[11px] text-stone-300 leading-relaxed">サフィール踊り子・しまかぜ・ゆふいんの森で行く贅沢列車ステイ。
            </p>
            <div className="text-[11px] font-bold text-amber-400 pt-1 flex items-center gap-1">
              <span>観光列車ガイドを見る</span>
              <span>→</span>
            </div>
          </Link>
        </div>
      </section>

      {/* 47都道府県トップへのリンク */}
      <div className="text-center pt-4">
        <Link
          href="/prefectures/"
          className="inline-flex items-center gap-2 text-xs font-bold text-slate-800 bg-white hover:bg-slate-50 border border-slate-300 px-8 py-3.5 rounded-2xl transition shadow-sm"
        >
          <span>🗾</span>
          <span>全国47都道府県の観光＆宿泊ガイド一覧へ</span>
          <span>→</span>
        </Link>
      </div>
    
      <div className="max-w-5xl mx-auto px-4 sm:px-6 my-8">
        <ShareButtons title={"東京〜高松・香川：寝台特急サンライズ vs 新幹線 vs 夜行バス徹底比較"} url={"https://croud-travel.pages.dev/tokyo-shikoku-takamatsu-bus-vs-shinkansen-guide/"} />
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
      <HubRelatedPosts currentSlug="tokyo-shikoku-takamatsu-bus-vs-shinkansen-guide" />
</div>
  );
}
