import ShareButtons from "@/app/components/ShareButtons";
import HubRelatedPosts from "@/app/components/HubRelatedPosts";
import { Metadata } from "next";
import Link from "next/link";
import fs from "fs";
import path from "path";
import SpecialCouponBanner from "@/app/components/SpecialCouponBanner";

export const metadata: Metadata = {
  alternates: { canonical: "https://croud-travel.pages.dev/sapporo-shime-parfait-late-night-guide/" },
  title: "札幌 すすきの夜パフェ＆深夜ラーメンおすすめ店：深夜2時まで営業！飲んだ後のシメ文化完全攻略",
  description:
    "札幌独自の夜文化「シメパフェ」の名店を厳選！旬の北海道フルーツとアイスが美しいアートパフェ、深夜行列のできる味噌ラーメン、すすきのの繁華街から歩いて帰れる大浴場＆サウナ付きホテル。",
  keywords: ["札幌", "すすきの夜パフェ", "深夜ラーメンおすすめ店", "温泉宿", "宿泊予約", "楽天トラベル", "国内旅行"],
  openGraph: {
    title: "札幌 すすきの夜パフェ＆深夜ラーメンおすすめ店：深夜2時まで営業！飲んだ後のシメ文化完全攻略",
    description: "札幌独自の夜文化「シメパフェ」の名店を厳選！旬の北海道フルーツとアイスが美しいアートパフェ、深夜行列のできる味噌ラーメン、すすきのの繁華街から歩いて帰れる大浴場＆サウナ付きホテル。",
    type: "article",
  },
  twitter: {
    card: "summary_large_image",
    title: "札幌 すすきの夜パフェ＆深夜ラーメンおすすめ店：深夜2時まで営業！飲んだ後のシメ文化完全攻略",
    description: "札幌独自の夜文化「シメパフェ」の名店を厳選！旬の北海道フルーツとアイスが美しいアートパフェ、深夜行列のできる味噌ラーメン、すすきのの繁華街から歩いて帰れる大浴場＆サウナ付きホテル。",
  }
};

interface Hotel {
  hotelNo: number;
  hotelName: string;
  hotelSpecial?: string;
  hotelImageUrl?: string;
  hotelMinCharge?: number;
  affiliateUrl: string;
  address1?: string;
  address2?: string;
  access?: string;
  nearestStation?: string;
  reviewAverage?: number;
  reviewCount?: number;
}

function loadHotels(): Hotel[] {
  try {
    const filePath = path.join(process.cwd(), "src", "data", "all_seasonal_rakuten_hotels.json");
    if (fs.existsSync(filePath)) {
      const data = JSON.parse(fs.readFileSync(filePath, "utf8"));
      // 当該キーからホテルを取得し、もし札幌以外のホテルが混ざっている場合は北海道・札幌のホテルに限定
      const currentList: Hotel[] = data["sapporo-shime-parfait-late-night-guide"]?.hotels || [];
      const sapporoFiltered = currentList.filter(
        (h) => h.address1 === "北海道" || h.nearestStation?.includes("すすきの") || h.nearestStation?.includes("札幌")
      );

      // 3軒以上のリッチな表示にするため、別キーの札幌厳選ホテルをフォールバック補完
      if (sapporoFiltered.length < 3 && data["hokkaido-travel-budget-plan"]?.hotels) {
        for (const h of data["hokkaido-travel-budget-plan"].hotels) {
          if (
            (h.address1 === "北海道" && (h.address2?.includes("札幌") || h.nearestStation?.includes("すすきの"))) &&
            !sapporoFiltered.some((item) => item.hotelNo === h.hotelNo)
          ) {
            sapporoFiltered.push(h);
            if (sapporoFiltered.length >= 3) break;
          }
        }
      }
      return sapporoFiltered;
    }
  } catch (e) {
    console.error("Failed to load hotels for sapporo-shime-parfait-late-night-guide", e);
  }
  return [];
}

export default function SapporoShimeParfaitLateNightGuidePage() {
  const hotels = loadHotels();

  // シメパフェの名店厳選
  const parfaitShops = [
    {
      num: "PARFAIT 01",
      name: "夜パフェ専門店 パフェテリア パル（Parfaiteria PaL）",
      genre: "シメパフェ文化の発祥牽引店・芸術的アセンブル",
      hours: "18:00〜翌2:00（L.O. 翌1:30）",
      access: "地下鉄南北線「すすきの駅」2番出口から徒歩約3分（第3グリーンビル6F）",
      price: "¥1,800〜¥2,600（ドリンクセット推奨）",
      description:
        "札幌の夜パフェブームを全国区に押し上げた立役者。旬の和洋果実、ほろ苦いソルベ、スパイスジュレ、サクサクのメレンゲなどが緻密に計算されたグラスは、もはや食べる現代アート。甘さ控えめで酸味とビター感のバランスが極上で、ビールやウイスキーを飲んだ後のシメに信じられないほどスッキリと馴染みます。",
      menu: "『ピスタチオとチョコレートのパフェ』『季節限定の洋梨とゴルゴンゾーラ』",
      hack: "金・土の22時以降はエレベーター前まで行列必至。19時前後の1次会終わりのタイミング、または深夜1時前の来店が穴場。"
    },
    {
      num: "PARFAIT 02",
      name: "パフェ、珈琲、酒、佐藤（さとう）",
      genre: "和と洋の調和・自家製アイスクリームの極み",
      hours: "火〜木 18:00〜24:00 / 金 18:00〜翌2:00 / 土 13:00〜翌2:00 / 日 13:00〜24:00",
      access: "地下鉄「豊水すすきの駅」1番出口徒歩2分 / すすきの駅徒歩5分（狸小路1丁目路地裏）",
      price: "¥1,600〜¥2,400",
      description:
        "路地裏の引き戸を開けると現れる、和モダンで洗練された大人の隠れ家空間。ソフトクリームからソルベ、ムース、焼き菓子に至るまですべて自家製にこだわり抜く姿勢が熱烈なファンを生んでいます。ネルドリップ珈琲や日本酒とのペアリングも提案してくれます。",
      menu: "『塩キャラメルとピスタチオ』『ショコラ〜カシスとヘーゼルナッツ〜』",
      hack: "店舗向かいに姉妹店「佐藤堂」もあり。混雑時は整理券LINE呼び出しシステムを活用して狸小路を散策するのが吉。"
    },
    {
      num: "PARFAIT 03",
      name: "イニシャル サッポロ（INITIAL Sapporo）",
      genre: "厳選北海道産フルーツ×カクテルペアリング",
      hours: "15:00〜24:00（金土祝前日は翌1:00まで営業）",
      access: "地下鉄「すすきの駅」徒歩3分（狸小路5丁目沿いビル2F）",
      price: "¥1,700〜¥2,500",
      description:
        "北海道産の新鮮な苺やメロン、柑橘類を惜しみなくグラスの縁まで美しく飾り付けたデザイン性の高いパフェが評判。アルコール入りの大人のジュレやリキュールを使用したグラニテなど、お酒とのマリアージュを追求したメニューが揃っています。",
      menu: "『贅沢いちごのパルフェ』『ショコラ・バナーヌ』",
      hack: "広々とした店内はカウンター席とテーブル席があり、落ち着いた照明でデートや女子旅のシメに最適。"
    }
  ];

  // 深夜ラーメン＆シメグルメ
  const ramenSpots = [
    {
      num: "RAMEN 01",
      name: "麺屋 雪風（ゆきかぜ） すすきの本店",
      genre: "濃厚白湯味噌×炙りチャーシュー",
      hours: "18:00〜翌3:00（スープ完売次第終了）",
      access: "地下鉄南北線「すすきの駅」徒歩約4分（南7条西4丁目）",
      price: "¥950〜¥1,200",
      description:
        "すすきのの夜を締めくくるラーメンとして圧倒的人気を誇る名店。豚骨・鶏白湯・煮干しをじっくり煮込み、特製味噌ダレと合わせたスープはクリーミーで濃厚ながらしつこさが一切ありません。縮れ中太麺にスープが絡みつき、冷え切った身体に染み渡ります。"
    },
    {
      num: "RAMEN 02",
      name: "元祖さっぽろラーメン横丁（ひぐま / 白樺山荘など）",
      genre: "伝統の札幌味噌ラーメン集合横丁",
      hours: "各店舗により異なる（多くの店舗が翌2:00〜3:00まで営業）",
      access: "すすきの駅徒歩3分（南5条西3丁目 第4グリーンビル裏）",
      price: "¥900〜¥1,300",
      description:
        "昭和の風情を残す細い路地に約17軒のラーメン専門店が軒を連ねる聖地。ニンニクがガツンと効いた味噌やバターコーンラーメンなど、深夜でも湯気と威勢のいい掛け声に包まれています。"
    },
    {
      num: "SOBA 03",
      name: "いらの蕎麦・深夜の立ち食いそば / 24時間食堂",
      genre: "胃にやさしい出汁とハイボールの最終終着点",
      hours: "深夜〜早朝営業",
      access: "すすきの中心街各所",
      price: "¥600〜¥1,000",
      description:
        "パフェやラーメンのさらに後、午前3時を回って胃袋を優しく労わりたいときの最終手段。熱々の鰹出汁と甘辛い油揚げが、北国の夜遊びのラストを温かく包み込みます。"
    }
  ];

  // すすきの夜遊びサバイバル＆朝風呂ハック
  const lateNightHacks = [
    {
      step: "21:30",
      action: "ジンギスカン or 海鮮居酒屋で1次会完了",
      detail: "すすきのの夜はここからが本番。アルコールが適度に回った状態でパフェの整理券状況をチェック。"
    },
    {
      step: "22:15",
      action: "夜パフェ専門店で大人のシメスイーツ",
      detail: "甘酸っぱい果実ソルベとカクテルで口内をリセット。深夜の背徳感と至高のビジュアルに浸る時間。"
    },
    {
      step: "24:00",
      action: "夜風に吹かれながら深夜ラーメンへハシゴ",
      detail: "雪風やラーメン横丁で熱々の濃厚味噌スープをすする。寒冷地ならではの体温上昇を実感。"
    },
    {
      step: "01:30",
      action: "すすきの駅徒歩圏ホテルで大浴場＆サウナ直行",
      detail: "タクシー不要の徒歩圏ホテルへ。ヒノキ風呂やサウナで汗を流せば、翌朝の二日酔いもすっきり撃退！"
    }
  ];


  const jsonLdArticle = {
    "@context": "https://schema.org",
    "@type": "Article",
    "headline": "【札幌 すすきの夜パフェ＆深夜ラーメンおすすめ店】深夜2時まで営業！飲んだ後のシメ文化完全攻略",
    "description": "札幌独自の夜文化「シメパフェ」の名店を厳選！旬の北海道フルーツとアイスが美しいアートパフェ、深夜行列のできる味噌ラーメン、すすきのの繁華街から歩いて帰れる大浴場＆サウナ付きホテル。",
    "url": "https://croud-travel.pages.dev/sapporo-shime-parfait-late-night-guide/",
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
      { "@type": "ListItem", "position": 2, "name": "【札幌 すすきの夜パフェ＆深夜ラーメンおすすめ店】深夜2時まで営業！飲んだ後のシメ文化完全攻略", "item": "https://croud-travel.pages.dev/sapporo-shime-parfait-late-night-guide/" }
    ]
  };

  return (
    <main className="min-h-screen bg-slate-950 text-slate-100 selection:bg-teal-500 selection:text-slate-950 font-sans pb-24">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify({"@context":"https://schema.org","@type":"FAQPage","mainEntity":[{"@type": "Question", "name": "Q. 「深夜2時まで営業！飲んだ後のシメ文化完全攻略」を効率よく巡るコツは？", "acceptedAnswer": {"@type": "Answer", "text": "A. 札幌 すすきの夜パフェ＆深夜ラーメンおすすめ店：深夜2時まで営業！飲んだ後のシメ文化完全攻略では、最寄り駅からの送迎バス運行時間やチェックイン時刻（通常15:00）から逆算し、午前中に主要な景勝地・寺社・市場を巡り、午後は宿の天然温泉や地元食材の会席料理をゆっくり堪能する行程が最も満足度の高い回り方です。"}}, {"@type": "Question", "name": "Q. 事前準備や持ち物で注意すべきポイントは？", "acceptedAnswer": {"@type": "Answer", "text": "A. 楽天トラベルで予約する際は、無料駐車場の台数・予約要否、露天風呂付き客室や部屋食プランの有無、そして5と0のつく日クーポンや早期割引プランの対象期間を事前に比較確認しておくと安心です。"}}]}) }}
      />
      {/* ヒーローセクション（ナイトティール＆オーロラ調） */}
      <section className="relative overflow-hidden bg-gradient-to-b from-teal-950/70 via-slate-900 to-slate-950 pt-16 pb-20 border-b border-teal-500/20">
        <div className="absolute inset-0 opacity-15 bg-[radial-gradient(#14b8a6_1px,transparent_1px)] [background-size:22px_22px] pointer-events-none" />
        <div className="max-w-4xl mx-auto px-4 sm:px-6 relative z-10">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-teal-500/10 border border-teal-500/30 text-teal-300 text-xs font-semibold mb-4 tracking-wide">
            <span className="animate-pulse">🍨</span> 北の歓楽街が育んだ唯一無二のナイトカルチャー
          </div>
          <h1 className="text-2xl sm:text-4xl font-extrabold text-white tracking-tight leading-snug mb-5">「札幌 すすきの夜パフェ＆深夜ラーメンおすすめ店」 <span className="block text-teal-400 mt-2 text-xl sm:text-3xl font-black"> 深夜2時まで営業！飲んだ後のシメ文化完全攻略 </span></h1>
        <div className="my-2 flex items-center justify-center gap-2">
          <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded text-[11px] font-bold bg-stone-800 text-amber-400 border border-amber-500/30">
            <span>PR</span>
            <span>※本記事にはプロモーション（広告）が含まれています。</span>
          </span>
          <span className="text-xs text-stone-400 ml-2">最終更新日: 2026年11月30日</span>
        </div>
          <p className="text-slate-300 text-sm sm:text-base leading-relaxed mb-6">
            「飲んだ後のシメはお酒ではなくパフェ」。札幌で定着したシメパフェ文化は、
            旬の北海道ミルクやフルーツ、カクテルジュレを組み合わせた極上のアートスイーツ体験です。
            深夜行列が絶えない濃厚味噌ラーメンから、歩いて帰れる大浴場＆サウナ付きホテルまで、
            すすきのの夜を最高に楽しむための完全攻略ガイドをお届けします。
          </p>

          {/* クイックサマリータグ */}
          <div className="flex flex-wrap gap-2 text-xs">
            <span className="px-3 py-1.5 rounded-lg bg-teal-950/80 border border-teal-500/40 text-teal-200">
              🍨 パフェテリア パル / 佐藤
            </span>
            <span className="px-3 py-1.5 rounded-lg bg-teal-950/80 border border-teal-500/40 text-teal-200">
              🍜 深夜3時まで営業の行列ラーメン「雪風」
            </span>
            <span className="px-3 py-1.5 rounded-lg bg-teal-950/80 border border-teal-500/40 text-teal-200">
              🍸 バー感覚で楽しむお酒×パフェ
            </span>
            <span className="px-3 py-1.5 rounded-lg bg-teal-950/80 border border-teal-500/40 text-teal-200">
              🧖 すすきの駅前サウナ付ホテル
            </span>
          </div>
        </div>
      </section>
      <div className="max-w-5xl mx-auto px-4 sm:px-6 my-6">
        <ShareButtons title={"札幌 すすきの夜パフェ＆深夜ラーメンおすすめ店：深夜2時まで営業！飲んだ後のシメ文化完全攻略"} url={"https://croud-travel.pages.dev/sapporo-shime-parfait-late-night-guide/"} />
      </div>

      {/* コンテンツ本体 */}
      <div className="max-w-4xl mx-auto px-4 sm:px-6 mt-10 space-y-12">
        {/* キャンペーンバナー */}
        <SpecialCouponBanner variant="prominent" />

        {/* イントロ：なぜ札幌で「シメパフェ」なのか？ */}
        <section className="bg-slate-900/90 border border-teal-500/30 rounded-3xl p-6 sm:p-8 shadow-xl shadow-teal-950/20">
          <div className="flex items-center gap-3 mb-4">
            <span className="w-8 h-8 rounded-full bg-teal-500 text-slate-950 font-black flex items-center justify-center text-sm">
              ✨
            </span>
            <h2 className="text-lg sm:text-2xl font-bold text-white">なぜ札幌市民は飲んだ後に「夜パフェ」を食べるのか？</h2>
          </div>
          <div className="space-y-4 text-xs sm:text-sm text-slate-300 leading-relaxed">
            <p>
              酪農王国・北海道の濃厚で新鮮な生乳やアイスクリーム、冷涼な気候で育つベリー類。
              もともと上質な素材に恵まれていた札幌のバーテンダーやパティシエたちが、
              「お酒を飲んだ後の口内を爽やかにリセットできる、甘さ控えめでビターなパフェ」を開発したのがシメパフェの始まりです。
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-2">
              <div className="p-4 rounded-2xl bg-slate-950/70 border border-teal-900/50">
                <span className="text-teal-400 font-bold block mb-1">特徴 ①：甘さ控えめ＆ソルベ中心の構成</span>
                生クリームを過剰に使わず、柑橘ソルベや洋酒ジュレ、ハーブを多用。飲酒後でもスルスル完食できます。
              </div>
              <div className="p-4 rounded-2xl bg-slate-950/70 border border-teal-900/50">
                <span className="text-teal-400 font-bold block mb-1">特徴 ②：深夜2時・3時まで開いている専門店</span>
                居酒屋やジンギスカンの2次会・3次会として機能するよう、バー顔負けの酒類や照明設計がなされています。
              </div>
            </div>
          </div>
        </section>

        {/* メイン1：夜パフェ名店3選 */}
        <section className="space-y-6">
          <div className="border-b border-teal-500/30 pb-3">
            <h2 className="text-xl sm:text-3xl font-extrabold text-white flex items-center gap-3"><span className="text-teal-400 font-mono">PARFAIT</span>
              すすきのの夜を彩る！極上シメパフェ名店3選</h2>
            <p className="text-xs sm:text-sm text-slate-400 mt-1">
              深夜2時まで営業。視覚と味覚を刺激する大人の芸術パフェ
            </p>
          </div>

          <div className="space-y-6">
            {parfaitShops.map((shop, idx) => (
              <div
                key={idx}
                className="bg-slate-900/80 border border-slate-800 hover:border-teal-500/50 transition rounded-3xl p-6 sm:p-7 shadow-lg"
              >
                <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                  <div className="flex items-center gap-3">
                    <span className="px-3 py-1 rounded-md bg-teal-500 text-slate-950 font-mono font-black text-xs">
                      {shop.num}
                    </span>
                    <span className="text-xs font-semibold px-2.5 py-0.5 rounded-full bg-slate-800 text-teal-300 border border-teal-900/60">
                      {shop.genre}
                    </span>
                  </div>
                  <div className="text-xs text-slate-400">
                    <span className="text-teal-300 font-mono font-semibold">⏰ {shop.hours}</span>
                  </div>
                </div>

                <h3 className="text-lg sm:text-xl font-bold text-white mb-2">{shop.name}</h3>

                <p className="text-xs sm:text-sm text-slate-300 leading-relaxed mb-4">
                  {shop.description}
                </p>

                <div className="bg-slate-950/80 border border-teal-900/50 p-3.5 rounded-2xl space-y-2 mb-3 text-xs">
                  <div>
                    <span className="text-teal-400 font-bold">🍨 代表メニュー例:</span>{" "}
                    <span className="text-slate-300">{shop.menu}</span>
                  </div>
                  <div>
                    <span className="text-teal-400 font-bold">💡 並び回避ハック:</span>{" "}
                    <span className="text-slate-300">{shop.hack}</span>
                  </div>
                </div>

                <div className="text-[11px] text-slate-400 flex items-center gap-1.5">
                  <span>📍</span>
                  <span>{shop.access}</span>
                  <span className="ml-auto font-mono text-teal-300">{shop.price}</span>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* メイン2：深夜ラーメン＆温かいシメ */}
        <section className="space-y-6">
          <div className="border-b border-teal-500/30 pb-3">
            <h2 className="text-xl sm:text-3xl font-extrabold text-white flex items-center gap-3"><span className="text-teal-400 font-mono">RAMEN</span>
              深夜の身体を芯から温める！すすきの深夜麺3選</h2>
            <p className="text-xs sm:text-sm text-slate-400 mt-1">
              パフェとハシゴも可能！深夜2時・3時でも熱気の冷めない名店たち
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {ramenSpots.map((item, idx) => (
              <div
                key={idx}
                className="bg-slate-900/80 border border-slate-800 p-5 rounded-3xl flex flex-col justify-between"
              >
                <div>
                  <span className="text-teal-400 text-xs font-mono font-bold block mb-1">
                    {item.num}
                  </span>
                  <h4 className="text-base font-bold text-white mb-1.5">{item.name}</h4>
                  <span className="text-[11px] text-teal-300/90 font-medium block mb-3">
                    {item.genre}
                  </span>
                  <p className="text-xs text-slate-300 leading-relaxed mb-4">{item.description}</p>
                </div>
                <div className="pt-3 border-t border-slate-800 text-[11px] text-slate-400">
                  <div>⏰ {item.hours}</div>
                  <div className="text-teal-300 font-mono mt-0.5">💰 {item.price}</div>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* すすきの夜遊びタイムライン */}
        <section className="bg-gradient-to-br from-teal-950/40 via-slate-900 to-slate-950 border border-teal-500/30 rounded-3xl p-6 sm:p-8">
          <h2 className="text-xl sm:text-2xl font-bold text-white mb-2 flex items-center gap-2">翌朝も爽快！「すすきの夜遊び〜サウナ就寝」モデルコース</h2>
          <p className="text-xs sm:text-sm text-slate-400 mb-6">
            深夜2時まで遊んでも翌日バテないためのベストルート
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4">
            {lateNightHacks.map((hack, idx) => (
              <div
                key={idx}
                className="p-4 rounded-2xl bg-slate-950/70 border border-slate-800 flex flex-col justify-between"
              >
                <div>
                  <span className="text-teal-400 font-mono font-black text-sm block mb-1">
                    {hack.step}
                  </span>
                  <h4 className="text-xs sm:text-sm font-bold text-white mb-2">{hack.action}</h4>
                  <p className="text-xs text-slate-300 leading-relaxed">{hack.detail}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* 楽天トラベルホテル紹介セクション */}
        <section className="space-y-6">
          <div className="border-b border-teal-500/30 pb-3">
            <div className="flex items-center justify-between flex-wrap gap-2">
              <div>
                <h2 className="text-xl sm:text-3xl font-extrabold text-white flex items-center gap-3">すすきの繁華街から歩いて帰れる！大浴場＆サウナ付きホテル</h2>
                <p className="text-xs sm:text-sm text-slate-400 mt-1">
                  深夜のシメパフェ・ラーメン後も徒歩数分でベッドイン！朝食いくら食べ放題宿も
                </p>
              </div>
              <span className="text-xs font-semibold px-3 py-1 bg-teal-500/20 text-teal-300 rounded-full border border-teal-500/40">
                楽天トラベル厳選
              </span>
            </div>
          </div>

          {hotels.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {hotels.map((hotel) => {
                const minCharge = hotel.hotelMinCharge ? hotel.hotelMinCharge.toLocaleString() : null;
                return (
                  <div
                    key={hotel.hotelNo}
                    className="bg-slate-900/90 border border-slate-800 hover:border-teal-500/60 transition-all duration-300 rounded-3xl overflow-hidden flex flex-col justify-between shadow-xl"
                  >
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLdArticle) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLdBreadcrumb) }} />
                    <div>
                      {hotel.hotelImageUrl && (
                        <div className="relative h-48 w-full overflow-hidden bg-slate-800">
                          <img
                            src={hotel.hotelImageUrl}
                            alt={hotel.hotelName}
                            className="w-full h-full object-cover group-hover:scale-105 transition duration-500"
                            loading="eager" fetchPriority="high"
                          />
                          {hotel.reviewAverage && (
                            <div className="absolute top-3 right-3 bg-slate-950/85 backdrop-blur-md px-2.5 py-1 rounded-full text-teal-400 text-xs font-black border border-teal-500/30 flex items-center gap-1 shadow">
                              <span>★</span>
                              <span>{hotel.reviewAverage.toFixed(1)}</span>
                              {hotel.reviewCount && (
                                <span className="text-[10px] text-slate-400">({hotel.reviewCount})</span>
                              )}
                            </div>
                          )}
                        </div>
                      )}

                      <div className="p-5 sm:p-6">
                        <div className="flex items-center gap-2 text-xs text-teal-400/90 mb-2 font-medium">
                          <span>📍</span>
                          <span>最寄り: {hotel.nearestStation || "すすきの駅"}</span>
                          {hotel.address1 && (
                            <span className="text-slate-400">
                              ({hotel.address1}
                              ,{hotel.address2 ? ` ${hotel.address2}` : ""})
                            </span>
                          )}
                        </div>

                        <h3 className="text-base sm:text-lg font-bold text-white mb-2 leading-snug">{hotel.hotelName}</h3>

                        {hotel.hotelSpecial && (
                          <p className="text-xs text-slate-300 mb-3 leading-relaxed">
                            {hotel.hotelSpecial}
                          </p>
                        )}

                        ,{hotel.access && (
                          <p className="text-[11px] text-slate-400">
                            🚶 {hotel.access}
                          </p>
                        )}
                      </div>
                    </div>

                    <div className="p-5 pt-0 border-t border-slate-800/80 mt-2 flex items-center justify-between">
                      <div>
                        <span className="text-[10px] text-slate-400 block">参考最安料金（目安）</span>
                        <span className="text-base sm:text-lg font-black text-teal-400">
                          {minCharge ? `¥${minCharge}〜` : "プラン確認"}
                        </span>
                      </div>
                      <a
                        href={hotel.affiliateUrl}
                        target="_blank"
                        rel="sponsored noopener noreferrer"
                        className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-gradient-to-r from-teal-500 to-emerald-600 hover:from-teal-600 hover:to-emerald-700 text-slate-950 font-extrabold text-xs sm:text-sm shadow-md hover:shadow-teal-500/20 transition transform hover:-translate-y-0.5"
                      >
                        <span>空室・サウナ付プランを見る</span>
                        <span>→</span>
                      </a>
                    </div>
                  </div>
                );
              })}
            </div>
          ) : (
            <div className="bg-slate-900 rounded-2xl p-8 text-center text-slate-200">
              現在、札幌・すすきのエリアのおすすめ宿泊プランを読み込み中です。
            </div>
          )}
        </section>

        {/* 内部リンク回遊ブロック */}
        <section className="pt-8 border-t border-slate-800">
          <div className="bg-slate-900/60 border border-slate-800 rounded-2xl p-6 text-center">
            <h3 className="text-sm font-bold text-slate-300 mb-4">あわせて読みたい北海道旅行ガイド</h3>
            <div className="flex flex-col sm:flex-row justify-center items-center gap-4">
              <Link
                href="/hokkaido-travel-budget-plan/"
                className="text-xs sm:text-sm font-semibold text-teal-400 hover:text-teal-300 underline underline-offset-4"
              >
                【北海道旅行 費用】札幌・小樽2泊3日の総額予算シミュレーション
              </Link>
              <span className="hidden sm:inline text-slate-600">|</span>
              <Link
                href="/hokkaido-winter-shoes-clothing-mistakes-guide/"
                className="text-xs sm:text-sm font-semibold text-teal-400 hover:text-teal-300 underline underline-offset-4"
              >
                【北海道の冬服装】転ばないスノーブーツ＆夜間防寒着の選び方
              </Link>
            </div>
          </div>
        </section>
      </div>
        

        {/* FAQ Section */}
        <section className="bg-stone-50 rounded-2xl p-6 md:p-10 border border-stone-200/80 mb-10">
          <div className="flex items-center gap-3 mb-6">
            <div className="w-2.5 h-8 bg-amber-500 rounded-full" />
            <h2 className="text-2xl md:text-3xl font-bold text-stone-900">よくある質問（FAQ）と深夜2時まで営業！飲んだ後のシメ文化完全攻略の旅ノウハウ</h2>
          </div>
          <div className="space-y-4">
            <details className="bg-white p-4 md:p-6 rounded-xl border border-stone-200/60 group">
              <summary className="font-bold text-stone-900 cursor-pointer flex items-center justify-between text-sm md:text-base">
                <span>Q. 「深夜2時まで営業！飲んだ後のシメ文化完全攻略」を効率よく巡るコツは？</span>
                <span className="text-amber-500 font-bold group-open:rotate-180 transition-transform">▼</span>
              </summary>
              <p className="mt-3 text-xs md:text-sm text-stone-600 leading-relaxed">
                A. 札幌 すすきの夜パフェ＆深夜ラーメンおすすめ店：深夜2時まで営業！飲んだ後のシメ文化完全攻略では、最寄り駅からの送迎バス運行時間やチェックイン時刻（通常15:00）から逆算し、午前中に主要な景勝地・寺社・市場を巡り、午後は宿の天然温泉や地元食材の会席料理をゆっくり堪能する行程が最も満足度の高い回り方です。
              </p>
            </details>
            <details className="bg-white p-4 md:p-6 rounded-xl border border-stone-200/60 group">
              <summary className="font-bold text-stone-900 cursor-pointer flex items-center justify-between text-sm md:text-base">
                <span>Q. 事前準備や持ち物で注意すべきポイントは？</span>
                <span className="text-amber-500 font-bold group-open:rotate-180 transition-transform">▼</span>
              </summary>
              <p className="mt-3 text-xs md:text-sm text-stone-600 leading-relaxed">A. 楽天トラベルで予約する際は、無料駐車場の台数・予約要否、露天風呂付き客室や部屋食プランの有無、そして5と0のつく日クーポンや早期割引プランの対象期間を事前に比較確認しておくと安心です。
              </p>
            </details>
          </div>
        </section>

        {/* Internal Link Mesh: Related Features & Prefectures */}
        <section className="bg-white rounded-2xl p-6 md:p-10 shadow-sm border border-stone-200/80">
          <div className="flex items-center gap-3 mb-6">
            <div className="w-2.5 h-8 bg-amber-500 rounded-full" />
            <h2 className="text-xl md:text-2xl font-bold text-stone-900">あわせて読みたい人気特集＆全国エリアガイド</h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4 mb-8">
            <a href="/furusato-tax-hokkaido-kushiro-akan-autumn-stay/" className="block p-4 rounded-xl bg-stone-50 hover:bg-amber-50 border border-stone-200 transition group">
              <span className="text-[10px] font-bold text-amber-700 block mb-1">関連特集ガイド</span>
              <span className="text-xs font-bold text-stone-800 group-hover:text-amber-800 leading-relaxed">北海道・阿寒湖温泉と釧路湿原の秋！マリモの森紅葉クルーズ＆鶴雅リゾート極上ビュッフェ</span>
            </a>
            <a href="/furusato-tax-noboribetsu-onsen-jigokudani-resort-stay/" className="block p-4 rounded-xl bg-stone-50 hover:bg-amber-50 border border-stone-200 transition group">
              <span className="text-[10px] font-bold text-amber-700 block mb-1">関連特集ガイド</span>
              <span className="text-xs font-bold text-stone-800 group-hover:text-amber-800 leading-relaxed">登別温泉をふるさと納税でお得に旅する！地獄谷の大パノラマ＆五大泉質温泉天国！巨大露天風呂と北海道ビュッフェガイド</span>
            </a>
            <a href="/hokkaido-hakodate-motomachi-goryokaku-nightview-stay/" className="block p-4 rounded-xl bg-stone-50 hover:bg-amber-50 border border-stone-200 transition group">
              <span className="text-[10px] font-bold text-amber-700 block mb-1">関連特集ガイド</span>
              <span className="text-xs font-bold text-stone-800 group-hover:text-amber-800 leading-relaxed">北海道・函館＆五稜郭：世界三大夜景・星形城郭＆朝市海鮮宿 厳選ガイド</span>
            </a>
            <a href="/hokkaido-shiretoko-utoro-stay/" className="block p-4 rounded-xl bg-stone-50 hover:bg-amber-50 border border-stone-200 transition group">
              <span className="text-[10px] font-bold text-amber-700 block mb-1">関連特集ガイド</span>
              <span className="text-xs font-bold text-stone-800 group-hover:text-amber-800 leading-relaxed">北海道・世界遺産知床ウトロ：オホーツク流氷・知床五湖＆エゾシカ海鮮極上宿 厳選ガイド</span>
            </a>
          </div>
          <div className="pt-6 border-t border-stone-100">
            <h3 className="text-xs font-bold text-stone-400 uppercase tracking-wider mb-3">人気の都道府県から宿を探す</h3>
            <div className="flex flex-wrap gap-2">
              <Link
                href="/prefectures/niigata/"
                className="text-xs px-3 py-1.5 rounded-lg bg-stone-100 hover:bg-amber-500 hover:text-white text-stone-700 transition font-medium"
              >
                新潟県の宿・温泉
              </Link>
              <Link
                href="/prefectures/shimane/"
                className="text-xs px-3 py-1.5 rounded-lg bg-stone-100 hover:bg-amber-500 hover:text-white text-stone-700 transition font-medium"
              >
                島根県の宿・温泉
              </Link>
              <Link
                href="/prefectures/kochi/"
                className="text-xs px-3 py-1.5 rounded-lg bg-stone-100 hover:bg-amber-500 hover:text-white text-stone-700 transition font-medium"
              >
                高知県の宿・温泉
              </Link>
              <Link
                href="/prefectures/kyoto/"
                className="text-xs px-3 py-1.5 rounded-lg bg-stone-100 hover:bg-amber-500 hover:text-white text-stone-700 transition font-medium"
              >
                京都府の宿・温泉
              </Link>
            </div>
          
      <div className="max-w-5xl mx-auto px-4 sm:px-6 my-8">
        <ShareButtons title={"札幌 すすきの夜パフェ＆深夜ラーメンおすすめ店：深夜2時まで営業！飲んだ後のシメ文化完全攻略"} url={"https://croud-travel.pages.dev/sapporo-shime-parfait-late-night-guide/"} />
      </div>
      <HubRelatedPosts currentSlug="sapporo-shime-parfait-late-night-guide" />
</div>
        </section>

      </main>
  );
}
