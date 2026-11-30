import ShareButtons from "@/app/components/ShareButtons";
import HubRelatedPosts from "@/app/components/HubRelatedPosts";
import { Metadata } from "next";
import Link from "next/link";
import fs from "fs";
import path from "path";

export const metadata: Metadata = {
  alternates: { canonical: "https://croud-travel.pages.dev/osaka-kochi-bus-vs-train-guide/" },
  title: "大阪・神戸〜高知：高速バス「よさこい号」vs 特急南風徹底比較",
  description: "大阪・神戸から高知へ安く行くには？JR新幹線＋特急南風（岡山乗換）と直行高速バス「よさこい号」の料金・所要時間比較！ひろめ市場で藁焼きカツオの塩タタキ、桂浜、高知城を満喫する1泊2日モデルコース。",
  keywords: ["大阪", "神戸〜高知", "高速バス「よさこい号」vs", "ひろめ市場1泊2日モデルコース", "温泉宿", "宿泊予約", "楽天トラベル"],
  openGraph: {
    title: "大阪・神戸〜高知：高速バス「よさこい号」vs 特急南風徹底比較",
    description: "大阪・神戸から高知へ安く行くには？JR新幹線＋特急南風（岡山乗換）と直行高速バス「よさこい号」の料金・所要時間比較！ひろめ市場で藁焼きカツオの塩タタキ、桂浜、高知城を満喫する1泊2日モデルコース。",
    type: "article",
  },
  twitter: {
    card: "summary_large_image",
    title: "大阪・神戸〜高知：高速バス「よさこい号」vs 特急南風徹底比較",
    description: "大阪・神戸から高知へ安く行くには？JR新幹線＋特急南風（岡山乗換）と直行高速バス「よさこい号」の料金・所要時間比較！ひろめ市場で藁焼きカツオの塩タタキ、桂浜、高知城を満喫する1泊2日モデルコース。",
  }
};

function loadHotels() {
  try {
    const filePath = path.join(process.cwd(), "src", "data", "all_seasonal_rakuten_hotels.json");
    if (fs.existsSync(filePath)) {
      const data = JSON.parse(fs.readFileSync(filePath, "utf8"));
      return data["osaka-kochi-bus-vs-train-guide"]?.hotels || [];
    }
  } catch (e) {
    console.error("Failed to load hotels for osaka-kochi-bus-vs-train-guide", e);
  }
  return [];
}

export default function HighwayBusArticlePage() {
  const hotels = loadHotels();

  const tableData = [
  {
    "mode": "直行高速バス「よさこい号」（大阪/神戸〜高知駅）",
    "price": "片道 約3,500円〜6,200円（WEB割・早割あり）",
    "roundPrice": "往復 約7,000円〜11,000円",
    "duration": "約4時間45分（昼行便・夜行便）",
    "feature": "乗換なしで高知駅・はりまや橋へ直行！料金は電車の半額以下。",
    "recommendFor": "ひろめ市場飲み・坂本龍馬ファン・女子旅・コスパ派"
  },
  {
    "mode": "山陽新幹線＋JR特急南風（新大阪〜岡山〜高知）",
    "price": "片道 約11,500円（新幹線＋特急指定席）",
    "roundPrice": "往復 約23,000円",
    "duration": "約3時間30分（岡山乗換）",
    "feature": "瀬戸大橋と大歩危・小歩危の渓谷美を駆け抜ける土讃線特急。岡山駅で乗り換え。",
    "recommendFor": "時短重視・鉄道風景ファン・シニア"
  }
];
  const busDetails = {
  "busUrl": "https://hb.afl.rakuten.co.jp/hgc/54d2a438.4bc4abc2.54d2a439.aa1be583/?pc=https%3A%2F%2Ftravel.rakuten.co.jp%2Fbus%2F",
  "ctaText": "🚌 楽天トラベルで「大阪・神戸 ⇄ 高知」の高速バス最安値を検索・予約する",
  "points": [
    "阪急梅田・なんば・新大阪・神戸三宮から高知駅BT・はりまや橋へ毎日直行便が運行。",
    "高知道経由で四国山地を貫くダイナミックなハイウェイドライブ。",
    "はりまや橋バス停は「ひろめ市場」や帯屋町商店街まで徒歩数分の超好立地！"
  ]
};
  const itinerary = [
  {
    "day": "1日目（直行バスで高知着〜ひろめ市場で藁焼きカツオ塩タタキ〜高知城）",
    "steps": [
      {
        "time": "08:00",
        "title": "阪急梅田から高速バス「よさこい号」乗車",
        "desc": "明石海峡大橋・四国山地を越えて南国高知へ。途中吉野川SAで休憩。"
      },
      {
        "time": "12:45",
        "title": "高知はりまや橋到着＆「ひろめ市場」へ直行",
        "desc": "「明神丸」や「やいろ亭」で豪快に炎で炙る本場の藁焼きカツオの塩タタキとビールで乾杯！"
      },
      {
        "time": "14:30",
        "title": "現存天守・日本唯一の本丸御殿が現存する「高知城」",
        "desc": "追手門と天守閣が1枚の写真に収まる名城。天守最上階から高知市内を一望。"
      },
      {
        "time": "16:30",
        "title": "高知駅前・はりまや橋周辺の天然温泉大浴場付きホテルチェックイン",
        "desc": "バス移動の疲れを天然温泉でリフレッシュ。"
      },
      {
        "time": "18:30",
        "title": "帯屋町の屋台・居酒屋で「ウツボ唐揚げ・屋台餃子」＆土佐鶴",
        "desc": "「安兵衛」で注文後に手包みして焼き上げるパリパリの屋台餃子と土佐の辛口地酒。"
      }
    ]
  },
  {
    "day": "2日目（坂本龍馬像の「桂浜」〜日曜市またはお土産巡り〜帰阪）",
    "steps": [
      {
        "time": "08:30",
        "title": "MY遊バスで月の名所「桂浜（かつらはま）」へ",
        "desc": "太平洋を遠く見つめる巨大な坂本龍馬銅像と、弓状に広がる美しい白砂青松の海岸。"
      },
      {
        "time": "11:30",
        "title": "桂浜海のテラスでおしゃれランチ＆土佐ジロープリン",
        "desc": "土佐ジローの濃厚卵を使ったオムライスとスイーツを海を眺めながら堪能。"
      },
      {
        "time": "14:00",
        "title": "高知駅「とさ屋」でお土産ショッピング",
        "desc": "「ミレービスケット」「かんざし」「塩けんぴ」「ゆずポン酢」を購入。"
      },
      {
        "time": "15:30",
        "title": "高知駅から高速バス乗車〜神戸・大阪へ",
        "desc": "夕方の直行バスで夜20時頃に大阪・梅田へ帰還。"
      }
    ]
  }
];


  const jsonLdArticle = {
    "@context": "https://schema.org",
    "@type": "Article",
    "headline": "【大阪・神戸〜高知】高速バス「よさこい号」vs 特急南風徹底比較！片道3,500円〜行くカツオのタタキ＆ひろめ市場1泊2日モデルコース ｜ 日本全国・旅宿クラウド",
    "description": "大阪・神戸から高知へ安く行くには？JR新幹線＋特急南風（岡山乗換）と直行高速バス「よさこい号」の料金・所要時間比較！ひろめ市場で藁焼きカツオの塩タタキ、桂浜、高知城を満喫する1泊2日モデルコース。",
    "url": "https://croud-travel.pages.dev/osaka-kochi-bus-vs-train-guide/",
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
      { "@type": "ListItem", "position": 2, "name": "【大阪・神戸〜高知】高速バス「よさこい号」vs 特急南風徹底比較！片道3,500円〜行くカツオのタタキ＆ひろめ市場1泊2日モデルコース ｜ 日本全国・旅宿クラウド", "item": "https://croud-travel.pages.dev/osaka-kochi-bus-vs-train-guide/" }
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
              南国土佐・坂本龍馬直行比較
            </span>
            <span className="text-[10px] md:text-xs font-bold bg-white/10 text-white/90 px-3 py-1 rounded-full">
              交通手段の徹底比較＆最適ルート
            </span>
          </div>
          <h1 className="text-2xl md:text-4xl font-black font-journal-serif tracking-tight leading-tight text-white">「大阪・神戸〜高知」高速バス「よさこい号」vs 特急南風徹底比較！片道3,500円〜行くカツオのタタキ＆ひろめ市場1泊2日モデルコース</h1>
        <div className="my-2 flex items-center justify-center gap-2">
          <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded text-[11px] font-bold bg-stone-800 text-amber-400 border border-amber-500/30">
            <span>PR</span>
            <span>※本記事にはプロモーション（広告）が含まれています。</span>
          </span>
          <span className="text-xs text-stone-400 ml-2">最終更新日: 2026年11月30日</span>
        </div>
          <p className="text-xs md:text-sm text-cyan-100/90 leading-relaxed font-medium">
            新幹線＋特急南風（岡山乗り換え）だと大阪〜高知は約11,500円（約3時間30分）。一方、直行高速バス「よさこい号」なら梅田・三宮から乗り換えゼロ・片道約3,500円〜6,000円（約4時間45分・夜行便あり）！名物ひろめ市場での昼飲みと太平洋の絶景を満喫する土佐旅。
          </p>
        </div>
      </div>
      <div className="max-w-5xl mx-auto px-4 sm:px-6 my-6">
        <ShareButtons title={"大阪・神戸〜高知：高速バス「よさこい号」vs 特急南風徹底比較"} url={"https://croud-travel.pages.dev/osaka-kochi-bus-vs-train-guide/"} />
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
          <h2 className="text-xl md:text-2xl font-black font-journal-serif text-slate-900">ひろめ市場・はりまや橋徒歩圏内！天然温泉大浴場付き人気ホテル</h2>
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
        <ShareButtons title={"大阪・神戸〜高知：高速バス「よさこい号」vs 特急南風徹底比較"} url={"https://croud-travel.pages.dev/osaka-kochi-bus-vs-train-guide/"} />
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
      <HubRelatedPosts currentSlug="osaka-kochi-bus-vs-train-guide" />
</div>
  );
}
