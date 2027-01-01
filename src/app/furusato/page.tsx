import { Metadata } from "next";
import QuestBanner from "@/components/QuestBanner";
import { OG_DEFAULT_IMAGES } from "@/lib/ogDefaults";
import Link from "next/link";
import FloatingMobileCTA from "@/app/components/FloatingMobileCTA";
import ShareButtons from "@/app/components/ShareButtons";
import furusatoCatalog from "@/data/furusato_categories_catalog.json";

const baseUrl = process.env.NEXT_PUBLIC_BASE_URL || "https://croud-travel.pages.dev";
const AFFILIATE_FURUSATO_URL = "https://hb.afl.rakuten.co.jp/hgc/54d2a438.4bc4abc2.54d2a439.aa1be583/?pc=https%3A%2F%2Ftravel.rakuten.co.jp%2Fspecial%2Ffurusato%2F";

export const metadata: Metadata = {
  title: "2027年の旅行をふるさと納税で先に決めたい…宿泊クーポンの選び方",
  description: "2027年分のふるさと納税で宿泊クーポンを選ぶ前に、寄付額とクーポン額面、有効期限、除外日を確認したい人へ。2026年分寄付者はワンストップ申請書が2027年1月10日必着です。自治体ごとの条件は申込前に再確認してください。",
  keywords: [
    "楽天トラベル ふるさと納税",
    "ふるさと納税 宿泊クーポン",
    "ふるさと納税 最大30%割引",
    "ふるさと納税 旅行 クーポン",
    "ふるさと納税 高級旅館",
    "ふるさと納税 温泉宿",
    "実質2000円負担 ふるさと納税",
    "ふるさと納税 月別 おすすめ",
    "ふるさと納税 家族旅行",
    "ふるさと納税 露天風呂付き客室"
  ],
  alternates: { canonical: `${baseUrl}/furusato/` },
  openGraph: {
    title: "2027年の旅行をふるさと納税で先に決めたい…宿泊クーポンの選び方",
    description: "2027年分のふるさと納税で宿泊クーポンを選ぶ前に、寄付額とクーポン額面、有効期限、除外日を確認したい人へ。2026年分寄付者はワンストップ申請書が2027年1月10日必着です。自治体ごとの条件は申込前に再確認してください。",
    url: `${baseUrl}/furusato/`,
    siteName: "旅宿クラウド",
    type: "website",
    images: OG_DEFAULT_IMAGES,
  },
};

// 月別おすすめデータ
const MONTHLY_RECOMMENDATIONS = [
  {
    month: "1月・2月",
    title: "真冬の雪見露天風呂＆極上冬グルメ（カニ・フグ・寒ブリ）",
    tag: "真冬の温泉ごもり",
    description: "白銀の雪景色に包まれる絶景雪見風呂や、越前がに・松葉ガニ・とらふぐなど冬の味覚の王様を堪能する旅。寒さが厳しい季節だからこそ、ふるさと納税でワンランク上の名旅館へ。",
    popularAreas: ["北海道（登別・定山渓）", "東北（乳頭温泉・銀山温泉・秋保）", "北陸（加賀・山代・あわら）", "城崎・天橋立"],
    sampleBudget: "寄付額 50,000円〜150,000円（クーポン 15,000円〜45,000円分）"
  },
  {
    month: "3月・4月",
    title: "春の桜花爛漫＆早春の息吹を感じる温泉旅",
    tag: "桜・春の芽吹き",
    description: "桜の名所や庭園自慢の宿で、春の訪れを満喫。卒業旅行や新年度の門出祝いにも最適。気候も穏やかになり、露天風呂からの景色が最も華やかになる季節です。",
    popularAreas: ["京都（嵐山・東山）", "伊豆・熱海（河津桜・染井吉野）", "奈良・吉野山", "熊本（阿蘇・黒川温泉）"],
    sampleBudget: "寄付額 40,000円〜100,000円（クーポン 12,000円〜30,000円分）"
  },
  {
    month: "5月・6月",
    title: "初夏の新緑・絶景ドライブ＆爽快高原ステイ",
    tag: "新緑・避暑の先取り",
    description: "ゴールデンウィークの思い出作りや、初夏の眩しい青葉に包まれる森林浴リフレッシュ。混雑が落ち着く初夏の平日旅行にクーポンを使うのも賢い選択です。",
    popularAreas: ["軽井沢・草津温泉", "那須・日光・鬼怒川", "信州（上高地・白馬）", "富士五湖・箱根"],
    sampleBudget: "寄付額 30,000円〜80,000円（クーポン 9,000円〜24,000円分）"
  },
  {
    month: "7月・8月",
    title: "夏休みファミリー旅行＆南国ビーチ・高原リゾート",
    tag: "夏休み・水遊び・花火",
    description: "家族で楽しむプール付き大型リゾートや、沖縄の透明度抜群の美ら海、北海道の富良野ラベンダー畑。高単価になりがちな夏休みハイシーズンこそふるさと納税クーポンの割引恩恵が絶大。",
    popularAreas: ["沖縄本島・恩納村・宮古島", "北海道（富良野・美瑛・トマム）", "淡路島・白浜", "伊豆白浜・熱海花火"],
    sampleBudget: "寄付額 60,000円〜200,000円（クーポン 18,000円〜60,000円分）"
  },
  {
    month: "9月・10月",
    title: "錦秋の紅葉絶景＆実りの秋・贅沢グルメ三昧",
    tag: "紅葉・秋の美食",
    description: "山々が鮮やかに染まる紅葉グラデーションと、松茸・新米・ブランド牛・戻りカツオなど食欲の秋を堪能。涼しく過ごしやすい秋は、温泉めぐりや街歩きにも最高のベストシーズン。",
    popularAreas: ["日光・中禅寺湖", "信州・乗鞍・美ヶ原", "東北（八幡平・鳴子温泉）", "京都（洛北・高尾）"],
    sampleBudget: "寄付額 50,000円〜120,000円（クーポン 15,000円〜36,000円分）"
  },
  {
    month: "11月・12月",
    title: "2027年分の計画で先に決める旅のストック",
    tag: "計画の立てどき",
    description: "年間控除枠のラストスパート！「どこに寄付するか迷っている」「今年の枠を使い切りたい」方は、有効期限最長3年間の宿泊クーポンに変えておくのが一番損をしない鉄則ルートです。",
    popularAreas: ["全国47都道府県の全温泉地", "箱根・湯河原", "有馬温泉・城崎", "由布院・別府"],
    sampleBudget: "寄付額 50,000円〜300,000円以上（枠をまとめて消化）"
  }
];

// 目的別おすすめデータ
const PURPOSE_CATEGORIES = [
  {
    icon: "👑",
    title: "憧れの最高峰ラグジュアリー宿・老舗名旅館",
    desc: "一度は泊まってみたい名門旅館や5つ星リゾート。ふるさと納税で数万円のクーポンを活用すれば、普段は手の届かない憧れのスイートルームや離れの客室に手が届きます。",
    targets: ["結婚記念日・銀婚式", "親孝行・還暦祝い", "自分へのご褒美ステイ"],
    keywords: "離れ・専用庭園・バトラーサービス・客室半露天"
  },
  {
    icon: "♨️",
    title: "客室露天風呂・源泉かけ流し付きプライベート温泉",
    desc: "誰にも邪魔されず、24時間好きな時に名湯を満喫できる客室露天風呂。大浴場が苦手な方やおこもりステイを重視したいカップル・ご夫婦に絶大な人気を誇ります。",
    targets: ["カップル・夫婦旅行", "マタニティ旅行", "静寂を愛する大人の湯治"],
    keywords: "自家源泉・ウッドデッキ露天・オーシャンビュー風呂"
  },
  {
    icon: "👨‍👩‍👧‍👦",
    title: "子連れ歓迎・3世代で楽しむファミリーリゾート",
    desc: "キッズスペース、屋内温水プール、部屋食プラン、充実のバイキングなど、子どもも大人も大満足できる設備が充実した宿。旅行費用がかさむ家族旅行の家計を強力サポート。",
    targets: ["赤ちゃんの温泉デビュー", "小学生の夏休み", "祖父母との3世代旅行"],
    keywords: "ウェルカムベビーのお宿・ファミリールーム・バイキング"
  },
  {
    icon: "🥩",
    title: "ご当地の旬を極める贅沢グルメ旅（ブランド牛・海鮮）",
    desc: "米沢牛・飛騨牛・近江牛などの極上ブランド和牛や、朝獲れの伊勢海老・アワビ・寒ブリなど、その土地でしか味わえない極上料理を懐石や炭火焼きで贅沢にいただく旅。",
    targets: ["食通グルメ仲間", "美味しいもの巡り", "記念日のディナー"],
    keywords: "A5ランク黒毛和牛・地魚舟盛り・料理長特選会席"
  },
  {
    icon: "🐶",
    title: "愛犬・ペットと一緒に泊まれるドッグリゾート",
    desc: "愛犬専用ドッグラン、足洗い場、一緒に食べられるペット用ご飯など、家族の一員であるワンちゃんと気兼ねなく過ごせるリゾートやコテージもふるさと納税の対象。",
    targets: ["愛犬同伴旅行", "大型犬・多頭飼い", "自然豊かなコテージステイ"],
    keywords: "ドッグラン完備・室内同伴OK・ペットアメニティ"
  },
  {
    icon: "💆",
    title: "絶景インフィニティ温泉＆極上サウナ・ととのい宿",
    desc: "海や湖と一体になるインフィニティ露天風呂や、セルフロウリュ完備の本格フィンランド式サウナ、富士山を望む外気浴デッキなど、究極のリフレッシュと癒やしを約束。",
    targets: ["サ活・サウナー", "週末リフレッシュ", "一人旅・女子旅"],
    keywords: "セルフロウリュ・水風呂完備・絶景外気浴デッキ"
  }
];

// 季節別おすすめエリア
const SEASONAL_REGIONS = [
  {
    season: "冬（12月〜2月）",
    area: "北海道・東北・北陸の雪見名湯＆越前・松葉ガニ",
    features: "雪深い渓谷の露天風呂から眺める粉雪、熱々の郷土鍋や日本海の旬ガニ。冬の日本の情緒が最も凝縮されたエリア。"
  },
  {
    season: "春（3月〜5月）",
    area: "京都・伊豆・奈良の古都桜＆富士を望むリゾート",
    features: "歴史ある寺社仏閣のしだれ桜、伊豆の温暖な海岸線と金目鯛、富士山と満開の桜のコラボレーション。"
  },
  {
    season: "夏（6月〜8月）",
    area: "沖縄・八重山諸島＆北海道・信州の高原避暑地",
    features: "エメラルドグリーンのサンゴ礁ビーチリゾート、白樺林に囲まれた爽やかな軽井沢や上高地の清流ステイ。"
  },
  {
    season: "秋（9月〜11月）",
    area: "箱根・日光・信州・九州の錦秋紅葉＆美食温泉",
    features: "芦ノ湖や中禅寺湖を彩る紅葉パノラマ、由布院や黒川温泉の秋色そぞろ歩き、実りの恵みを味わう会席料理。"
  }
];

export default function FurusatoPage() {
  const jsonLdBreadcrumb = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      {
        "@type": "ListItem",
        position: 1,
        name: "ホーム",
        item: `${baseUrl}/`,
      },
      {
        "@type": "ListItem",
        position: 2,
        name: "楽天トラベルふるさと納税宿泊クーポン完全攻略ガイド",
        item: `${baseUrl}/furusato/`,
      },
    ],
  };


  return (
    <div className="space-y-12 md:space-y-16 max-w-5xl mx-auto px-4 sm:px-6 py-6 md:py-10">
      {/* 構造化データ */}
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLdBreadcrumb) }} />
      
      {/* パンくずリスト */}
      <nav aria-label="Breadcrumb" className="text-xs text-emerald-950/60 flex items-center gap-2">
        <Link href="/" className="hover:text-emerald-900 transition underline underline-offset-2">ホーム</Link>
        <span>›</span>
        <span className="text-emerald-950 font-bold">ふるさと納税宿泊クーポン完全攻略</span>
      </nav>

      {/* ヒーローヘッダー */}
      <section className="relative rounded-3xl overflow-hidden bg-gradient-to-br from-teal-950 via-emerald-900 to-amber-950 p-8 md:p-12 text-white shadow-xl border border-amber-500/30">
        <div className="absolute top-0 right-0 w-[400px] h-[400px] bg-amber-400/10 rounded-full filter blur-3xl pointer-events-none" />
        
        <div className="relative space-y-4 max-w-3xl">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-amber-400 text-teal-950 text-xs font-black tracking-wider uppercase shadow-md">
            <span>🎁</span> <span>「今年の枠、使い道に迷っている」方へ｜自己負担実質2,000円で憧れの宿へ</span>
          </div>

          <h1 className="text-2xl sm:text-4xl md:text-5xl font-black font-journal-serif tracking-tight leading-tight">楽天トラベルふるさと納税<br className="hidden sm:inline" />
            <span className="bg-gradient-to-r from-amber-200 via-yellow-100 to-amber-300 bg-clip-text text-transparent">
              宿泊クーポン完全活用ガイド
            </span></h1>
        <p className="text-sm md:text-base leading-relaxed max-w-3xl">2027年分のふるさと納税で宿泊クーポンを選ぶ前に、寄付額とクーポン額面、有効期限、除外日を確認したい人へ。2026年分寄付者はワンストップ申請書が2027年1月10日必着です。自治体ごとの条件は申込前に再確認してください。</p>
<div className="my-2 flex items-center justify-center gap-2">
          <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded text-[11px] font-bold bg-stone-800 text-amber-400 border border-amber-500/30">
            <span>PR</span>
            <span>※本記事にはプロモーション（広告）が含まれています。</span>
          </span>
          <span className="text-xs text-stone-400 ml-2">最終更新日: 2027年1月1日</span>
        </div>

          {/* 📢 ポイント付与終了と旅行クーポンの明記 */}
          <div className="p-3 bg-white/10 rounded-xl border border-white/20 text-xs text-amber-100 leading-relaxed">
            ※2025年10月の総務省告示施行に伴い、ふるさと納税ポータルサイトにおける独自のポイント付与は全面終了しました。現在は「寄付額の最大30%分の宿泊クーポン」が返礼品として付与されます。
          </div>

          <p className="text-emerald-100/90 text-sm md:text-base leading-relaxed font-medium">
            「2027年は旅行に使える返礼品を選びたいけれど、どの自治体のクーポンが使いやすいか分からない」「2026年分に寄付した申請書の期限が心配」と手が止まっていませんか？
            楽天トラベルのふるさと納税クーポンなら、寄付金額の最大30%相当が宿泊割引として付与され、有効期限は最長3年間。すでに予約済みの宿泊にもあとから割引を適用できます。
            年収別の控除目安から、月別・目的別・季節別の厳選宿まで、迷わず賢く選ぶための基準を徹底ナビゲートします。
          </p>

          <div className="pt-3 flex flex-wrap items-center gap-3">
            <Link
              href="/furusato-tax-december-yearend-rush-guide/"
              className="px-6 py-3 rounded-xl bg-red-600 text-white font-black text-xs md:text-sm hover:bg-red-700 transition shadow-lg flex items-center gap-1.5"
            >
              <span>2027年分の計画と申請書の期限を確認する →</span>
            </Link>
            <a
              href={AFFILIATE_FURUSATO_URL}
              target="_blank"
              rel="sponsored noopener noreferrer"
              className="inline-flex items-center gap-2 px-6 py-3.5 text-sm md:text-base font-black text-teal-950 bg-gradient-to-r from-amber-400 via-yellow-300 to-amber-300 hover:from-amber-300 hover:to-yellow-200 rounded-2xl shadow-xl transition transform hover:-translate-y-0.5"
            >
              <span>🎟️ 楽天ふるさと納税トラベル公式を見る</span>
              <span>↗</span>
            </a>
            <a
              href="#monthly-section"
              className="inline-flex items-center gap-2 px-5 py-3.5 text-sm font-bold text-white bg-white/10 hover:bg-white/20 border border-white/20 rounded-2xl transition"
            >
              <span>📅 月別おすすめを見る</span>
              <span>↓</span>
            </a>
          </div>
        </div>
      </section>

      {/* 12月厳選特集ハブリンク（S-2） */}
      <div className="my-6 p-4 rounded-2xl bg-gradient-to-r from-emerald-950 via-teal-950 to-slate-900 text-white shadow-md border border-emerald-800/30">
        <div className="flex items-center justify-between mb-3">
          <span className="text-xs font-bold text-amber-300 flex items-center gap-1.5">
            <span>✨</span><span>2027年1月更新！冬の温泉と春先取りの特設特集</span>
          </span>
          <span className="text-[10px] text-emerald-200/80">2027年分を計画・有効期限は自治体ごとに確認</span>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2 text-xs">
          <a href="/features/furusato-tax-december-yearend-rush-luxury-stay" className="p-2.5 rounded-xl bg-white/10 hover:bg-white/20 transition flex items-center gap-2">
            <span>👑</span><span className="font-bold truncate">2027年分で狙いたい宿</span>
          </a>
          <a href="/features/december-christmas-luxury-anniversary-hotel" className="p-2.5 rounded-xl bg-white/10 hover:bg-white/20 transition flex items-center gap-2">
            <span>🎄</span><span className="font-bold truncate">冬の記念日・バレンタインホテル</span>
          </a>
          <a href="/features/december-snow-view-onsen-retreat" className="p-2.5 rounded-xl bg-white/10 hover:bg-white/20 transition flex items-center gap-2">
            <span>❄️</span><span className="font-bold truncate">雪見・冬ごもり名湯</span>
          </a>
          <a href="/features/december-year-end-gourmet-hotpot-ryokan" className="p-2.5 rounded-xl bg-white/10 hover:bg-white/20 transition flex items-center gap-2">
            <span>🍲</span><span className="font-bold truncate">冬のご褒美美食・蟹鍋</span>
          </a>
        </div>
      </div>


      {/* 結論＆数値サマリー（S-3） */}
      <div className="my-6 p-5 rounded-2xl bg-amber-50/80 border border-amber-200/90 shadow-2xs space-y-3">
        <h3 className="text-sm font-black text-amber-950 flex items-center gap-2">
          <span>📊</span><span>【早わかり結論】楽天ふるさと納税トラベルクーポンの重要数値</span>
        </h3>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-center">
          <div className="p-2.5 bg-white rounded-xl border border-amber-200/60 shadow-2xs">
            <span className="block text-[11px] text-stone-500 font-bold">割引補助率</span>
            <span className="text-base font-black text-emerald-700">最大30%</span>
          </div>
          <div className="p-2.5 bg-white rounded-xl border border-amber-200/60 shadow-2xs">
            <span className="block text-[11px] text-stone-500 font-bold">実質自己負担</span>
            <span className="text-base font-black text-emerald-700">実質2,000円</span>
          </div>
          <div className="p-2.5 bg-white rounded-xl border border-amber-200/60 shadow-2xs">
            <span className="block text-[11px] text-stone-500 font-bold">クーポン有効期限</span>
            <span className="text-base font-black text-amber-800">利用開始から3年</span>
          </div>
          <div className="p-2.5 bg-white rounded-xl border border-amber-200/60 shadow-2xs">
            <span className="block text-[11px] text-stone-500 font-bold">年内控除締切</span>
            <span className="text-base font-black text-rose-700">2027年1月10日必着</span>
          </div>
        </div>
        <div className="pt-1">
          <a
            href="/furusato/simulator/"
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-emerald-700 hover:bg-emerald-800 text-white text-xs font-bold shadow-xs transition"
          >
            <span>🧮</span>
            <span>2027年分の寄付前に、年収と家族構成から控除上限額の目安を計算して泊まれる宿を探す →</span>
          </a>
        </div>
      </div>



      {/* 🗺️ 全国のふるさと納税 宿泊クーポン対象記事 ピックアップ（全件は /furusato/list/ へ） */}
      <section className="my-16 bg-white border border-stone-200 rounded-3xl p-6 sm:p-10 shadow-sm space-y-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div>
            <span className="px-3 py-1 bg-amber-100 text-amber-900 font-bold text-xs rounded-full">
              全国の対象地・名湯・特集記事
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-stone-900 mt-3 font-journal-serif">
              ふるさと納税 宿泊クーポン対応記事・エリア別ピックアップ
            </h2>
            <p className="text-sm text-stone-600 mt-2 leading-relaxed">
              全国のふるさと納税・旅行クーポン対象記事からエリア別の代表記事をピックアップしました。全608件の完全一覧は専用インデックスページでご覧いただけます。
            </p>
          </div>
          <a
            href="/furusato/list/"
            className="shrink-0 inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-emerald-800 hover:bg-emerald-900 text-white font-bold text-sm transition shadow-sm"
          >
            全608件の対象記事一覧を見る →
          </a>
        </div>

        <div className="space-y-4">
                    <details className="group border border-stone-200 rounded-2xl bg-stone-50 overflow-hidden">
            <summary className="p-4 sm:p-5 font-bold text-stone-900 cursor-pointer flex items-center justify-between hover:bg-stone-100 transition select-none">
              <span className="flex items-center gap-2 text-base sm:text-lg">
                <span className="text-amber-600">📍</span>
                <span>北海道・東北</span>
                <span className="text-xs px-2 py-0.5 bg-amber-200 text-amber-900 rounded-full font-bold ml-2">54件</span>
              </span>
              <span className="text-stone-400 group-open:rotate-180 transition-transform duration-200 text-sm">▼</span>
            </summary>
            <div className="p-4 sm:p-6 bg-white border-t border-stone-200 grid grid-cols-1 md:grid-cols-3 gap-3 text-xs">
              <a href="/furusato-tax-aizu-urabandai-goshikinuma-autumn-stay/" className="p-2.5 rounded-xl border border-stone-100 hover:border-amber-400 hover:bg-amber-50/50 transition flex items-start gap-2 group/item">
                <span className="text-amber-500 font-bold shrink-0 mt-0.5">›</span>
                <span className="text-stone-700 group-hover/item:text-amber-900 leading-snug font-medium">福島・裏磐梯五色沼の錦秋紅葉＆桧原湖！磐梯山ジオパーク美肌温泉と会津郷土美食</span>
              </a>
              <a href="/furusato-tax-akan-onsen-marimo-heritage-stay/" className="p-2.5 rounded-xl border border-stone-100 hover:border-amber-400 hover:bg-amber-50/50 transition flex items-start gap-2 group/item">
                <span className="text-amber-500 font-bold shrink-0 mt-0.5">›</span>
                <span className="text-stone-700 group-hover/item:text-amber-900 leading-snug font-medium">阿寒湖温泉をふるさと納税でお得に旅する！天然記念物マリモの湖＆阿寒連峰パ…</span>
              </a>
              <a href="/furusato-tax-akayu-wine-autumn-leaves-stay/" className="p-2.5 rounded-xl border border-stone-100 hover:border-amber-400 hover:bg-amber-50/50 transition flex items-start gap-2 group/item">
                <span className="text-amber-500 font-bold shrink-0 mt-0.5">›</span>
                <span className="text-stone-700 group-hover/item:text-amber-900 leading-snug font-medium">開湯930年の赤湯温泉と南陽スカイパーク南陽盆地紅葉！米沢牛と名湯宿</span>
              </a>
            </div>
          </details>
          <details className="group border border-stone-200 rounded-2xl bg-stone-50 overflow-hidden">
            <summary className="p-4 sm:p-5 font-bold text-stone-900 cursor-pointer flex items-center justify-between hover:bg-stone-100 transition select-none">
              <span className="flex items-center gap-2 text-base sm:text-lg">
                <span className="text-amber-600">📍</span>
                <span>関東（箱根・草津・日光など）</span>
                <span className="text-xs px-2 py-0.5 bg-amber-200 text-amber-900 rounded-full font-bold ml-2">44件</span>
              </span>
              <span className="text-stone-400 group-open:rotate-180 transition-transform duration-200 text-sm">▼</span>
            </summary>
            <div className="p-4 sm:p-6 bg-white border-t border-stone-200 grid grid-cols-1 md:grid-cols-3 gap-3 text-xs">
              <a href="/furusato-tax-boso-yorokeikoku-autumn-leaves-stay/" className="p-2.5 rounded-xl border border-stone-100 hover:border-amber-400 hover:bg-amber-50/50 transition flex items-start gap-2 group/item">
                <span className="text-amber-500 font-bold shrink-0 mt-0.5">›</span>
                <span className="text-stone-700 group-hover/item:text-amber-900 leading-snug font-medium">房総・養老渓谷の粟又の滝紅葉＆紅葉ライトアップ！名物黒湯温泉宿</span>
              </a>
              <a href="/furusato-tax-chiba-boso-kamogawa-autumn-stay/" className="p-2.5 rounded-xl border border-stone-100 hover:border-amber-400 hover:bg-amber-50/50 transition flex items-start gap-2 group/item">
                <span className="text-amber-500 font-bold shrink-0 mt-0.5">›</span>
                <span className="text-stone-700 group-hover/item:text-amber-900 leading-snug font-medium">千葉・南房総 鴨川の太平洋オーシャンビュー温泉＆秋の鯛の浦！伊勢海老・金…</span>
              </a>
              <a href="/furusato-tax-chichibu-nagatoro-autumn-leaves-stay/" className="p-2.5 rounded-xl border border-stone-100 hover:border-amber-400 hover:bg-amber-50/50 transition flex items-start gap-2 group/item">
                <span className="text-amber-500 font-bold shrink-0 mt-0.5">›</span>
                <span className="text-stone-700 group-hover/item:text-amber-900 leading-snug font-medium">国指定天然記念物・長瀞岩畳の紅葉舟下り！秩父夜祭・錦秋ハイキング＆秩父七…</span>
              </a>
            </div>
          </details>
          <details className="group border border-stone-200 rounded-2xl bg-stone-50 overflow-hidden">
            <summary className="p-4 sm:p-5 font-bold text-stone-900 cursor-pointer flex items-center justify-between hover:bg-stone-100 transition select-none">
              <span className="flex items-center gap-2 text-base sm:text-lg">
                <span className="text-amber-600">📍</span>
                <span>中部・北陸・甲信越（軽井沢・熱海・下呂など）</span>
                <span className="text-xs px-2 py-0.5 bg-amber-200 text-amber-900 rounded-full font-bold ml-2">79件</span>
              </span>
              <span className="text-stone-400 group-open:rotate-180 transition-transform duration-200 text-sm">▼</span>
            </summary>
            <div className="p-4 sm:p-6 bg-white border-t border-stone-200 grid grid-cols-1 md:grid-cols-3 gap-3 text-xs">
              <a href="/furusato-tax-amanohashidate-autumn-leaves-stay/" className="p-2.5 rounded-xl border border-stone-100 hover:border-amber-400 hover:bg-amber-50/50 transition flex items-start gap-2 group/item">
                <span className="text-amber-500 font-bold shrink-0 mt-0.5">›</span>
                <span className="text-stone-700 group-hover/item:text-amber-900 leading-snug font-medium">日本三景・天橋立の松並木紅葉＆西国札所成相寺！天橋立温泉名宿</span>
              </a>
              <a href="/furusato-tax-atami-baien-autumn-leaves-stay/" className="p-2.5 rounded-xl border border-stone-100 hover:border-amber-400 hover:bg-amber-50/50 transition flex items-start gap-2 group/item">
                <span className="text-amber-500 font-bold shrink-0 mt-0.5">›</span>
                <span className="text-stone-700 group-hover/item:text-amber-900 leading-snug font-medium">熱海梅園の日本一遅い紅葉まつり＆熱海海上花火大会！伊豆金目鯛会席宿</span>
              </a>
              <a href="/furusato-tax-atami-ocean-view-fireworks-hotel-stay/" className="p-2.5 rounded-xl border border-stone-100 hover:border-amber-400 hover:bg-amber-50/50 transition flex items-start gap-2 group/item">
                <span className="text-amber-500 font-bold shrink-0 mt-0.5">›</span>
                <span className="text-stone-700 group-hover/item:text-amber-900 leading-snug font-medium">客室から大迫力の花火を特等席鑑賞！熱海オーシャンビュー温泉ホテル</span>
              </a>
            </div>
          </details>
          <details className="group border border-stone-200 rounded-2xl bg-stone-50 overflow-hidden">
            <summary className="p-4 sm:p-5 font-bold text-stone-900 cursor-pointer flex items-center justify-between hover:bg-stone-100 transition select-none">
              <span className="flex items-center gap-2 text-base sm:text-lg">
                <span className="text-amber-600">📍</span>
                <span>近畿（京都・有馬・城崎など）</span>
                <span className="text-xs px-2 py-0.5 bg-amber-200 text-amber-900 rounded-full font-bold ml-2">66件</span>
              </span>
              <span className="text-stone-400 group-open:rotate-180 transition-transform duration-200 text-sm">▼</span>
            </summary>
            <div className="p-4 sm:p-6 bg-white border-t border-stone-200 grid grid-cols-1 md:grid-cols-3 gap-3 text-xs">
              <a href="/furusato-tax-arashiyama-hozugawa-autumn-stay/" className="p-2.5 rounded-xl border border-stone-100 hover:border-amber-400 hover:bg-amber-50/50 transition flex items-start gap-2 group/item">
                <span className="text-amber-500 font-bold shrink-0 mt-0.5">›</span>
                <span className="text-stone-700 group-hover/item:text-amber-900 leading-snug font-medium">名勝「嵐山・渡月橋」と保津川下り紅葉＆嵯峨野竹林の小径・嵐山温泉の湯浴み…</span>
              </a>
              <a href="/furusato-tax-arashiyama-togetsukyo-autumn-leaves-stay/" className="p-2.5 rounded-xl border border-stone-100 hover:border-amber-400 hover:bg-amber-50/50 transition flex items-start gap-2 group/item">
                <span className="text-amber-500 font-bold shrink-0 mt-0.5">›</span>
                <span className="text-stone-700 group-hover/item:text-amber-900 leading-snug font-medium">京都・嵐山渡月橋の錦秋パノラマ＆嵯峨野トロッコ列車・保津川下り！嵐山温泉…</span>
              </a>
              <a href="/furusato-tax-arima-onsen-gold-silver-kobe-beef-stay/" className="p-2.5 rounded-xl border border-stone-100 hover:border-amber-400 hover:bg-amber-50/50 transition flex items-start gap-2 group/item">
                <span className="text-amber-500 font-bold shrink-0 mt-0.5">›</span>
                <span className="text-stone-700 group-hover/item:text-amber-900 leading-snug font-medium">有馬温泉をふるさと納税でお得に旅する！金泉・銀泉のダブル湯巡り＆極上神戸…</span>
              </a>
            </div>
          </details>
          <details className="group border border-stone-200 rounded-2xl bg-stone-50 overflow-hidden">
            <summary className="p-4 sm:p-5 font-bold text-stone-900 cursor-pointer flex items-center justify-between hover:bg-stone-100 transition select-none">
              <span className="flex items-center gap-2 text-base sm:text-lg">
                <span className="text-amber-600">📍</span>
                <span>中国・四国（出雲・道後・宮島など）</span>
                <span className="text-xs px-2 py-0.5 bg-amber-200 text-amber-900 rounded-full font-bold ml-2">25件</span>
              </span>
              <span className="text-stone-400 group-open:rotate-180 transition-transform duration-200 text-sm">▼</span>
            </summary>
            <div className="p-4 sm:p-6 bg-white border-t border-stone-200 grid grid-cols-1 md:grid-cols-3 gap-3 text-xs">
              <a href="/furusato-tax-chogankyo-nagato-autumn-leaves-stay/" className="p-2.5 rounded-xl border border-stone-100 hover:border-amber-400 hover:bg-amber-50/50 transition flex items-start gap-2 group/item">
                <span className="text-amber-500 font-bold shrink-0 mt-0.5">›</span>
                <span className="text-stone-700 group-hover/item:text-amber-900 leading-snug font-medium">名勝「長門峡」阿武川渓谷美とそぞろ歩きが楽しい長門湯本温泉・山口秋の味覚…</span>
              </a>
              <a href="/furusato-tax-dogo-onsen-historic-bath-stay/" className="p-2.5 rounded-xl border border-stone-100 hover:border-amber-400 hover:bg-amber-50/50 transition flex items-start gap-2 group/item">
                <span className="text-amber-500 font-bold shrink-0 mt-0.5">›</span>
                <span className="text-stone-700 group-hover/item:text-amber-900 leading-snug font-medium">道後温泉をふるさと納税でお得に旅する！日本最古の湯・道後温泉本館と文学＆…</span>
              </a>
              <a href="/furusato-tax-dogo-onsen-honkan-heritage-stay/" className="p-2.5 rounded-xl border border-stone-100 hover:border-amber-400 hover:bg-amber-50/50 transition flex items-start gap-2 group/item">
                <span className="text-amber-500 font-bold shrink-0 mt-0.5">›</span>
                <span className="text-stone-700 group-hover/item:text-amber-900 leading-snug font-medium">道後温泉をふるさと納税でお得に旅する！日本最古の名湯・道後温泉本館＆飛鳥…</span>
              </a>
            </div>
          </details>
          <details className="group border border-stone-200 rounded-2xl bg-stone-50 overflow-hidden">
            <summary className="p-4 sm:p-5 font-bold text-stone-900 cursor-pointer flex items-center justify-between hover:bg-stone-100 transition select-none">
              <span className="flex items-center gap-2 text-base sm:text-lg">
                <span className="text-amber-600">📍</span>
                <span>九州・沖縄（別府・由布院・黒川など）</span>
                <span className="text-xs px-2 py-0.5 bg-amber-200 text-amber-900 rounded-full font-bold ml-2">34件</span>
              </span>
              <span className="text-stone-400 group-open:rotate-180 transition-transform duration-200 text-sm">▼</span>
            </summary>
            <div className="p-4 sm:p-6 bg-white border-t border-stone-200 grid grid-cols-1 md:grid-cols-3 gap-3 text-xs">
              <a href="/furusato-tax-aso-daikanbo-susuki-autumn-stay/" className="p-2.5 rounded-xl border border-stone-100 hover:border-amber-400 hover:bg-amber-50/50 transition flex items-start gap-2 group/item">
                <span className="text-amber-500 font-bold shrink-0 mt-0.5">›</span>
                <span className="text-stone-700 group-hover/item:text-amber-900 leading-snug font-medium">阿蘇・大観峰の黄金ススキ大草原＆秋の雲海パノラマ！阿蘇内牧温泉・あか牛会席宿</span>
              </a>
              <a href="/furusato-tax-aso-kurokawa-autumn-stay/" className="p-2.5 rounded-xl border border-stone-100 hover:border-amber-400 hover:bg-amber-50/50 transition flex items-start gap-2 group/item">
                <span className="text-amber-500 font-bold shrink-0 mt-0.5">›</span>
                <span className="text-stone-700 group-hover/item:text-amber-900 leading-snug font-medium">阿蘇外輪山と大観峰の黄金ススキ！黒川温泉入湯手形露天めぐり・熊本あか牛＆…</span>
              </a>
              <a href="/furusato-tax-beppu-kannawa-autumn-leaves-stay/" className="p-2.5 rounded-xl border border-stone-100 hover:border-amber-400 hover:bg-amber-50/50 transition flex items-start gap-2 group/item">
                <span className="text-amber-500 font-bold shrink-0 mt-0.5">›</span>
                <span className="text-stone-700 group-hover/item:text-amber-900 leading-snug font-medium">湯けむり立ち上る別府鉄輪温泉＆別府ロープウェイ鶴見岳紅葉！地獄蒸し名宿</span>
              </a>
            </div>
          </details>
          <details className="group border border-stone-200 rounded-2xl bg-stone-50 overflow-hidden">
            <summary className="p-4 sm:p-5 font-bold text-stone-900 cursor-pointer flex items-center justify-between hover:bg-stone-100 transition select-none">
              <span className="flex items-center gap-2 text-base sm:text-lg">
                <span className="text-amber-600">📍</span>
                <span>テーマ・目的別（高級宿・絶景・記念日・グルメなど）</span>
                <span className="text-xs px-2 py-0.5 bg-amber-200 text-amber-900 rounded-full font-bold ml-2">306件</span>
              </span>
              <span className="text-stone-400 group-open:rotate-180 transition-transform duration-200 text-sm">▼</span>
            </summary>
            <div className="p-4 sm:p-6 bg-white border-t border-stone-200 grid grid-cols-1 md:grid-cols-3 gap-3 text-xs">
              <a href="/furusato-tax-travel-coupon-comparison-all-portals-guide/" className="p-2.5 rounded-xl border border-stone-100 hover:border-amber-400 hover:bg-amber-50/50 transition flex items-start gap-2 group/item"><span class="text-amber-500 font-bold shrink-0 mt-0.5">›</span><span class="text-stone-700 group-hover/item:text-amber-900 leading-snug font-medium">【主要9社比較】ふるさと納税旅行クーポンの方式ぜんぶ比較！有効期限・あとから適用</span></a>
              <a href="/furusato-tax-remaining-allowance-30000-50000-guide/" className="p-2.5 rounded-xl border border-stone-100 hover:border-amber-400 hover:bg-amber-50/50 transition flex items-start gap-2 group/item"><span className="text-amber-500 font-bold shrink-0 mt-0.5">›</span><span className="text-stone-700 group-hover/item:text-amber-900 leading-snug font-medium">【残り枠3万・5万円】ふるさと納税で選ぶ宿泊券・ホテルクーポン活用ガイド</span></a>
              <a href="/furusato-tax-rice-and-travel-allowance-allocation-guide/" className="p-2.5 rounded-xl border border-stone-100 hover:border-amber-400 hover:bg-amber-50/50 transition flex items-start gap-2 group/item"><span className="text-amber-500 font-bold shrink-0 mt-0.5">›</span><span className="text-stone-700 group-hover/item:text-amber-900 leading-snug font-medium">【米と旅行の黄金比】ふるさと納税年収別配分シミュレーション</span></a>
            </div>
          </details>
        </div>

        <div className="pt-2 text-center">
          <a
            href="/furusato/list/"
            className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-amber-600 hover:bg-amber-700 text-white font-bold text-sm transition shadow-sm"
          >
            全エリア・全608件のふるさと納税対象記事一覧（/furusato/list/）へ →
          </a>
        </div>
      </section>

      <ShareButtons
        title="【最大30%還元】楽天トラベルふるさと納税宿泊クーポン完全攻略"
        url={`${baseUrl}/furusato/`}
      />

      
      <section className="bg-white rounded-3xl p-6 md:p-8 border border-emerald-200 shadow-sm space-y-4">
        <h2 className="text-xl md:text-2xl font-black text-emerald-950">2027年1月の時点で分けるのは、申請書の期限と旅行時期</h2>
        <p className="text-sm text-stone-700 leading-relaxed">2026年分に寄付した人は、まずワンストップ特例申請書の2027年1月10日必着（郵送は1月8日金曜日までの到着が目安、オンライン申請の可否は自治体ごとに確認）を先に片付けましょう。これから2027年分を考える人は、年末に慌てないよう旅行時期から逆算して自治体を選ぶのが近道です。寄付額・クーポン額面・在庫は2027年1月1日時点で断定せず、申込前に自治体ページで再確認してください。</p>
        <div className="overflow-x-auto"><table className="w-full text-left border-collapse text-xs md:text-sm bg-white">
          <thead><tr className="bg-emerald-800 text-white"><th className="p-3">場面</th><th className="p-3">先に確認すること</th><th className="p-3">次の一手</th></tr></thead>
          <tbody>
            <tr className="border-b border-stone-200"><td className="p-3 font-bold">2026年分を寄付済み</td><td className="p-3">ワンストップ申請書が2027年1月10日必着か、確定申告をするかどうか</td><td className="p-3">寄付先ごとに申請方法を確認し、決済完了メールを保管する</td></tr>
            <tr className="border-b border-stone-200"><td className="p-3 font-bold">春休み・GWに泊まりたい</td><td className="p-3">クーポンの利用開始日（原則寄付日の翌々日）と除外日</td><td className="p-3">旅行の数週間前までに寄付し、宿の空室とあわせて確認する</td></tr>
            <tr><td className="p-3 font-bold">旅行時期が未定</td><td className="p-3">有効期限（最長3年）と控除上限の目安</td><td className="p-3">シミュレーターで上限の目安を出し、自治体比較表で候補を絞る</td></tr>
          </tbody></table></div>
        <p className="text-xs md:text-sm text-stone-700">関連：<a href="/furusato/simulator/" className="text-teal-700 underline font-bold">控除上限シミュレーター</a>／<a href="/furusato/coupon-table/" className="text-teal-700 underline font-bold">主要20自治体クーポン比較表</a>／<a href="/posts/furusato-kakekomi-2026-guide/" className="text-teal-700 underline font-bold">2027年分の計画と申請書の期限</a></p>
      </section>

      {/* 年末駆け込みふるさと納税キラー特集への特設誘導 */}
      <section className="bg-gradient-to-r from-amber-50 via-orange-50 to-amber-50 border-2 border-amber-300 rounded-3xl p-6 md:p-8 shadow-sm flex flex-col md:flex-row items-center justify-between gap-5">
        <div className="space-y-1.5">
          <span className="inline-block px-3 py-0.5 rounded-full bg-amber-600 text-white text-[11px] font-black tracking-wider">2027年分を計画する特集</span>
          <h2 className="text-lg md:text-xl font-black text-amber-950 font-journal-serif">2027年分のふるさと納税×楽天トラベル宿泊クーポン対象 高級温泉宿20選</h2>
          <p className="text-xs md:text-sm text-amber-900/80 leading-relaxed">
            年内最後の控除枠を旅行で賢く消化したい方向けに、楽天トラベル公式データから厳選した「あとから割引適用OK・有効期限3年」の対象温泉宿20軒と自治体別攻略法を総まとめしました。
          </p>
        </div>
        <Link
          href="/posts/furusato-tax-yearend-rush-rakuten-travel-coupon-guide/"
          className="w-full md:w-auto px-6 py-3.5 rounded-2xl bg-amber-700 hover:bg-amber-800 text-white font-black text-xs md:text-sm shadow-md transition whitespace-nowrap text-center"
        >
          対象温泉宿20選を見る →
        </Link>
      </section>

      {/* ⚠️ 年末期限・ワンストップ特例申請の重要期限アラート */}
      <section className="bg-red-50/90 border-2 border-red-300 rounded-3xl p-6 md:p-7 space-y-4 shadow-xs">
        <div className="flex items-center gap-2">
          <span className="px-3 py-1 bg-red-600 text-white font-black text-xs rounded-full">重要</span>
          <h3 className="text-base md:text-lg font-black text-red-950 font-journal-serif">
            2026年分寄付者の申請期限と2027年分の計画ルール
          </h3>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs md:text-sm">
          <div className="p-4 bg-white rounded-2xl border border-red-200 space-y-1.5">
            <div className="flex items-center gap-2 font-black text-red-900">
              <span className="text-base">⏰</span>
              <span>当年度寄附締切：2027年1月10日必着 決済完了</span>
            </div>
            <p className="text-stone-700 leading-relaxed text-xs">
              2026年分の寄付は2026年12月31日で締め切られました。寄付済みの人は、ワンストップ特例申請書を<strong>2027年1月10日必着</strong>で寄付先ごとに届けるか、確定申告で申告してください。
            </p>
          </div>
          <div className="p-4 bg-white rounded-2xl border border-red-200 space-y-1.5">
            <div className="flex items-center gap-2 font-black text-red-900">
              <span className="text-base">📮</span>
              <span>ワンストップ特例申請締切：翌年1月10日 必着</span>
            </div>
            <p className="text-stone-700 leading-relaxed text-xs">
              2027年1月10日は日曜日のため、郵送は1月8日（金）までの到着が目安です。オンライン申請に対応している自治体では、マイナンバーカードを用いた申請も確認してください。
            </p>
          </div>
        </div>
      </section>

      {/* 🥩🌾🦀 返礼品ジャンル比較：なぜ旅行クーポンが年末枠消化に選ばれるのか？ */}
      <section className="bg-white rounded-3xl p-6 md:p-8 border border-emerald-950/10 shadow-sm space-y-6">
        <div className="space-y-1">
          <span className="text-[10px] font-black uppercase tracking-wider text-teal-800">CATEGORY COMPARISON</span>
          <h2 className="text-xl md:text-2xl font-black text-emerald-950 font-journal-serif">
            ふるさと納税返礼品 主要5大ジャンル徹底比較
          </h2>
          <p className="text-xs md:text-sm text-stone-600 leading-relaxed">
            お肉・お米・海産物・日用品と「楽天トラベル宿泊クーポン」を比較。2027年分の計画で旅行クーポンが選ばれる理由を整理しました。
          </p>
        </div>

        <div className="overflow-x-auto -mx-6 px-6">
          <table className="w-full text-left text-xs border-collapse min-w-[700px]">
            <thead>
              <tr className="bg-emerald-950 text-white font-journal-serif">
                <th className="p-3 border border-emerald-800">ジャンル</th>
                <th className="p-3 border border-emerald-800">主な返礼品例</th>
                <th className="p-3 border border-emerald-800">メリット</th>
                <th className="p-3 border border-emerald-800">注意点・デメリット</th>
                <th className="p-3 border border-emerald-800">おすすめの活用シーン</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-emerald-100 bg-white text-stone-800 font-medium">
              <tr className="bg-amber-50/60 hover:bg-amber-100/40 transition font-bold">
                <td className="p-3 border border-amber-200 text-amber-950 flex items-center gap-1.5 whitespace-nowrap">
                  <span>♨️</span><span>旅行クーポン（楽天トラベル）</span>
                </td>
                <td className="p-3 border border-amber-200">全国主要自治体の宿泊割引クーポン（最大30%）</td>
                <td className="p-3 border border-amber-200 text-teal-900">
                  有効期限最大3年・予約後あとから割引可・保管場所ゼロ
                </td>
                <td className="p-3 border border-amber-200 text-stone-600">
                  寄付先自治体内の対象宿に限る
                </td>
                <td className="p-3 border border-amber-200 text-amber-900 font-black">
                  大型連休旅行の先取り
                </td>
              </tr>
              <tr className="hover:bg-slate-50 transition">
                <td className="p-3 border border-slate-200 text-slate-900 whitespace-nowrap">
                  <span>🥩</span><span>精肉・ブランド牛</span>
                </td>
                <td className="p-3 border border-slate-200">黒毛和牛切り落とし、ハンバーグ、ステーキ</td>
                <td className="p-3 border border-slate-200">ご馳走感が高く家族に大人気</td>
                <td className="p-3 border border-slate-200 text-red-700">
                  冷凍庫の空き容量を大きく圧迫する
                </td>
                <td className="p-3 border border-slate-200">お正月のごちそう・普段の食費節約</td>
              </tr>
              <tr className="hover:bg-slate-50 transition">
                <td className="p-3 border border-slate-200 text-slate-900 whitespace-nowrap">
                  <span>🌾</span><span>お米・定期便</span>
                </td>
                <td className="p-3 border border-slate-200">コシヒカリ、つや姫、新米定期便（全3〜6回）</td>
                <td className="p-3 border border-slate-200">食費の直接的節約・定期便なら保管も安心</td>
                <td className="p-3 border border-slate-200 text-stone-600">
                  一括配送の場合は保管場所と消費ペースが必要
                </td>
                <td className="p-3 border border-slate-200">子育て世帯・主食の生活防衛</td>
              </tr>
              <tr className="hover:bg-slate-50 transition">
                <td className="p-3 border border-slate-200 text-slate-900 whitespace-nowrap">
                  <span>🦀</span><span>海産物・カニ・いくら</span>
                </td>
                <td className="p-3 border border-slate-200">オホーツク産ホタテ、いくら醤油漬け、ずわいがに</td>
                <td className="p-3 border border-slate-200">年末年始の宴席が一気に華やかに</td>
                <td className="p-3 border border-slate-200 text-stone-600">
                  年末集中配送で冷凍便の受け取り調整が必要
                </td>
                <td className="p-3 border border-slate-200">大晦日・お正月の家族の団らん</td>
              </tr>
              <tr className="hover:bg-slate-50 transition">
                <td className="p-3 border border-slate-200 text-slate-900 whitespace-nowrap">
                  <span>🧻</span><span>日用品・ティッシュ</span>
                </td>
                <td className="p-3 border border-slate-200">ボックスティッシュ、トイレットペーパー大容量</td>
                <td className="p-3 border border-slate-200">腐らない・確実に使い切る家計応援</td>
                <td className="p-3 border border-slate-200 text-red-700">
                  段ボール数箱が届き保管スペースを占有
                </td>
                <td className="p-3 border border-slate-200">一人暮らし・日常消耗品のストック</td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>

      {/* 🧭 便利ツール＆一覧ナビゲーション */}
      <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <Link
          href="/furusato/simulator/"
          className="group block p-5 rounded-2xl bg-gradient-to-br from-teal-900 to-emerald-950 text-white border border-teal-700/50 hover:border-amber-400 hover:shadow-lg transition"
        >
          <div className="flex items-center justify-between mb-2">
            <span className="text-[10px] font-black uppercase tracking-wider text-amber-300 bg-teal-800/80 px-2 py-0.5 rounded-full">
              控除シミュレーター
            </span>
            <span className="text-xs font-bold text-teal-300 group-hover:translate-x-1 transition-transform">
              計算する →
            </span>
          </div>
          <h3 className="text-sm md:text-base font-black text-white mb-1 font-journal-serif">
            控除上限＆残り枠提案ツール
          </h3>
          <p className="text-[11px] text-teal-100/80 leading-relaxed">
            年収と家族構成から控除上限目安を即座に計算。余った枠に合うクーポン提案も。
          </p>
        </Link>

        <Link
          href="/furusato/coupon-table/"
          className="group block p-5 rounded-2xl bg-gradient-to-br from-stone-900 to-amber-950 text-white border border-stone-700/50 hover:border-amber-400 hover:shadow-lg transition"
        >
          <div className="flex items-center justify-between mb-2">
            <span className="text-[10px] font-black uppercase tracking-wider text-amber-300 bg-stone-800/80 px-2 py-0.5 rounded-full">
              クーポン横断比較
            </span>
            <span className="text-xs font-bold text-amber-300 group-hover:translate-x-1 transition-transform">
              一覧表 →
            </span>
          </div>
          <h3 className="text-sm md:text-base font-black text-white mb-1 font-journal-serif">
            主要20自治体 クーポン比較表
          </h3>
          <p className="text-[11px] text-stone-200/80 leading-relaxed">
            草津・箱根・軽井沢・別府など20自治体のクーポン額面・有効期限・除外日を一挙比較。
          </p>
        </Link>

        <Link
          href="/posts/furusato-tax-luxury-ryokan-ranking-japan-hotels-guide/"
          className="group block p-5 rounded-2xl bg-gradient-to-br from-emerald-950 to-slate-900 text-white border border-emerald-700/50 hover:border-amber-400 hover:shadow-lg transition"
        >
          <div className="flex items-center justify-between mb-2">
            <span className="text-[10px] font-black uppercase tracking-wider text-amber-300 bg-emerald-800/80 px-2 py-0.5 rounded-full">
              高級旅館12選
            </span>
            <span className="text-xs font-bold text-emerald-300 group-hover:translate-x-1 transition-transform">
              読む →
            </span>
          </div>
          <h3 className="text-sm md:text-base font-black text-white mb-1 font-journal-serif">
            最高峰旅館ランキング12選
          </h3>
          <p className="text-[11px] text-emerald-100/80 leading-relaxed">
            強羅花扇・翠松園・ふふなど、実質2,000円で泊まる憧れの客室露天リゾート特集。
          </p>
        </Link>

        <Link
          href="/posts/rakuten-furusato-travel/"
          className="group block p-5 rounded-2xl bg-gradient-to-br from-amber-950 to-orange-950 text-white border border-amber-700/50 hover:border-amber-400 hover:shadow-lg transition"
        >
          <div className="flex items-center justify-between mb-2">
            <span className="text-[10px] font-black uppercase tracking-wider text-amber-300 bg-amber-800/80 px-2 py-0.5 rounded-full">
              お得予約ガイド
            </span>
            <span className="text-xs font-bold text-amber-300 group-hover:translate-x-1 transition-transform">
              手順を見る →
            </span>
          </div>
          <h3 className="text-sm md:text-base font-black text-white mb-1 font-journal-serif">
            ふるさと納税クーポン活用手順
          </h3>
          <p className="text-[11px] text-amber-100/80 leading-relaxed">
            あとから割引や5と0のつく日併用ルール、ステップ別の予約手順を完全ガイド。
          </p>
        </Link>
      </section>

      {/* 3つの圧倒的メリット */}
      <section className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white rounded-2xl p-6 border border-amber-500/20 shadow-sm space-y-3">
          <div className="w-12 h-12 rounded-xl bg-amber-50 text-amber-700 flex items-center justify-center text-2xl font-black">
            💰
          </div>
          <h3 className="text-base font-bold text-emerald-950">控除上限内なら自己負担実質2,000円</h3>
          <p className="text-xs text-emerald-950/70 leading-relaxed">
            年間の控除上限額の範囲内であれば、寄付総額から自己負担分2,000円を除いた全額が所得税還付・住民税控除の対象に。寄付額の最大30%相当のクーポンがもらえるため、賢く税金を活用して憧れの宿に宿泊できます。
          </p>
        </div>

        <div className="bg-white rounded-2xl p-6 border border-teal-500/20 shadow-sm space-y-3">
          <div className="w-12 h-12 rounded-xl bg-teal-50 text-teal-700 flex items-center justify-center text-2xl font-black">
            🔄
          </div>
          <h3 className="text-base font-bold text-emerald-950">予約完了後でも「あとから適用」可能</h3>
          <p className="text-xs text-emerald-950/70 leading-relaxed">
            「先に宿の部屋だけ押さえておきたい」という場合でも安心。予約した後に寄付を行ってクーポンを獲得すれば、予約詳細画面からワンクリックで後から割引を適用できます。
          </p>
        </div>

        <div className="bg-white rounded-2xl p-6 border border-emerald-500/20 shadow-sm space-y-3">
          <div className="w-12 h-12 rounded-xl bg-emerald-50 text-emerald-700 flex items-center justify-center text-2xl font-black">
            ⏳
          </div>
          <h3 className="text-base font-bold text-emerald-950">有効期限はたっぷり最長3年間</h3>
          <p className="text-xs text-emerald-950/70 leading-relaxed">
            クーポンの有効期限は利用開始日（寄付日の翌々日）から3年間と非常に長いため、2027年分として早めに寄付しておき、翌年の大型連休や記念日旅行の計画に合わせてじっくり使用可能です。
          </p>
        </div>
      </section>

      {/* 楽天トラベルふるさと納税 3ステップ利用手順 */}
      <section className="bg-emerald-950/5 border border-emerald-950/10 rounded-3xl p-6 md:p-8 space-y-6">
        <div className="space-y-1">
          <span className="text-[10px] font-extrabold text-teal-800 uppercase tracking-widest block">HOW TO USE</span>
          <h2 className="text-xl md:text-2xl font-black font-journal-serif text-emerald-950">かんたん3ステップ！ふるさと納税クーポンの使い方</h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-white p-5 rounded-2xl border border-emerald-950/10 shadow-sm space-y-2">
            <span className="inline-block text-xs font-black text-amber-700 bg-amber-100 px-3 py-1 rounded-full">STEP 1</span>
            <h4 className="text-sm font-bold text-emerald-950">寄付上限額を確認＆自治体へ寄付</h4>
            <p className="text-xs text-emerald-950/70 leading-relaxed">
              年収や家族構成からシミュレーターで寄付上限額を確認し、泊まりたいホテル・温泉旅館のある自治体に寄付を申し込みます。
            </p>
          </div>

          <div className="bg-white p-5 rounded-2xl border border-emerald-950/10 shadow-sm space-y-2">
            <span className="inline-block text-xs font-black text-teal-700 bg-teal-100 px-3 py-1 rounded-full">STEP 2</span>
            <h4 className="text-sm font-bold text-emerald-950">クーポンを即時獲得（自動付与）</h4>
            <p className="text-xs text-emerald-950/70 leading-relaxed">
              寄付完了後、楽天会員IDに寄付金額の最大30%相当の「楽天トラベル宿泊クーポン」がマイクーポンへ自動付与されます（紙の発送待ちは不要。利用開始日は原則寄付日の翌々日となります）。
            </p>
          </div>

          <div className="bg-white p-5 rounded-2xl border border-emerald-950/10 shadow-sm space-y-2">
            <span className="inline-block text-xs font-black text-emerald-700 bg-emerald-100 px-3 py-1 rounded-full">STEP 3</span>
            <h4 className="text-sm font-bold text-emerald-950">宿泊予約時にクーポンを選択して割引</h4>
            <p className="text-xs text-emerald-950/70 leading-relaxed">
              対象の宿泊施設を予約する際、支払いステップで獲得したクーポンを選択。その場で宿泊代金が大幅値引きされます。
            </p>
          </div>
        </div>

        <div className="text-center pt-2">
          <a
            href={AFFILIATE_FURUSATO_URL}
            target="_blank"
            rel="sponsored noopener noreferrer"
            className="inline-flex items-center gap-2 px-6 py-3 text-xs md:text-sm font-bold text-white bg-teal-900 hover:bg-teal-800 rounded-xl shadow transition"
          >
            <span>👉 楽天トラベルで寄付限度額シミュレーター＆対象宿を確認する</span>
            <span>↗</span>
          </a>
        </div>
      </section>

      {/* 📅 月別おすすめガイド */}
      <section id="monthly-section" className="space-y-6">
        <div className="space-y-1">
          <span className="text-[10px] font-extrabold text-amber-700 uppercase tracking-widest block">MONTHLY CALENDAR</span>
          <h2 className="text-xl md:text-2xl font-black font-journal-serif text-emerald-950 flex items-center gap-2"><span>【月別】ふるさと納税で行くベストシーズン宿・旅カレンダー</span></h2>
          <p className="text-xs md:text-sm text-emerald-950/70 font-medium">
            季節の移ろいに合わせて、最も旬な体験ができるエリアと寄付額の目安をご紹介します。
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {MONTHLY_RECOMMENDATIONS.slice(0, 3).map((item, idx) => (
            <div key={idx} className="bg-white rounded-2xl p-6 border border-emerald-950/10 shadow-sm space-y-4 flex flex-col justify-between">
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-base font-black text-amber-800 bg-amber-100 px-3 py-1 rounded-xl font-journal-serif">
                    {item.month}
                  </span>
                  <span className="text-[10px] font-bold text-teal-800 bg-teal-50 border border-teal-200 px-2.5 py-0.5 rounded-full">
                    {item.tag}
                  </span>
                </div>

                <h3 className="text-base font-bold text-emerald-950 leading-snug">{item.title}</h3>

                <p className="text-xs text-emerald-950/75 leading-relaxed">
                  {item.description}
                </p>

                <div className="space-y-1 pt-1 border-t border-emerald-950/5">
                  <span className="text-[11px] font-bold text-emerald-950 block">おすすめ人気エリア:</span>
                  <div className="flex flex-wrap gap-1.5">
                    {item.popularAreas.map((area, aIdx) => (
                      <span key={aIdx} className="text-[11px] bg-emerald-50 text-emerald-900 border border-emerald-200/60 px-2 py-0.5 rounded-md">
                        {area}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              <div className="pt-3 border-t border-emerald-950/10 flex items-center justify-between text-xs">
                <span className="text-[11px] text-emerald-950/60 font-medium">目安寄付額: {item.sampleBudget}</span>
                <a
                  href={AFFILIATE_FURUSATO_URL}
                  target="_blank"
                  rel="sponsored noopener noreferrer"
                  className="font-bold text-amber-700 hover:text-amber-800 flex items-center gap-1"
                >
                  <span>対象宿を探す</span>
                  <span>→</span>
                </a>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 🎯 目的別おすすめ特集 */}
      <section className="space-y-6">
        <div className="space-y-1">
          <span className="text-[10px] font-extrabold text-teal-800 uppercase tracking-widest block">PURPOSE & THEMES</span>
          <h2 className="text-xl md:text-2xl font-black font-journal-serif text-emerald-950 flex items-center gap-2"><span>【目的別】こだわりテーマで選ぶふるさと納税トラベル</span></h2>
          <p className="text-xs md:text-sm text-emerald-950/70 font-medium">
            誰と行くか、どんな旅にしたいかに合わせて最適な宿泊プランをお選びいただけます。
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {PURPOSE_CATEGORIES.map((cat, idx) => (
            <div key={idx} className="bg-white rounded-2xl p-5 border border-emerald-950/10 shadow-sm space-y-3 flex flex-col justify-between">
              <div className="space-y-2.5">
                <div className="flex items-center gap-2">
                  <span className="text-2xl">{cat.icon}</span>
                  <h3 className="text-sm font-bold text-emerald-950 leading-snug">{cat.title}</h3>
                </div>
                <p className="text-xs text-emerald-950/75 leading-relaxed">{cat.desc}</p>
                <div className="bg-amber-50/50 p-2.5 rounded-xl border border-amber-500/10 space-y-1">
                  <span className="text-[10px] font-bold text-amber-900 block">こんな旅行におすすめ:</span>
                  <ul className="text-[11px] text-emerald-950/80 space-y-0.5">
                    {cat.targets.map((t, tIdx) => (
                      <li key={tIdx} className="flex items-center gap-1">
                        <span className="text-amber-600 text-[10px]">✔</span>
                        <span>{t}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
              <div className="pt-2 border-t border-emerald-950/5">
                <span className="text-[10px] text-teal-800/80 font-mono block">キーワード: {cat.keywords}</span>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 🌸 季節別おすすめエリアまとめ */}
      <section className="bg-white border border-emerald-950/10 rounded-3xl p-6 md:p-8 space-y-6 shadow-sm">
        <div className="space-y-1">
          <span className="text-[10px] font-extrabold text-amber-700 uppercase tracking-widest block">FOUR SEASONS IN JAPAN</span>
          <h2 className="text-xl md:text-2xl font-black font-journal-serif text-emerald-950 flex items-center gap-2"><span>【季節別】日本の四季を五感で味わうおすすめ旅行先</span></h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {SEASONAL_REGIONS.map((s, idx) => (
            <div key={idx} className="p-4 rounded-2xl bg-emerald-50/40 border border-emerald-950/5 space-y-1.5">
              <div className="flex items-center gap-2">
                <span className="text-xs font-black text-teal-900 bg-teal-100 px-2.5 py-0.5 rounded-full">{s.season}</span>
                <h4 className="text-sm font-bold text-emerald-950">{s.area}</h4>
              </div>
              <p className="text-xs text-emerald-950/75 leading-relaxed">{s.features}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 📚 目的・温泉地別 ふるさと納税専用ガイド特集一覧 */}
      <section className="bg-slate-50 border border-emerald-950/10 rounded-3xl p-6 md:p-8 space-y-8 shadow-sm">
        <div className="space-y-2">
          <span className="text-[10px] font-extrabold text-teal-800 uppercase tracking-widest block">DESTINATIONS & THEMES</span>
          <h2 className="text-xl md:text-2xl font-black font-journal-serif text-emerald-950">
            全国の主要温泉地・目的別 ふるさと納税宿泊ルポ特集一覧
          </h2>
          <p className="text-xs md:text-sm text-emerald-950/70 font-medium">
            草津・箱根・別府などの有名温泉地から、客室露天風呂・ファミリー・美食旅館まで、自治体クーポン対象の厳選宿ガイドをカテゴリ別にご案内します。
          </p>
        </div>

        {/* 温泉地別 */}
        <div className="space-y-3">
          <h3 className="text-base font-black text-emerald-950 flex items-center gap-2 border-b border-emerald-950/10 pb-2">
            <span>♨️</span>
            <span>人気温泉地別ふるさと納税宿泊ガイド（12選）</span>
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
            {furusatoCatalog.onsen.slice(0, 5).map((item) => (
              <Link
                key={item.slug}
                href={`/${item.slug}/`}
                className="group p-3.5 rounded-xl bg-white border border-slate-200 hover:border-teal-700 hover:shadow-xs transition flex flex-col justify-between space-y-2"
              >
                <div>
                  <span className="text-[10px] font-bold text-teal-900 bg-teal-50 px-2 py-0.5 rounded mb-1.5 inline-block">
                    {item.label}
                  </span>
                  <h4 className="text-xs font-bold text-slate-900 group-hover:text-teal-800 line-clamp-2 leading-snug">
                    {item.title}
                  </h4>
                </div>
                <span className="text-[10px] font-bold text-teal-700 flex items-center gap-0.5">
                  ガイドを読む →
                </span>
              </Link>
            ))}
          </div>
        </div>

        {/* 高級宿・客室露天 */}
        <div className="space-y-3">
          <h3 className="text-base font-black text-emerald-950 flex items-center gap-2 border-b border-emerald-950/10 pb-2">
            <span>👑</span>
            <span>高級宿・客室露天風呂・記念日特集（7選）</span>
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
            {furusatoCatalog.luxury.slice(0, 5).map((item) => (
              <Link
                key={item.slug}
                href={`/${item.slug}/`}
                className="group p-3.5 rounded-xl bg-white border border-slate-200 hover:border-amber-600 hover:shadow-xs transition flex flex-col justify-between space-y-2"
              >
                <div>
                  <span className="text-[10px] font-bold text-amber-900 bg-amber-50 px-2 py-0.5 rounded mb-1.5 inline-block">
                    {item.label}
                  </span>
                  <h4 className="text-xs font-bold text-slate-900 group-hover:text-amber-700 line-clamp-2 leading-snug">
                    {item.title}
                  </h4>
                </div>
                <span className="text-[10px] font-bold text-amber-800 flex items-center gap-0.5">
                  ガイドを読む →
                </span>
              </Link>
            ))}
          </div>
        </div>

        {/* ファミリー・リゾート */}
        <div className="space-y-3">
          <h3 className="text-base font-black text-emerald-950 flex items-center gap-2 border-b border-emerald-950/10 pb-2">
            <span>👨‍👩‍👧‍👦</span>
            <span>ファミリー・子連れ・大型リゾート特集（4選）</span>
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
            {furusatoCatalog.family.slice(0, 5).map((item) => (
              <Link
                key={item.slug}
                href={`/${item.slug}/`}
                className="group p-3.5 rounded-xl bg-white border border-slate-200 hover:border-emerald-600 hover:shadow-xs transition flex flex-col justify-between space-y-2"
              >
                <div>
                  <span className="text-[10px] font-bold text-emerald-900 bg-emerald-50 px-2 py-0.5 rounded mb-1.5 inline-block">
                    {item.label}
                  </span>
                  <h4 className="text-xs font-bold text-slate-900 group-hover:text-emerald-700 line-clamp-2 leading-snug">
                    {item.title}
                  </h4>
                </div>
                <span className="text-[10px] font-bold text-emerald-800 flex items-center gap-0.5">
                  ガイドを読む →
                </span>
              </Link>
            ))}
          </div>
        </div>

        {/* 極上グルメ */}
        <div className="space-y-3">
          <h3 className="text-base font-black text-emerald-950 flex items-center gap-2 border-b border-emerald-950/10 pb-2">
            <span>🥩</span>
            <span>極上グルメ・カニ・ブランド牛特集（5選）</span>
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
            {furusatoCatalog.gourmet.slice(0, 5).map((item) => (
              <Link
                key={item.slug}
                href={`/${item.slug}/`}
                className="group p-3.5 rounded-xl bg-white border border-slate-200 hover:border-orange-600 hover:shadow-xs transition flex flex-col justify-between space-y-2"
              >
                <div>
                  <span className="text-[10px] font-bold text-orange-900 bg-orange-50 px-2 py-0.5 rounded mb-1.5 inline-block">
                    {item.label}
                  </span>
                  <h4 className="text-xs font-bold text-slate-900 group-hover:text-orange-700 line-clamp-2 leading-snug">
                    {item.title}
                  </h4>
                </div>
                <span className="text-[10px] font-bold text-orange-800 flex items-center gap-0.5">
                  ガイドを読む →
                </span>
              </Link>
            ))}
          </div>
        </div>

        {/* 季節別 */}
        <div className="space-y-3">
          <h3 className="text-base font-black text-emerald-950 flex items-center gap-2 border-b border-emerald-950/10 pb-2">
            <span>🍂</span>
            <span>季節の絶景・雪見・紅葉特集（6選）</span>
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
            {furusatoCatalog.seasonal.slice(0, 5).map((item) => (
              <Link
                key={item.slug}
                href={`/${item.slug}/`}
                className="group p-3.5 rounded-xl bg-white border border-slate-200 hover:border-teal-600 hover:shadow-xs transition flex flex-col justify-between space-y-2"
              >
                <div>
                  <span className="text-[10px] font-bold text-teal-900 bg-teal-50 px-2 py-0.5 rounded mb-1.5 inline-block">
                    {item.label}
                  </span>
                  <h4 className="text-xs font-bold text-slate-900 group-hover:text-teal-700 line-clamp-2 leading-snug">
                    {item.title}
                  </h4>
                </div>
                <span className="text-[10px] font-bold text-teal-800 flex items-center gap-0.5">
                  ガイドを読む →
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ❓ よくある質問（FAQ） */}
      <section className="bg-white border border-emerald-950/10 rounded-3xl p-6 md:p-8 space-y-6 shadow-sm">
        <div className="space-y-1">
          <span className="text-[10px] font-extrabold text-teal-800 uppercase tracking-widest block">FREQUENTLY ASKED QUESTIONS</span>
          <h2 className="text-xl md:text-2xl font-black font-journal-serif text-emerald-950 flex items-center gap-2"><span>ふるさと納税宿泊クーポンに関するよくある質問</span></h2>
        </div>

        <div className="space-y-4 divide-y divide-emerald-950/10">
          <div className="pt-4 first:pt-0 space-y-1.5">
            <h4 className="text-sm font-bold text-emerald-950 flex items-start gap-2"><span className="text-amber-600 font-black">Q.</span>
              <span>なぜ実質2,000円で高級ホテルや温泉旅館に泊まれるのですか？</span></h4>
            <p className="text-xs text-emerald-950/75 leading-relaxed pl-5">
              ふるさと納税は、年間の寄付総額から自己負担金2,000円を差し引いた金額が、翌年の所得税還付や住民税控除として全額戻ってくる国の制度です。寄付額の最大30%相当の楽天トラベル宿泊クーポンが進呈されるため、上限額の範囲内であれば実質負担わずか2,000円で宿泊できる仕組みです。
            </p>
          </div>

          <div className="pt-4 space-y-1.5">
            <h4 className="text-sm font-bold text-emerald-950 flex items-start gap-2"><span className="text-amber-600 font-black">Q.</span>
              <span>先に予約してしまった宿にも、後からふるさと納税クーポンを適用できますか？</span></h4>
            <p className="text-xs text-emerald-950/75 leading-relaxed pl-5">
              はい、可能です。楽天トラベルのふるさと納税クーポンは「予約後のあとから適用」に対応しています。行きたい宿を先に予約しておき、後から寄付してクーポンを獲得後、予約確認画面からワンクリックで適用できます。
            </p>
          </div>

          <div className="pt-4 space-y-1.5">
            <h4 className="text-sm font-bold text-emerald-950 flex items-start gap-2"><span className="text-amber-600 font-black">Q.</span>
              <span>クーポンの有効期限はいつまでですか？ 2027年分として寄付したらいつ使えますか？</span></h4>
            <p className="text-xs text-emerald-950/75 leading-relaxed pl-5">
              クーポンの有効期限は「利用開始日（寄付日の翌々日）から3年間」です。旅行時期が決まった時点で2027年分として寄付しておき、翌年や翌々年のゴールデンウィーク、夏休み、シルバーウィークなどの旅行でゆっくり利用できます。
            </p>
          </div>

          <div className="pt-4 space-y-1.5">
            <h4 className="text-sm font-bold text-emerald-950 flex items-start gap-2"><span className="text-amber-600 font-black">Q.</span>
              <span>「5と0のつく日」セールなどの他の割引クーポンと併用できますか？</span></h4>
            <p className="text-xs text-emerald-950/75 leading-relaxed pl-5">
              自治体クーポン（ふるさと納税クーポン）と楽天トラベル公式発行の割引クーポンは、併用可能なプランが多数用意されています。5と0のつく日の最大20%OFFクーポンや宿限定クーポンと組み合わせることで、非常にお得な割引価格で予約することができます。
            </p>
          </div>
        </div>
      </section>

      {/* 特大予約CTAバナー */}
      <section className="bg-gradient-to-br from-amber-500 via-amber-600 to-amber-700 rounded-3xl p-8 md:p-10 text-white shadow-xl text-center space-y-4 border border-amber-400">
        <span className="inline-block text-xs font-black uppercase tracking-widest bg-black/20 px-3.5 py-1 rounded-full">
          お得な旅のチャンスを逃さない！
        </span>
        <h3 className="text-2xl md:text-3xl font-black font-journal-serif">楽天トラベル ふるさと納税クーポンを今すぐチェック</h3>
        <p className="text-amber-100 text-xs md:text-sm max-w-xl mx-auto leading-relaxed">
          控除上限額内なら自己負担実質2,000円！寄付額の最大30%相当のクーポンを獲得して憧れの温泉宿やリゾートホテルへ。シミュレーターで今年の枠を確認してみましょう。
        </p>
        <div className="pt-3">
          <a
            href={AFFILIATE_FURUSATO_URL}
            target="_blank"
            rel="sponsored noopener noreferrer"
            className="inline-flex items-center gap-2 px-8 py-4 text-base md:text-lg font-black text-amber-950 bg-white hover:bg-amber-50 rounded-2xl shadow-2xl transition transform hover:scale-105"
          >
            <span>👉 楽天ふるさと納税で対象宿・クーポンを見る</span>
            <span>↗</span>
          </a>
        </div>
      </section>

      <ShareButtons
        title="【最大30%還元】楽天トラベルふるさと納税宿泊クーポン完全攻略"
        url={`${baseUrl}/furusato/`}
      />

      {/* 画面下部 スマホ追従CTAバー */}
      <FloatingMobileCTA
        affiliateUrl={AFFILIATE_FURUSATO_URL}
        hotelName="楽天トラベル ふるさと納税宿泊クーポン"
        price="寄付額の最大30%相当還元"
      />
      <div className="my-8 max-w-5xl mx-auto px-4 sm:px-6">
        <h2 className="text-xl md:text-2xl font-bold text-stone-900 border-b border-amber-300 pb-2 mb-4 flex items-center gap-2">
          <span>❓</span> 本特集の旅行・宿泊先選びで失敗しないためのポイントは？
        </h2>
        <div className="p-4 md:p-5 rounded-2xl bg-amber-50/70 border border-amber-200 text-stone-800 text-sm leading-relaxed">
          <p className="font-bold text-amber-950 mb-1 flex items-center gap-1.5">💡 旅の専門家による結論とアドバイス</p>
          <p>【結論】旅の目的に応じて「温泉の泉質・眺望」「地産地消の旬の味覚」「主要観光地へのアクセスの良さ」を事前に比較し、楽天トラベルの口コミ評価4.0以上の高評価宿を選ぶことが満足度を高める最大の鍵です。</p>
        </div>
      </div>
      <QuestBanner href="/quest/" title="ふるさと納税×旅宿クエストで次の旅先を決める" description="ふるさと納税コースを選んで、控除枠に合うおすすめの温泉宿・旅館を診断できます。" />
    </div>
  );
}
