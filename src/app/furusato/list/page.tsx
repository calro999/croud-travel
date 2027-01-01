import { Metadata } from "next";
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
    type: "article",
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
      </div>



      {/* 🗺️ 全国のふるさと納税 宿泊クーポン対象記事 全一覧（全608件） */}
      <section className="my-16 bg-white border border-stone-200 rounded-3xl p-6 sm:p-10 shadow-sm space-y-8">
        <div>
          <span className="px-3 py-1 bg-amber-100 text-amber-900 font-bold text-xs rounded-full">
            全国の対象地・名湯・特集記事を網羅
          </span>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-stone-900 mt-3 font-journal-serif">
            ふるさと納税 宿泊クーポン対応記事・全国完全インデックス
          </h2>
          <p className="text-sm text-stone-600 mt-2 leading-relaxed">
            旅宿クラウドに掲載されている全国のふるさと納税・旅行クーポン対象記事を、エリア別およびテーマ別に全件整理しました。
            行きたい温泉地や憧れの旅行プランから、ぴったりの宿泊記事をお探しいただけます。
          </p>
        </div>

        <div className="space-y-6">

          <details className="group border border-stone-200 rounded-2xl bg-stone-50 overflow-hidden" open>
            <summary className="p-4 sm:p-5 font-bold text-stone-900 cursor-pointer flex items-center justify-between hover:bg-stone-100 transition select-none">
              <span className="flex items-center gap-2 text-base sm:text-lg">
                <span className="text-amber-600">📍</span>
                <span>北海道・東北</span>
                <span className="text-xs px-2 py-0.5 bg-amber-200 text-amber-900 rounded-full font-bold ml-2">54件</span>
              </span>
              <span className="text-stone-400 group-open:rotate-180 transition-transform duration-200 text-sm">▼</span>
            </summary>
            <div className="p-4 sm:p-6 bg-white border-t border-stone-200 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3 text-xs">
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
              <a href="/furusato-tax-akayu-wine-grape-autumn-stay/" className="p-2.5 rounded-xl border border-stone-100 hover:border-amber-400 hover:bg-amber-50/50 transition flex items-start gap-2 group/item">
                <span className="text-amber-500 font-bold shrink-0 mt-0.5">›</span>
                <span className="text-stone-700 group-hover/item:text-amber-900 leading-snug font-medium">山形ワイン＆ぶどうの郷「南陽・赤湯温泉」開湯920年の名湯と米沢牛ステー…</span>
              </a>
              <a href="/furusato-tax-akita-tazawako-nyuto-autumn-stay/" className="p-2.5 rounded-xl border border-stone-100 hover:border-amber-400 hover:bg-amber-50/50 transition flex items-start gap-2 group/item">
                <span className="text-amber-500 font-bold shrink-0 mt-0.5">›</span>
                <span className="text-stone-700 group-hover/item:text-amber-900 leading-snug font-medium">秋田・乳頭温泉郷の秘湯紅葉＆田沢湖！乳白色硫黄泉の湯めぐりと名物きりたん…</span>
              </a>
              <a href="/furusato-tax-akiu-onsen-sendai-retreat-stay/" className="p-2.5 rounded-xl border border-stone-100 hover:border-amber-400 hover:bg-amber-50/50 transition flex items-start gap-2 group/item">
                <span className="text-amber-500 font-bold shrink-0 mt-0.5">›</span>
                <span className="text-stone-700 group-hover/item:text-amber-900 leading-snug font-medium">秋保温泉をふるさと納税でお得に旅する！名取川渓谷美＆伊達政宗公ゆかりの名…</span>
              </a>
              <a href="/furusato-tax-akiu-rairaikyo-autumn-leaves-stay/" className="p-2.5 rounded-xl border border-stone-100 hover:border-amber-400 hover:bg-amber-50/50 transition flex items-start gap-2 group/item">
                <span className="text-amber-500 font-bold shrink-0 mt-0.5">›</span>
                <span className="text-stone-700 group-hover/item:text-amber-900 leading-snug font-medium">仙台の奥座敷・秋保温泉と磊々峡の奇岩紅葉！名瀑秋保大滝＆篝火露天風呂宿</span>
              </a>
              <a href="/furusato-tax-aomori-hirosaki-tsugaru-autumn-stay/" className="p-2.5 rounded-xl border border-stone-100 hover:border-amber-400 hover:bg-amber-50/50 transition flex items-start gap-2 group/item">
                <span className="text-amber-500 font-bold shrink-0 mt-0.5">›</span>
                <span className="text-stone-700 group-hover/item:text-amber-900 leading-snug font-medium">青森・弘前城菊と紅葉まつり＆津軽の秋！岩木山麓温泉と津軽りんご収穫・極上…</span>
              </a>
              <a href="/furusato-tax-aomori-towada-oirase-autumn-stay/" className="p-2.5 rounded-xl border border-stone-100 hover:border-amber-400 hover:bg-amber-50/50 transition flex items-start gap-2 group/item">
                <span className="text-amber-500 font-bold shrink-0 mt-0.5">›</span>
                <span className="text-stone-700 group-hover/item:text-amber-900 leading-snug font-medium">青森・奥入瀬渓流＆十和田湖の黄金紅葉！十和田湖畔温泉と蔦温泉・青森倉石牛会席</span>
              </a>
              <a href="/furusato-tax-bandai-azuma-skyline-autumn-stay/" className="p-2.5 rounded-xl border border-stone-100 hover:border-amber-400 hover:bg-amber-50/50 transition flex items-start gap-2 group/item">
                <span className="text-amber-500 font-bold shrink-0 mt-0.5">›</span>
                <span className="text-stone-700 group-hover/item:text-amber-900 leading-snug font-medium">日本の道100選「磐梯吾妻スカイライン」錦秋パノラマと東北屈指の白濁名湯…</span>
              </a>
              <a href="/furusato-tax-dakigaeri-kakunodate-autumn-leaves-stay/" className="p-2.5 rounded-xl border border-stone-100 hover:border-amber-400 hover:bg-amber-50/50 transition flex items-start gap-2 group/item">
                <span className="text-amber-500 font-bold shrink-0 mt-0.5">›</span>
                <span className="text-stone-700 group-hover/item:text-amber-900 leading-snug font-medium">抱返り渓谷の碧い渓流紅葉＆角館武家屋敷の黒板塀！田沢湖温泉郷宿</span>
              </a>
              <a href="/furusato-tax-firefly-viewing-hotaru-night-stream-stay/" className="p-2.5 rounded-xl border border-stone-100 hover:border-amber-400 hover:bg-amber-50/50 transition flex items-start gap-2 group/item">
                <span className="text-amber-500 font-bold shrink-0 mt-0.5">›</span>
                <span className="text-stone-700 group-hover/item:text-amber-900 leading-snug font-medium">闇夜に舞う無数の光の幻想！初夏のホタル観賞＆清流のせせらぎ温泉宿</span>
              </a>
              <a href="/furusato-tax-fukushima-iwaki-yunodake-autumn-stay/" className="p-2.5 rounded-xl border border-stone-100 hover:border-amber-400 hover:bg-amber-50/50 transition flex items-start gap-2 group/item">
                <span className="text-amber-500 font-bold shrink-0 mt-0.5">›</span>
                <span className="text-stone-700 group-hover/item:text-amber-900 leading-snug font-medium">福島・日本三古湯 いわき湯本温泉と湯の岳パノラマ紅葉！毎分5.5トンの美…</span>
              </a>
              <a href="/furusato-tax-furano-biei-lavender-nature-stay/" className="p-2.5 rounded-xl border border-stone-100 hover:border-amber-400 hover:bg-amber-50/50 transition flex items-start gap-2 group/item">
                <span className="text-amber-500 font-bold shrink-0 mt-0.5">›</span>
                <span className="text-stone-700 group-hover/item:text-amber-900 leading-snug font-medium">紫に染まるラベンダー畑と神秘の青い池！富良野・美瑛の十勝岳連峰一望リゾー…</span>
              </a>
              <a href="/furusato-tax-ginzan-onsen-taisho-romantic-stay/" className="p-2.5 rounded-xl border border-stone-100 hover:border-amber-400 hover:bg-amber-50/50 transition flex items-start gap-2 group/item">
                <span className="text-amber-500 font-bold shrink-0 mt-0.5">›</span>
                <span className="text-stone-700 group-hover/item:text-amber-900 leading-snug font-medium">ガス灯揺らめく大正ロマンの木造楼閣！銀山温泉の川沿い名門旅館＆極上尾花沢…</span>
              </a>
              <a href="/furusato-tax-hiraizumi-chusonji-genbikei-autumn-stay/" className="p-2.5 rounded-xl border border-stone-100 hover:border-amber-400 hover:bg-amber-50/50 transition flex items-start gap-2 group/item">
                <span className="text-amber-500 font-bold shrink-0 mt-0.5">›</span>
                <span className="text-stone-700 group-hover/item:text-amber-900 leading-snug font-medium">平泉・中尊寺金色堂の紅葉ライトアップ＆厳美渓郭公だんご！前沢牛・花巻温泉郷</span>
              </a>
              <a href="/furusato-tax-hiraizumi-chusonji-hanamaki-autumn-stay/" className="p-2.5 rounded-xl border border-stone-100 hover:border-amber-400 hover:bg-amber-50/50 transition flex items-start gap-2 group/item">
                <span className="text-amber-500 font-bold shrink-0 mt-0.5">›</span>
                <span className="text-stone-700 group-hover/item:text-amber-900 leading-snug font-medium">世界遺産・平泉中尊寺の月見坂紅葉＆花巻温泉郷の名湯！佳松園・藤三旅館・廣美亭</span>
              </a>
              <a href="/furusato-tax-hirosaki-castle-autumn-leaves-stay/" className="p-2.5 rounded-xl border border-stone-100 hover:border-amber-400 hover:bg-amber-50/50 transition flex items-start gap-2 group/item">
                <span className="text-amber-500 font-bold shrink-0 mt-0.5">›</span>
                <span className="text-stone-700 group-hover/item:text-amber-900 leading-snug font-medium">弘前城の天守と水鏡紅葉＆弘前城菊と紅葉まつり！津軽名湯ホテル</span>
              </a>
              <a href="/furusato-tax-hokkaido-kushiro-akan-autumn-stay/" className="p-2.5 rounded-xl border border-stone-100 hover:border-amber-400 hover:bg-amber-50/50 transition flex items-start gap-2 group/item">
                <span className="text-amber-500 font-bold shrink-0 mt-0.5">›</span>
                <span className="text-stone-700 group-hover/item:text-amber-900 leading-snug font-medium">北海道・阿寒湖温泉と釧路湿原の秋！マリモの森紅葉クルーズ＆鶴雅リゾート極…</span>
              </a>
              <a href="/furusato-tax-hokkaido-shiraoi-noboribetsu-poroto-autumn-stay/" className="p-2.5 rounded-xl border border-stone-100 hover:border-amber-400 hover:bg-amber-50/50 transition flex items-start gap-2 group/item">
                <span className="text-amber-500 font-bold shrink-0 mt-0.5">›</span>
                <span className="text-stone-700 group-hover/item:text-amber-900 leading-snug font-medium">北海道・登別温泉＆白老ポロトコタン！地獄谷の紅葉・9種の多彩な名湯＆白老…</span>
              </a>
              <a href="/furusato-tax-iwate-hachimantai-appikogen-autumn-stay/" className="p-2.5 rounded-xl border border-stone-100 hover:border-amber-400 hover:bg-amber-50/50 transition flex items-start gap-2 group/item">
                <span className="text-amber-500 font-bold shrink-0 mt-0.5">›</span>
                <span className="text-stone-700 group-hover/item:text-amber-900 leading-snug font-medium">岩手・八幡平アスピーテラインの紅葉パノラマ＆安比高原！秘湯名湯と前沢牛・…</span>
              </a>
              <a href="/furusato-tax-iwate-hanamaki-tsunagi-autumn-stay/" className="p-2.5 rounded-xl border border-stone-100 hover:border-amber-400 hover:bg-amber-50/50 transition flex items-start gap-2 group/item">
                <span className="text-amber-500 font-bold shrink-0 mt-0.5">›</span>
                <span className="text-stone-700 group-hover/item:text-amber-900 leading-snug font-medium">岩手・花巻温泉郷＆盛岡つなぎ温泉！奥羽山脈の紅葉渓谷と前沢牛・いわて牛</span>
              </a>
              <a href="/furusato-tax-jozankei-autumn-leaves-stay/" className="p-2.5 rounded-xl border border-stone-100 hover:border-amber-400 hover:bg-amber-50/50 transition flex items-start gap-2 group/item">
                <span className="text-amber-500 font-bold shrink-0 mt-0.5">›</span>
                <span className="text-stone-700 group-hover/item:text-amber-900 leading-snug font-medium">札幌の奥座敷・定山渓温泉の錦秋渓谷紅葉！豊平峡ダム＆二見吊橋と名湯宿</span>
              </a>
              <a href="/furusato-tax-jozankei-hoheikyo-autumn-leaves-stay/" className="p-2.5 rounded-xl border border-stone-100 hover:border-amber-400 hover:bg-amber-50/50 transition flex items-start gap-2 group/item">
                <span className="text-amber-500 font-bold shrink-0 mt-0.5">›</span>
                <span className="text-stone-700 group-hover/item:text-amber-900 leading-snug font-medium">定山渓温泉の豊平峡ダム紅葉＆渓谷ネイチャールミナリエ！札幌奥座敷露天風呂宿</span>
              </a>
              <a href="/furusato-tax-jozankei-onsen-sapporo-retreat-stay/" className="p-2.5 rounded-xl border border-stone-100 hover:border-amber-400 hover:bg-amber-50/50 transition flex items-start gap-2 group/item">
                <span className="text-amber-500 font-bold shrink-0 mt-0.5">›</span>
                <span className="text-stone-700 group-hover/item:text-amber-900 leading-snug font-medium">定山渓温泉をふるさと納税でお得に旅する！札幌の奥座敷！名湯露天風呂と北海…</span>
              </a>
              <a href="/furusato-tax-kawayu-akan-mashu-autumn-stay/" className="p-2.5 rounded-xl border border-stone-100 hover:border-amber-400 hover:bg-amber-50/50 transition flex items-start gap-2 group/item">
                <span className="text-amber-500 font-bold shrink-0 mt-0.5">›</span>
                <span className="text-stone-700 group-hover/item:text-amber-900 leading-snug font-medium">阿寒摩周の秋霧と屈斜路湖の紅葉！川湯温泉の強酸性硫黄泉・秋サケ・イクラ＆…</span>
              </a>
              <a href="/furusato-tax-kurokawa-onsen-satoyama-roten-stay/" className="p-2.5 rounded-xl border border-stone-100 hover:border-amber-400 hover:bg-amber-50/50 transition flex items-start gap-2 group/item">
                <span className="text-amber-500 font-bold shrink-0 mt-0.5">›</span>
                <span className="text-stone-700 group-hover/item:text-amber-900 leading-snug font-medium">黒川温泉をふるさと納税でお得に旅する！渓谷の秘湯・入湯手形で巡る露天風呂…</span>
              </a>
              <a href="/furusato-tax-miyagi-matsushima-shiogama-kaki-autumn-stay/" className="p-2.5 rounded-xl border border-stone-100 hover:border-amber-400 hover:bg-amber-50/50 transition flex items-start gap-2 group/item">
                <span className="text-amber-500 font-bold shrink-0 mt-0.5">›</span>
                <span className="text-stone-700 group-hover/item:text-amber-900 leading-snug font-medium">日本三景・松島＆塩竈の秋！松島湾の紅葉ライトアップ・解禁松島牡蠣＆極上三…</span>
              </a>
              <a href="/furusato-tax-naruko-gorge-kawatabi-autumn-stay/" className="p-2.5 rounded-xl border border-stone-100 hover:border-amber-400 hover:bg-amber-50/50 transition flex items-start gap-2 group/item">
                <span className="text-amber-500 font-bold shrink-0 mt-0.5">›</span>
                <span className="text-stone-700 group-hover/item:text-amber-900 leading-snug font-medium">鳴子峡の大紅葉と鳴子温泉郷！日本随一の多彩な泉質めぐり・仙台牛と宮城新米…</span>
              </a>
              <a href="/furusato-tax-naruko-onsen-historic-cure-stay/" className="p-2.5 rounded-xl border border-stone-100 hover:border-amber-400 hover:bg-amber-50/50 transition flex items-start gap-2 group/item">
                <span className="text-amber-500 font-bold shrink-0 mt-0.5">›</span>
                <span className="text-stone-700 group-hover/item:text-amber-900 leading-snug font-medium">鳴子温泉郷をふるさと納税でお得に旅する！千年の湯治文化と多彩な源泉めぐり…</span>
              </a>
              <a href="/furusato-tax-narukokyo-akiu-autumn-foliage-stay/" className="p-2.5 rounded-xl border border-stone-100 hover:border-amber-400 hover:bg-amber-50/50 transition flex items-start gap-2 group/item">
                <span className="text-amber-500 font-bold shrink-0 mt-0.5">›</span>
                <span className="text-stone-700 group-hover/item:text-amber-900 leading-snug font-medium">深さ100mの絶壁が燃える錦秋絵巻！鳴子峡大紅葉＆鳴子温泉郷源泉かけ流し名宿</span>
              </a>
              <a href="/furusato-tax-narukokyo-autumn-leaves-onsen-stay/" className="p-2.5 rounded-xl border border-stone-100 hover:border-amber-400 hover:bg-amber-50/50 transition flex items-start gap-2 group/item">
                <span className="text-amber-500 font-bold shrink-0 mt-0.5">›</span>
                <span className="text-stone-700 group-hover/item:text-amber-900 leading-snug font-medium">鳴子峡の深紅の大峡谷＆多彩な名湯・鳴子温泉郷！湯めぐり露天風呂宿</span>
              </a>
              <a href="/furusato-tax-noboribetsu-jigokudani-onsen-luxury-stay/" className="p-2.5 rounded-xl border border-stone-100 hover:border-amber-400 hover:bg-amber-50/50 transition flex items-start gap-2 group/item">
                <span className="text-amber-500 font-bold shrink-0 mt-0.5">›</span>
                <span className="text-stone-700 group-hover/item:text-amber-900 leading-snug font-medium">湯量毎分3000L・9種の源泉デパート！登別温泉の地獄谷一望大浴場＆カニ…</span>
              </a>
              <a href="/furusato-tax-noboribetsu-onsen-buffet-gourmet-stay/" className="p-2.5 rounded-xl border border-stone-100 hover:border-amber-400 hover:bg-amber-50/50 transition flex items-start gap-2 group/item">
                <span className="text-amber-500 font-bold shrink-0 mt-0.5">›</span>
                <span className="text-stone-700 group-hover/item:text-amber-900 leading-snug font-medium">登別温泉をふるさと納税でお得に旅する！豪華バイキング＆名湯大浴場！北海道…</span>
              </a>
              <a href="/furusato-tax-noboribetsu-onsen-jigokudani-resort-stay/" className="p-2.5 rounded-xl border border-stone-100 hover:border-amber-400 hover:bg-amber-50/50 transition flex items-start gap-2 group/item">
                <span className="text-amber-500 font-bold shrink-0 mt-0.5">›</span>
                <span className="text-stone-700 group-hover/item:text-amber-900 leading-snug font-medium">登別温泉をふるさと納税でお得に旅する！地獄谷の大パノラマ＆五大泉質温泉天国</span>
              </a>
              <a href="/furusato-tax-nyuto-onsen-secret-milky-stay/" className="p-2.5 rounded-xl border border-stone-100 hover:border-amber-400 hover:bg-amber-50/50 transition flex items-start gap-2 group/item">
                <span className="text-amber-500 font-bold shrink-0 mt-0.5">›</span>
                <span className="text-stone-700 group-hover/item:text-amber-900 leading-snug font-medium">乳頭温泉郷をふるさと納税でお得に旅する！日本屈指の乳白色秘湯＆田沢湖畔ス…</span>
              </a>
              <a href="/furusato-tax-oirase-towada-autumn-leaves-stay/" className="p-2.5 rounded-xl border border-stone-100 hover:border-amber-400 hover:bg-amber-50/50 transition flex items-start gap-2 group/item">
                <span className="text-amber-500 font-bold shrink-0 mt-0.5">›</span>
                <span className="text-stone-700 group-hover/item:text-amber-900 leading-snug font-medium">奥入瀬渓流の黄金紅葉トンネル＆十和田湖畔温泉！十和田荘・賑山亭・プリンス…</span>
              </a>
              <a href="/furusato-tax-oirase-towadako-autumn-leaves-stay/" className="p-2.5 rounded-xl border border-stone-100 hover:border-amber-400 hover:bg-amber-50/50 transition flex items-start gap-2 group/item">
                <span className="text-amber-500 font-bold shrink-0 mt-0.5">›</span>
                <span className="text-stone-700 group-hover/item:text-amber-900 leading-snug font-medium">奥入瀬渓流の黄金トンネル紅葉＆十和田湖畔の絶景名湯リゾート・青森短角牛会席</span>
              </a>
              <a href="/furusato-tax-otaru-canal-asarigawa-onsen-stay/" className="p-2.5 rounded-xl border border-stone-100 hover:border-amber-400 hover:bg-amber-50/50 transition flex items-start gap-2 group/item">
                <span className="text-amber-500 font-bold shrink-0 mt-0.5">›</span>
                <span className="text-stone-700 group-hover/item:text-amber-900 leading-snug font-medium">小樽・朝里川温泉をふるさと納税でお得に旅する！小樽運河の情緒＆北の迎賓館…</span>
              </a>
              <a href="/furusato-tax-shizuoka-shuzenji-nakaizu-autumn-stay/" className="p-2.5 rounded-xl border border-stone-100 hover:border-amber-400 hover:bg-amber-50/50 transition flex items-start gap-2 group/item">
                <span className="text-amber-500 font-bold shrink-0 mt-0.5">›</span>
                <span className="text-stone-700 group-hover/item:text-amber-900 leading-snug font-medium">静岡・伊豆最古の名湯 修善寺温泉と竹林の小径紅葉！歴史の湯回廊と極上伊豆…</span>
              </a>
              <a href="/furusato-tax-tazawako-nyuto-onsen-autumn-stay/" className="p-2.5 rounded-xl border border-stone-100 hover:border-amber-400 hover:bg-amber-50/50 transition flex items-start gap-2 group/item">
                <span className="text-amber-500 font-bold shrink-0 mt-0.5">›</span>
                <span className="text-stone-700 group-hover/item:text-amber-900 leading-snug font-medium">乳頭温泉郷の秘湯白濁露天と田沢湖の紅葉パノラマ＆秋田比内地鶏・きりたんぽ…</span>
              </a>
              <a href="/furusato-tax-tendo-yamadera-autumn-leaves-stay/" className="p-2.5 rounded-xl border border-stone-100 hover:border-amber-400 hover:bg-amber-50/50 transition flex items-start gap-2 group/item">
                <span className="text-amber-500 font-bold shrink-0 mt-0.5">›</span>
                <span className="text-stone-700 group-hover/item:text-amber-900 leading-snug font-medium">松尾芭蕉ゆかりの山寺・立石寺の絶景紅葉＆天童温泉！山形牛と名湯旅館</span>
              </a>
              <a href="/furusato-tax-terraced-rice-fields-satoyama-onsen-stay/" className="p-2.5 rounded-xl border border-stone-100 hover:border-amber-400 hover:bg-amber-50/50 transition flex items-start gap-2 group/item">
                <span className="text-amber-500 font-bold shrink-0 mt-0.5">›</span>
                <span className="text-stone-700 group-hover/item:text-amber-900 leading-snug font-medium">絶景棚田＆日本の原風景里山温泉宿</span>
              </a>
              <a href="/furusato-tax-toya-onsen-lake-view-fireworks-stay/" className="p-2.5 rounded-xl border border-stone-100 hover:border-amber-400 hover:bg-amber-50/50 transition flex items-start gap-2 group/item">
                <span className="text-amber-500 font-bold shrink-0 mt-0.5">›</span>
                <span className="text-stone-700 group-hover/item:text-amber-900 leading-snug font-medium">洞爺湖温泉をふるさと納税でお得に旅する！全室レイクビュー＆ロングラン花火…</span>
              </a>
              <a href="/furusato-tax-toyako-onsen-lakeview-fireworks-stay/" className="p-2.5 rounded-xl border border-stone-100 hover:border-amber-400 hover:bg-amber-50/50 transition flex items-start gap-2 group/item">
                <span className="text-amber-500 font-bold shrink-0 mt-0.5">›</span>
                <span className="text-stone-700 group-hover/item:text-amber-900 leading-snug font-medium">洞爺湖温泉をふるさと納税でお得に旅する！ロングラン花火＆湖上インフィニテ…</span>
              </a>
              <a href="/furusato-tax-toyama-himi-amaharashi-autumn-stay/" className="p-2.5 rounded-xl border border-stone-100 hover:border-amber-400 hover:bg-amber-50/50 transition flex items-start gap-2 group/item">
                <span className="text-amber-500 font-bold shrink-0 mt-0.5">›</span>
                <span className="text-stone-700 group-hover/item:text-amber-900 leading-snug font-medium">富山・氷見温泉郷と雨晴海岸！富山湾越しの立山連峰初冠雪＆氷見寒ブリ・紅ズ…</span>
              </a>
              <a href="/furusato-tax-tsuruoka-atsumi-autumn-stay/" className="p-2.5 rounded-xl border border-stone-100 hover:border-amber-400 hover:bg-amber-50/50 transition flex items-start gap-2 group/item">
                <span className="text-amber-500 font-bold shrink-0 mt-0.5">›</span>
                <span className="text-stone-700 group-hover/item:text-amber-900 leading-snug font-medium">あつみ温泉の湯けむりと温海川の鮭遡上！出羽の秋味覚（庄内柿・山形牛・日本…</span>
              </a>
              <a href="/furusato-tax-urabandai-goshikinuma-autumn-leaves-stay/" className="p-2.5 rounded-xl border border-stone-100 hover:border-amber-400 hover:bg-amber-50/50 transition flex items-start gap-2 group/item">
                <span className="text-amber-500 font-bold shrink-0 mt-0.5">›</span>
                <span className="text-stone-700 group-hover/item:text-amber-900 leading-snug font-medium">裏磐梯五色沼の神秘の湖沼群紅葉＆磐梯山ゴールドライン！高原リゾート温泉</span>
              </a>
              <a href="/furusato-tax-yamadera-tendo-autumn-leaves-stay/" className="p-2.5 rounded-xl border border-stone-100 hover:border-amber-400 hover:bg-amber-50/50 transition flex items-start gap-2 group/item">
                <span className="text-amber-500 font-bold shrink-0 mt-0.5">›</span>
                <span className="text-stone-700 group-hover/item:text-amber-900 leading-snug font-medium">山寺立石寺の奇岩絶壁紅葉＆開運千段石段！天童温泉湯めぐり・山形牛芋煮宿</span>
              </a>
              <a href="/furusato-tax-yamagata-yonezawa-onogawa-autumn-stay/" className="p-2.5 rounded-xl border border-stone-100 hover:border-amber-400 hover:bg-amber-50/50 transition flex items-start gap-2 group/item">
                <span className="text-amber-500 font-bold shrink-0 mt-0.5">›</span>
                <span className="text-stone-700 group-hover/item:text-amber-900 leading-snug font-medium">山形・米沢牛のふるさと小野川温泉＆白布温泉！小野小町開湯の美肌湯と天元台紅葉</span>
              </a>
              <a href="/furusato-tax-yamagata-zao-onsen-okama-stay/" className="p-2.5 rounded-xl border border-stone-100 hover:border-amber-400 hover:bg-amber-50/50 transition flex items-start gap-2 group/item">
                <span className="text-amber-500 font-bold shrink-0 mt-0.5">›</span>
                <span className="text-stone-700 group-hover/item:text-amber-900 leading-snug font-medium">エメラルドの火口湖「御釜」と冬の樹氷スノーモンスター！山形蔵王温泉の乳白…</span>
              </a>
              <a href="/furusato-tax-zao-echoline-autumn-leaves-stay/" className="p-2.5 rounded-xl border border-stone-100 hover:border-amber-400 hover:bg-amber-50/50 transition flex items-start gap-2 group/item">
                <span className="text-amber-500 font-bold shrink-0 mt-0.5">›</span>
                <span className="text-stone-700 group-hover/item:text-amber-900 leading-snug font-medium">蔵王エコーラインの絶景ドライブ紅葉＆強酸性白濁名湯・蔵王温泉で味わう極上…</span>
              </a>
              <a href="/furusato-tax-zao-okama-autumn-leaves-hotspring-stay/" className="p-2.5 rounded-xl border border-stone-100 hover:border-amber-400 hover:bg-amber-50/50 transition flex items-start gap-2 group/item">
                <span className="text-amber-500 font-bold shrink-0 mt-0.5">›</span>
                <span className="text-stone-700 group-hover/item:text-amber-900 leading-snug font-medium">神秘の火口湖・御釜と三段紅葉！蔵王エコーライン＆強酸性白濁にごり湯名宿</span>
              </a>
              <a href="/furusato-tax-zao-onsen-acid-sulfur-stay/" className="p-2.5 rounded-xl border border-stone-100 hover:border-amber-400 hover:bg-amber-50/50 transition flex items-start gap-2 group/item">
                <span className="text-amber-500 font-bold shrink-0 mt-0.5">›</span>
                <span className="text-stone-700 group-hover/item:text-amber-900 leading-snug font-medium">蔵王温泉をふるさと納税でお得に旅する！日本屈指の強酸性白濁硫黄泉＆山形牛…</span>
              </a>
            </div>
          </details>

          <details className="group border border-stone-200 rounded-2xl bg-stone-50 overflow-hidden" open>
            <summary className="p-4 sm:p-5 font-bold text-stone-900 cursor-pointer flex items-center justify-between hover:bg-stone-100 transition select-none">
              <span className="flex items-center gap-2 text-base sm:text-lg">
                <span className="text-amber-600">📍</span>
                <span>関東（箱根・草津・日光など）</span>
                <span className="text-xs px-2 py-0.5 bg-amber-200 text-amber-900 rounded-full font-bold ml-2">44件</span>
              </span>
              <span className="text-stone-400 group-open:rotate-180 transition-transform duration-200 text-sm">▼</span>
            </summary>
            <div className="p-4 sm:p-6 bg-white border-t border-stone-200 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3 text-xs">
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
              <a href="/furusato-tax-chichibu-nagatoro-line-kudari-stay/" className="p-2.5 rounded-xl border border-stone-100 hover:border-amber-400 hover:bg-amber-50/50 transition flex items-start gap-2 group/item">
                <span className="text-amber-500 font-bold shrink-0 mt-0.5">›</span>
                <span className="text-stone-700 group-hover/item:text-amber-900 leading-snug font-medium">長瀞ライン下りと岩畳の紅葉絵巻！秩父温泉郷の名湯・名物豚みそ丼＆わらじカ…</span>
              </a>
              <a href="/furusato-tax-chichibu-nagatoro-nature-onsen-stay/" className="p-2.5 rounded-xl border border-stone-100 hover:border-amber-400 hover:bg-amber-50/50 transition flex items-start gap-2 group/item">
                <span className="text-amber-500 font-bold shrink-0 mt-0.5">›</span>
                <span className="text-stone-700 group-hover/item:text-amber-900 leading-snug font-medium">名勝岩畳と長瀞ライン下り！秩父・長瀞の横瀬川清流望む露天風呂＆創業190…</span>
              </a>
              <a href="/furusato-tax-chuzenji-onsen-lake-kanaya-stay/" className="p-2.5 rounded-xl border border-stone-100 hover:border-amber-400 hover:bg-amber-50/50 transition flex items-start gap-2 group/item">
                <span className="text-amber-500 font-bold shrink-0 mt-0.5">›</span>
                <span className="text-stone-700 group-hover/item:text-amber-900 leading-snug font-medium">中禅寺湖温泉をふるさと納税でお得に旅する！白濁硫黄露天風呂＆湖畔絶景クラ…</span>
              </a>
              <a href="/furusato-tax-daigo-fukuroda-falls-autumn-stay/" className="p-2.5 rounded-xl border border-stone-100 hover:border-amber-400 hover:bg-amber-50/50 transition flex items-start gap-2 group/item">
                <span className="text-amber-500 font-bold shrink-0 mt-0.5">›</span>
                <span className="text-stone-700 group-hover/item:text-amber-900 leading-snug font-medium">袋田の滝の四段紅葉と奥久慈大子温泉！名物奥久慈軍鶏・常陸牛と秋蕎麦を味わ…</span>
              </a>
              <a href="/furusato-tax-gora-autumn-leaves-stay/" className="p-2.5 rounded-xl border border-stone-100 hover:border-amber-400 hover:bg-amber-50/50 transition flex items-start gap-2 group/item">
                <span className="text-amber-500 font-bold shrink-0 mt-0.5">›</span>
                <span className="text-stone-700 group-hover/item:text-amber-900 leading-snug font-medium">箱根強羅温泉・箱根美術館の苔庭紅葉＆強羅公園秋のバラ！白濁にごり湯宿</span>
              </a>
              <a href="/furusato-tax-gora-onsen-private-roten-luxury-stay/" className="p-2.5 rounded-xl border border-stone-100 hover:border-amber-400 hover:bg-amber-50/50 transition flex items-start gap-2 group/item">
                <span className="text-amber-500 font-bold shrink-0 mt-0.5">›</span>
                <span className="text-stone-700 group-hover/item:text-amber-900 leading-snug font-medium">箱根・強羅温泉をふるさと納税でお得に旅する！全室客室露天風呂付き極上宿特集</span>
              </a>
              <a href="/furusato-tax-hakone-gora-autumn-leaves-stay/" className="p-2.5 rounded-xl border border-stone-100 hover:border-amber-400 hover:bg-amber-50/50 transition flex items-start gap-2 group/item">
                <span className="text-amber-500 font-bold shrink-0 mt-0.5">›</span>
                <span className="text-stone-700 group-hover/item:text-amber-900 leading-snug font-medium">箱根強羅温泉の登山鉄道紅葉トンネル＆箱根美術館苔庭！白濁にごり湯宿</span>
              </a>
              <a href="/furusato-tax-hakone-gora-onsen-art-luxury-stay/" className="p-2.5 rounded-xl border border-stone-100 hover:border-amber-400 hover:bg-amber-50/50 transition flex items-start gap-2 group/item">
                <span className="text-amber-500 font-bold shrink-0 mt-0.5">›</span>
                <span className="text-stone-700 group-hover/item:text-amber-900 leading-snug font-medium">箱根強羅温泉をふるさと納税でお得に旅する！美肌のにごり湯＆全室露天風呂付…</span>
              </a>
              <a href="/furusato-tax-hakone-onsen-open-air-bath-stay/" className="p-2.5 rounded-xl border border-stone-100 hover:border-amber-400 hover:bg-amber-50/50 transition flex items-start gap-2 group/item">
                <span className="text-amber-500 font-bold shrink-0 mt-0.5">›</span>
                <span className="text-stone-700 group-hover/item:text-amber-900 leading-snug font-medium">都心から85分の極上名湯！箱根湯本温泉の絶景大露天風呂＆客室露天名門宿</span>
              </a>
              <a href="/furusato-tax-hakone-sengokuhara-pampas-luxury-stay/" className="p-2.5 rounded-xl border border-stone-100 hover:border-amber-400 hover:bg-amber-50/50 transition flex items-start gap-2 group/item">
                <span className="text-amber-500 font-bold shrink-0 mt-0.5">›</span>
                <span className="text-stone-700 group-hover/item:text-amber-900 leading-snug font-medium">箱根仙石原温泉をふるさと納税でお得に旅する！黄金のすすき草原＆大涌谷美肌…</span>
              </a>
              <a href="/furusato-tax-hakone-yumoto-gateway-luxury-stay/" className="p-2.5 rounded-xl border border-stone-100 hover:border-amber-400 hover:bg-amber-50/50 transition flex items-start gap-2 group/item">
                <span className="text-amber-500 font-bold shrink-0 mt-0.5">›</span>
                <span className="text-stone-700 group-hover/item:text-amber-900 leading-snug font-medium">箱根湯本温泉をふるさと納税でお得に旅する！玄関口の極上湯浴み＆老舗名宿特…</span>
              </a>
              <a href="/furusato-tax-harunako-ikaho-autumn-stay/" className="p-2.5 rounded-xl border border-stone-100 hover:border-amber-400 hover:bg-amber-50/50 transition flex items-start gap-2 group/item">
                <span className="text-amber-500 font-bold shrink-0 mt-0.5">›</span>
                <span className="text-stone-700 group-hover/item:text-amber-900 leading-snug font-medium">榛名湖の紅葉ロープウェイと伊香保温泉石段街！黄金の湯・白銀の湯と極上上州…</span>
              </a>
              <a href="/furusato-tax-ikaho-kajikabashi-autumn-leaves-stay/" className="p-2.5 rounded-xl border border-stone-100 hover:border-amber-400 hover:bg-amber-50/50 transition flex items-start gap-2 group/item">
                <span className="text-amber-500 font-bold shrink-0 mt-0.5">›</span>
                <span className="text-stone-700 group-hover/item:text-amber-900 leading-snug font-medium">伊香保温泉の河鹿橋もみじライトアップ＆365段石段街！黄金の湯宿</span>
              </a>
              <a href="/furusato-tax-ikaho-onsen-ishidan-golden-bath-stay/" className="p-2.5 rounded-xl border border-stone-100 hover:border-amber-400 hover:bg-amber-50/50 transition flex items-start gap-2 group/item">
                <span className="text-amber-500 font-bold shrink-0 mt-0.5">›</span>
                <span className="text-stone-700 group-hover/item:text-amber-900 leading-snug font-medium">伊香保温泉をふるさと納税でお得に旅する！石段街の風情＆名湯「黄金の湯・白…</span>
              </a>
              <a href="/furusato-tax-ikaho-onsen-stone-steps-luxury-stay/" className="p-2.5 rounded-xl border border-stone-100 hover:border-amber-400 hover:bg-amber-50/50 transition flex items-start gap-2 group/item">
                <span className="text-amber-500 font-bold shrink-0 mt-0.5">›</span>
                <span className="text-stone-700 group-hover/item:text-amber-900 leading-snug font-medium">365段の石段街と情緒あふれる湯滝！伊香保温泉の「黄金の湯」「白銀の湯」…</span>
              </a>
              <a href="/furusato-tax-ikaho-stone-steps-retro-luxury-stay/" className="p-2.5 rounded-xl border border-stone-100 hover:border-amber-400 hover:bg-amber-50/50 transition flex items-start gap-2 group/item">
                <span className="text-amber-500 font-bold shrink-0 mt-0.5">›</span>
                <span className="text-stone-700 group-hover/item:text-amber-900 leading-snug font-medium">伊香保温泉をふるさと納税でお得に旅する！365段の石段街と黄金の湯＆白銀…</span>
              </a>
              <a href="/furusato-tax-kamakura-shonan-ocean-history-stay/" className="p-2.5 rounded-xl border border-stone-100 hover:border-amber-400 hover:bg-amber-50/50 transition flex items-start gap-2 group/item">
                <span className="text-amber-500 font-bold shrink-0 mt-0.5">›</span>
                <span className="text-stone-700 group-hover/item:text-amber-900 leading-snug font-medium">鎌倉・湘南をふるさと納税でお得に旅する！七里ヶ浜オーシャンビュー＆古都の…</span>
              </a>
              <a href="/furusato-tax-katsuura-kumano-kodo-autumn-stay/" className="p-2.5 rounded-xl border border-stone-100 hover:border-amber-400 hover:bg-amber-50/50 transition flex items-start gap-2 group/item">
                <span className="text-amber-500 font-bold shrink-0 mt-0.5">›</span>
                <span className="text-stone-700 group-hover/item:text-amber-900 leading-snug font-medium">世界遺産・熊野古道の大門坂紅葉＆那智の滝！南紀勝浦の大洞窟露天風呂宿</span>
              </a>
              <a href="/furusato-tax-kinugawa-nikko-world-heritage-stay/" className="p-2.5 rounded-xl border border-stone-100 hover:border-amber-400 hover:bg-amber-50/50 transition flex items-start gap-2 group/item">
                <span className="text-amber-500 font-bold shrink-0 mt-0.5">›</span>
                <span className="text-stone-700 group-hover/item:text-amber-900 leading-snug font-medium">世界遺産日光東照宮の歴史と中禅寺湖の絶景！奥日光の乳白色硫黄泉＆日本最古…</span>
              </a>
              <a href="/furusato-tax-kinugawa-ryuokyo-autumn-leaves-stay/" className="p-2.5 rounded-xl border border-stone-100 hover:border-amber-400 hover:bg-amber-50/50 transition flex items-start gap-2 group/item">
                <span className="text-amber-500 font-bold shrink-0 mt-0.5">›</span>
                <span className="text-stone-700 group-hover/item:text-amber-900 leading-snug font-medium">鬼怒川温泉の龍王峡紅葉ハイキング＆ライン下り！鬼怒川渓谷露天風呂宿</span>
              </a>
              <a href="/furusato-tax-kusatsu-onsen-yubatake-heritage-stay/" className="p-2.5 rounded-xl border border-stone-100 hover:border-amber-400 hover:bg-amber-50/50 transition flex items-start gap-2 group/item">
                <span className="text-amber-500 font-bold shrink-0 mt-0.5">›</span>
                <span className="text-stone-700 group-hover/item:text-amber-900 leading-snug font-medium">草津温泉をふるさと納税でお得に旅する！湯畑徒歩圏内の老舗名宿特集！源泉か…</span>
              </a>
              <a href="/furusato-tax-kusatsu-onsen-yubatake-walk-luxury-stay/" className="p-2.5 rounded-xl border border-stone-100 hover:border-amber-400 hover:bg-amber-50/50 transition flex items-start gap-2 group/item">
                <span className="text-amber-500 font-bold shrink-0 mt-0.5">›</span>
                <span className="text-stone-700 group-hover/item:text-amber-900 leading-snug font-medium">天下の名湯・草津温泉の真髄を味わう！湯畑徒歩圏＆名物源泉掛け流し名門旅館</span>
              </a>
              <a href="/furusato-tax-minakami-onsen-tanigawadake-stay/" className="p-2.5 rounded-xl border border-stone-100 hover:border-amber-400 hover:bg-amber-50/50 transition flex items-start gap-2 group/item">
                <span className="text-amber-500 font-bold shrink-0 mt-0.5">›</span>
                <span className="text-stone-700 group-hover/item:text-amber-900 leading-snug font-medium">水上温泉郷をふるさと納税でお得に旅する！谷川岳の絶景＆利根川渓流露天！上…</span>
              </a>
              <a href="/furusato-tax-minakami-tanigawa-autumn-stay/" className="p-2.5 rounded-xl border border-stone-100 hover:border-amber-400 hover:bg-amber-50/50 transition flex items-start gap-2 group/item">
                <span className="text-amber-500 font-bold shrink-0 mt-0.5">›</span>
                <span className="text-stone-700 group-hover/item:text-amber-900 leading-snug font-medium">谷川岳の紅葉ロープウェイとみなかみ十八湯！利根川源流の渓谷美と上州牛・舞…</span>
              </a>
              <a href="/furusato-tax-minakami-tanigawadake-autumn-stay/" className="p-2.5 rounded-xl border border-stone-100 hover:border-amber-400 hover:bg-amber-50/50 transition flex items-start gap-2 group/item">
                <span className="text-amber-500 font-bold shrink-0 mt-0.5">›</span>
                <span className="text-stone-700 group-hover/item:text-amber-900 leading-snug font-medium">谷川岳一ノ倉沢の岩壁紅葉と利根川渓谷美＆みなかみ温泉郷の源泉湯宿・上州牛会席</span>
              </a>
              <a href="/furusato-tax-nagatoro-iwadatami-autumn-leaves-stay/" className="p-2.5 rounded-xl border border-stone-100 hover:border-amber-400 hover:bg-amber-50/50 transition flex items-start gap-2 group/item">
                <span className="text-amber-500 font-bold shrink-0 mt-0.5">›</span>
                <span className="text-stone-700 group-hover/item:text-amber-900 leading-snug font-medium">長瀞ラインくだりの岩畳紅葉＆月の石もみじ公園ライトアップ！秩父温泉宿</span>
              </a>
              <a href="/furusato-tax-nanki-nachikatsuura-tuna-autumn-stay/" className="p-2.5 rounded-xl border border-stone-100 hover:border-amber-400 hover:bg-amber-50/50 transition flex items-start gap-2 group/item">
                <span className="text-amber-500 font-bold shrink-0 mt-0.5">›</span>
                <span className="text-stone-700 group-hover/item:text-amber-900 leading-snug font-medium">那智の滝と熊野古道の秋紅葉！南紀勝浦温泉の海辺洞窟露天風呂・生まぐろ＆熊…</span>
              </a>
              <a href="/furusato-tax-nasu-chause-autumn-leaves-stay/" className="p-2.5 rounded-xl border border-stone-100 hover:border-amber-400 hover:bg-amber-50/50 transition flex items-start gap-2 group/item">
                <span className="text-amber-500 font-bold shrink-0 mt-0.5">›</span>
                <span className="text-stone-700 group-hover/item:text-amber-900 leading-snug font-medium">那須高原・茶臼岳の山岳紅葉ロープウェイ＆殺生石！那須温泉名湯・鹿の湯白濁泉</span>
              </a>
              <a href="/furusato-tax-nasu-highland-onsen-resort-stay/" className="p-2.5 rounded-xl border border-stone-100 hover:border-amber-400 hover:bg-amber-50/50 transition flex items-start gap-2 group/item">
                <span className="text-amber-500 font-bold shrink-0 mt-0.5">›</span>
                <span className="text-stone-700 group-hover/item:text-amber-900 leading-snug font-medium">ロイヤルリゾート那須の自然と名湯！那須温泉の美肌露天風呂＆極上とちぎ和牛…</span>
              </a>
              <a href="/furusato-tax-nasu-kougen-autumn-leaves-stay/" className="p-2.5 rounded-xl border border-stone-100 hover:border-amber-400 hover:bg-amber-50/50 transition flex items-start gap-2 group/item">
                <span className="text-amber-500 font-bold shrink-0 mt-0.5">›</span>
                <span className="text-stone-700 group-hover/item:text-amber-900 leading-snug font-medium">那須ロープウェイ茶臼岳の絨毯紅葉＆那須高原リゾート！開湯1300年名湯旅館</span>
              </a>
              <a href="/furusato-tax-nasu-onsen-shikanoyu-resort-stay/" className="p-2.5 rounded-xl border border-stone-100 hover:border-amber-400 hover:bg-amber-50/50 transition flex items-start gap-2 group/item">
                <span className="text-amber-500 font-bold shrink-0 mt-0.5">›</span>
                <span className="text-stone-700 group-hover/item:text-amber-900 leading-snug font-medium">那須温泉郷をふるさと納税でお得に旅する！開湯千三百年「鹿の湯」の白濁湯＆…</span>
              </a>
              <a href="/furusato-tax-nasu-rindo-momiji-autumn-stay/" className="p-2.5 rounded-xl border border-stone-100 hover:border-amber-400 hover:bg-amber-50/50 transition flex items-start gap-2 group/item">
                <span className="text-amber-500 font-bold shrink-0 mt-0.5">›</span>
                <span className="text-stone-700 group-hover/item:text-amber-900 leading-snug font-medium">那須もみじ谷大吊橋と高原の紅葉ドライブ！那須温泉郷の白濁名湯・那須和牛ス…</span>
              </a>
              <a href="/furusato-tax-nikko-chuzenji-autumn-foliage-stay/" className="p-2.5 rounded-xl border border-stone-100 hover:border-amber-400 hover:bg-amber-50/50 transition flex items-start gap-2 group/item">
                <span className="text-amber-500 font-bold shrink-0 mt-0.5">›</span>
                <span className="text-stone-700 group-hover/item:text-amber-900 leading-snug font-medium">湖面に映える錦秋の男体山！日光中禅寺湖・いろは坂＆奥日光にごり湯温泉宿</span>
              </a>
              <a href="/furusato-tax-nikko-irohazaka-chuzenji-autumn-stay/" className="p-2.5 rounded-xl border border-stone-100 hover:border-amber-400 hover:bg-amber-50/50 transition flex items-start gap-2 group/item">
                <span className="text-amber-500 font-bold shrink-0 mt-0.5">›</span>
                <span className="text-stone-700 group-hover/item:text-amber-900 leading-snug font-medium">日光・いろは坂の絶景紅葉と中禅寺湖・奥日光湯元温泉の白濁硫黄泉を満喫する…</span>
              </a>
              <a href="/furusato-tax-tokyo-asakusa-skytree-view-stay/" className="p-2.5 rounded-xl border border-stone-100 hover:border-amber-400 hover:bg-amber-50/50 transition flex items-start gap-2 group/item">
                <span className="text-amber-500 font-bold shrink-0 mt-0.5">›</span>
                <span className="text-stone-700 group-hover/item:text-amber-900 leading-snug font-medium">浅草・スカイツリーをふるさと納税でお得に旅する！雷門の情緒＆大迫力のタワ…</span>
              </a>
              <a href="/furusato-tax-tokyo-disney-resort-official-hotel-stay/" className="p-2.5 rounded-xl border border-stone-100 hover:border-amber-400 hover:bg-amber-50/50 transition flex items-start gap-2 group/item">
                <span className="text-amber-500 font-bold shrink-0 mt-0.5">›</span>
                <span className="text-stone-700 group-hover/item:text-amber-900 leading-snug font-medium">舞浜直結！東京ディズニーリゾート公式オフィシャルホテル</span>
              </a>
              <a href="/furusato-tax-tokyo-ginza-luxury-shopping-stay/" className="p-2.5 rounded-xl border border-stone-100 hover:border-amber-400 hover:bg-amber-50/50 transition flex items-start gap-2 group/item">
                <span className="text-amber-500 font-bold shrink-0 mt-0.5">›</span>
                <span className="text-stone-700 group-hover/item:text-amber-900 leading-snug font-medium">東京・銀座をふるさと納税でお得に旅する！歌舞伎座・ショッピング＆極上スカ…</span>
              </a>
              <a href="/furusato-tax-tokyo-station-marunouchi-luxury-stay/" className="p-2.5 rounded-xl border border-stone-100 hover:border-amber-400 hover:bg-amber-50/50 transition flex items-start gap-2 group/item">
                <span className="text-amber-500 font-bold shrink-0 mt-0.5">›</span>
                <span className="text-stone-700 group-hover/item:text-amber-900 leading-snug font-medium">東京駅・丸の内をふるさと納税でお得に旅する！重要文化財駅舎＆皇居ビュー！…</span>
              </a>
              <a href="/furusato-tax-yokohama-minatomirai-nightview-luxury-stay/" className="p-2.5 rounded-xl border border-stone-100 hover:border-amber-400 hover:bg-amber-50/50 transition flex items-start gap-2 group/item">
                <span className="text-amber-500 font-bold shrink-0 mt-0.5">›</span>
                <span className="text-stone-700 group-hover/item:text-amber-900 leading-snug font-medium">大観覧車とベイブリッジの煌めく夜景！横浜みなとみらい夜景ラグジュアリーホテル</span>
              </a>
              <a href="/furusato-tax-yugawara-autumn-leaves-stay/" className="p-2.5 rounded-xl border border-stone-100 hover:border-amber-400 hover:bg-amber-50/50 transition flex items-start gap-2 group/item">
                <span className="text-amber-500 font-bold shrink-0 mt-0.5">›</span>
                <span className="text-stone-700 group-hover/item:text-amber-900 leading-snug font-medium">都心から70分！湯河原温泉・万葉公園の紅葉散策＆文豪が愛した名湯旅館</span>
              </a>
              <a href="/furusato-tax-yugawara-onsen-ryotei-kaiseki-stay/" className="p-2.5 rounded-xl border border-stone-100 hover:border-amber-400 hover:bg-amber-50/50 transition flex items-start gap-2 group/item">
                <span className="text-amber-500 font-bold shrink-0 mt-0.5">›</span>
                <span className="text-stone-700 group-hover/item:text-amber-900 leading-snug font-medium">湯河原温泉をふるさと納税でお得に旅する！文豪が愛した名湯＆極上料亭懐石！…</span>
              </a>
            </div>
          </details>

          <details className="group border border-stone-200 rounded-2xl bg-stone-50 overflow-hidden" open>
            <summary className="p-4 sm:p-5 font-bold text-stone-900 cursor-pointer flex items-center justify-between hover:bg-stone-100 transition select-none">
              <span className="flex items-center gap-2 text-base sm:text-lg">
                <span className="text-amber-600">📍</span>
                <span>中部・北陸・甲信越（軽井沢・熱海・下呂など）</span>
                <span className="text-xs px-2 py-0.5 bg-amber-200 text-amber-900 rounded-full font-bold ml-2">79件</span>
              </span>
              <span className="text-stone-400 group-open:rotate-180 transition-transform duration-200 text-sm">▼</span>
            </summary>
            <div className="p-4 sm:p-6 bg-white border-t border-stone-200 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3 text-xs">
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
              <a href="/furusato-tax-atami-onsen-fireworks-ocean-stay/" className="p-2.5 rounded-xl border border-stone-100 hover:border-amber-400 hover:bg-amber-50/50 transition flex items-start gap-2 group/item">
                <span className="text-amber-500 font-bold shrink-0 mt-0.5">›</span>
                <span className="text-stone-700 group-hover/item:text-amber-900 leading-snug font-medium">熱海温泉をふるさと納税でお得に旅する！相模湾オーシャンビュー＆熱海海上花…</span>
              </a>
              <a href="/furusato-tax-brand-jidori-mizutaki-gourmet-stay/" className="p-2.5 rounded-xl border border-stone-100 hover:border-amber-400 hover:bg-amber-50/50 transition flex items-start gap-2 group/item">
                <span className="text-amber-500 font-bold shrink-0 mt-0.5">›</span>
                <span className="text-stone-700 group-hover/item:text-amber-900 leading-snug font-medium">ブランド地鶏・水炊き・軍鶏料理の名湯宿</span>
              </a>
              <a href="/furusato-tax-chirihama-wakura-autumn-stay/" className="p-2.5 rounded-xl border border-stone-100 hover:border-amber-400 hover:bg-amber-50/50 transition flex items-start gap-2 group/item">
                <span className="text-amber-500 font-bold shrink-0 mt-0.5">›</span>
                <span className="text-stone-700 group-hover/item:text-amber-900 leading-snug font-medium">日本唯一の波打ち際ドライブ「千里浜なぎさドライブウェイ」夕景＆和倉温泉・…</span>
              </a>
              <a href="/furusato-tax-echigo-tsumari-tokamachi-autumn-stay/" className="p-2.5 rounded-xl border border-stone-100 hover:border-amber-400 hover:bg-amber-50/50 transition flex items-start gap-2 group/item">
                <span className="text-amber-500 font-bold shrink-0 mt-0.5">›</span>
                <span className="text-stone-700 group-hover/item:text-amber-900 leading-snug font-medium">十日町・星峠の棚田雲海と日本三大薬湯・松之山温泉！魚沼新米コシヒカリ＆越…</span>
              </a>
              <a href="/furusato-tax-echigo-yuzawa-naeba-dragondola-stay/" className="p-2.5 rounded-xl border border-stone-100 hover:border-amber-400 hover:bg-amber-50/50 transition flex items-start gap-2 group/item">
                <span className="text-amber-500 font-bold shrink-0 mt-0.5">›</span>
                <span className="text-stone-700 group-hover/item:text-amber-900 leading-snug font-medium">苗場ドラゴンドラの紅葉空中散歩と越後湯沢温泉！南魚沼産新米コシヒカリと地…</span>
              </a>
              <a href="/furusato-tax-echigo-yuzawa-onsen-sake-stay/" className="p-2.5 rounded-xl border border-stone-100 hover:border-amber-400 hover:bg-amber-50/50 transition flex items-start gap-2 group/item">
                <span className="text-amber-500 font-bold shrink-0 mt-0.5">›</span>
                <span className="text-stone-700 group-hover/item:text-amber-900 leading-snug font-medium">川端康成『雪国』の舞台！越後湯沢温泉の展望絶景露天風呂＆本場魚沼産コシヒ…</span>
              </a>
              <a href="/furusato-tax-echigo-yuzawa-onsen-snow-country-stay/" className="p-2.5 rounded-xl border border-stone-100 hover:border-amber-400 hover:bg-amber-50/50 transition flex items-start gap-2 group/item">
                <span className="text-amber-500 font-bold shrink-0 mt-0.5">›</span>
                <span className="text-stone-700 group-hover/item:text-amber-900 leading-snug font-medium">新幹線直結！川端康成「雪国」の文学名湯＆魚沼産コシヒカリ美食ステイ完全ガイド</span>
              </a>
              <a href="/furusato-tax-fuji-view-onsen-resort-stay/" className="p-2.5 rounded-xl border border-stone-100 hover:border-amber-400 hover:bg-amber-50/50 transition flex items-start gap-2 group/item">
                <span className="text-amber-500 font-bold shrink-0 mt-0.5">›</span>
                <span className="text-stone-700 group-hover/item:text-amber-900 leading-snug font-medium">絶景富士山ビュー露天風呂宿</span>
              </a>
              <a href="/furusato-tax-fuji-view-open-air-bath-luxury-stay/" className="p-2.5 rounded-xl border border-stone-100 hover:border-amber-400 hover:bg-amber-50/50 transition flex items-start gap-2 group/item">
                <span className="text-amber-500 font-bold shrink-0 mt-0.5">›</span>
                <span className="text-stone-700 group-hover/item:text-amber-900 leading-snug font-medium">霊峰富士の絶景を湯船から一望！富士山＆河口湖ビュー露天風呂名門宿</span>
              </a>
              <a href="/furusato-tax-fujikawaguchiko-autumn-leaves-festival-stay/" className="p-2.5 rounded-xl border border-stone-100 hover:border-amber-400 hover:bg-amber-50/50 transition flex items-start gap-2 group/item">
                <span className="text-amber-500 font-bold shrink-0 mt-0.5">›</span>
                <span className="text-stone-700 group-hover/item:text-amber-900 leading-snug font-medium">富士山と燃えるような紅葉の競演！富士河口湖紅葉まつり・もみじ回廊＆絶景温…</span>
              </a>
              <a href="/furusato-tax-fujisan-view-luxury-open-air-bath-stay/" className="p-2.5 rounded-xl border border-stone-100 hover:border-amber-400 hover:bg-amber-50/50 transition flex items-start gap-2 group/item">
                <span className="text-amber-500 font-bold shrink-0 mt-0.5">›</span>
                <span className="text-stone-700 group-hover/item:text-amber-900 leading-snug font-medium">富士山を望む絶景露天風呂＆天空テラスの至高の宿</span>
              </a>
              <a href="/furusato-tax-gero-gassho-autumn-leaves-stay/" className="p-2.5 rounded-xl border border-stone-100 hover:border-amber-400 hover:bg-amber-50/50 transition flex items-start gap-2 group/item">
                <span className="text-amber-500 font-bold shrink-0 mt-0.5">›</span>
                <span className="text-stone-700 group-hover/item:text-amber-900 leading-snug font-medium">下呂温泉合掌村のもみじライトアップ＆美肌の日本三名泉！飛騨牛づくし宿</span>
              </a>
              <a href="/furusato-tax-gero-gasshomura-autumn-stay/" className="p-2.5 rounded-xl border border-stone-100 hover:border-amber-400 hover:bg-amber-50/50 transition flex items-start gap-2 group/item">
                <span className="text-amber-500 font-bold shrink-0 mt-0.5">›</span>
                <span className="text-stone-700 group-hover/item:text-amber-900 leading-snug font-medium">下呂温泉の紅葉合掌村と飛騨金山巨石群！日本三名泉の美肌湯と極上飛騨牛すき…</span>
              </a>
              <a href="/furusato-tax-gero-hidatakayama-autumn-beef-stay/" className="p-2.5 rounded-xl border border-stone-100 hover:border-amber-400 hover:bg-amber-50/50 transition flex items-start gap-2 group/item">
                <span className="text-amber-500 font-bold shrink-0 mt-0.5">›</span>
                <span className="text-stone-700 group-hover/item:text-amber-900 leading-snug font-medium">日本三名泉のとろとろ美肌湯＆とろける飛騨牛！下呂温泉・飛騨高山秋の味覚プ…</span>
              </a>
              <a href="/furusato-tax-gero-onsen-bihada-hida-beef-stay/" className="p-2.5 rounded-xl border border-stone-100 hover:border-amber-400 hover:bg-amber-50/50 transition flex items-start gap-2 group/item">
                <span className="text-amber-500 font-bold shrink-0 mt-0.5">›</span>
                <span className="text-stone-700 group-hover/item:text-amber-900 leading-snug font-medium">下呂温泉をふるさと納税でお得に旅する！日本三名泉の美肌美湯＆極上飛騨牛！…</span>
              </a>
              <a href="/furusato-tax-gero-onsen-bihada-luxury-stay/" className="p-2.5 rounded-xl border border-stone-100 hover:border-amber-400 hover:bg-amber-50/50 transition flex items-start gap-2 group/item">
                <span className="text-amber-500 font-bold shrink-0 mt-0.5">›</span>
                <span className="text-stone-700 group-hover/item:text-amber-900 leading-snug font-medium">日本三名泉・天下の名湯！下呂温泉の美肌の湯めぐり＆国登録有形文化財・極上…</span>
              </a>
              <a href="/furusato-tax-gifu-ena-nakatsugawa-autumn-stay/" className="p-2.5 rounded-xl border border-stone-100 hover:border-amber-400 hover:bg-amber-50/50 transition flex items-start gap-2 group/item">
                <span className="text-amber-500 font-bold shrink-0 mt-0.5">›</span>
                <span className="text-stone-700 group-hover/item:text-amber-900 leading-snug font-medium">岐阜・東濃 恵那峡の奇岩紅葉クルーズ＆中津川！栗きんとん発祥の地と恵那峡…</span>
              </a>
              <a href="/furusato-tax-hakuba-happo-autumn-stay/" className="p-2.5 rounded-xl border border-stone-100 hover:border-amber-400 hover:bg-amber-50/50 transition flex items-start gap-2 group/item">
                <span className="text-amber-500 font-bold shrink-0 mt-0.5">›</span>
                <span className="text-stone-700 group-hover/item:text-amber-900 leading-snug font-medium">長野・白馬八方尾根の三段紅葉＆北アルプス！日本最高峰pH白馬八方温泉と信…</span>
              </a>
              <a href="/furusato-tax-hakuba-three-stage-autumn-leaves-stay/" className="p-2.5 rounded-xl border border-stone-100 hover:border-amber-400 hover:bg-amber-50/50 transition flex items-start gap-2 group/item">
                <span className="text-amber-500 font-bold shrink-0 mt-0.5">›</span>
                <span className="text-stone-700 group-hover/item:text-amber-900 leading-snug font-medium">白馬八方尾根・北アルプス冠雪と山麓紅葉の「三段紅葉」＆日本屈指の強アルカ…</span>
              </a>
              <a href="/furusato-tax-hida-furukawa-okuhida-autumn-stay/" className="p-2.5 rounded-xl border border-stone-100 hover:border-amber-400 hover:bg-amber-50/50 transition flex items-start gap-2 group/item">
                <span className="text-amber-500 font-bold shrink-0 mt-0.5">›</span>
                <span className="text-stone-700 group-hover/item:text-amber-900 leading-snug font-medium">飛騨古川の白壁土蔵街と新穂高ロープウェイ！奥飛騨温泉郷の紅葉露天・極上…</span>
              </a>
              <a href="/furusato-tax-hida-seseragi-highway-autumn-stay/" className="p-2.5 rounded-xl border border-stone-100 hover:border-amber-400 hover:bg-amber-50/50 transition flex items-start gap-2 group/item">
                <span className="text-amber-500 font-bold shrink-0 mt-0.5">›</span>
                <span className="text-stone-700 group-hover/item:text-amber-900 leading-snug font-medium">飛騨せせらぎ街道の絶景紅葉ドライブ＆奥飛騨新平湯温泉・極上飛騨牛の炭火焼…</span>
              </a>
              <a href="/furusato-tax-hida-takayama-old-town-luxury-stay/" className="p-2.5 rounded-xl border border-stone-100 hover:border-amber-400 hover:bg-amber-50/50 transition flex items-start gap-2 group/item">
                <span className="text-amber-500 font-bold shrink-0 mt-0.5">›</span>
                <span className="text-stone-700 group-hover/item:text-amber-900 leading-snug font-medium">出格子の町家と宮川朝市！飛騨高山の古い町並み徒歩圏＆とろとろ美肌温泉・最…</span>
              </a>
              <a href="/furusato-tax-hitoyoshi-kumagawa-autumn-stay/" className="p-2.5 rounded-xl border border-stone-100 hover:border-amber-400 hover:bg-amber-50/50 transition flex items-start gap-2 group/item">
                <span className="text-amber-500 font-bold shrink-0 mt-0.5">›</span>
                <span className="text-stone-700 group-hover/item:text-amber-900 leading-snug font-medium">日本三大急流「球磨川」秋霧と紅葉の渓谷美＆美肌の湯「人吉温泉」・球磨焼酎…</span>
              </a>
              <a href="/furusato-tax-ishigakijima-resort-villa-luxury-stay/" className="p-2.5 rounded-xl border border-stone-100 hover:border-amber-400 hover:bg-amber-50/50 transition flex items-start gap-2 group/item">
                <span className="text-amber-500 font-bold shrink-0 mt-0.5">›</span>
                <span className="text-stone-700 group-hover/item:text-amber-900 leading-snug font-medium">エメラルドグリーンの海と満天の星！石垣島の天然ビーチ直結リゾート＆赤瓦プ…</span>
              </a>
              <a href="/furusato-tax-ishikawa-yamashiro-yamanaka-autumn-stay/" className="p-2.5 rounded-xl border border-stone-100 hover:border-amber-400 hover:bg-amber-50/50 transition flex items-start gap-2 group/item">
                <span className="text-amber-500 font-bold shrink-0 mt-0.5">›</span>
                <span className="text-stone-700 group-hover/item:text-amber-900 leading-snug font-medium">石川・加賀温泉郷 山代温泉の総湯文化と紅葉！三湯めぐり＆11月加能ガニ・…</span>
              </a>
              <a href="/furusato-tax-ishizuchi-omogo-dogo-autumn-stay/" className="p-2.5 rounded-xl border border-stone-100 hover:border-amber-400 hover:bg-amber-50/50 transition flex items-start gap-2 group/item">
                <span className="text-amber-500 font-bold shrink-0 mt-0.5">›</span>
                <span className="text-stone-700 group-hover/item:text-amber-900 leading-snug font-medium">西日本最高峰・石鎚山＆面河渓エメラルド紅葉！道後温泉本館湯守り宿</span>
              </a>
              <a href="/furusato-tax-ito-onsen-ocean-kinmedai-stay/" className="p-2.5 rounded-xl border border-stone-100 hover:border-amber-400 hover:bg-amber-50/50 transition flex items-start gap-2 group/item">
                <span className="text-amber-500 font-bold shrink-0 mt-0.5">›</span>
                <span className="text-stone-700 group-hover/item:text-amber-900 leading-snug font-medium">伊東温泉をふるさと納税でお得に旅する！相模灘オーシャンビュー＆名物金目鯛…</span>
              </a>
              <a href="/furusato-tax-ito-onsen-seafood-historic-stay/" className="p-2.5 rounded-xl border border-stone-100 hover:border-amber-400 hover:bg-amber-50/50 transition flex items-start gap-2 group/item">
                <span className="text-amber-500 font-bold shrink-0 mt-0.5">›</span>
                <span className="text-stone-700 group-hover/item:text-amber-900 leading-snug font-medium">伊東温泉をふるさと納税でお得に旅する！相模湾の極上金目鯛＆豊富な自家源泉…</span>
              </a>
              <a href="/furusato-tax-izu-shuzenji-bamboo-luxury-stay/" className="p-2.5 rounded-xl border border-stone-100 hover:border-amber-400 hover:bg-amber-50/50 transition flex items-start gap-2 group/item">
                <span className="text-amber-500 font-bold shrink-0 mt-0.5">›</span>
                <span className="text-stone-700 group-hover/item:text-amber-900 leading-snug font-medium">伊豆最古の小京都！修善寺温泉の竹林の小径散策＆桂川のせせらぎ望む老舗旅館</span>
              </a>
              <a href="/furusato-tax-izumo-kamiarizuki-tamatsukuri-stay/" className="p-2.5 rounded-xl border border-stone-100 hover:border-amber-400 hover:bg-amber-50/50 transition flex items-start gap-2 group/item">
                <span className="text-amber-500 font-bold shrink-0 mt-0.5">›</span>
                <span className="text-stone-700 group-hover/item:text-amber-900 leading-snug font-medium">全国の神々が集う出雲大社「神在月（11月）」参拝＆日本最古の美肌温泉「玉…</span>
              </a>
              <a href="/furusato-tax-kamikochi-japan-alps-resort-stay/" className="p-2.5 rounded-xl border border-stone-100 hover:border-amber-400 hover:bg-amber-50/50 transition flex items-start gap-2 group/item">
                <span className="text-amber-500 font-bold shrink-0 mt-0.5">›</span>
                <span className="text-stone-700 group-hover/item:text-amber-900 leading-snug font-medium">神降ちる清流と穂高連峰の絶景！上高地の大正池・梓川温泉＆本格山岳フレンチ名宿</span>
              </a>
              <a href="/furusato-tax-kamikochi-karamatsu-shirahone-onsen-stay/" className="p-2.5 rounded-xl border border-stone-100 hover:border-amber-400 hover:bg-amber-50/50 transition flex items-start gap-2 group/item">
                <span className="text-amber-500 font-bold shrink-0 mt-0.5">›</span>
                <span className="text-stone-700 group-hover/item:text-amber-900 leading-snug font-medium">上高地・大正池の黄金カラマツ黄葉＆初冠雪の穂高連峰！白骨温泉乳白秘湯</span>
              </a>
              <a href="/furusato-tax-kamikochi-shirahone-autumn-stay/" className="p-2.5 rounded-xl border border-stone-100 hover:border-amber-400 hover:bg-amber-50/50 transition flex items-start gap-2 group/item">
                <span className="text-amber-500 font-bold shrink-0 mt-0.5">›</span>
                <span className="text-stone-700 group-hover/item:text-amber-900 leading-snug font-medium">上高地・河童橋の黄金カラマツ紅葉と梓川清流＆「３日入れば３年風邪ひかぬ」…</span>
              </a>
              <a href="/furusato-tax-kanazawa-kenrokuen-gourmet-stay/" className="p-2.5 rounded-xl border border-stone-100 hover:border-amber-400 hover:bg-amber-50/50 transition flex items-start gap-2 group/item">
                <span className="text-amber-500 font-bold shrink-0 mt-0.5">›</span>
                <span className="text-stone-700 group-hover/item:text-amber-900 leading-snug font-medium">金沢をふるさと納税でお得に旅する！兼六園の美景＆近江町市場の海の幸！加賀…</span>
              </a>
              <a href="/furusato-tax-kanazawa-kenrokuen-kaga-autumn-stay/" className="p-2.5 rounded-xl border border-stone-100 hover:border-amber-400 hover:bg-amber-50/50 transition flex items-start gap-2 group/item">
                <span className="text-amber-500 font-bold shrink-0 mt-0.5">›</span>
                <span className="text-stone-700 group-hover/item:text-amber-900 leading-snug font-medium">金沢・兼六園の雪吊り紅葉と奥座敷・湯涌温泉！加能ガニ解禁＆加賀百万石の秋会席</span>
              </a>
              <a href="/furusato-tax-karuizawa-kumobaike-autumn-leaves-stay/" className="p-2.5 rounded-xl border border-stone-100 hover:border-amber-400 hover:bg-amber-50/50 transition flex items-start gap-2 group/item">
                <span className="text-amber-500 font-bold shrink-0 mt-0.5">›</span>
                <span className="text-stone-700 group-hover/item:text-amber-900 leading-snug font-medium">軽井沢・雲場池の鏡面スワンレイク紅葉＆旧軽銀座散策！高原リゾート温泉</span>
              </a>
              <a href="/furusato-tax-karuizawa-luxury-resort-villa-stay/" className="p-2.5 rounded-xl border border-stone-100 hover:border-amber-400 hover:bg-amber-50/50 transition flex items-start gap-2 group/item">
                <span className="text-amber-500 font-bold shrink-0 mt-0.5">›</span>
                <span className="text-stone-700 group-hover/item:text-amber-900 leading-snug font-medium">木漏れ日の高原と洗練の森！軽井沢の温泉露天風呂付きラグジュアリーホテル＆…</span>
              </a>
              <a href="/furusato-tax-katsunuma-isawa-grape-wine-autumn-stay/" className="p-2.5 rounded-xl border border-stone-100 hover:border-amber-400 hover:bg-amber-50/50 transition flex items-start gap-2 group/item">
                <span className="text-amber-500 font-bold shrink-0 mt-0.5">›</span>
                <span className="text-stone-700 group-hover/item:text-amber-900 leading-snug font-medium">勝沼ぶどう郷のワイナリー巡りと石和温泉！山梨の新酒甲州ワイン・甲州牛＆ほ…</span>
              </a>
              <a href="/furusato-tax-kawaguchiko-fuji-view-onsen-stay/" className="p-2.5 rounded-xl border border-stone-100 hover:border-amber-400 hover:bg-amber-50/50 transition flex items-start gap-2 group/item">
                <span className="text-amber-500 font-bold shrink-0 mt-0.5">›</span>
                <span className="text-stone-700 group-hover/item:text-amber-900 leading-snug font-medium">富士河口湖温泉をふるさと納税でお得に旅する！富士山一望露天風呂＆逆さ富士…</span>
              </a>
              <a href="/furusato-tax-kenrokuen-yukitsuri-autumn-kanazawa-stay/" className="p-2.5 rounded-xl border border-stone-100 hover:border-amber-400 hover:bg-amber-50/50 transition flex items-start gap-2 group/item">
                <span className="text-amber-500 font-bold shrink-0 mt-0.5">›</span>
                <span className="text-stone-700 group-hover/item:text-amber-900 leading-snug font-medium">兼六園の雪吊り＆金沢城・紅葉ライトアップ！深谷温泉・湯涌温泉の名湯宿</span>
              </a>
              <a href="/furusato-tax-kochi-shimanto-ashizuri-autumn-stay/" className="p-2.5 rounded-xl border border-stone-100 hover:border-amber-400 hover:bg-amber-50/50 transition flex items-start gap-2 group/item">
                <span className="text-amber-500 font-bold shrink-0 mt-0.5">›</span>
                <span className="text-stone-700 group-hover/item:text-amber-900 leading-snug font-medium">高知・日本最後の清流 四万十川と足摺岬！太平洋パノラマ絶景温泉＆戻り鰹タ…</span>
              </a>
              <a href="/furusato-tax-korankei-aichi-autumn-leaves-stay/" className="p-2.5 rounded-xl border border-stone-100 hover:border-amber-400 hover:bg-amber-50/50 transition flex items-start gap-2 group/item">
                <span className="text-amber-500 font-bold shrink-0 mt-0.5">›</span>
                <span className="text-stone-700 group-hover/item:text-amber-900 leading-snug font-medium">4000本のもみじが燃える東海随一の名所・香嵐渓！巴川ライトアップ＆猿投…</span>
              </a>
              <a href="/furusato-tax-kumamoto-hitoyoshi-kuma-autumn-stay/" className="p-2.5 rounded-xl border border-stone-100 hover:border-amber-400 hover:bg-amber-50/50 transition flex items-start gap-2 group/item">
                <span className="text-amber-500 font-bold shrink-0 mt-0.5">›</span>
                <span className="text-stone-700 group-hover/item:text-amber-900 leading-snug font-medium">熊本・人吉温泉と球磨川の秋霧！国宝青井阿蘇神社紅葉＆球磨焼酎・鮎の塩焼き会席</span>
              </a>
              <a href="/furusato-tax-kurobe-gorge-autumn-torokko-train-stay/" className="p-2.5 rounded-xl border border-stone-100 hover:border-amber-400 hover:bg-amber-50/50 transition flex items-start gap-2 group/item">
                <span className="text-amber-500 font-bold shrink-0 mt-0.5">›</span>
                <span className="text-stone-700 group-hover/item:text-amber-900 leading-snug font-medium">日本一のV字峡谷を染める大紅葉！黒部峡谷トロッコ電車＆宇奈月つべつべ温泉名宿</span>
              </a>
              <a href="/furusato-tax-kurobe-unazuki-onsen-gorge-stay/" className="p-2.5 rounded-xl border border-stone-100 hover:border-amber-400 hover:bg-amber-50/50 transition flex items-start gap-2 group/item">
                <span className="text-amber-500 font-bold shrink-0 mt-0.5">›</span>
                <span className="text-stone-700 group-hover/item:text-amber-900 leading-snug font-medium">黒部峡谷トロッコ列車とエメラルドの清流！宇奈月温泉の断崖絶景露天風呂＆富…</span>
              </a>
              <a href="/furusato-tax-kyoto-amanohashidate-tango-autumn-stay/" className="p-2.5 rounded-xl border border-stone-100 hover:border-amber-400 hover:bg-amber-50/50 transition flex items-start gap-2 group/item">
                <span className="text-amber-500 font-bold shrink-0 mt-0.5">›</span>
                <span className="text-stone-700 group-hover/item:text-amber-900 leading-snug font-medium">京都・日本三景 天橋立の松並木紅葉＆丹後！天橋立温泉の美肌湯と丹後ぐじ・…</span>
              </a>
              <a href="/furusato-tax-minami-izu-kawazu-autumn-stay/" className="p-2.5 rounded-xl border border-stone-100 hover:border-amber-400 hover:bg-amber-50/50 transition flex items-start gap-2 group/item">
                <span className="text-amber-500 font-bold shrink-0 mt-0.5">›</span>
                <span className="text-stone-700 group-hover/item:text-amber-900 leading-snug font-medium">南伊豆・石廊崎絶景と河津七滝の紅葉！秋の伊勢海老まつり・金目鯛と下賀茂温…</span>
              </a>
              <a href="/furusato-tax-myoko-akakura-autumn-leaves-stay/" className="p-2.5 rounded-xl border border-stone-100 hover:border-amber-400 hover:bg-amber-50/50 transition flex items-start gap-2 group/item">
                <span className="text-amber-500 font-bold shrink-0 mt-0.5">›</span>
                <span className="text-stone-700 group-hover/item:text-amber-900 leading-snug font-medium">妙高山と妙高スカイケーブルの紅葉空中散歩＆赤倉温泉！絶景クラシックホテル</span>
              </a>
              <a href="/furusato-tax-nabari-kaochidani-autumn-stay/" className="p-2.5 rounded-xl border border-stone-100 hover:border-amber-400 hover:bg-amber-50/50 transition flex items-start gap-2 group/item">
                <span className="text-amber-500 font-bold shrink-0 mt-0.5">›</span>
                <span className="text-stone-700 group-hover/item:text-amber-900 leading-snug font-medium">関西の耶馬渓「香落渓」柱状節理の紅葉ドライブ＆赤目渓谷美・本場伊賀牛と名…</span>
              </a>
              <a href="/furusato-tax-nagano-azumino-hotaka-autumn-stay/" className="p-2.5 rounded-xl border border-stone-100 hover:border-amber-400 hover:bg-amber-50/50 transition flex items-start gap-2 group/item">
                <span className="text-amber-500 font-bold shrink-0 mt-0.5">›</span>
                <span className="text-stone-700 group-hover/item:text-amber-900 leading-snug font-medium">長野・安曇野の田園紅葉＆北アルプス眺望！穂高温泉郷の秘湯と名水わさび・信…</span>
              </a>
              <a href="/furusato-tax-nagano-komagane-senjojiki-autumn-stay/" className="p-2.5 rounded-xl border border-stone-100 hover:border-amber-400 hover:bg-amber-50/50 transition flex items-start gap-2 group/item">
                <span className="text-amber-500 font-bold shrink-0 mt-0.5">›</span>
                <span className="text-stone-700 group-hover/item:text-amber-900 leading-snug font-medium">長野・中央アルプス千畳敷カールの黄金紅葉＆早太郎温泉！美肌名湯と信州アル…</span>
              </a>
              <a href="/furusato-tax-nagano-suwa-kirigamine-autumn-stay/" className="p-2.5 rounded-xl border border-stone-100 hover:border-amber-400 hover:bg-amber-50/50 transition flex items-start gap-2 group/item">
                <span className="text-amber-500 font-bold shrink-0 mt-0.5">›</span>
                <span className="text-stone-700 group-hover/item:text-amber-900 leading-snug font-medium">長野・諏訪湖の秋風情＆霧ヶ峰高原！上諏訪温泉の自家源泉と信州諏訪美酒・信…</span>
              </a>
              <a href="/furusato-tax-nagoya-luxury-gourmet-stay/" className="p-2.5 rounded-xl border border-stone-100 hover:border-amber-400 hover:bg-amber-50/50 transition flex items-start gap-2 group/item">
                <span className="text-amber-500 font-bold shrink-0 mt-0.5">›</span>
                <span className="text-stone-700 group-hover/item:text-amber-900 leading-snug font-medium">名古屋をふるさと納税でお得に旅する！駅直結スカイビュー＆最新ラグジュアリ…</span>
              </a>
              <a href="/furusato-tax-niigata-yahiko-iwamuro-autumn-stay/" className="p-2.5 rounded-xl border border-stone-100 hover:border-amber-400 hover:bg-amber-50/50 transition flex items-start gap-2 group/item">
                <span className="text-amber-500 font-bold shrink-0 mt-0.5">›</span>
                <span className="text-stone-700 group-hover/item:text-amber-900 leading-snug font-medium">新潟・越後一宮 弥彦神社もみじ谷＆弥彦温泉！菊まつりと越後名物・のどぐろ…</span>
              </a>
              <a href="/furusato-tax-nozawa-onsen-sotoyu-heritage-stay/" className="p-2.5 rounded-xl border border-stone-100 hover:border-amber-400 hover:bg-amber-50/50 transition flex items-start gap-2 group/item">
                <span className="text-amber-500 font-bold shrink-0 mt-0.5">›</span>
                <span className="text-stone-700 group-hover/item:text-amber-900 leading-snug font-medium">野沢温泉をふるさと納税でお得に旅する！十三の外湯めぐり＆源泉麻釜！信州郷…</span>
              </a>
              <a href="/furusato-tax-open-air-bath-with-majestic-fuji-view-stay/" className="p-2.5 rounded-xl border border-stone-100 hover:border-amber-400 hover:bg-amber-50/50 transition flex items-start gap-2 group/item">
                <span className="text-amber-500 font-bold shrink-0 mt-0.5">›</span>
                <span className="text-stone-700 group-hover/item:text-amber-900 leading-snug font-medium">富士山ビュー客室露天風呂宿</span>
              </a>
              <a href="/furusato-tax-shiga-biwako-otsu-ogoto-autumn-stay/" className="p-2.5 rounded-xl border border-stone-100 hover:border-amber-400 hover:bg-amber-50/50 transition flex items-start gap-2 group/item">
                <span className="text-amber-500 font-bold shrink-0 mt-0.5">›</span>
                <span className="text-stone-700 group-hover/item:text-amber-900 leading-snug font-medium">琵琶湖・おごと温泉と比叡山延暦寺の紅葉！近江牛会席＆最澄開湯1200年の名湯</span>
              </a>
              <a href="/furusato-tax-shiga-nagahama-chikubushima-autumn-stay/" className="p-2.5 rounded-xl border border-stone-100 hover:border-amber-400 hover:bg-amber-50/50 transition flex items-start gap-2 group/item">
                <span className="text-amber-500 font-bold shrink-0 mt-0.5">›</span>
                <span className="text-stone-700 group-hover/item:text-amber-900 leading-snug font-medium">滋賀・北びわ湖 長浜城下町の紅葉とパワースポット竹生島！長浜太閤温泉＆近…</span>
              </a>
              <a href="/furusato-tax-shigakogen-yudanaka-autumn-stay/" className="p-2.5 rounded-xl border border-stone-100 hover:border-amber-400 hover:bg-amber-50/50 transition flex items-start gap-2 group/item">
                <span className="text-amber-500 font-bold shrink-0 mt-0.5">›</span>
                <span className="text-stone-700 group-hover/item:text-amber-900 leading-snug font-medium">志賀高原横手山のパノラマ紅葉＆石畳の風情漂う湯田中渋温泉郷・信州りんご＆…</span>
              </a>
              <a href="/furusato-tax-shimane-tamatsukuri-izumo-autumn-stay/" className="p-2.5 rounded-xl border border-stone-100 hover:border-amber-400 hover:bg-amber-50/50 transition flex items-start gap-2 group/item">
                <span className="text-amber-500 font-bold shrink-0 mt-0.5">›</span>
                <span className="text-stone-700 group-hover/item:text-amber-900 leading-snug font-medium">島根・玉造温泉と出雲大社「神在月」！日本最古の美肌温泉＆宍道湖七道・島根和牛</span>
              </a>
              <a href="/furusato-tax-shirahone-kamikochi-autumn-leaves-stay/" className="p-2.5 rounded-xl border border-stone-100 hover:border-amber-400 hover:bg-amber-50/50 transition flex items-start gap-2 group/item">
                <span className="text-amber-500 font-bold shrink-0 mt-0.5">›</span>
                <span className="text-stone-700 group-hover/item:text-amber-900 leading-snug font-medium">上高地・大正池と河童橋の黄金カラマツ紅葉！乳白色の秘湯・白骨温泉名宿</span>
              </a>
              <a href="/furusato-tax-shizuoka-ito-izukogen-autumn-stay/" className="p-2.5 rounded-xl border border-stone-100 hover:border-amber-400 hover:bg-amber-50/50 transition flex items-start gap-2 group/item">
                <span className="text-amber-500 font-bold shrink-0 mt-0.5">›</span>
                <span className="text-stone-700 group-hover/item:text-amber-900 leading-snug font-medium">静岡・伊豆高原の里山紅葉＆城ヶ崎海岸！海を望む露天風呂と金目鯛姿煮・伊豆…</span>
              </a>
              <a href="/furusato-tax-shuzenji-atami-late-autumn-leaves-stay/" className="p-2.5 rounded-xl border border-stone-100 hover:border-amber-400 hover:bg-amber-50/50 transition flex items-start gap-2 group/item">
                <span className="text-amber-500 font-bold shrink-0 mt-0.5">›</span>
                <span className="text-stone-700 group-hover/item:text-amber-900 leading-snug font-medium">日本一遅い紅葉を愛でる！伊豆修善寺竹林の小径＆熱海梅園もみじまつり名門旅館</span>
              </a>
              <a href="/furusato-tax-shuzenji-autumn-leaves-bamboo-stay/" className="p-2.5 rounded-xl border border-stone-100 hover:border-amber-400 hover:bg-amber-50/50 transition flex items-start gap-2 group/item">
                <span className="text-amber-500 font-bold shrink-0 mt-0.5">›</span>
                <span className="text-stone-700 group-hover/item:text-amber-900 leading-snug font-medium">伊豆修善寺温泉の竹林の小径紅葉＆桂川の朱塗りの橋！文化財名旅館</span>
              </a>
              <a href="/furusato-tax-shuzenji-nijinosato-autumn-stay/" className="p-2.5 rounded-xl border border-stone-100 hover:border-amber-400 hover:bg-amber-50/50 transition flex items-start gap-2 group/item">
                <span className="text-amber-500 font-bold shrink-0 mt-0.5">›</span>
                <span className="text-stone-700 group-hover/item:text-amber-900 leading-snug font-medium">伊豆の小京都・修善寺温泉の竹林もみじライトアップ＆虹の郷紅葉まつり・伊豆…</span>
              </a>
              <a href="/furusato-tax-shuzenji-onsen-bamboo-heritage-stay/" className="p-2.5 rounded-xl border border-stone-100 hover:border-amber-400 hover:bg-amber-50/50 transition flex items-start gap-2 group/item">
                <span className="text-amber-500 font-bold shrink-0 mt-0.5">›</span>
                <span className="text-stone-700 group-hover/item:text-amber-900 leading-snug font-medium">修善寺温泉をふるさと納税でお得に旅する！伊豆最古の名湯・竹林の小径散策＆…</span>
              </a>
              <a href="/furusato-tax-tamatsukuri-onsen-izumo-beauty-stay/" className="p-2.5 rounded-xl border border-stone-100 hover:border-amber-400 hover:bg-amber-50/50 transition flex items-start gap-2 group/item">
                <span className="text-amber-500 font-bold shrink-0 mt-0.5">›</span>
                <span className="text-stone-700 group-hover/item:text-amber-900 leading-snug font-medium">玉造温泉をふるさと納税でお得に旅する！出雲大社参拝と神の湯美肌ステイ！化…</span>
              </a>
              <a href="/furusato-tax-tateyama-kurobe-alpen-route-resort-stay/" className="p-2.5 rounded-xl border border-stone-100 hover:border-amber-400 hover:bg-amber-50/50 transition flex items-start gap-2 group/item">
                <span className="text-amber-500 font-bold shrink-0 mt-0.5">›</span>
                <span className="text-stone-700 group-hover/item:text-amber-900 leading-snug font-medium">標高2000m超の雲上リゾート！立山黒部アルペンルートの夕日・満天の星と…</span>
              </a>
              <a href="/furusato-tax-three-great-precipitous-coasts-stay/" className="p-2.5 rounded-xl border border-stone-100 hover:border-amber-400 hover:bg-amber-50/50 transition flex items-start gap-2 group/item">
                <span className="text-amber-500 font-bold shrink-0 mt-0.5">›</span>
                <span className="text-stone-700 group-hover/item:text-amber-900 leading-snug font-medium">日本三大名勝断崖海岸＆パノラマ海宿</span>
              </a>
              <a href="/furusato-tax-unazuki-kurobe-gorge-autumn-leaves-stay/" className="p-2.5 rounded-xl border border-stone-100 hover:border-amber-400 hover:bg-amber-50/50 transition flex items-start gap-2 group/item">
                <span className="text-amber-500 font-bold shrink-0 mt-0.5">›</span>
                <span className="text-stone-700 group-hover/item:text-amber-900 leading-snug font-medium">黒部峡谷トロッコ電車の紅葉パノラマ＆名湯・宇奈月温泉！峡谷露天風呂宿</span>
              </a>
              <a href="/furusato-tax-unazuki-kurobe-trolley-autumn-stay/" className="p-2.5 rounded-xl border border-stone-100 hover:border-amber-400 hover:bg-amber-50/50 transition flex items-start gap-2 group/item">
                <span className="text-amber-500 font-bold shrink-0 mt-0.5">›</span>
                <span className="text-stone-700 group-hover/item:text-amber-900 leading-snug font-medium">黒部峡谷トロッコ電車の紅葉パノラマと宇奈月温泉！富山湾の紅ズワイガニ・白…</span>
              </a>
              <a href="/furusato-tax-wakura-onsen-noto-ocean-stay/" className="p-2.5 rounded-xl border border-stone-100 hover:border-amber-400 hover:bg-amber-50/50 transition flex items-start gap-2 group/item">
                <span className="text-amber-500 font-bold shrink-0 mt-0.5">›</span>
                <span className="text-stone-700 group-hover/item:text-amber-900 leading-snug font-medium">和倉温泉をふるさと納税でお得に旅する！七尾湾オーシャンビュー＆能登復興応…</span>
              </a>
              <a href="/furusato-tax-yabakei-hitomehakkei-autumn-stay/" className="p-2.5 rounded-xl border border-stone-100 hover:border-amber-400 hover:bg-amber-50/50 transition flex items-start gap-2 group/item">
                <span className="text-amber-500 font-bold shrink-0 mt-0.5">›</span>
                <span className="text-stone-700 group-hover/item:text-amber-900 leading-snug font-medium">日本新三景「耶馬渓・一目八景」奇岩と紅葉のパノラマ絶景＆名湯別府鉄輪温泉…</span>
              </a>
              <a href="/furusato-tax-yamanaka-kakusenkei-autumn-leaves-stay/" className="p-2.5 rounded-xl border border-stone-100 hover:border-amber-400 hover:bg-amber-50/50 transition flex items-start gap-2 group/item">
                <span className="text-amber-500 font-bold shrink-0 mt-0.5">›</span>
                <span className="text-stone-700 group-hover/item:text-amber-900 leading-snug font-medium">芭蕉が愛した名湯！加賀・山中温泉の鶴仙渓紅葉＆あやとり橋散策と温泉宿</span>
              </a>
              <a href="/furusato-tax-yamanakako-fuji-autumn-leaves-stay/" className="p-2.5 rounded-xl border border-stone-100 hover:border-amber-400 hover:bg-amber-50/50 transition flex items-start gap-2 group/item">
                <span className="text-amber-500 font-bold shrink-0 mt-0.5">›</span>
                <span className="text-stone-700 group-hover/item:text-amber-900 leading-snug font-medium">富士山と紅葉の絶景コラボ！山中湖「夕焼けの渚紅葉まつり」＆忍野八海と温泉名宿</span>
              </a>
              <a href="/furusato-tax-yamashiro-onsen-kaga-million-gourmet-stay/" className="p-2.5 rounded-xl border border-stone-100 hover:border-amber-400 hover:bg-amber-50/50 transition flex items-start gap-2 group/item">
                <span className="text-amber-500 font-bold shrink-0 mt-0.5">›</span>
                <span className="text-stone-700 group-hover/item:text-amber-900 leading-snug font-medium">山代温泉をふるさと納税でお得に旅する！加賀百万石の湯の曲輪＆北大路魯山人…</span>
              </a>
            </div>
          </details>

          <details className="group border border-stone-200 rounded-2xl bg-stone-50 overflow-hidden" open>
            <summary className="p-4 sm:p-5 font-bold text-stone-900 cursor-pointer flex items-center justify-between hover:bg-stone-100 transition select-none">
              <span className="flex items-center gap-2 text-base sm:text-lg">
                <span className="text-amber-600">📍</span>
                <span>近畿（京都・有馬・城崎など）</span>
                <span className="text-xs px-2 py-0.5 bg-amber-200 text-amber-900 rounded-full font-bold ml-2">66件</span>
              </span>
              <span className="text-stone-400 group-open:rotate-180 transition-transform duration-200 text-sm">▼</span>
            </summary>
            <div className="p-4 sm:p-6 bg-white border-t border-stone-200 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3 text-xs">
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
              <a href="/furusato-tax-arima-zuihoji-autumn-leaves-stay/" className="p-2.5 rounded-xl border border-stone-100 hover:border-amber-400 hover:bg-amber-50/50 transition flex items-start gap-2 group/item">
                <span className="text-amber-500 font-bold shrink-0 mt-0.5">›</span>
                <span className="text-stone-700 group-hover/item:text-amber-900 leading-snug font-medium">有馬温泉・瑞宝寺公園の錦秋もみじ狩り＆太閤の金泉銀泉！極上神戸牛会席宿</span>
              </a>
              <a href="/furusato-tax-awaji-sunset-onsen-autumn-stay/" className="p-2.5 rounded-xl border border-stone-100 hover:border-amber-400 hover:bg-amber-50/50 transition flex items-start gap-2 group/item">
                <span className="text-amber-500 font-bold shrink-0 mt-0.5">›</span>
                <span className="text-stone-700 group-hover/item:text-amber-900 leading-snug font-medium">兵庫・淡路島サンセット温泉＆秋の鳴門海峡！絶品淡路島3年とらふぐ＆淡路牛会席</span>
              </a>
              <a href="/furusato-tax-awajishima-ocean-view-luxury-stay/" className="p-2.5 rounded-xl border border-stone-100 hover:border-amber-400 hover:bg-amber-50/50 transition flex items-start gap-2 group/item">
                <span className="text-amber-500 font-bold shrink-0 mt-0.5">›</span>
                <span className="text-stone-700 group-hover/item:text-amber-900 leading-snug font-medium">朝日と海の絶景インフィニティ温泉！淡路島の全室オーシャンビュー名門宿＆極…</span>
              </a>
              <a href="/furusato-tax-cycling-shimanami-lake-resort-stay/" className="p-2.5 rounded-xl border border-stone-100 hover:border-amber-400 hover:bg-amber-50/50 transition flex items-start gap-2 group/item">
                <span className="text-amber-500 font-bold shrink-0 mt-0.5">›</span>
                <span className="text-stone-700 group-hover/item:text-amber-900 leading-snug font-medium">絶景サイクリング＆海沿いサイクリスト温泉宿</span>
              </a>
              <a href="/furusato-tax-daisen-kagikake-kaike-autumn-stay/" className="p-2.5 rounded-xl border border-stone-100 hover:border-amber-400 hover:bg-amber-50/50 transition flex items-start gap-2 group/item">
                <span className="text-amber-500 font-bold shrink-0 mt-0.5">›</span>
                <span className="text-stone-700 group-hover/item:text-amber-900 leading-snug font-medium">霊峰大山・鍵掛峠の錦秋大パノラマ＆皆生温泉オーシャンビュー露天！松葉ガニ…</span>
              </a>
              <a href="/furusato-tax-daisen-kagikaketoge-autumn-stay/" className="p-2.5 rounded-xl border border-stone-100 hover:border-amber-400 hover:bg-amber-50/50 transition flex items-start gap-2 group/item">
                <span className="text-amber-500 font-bold shrink-0 mt-0.5">›</span>
                <span className="text-stone-700 group-hover/item:text-amber-900 leading-snug font-medium">霊峰大山「鍵掛峠」ブナ樹海の圧巻紅葉＆皆生温泉・11月解禁本場「松葉がに…</span>
              </a>
              <a href="/furusato-tax-daisen-kaike-autumn-crab-stay/" className="p-2.5 rounded-xl border border-stone-100 hover:border-amber-400 hover:bg-amber-50/50 transition flex items-start gap-2 group/item">
                <span className="text-amber-500 font-bold shrink-0 mt-0.5">›</span>
                <span className="text-stone-700 group-hover/item:text-amber-900 leading-snug font-medium">伯耆大山の紅葉ドライブと皆生温泉！11月解禁の松葉がに・鳥取和牛・白砂青…</span>
              </a>
              <a href="/furusato-tax-fresh-sushi-kaiseki-gourmet-inn-stay/" className="p-2.5 rounded-xl border border-stone-100 hover:border-amber-400 hover:bg-amber-50/50 transition flex items-start gap-2 group/item">
                <span className="text-amber-500 font-bold shrink-0 mt-0.5">›</span>
                <span className="text-stone-700 group-hover/item:text-amber-900 leading-snug font-medium">漁港直送の極上寿司会席＆職人握りを味わう名湯温泉宿</span>
              </a>
              <a href="/furusato-tax-hyogo-kobe-rokko-autumn-stay/" className="p-2.5 rounded-xl border border-stone-100 hover:border-amber-400 hover:bg-amber-50/50 transition flex items-start gap-2 group/item">
                <span className="text-amber-500 font-bold shrink-0 mt-0.5">›</span>
                <span className="text-stone-700 group-hover/item:text-amber-900 leading-snug font-medium">兵庫・神戸 六甲山紅葉パノラマ＆日本三古湯 有馬温泉！金泉・銀泉の極上湯…</span>
              </a>
              <a href="/furusato-tax-hyogo-yumura-onsen-autumn-stay/" className="p-2.5 rounded-xl border border-stone-100 hover:border-amber-400 hover:bg-amber-50/50 transition flex items-start gap-2 group/item">
                <span className="text-amber-500 font-bold shrink-0 mt-0.5">›</span>
                <span className="text-stone-700 group-hover/item:text-amber-900 leading-snug font-medium">兵庫・山陰 湯村温泉「荒湯」の湯けむり紅葉！開湯1200年の高温泉＆本場…</span>
              </a>
              <a href="/furusato-tax-ise-kumano-sacred-power-spot-stay/" className="p-2.5 rounded-xl border border-stone-100 hover:border-amber-400 hover:bg-amber-50/50 transition flex items-start gap-2 group/item">
                <span className="text-amber-500 font-bold shrink-0 mt-0.5">›</span>
                <span className="text-stone-700 group-hover/item:text-amber-900 leading-snug font-medium">お伊勢参り＆熊野古道をふるさと納税でお得に旅する！日本最強パワースポット…</span>
              </a>
              <a href="/furusato-tax-iseshima-autumn-ise-lobster-gourmet-stay/" className="p-2.5 rounded-xl border border-stone-100 hover:border-amber-400 hover:bg-amber-50/50 transition flex items-start gap-2 group/item">
                <span className="text-amber-500 font-bold shrink-0 mt-0.5">›</span>
                <span className="text-stone-700 group-hover/item:text-amber-900 leading-snug font-medium">10月漁解禁！本場・伊勢志摩の活伊勢海老・あわび・松阪牛尽くし美食温泉旅館</span>
              </a>
              <a href="/furusato-tax-kagoshima-kirishima-onsen-autumn-stay/" className="p-2.5 rounded-xl border border-stone-100 hover:border-amber-400 hover:bg-amber-50/50 transition flex items-start gap-2 group/item">
                <span className="text-amber-500 font-bold shrink-0 mt-0.5">›</span>
                <span className="text-stone-700 group-hover/item:text-amber-900 leading-snug font-medium">鹿児島・霧島温泉郷＆霧島神宮！天孫降臨の山紅葉と黒豚・黒毛和牛会席</span>
              </a>
              <a href="/furusato-tax-kinosaki-autumn-leaves-stay/" className="p-2.5 rounded-xl border border-stone-100 hover:border-amber-400 hover:bg-amber-50/50 transition flex items-start gap-2 group/item">
                <span className="text-amber-500 font-bold shrink-0 mt-0.5">›</span>
                <span className="text-stone-700 group-hover/item:text-amber-900 leading-snug font-medium">城崎温泉の大谿川柳並木紅葉＆七つの外湯めぐり！但馬牛・松葉ガニ宿</span>
              </a>
              <a href="/furusato-tax-kinosaki-matsuba-crab-autumn-stay/" className="p-2.5 rounded-xl border border-stone-100 hover:border-amber-400 hover:bg-amber-50/50 transition flex items-start gap-2 group/item">
                <span className="text-amber-500 font-bold shrink-0 mt-0.5">›</span>
                <span className="text-stone-700 group-hover/item:text-amber-900 leading-snug font-medium">11月6日解禁の本場・城崎温泉松葉ガニ＆七つの外湯めぐり！老舗旅館</span>
              </a>
              <a href="/furusato-tax-kinosaki-onsen-sotoyu-meguri-ryokan-stay/" className="p-2.5 rounded-xl border border-stone-100 hover:border-amber-400 hover:bg-amber-50/50 transition flex items-start gap-2 group/item">
                <span className="text-amber-500 font-bold shrink-0 mt-0.5">›</span>
                <span className="text-stone-700 group-hover/item:text-amber-900 leading-snug font-medium">浴衣と下駄で七つの外湯を巡る！城崎温泉の柳並木通り＆最高峰但馬牛・カニ名宿</span>
              </a>
              <a href="/furusato-tax-kinosaki-tsuiyama-crab-autumn-stay/" className="p-2.5 rounded-xl border border-stone-100 hover:border-amber-400 hover:bg-amber-50/50 transition flex items-start gap-2 group/item">
                <span className="text-amber-500 font-bold shrink-0 mt-0.5">›</span>
                <span className="text-stone-700 group-hover/item:text-amber-900 leading-snug font-medium">城崎温泉の秋の七湯めぐりと11月解禁「津居山かに（松葉がに）」！柳並木と…</span>
              </a>
              <a href="/furusato-tax-kirishima-autumn-leaves-stay/" className="p-2.5 rounded-xl border border-stone-100 hover:border-amber-400 hover:bg-amber-50/50 transition flex items-start gap-2 group/item">
                <span className="text-amber-500 font-bold shrink-0 mt-0.5">›</span>
                <span className="text-stone-700 group-hover/item:text-amber-900 leading-snug font-medium">国宝・霧島神宮の厳かな紅葉参道＆えびの高原大パノラマ！湯けむり霧島温泉宿</span>
              </a>
              <a href="/furusato-tax-kirishima-jingu-autumn-stay/" className="p-2.5 rounded-xl border border-stone-100 hover:border-amber-400 hover:bg-amber-50/50 transition flex items-start gap-2 group/item">
                <span className="text-amber-500 font-bold shrink-0 mt-0.5">›</span>
                <span className="text-stone-700 group-hover/item:text-amber-900 leading-snug font-medium">霧島神宮の紅葉参道と天孫降臨の森！霧島温泉郷の多彩な泉質・鹿児島黒豚・黒…</span>
              </a>
              <a href="/furusato-tax-kirishima-shrine-autumn-leaves-stay/" className="p-2.5 rounded-xl border border-stone-100 hover:border-amber-400 hover:bg-amber-50/50 transition flex items-start gap-2 group/item">
                <span className="text-amber-500 font-bold shrink-0 mt-0.5">›</span>
                <span className="text-stone-700 group-hover/item:text-amber-900 leading-snug font-medium">霧島神宮のモミジ参道紅葉＆霧島連山の湯けむり温泉郷！黒豚しゃぶ宿</span>
              </a>
              <a href="/furusato-tax-kotousanzan-hikone-autumn-stay/" className="p-2.5 rounded-xl border border-stone-100 hover:border-amber-400 hover:bg-amber-50/50 transition flex items-start gap-2 group/item">
                <span className="text-amber-500 font-bold shrink-0 mt-0.5">›</span>
                <span className="text-stone-700 group-hover/item:text-amber-900 leading-snug font-medium">湖東三山（百済寺・金剛輪寺・西明寺）名刹の紅葉巡り＆国宝彦根城・本場近江…</span>
              </a>
              <a href="/furusato-tax-koyasan-autumn-leaves-shukubo-stay/" className="p-2.5 rounded-xl border border-stone-100 hover:border-amber-400 hover:bg-amber-50/50 transition flex items-start gap-2 group/item">
                <span className="text-amber-500 font-bold shrink-0 mt-0.5">›</span>
                <span className="text-stone-700 group-hover/item:text-amber-900 leading-snug font-medium">世界遺産・高野山の壇上伽藍紅葉ライトアップ＆奥之院参拝！宿坊精進料理</span>
              </a>
              <a href="/furusato-tax-koyasan-ryujin-onsen-autumn-stay/" className="p-2.5 rounded-xl border border-stone-100 hover:border-amber-400 hover:bg-amber-50/50 transition flex items-start gap-2 group/item">
                <span className="text-amber-500 font-bold shrink-0 mt-0.5">›</span>
                <span className="text-stone-700 group-hover/item:text-amber-900 leading-snug font-medium">世界遺産「高野山」壇上伽藍の紅葉ライトアップ＆日本三美人の湯「龍神温泉」…</span>
              </a>
              <a href="/furusato-tax-kumano-kodo-world-heritage-stay/" className="p-2.5 rounded-xl border border-stone-100 hover:border-amber-400 hover:bg-amber-50/50 transition flex items-start gap-2 group/item">
                <span className="text-amber-500 font-bold shrink-0 mt-0.5">›</span>
                <span className="text-stone-700 group-hover/item:text-amber-900 leading-snug font-medium">世界遺産・熊野古道の祈りの巡礼路と名湯宿</span>
              </a>
              <a href="/furusato-tax-kyoto-arashiyama-autumn-leaves-illumination-stay/" className="p-2.5 rounded-xl border border-stone-100 hover:border-amber-400 hover:bg-amber-50/50 transition flex items-start gap-2 group/item">
                <span className="text-amber-500 font-bold shrink-0 mt-0.5">›</span>
                <span className="text-stone-700 group-hover/item:text-amber-900 leading-snug font-medium">古都を紅に染める錦秋のパノラマ！京都嵐山・嵯峨野紅葉ライトアップ＆渡月橋…</span>
              </a>
              <a href="/furusato-tax-kyoto-arashiyama-bamboo-luxury-stay/" className="p-2.5 rounded-xl border border-stone-100 hover:border-amber-400 hover:bg-amber-50/50 transition flex items-start gap-2 group/item">
                <span className="text-amber-500 font-bold shrink-0 mt-0.5">›</span>
                <span className="text-stone-700 group-hover/item:text-amber-900 leading-snug font-medium">渡月橋と竹林の小径の静寂！京都嵐山温泉の保津川一望ラグジュアリー＆老舗料…</span>
              </a>
              <a href="/furusato-tax-kyoto-kurama-kifune-autumn-stay/" className="p-2.5 rounded-xl border border-stone-100 hover:border-amber-400 hover:bg-amber-50/50 transition flex items-start gap-2 group/item">
                <span className="text-amber-500 font-bold shrink-0 mt-0.5">›</span>
                <span className="text-stone-700 group-hover/item:text-amber-900 leading-snug font-medium">京都・洛北 貴船神社＆鞍馬寺の紅葉トンネル！叡山電車もみじ狩りと名物川床…</span>
              </a>
              <a href="/furusato-tax-kyoto-onsen-ryokan-machiya-stay/" className="p-2.5 rounded-xl border border-stone-100 hover:border-amber-400 hover:bg-amber-50/50 transition flex items-start gap-2 group/item">
                <span className="text-amber-500 font-bold shrink-0 mt-0.5">›</span>
                <span className="text-stone-700 group-hover/item:text-amber-900 leading-snug font-medium">渡月橋と竹林の小径を巡る！京都・嵐山温泉の名門旅館＆客室露天</span>
              </a>
              <a href="/furusato-tax-kyoto-private-machiya-charter-stay/" className="p-2.5 rounded-xl border border-stone-100 hover:border-amber-400 hover:bg-amber-50/50 transition flex items-start gap-2 group/item">
                <span className="text-amber-500 font-bold shrink-0 mt-0.5">›</span>
                <span className="text-stone-700 group-hover/item:text-amber-900 leading-snug font-medium">歴史ある京町家を一棟丸ごと貸切！暮らすように泊まる露天風呂付きプライベー…</span>
              </a>
              <a href="/furusato-tax-kyoto-station-luxury-convenience-stay/" className="p-2.5 rounded-xl border border-stone-100 hover:border-amber-400 hover:bg-amber-50/50 transition flex items-start gap-2 group/item">
                <span className="text-amber-500 font-bold shrink-0 mt-0.5">›</span>
                <span className="text-stone-700 group-hover/item:text-amber-900 leading-snug font-medium">京都駅直結をふるさと納税でお得に旅する！新幹線直結＆抜群のアクセス！古都…</span>
              </a>
              <a href="/furusato-tax-kyoto-takao-autumn-leaves-stay/" className="p-2.5 rounded-xl border border-stone-100 hover:border-amber-400 hover:bg-amber-50/50 transition flex items-start gap-2 group/item">
                <span className="text-amber-500 font-bold shrink-0 mt-0.5">›</span>
                <span className="text-stone-700 group-hover/item:text-amber-900 leading-snug font-medium">京都・高雄の三尾紅葉（神護寺・高山寺）＆清滝川沿い隠れ家宿で味わう秋の川…</span>
              </a>
              <a href="/furusato-tax-matsutake-autumn-gourmet-kaiseki-stay/" className="p-2.5 rounded-xl border border-stone-100 hover:border-amber-400 hover:bg-amber-50/50 transition flex items-start gap-2 group/item">
                <span className="text-amber-500 font-bold shrink-0 mt-0.5">›</span>
                <span className="text-stone-700 group-hover/item:text-amber-900 leading-snug font-medium">本場名産地で味わう極上松茸尽くし会席＆焼き松茸・土瓶蒸しの名門温泉宿</span>
              </a>
              <a href="/furusato-tax-mie-ise-matsusaka-autumn-stay/" className="p-2.5 rounded-xl border border-stone-100 hover:border-amber-400 hover:bg-amber-50/50 transition flex items-start gap-2 group/item">
                <span className="text-amber-500 font-bold shrink-0 mt-0.5">›</span>
                <span className="text-stone-700 group-hover/item:text-amber-900 leading-snug font-medium">三重・松阪城跡の紅葉と本場松阪牛！伊勢神宮参拝の宿場町と松阪温泉・老舗す…</span>
              </a>
              <a href="/furusato-tax-minoh-falls-arima-autumn-leaves-stay/" className="p-2.5 rounded-xl border border-stone-100 hover:border-amber-400 hover:bg-amber-50/50 transition flex items-start gap-2 group/item">
                <span className="text-amber-500 font-bold shrink-0 mt-0.5">›</span>
                <span className="text-stone-700 group-hover/item:text-amber-900 leading-snug font-medium">日本の滝百選・箕面大滝の紅葉美＆日本最古の名湯・有馬温泉金泉銀泉名宿</span>
              </a>
              <a href="/furusato-tax-miyajima-itsukushima-shrine-luxury-stay/" className="p-2.5 rounded-xl border border-stone-100 hover:border-amber-400 hover:bg-amber-50/50 transition flex items-start gap-2 group/item">
                <span className="text-amber-500 font-bold shrink-0 mt-0.5">›</span>
                <span className="text-stone-700 group-hover/item:text-amber-900 leading-snug font-medium">宮島・厳島神社をふるさと納税でお得に旅する！世界遺産の大鳥居と潮湯温泉！…</span>
              </a>
              <a href="/furusato-tax-nagashima-spaland-official-hotel-stay/" className="p-2.5 rounded-xl border border-stone-100 hover:border-amber-400 hover:bg-amber-50/50 transition flex items-start gap-2 group/item">
                <span className="text-amber-500 font-bold shrink-0 mt-0.5">›</span>
                <span className="text-stone-700 group-hover/item:text-amber-900 leading-snug font-medium">遊園地・なばなの里・湯あみの島直結！ナガシマスパーランド公式オフィシャル…</span>
              </a>
              <a href="/furusato-tax-nara-park-heritage-luxury-stay/" className="p-2.5 rounded-xl border border-stone-100 hover:border-amber-400 hover:bg-amber-50/50 transition flex items-start gap-2 group/item">
                <span className="text-amber-500 font-bold shrink-0 mt-0.5">›</span>
                <span className="text-stone-700 group-hover/item:text-amber-900 leading-snug font-medium">奈良公園をふるさと納税でお得に旅する！世界遺産の大仏＆若草山の緑！クラシ…</span>
              </a>
              <a href="/furusato-tax-nara-yoshino-dorogawa-autumn-stay/" className="p-2.5 rounded-xl border border-stone-100 hover:border-amber-400 hover:bg-amber-50/50 transition flex items-start gap-2 group/item">
                <span className="text-amber-500 font-bold shrink-0 mt-0.5">›</span>
                <span className="text-stone-700 group-hover/item:text-amber-900 leading-snug font-medium">奈良・吉野山＆大峯山麓 洞川温泉のレトロ街並み紅葉！名水ごごろと名物ぼた…</span>
              </a>
              <a href="/furusato-tax-nichinan-obi-iseebi-autumn-stay/" className="p-2.5 rounded-xl border border-stone-100 hover:border-amber-400 hover:bg-amber-50/50 transition flex items-start gap-2 group/item">
                <span className="text-amber-500 font-bold shrink-0 mt-0.5">›</span>
                <span className="text-stone-700 group-hover/item:text-amber-900 leading-snug font-medium">秋の伊勢海老まつり解禁！日南・飫肥城下町の武家屋敷ステイ＆南国日南海岸の…</span>
              </a>
              <a href="/furusato-tax-niseko-luxury-resort-powder-snow-stay/" className="p-2.5 rounded-xl border border-stone-100 hover:border-amber-400 hover:bg-amber-50/50 transition flex items-start gap-2 group/item">
                <span className="text-amber-500 font-bold shrink-0 mt-0.5">›</span>
                <span className="text-stone-700 group-hover/item:text-amber-900 leading-snug font-medium">ニセコをふるさと納税でお得に旅する！世界最高峰パウダースノー＆ラグジュア…</span>
              </a>
              <a href="/furusato-tax-osaka-umeda-luxury-skyview-stay/" className="p-2.5 rounded-xl border border-stone-100 hover:border-amber-400 hover:bg-amber-50/50 transition flex items-start gap-2 group/item">
                <span className="text-amber-500 font-bold shrink-0 mt-0.5">›</span>
                <span className="text-stone-700 group-hover/item:text-amber-900 leading-snug font-medium">大阪・梅田をふるさと納税でお得に旅する！JR大阪駅直結＆地上摩天楼夜景！…</span>
              </a>
              <a href="/furusato-tax-rias-coast-ise-ebi-abalone-ocean-stay/" className="p-2.5 rounded-xl border border-stone-100 hover:border-amber-400 hover:bg-amber-50/50 transition flex items-start gap-2 group/item">
                <span className="text-amber-500 font-bold shrink-0 mt-0.5">›</span>
                <span className="text-stone-700 group-hover/item:text-amber-900 leading-snug font-medium">夕映えリアス式海岸＆伊勢海老・鮑料理の海宿</span>
              </a>
              <a href="/furusato-tax-room-dining-heya-shoku-luxury-kaiseki-stay/" className="p-2.5 rounded-xl border border-stone-100 hover:border-amber-400 hover:bg-amber-50/50 transition flex items-start gap-2 group/item">
                <span className="text-amber-500 font-bold shrink-0 mt-0.5">›</span>
                <span className="text-stone-700 group-hover/item:text-amber-900 leading-snug font-medium">お部屋食でゆったり寛ぐ極上会席料理＆老舗名門温泉旅館</span>
              </a>
              <a href="/furusato-tax-shima-onsen-autumn-leaves-stay/" className="p-2.5 rounded-xl border border-stone-100 hover:border-amber-400 hover:bg-amber-50/50 transition flex items-start gap-2 group/item">
                <span className="text-amber-500 font-bold shrink-0 mt-0.5">›</span>
                <span className="text-stone-700 group-hover/item:text-amber-900 leading-snug font-medium">奇跡の四万ブルーと奥四万湖の錦秋カヌー！千と千尋のモデル積善館＆名湯宿</span>
              </a>
              <a href="/furusato-tax-shima-onsen-retro-sekizenkan-stay/" className="p-2.5 rounded-xl border border-stone-100 hover:border-amber-400 hover:bg-amber-50/50 transition flex items-start gap-2 group/item">
                <span className="text-amber-500 font-bold shrink-0 mt-0.5">›</span>
                <span className="text-stone-700 group-hover/item:text-amber-900 leading-snug font-medium">四万温泉をふるさと納税でお得に旅する！昭和レトロな重要文化財「元禄の湯」…</span>
              </a>
              <a href="/furusato-tax-shimanto-river-autumn-stay/" className="p-2.5 rounded-xl border border-stone-100 hover:border-amber-400 hover:bg-amber-50/50 transition flex items-start gap-2 group/item">
                <span className="text-amber-500 font-bold shrink-0 mt-0.5">›</span>
                <span className="text-stone-700 group-hover/item:text-amber-900 leading-snug font-medium">日本最後の清流・四万十川の沈下橋紅葉カヌー＆屋形船！四万十天然うなぎ温泉宿</span>
              </a>
              <a href="/furusato-tax-shinshu-soba-kaiseki-luxury-ryokan-stay/" className="p-2.5 rounded-xl border border-stone-100 hover:border-amber-400 hover:bg-amber-50/50 transition flex items-start gap-2 group/item">
                <span className="text-amber-500 font-bold shrink-0 mt-0.5">›</span>
                <span className="text-stone-700 group-hover/item:text-amber-900 leading-snug font-medium">名水が育む挽きたて・打ちたて・茹でたて！信州手打ち蕎麦会席＆山里温泉名旅館</span>
              </a>
              <a href="/furusato-tax-shirahama-ocean-resort-luxury-stay/" className="p-2.5 rounded-xl border border-stone-100 hover:border-amber-400 hover:bg-amber-50/50 transition flex items-start gap-2 group/item">
                <span className="text-amber-500 font-bold shrink-0 mt-0.5">›</span>
                <span className="text-stone-700 group-hover/item:text-amber-900 leading-snug font-medium">南紀白浜温泉をふるさと納税でお得に旅する！白良浜オーシャンビュー＆アドベ…</span>
              </a>
              <a href="/furusato-tax-shirahama-onsen-ocean-adventure-stay/" className="p-2.5 rounded-xl border border-stone-100 hover:border-amber-400 hover:bg-amber-50/50 transition flex items-start gap-2 group/item">
                <span className="text-amber-500 font-bold shrink-0 mt-0.5">›</span>
                <span className="text-stone-700 group-hover/item:text-amber-900 leading-snug font-medium">南紀白浜温泉をふるさと納税でお得に旅する！白良浜オーシャンビュー＆名門リ…</span>
              </a>
              <a href="/furusato-tax-shirahama-onsen-ocean-view-luxury-stay/" className="p-2.5 rounded-xl border border-stone-100 hover:border-amber-400 hover:bg-amber-50/50 transition flex items-start gap-2 group/item">
                <span className="text-amber-500 font-bold shrink-0 mt-0.5">›</span>
                <span className="text-stone-700 group-hover/item:text-amber-900 leading-snug font-medium">青い海と真っ白な砂浜！南紀白浜温泉の絶景オーシャンビュー露天風呂＆幻のク…</span>
              </a>
              <a href="/furusato-tax-shodoshima-kankakei-olive-autumn-stay/" className="p-2.5 rounded-xl border border-stone-100 hover:border-amber-400 hover:bg-amber-50/50 transition flex items-start gap-2 group/item">
                <span className="text-amber-500 font-bold shrink-0 mt-0.5">›</span>
                <span className="text-stone-700 group-hover/item:text-amber-900 leading-snug font-medium">小豆島・寒霞渓の奇岩紅葉ロープウェイとオリーブ収穫祭！瀬戸内海一望の海辺…</span>
              </a>
              <a href="/furusato-tax-shodoshima-olive-island-onsen-stay/" className="p-2.5 rounded-xl border border-stone-100 hover:border-amber-400 hover:bg-amber-50/50 transition flex items-start gap-2 group/item">
                <span className="text-amber-500 font-bold shrink-0 mt-0.5">›</span>
                <span className="text-stone-700 group-hover/item:text-amber-900 leading-snug font-medium">小豆島をふるさと納税でお得に旅する！エンジェルロード＆オリーブの島！瀬戸…</span>
              </a>
              <a href="/furusato-tax-shosenkyo-yumura-autumn-leaves-stay/" className="p-2.5 rounded-xl border border-stone-100 hover:border-amber-400 hover:bg-amber-50/50 transition flex items-start gap-2 group/item">
                <span className="text-amber-500 font-bold shrink-0 mt-0.5">›</span>
                <span className="text-stone-700 group-hover/item:text-amber-900 leading-snug font-medium">奇岩巨石と紅葉の断崖美！日本五大渓谷・昇仙峡＆武田信玄公の隠し湯・甲府湯…</span>
              </a>
              <a href="/furusato-tax-spill-over-kaisendon-seafood-bowl-stay/" className="p-2.5 rounded-xl border border-stone-100 hover:border-amber-400 hover:bg-amber-50/50 transition flex items-start gap-2 group/item">
                <span className="text-amber-500 font-bold shrink-0 mt-0.5">›</span>
                <span className="text-stone-700 group-hover/item:text-amber-900 leading-snug font-medium">宝石のように輝くいくら盛り放題＆贅沢こぼれ海鮮丼！港町の名門ホテル</span>
              </a>
              <a href="/furusato-tax-sumatakyo-yumenotsuribashi-autumn-stay/" className="p-2.5 rounded-xl border border-stone-100 hover:border-amber-400 hover:bg-amber-50/50 transition flex items-start gap-2 group/item">
                <span className="text-amber-500 font-bold shrink-0 mt-0.5">›</span>
                <span className="text-stone-700 group-hover/item:text-amber-900 leading-snug font-medium">寸又峡・夢の吊橋のエメラルド湖面紅葉＆美女づくりの湯！秘境寸又峡温泉</span>
              </a>
              <a href="/furusato-tax-three-great-green-tea-regions-healing-stay/" className="p-2.5 rounded-xl border border-stone-100 hover:border-amber-400 hover:bg-amber-50/50 transition flex items-start gap-2 group/item">
                <span className="text-amber-500 font-bold shrink-0 mt-0.5">›</span>
                <span className="text-stone-700 group-hover/item:text-amber-900 leading-snug font-medium">日本三大銘茶の産地＆大茶園パノラマ・茶香炉ヒーリング宿</span>
              </a>
              <a href="/furusato-tax-three-great-harbor-cruises-luxury-stay/" className="p-2.5 rounded-xl border border-stone-100 hover:border-amber-400 hover:bg-amber-50/50 transition flex items-start gap-2 group/item">
                <span className="text-amber-500 font-bold shrink-0 mt-0.5">›</span>
                <span className="text-stone-700 group-hover/item:text-amber-900 leading-snug font-medium">日本三大港クルーズ＆夜景ディナークルーズ宿</span>
              </a>
              <a href="/furusato-tax-toba-ise-shima-iseebi-autumn-stay/" className="p-2.5 rounded-xl border border-stone-100 hover:border-amber-400 hover:bg-amber-50/50 transition flex items-start gap-2 group/item">
                <span className="text-amber-500 font-bold shrink-0 mt-0.5">›</span>
                <span className="text-stone-700 group-hover/item:text-amber-900 leading-snug font-medium">鳥羽・伊勢志摩の秋味覚「伊勢海老漁解禁」＆リアス海岸美・絶景オーシャンビ…</span>
              </a>
              <a href="/furusato-tax-tokushima-naruto-uzushio-autumn-stay/" className="p-2.5 rounded-xl border border-stone-100 hover:border-amber-400 hover:bg-amber-50/50 transition flex items-start gap-2 group/item">
                <span className="text-amber-500 font-bold shrink-0 mt-0.5">›</span>
                <span className="text-stone-700 group-hover/item:text-amber-900 leading-snug font-medium">徳島・鳴門海峡の秋の大潮うずしお＆大毛島リゾート！鳴門鯛・阿波牛と絶景オ…</span>
              </a>
              <a href="/furusato-tax-top100-hidden-paradise-stay/" className="p-2.5 rounded-xl border border-stone-100 hover:border-amber-400 hover:bg-amber-50/50 transition flex items-start gap-2 group/item">
                <span className="text-amber-500 font-bold shrink-0 mt-0.5">›</span>
                <span className="text-stone-700 group-hover/item:text-amber-900 leading-snug font-medium">秘境百選の隠れ宿と源泉秘湯オーベルジュ</span>
              </a>
              <a href="/furusato-tax-torafugu-kaiseki-luxury-gourmet-stay/" className="p-2.5 rounded-xl border border-stone-100 hover:border-amber-400 hover:bg-amber-50/50 transition flex items-start gap-2 group/item">
                <span className="text-amber-500 font-bold shrink-0 mt-0.5">›</span>
                <span className="text-stone-700 group-hover/item:text-amber-900 leading-snug font-medium">本場天然とらふぐ尽くし会席＆名湯温泉宿</span>
              </a>
              <a href="/furusato-tax-usj-osaka-official-partner-hotel-stay/" className="p-2.5 rounded-xl border border-stone-100 hover:border-amber-400 hover:bg-amber-50/50 transition flex items-start gap-2 group/item">
                <span className="text-amber-500 font-bold shrink-0 mt-0.5">›</span>
                <span className="text-stone-700 group-hover/item:text-amber-900 leading-snug font-medium">パーク徒歩圏＆天然温泉！USJオフィシャルホテル</span>
              </a>
              <a href="/furusato-tax-yoshinoyama-autumn-leaves-stay/" className="p-2.5 rounded-xl border border-stone-100 hover:border-amber-400 hover:bg-amber-50/50 transition flex items-start gap-2 group/item">
                <span className="text-amber-500 font-bold shrink-0 mt-0.5">›</span>
                <span className="text-stone-700 group-hover/item:text-amber-900 leading-snug font-medium">世界遺産・吉野山の秋色グラデーション（下千本〜奥千本）と千年の歴史漂う隠…</span>
              </a>
            </div>
          </details>

          <details className="group border border-stone-200 rounded-2xl bg-stone-50 overflow-hidden" open>
            <summary className="p-4 sm:p-5 font-bold text-stone-900 cursor-pointer flex items-center justify-between hover:bg-stone-100 transition select-none">
              <span className="flex items-center gap-2 text-base sm:text-lg">
                <span className="text-amber-600">📍</span>
                <span>中国・四国（出雲・道後・宮島など）</span>
                <span className="text-xs px-2 py-0.5 bg-amber-200 text-amber-900 rounded-full font-bold ml-2">25件</span>
              </span>
              <span className="text-stone-400 group-open:rotate-180 transition-transform duration-200 text-sm">▼</span>
            </summary>
            <div className="p-4 sm:p-6 bg-white border-t border-stone-200 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3 text-xs">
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
              <a href="/furusato-tax-dogo-onsen-honkan-walk-luxury-stay/" className="p-2.5 rounded-xl border border-stone-100 hover:border-amber-400 hover:bg-amber-50/50 transition flex items-start gap-2 group/item">
                <span className="text-amber-500 font-bold shrink-0 mt-0.5">›</span>
                <span className="text-stone-700 group-hover/item:text-amber-900 leading-snug font-medium">三千年の歴史を誇る日本最古の名湯！道後温泉本館徒歩圏＆名門旅館</span>
              </a>
              <a href="/furusato-tax-iya-oboke-gorge-autumn-leaves-stay/" className="p-2.5 rounded-xl border border-stone-100 hover:border-amber-400 hover:bg-amber-50/50 transition flex items-start gap-2 group/item">
                <span className="text-amber-500 font-bold shrink-0 mt-0.5">›</span>
                <span className="text-stone-700 group-hover/item:text-amber-900 leading-snug font-medium">日本三大秘境・祖谷のかずら橋＆大歩危峡の断崖紅葉！ケーブルカー露天風呂の宿</span>
              </a>
              <a href="/furusato-tax-iya-valley-autumn-leaves-stay/" className="p-2.5 rounded-xl border border-stone-100 hover:border-amber-400 hover:bg-amber-50/50 transition flex items-start gap-2 group/item">
                <span className="text-amber-500 font-bold shrink-0 mt-0.5">›</span>
                <span className="text-stone-700 group-hover/item:text-amber-900 leading-snug font-medium">祖谷のかずら橋の紅葉絶景＆日本三大秘境・祖谷温泉郷！ケーブルカー露天風呂宿</span>
              </a>
              <a href="/furusato-tax-kaike-onsen-ocean-crab-stay/" className="p-2.5 rounded-xl border border-stone-100 hover:border-amber-400 hover:bg-amber-50/50 transition flex items-start gap-2 group/item">
                <span className="text-amber-500 font-bold shrink-0 mt-0.5">›</span>
                <span className="text-stone-700 group-hover/item:text-amber-900 leading-snug font-medium">皆生温泉をふるさと納税でお得に旅する！日本海の絶景オーシャンビュー＆境港…</span>
              </a>
              <a href="/furusato-tax-matsue-tamatsukuri-autumn-leaves-stay/" className="p-2.5 rounded-xl border border-stone-100 hover:border-amber-400 hover:bg-amber-50/50 transition flex items-start gap-2 group/item">
                <span className="text-amber-500 font-bold shrink-0 mt-0.5">›</span>
                <span className="text-stone-700 group-hover/item:text-amber-900 leading-snug font-medium">松江城堀川めぐり紅葉こたつ舟＆出雲神話の玉造温泉！松葉ガニ・しまね和牛宿</span>
              </a>
              <a href="/furusato-tax-mihara-onomichi-setoda-autumn-stay/" className="p-2.5 rounded-xl border border-stone-100 hover:border-amber-400 hover:bg-amber-50/50 transition flex items-start gap-2 group/item">
                <span className="text-amber-500 font-bold shrink-0 mt-0.5">›</span>
                <span className="text-stone-700 group-hover/item:text-amber-900 leading-snug font-medium">尾道・千光寺山の紅葉坂道としまなみ海道！瀬戸内海の多島美温泉・秋の地魚＆…</span>
              </a>
              <a href="/furusato-tax-misasa-onsen-autumn-leaves-stay/" className="p-2.5 rounded-xl border border-stone-100 hover:border-amber-400 hover:bg-amber-50/50 transition flex items-start gap-2 group/item">
                <span className="text-amber-500 font-bold shrink-0 mt-0.5">›</span>
                <span className="text-stone-700 group-hover/item:text-amber-900 leading-snug font-medium">世界屈指のラジウム温泉・三朝温泉と国立公園大山の紅葉！名湯旅館</span>
              </a>
              <a href="/furusato-tax-misasa-onsen-radon-immunity-stay/" className="p-2.5 rounded-xl border border-stone-100 hover:border-amber-400 hover:bg-amber-50/50 transition flex items-start gap-2 group/item">
                <span className="text-amber-500 font-bold shrink-0 mt-0.5">›</span>
                <span className="text-stone-700 group-hover/item:text-amber-900 leading-snug font-medium">三朝温泉をふるさと納税でお得に旅する！世界屈指の高濃度ラドン温泉＆三徳山…</span>
              </a>
              <a href="/furusato-tax-miyajima-aki-momijidani-autumn-stay/" className="p-2.5 rounded-xl border border-stone-100 hover:border-amber-400 hover:bg-amber-50/50 transition flex items-start gap-2 group/item">
                <span className="text-amber-500 font-bold shrink-0 mt-0.5">›</span>
                <span className="text-stone-700 group-hover/item:text-amber-900 leading-snug font-medium">宮島・紅葉谷公園の真紅モミジと安芸宮浜温泉！世界遺産嚴島神社・秋の焼き牡…</span>
              </a>
              <a href="/furusato-tax-miyajima-autumn-leaves-stay/" className="p-2.5 rounded-xl border border-stone-100 hover:border-amber-400 hover:bg-amber-50/50 transition flex items-start gap-2 group/item">
                <span className="text-amber-500 font-bold shrink-0 mt-0.5">›</span>
                <span className="text-stone-700 group-hover/item:text-amber-900 leading-snug font-medium">世界遺産・安芸の宮島と紅葉谷公園の錦秋もみじ！厳島神社＆宮島温泉宿</span>
              </a>
              <a href="/furusato-tax-miyajima-autumn-momijidani-heritage-stay/" className="p-2.5 rounded-xl border border-stone-100 hover:border-amber-400 hover:bg-amber-50/50 transition flex items-start gap-2 group/item">
                <span className="text-amber-500 font-bold shrink-0 mt-0.5">›</span>
                <span className="text-stone-700 group-hover/item:text-amber-900 leading-snug font-medium">海に浮かぶ大鳥居と紅葉谷の錦絵！世界遺産・安芸の宮島＆厳島神社秋詣名門旅館</span>
              </a>
              <a href="/furusato-tax-miyajima-momijidani-autumn-leaves-stay/" className="p-2.5 rounded-xl border border-stone-100 hover:border-amber-400 hover:bg-amber-50/50 transition flex items-start gap-2 group/item">
                <span className="text-amber-500 font-bold shrink-0 mt-0.5">›</span>
                <span className="text-stone-700 group-hover/item:text-amber-900 leading-snug font-medium">宮島・紅葉谷公園の深紅のモミジ＆嚴島神社大鳥居！宮島温泉名旅館</span>
              </a>
              <a href="/furusato-tax-miyakojima-allamanda-resort-stay/" className="p-2.5 rounded-xl border border-stone-100 hover:border-amber-400 hover:bg-amber-50/50 transition flex items-start gap-2 group/item">
                <span className="text-amber-500 font-bold shrink-0 mt-0.5">›</span>
                <span className="text-stone-700 group-hover/item:text-amber-900 leading-snug font-medium">東洋一の宮古ブルーとウミガメの楽園！宮古島の全室スイートリゾート＆プライ…</span>
              </a>
              <a href="/furusato-tax-miyazaki-takachiho-autumn-stay/" className="p-2.5 rounded-xl border border-stone-100 hover:border-amber-400 hover:bg-amber-50/50 transition flex items-start gap-2 group/item">
                <span className="text-amber-500 font-bold shrink-0 mt-0.5">›</span>
                <span className="text-stone-700 group-hover/item:text-amber-900 leading-snug font-medium">宮崎・神話の里 高千穂峡の真名井の滝紅葉＆国見ケ丘雲海！神仙の美肌宿と極…</span>
              </a>
              <a href="/furusato-tax-nagato-yumoto-autumn-leaves-stay/" className="p-2.5 rounded-xl border border-stone-100 hover:border-amber-400 hover:bg-amber-50/50 transition flex items-start gap-2 group/item">
                <span className="text-amber-500 font-bold shrink-0 mt-0.5">›</span>
                <span className="text-stone-700 group-hover/item:text-amber-900 leading-snug font-medium">長門湯本温泉の音信川紅葉ライトアップ＆元乃隅神社！大谷山荘・玉仙閣</span>
              </a>
              <a href="/furusato-tax-okayama-kurashiki-tsuyama-autumn-stay/" className="p-2.5 rounded-xl border border-stone-100 hover:border-amber-400 hover:bg-amber-50/50 transition flex items-start gap-2 group/item">
                <span className="text-amber-500 font-bold shrink-0 mt-0.5">›</span>
                <span className="text-stone-700 group-hover/item:text-amber-900 leading-snug font-medium">岡山・倉敷美観地区＆津山城！白壁の秋情景と美作三湯・千屋牛＆瀬戸内鰆</span>
              </a>
              <a href="/furusato-tax-okayama-kurashiki-washuzan-autumn-stay/" className="p-2.5 rounded-xl border border-stone-100 hover:border-amber-400 hover:bg-amber-50/50 transition flex items-start gap-2 group/item">
                <span className="text-amber-500 font-bold shrink-0 mt-0.5">›</span>
                <span className="text-stone-700 group-hover/item:text-amber-900 leading-snug font-medium">岡山・倉敷美観地区の白壁紅葉＆鷲羽山！瀬戸内海多島美温泉と極上千屋牛・鰆会席</span>
              </a>
              <a href="/furusato-tax-shirakawa-gokayama-gassho-autumn-stay/" className="p-2.5 rounded-xl border border-stone-100 hover:border-amber-400 hover:bg-amber-50/50 transition flex items-start gap-2 group/item">
                <span className="text-amber-500 font-bold shrink-0 mt-0.5">›</span>
                <span className="text-stone-700 group-hover/item:text-amber-900 leading-snug font-medium">世界遺産・五箇山合掌造りと庄川峡紅葉遊覧船！庄川温泉郷の美肌湯・秋の鮎料…</span>
              </a>
              <a href="/furusato-tax-tamatsukuri-autumn-leaves-stay/" className="p-2.5 rounded-xl border border-stone-100 hover:border-amber-400 hover:bg-amber-50/50 transition flex items-start gap-2 group/item">
                <span className="text-amber-500 font-bold shrink-0 mt-0.5">›</span>
                <span className="text-stone-700 group-hover/item:text-amber-900 leading-snug font-medium">神々の集う神在月の出雲大社＆美肌の湯・玉造温泉！11月解禁松葉ガニ宿</span>
              </a>
              <a href="/furusato-tax-three-great-dunes-oceanview-stay/" className="p-2.5 rounded-xl border border-stone-100 hover:border-amber-400 hover:bg-amber-50/50 transition flex items-start gap-2 group/item">
                <span className="text-amber-500 font-bold shrink-0 mt-0.5">›</span>
                <span className="text-stone-700 group-hover/item:text-amber-900 leading-snug font-medium">日本三大砂丘の壮大な風紋と夕日オーシャンビュー宿</span>
              </a>
              <a href="/furusato-tax-three-great-sand-dunes-coastal-stay/" className="p-2.5 rounded-xl border border-stone-100 hover:border-amber-400 hover:bg-amber-50/50 transition flex items-start gap-2 group/item">
                <span className="text-amber-500 font-bold shrink-0 mt-0.5">›</span>
                <span className="text-stone-700 group-hover/item:text-amber-900 leading-snug font-medium">日本三大砂丘＆風紋パノラマ・海宿</span>
              </a>
              <a href="/furusato-tax-tottori-dune-sand-museum-stay/" className="p-2.5 rounded-xl border border-stone-100 hover:border-amber-400 hover:bg-amber-50/50 transition flex items-start gap-2 group/item">
                <span className="text-amber-500 font-bold shrink-0 mt-0.5">›</span>
                <span className="text-stone-700 group-hover/item:text-amber-900 leading-snug font-medium">鳥取砂丘の夕日と砂の美術館！鳥取温泉の源泉かけ流し・11月解禁の松葉がに…</span>
              </a>
            </div>
          </details>

          <details className="group border border-stone-200 rounded-2xl bg-stone-50 overflow-hidden" open>
            <summary className="p-4 sm:p-5 font-bold text-stone-900 cursor-pointer flex items-center justify-between hover:bg-stone-100 transition select-none">
              <span className="flex items-center gap-2 text-base sm:text-lg">
                <span className="text-amber-600">📍</span>
                <span>九州・沖縄（別府・由布院・黒川など）</span>
                <span className="text-xs px-2 py-0.5 bg-amber-200 text-amber-900 rounded-full font-bold ml-2">34件</span>
              </span>
              <span className="text-stone-400 group-open:rotate-180 transition-transform duration-200 text-sm">▼</span>
            </summary>
            <div className="p-4 sm:p-6 bg-white border-t border-stone-200 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3 text-xs">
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
              <a href="/furusato-tax-beppu-kannawa-onsen-jigokumushi-stay/" className="p-2.5 rounded-xl border border-stone-100 hover:border-amber-400 hover:bg-amber-50/50 transition flex items-start gap-2 group/item">
                <span className="text-amber-500 font-bold shrink-0 mt-0.5">›</span>
                <span className="text-stone-700 group-hover/item:text-amber-900 leading-snug font-medium">別府鉄輪温泉をふるさと納税でお得に旅する！湯けむり展望＆名物地獄蒸し！湧…</span>
              </a>
              <a href="/furusato-tax-beppu-onsen-jigoku-meguri-stay/" className="p-2.5 rounded-xl border border-stone-100 hover:border-amber-400 hover:bg-amber-50/50 transition flex items-start gap-2 group/item">
                <span className="text-amber-500 font-bold shrink-0 mt-0.5">›</span>
                <span className="text-stone-700 group-hover/item:text-amber-900 leading-snug font-medium">源泉数・湧出量日本一！別府八湯＆地獄めぐりと大パノラマ露天風呂名門ホテル</span>
              </a>
              <a href="/furusato-tax-beppu-onsen-suginoi-jigoku-stay/" className="p-2.5 rounded-xl border border-stone-100 hover:border-amber-400 hover:bg-amber-50/50 transition flex items-start gap-2 group/item">
                <span className="text-amber-500 font-bold shrink-0 mt-0.5">›</span>
                <span className="text-stone-700 group-hover/item:text-amber-900 leading-snug font-medium">別府温泉をふるさと納税でお得に旅する！湧出量日本一・別府地獄めぐり＆メガ…</span>
              </a>
              <a href="/furusato-tax-dazaifu-harazuru-autumn-leaves-stay/" className="p-2.5 rounded-xl border border-stone-100 hover:border-amber-400 hover:bg-amber-50/50 transition flex items-start gap-2 group/item">
                <span className="text-amber-500 font-bold shrink-0 mt-0.5">›</span>
                <span className="text-stone-700 group-hover/item:text-amber-900 leading-snug font-medium">太宰府天満宮・光明禅寺の石庭紅葉＆かまど神社！美肌の原鶴・二日市温泉宿</span>
              </a>
              <a href="/furusato-tax-fukuoka-hakata-luxury-gourmet-stay/" className="p-2.5 rounded-xl border border-stone-100 hover:border-amber-400 hover:bg-amber-50/50 transition flex items-start gap-2 group/item">
                <span className="text-amber-500 font-bold shrink-0 mt-0.5">›</span>
                <span className="text-stone-700 group-hover/item:text-amber-900 leading-snug font-medium">福岡・博多をふるさと納税でお得に旅する！駅直結ラグジュアリー＆天然温泉ス…</span>
              </a>
              <a href="/furusato-tax-ibusuki-onsen-sand-bath-ocean-stay/" className="p-2.5 rounded-xl border border-stone-100 hover:border-amber-400 hover:bg-amber-50/50 transition flex items-start gap-2 group/item">
                <span className="text-amber-500 font-bold shrink-0 mt-0.5">›</span>
                <span className="text-stone-700 group-hover/item:text-amber-900 leading-snug font-medium">指宿温泉をふるさと納税でお得に旅する！名物天然砂むし温泉＆錦江湾オーシャ…</span>
              </a>
              <a href="/furusato-tax-ibusuki-sand-bath-autumn-stay/" className="p-2.5 rounded-xl border border-stone-100 hover:border-amber-400 hover:bg-amber-50/50 transition flex items-start gap-2 group/item">
                <span className="text-amber-500 font-bold shrink-0 mt-0.5">›</span>
                <span className="text-stone-700 group-hover/item:text-amber-900 leading-snug font-medium">世界唯一の天然砂むし温泉「指宿温泉」＆薩摩の小京都「知覧武家屋敷」紅葉・…</span>
              </a>
              <a href="/furusato-tax-karatsu-kunchi-yobuko-autumn-stay/" className="p-2.5 rounded-xl border border-stone-100 hover:border-amber-400 hover:bg-amber-50/50 transition flex items-start gap-2 group/item">
                <span className="text-amber-500 font-bold shrink-0 mt-0.5">›</span>
                <span className="text-stone-700 group-hover/item:text-amber-900 leading-snug font-medium">唐津くんち（11月国重要無形民俗文化財）の熱気と呼子イカ・唐津湾オーシャ…</span>
              </a>
              <a href="/furusato-tax-kurokawa-autumn-leaves-stay/" className="p-2.5 rounded-xl border border-stone-100 hover:border-amber-400 hover:bg-amber-50/50 transition flex items-start gap-2 group/item">
                <span className="text-amber-500 font-bold shrink-0 mt-0.5">›</span>
                <span className="text-stone-700 group-hover/item:text-amber-900 leading-snug font-medium">阿蘇・黒川温泉の渓流紅葉と入湯手形めぐり！田の原川沿いの風情ある名宿</span>
              </a>
              <a href="/furusato-tax-kurokawa-onsen-yumeguri-luxury-stay/" className="p-2.5 rounded-xl border border-stone-100 hover:border-amber-400 hover:bg-amber-50/50 transition flex items-start gap-2 group/item">
                <span className="text-amber-500 font-bold shrink-0 mt-0.5">›</span>
                <span className="text-stone-700 group-hover/item:text-amber-900 leading-snug font-medium">阿蘇の秘湯・黒川温泉の入湯手形めぐり＆渓流絶景露天風呂</span>
              </a>
              <a href="/furusato-tax-matsuba-echizen-crab-season-opening-onsen-stay/" className="p-2.5 rounded-xl border border-stone-100 hover:border-amber-400 hover:bg-amber-50/50 transition flex items-start gap-2 group/item">
                <span className="text-amber-500 font-bold shrink-0 mt-0.5">›</span>
                <span className="text-stone-700 group-hover/item:text-amber-900 leading-snug font-medium">11月6日漁解禁！本場の初物松葉ガニ・越前ガニ尽くし名門温泉旅館</span>
              </a>
              <a href="/furusato-tax-mifuneyamarakuen-takeo-autumn-leaves-stay/" className="p-2.5 rounded-xl border border-stone-100 hover:border-amber-400 hover:bg-amber-50/50 transition flex items-start gap-2 group/item">
                <span className="text-amber-500 font-bold shrink-0 mt-0.5">›</span>
                <span className="text-stone-700 group-hover/item:text-amber-900 leading-snug font-medium">15万坪が錦に染まる御船山楽園の紅葉狩り＆開湯1300年武雄温泉！名湯宿</span>
              </a>
              <a href="/furusato-tax-nagasaki-unzen-obama-autumn-stay/" className="p-2.5 rounded-xl border border-stone-100 hover:border-amber-400 hover:bg-amber-50/50 transition flex items-start gap-2 group/item">
                <span className="text-amber-500 font-bold shrink-0 mt-0.5">›</span>
                <span className="text-stone-700 group-hover/item:text-amber-900 leading-snug font-medium">長崎・雲仙地獄の紅葉とクラシックリゾート！白濁硫黄泉の名湯＆長崎和牛・秋…</span>
              </a>
              <a href="/furusato-tax-okinawa-beach-resort-luxury-stay/" className="p-2.5 rounded-xl border border-stone-100 hover:border-amber-400 hover:bg-amber-50/50 transition flex items-start gap-2 group/item">
                <span className="text-amber-500 font-bold shrink-0 mt-0.5">›</span>
                <span className="text-stone-700 group-hover/item:text-amber-900 leading-snug font-medium">美ら海と白い砂浜が目の前！沖縄本島最高峰ビーチリゾートホテル</span>
              </a>
              <a href="/furusato-tax-okinawa-naha-kokusaidori-luxury-stay/" className="p-2.5 rounded-xl border border-stone-100 hover:border-amber-400 hover:bg-amber-50/50 transition flex items-start gap-2 group/item">
                <span className="text-amber-500 font-bold shrink-0 mt-0.5">›</span>
                <span className="text-stone-700 group-hover/item:text-amber-900 leading-snug font-medium">沖縄・那覇をふるさと納税でお得に旅する！国際通りの活気＆屋外プールリゾー…</span>
              </a>
              <a href="/furusato-tax-okinawa-onna-beach-resort-stay/" className="p-2.5 rounded-xl border border-stone-100 hover:border-amber-400 hover:bg-amber-50/50 transition flex items-start gap-2 group/item">
                <span className="text-amber-500 font-bold shrink-0 mt-0.5">›</span>
                <span className="text-stone-700 group-hover/item:text-amber-900 leading-snug font-medium">沖縄・恩納村をふるさと納税でお得に旅する！西海岸エメラルドビーチ＆最高峰…</span>
              </a>
              <a href="/furusato-tax-saga-takeo-ureshino-autumn-stay/" className="p-2.5 rounded-xl border border-stone-100 hover:border-amber-400 hover:bg-amber-50/50 transition flex items-start gap-2 group/item">
                <span className="text-amber-500 font-bold shrink-0 mt-0.5">›</span>
                <span className="text-stone-700 group-hover/item:text-amber-900 leading-snug font-medium">佐賀・武雄＆嬉野温泉！御船山楽園の紅葉ライトアップと美肌の湯・佐賀牛会席</span>
              </a>
              <a href="/furusato-tax-saga-ureshino-takeo-autumn-stay/" className="p-2.5 rounded-xl border border-stone-100 hover:border-amber-400 hover:bg-amber-50/50 transition flex items-start gap-2 group/item">
                <span className="text-amber-500 font-bold shrink-0 mt-0.5">›</span>
                <span className="text-stone-700 group-hover/item:text-amber-900 leading-snug font-medium">佐賀・日本三大美肌の湯 嬉野温泉＆武雄温泉！トロトロ重曹泉と名物温泉湯ど…</span>
              </a>
              <a href="/furusato-tax-seasonal-fruit-picking-vineyard-onsen-stay/" className="p-2.5 rounded-xl border border-stone-100 hover:border-amber-400 hover:bg-amber-50/50 transition flex items-start gap-2 group/item">
                <span className="text-amber-500 font-bold shrink-0 mt-0.5">›</span>
                <span className="text-stone-700 group-hover/item:text-amber-900 leading-snug font-medium">果樹園の旬フルーツ狩り＆名門ワイナリー・美肌温泉宿</span>
              </a>
              <a href="/furusato-tax-takachiho-autumn-leaves-gorge-stay/" className="p-2.5 rounded-xl border border-stone-100 hover:border-amber-400 hover:bg-amber-50/50 transition flex items-start gap-2 group/item">
                <span className="text-amber-500 font-bold shrink-0 mt-0.5">›</span>
                <span className="text-stone-700 group-hover/item:text-amber-900 leading-snug font-medium">神話の渓谷を彩る真名井の滝と紅葉！国見ヶ丘雲海・天岩戸神社＆高千穂名宿</span>
              </a>
              <a href="/furusato-tax-takachiho-manainotaki-autumn-leaves-stay/" className="p-2.5 rounded-xl border border-stone-100 hover:border-amber-400 hover:bg-amber-50/50 transition flex items-start gap-2 group/item">
                <span className="text-amber-500 font-bold shrink-0 mt-0.5">›</span>
                <span className="text-stone-700 group-hover/item:text-amber-900 leading-snug font-medium">神話の里・高千穂峡の真名井の滝紅葉ボート＆高千穂神社夜神楽！極上高千穂牛宿</span>
              </a>
              <a href="/furusato-tax-takeo-mifuneyama-autumn-leaves-stay/" className="p-2.5 rounded-xl border border-stone-100 hover:border-amber-400 hover:bg-amber-50/50 transition flex items-start gap-2 group/item">
                <span className="text-amber-500 font-bold shrink-0 mt-0.5">›</span>
                <span className="text-stone-700 group-hover/item:text-amber-900 leading-snug font-medium">御船山楽園の日本最大級紅葉ライトアップ＆武雄温泉楼門！嬉野茶美肌の湯宿</span>
              </a>
              <a href="/furusato-tax-takeo-onsen-romon-pottery-stay/" className="p-2.5 rounded-xl border border-stone-100 hover:border-amber-400 hover:bg-amber-50/50 transition flex items-start gap-2 group/item">
                <span className="text-amber-500 font-bold shrink-0 mt-0.5">›</span>
                <span className="text-stone-700 group-hover/item:text-amber-900 leading-snug font-medium">武雄温泉をふるさと納税でお得に旅する！国重文・武雄温泉楼門＆美肌とろとろ…</span>
              </a>
              <a href="/furusato-tax-unzen-autumn-leaves-stay/" className="p-2.5 rounded-xl border border-stone-100 hover:border-amber-400 hover:bg-amber-50/50 transition flex items-start gap-2 group/item">
                <span className="text-amber-500 font-bold shrink-0 mt-0.5">›</span>
                <span className="text-stone-700 group-hover/item:text-amber-900 leading-snug font-medium">雲仙仁田峠の紅葉ロープウェイ＆湯けむり雲仙地獄！乳白美肌の湯宿</span>
              </a>
              <a href="/furusato-tax-unzen-jigoku-autumn-leaves-stay/" className="p-2.5 rounded-xl border border-stone-100 hover:border-amber-400 hover:bg-amber-50/50 transition flex items-start gap-2 group/item">
                <span className="text-amber-500 font-bold shrink-0 mt-0.5">›</span>
                <span className="text-stone-700 group-hover/item:text-amber-900 leading-snug font-medium">雲仙普賢岳の紅葉パノラマ（国天然記念物）＆雲仙地獄の湯けむり白濁硫黄泉・…</span>
              </a>
              <a href="/furusato-tax-unzen-onsen-jigoku-sulfur-stay/" className="p-2.5 rounded-xl border border-stone-100 hover:border-amber-400 hover:bg-amber-50/50 transition flex items-start gap-2 group/item">
                <span className="text-amber-500 font-bold shrink-0 mt-0.5">›</span>
                <span className="text-stone-700 group-hover/item:text-amber-900 leading-snug font-medium">雲仙温泉をふるさと納税でお得に旅する！雲仙地獄の湯煙と濃厚白濁硫黄泉</span>
              </a>
              <a href="/furusato-tax-ureshino-onsen-bihada-tofu-stay/" className="p-2.5 rounded-xl border border-stone-100 hover:border-amber-400 hover:bg-amber-50/50 transition flex items-start gap-2 group/item">
                <span className="text-amber-500 font-bold shrink-0 mt-0.5">›</span>
                <span className="text-stone-700 group-hover/item:text-amber-900 leading-snug font-medium">嬉野温泉をふるさと納税でお得に旅する！日本三大美肌の湯＆名物とろける温泉…</span>
              </a>
              <a href="/furusato-tax-yabakei-kurokawa-autumn-leaves-stay/" className="p-2.5 rounded-xl border border-stone-100 hover:border-amber-400 hover:bg-amber-50/50 transition flex items-start gap-2 group/item">
                <span className="text-amber-500 font-bold shrink-0 mt-0.5">›</span>
                <span className="text-stone-700 group-hover/item:text-amber-900 leading-snug font-medium">奇岩と紅葉が織りなす山水画の世界！耶馬渓・九重連山＆黒川温泉入湯手形露天名宿</span>
              </a>
              <a href="/furusato-tax-yufuin-kinrinko-luxury-villa-stay/" className="p-2.5 rounded-xl border border-stone-100 hover:border-amber-400 hover:bg-amber-50/50 transition flex items-start gap-2 group/item">
                <span className="text-amber-500 font-bold shrink-0 mt-0.5">›</span>
                <span className="text-stone-700 group-hover/item:text-amber-900 leading-snug font-medium">由布院温泉をふるさと納税でお得に旅する！金鱗湖の朝霧＆由布岳絶景！全室離…</span>
              </a>
              <a href="/furusato-tax-yufuin-onsen-hanare-private-stay/" className="p-2.5 rounded-xl border border-stone-100 hover:border-amber-400 hover:bg-amber-50/50 transition flex items-start gap-2 group/item">
                <span className="text-amber-500 font-bold shrink-0 mt-0.5">›</span>
                <span className="text-stone-700 group-hover/item:text-amber-900 leading-snug font-medium">由布院温泉をふるさと納税でお得に旅する！全室離れ・客室露天風呂の極上リゾ…</span>
              </a>
              <a href="/furusato-tax-yufuin-onsen-kinrinko-luxury-stay/" className="p-2.5 rounded-xl border border-stone-100 hover:border-amber-400 hover:bg-amber-50/50 transition flex items-start gap-2 group/item">
                <span className="text-amber-500 font-bold shrink-0 mt-0.5">›</span>
                <span className="text-stone-700 group-hover/item:text-amber-900 leading-snug font-medium">朝霧煙る金鱗湖と由布岳の絶景！由布院温泉の露天風呂付き離れ＆憧れ名門旅館</span>
              </a>
            </div>
          </details>

          <details className="group border border-stone-200 rounded-2xl bg-stone-50 overflow-hidden" open>
            <summary className="p-4 sm:p-5 font-bold text-stone-900 cursor-pointer flex items-center justify-between hover:bg-stone-100 transition select-none">
              <span className="flex items-center gap-2 text-base sm:text-lg">
                <span className="text-amber-600">📍</span>
                <span>テーマ・目的別（高級宿・絶景・記念日・グルメなど）</span>
                <span className="text-xs px-2 py-0.5 bg-amber-200 text-amber-900 rounded-full font-bold ml-2">306件</span>
              </span>
              <span className="text-stone-400 group-open:rotate-180 transition-transform duration-200 text-sm">▼</span>
            </summary>
            <div className="p-4 sm:p-6 bg-white border-t border-stone-200 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3 text-xs">
              <a href="/furusato-tax-travel-coupon-comparison-all-portals-guide/" className="p-2.5 rounded-xl border border-stone-100 hover:border-amber-400 hover:bg-amber-50/50 transition flex items-start gap-2 group/item"><span class="text-amber-500 font-bold shrink-0 mt-0.5">›</span><span class="text-stone-700 group-hover/item:text-amber-900 leading-snug font-medium">【主要9社比較】ふるさと納税旅行クーポンの方式ぜんぶ比較！有効期限・あとから適用</span></a>
              <a href="/furusato-tax-remaining-allowance-30000-50000-guide/" className="p-2.5 rounded-xl border border-stone-100 hover:border-amber-400 hover:bg-amber-50/50 transition flex items-start gap-2 group/item"><span className="text-amber-500 font-bold shrink-0 mt-0.5">›</span><span className="text-stone-700 group-hover/item:text-amber-900 leading-snug font-medium">【残り枠3万・5万円】ふるさと納税で選ぶ宿泊券・ホテルクーポン活用ガイド</span></a>
              <a href="/furusato-tax-rice-and-travel-allowance-allocation-guide/" className="p-2.5 rounded-xl border border-stone-100 hover:border-amber-400 hover:bg-amber-50/50 transition flex items-start gap-2 group/item"><span className="text-amber-500 font-bold shrink-0 mt-0.5">›</span><span className="text-stone-700 group-hover/item:text-amber-900 leading-snug font-medium">【米と旅行の黄金比】ふるさと納税年収別配分シミュレーション</span></a>
              <a href="/furusato-tax-rakuten-travel-coupon-retroactive-discount-guide/" className="p-2.5 rounded-xl border border-stone-100 hover:border-amber-400 hover:bg-amber-50/50 transition flex items-start gap-2 group/item"><span className="text-amber-500 font-bold shrink-0 mt-0.5">›</span><span className="text-stone-700 group-hover/item:text-amber-900 leading-snug font-medium">【実録・あとから割引】予約済みの宿にクーポンを適用する全手順</span></a>
              <a href="/furusato-tax-pet-friendly-and-family-kids-hotels-guide/" className="p-2.5 rounded-xl border border-stone-100 hover:border-amber-400 hover:bg-amber-50/50 transition flex items-start gap-2 group/item"><span className="text-amber-500 font-bold shrink-0 mt-0.5">›</span><span className="text-stone-700 group-hover/item:text-amber-900 leading-snug font-medium">【ペット可＆子連れファミリー】ふるさと納税厳選宿泊券まとめ</span></a>
              <a href="/features/furusato-tax-december-yearend-rush-luxury-stay/" className="p-2.5 rounded-xl border border-stone-100 hover:border-amber-400 hover:bg-amber-50/50 transition flex items-start gap-2 group/item">
                <span className="text-amber-500 font-bold shrink-0 mt-0.5">›</span>
                <span className="text-stone-700 group-hover/item:text-amber-900 leading-snug font-medium">年内枠を使い切る！楽天ふるさと納税で泊まる憧れの最高峰宿</span>
              </a>
              <a href="/furusato-tax-akame-48waterfalls-autumn-leaves-stay/" className="p-2.5 rounded-xl border border-stone-100 hover:border-amber-400 hover:bg-amber-50/50 transition flex items-start gap-2 group/item">
                <span className="text-amber-500 font-bold shrink-0 mt-0.5">›</span>
                <span className="text-stone-700 group-hover/item:text-amber-900 leading-snug font-medium">赤目四十八滝の渓谷美紅葉＆竹あかりライトアップ！伊賀牛会席温泉宿</span>
              </a>
              <a href="/furusato-tax-akame48-waterfalls-autumn-leaves-stay/" className="p-2.5 rounded-xl border border-stone-100 hover:border-amber-400 hover:bg-amber-50/50 transition flex items-start gap-2 group/item">
                <span className="text-amber-500 font-bold shrink-0 mt-0.5">›</span>
                <span className="text-stone-700 group-hover/item:text-amber-900 leading-snug font-medium">赤目四十八滝の渓谷もみじハイキング＆竹あかりライトアップ！赤目温泉名宿</span>
              </a>
              <a href="/furusato-tax-all-inclusive-free-drinks-alcohol-stay/" className="p-2.5 rounded-xl border border-stone-100 hover:border-amber-400 hover:bg-amber-50/50 transition flex items-start gap-2 group/item">
                <span className="text-amber-500 font-bold shrink-0 mt-0.5">›</span>
                <span className="text-stone-700 group-hover/item:text-amber-900 leading-snug font-medium">生ビール・地酒・ワインが飲み放題！お財布を気にせず寛ぐオールインクルーシ…</span>
              </a>
              <a href="/furusato-tax-all-inclusive-luxury-onsen-stay/" className="p-2.5 rounded-xl border border-stone-100 hover:border-amber-400 hover:bg-amber-50/50 transition flex items-start gap-2 group/item">
                <span className="text-amber-500 font-bold shrink-0 mt-0.5">›</span>
                <span className="text-stone-700 group-hover/item:text-amber-900 leading-snug font-medium">オールインクルーシブで財布を気にせず寛ぐ極上温泉宿</span>
              </a>
              <a href="/furusato-tax-alps-trekking-mountain-resort-stay/" className="p-2.5 rounded-xl border border-stone-100 hover:border-amber-400 hover:bg-amber-50/50 transition flex items-start gap-2 group/item">
                <span className="text-amber-500 font-bold shrink-0 mt-0.5">›</span>
                <span className="text-stone-700 group-hover/item:text-amber-900 leading-snug font-medium">日本アルプス＆高山トレッキング山岳リゾート宿</span>
              </a>
              <a href="/furusato-tax-anniversary-luxury-suite-villa-stay/" className="p-2.5 rounded-xl border border-stone-100 hover:border-amber-400 hover:bg-amber-50/50 transition flex items-start gap-2 group/item">
                <span className="text-amber-500 font-bold shrink-0 mt-0.5">›</span>
                <span className="text-stone-700 group-hover/item:text-amber-900 leading-snug font-medium">一度は泊まりたい憧れの最高峰宿：記念日・プロポーズに選ぶ極上スイート＆ヴ…</span>
              </a>
              <a href="/furusato-tax-aquarium-family-ocean-resort-stay/" className="p-2.5 rounded-xl border border-stone-100 hover:border-amber-400 hover:bg-amber-50/50 transition flex items-start gap-2 group/item">
                <span className="text-amber-500 font-bold shrink-0 mt-0.5">›</span>
                <span className="text-stone-700 group-hover/item:text-amber-900 leading-snug font-medium">水族館直結＆イルカ・シャチの感動体験！ファミリー大満足オーシャンリゾート…</span>
              </a>
              <a href="/furusato-tax-art-museum-architecture-luxury-hotel-stay/" className="p-2.5 rounded-xl border border-stone-100 hover:border-amber-400 hover:bg-amber-50/50 transition flex items-start gap-2 group/item">
                <span className="text-amber-500 font-bold shrink-0 mt-0.5">›</span>
                <span className="text-stone-700 group-hover/item:text-amber-900 leading-snug font-medium">安藤忠雄建築や現代アートと眠る美術館ホテル＆アートリゾート</span>
              </a>
              <a href="/furusato-tax-autumn-foliage-gorge-onsen-stay/" className="p-2.5 rounded-xl border border-stone-100 hover:border-amber-400 hover:bg-amber-50/50 transition flex items-start gap-2 group/item">
                <span className="text-amber-500 font-bold shrink-0 mt-0.5">›</span>
                <span className="text-stone-700 group-hover/item:text-amber-900 leading-snug font-medium">紅葉渓谷＆錦秋の絶景露天風呂宿</span>
              </a>
              <a href="/furusato-tax-autumn-foliage-open-air-bath-stay/" className="p-2.5 rounded-xl border border-stone-100 hover:border-amber-400 hover:bg-amber-50/50 transition flex items-start gap-2 group/item">
                <span className="text-amber-500 font-bold shrink-0 mt-0.5">›</span>
                <span className="text-stone-700 group-hover/item:text-amber-900 leading-snug font-medium">赤や黄金の山並みを愛でる絶景紅葉露天風呂名旅館</span>
              </a>
              <a href="/furusato-tax-autumn-sengokuhara-silver-grass-hotspring-stay/" className="p-2.5 rounded-xl border border-stone-100 hover:border-amber-400 hover:bg-amber-50/50 transition flex items-start gap-2 group/item">
                <span className="text-amber-500 font-bold shrink-0 mt-0.5">›</span>
                <span className="text-stone-700 group-hover/item:text-amber-900 leading-snug font-medium">黄金色に輝くススキの大海原！箱根仙石原ススキ草原＆大涌谷にごり湯温泉名宿</span>
              </a>
              <a href="/furusato-tax-award-winning-breakfast-gourmet-hotel-stay/" className="p-2.5 rounded-xl border border-stone-100 hover:border-amber-400 hover:bg-amber-50/50 transition flex items-start gap-2 group/item">
                <span className="text-amber-500 font-bold shrink-0 mt-0.5">›</span>
                <span className="text-stone-700 group-hover/item:text-amber-900 leading-snug font-medium">朝食日本一受賞・究極の朝ごはんホテル</span>
              </a>
              <a href="/furusato-tax-azumino-autumn-leaves-stay/" className="p-2.5 rounded-xl border border-stone-100 hover:border-amber-400 hover:bg-amber-50/50 transition flex items-start gap-2 group/item">
                <span className="text-amber-500 font-bold shrink-0 mt-0.5">›</span>
                <span className="text-stone-700 group-hover/item:text-amber-900 leading-snug font-medium">北アルプス冠雪と安曇野の安曇野わさび田紅葉！美肌の穂高温泉郷宿</span>
              </a>
              <a href="/furusato-tax-bihada-medicinal-springs-retreat-stay/" className="p-2.5 rounded-xl border border-stone-100 hover:border-amber-400 hover:bg-amber-50/50 transition flex items-start gap-2 group/item">
                <span className="text-amber-500 font-bold shrink-0 mt-0.5">›</span>
                <span className="text-stone-700 group-hover/item:text-amber-900 leading-snug font-medium">奇跡の名湯をふるさと納税でお得に旅する！強炭酸泉・天然泥湯・日本三大美肌…</span>
              </a>
              <a href="/furusato-tax-book-library-hotel-retreat-stay/" className="p-2.5 rounded-xl border border-stone-100 hover:border-amber-400 hover:bg-amber-50/50 transition flex items-start gap-2 group/item">
                <span className="text-amber-500 font-bold shrink-0 mt-0.5">›</span>
                <span className="text-stone-700 group-hover/item:text-amber-900 leading-snug font-medium">数千冊の本に囲まれて眠る至福の読書リトリート＆ブックホテル</span>
              </a>
              <a href="/furusato-tax-brand-maguro-tuna-feast-luxury-inn-stay/" className="p-2.5 rounded-xl border border-stone-100 hover:border-amber-400 hover:bg-amber-50/50 transition flex items-start gap-2 group/item">
                <span className="text-amber-500 font-bold shrink-0 mt-0.5">›</span>
                <span className="text-stone-700 group-hover/item:text-amber-900 leading-snug font-medium">本場黒マグロ・生マグロ尽くし会席＆絶景温泉宿</span>
              </a>
              <a href="/furusato-tax-brand-pork-shabu-gourmet-stay/" className="p-2.5 rounded-xl border border-stone-100 hover:border-amber-400 hover:bg-amber-50/50 transition flex items-start gap-2 group/item">
                <span className="text-amber-500 font-bold shrink-0 mt-0.5">›</span>
                <span className="text-stone-700 group-hover/item:text-amber-900 leading-snug font-medium">銘柄豚・極上しゃぶしゃぶ料理の名湯宿</span>
              </a>
              <a href="/furusato-tax-caldera-blue-lake-resort-stay/" className="p-2.5 rounded-xl border border-stone-100 hover:border-amber-400 hover:bg-amber-50/50 transition flex items-start gap-2 group/item">
                <span className="text-amber-500 font-bold shrink-0 mt-0.5">›</span>
                <span className="text-stone-700 group-hover/item:text-amber-900 leading-snug font-medium">神秘のコバルトブルー・カルデラ湖畔ホテル</span>
              </a>
              <a href="/furusato-tax-carbonated-spring-effervescent-onsen-stay/" className="p-2.5 rounded-xl border border-stone-100 hover:border-amber-400 hover:bg-amber-50/50 transition flex items-start gap-2 group/item">
                <span className="text-amber-500 font-bold shrink-0 mt-0.5">›</span>
                <span className="text-stone-700 group-hover/item:text-amber-900 leading-snug font-medium">天然炭酸泉＆シュワシュワ美肌の湯宿</span>
              </a>
              <a href="/furusato-tax-castle-town-heritage-onsen-stay/" className="p-2.5 rounded-xl border border-stone-100 hover:border-amber-400 hover:bg-amber-50/50 transition flex items-start gap-2 group/item">
                <span className="text-amber-500 font-bold shrink-0 mt-0.5">›</span>
                <span className="text-stone-700 group-hover/item:text-amber-900 leading-snug font-medium">国宝・名城めぐりをふるさと納税でお得に旅する！天守を望む絶景露天風呂＆歴…</span>
              </a>
              <a href="/furusato-tax-cave-bath-natural-grotto-onsen-stay/" className="p-2.5 rounded-xl border border-stone-100 hover:border-amber-400 hover:bg-amber-50/50 transition flex items-start gap-2 group/item">
                <span className="text-amber-500 font-bold shrink-0 mt-0.5">›</span>
                <span className="text-stone-700 group-hover/item:text-amber-900 leading-snug font-medium">荒波迫る海食洞窟と神秘の巨岩風呂！全国の天然洞窟温泉＆名湯旅館</span>
              </a>
              <a href="/furusato-tax-cherry-blossom-spring-hanami-onsen-stay/" className="p-2.5 rounded-xl border border-stone-100 hover:border-amber-400 hover:bg-amber-50/50 transition flex items-start gap-2 group/item">
                <span className="text-amber-500 font-bold shrink-0 mt-0.5">›</span>
                <span className="text-stone-700 group-hover/item:text-amber-900 leading-snug font-medium">全国の桜名所をふるさと納税でお得に旅する！客室から夜桜を愛でるお花見露天…</span>
              </a>
              <a href="/furusato-tax-crab-all-you-can-eat-winter-buffet-stay/" className="p-2.5 rounded-xl border border-stone-100 hover:border-amber-400 hover:bg-amber-50/50 transition flex items-start gap-2 group/item">
                <span className="text-amber-500 font-bold shrink-0 mt-0.5">›</span>
                <span className="text-stone-700 group-hover/item:text-amber-900 leading-snug font-medium">冬の味覚の王様！本場カニ食べ放題＆極上松葉ガニ名門宿</span>
              </a>
              <a href="/furusato-tax-craft-beer-brewery-hotel-stay/" className="p-2.5 rounded-xl border border-stone-100 hover:border-amber-400 hover:bg-amber-50/50 transition flex items-start gap-2 group/item">
                <span className="text-amber-500 font-bold shrink-0 mt-0.5">›</span>
                <span className="text-stone-700 group-hover/item:text-amber-900 leading-snug font-medium">クラフトビール＆ご当地ブルワリーホテル</span>
              </a>
              <a href="/furusato-tax-craft-cider-hop-brewery-stay/" className="p-2.5 rounded-xl border border-stone-100 hover:border-amber-400 hover:bg-amber-50/50 transition flex items-start gap-2 group/item">
                <span className="text-amber-500 font-bold shrink-0 mt-0.5">›</span>
                <span className="text-stone-700 group-hover/item:text-amber-900 leading-snug font-medium">クラフトシードル＆ご当地ホップ醸造宿</span>
              </a>
              <a href="/furusato-tax-december-yearend-rush-guide/" className="p-2.5 rounded-xl border border-stone-100 hover:border-amber-400 hover:bg-amber-50/50 transition flex items-start gap-2 group/item">
                <span className="text-amber-500 font-bold shrink-0 mt-0.5">›</span>
                <span className="text-stone-700 group-hover/item:text-amber-900 leading-snug font-medium">31日23:59締切・失敗しない宿泊クーポン攻略</span>
              </a>
              <a href="/furusato-tax-distillery-whisky-pairing-stay/" className="p-2.5 rounded-xl border border-stone-100 hover:border-amber-400 hover:bg-amber-50/50 transition flex items-start gap-2 group/item">
                <span className="text-amber-500 font-bold shrink-0 mt-0.5">›</span>
                <span className="text-stone-700 group-hover/item:text-amber-900 leading-snug font-medium">国産ウイスキー蒸溜所＆銘酒ペアリング宿</span>
              </a>
              <a href="/furusato-tax-diving-ocean-resort-stay/" className="p-2.5 rounded-xl border border-stone-100 hover:border-amber-400 hover:bg-amber-50/50 transition flex items-start gap-2 group/item">
                <span className="text-amber-500 font-bold shrink-0 mt-0.5">›</span>
                <span className="text-stone-700 group-hover/item:text-amber-900 leading-snug font-medium">海中展望＆ダイビング・シュノーケリング直結リゾート</span>
              </a>
              <a href="/furusato-tax-dog-friendly-luxury-onsen-stay/" className="p-2.5 rounded-xl border border-stone-100 hover:border-amber-400 hover:bg-amber-50/50 transition flex items-start gap-2 group/item">
                <span className="text-amber-500 font-bold shrink-0 mt-0.5">›</span>
                <span className="text-stone-700 group-hover/item:text-amber-900 leading-snug font-medium">愛犬と泊まる極上客室露天風呂＆広大ドッグラン温泉宿</span>
              </a>
              <a href="/furusato-tax-ebino-plateau-autumn-stay/" className="p-2.5 rounded-xl border border-stone-100 hover:border-amber-400 hover:bg-amber-50/50 transition flex items-start gap-2 group/item">
                <span className="text-amber-500 font-bold shrink-0 mt-0.5">›</span>
                <span className="text-stone-700 group-hover/item:text-amber-900 leading-snug font-medium">えびの高原白紫池の黄金ススキ＆霧島連山の紅葉・京町温泉の源泉宿と極上宮崎牛</span>
              </a>
              <a href="/furusato-tax-emerald-valley-gorge-hot-spring-stay/" className="p-2.5 rounded-xl border border-stone-100 hover:border-amber-400 hover:bg-amber-50/50 transition flex items-start gap-2 group/item">
                <span className="text-amber-500 font-bold shrink-0 mt-0.5">›</span>
                <span className="text-stone-700 group-hover/item:text-amber-900 leading-snug font-medium">日本三大渓谷美＆エメラルドグリーンの峡谷温泉宿</span>
              </a>
              <a href="/furusato-tax-famous-castles-stone-walls-stay/" className="p-2.5 rounded-xl border border-stone-100 hover:border-amber-400 hover:bg-amber-50/50 transition flex items-start gap-2 group/item">
                <span className="text-amber-500 font-bold shrink-0 mt-0.5">›</span>
                <span className="text-stone-700 group-hover/item:text-amber-900 leading-snug font-medium">日本百名城の石垣美と天守を望む城下町名門ホテル</span>
              </a>
              <a href="/furusato-tax-famous-spring-waters-healing-stay/" className="p-2.5 rounded-xl border border-stone-100 hover:border-amber-400 hover:bg-amber-50/50 transition flex items-start gap-2 group/item">
                <span className="text-amber-500 font-bold shrink-0 mt-0.5">›</span>
                <span className="text-stone-700 group-hover/item:text-amber-900 leading-snug font-medium">日本名水百選の湧水地と名水仕込み美食・美肌温泉宿</span>
              </a>
              <a href="/furusato-tax-footbath-cafe-ashiyu-terrace-onsen-stay/" className="p-2.5 rounded-xl border border-stone-100 hover:border-amber-400 hover:bg-amber-50/50 transition flex items-start gap-2 group/item">
                <span className="text-amber-500 font-bold shrink-0 mt-0.5">›</span>
                <span className="text-stone-700 group-hover/item:text-amber-900 leading-snug font-medium">清流のせせらぎと温もり足湯カフェ！ベーカリーテラス＆足湯散策リゾート温泉宿</span>
              </a>
              <a href="/furusato-tax-fragrant-hinoki-bath-healing-stay/" className="p-2.5 rounded-xl border border-stone-100 hover:border-amber-400 hover:bg-amber-50/50 transition flex items-start gap-2 group/item">
                <span className="text-amber-500 font-bold shrink-0 mt-0.5">›</span>
                <span className="text-stone-700 group-hover/item:text-amber-900 leading-snug font-medium">天然ヒノキの香りと美肌温泉に包まれる総檜風呂名旅館</span>
              </a>
              <a href="/furusato-tax-fresh-oyster-feast-luxury-gourmet-stay/" className="p-2.5 rounded-xl border border-stone-100 hover:border-amber-400 hover:bg-amber-50/50 transition flex items-start gap-2 group/item">
                <span className="text-amber-500 font-bold shrink-0 mt-0.5">›</span>
                <span className="text-stone-700 group-hover/item:text-amber-900 leading-snug font-medium">本場名産地で味わう極上牡蠣尽くし会席＆生牡蠣・焼き牡蠣の贅沢温泉宿</span>
              </a>
              <a href="/furusato-tax-genbikei-geibikei-autumn-stay/" className="p-2.5 rounded-xl border border-stone-100 hover:border-amber-400 hover:bg-amber-50/50 transition flex items-start gap-2 group/item">
                <span className="text-amber-500 font-bold shrink-0 mt-0.5">›</span>
                <span className="text-stone-700 group-hover/item:text-amber-900 leading-snug font-medium">国の名勝「厳美渓・猊鼻渓」舟下り紅葉パノラマ＆一関温泉郷・幻の最高峰「前…</span>
              </a>
              <a href="/furusato-tax-golf-resort-hotspring-stay/" className="p-2.5 rounded-xl border border-stone-100 hover:border-amber-400 hover:bg-amber-50/50 transition flex items-start gap-2 group/item">
                <span className="text-amber-500 font-bold shrink-0 mt-0.5">›</span>
                <span className="text-stone-700 group-hover/item:text-amber-900 leading-snug font-medium">名門ゴルフをふるさと納税でお得に旅する！極上トーナメントコース＆温泉ホテ…</span>
              </a>
              <a href="/furusato-tax-hachimantai-aspiteline-autumn-leaves-stay/" className="p-2.5 rounded-xl border border-stone-100 hover:border-amber-400 hover:bg-amber-50/50 transition flex items-start gap-2 group/item">
                <span className="text-amber-500 font-bold shrink-0 mt-0.5">›</span>
                <span className="text-stone-700 group-hover/item:text-amber-900 leading-snug font-medium">八幡平アスピーテラインの紅葉回廊ドライブ＆乳白色の秘湯・松川温泉！露天風呂宿</span>
              </a>
              <a href="/furusato-tax-hagurosan-yunohama-autumn-stay/" className="p-2.5 rounded-xl border border-stone-100 hover:border-amber-400 hover:bg-amber-50/50 transition flex items-start gap-2 group/item">
                <span className="text-amber-500 font-bold shrink-0 mt-0.5">›</span>
                <span className="text-stone-700 group-hover/item:text-amber-900 leading-snug font-medium">羽黒山杉並木紅葉と湯野浜温泉の夕日！秋の庄内味覚（新米つや姫・寒鱈・庄内…</span>
              </a>
              <a href="/furusato-tax-hakkoda-sukayu-autumn-leaves-stay/" className="p-2.5 rounded-xl border border-stone-100 hover:border-amber-400 hover:bg-amber-50/50 transition flex items-start gap-2 group/item">
                <span className="text-amber-500 font-bold shrink-0 mt-0.5">›</span>
                <span className="text-stone-700 group-hover/item:text-amber-900 leading-snug font-medium">八甲田山ロープウェーの錦秋パノラマ＆酸ヶ湯温泉ヒバ千人風呂！秘湯宿</span>
              </a>
              <a href="/furusato-tax-hanabi-fireworks-view-room-hotel-stay/" className="p-2.5 rounded-xl border border-stone-100 hover:border-amber-400 hover:bg-amber-50/50 transition flex items-start gap-2 group/item">
                <span className="text-amber-500 font-bold shrink-0 mt-0.5">›</span>
                <span className="text-stone-700 group-hover/item:text-amber-900 leading-snug font-medium">混雑ゼロで大迫力の花火を独占！部屋から花火が見える特等席客室ホテル</span>
              </a>
              <a href="/furusato-tax-highland-ranch-farm-resort-hotel-stay/" className="p-2.5 rounded-xl border border-stone-100 hover:border-amber-400 hover:bg-amber-50/50 transition flex items-start gap-2 group/item">
                <span className="text-amber-500 font-bold shrink-0 mt-0.5">›</span>
                <span className="text-stone-700 group-hover/item:text-amber-900 leading-snug font-medium">動物とのふれあい体験＆高原観光牧場リゾート名門ホテル</span>
              </a>
              <a href="/furusato-tax-highland-resort-french-auberge-stay/" className="p-2.5 rounded-xl border border-stone-100 hover:border-amber-400 hover:bg-amber-50/50 transition flex items-start gap-2 group/item">
                <span className="text-amber-500 font-bold shrink-0 mt-0.5">›</span>
                <span className="text-stone-700 group-hover/item:text-amber-900 leading-snug font-medium">高原リゾート＆美食フレンチオーベルジュ</span>
              </a>
              <a href="/furusato-tax-historical-kaido-post-town-ryokan-stay/" className="p-2.5 rounded-xl border border-stone-100 hover:border-amber-400 hover:bg-amber-50/50 transition flex items-start gap-2 group/item">
                <span className="text-amber-500 font-bold shrink-0 mt-0.5">›</span>
                <span className="text-stone-700 group-hover/item:text-amber-900 leading-snug font-medium">歴史街道・宿場町めぐり名宿</span>
              </a>
              <a href="/furusato-tax-hoshino-resorts-risonare-family-stay/" className="p-2.5 rounded-xl border border-stone-100 hover:border-amber-400 hover:bg-amber-50/50 transition flex items-start gap-2 group/item">
                <span className="text-amber-500 font-bold shrink-0 mt-0.5">›</span>
                <span className="text-stone-700 group-hover/item:text-amber-900 leading-snug font-medium">家族の最高の思い出を！星野リゾート「リゾナーレ」</span>
              </a>
              <a href="/furusato-tax-indoor-pool-kids-family-resort-stay/" className="p-2.5 rounded-xl border border-stone-100 hover:border-amber-400 hover:bg-amber-50/50 transition flex items-start gap-2 group/item">
                <span className="text-amber-500 font-bold shrink-0 mt-0.5">›</span>
                <span className="text-stone-700 group-hover/item:text-amber-900 leading-snug font-medium">雨の日も冬も年中泳げる！室内温水プール＆子ども向け設備充実の大型温泉リゾート</span>
              </a>
              <a href="/furusato-tax-infinity-onsen-sky-ocean-view-stay/" className="p-2.5 rounded-xl border border-stone-100 hover:border-amber-400 hover:bg-amber-50/50 transition flex items-start gap-2 group/item">
                <span className="text-amber-500 font-bold shrink-0 mt-0.5">›</span>
                <span className="text-stone-700 group-hover/item:text-amber-900 leading-snug font-medium">絶景インフィニティ温泉をふるさと納税でお得に旅する！水平線と空に溶け込む…</span>
              </a>
              <a href="/furusato-tax-japan-oldest-classic-hotel-heritage-stay/" className="p-2.5 rounded-xl border border-stone-100 hover:border-amber-400 hover:bg-amber-50/50 transition flex items-start gap-2 group/item">
                <span className="text-amber-500 font-bold shrink-0 mt-0.5">›</span>
                <span className="text-stone-700 group-hover/item:text-amber-900 leading-snug font-medium">日本最古のクラシックリゾートホテル</span>
              </a>
              <a href="/furusato-tax-japan-three-great-hot-springs-heritage-stay/" className="p-2.5 rounded-xl border border-stone-100 hover:border-amber-400 hover:bg-amber-50/50 transition flex items-start gap-2 group/item">
                <span className="text-amber-500 font-bold shrink-0 mt-0.5">›</span>
                <span className="text-stone-700 group-hover/item:text-amber-900 leading-snug font-medium">日本三名泉＆天下の名湯・格式ある老舗温泉旅館</span>
              </a>
              <a href="/furusato-tax-japanese-garden-view-luxury-ryokan-stay/" className="p-2.5 rounded-xl border border-stone-100 hover:border-amber-400 hover:bg-amber-50/50 transition flex items-start gap-2 group/item">
                <span className="text-amber-500 font-bold shrink-0 mt-0.5">›</span>
                <span className="text-stone-700 group-hover/item:text-amber-900 leading-snug font-medium">客室から名園を愛でる贅沢！日本庭園ビュー＆伝統数寄屋造り名門温泉旅館</span>
              </a>
              <a href="/furusato-tax-japanese-whisky-distillery-retreat-stay/" className="p-2.5 rounded-xl border border-stone-100 hover:border-amber-400 hover:bg-amber-50/50 transition flex items-start gap-2 group/item">
                <span className="text-amber-500 font-bold shrink-0 mt-0.5">›</span>
                <span className="text-stone-700 group-hover/item:text-amber-900 leading-snug font-medium">日本のウイスキー聖地＆蒸溜所ツアーと極上オーベルジュ</span>
              </a>
              <a href="/furusato-tax-kaimondake-art-forest-autumn-stay/" className="p-2.5 rounded-xl border border-stone-100 hover:border-amber-400 hover:bg-amber-50/50 transition flex items-start gap-2 group/item">
                <span className="text-amber-500 font-bold shrink-0 mt-0.5">›</span>
                <span className="text-stone-700 group-hover/item:text-amber-900 leading-snug font-medium">薩摩富士・開聞岳の黄金ススキと指宿温泉砂むし！霧島アートの森紅葉と鹿児島…</span>
              </a>
              <a href="/furusato-tax-kanreki-celebration-oyakoukou-onsen-stay/" className="p-2.5 rounded-xl border border-stone-100 hover:border-amber-400 hover:bg-amber-50/50 transition flex items-start gap-2 group/item">
                <span className="text-amber-500 font-bold shrink-0 mt-0.5">›</span>
                <span className="text-stone-700 group-hover/item:text-amber-900 leading-snug font-medium">還暦・古希・長寿祝い＆親孝行温泉旅に選ぶ極上名旅館</span>
              </a>
              <a href="/furusato-tax-kasumi-matsuba-crab-stay/" className="p-2.5 rounded-xl border border-stone-100 hover:border-amber-400 hover:bg-amber-50/50 transition flex items-start gap-2 group/item">
                <span className="text-amber-500 font-bold shrink-0 mt-0.5">›</span>
                <span className="text-stone-700 group-hover/item:text-amber-900 leading-snug font-medium">11月解禁！兵庫香住の松葉ガニ＆幻の香住ガニ！日本海の絶景温泉宿</span>
              </a>
              <a href="/furusato-tax-kifune-kurama-autumn-leaves-stay/" className="p-2.5 rounded-xl border border-stone-100 hover:border-amber-400 hover:bg-amber-50/50 transition flex items-start gap-2 group/item">
                <span className="text-amber-500 font-bold shrink-0 mt-0.5">›</span>
                <span className="text-stone-700 group-hover/item:text-amber-900 leading-snug font-medium">京都・貴船神社のもみじ灯篭ライトアップ＆叡山電車もみじトンネル！貴船料理旅館</span>
              </a>
              <a href="/furusato-tax-kiso-valley-magome-tsumago-stay/" className="p-2.5 rounded-xl border border-stone-100 hover:border-amber-400 hover:bg-amber-50/50 transition flex items-start gap-2 group/item">
                <span className="text-amber-500 font-bold shrink-0 mt-0.5">›</span>
                <span className="text-stone-700 group-hover/item:text-amber-900 leading-snug font-medium">木曽路・馬籠宿と妻籠宿の石畳紅葉！木曽福島温泉の清流露天・信州新そば＆木…</span>
              </a>
              <a href="/furusato-tax-kisoji-tsumago-magome-autumn-stay/" className="p-2.5 rounded-xl border border-stone-100 hover:border-amber-400 hover:bg-amber-50/50 transition flex items-start gap-2 group/item">
                <span className="text-amber-500 font-bold shrink-0 mt-0.5">›</span>
                <span className="text-stone-700 group-hover/item:text-amber-900 leading-snug font-medium">中山道・木曽路（妻籠宿・馬籠宿）秋の街道歩き紅葉＆木曽駒高原の美肌温泉・…</span>
              </a>
              <a href="/furusato-tax-kokonoe-yume-suspension-bridge-autumn-stay/" className="p-2.5 rounded-xl border border-stone-100 hover:border-amber-400 hover:bg-amber-50/50 transition flex items-start gap-2 group/item">
                <span className="text-amber-500 font-bold shrink-0 mt-0.5">›</span>
                <span className="text-stone-700 group-hover/item:text-amber-900 leading-snug font-medium">九重夢大吊橋の360度大紅葉パノラマ＆筋湯温泉名物うたせ湯！豊後牛宿</span>
              </a>
              <a href="/furusato-tax-kominka-heritage-townhouse-auberge-stay/" className="p-2.5 rounded-xl border border-stone-100 hover:border-amber-400 hover:bg-amber-50/50 transition flex items-start gap-2 group/item">
                <span className="text-amber-500 font-bold shrink-0 mt-0.5">›</span>
                <span className="text-stone-700 group-hover/item:text-amber-900 leading-snug font-medium">古民家再生・町家オーベルジュをふるさと納税でお得に旅する！築100年の土…</span>
              </a>
              <a href="/furusato-tax-korankei-autumn-leaves-stay/" className="p-2.5 rounded-xl border border-stone-100 hover:border-amber-400 hover:bg-amber-50/50 transition flex items-start gap-2 group/item">
                <span className="text-amber-500 font-bold shrink-0 mt-0.5">›</span>
                <span className="text-stone-700 group-hover/item:text-amber-900 leading-snug font-medium">"東海随一の冬の観光名所「香嵐渓」4</span>
              </a>
              <a href="/furusato-tax-koshu-winery-harvest-autumn-wine-resort-stay/" className="p-2.5 rounded-xl border border-stone-100 hover:border-amber-400 hover:bg-amber-50/50 transition flex items-start gap-2 group/item">
                <span className="text-amber-500 font-bold shrink-0 mt-0.5">›</span>
                <span className="text-stone-700 group-hover/item:text-amber-900 leading-snug font-medium">11月3日解禁！山梨ヌーボー＆甲州勝沼ワイナリー巡り×石和温泉美食リゾー…</span>
              </a>
              <a href="/furusato-tax-kue-gourmet-luxury-fish-stay/" className="p-2.5 rounded-xl border border-stone-100 hover:border-amber-400 hover:bg-amber-50/50 transition flex items-start gap-2 group/item">
                <span className="text-amber-500 font-bold shrink-0 mt-0.5">›</span>
                <span className="text-stone-700 group-hover/item:text-amber-900 leading-snug font-medium">天然クエ鍋＆幻の高級魚グルメ宿</span>
              </a>
              <a href="/furusato-tax-kura-sauna-private-villa-charter-stay/" className="p-2.5 rounded-xl border border-stone-100 hover:border-amber-400 hover:bg-amber-50/50 transition flex items-start gap-2 group/item">
                <span className="text-amber-500 font-bold shrink-0 mt-0.5">›</span>
                <span className="text-stone-700 group-hover/item:text-amber-900 leading-snug font-medium">蔵サウナ＆一棟貸しプライベートヴィラ</span>
              </a>
              <a href="/furusato-tax-kuroge-wagyu-teppanyaki-luxury-stay/" className="p-2.5 rounded-xl border border-stone-100 hover:border-amber-400 hover:bg-amber-50/50 transition flex items-start gap-2 group/item">
                <span className="text-amber-500 font-bold shrink-0 mt-0.5">›</span>
                <span className="text-stone-700 group-hover/item:text-amber-900 leading-snug font-medium">極上黒毛和牛ステーキ＆鉄板焼きカウンター宿</span>
              </a>
              <a href="/furusato-tax-lake-biwa-metasequoia-autumn-leaves-stay/" className="p-2.5 rounded-xl border border-stone-100 hover:border-amber-400 hover:bg-amber-50/50 transition flex items-start gap-2 group/item">
                <span className="text-amber-500 font-bold shrink-0 mt-0.5">›</span>
                <span className="text-stone-700 group-hover/item:text-amber-900 leading-snug font-medium">黄金に輝く2.4kmの並木道！マキノ高原メタセコイア並木＆びわ湖おごと温…</span>
              </a>
              <a href="/furusato-tax-lakeview-onsen-resort-hotel-stay/" className="p-2.5 rounded-xl border border-stone-100 hover:border-amber-400 hover:bg-amber-50/50 transition flex items-start gap-2 group/item">
                <span className="text-amber-500 font-bold shrink-0 mt-0.5">›</span>
                <span className="text-stone-700 group-hover/item:text-amber-900 leading-snug font-medium">静かな湖面と雄大な自然を望む絶景レイクビュー温泉リゾート名門ホテル</span>
              </a>
              <a href="/furusato-tax-legoland-japan-official-hotel-stay/" className="p-2.5 rounded-xl border border-stone-100 hover:border-amber-400 hover:bg-amber-50/50 transition flex items-start gap-2 group/item">
                <span className="text-amber-500 font-bold shrink-0 mt-0.5">›</span>
                <span className="text-stone-700 group-hover/item:text-amber-900 leading-snug font-medium">子どもが主役の夢の国！レゴランド・ジャパン公式ホテル＆名古屋ファミリー名宿</span>
              </a>
              <a href="/furusato-tax-lighthouse-cliff-ocean-panorama-stay/" className="p-2.5 rounded-xl border border-stone-100 hover:border-amber-400 hover:bg-amber-50/50 transition flex items-start gap-2 group/item">
                <span className="text-amber-500 font-bold shrink-0 mt-0.5">›</span>
                <span className="text-stone-700 group-hover/item:text-amber-900 leading-snug font-medium">白亜の灯台＆断崖絶景オーシャンビュー宿</span>
              </a>
              <a href="/furusato-tax-literary-heritage-historic-onsen-stay/" className="p-2.5 rounded-xl border border-stone-100 hover:border-amber-400 hover:bg-amber-50/50 transition flex items-start gap-2 group/item">
                <span className="text-amber-500 font-bold shrink-0 mt-0.5">›</span>
                <span className="text-stone-700 group-hover/item:text-amber-900 leading-snug font-medium">文豪の愛した名湯・文学ゆかりの老舗旅館</span>
              </a>
              <a href="/furusato-tax-local-gourmet-inn-stay/" className="p-2.5 rounded-xl border border-stone-100 hover:border-amber-400 hover:bg-amber-50/50 transition flex items-start gap-2 group/item">
                <span className="text-amber-500 font-bold shrink-0 mt-0.5">›</span>
                <span className="text-stone-700 group-hover/item:text-amber-900 leading-snug font-medium">舌鼓を打つ美食旅：高千穂牛・あなご・伊勢海老！ご当地グルメ宿をふるさと納…</span>
              </a>
              <a href="/furusato-tax-luxury-buffet-gourmet-resort-stay/" className="p-2.5 rounded-xl border border-stone-100 hover:border-amber-400 hover:bg-amber-50/50 transition flex items-start gap-2 group/item">
                <span className="text-amber-500 font-bold shrink-0 mt-0.5">›</span>
                <span className="text-stone-700 group-hover/item:text-amber-900 leading-snug font-medium">豪華ディナービュッフェ＆出来たてライブキッチン極上温泉宿</span>
              </a>
              <a href="/furusato-tax-luxury-glamping-bbq-dome-stay/" className="p-2.5 rounded-xl border border-stone-100 hover:border-amber-400 hover:bg-amber-50/50 transition flex items-start gap-2 group/item">
                <span className="text-amber-500 font-bold shrink-0 mt-0.5">›</span>
                <span className="text-stone-700 group-hover/item:text-amber-900 leading-snug font-medium">豪華グランピングをふるさと納税でお得に旅する！手ぶら炭火BBQ＆薪割り焚…</span>
              </a>
              <a href="/furusato-tax-luxury-hotspring-ryokan-stay/" className="p-2.5 rounded-xl border border-stone-100 hover:border-amber-400 hover:bg-amber-50/50 transition flex items-start gap-2 group/item">
                <span className="text-amber-500 font-bold shrink-0 mt-0.5">›</span>
                <span className="text-stone-700 group-hover/item:text-amber-900 leading-snug font-medium">"実質2</span>
              </a>
              <a href="/furusato-tax-manza-onsen-milky-sulfur-stay/" className="p-2.5 rounded-xl border border-stone-100 hover:border-amber-400 hover:bg-amber-50/50 transition flex items-start gap-2 group/item">
                <span className="text-amber-500 font-bold shrink-0 mt-0.5">›</span>
                <span className="text-stone-700 group-hover/item:text-amber-900 leading-snug font-medium">万座温泉をふるさと納税でお得に旅する！日本一の高濃度硫黄泉！標高1800…</span>
              </a>
              <a href="/furusato-tax-minamioguni-senomoto-autumn-stay/" className="p-2.5 rounded-xl border border-stone-100 hover:border-amber-400 hover:bg-amber-50/50 transition flex items-start gap-2 group/item">
                <span className="text-amber-500 font-bold shrink-0 mt-0.5">›</span>
                <span className="text-stone-700 group-hover/item:text-amber-900 leading-snug font-medium">瀬の本高原の黄金ススキと杖立温泉蒸し湯！阿蘇カルデラ絶景・小国あか牛＆ジ…</span>
              </a>
              <a href="/furusato-tax-morning-market-hamayaki-seafood-inn-stay/" className="p-2.5 rounded-xl border border-stone-100 hover:border-amber-400 hover:bg-amber-50/50 transition flex items-start gap-2 group/item">
                <span className="text-amber-500 font-bold shrink-0 mt-0.5">›</span>
                <span className="text-stone-700 group-hover/item:text-amber-900 leading-snug font-medium">海鮮浜焼き・港町朝市めぐり直結宿</span>
              </a>
              <a href="/furusato-tax-mountain-stream-open-air-bath-healing-stay/" className="p-2.5 rounded-xl border border-stone-100 hover:border-amber-400 hover:bg-amber-50/50 transition flex items-start gap-2 group/item">
                <span className="text-amber-500 font-bold shrink-0 mt-0.5">›</span>
                <span className="text-stone-700 group-hover/item:text-amber-900 leading-snug font-medium">清流のせせらぎとマイナスイオンに包まれる渓流露天風呂名宿</span>
              </a>
              <a href="/furusato-tax-nametoko-gorge-uwajima-autumn-stay/" className="p-2.5 rounded-xl border border-stone-100 hover:border-amber-400 hover:bg-amber-50/50 transition flex items-start gap-2 group/item">
                <span className="text-amber-500 font-bold shrink-0 mt-0.5">›</span>
                <span className="text-stone-700 group-hover/item:text-amber-900 leading-snug font-medium">滑床渓谷「雪輪の滝」紅葉キャニオニング美＆本場宇和島鯛めし・道後奥道後温…</span>
              </a>
              <a href="/furusato-tax-national-treasure-castle-view-luxury-stay/" className="p-2.5 rounded-xl border border-stone-100 hover:border-amber-400 hover:bg-amber-50/50 transition flex items-start gap-2 group/item">
                <span className="text-amber-500 font-bold shrink-0 mt-0.5">›</span>
                <span className="text-stone-700 group-hover/item:text-amber-900 leading-snug font-medium">国宝天守・城下町キャッスルビュー名門宿</span>
              </a>
              <a href="/furusato-tax-natural-mud-bath-mineral-detox-onsen-stay/" className="p-2.5 rounded-xl border border-stone-100 hover:border-amber-400 hover:bg-amber-50/50 transition flex items-start gap-2 group/item">
                <span className="text-amber-500 font-bold shrink-0 mt-0.5">›</span>
                <span className="text-stone-700 group-hover/item:text-amber-900 leading-snug font-medium">天然ミネラル泥パックで全身ツルツル美肌！極上泥湯温泉＆湯治名旅館</span>
              </a>
              <a href="/furusato-tax-new-three-major-night-views-sky-stay/" className="p-2.5 rounded-xl border border-stone-100 hover:border-amber-400 hover:bg-amber-50/50 transition flex items-start gap-2 group/item">
                <span className="text-amber-500 font-bold shrink-0 mt-0.5">›</span>
                <span className="text-stone-700 group-hover/item:text-amber-900 leading-snug font-medium">新日本三大夜景＆天空スカイパノラマ宿</span>
              </a>
              <a href="/furusato-tax-night-sky-cocktail-bar-lounge-hotel-stay/" className="p-2.5 rounded-xl border border-stone-100 hover:border-amber-400 hover:bg-amber-50/50 transition flex items-start gap-2 group/item">
                <span className="text-amber-500 font-bold shrink-0 mt-0.5">›</span>
                <span className="text-stone-700 group-hover/item:text-amber-900 leading-snug font-medium">地上数十階から望む宝石の夜景パノラマ＆天空スカイバー・クラブラウンジ名門…</span>
              </a>
              <a href="/furusato-tax-obuse-chestnut-autumn-stay/" className="p-2.5 rounded-xl border border-stone-100 hover:border-amber-400 hover:bg-amber-50/50 transition flex items-start gap-2 group/item">
                <span className="text-amber-500 font-bold shrink-0 mt-0.5">›</span>
                <span className="text-stone-700 group-hover/item:text-amber-900 leading-snug font-medium">栗の郷「信州小布施」秋の栗スイーツ食べ歩き＆北信濃の名湯・信州プレミアム…</span>
              </a>
              <a href="/furusato-tax-obuse-kurinoki-suzaka-autumn-stay/" className="p-2.5 rounded-xl border border-stone-100 hover:border-amber-400 hover:bg-amber-50/50 transition flex items-start gap-2 group/item">
                <span className="text-amber-500 font-bold shrink-0 mt-0.5">›</span>
                <span className="text-stone-700 group-hover/item:text-amber-900 leading-snug font-medium">小布施・栗の小径の新栗グルメと須坂温泉！北信濃の秋果実（ぶどう・りんご）…</span>
              </a>
              <a href="/furusato-tax-oceanfront-wave-sound-healing-stay/" className="p-2.5 rounded-xl border border-stone-100 hover:border-amber-400 hover:bg-amber-50/50 transition flex items-start gap-2 group/item">
                <span className="text-amber-500 font-bold shrink-0 mt-0.5">›</span>
                <span className="text-stone-700 group-hover/item:text-amber-900 leading-snug font-medium">絶景オーシャンフロント×波音ヒーリングの海宿ふるさと納税厳選ガイド全室オ…</span>
              </a>
              <a href="/furusato-tax-ohara-sanzenin-autumn-leaves-stay/" className="p-2.5 rounded-xl border border-stone-100 hover:border-amber-400 hover:bg-amber-50/50 transition flex items-start gap-2 group/item">
                <span className="text-amber-500 font-bold shrink-0 mt-0.5">›</span>
                <span className="text-stone-700 group-hover/item:text-amber-900 leading-snug font-medium">京都大原・三千院の有清園苔庭紅葉＆寂光院もみじの階段！大原温泉宿</span>
              </a>
              <a href="/furusato-tax-omihachiman-suigo-autumn-stay/" className="p-2.5 rounded-xl border border-stone-100 hover:border-amber-400 hover:bg-amber-50/50 transition flex items-start gap-2 group/item">
                <span className="text-amber-500 font-bold shrink-0 mt-0.5">›</span>
                <span className="text-stone-700 group-hover/item:text-amber-900 leading-snug font-medium">近江八幡の水郷めぐり手漕ぎ舟紅葉＆八幡堀の白壁土蔵！近江牛会席の宿</span>
              </a>
              <a href="/furusato-tax-onsen-steam-natural-hotspring-healing-stay/" className="p-2.5 rounded-xl border border-stone-100 hover:border-amber-400 hover:bg-amber-50/50 transition flex items-start gap-2 group/item">
                <span className="text-amber-500 font-bold shrink-0 mt-0.5">›</span>
                <span className="text-stone-700 group-hover/item:text-amber-900 leading-snug font-medium">湯煙たなびく温泉街・名物地獄蒸し＆天然砂むし極上湯治宿</span>
              </a>
              <a href="/furusato-tax-ouchijuku-yunokami-autumn-leaves-stay/" className="p-2.5 rounded-xl border border-stone-100 hover:border-amber-400 hover:bg-amber-50/50 transition flex items-start gap-2 group/item">
                <span className="text-amber-500 font-bold shrink-0 mt-0.5">›</span>
                <span className="text-stone-700 group-hover/item:text-amber-900 leading-snug font-medium">会津・大内宿の茅葺き宿場町紅葉＆塔のへつり！湯野上温泉渓谷露天宿</span>
              </a>
              <a href="/furusato-tax-pet-sauna-private-hotspring-stay/" className="p-2.5 rounded-xl border border-stone-100 hover:border-amber-400 hover:bg-amber-50/50 transition flex items-start gap-2 group/item">
                <span className="text-amber-500 font-bold shrink-0 mt-0.5">›</span>
                <span className="text-stone-700 group-hover/item:text-amber-900 leading-snug font-medium">愛犬同伴＆プライベートサウナ：贅沢な休日をご褒美ステイ！ふるさと納税クー…</span>
              </a>
              <a href="/furusato-tax-preservation-districts-heritage-stay/" className="p-2.5 rounded-xl border border-stone-100 hover:border-amber-400 hover:bg-amber-50/50 transition flex items-start gap-2 group/item">
                <span className="text-amber-500 font-bold shrink-0 mt-0.5">›</span>
                <span className="text-stone-700 group-hover/item:text-amber-900 leading-snug font-medium">重要伝統的建造物群保存地区（重伝建）の歴史町家宿</span>
              </a>
              <a href="/furusato-tax-private-pool-luxury-suite-villa-stay/" className="p-2.5 rounded-xl border border-stone-100 hover:border-amber-400 hover:bg-amber-50/50 transition flex items-start gap-2 group/item">
                <span className="text-amber-500 font-bold shrink-0 mt-0.5">›</span>
                <span className="text-stone-700 group-hover/item:text-amber-900 leading-snug font-medium">客室専用プライベートプール＆温水ジャグジー付き極上ヴィラ宿</span>
              </a>
              <a href="/furusato-tax-private-room-open-air-bath-luxury-stay/" className="p-2.5 rounded-xl border border-stone-100 hover:border-amber-400 hover:bg-amber-50/50 transition flex items-start gap-2 group/item">
                <span className="text-amber-500 font-bold shrink-0 mt-0.5">›</span>
                <span className="text-stone-700 group-hover/item:text-amber-900 leading-snug font-medium">客室露天風呂付き客室で過ごす大人のプライベート温泉ステイ名旅館</span>
              </a>
              <a href="/furusato-tax-private-room-sauna-totonoi-villa-stay/" className="p-2.5 rounded-xl border border-stone-100 hover:border-amber-400 hover:bg-amber-50/50 transition flex items-start gap-2 group/item">
                <span className="text-amber-500 font-bold shrink-0 mt-0.5">›</span>
                <span className="text-stone-700 group-hover/item:text-amber-900 leading-snug font-medium">客室専用プライベートサウナ＆天然水風呂・露天風呂付きヴィラ宿</span>
              </a>
              <a href="/furusato-tax-private-villa-hanare-hideaway-stay/" className="p-2.5 rounded-xl border border-stone-100 hover:border-amber-400 hover:bg-amber-50/50 transition flex items-start gap-2 group/item">
                <span className="text-amber-500 font-bold shrink-0 mt-0.5">›</span>
                <span className="text-stone-700 group-hover/item:text-amber-900 leading-snug font-medium">全室離れの隠れ家をふるさと納税でお得に旅する！誰にも会わずに過ごす極上の…</span>
              </a>
              <a href="/furusato-tax-radium-radon-hotspring-healing-stay/" className="p-2.5 rounded-xl border border-stone-100 hover:border-amber-400 hover:bg-amber-50/50 transition flex items-start gap-2 group/item">
                <span className="text-amber-500 font-bold shrink-0 mt-0.5">›</span>
                <span className="text-stone-700 group-hover/item:text-amber-900 leading-snug font-medium">奇跡のホルミシス効果！世界屈指のラジウム・ラドン名湯温泉＆本格湯治名旅館</span>
              </a>
              <a href="/furusato-tax-rare-wagyu-tankaku-akagyu-gourmet-stay/" className="p-2.5 rounded-xl border border-stone-100 hover:border-amber-400 hover:bg-amber-50/50 transition flex items-start gap-2 group/item">
                <span className="text-amber-500 font-bold shrink-0 mt-0.5">›</span>
                <span className="text-stone-700 group-hover/item:text-amber-900 leading-snug font-medium">幻の極上赤身肉「短角牛・あか牛」美食温泉宿</span>
              </a>
              <a href="/furusato-tax-remote-island-luxury-resort-stay/" className="p-2.5 rounded-xl border border-stone-100 hover:border-amber-400 hover:bg-amber-50/50 transition flex items-start gap-2 group/item">
                <span className="text-amber-500 font-bold shrink-0 mt-0.5">›</span>
                <span className="text-stone-700 group-hover/item:text-amber-900 leading-snug font-medium">大人の隠れ家・極上の離島リゾート：日常を完全遮断する南国アイランドふるさ…</span>
              </a>
              <a href="/furusato-tax-resort-infinity-pool-luxury-hotel-stay/" className="p-2.5 rounded-xl border border-stone-100 hover:border-amber-400 hover:bg-amber-50/50 transition flex items-start gap-2 group/item">
                <span className="text-amber-500 font-bold shrink-0 mt-0.5">›</span>
                <span className="text-stone-700 group-hover/item:text-amber-900 leading-snug font-medium">海と空に溶け込む圧倒的開放感！絶景インフィニティプール＆ラグジュアリーリ…</span>
              </a>
              <a href="/furusato-tax-river-activity-canoe-fishing-resort-stay/" className="p-2.5 rounded-xl border border-stone-100 hover:border-amber-400 hover:bg-amber-50/50 transition flex items-start gap-2 group/item">
                <span className="text-amber-500 font-bold shrink-0 mt-0.5">›</span>
                <span className="text-stone-700 group-hover/item:text-amber-900 leading-snug font-medium">清流アクティビティ＆リバービュー温泉宿</span>
              </a>
              <a href="/furusato-tax-riverside-kawadoko-cooling-inn-stay/" className="p-2.5 rounded-xl border border-stone-100 hover:border-amber-400 hover:bg-amber-50/50 transition flex items-start gap-2 group/item">
                <span className="text-amber-500 font-bold shrink-0 mt-0.5">›</span>
                <span className="text-stone-700 group-hover/item:text-amber-900 leading-snug font-medium">清流川床料理＆避暑せせらぎ名宿</span>
              </a>
              <a href="/furusato-tax-sake-bar-unlimited-tasting-stay/" className="p-2.5 rounded-xl border border-stone-100 hover:border-amber-400 hover:bg-amber-50/50 transition flex items-start gap-2 group/item">
                <span className="text-amber-500 font-bold shrink-0 mt-0.5">›</span>
                <span className="text-stone-700 group-hover/item:text-amber-900 leading-snug font-medium">地酒BAR＆日本酒利き酒し放題の名湯宿</span>
              </a>
              <a href="/furusato-tax-sake-brewery-pairing-onsen-stay/" className="p-2.5 rounded-xl border border-stone-100 hover:border-amber-400 hover:bg-amber-50/50 transition flex items-start gap-2 group/item">
                <span className="text-amber-500 font-bold shrink-0 mt-0.5">›</span>
                <span className="text-stone-700 group-hover/item:text-amber-900 leading-snug font-medium">日本酒ペアリング＆酒蔵直結名宿</span>
              </a>
              <a href="/furusato-tax-sand-bath-sunamushi-detox-onsen-stay/" className="p-2.5 rounded-xl border border-stone-100 hover:border-amber-400 hover:bg-amber-50/50 transition flex items-start gap-2 group/item">
                <span className="text-amber-500 font-bold shrink-0 mt-0.5">›</span>
                <span className="text-stone-700 group-hover/item:text-amber-900 leading-snug font-medium">天然砂むし温泉＆海辺の名湯で極上デトックス！名門湯宿</span>
              </a>
              <a href="/furusato-tax-scenic-drives-highland-resort-stay/" className="p-2.5 rounded-xl border border-stone-100 hover:border-amber-400 hover:bg-amber-50/50 transition flex items-start gap-2 group/item">
                <span className="text-amber-500 font-bold shrink-0 mt-0.5">›</span>
                <span className="text-stone-700 group-hover/item:text-amber-900 leading-snug font-medium">日本百名道の絶景ドライブルートと高原温泉宿</span>
              </a>
              <a href="/furusato-tax-scenic-sauna-totonoi-retreat-stay/" className="p-2.5 rounded-xl border border-stone-100 hover:border-amber-400 hover:bg-amber-50/50 transition flex items-start gap-2 group/item">
                <span className="text-amber-500 font-bold shrink-0 mt-0.5">›</span>
                <span className="text-stone-700 group-hover/item:text-amber-900 leading-snug font-medium">大自然の絶景パノラマとフィンランド式サウナで極上の「ととのい」体験！名宿</span>
              </a>
              <a href="/furusato-tax-scenic-train-torokko-railway-onsen-stay/" className="p-2.5 rounded-xl border border-stone-100 hover:border-amber-400 hover:bg-amber-50/50 transition flex items-start gap-2 group/item">
                <span className="text-amber-500 font-bold shrink-0 mt-0.5">›</span>
                <span className="text-stone-700 group-hover/item:text-amber-900 leading-snug font-medium">絶景ローカル線＆トロッコ列車めぐり温泉宿</span>
              </a>
              <a href="/furusato-tax-scenic-train-trolley-onsen-stay/" className="p-2.5 rounded-xl border border-stone-100 hover:border-amber-400 hover:bg-amber-50/50 transition flex items-start gap-2 group/item">
                <span className="text-amber-500 font-bold shrink-0 mt-0.5">›</span>
                <span className="text-stone-700 group-hover/item:text-amber-900 leading-snug font-medium">絶景観光列車をふるさと納税でお得に旅する！トロッコ列車＆ローカル線途中下…</span>
              </a>
              <a href="/furusato-tax-sea-of-clouds-sky-terrace-hotel-stay/" className="p-2.5 rounded-xl border border-stone-100 hover:border-amber-400 hover:bg-amber-50/50 transition flex items-start gap-2 group/item">
                <span className="text-amber-500 font-bold shrink-0 mt-0.5">›</span>
                <span className="text-stone-700 group-hover/item:text-amber-900 leading-snug font-medium">雲海テラス＆天空パノラマリゾート</span>
              </a>
              <a href="/furusato-tax-secluded-canyon-isolated-onsen-stay/" className="p-2.5 rounded-xl border border-stone-100 hover:border-amber-400 hover:bg-amber-50/50 transition flex items-start gap-2 group/item">
                <span className="text-amber-500 font-bold shrink-0 mt-0.5">›</span>
                <span className="text-stone-700 group-hover/item:text-amber-900 leading-snug font-medium">秘境・渓谷の一軒宿</span>
              </a>
              <a href="/furusato-tax-secret-hotspring-lamp-retreat-stay/" className="p-2.5 rounded-xl border border-stone-100 hover:border-amber-400 hover:bg-amber-50/50 transition flex items-start gap-2 group/item">
                <span className="text-amber-500 font-bold shrink-0 mt-0.5">›</span>
                <span className="text-stone-700 group-hover/item:text-amber-900 leading-snug font-medium">秘湯・ランプの宿をふるさと納税でお得に旅する！電波の届かぬ渓谷野天風呂で…</span>
              </a>
              <a href="/furusato-tax-setouchi-island-luxury-ocean-resort-stay/" className="p-2.5 rounded-xl border border-stone-100 hover:border-amber-400 hover:bg-amber-50/50 transition flex items-start gap-2 group/item">
                <span className="text-amber-500 font-bold shrink-0 mt-0.5">›</span>
                <span className="text-stone-700 group-hover/item:text-amber-900 leading-snug font-medium">穏やかな海と多島美に癒やされる瀬戸内アイランドリゾート名宿</span>
              </a>
              <a href="/furusato-tax-shinkansen-station-walk-hotspring-stay/" className="p-2.5 rounded-xl border border-stone-100 hover:border-amber-400 hover:bg-amber-50/50 transition flex items-start gap-2 group/item">
                <span className="text-amber-500 font-bold shrink-0 mt-0.5">›</span>
                <span className="text-stone-700 group-hover/item:text-amber-900 leading-snug font-medium">車なし・雪道運転不要：新幹線駅直結＆駅徒歩圏内の名湯温泉旅館ふるさと納税…</span>
              </a>
              <a href="/furusato-tax-shiobara-momijidani-autumn-stay/" className="p-2.5 rounded-xl border border-stone-100 hover:border-amber-400 hover:bg-amber-50/50 transition flex items-start gap-2 group/item">
                <span className="text-amber-500 font-bold shrink-0 mt-0.5">›</span>
                <span className="text-stone-700 group-hover/item:text-amber-900 leading-snug font-medium">塩原渓谷「もみじ谷大吊橋」360度大パノラマ紅葉＆塩原温泉郷・とちぎ和牛…</span>
              </a>
              <a href="/furusato-tax-shirahone-onsen-milky-secret-stay/" className="p-2.5 rounded-xl border border-stone-100 hover:border-amber-400 hover:bg-amber-50/50 transition flex items-start gap-2 group/item">
                <span className="text-amber-500 font-bold shrink-0 mt-0.5">›</span>
                <span className="text-stone-700 group-hover/item:text-amber-900 leading-snug font-medium">白骨温泉をふるさと納税でお得に旅する！乳白色のにごり湯秘湯＆信州牛会席！…</span>
              </a>
              <a href="/furusato-tax-shosenkyo-kofu-autumn-leaves-stay/" className="p-2.5 rounded-xl border border-stone-100 hover:border-amber-400 hover:bg-amber-50/50 transition flex items-start gap-2 group/item">
                <span className="text-amber-500 font-bold shrink-0 mt-0.5">›</span>
                <span className="text-stone-700 group-hover/item:text-amber-900 leading-snug font-medium">甲府・御岳昇仙峡の覚円峰奇岩紅葉＆仙娥滝！信玄の隠し湯・湯村温泉</span>
              </a>
              <a href="/furusato-tax-six-ancient-kilns-pottery-stay/" className="p-2.5 rounded-xl border border-stone-100 hover:border-amber-400 hover:bg-amber-50/50 transition flex items-start gap-2 group/item">
                <span className="text-amber-500 font-bold shrink-0 mt-0.5">›</span>
                <span className="text-stone-700 group-hover/item:text-amber-900 leading-snug font-medium">日本六古窯の里を巡る陶芸美と作家の器で味わう名旅館</span>
              </a>
              <a href="/furusato-tax-ski-snowboard-slope-resort-stay/" className="p-2.5 rounded-xl border border-stone-100 hover:border-amber-400 hover:bg-amber-50/50 transition flex items-start gap-2 group/item">
                <span className="text-amber-500 font-bold shrink-0 mt-0.5">›</span>
                <span className="text-stone-700 group-hover/item:text-amber-900 leading-snug font-medium">ゲレンデ直結×白銀リゾート：スキー・スノボ＆雪見露天風呂をふるさと納税で…</span>
              </a>
              <a href="/furusato-tax-sky-open-air-glamping-resort-stay/" className="p-2.5 rounded-xl border border-stone-100 hover:border-amber-400 hover:bg-amber-50/50 transition flex items-start gap-2 group/item">
                <span className="text-amber-500 font-bold shrink-0 mt-0.5">›</span>
                <span className="text-stone-700 group-hover/item:text-amber-900 leading-snug font-medium">天空の露天風呂付きグランピング＆星空ドーム</span>
              </a>
              <a href="/furusato-tax-snow-view-open-air-bath-winter-stay/" className="p-2.5 rounded-xl border border-stone-100 hover:border-amber-400 hover:bg-amber-50/50 transition flex items-start gap-2 group/item">
                <span className="text-amber-500 font-bold shrink-0 mt-0.5">›</span>
                <span className="text-stone-700 group-hover/item:text-amber-900 leading-snug font-medium">白銀の銀世界に浸る絶景雪見露天風呂＆冬の秘湯名旅館</span>
              </a>
              <a href="/furusato-tax-solo-retreat-private-onsen-stay/" className="p-2.5 rounded-xl border border-stone-100 hover:border-amber-400 hover:bg-amber-50/50 transition flex items-start gap-2 group/item">
                <span className="text-amber-500 font-bold shrink-0 mt-0.5">›</span>
                <span className="text-stone-700 group-hover/item:text-amber-900 leading-snug font-medium">おひとり様贅沢ステイ：客室露天風呂＆部屋食で心身をリセットするソロ温泉ワ…</span>
              </a>
              <a href="/furusato-tax-solo-travel-retreat-private-onsen-stay/" className="p-2.5 rounded-xl border border-stone-100 hover:border-amber-400 hover:bg-amber-50/50 transition flex items-start gap-2 group/item">
                <span className="text-amber-500 font-bold shrink-0 mt-0.5">›</span>
                <span className="text-stone-700 group-hover/item:text-amber-900 leading-snug font-medium">一人旅歓迎！誰にも気兼ねせず自分を癒やす極上おこもり温泉宿</span>
              </a>
              <a href="/furusato-tax-sotoyu-meguri-historic-onsen-town-stay/" className="p-2.5 rounded-xl border border-stone-100 hover:border-amber-400 hover:bg-amber-50/50 transition flex items-start gap-2 group/item">
                <span className="text-amber-500 font-bold shrink-0 mt-0.5">›</span>
                <span className="text-stone-700 group-hover/item:text-amber-900 leading-snug font-medium">カランコロンと下駄を鳴らす外湯めぐり＆情緒あふれる浴衣散策名門温泉宿</span>
              </a>
              <a href="/furusato-tax-sounkyo-autumn-leaves-stay/" className="p-2.5 rounded-xl border border-stone-100 hover:border-amber-400 hover:bg-amber-50/50 transition flex items-start gap-2 group/item">
                <span className="text-amber-500 font-bold shrink-0 mt-0.5">›</span>
                <span className="text-stone-700 group-hover/item:text-amber-900 leading-snug font-medium">日本一早い紅葉！大雪山・層雲峡渓谷の柱状節理＆銀河流星の滝と名湯宿</span>
              </a>
              <a href="/furusato-tax-spring-water-soba-tofu-onsen-stay/" className="p-2.5 rounded-xl border border-stone-100 hover:border-amber-400 hover:bg-amber-50/50 transition flex items-start gap-2 group/item">
                <span className="text-amber-500 font-bold shrink-0 mt-0.5">›</span>
                <span className="text-stone-700 group-hover/item:text-amber-900 leading-snug font-medium">名水百選・湧水めぐり＆名水蕎麦豆腐料理の宿</span>
              </a>
              <a href="/furusato-tax-starry-sky-astronomy-night-view-stay/" className="p-2.5 rounded-xl border border-stone-100 hover:border-amber-400 hover:bg-amber-50/50 transition flex items-start gap-2 group/item">
                <span className="text-amber-500 font-bold shrink-0 mt-0.5">›</span>
                <span className="text-stone-700 group-hover/item:text-amber-900 leading-snug font-medium">満天の星空・天体観測＆星空露天風呂リトリート極上宿</span>
              </a>
              <a href="/furusato-tax-starry-sky-astronomy-retreat-stay/" className="p-2.5 rounded-xl border border-stone-100 hover:border-amber-400 hover:bg-amber-50/50 transition flex items-start gap-2 group/item">
                <span className="text-amber-500 font-bold shrink-0 mt-0.5">›</span>
                <span className="text-stone-700 group-hover/item:text-amber-900 leading-snug font-medium">日本三大星空・天体観測リゾート</span>
              </a>
              <a href="/furusato-tax-starry-sky-open-air-bath-observatory-stay/" className="p-2.5 rounded-xl border border-stone-100 hover:border-amber-400 hover:bg-amber-50/50 transition flex items-start gap-2 group/item">
                <span className="text-amber-500 font-bold shrink-0 mt-0.5">›</span>
                <span className="text-stone-700 group-hover/item:text-amber-900 leading-snug font-medium">満天の星空露天風呂＆天体ドーム天文台リゾート</span>
              </a>
              <a href="/furusato-tax-station-walk-car-free-onsen-stay/" className="p-2.5 rounded-xl border border-stone-100 hover:border-amber-400 hover:bg-amber-50/50 transition flex items-start gap-2 group/item">
                <span className="text-amber-500 font-bold shrink-0 mt-0.5">›</span>
                <span className="text-stone-700 group-hover/item:text-amber-900 leading-snug font-medium">新幹線駅から徒歩すぐ！車なし・運転不要で行ける極上駅近温泉宿</span>
              </a>
              <a href="/furusato-tax-steam-locomotive-sl-train-view-stay/" className="p-2.5 rounded-xl border border-stone-100 hover:border-amber-400 hover:bg-amber-50/50 transition flex items-start gap-2 group/item">
                <span className="text-amber-500 font-bold shrink-0 mt-0.5">›</span>
                <span className="text-stone-700 group-hover/item:text-amber-900 leading-snug font-medium">黒煙と汽笛が旅情を揺さぶる！大井川鐵道・秩父鉄道・磐越西線のSL・蒸気機…</span>
              </a>
              <a href="/furusato-tax-strawberry-buffet-sweets-resort-hotel-stay/" className="p-2.5 rounded-xl border border-stone-100 hover:border-amber-400 hover:bg-amber-50/50 transition flex items-start gap-2 group/item">
                <span className="text-amber-500 font-bold shrink-0 mt-0.5">›</span>
                <span className="text-stone-700 group-hover/item:text-amber-900 leading-snug font-medium">甘酸っぱい贅沢！いちごスイーツビュッフェ＆高級リゾートホテルステイ</span>
              </a>
              <a href="/furusato-tax-sumatakyo-autumn-leaves-stay/" className="p-2.5 rounded-xl border border-stone-100 hover:border-amber-400 hover:bg-amber-50/50 transition flex items-start gap-2 group/item">
                <span className="text-amber-500 font-bold shrink-0 mt-0.5">›</span>
                <span className="text-stone-700 group-hover/item:text-amber-900 leading-snug font-medium">夢の吊橋のエメラルド湖面紅葉＆大井川鐵道SL列車！美肌寸又峡温泉</span>
              </a>
              <a href="/furusato-tax-sunset-ocean-magic-hour-stay/" className="p-2.5 rounded-xl border border-stone-100 hover:border-amber-400 hover:bg-amber-50/50 transition flex items-start gap-2 group/item">
                <span className="text-amber-500 font-bold shrink-0 mt-0.5">›</span>
                <span className="text-stone-700 group-hover/item:text-amber-900 leading-snug font-medium">絶景夕日・サンセット特等席の海宿</span>
              </a>
              <a href="/furusato-tax-sweets-cafe-wagashi-retro-onsen-stay/" className="p-2.5 rounded-xl border border-stone-100 hover:border-amber-400 hover:bg-amber-50/50 transition flex items-start gap-2 group/item">
                <span className="text-amber-500 font-bold shrink-0 mt-0.5">›</span>
                <span className="text-stone-700 group-hover/item:text-amber-900 leading-snug font-medium">銘菓・和カフェ＆老舗スイーツめぐり温泉宿</span>
              </a>
              <a href="/furusato-tax-takaosan-autumn-leaves-festival-stay/" className="p-2.5 rounded-xl border border-stone-100 hover:border-amber-400 hover:bg-amber-50/50 transition flex items-start gap-2 group/item">
                <span className="text-amber-500 font-bold shrink-0 mt-0.5">›</span>
                <span className="text-stone-700 group-hover/item:text-amber-900 leading-snug font-medium">都心から1時間の絶景！高尾山もみじまつり＆秋川渓谷・八王子名宿</span>
              </a>
              <a href="/furusato-tax-tamba-sasayama-autumn-gourmet-stay/" className="p-2.5 rounded-xl border border-stone-100 hover:border-amber-400 hover:bg-amber-50/50 transition flex items-start gap-2 group/item">
                <span className="text-amber-500 font-bold shrink-0 mt-0.5">›</span>
                <span className="text-stone-700 group-hover/item:text-amber-900 leading-snug font-medium">丹波篠山の秋の味覚狩り（丹波黒枝豆・丹波栗）＆丹波篠山城下町の古民家宿・…</span>
              </a>
              <a href="/furusato-tax-tanba-shinshu-autumn-chestnut-matsutake-gourmet-stay/" className="p-2.5 rounded-xl border border-stone-100 hover:border-amber-400 hover:bg-amber-50/50 transition flex items-start gap-2 group/item">
                <span className="text-amber-500 font-bold shrink-0 mt-0.5">›</span>
                <span className="text-stone-700 group-hover/item:text-amber-900 leading-snug font-medium">大粒の極上丹波栗＆芳醇な秋松茸！丹波篠山・信州小布施の秋の味覚プレミアム…</span>
              </a>
              <a href="/furusato-tax-tangible-cultural-property-architectural-ryokan-stay/" className="p-2.5 rounded-xl border border-stone-100 hover:border-amber-400 hover:bg-amber-50/50 transition flex items-start gap-2 group/item">
                <span className="text-amber-500 font-bold shrink-0 mt-0.5">›</span>
                <span className="text-stone-700 group-hover/item:text-amber-900 leading-snug font-medium">登録有形文化財・宮大工名建築旅館</span>
              </a>
              <a href="/furusato-tax-tateshina-yokoya-gorge-autumn-stay/" className="p-2.5 rounded-xl border border-stone-100 hover:border-amber-400 hover:bg-amber-50/50 transition flex items-start gap-2 group/item">
                <span className="text-amber-500 font-bold shrink-0 mt-0.5">›</span>
                <span className="text-stone-700 group-hover/item:text-amber-900 leading-snug font-medium">蓼科高原・横谷渓谷の黄金カラマツ紅葉と巨岩の滝巡り＆信州蓼科温泉郷・信州…</span>
              </a>
              <a href="/furusato-tax-tatsusawa-inawashiro-autumn-leaves-stay/" className="p-2.5 rounded-xl border border-stone-100 hover:border-amber-400 hover:bg-amber-50/50 transition flex items-start gap-2 group/item">
                <span className="text-amber-500 font-bold shrink-0 mt-0.5">›</span>
                <span className="text-stone-700 group-hover/item:text-amber-900 leading-snug font-medium">猪苗代・達沢不動滝の名瀑紅葉＆猪苗代湖！萩姫伝説の磐梯熱海温泉美肌宿</span>
              </a>
              <a href="/furusato-tax-temple-shukubo-shojin-mindfulness-stay/" className="p-2.5 rounded-xl border border-stone-100 hover:border-amber-400 hover:bg-amber-50/50 transition flex items-start gap-2 group/item">
                <span className="text-amber-500 font-bold shrink-0 mt-0.5">›</span>
                <span className="text-stone-700 group-hover/item:text-amber-900 leading-snug font-medium">古刹宿坊＆本格精進料理ステイ</span>
              </a>
              <a href="/furusato-tax-tenryukyo-hirugami-autumn-stay/" className="p-2.5 rounded-xl border border-stone-100 hover:border-amber-400 hover:bg-amber-50/50 transition flex items-start gap-2 group/item">
                <span className="text-amber-500 font-bold shrink-0 mt-0.5">›</span>
                <span className="text-stone-700 group-hover/item:text-amber-900 leading-snug font-medium">名勝「天竜峡」ライン下り渓谷紅葉＆美肌の湯「昼神温泉」・阿智村日本一の星…</span>
              </a>
              <a href="/furusato-tax-themepark-aquarium-family-hotel-stay/" className="p-2.5 rounded-xl border border-stone-100 hover:border-amber-400 hover:bg-amber-50/50 transition flex items-start gap-2 group/item">
                <span className="text-amber-500 font-bold shrink-0 mt-0.5">›</span>
                <span className="text-stone-700 group-hover/item:text-amber-900 leading-snug font-medium">水族館・テーマパーク直結ホテル</span>
              </a>
              <a href="/furusato-tax-three-coastal-pine-glamping-resort-stay/" className="p-2.5 rounded-xl border border-stone-100 hover:border-amber-400 hover:bg-amber-50/50 transition flex items-start gap-2 group/item">
                <span className="text-amber-500 font-bold shrink-0 mt-0.5">›</span>
                <span className="text-stone-700 group-hover/item:text-amber-900 leading-snug font-medium">日本三大松原・海岸グランピング宿</span>
              </a>
              <a href="/furusato-tax-three-famous-bridges-heritage-stay/" className="p-2.5 rounded-xl border border-stone-100 hover:border-amber-400 hover:bg-amber-50/50 transition flex items-start gap-2 group/item">
                <span className="text-amber-500 font-bold shrink-0 mt-0.5">›</span>
                <span className="text-stone-700 group-hover/item:text-amber-900 leading-snug font-medium">日本三名橋＆歴史遺産を望むリバーサイド名宿</span>
              </a>
              <a href="/furusato-tax-three-famous-confections-historic-town-stay/" className="p-2.5 rounded-xl border border-stone-100 hover:border-amber-400 hover:bg-amber-50/50 transition flex items-start gap-2 group/item">
                <span className="text-amber-500 font-bold shrink-0 mt-0.5">›</span>
                <span className="text-stone-700 group-hover/item:text-amber-900 leading-snug font-medium">日本三大銘菓＆城下町の伝統茶寮・老舗和菓子文化宿</span>
              </a>
              <a href="/furusato-tax-three-famous-waterfalls-healing-stay/" className="p-2.5 rounded-xl border border-stone-100 hover:border-amber-400 hover:bg-amber-50/50 transition flex items-start gap-2 group/item">
                <span className="text-amber-500 font-bold shrink-0 mt-0.5">›</span>
                <span className="text-stone-700 group-hover/item:text-amber-900 leading-snug font-medium">日本三大名瀑ヒーリング＆マイナスイオンの清流・名水と豪快な滝見温泉宿</span>
              </a>
              <a href="/furusato-tax-three-famous-waters-culinary-stay/" className="p-2.5 rounded-xl border border-stone-100 hover:border-amber-400 hover:bg-amber-50/50 transition flex items-start gap-2 group/item">
                <span className="text-amber-500 font-bold shrink-0 mt-0.5">›</span>
                <span className="text-stone-700 group-hover/item:text-amber-900 leading-snug font-medium">日本三大名水＆清冽な湧水仕込みの美食宿</span>
              </a>
              <a href="/furusato-tax-three-generation-family-luxury-stay/" className="p-2.5 rounded-xl border border-stone-100 hover:border-amber-400 hover:bg-amber-50/50 transition flex items-start gap-2 group/item">
                <span className="text-amber-500 font-bold shrink-0 mt-0.5">›</span>
                <span className="text-stone-700 group-hover/item:text-amber-900 leading-snug font-medium">3世代家族旅行×高額枠一括消化：親孝行＆孫と泊まる客室露天風呂・離れ宿厳…</span>
              </a>
              <a href="/furusato-tax-three-gorge-open-air-baths-retreat-stay/" className="p-2.5 rounded-xl border border-stone-100 hover:border-amber-400 hover:bg-amber-50/50 transition flex items-start gap-2 group/item">
                <span className="text-amber-500 font-bold shrink-0 mt-0.5">›</span>
                <span className="text-stone-700 group-hover/item:text-amber-900 leading-snug font-medium">日本三大渓谷露天風呂＆大自然パノラマ野天温泉宿</span>
              </a>
              <a href="/furusato-tax-three-great-ancient-baths-heritage-stay/" className="p-2.5 rounded-xl border border-stone-100 hover:border-amber-400 hover:bg-amber-50/50 transition flex items-start gap-2 group/item">
                <span className="text-amber-500 font-bold shrink-0 mt-0.5">›</span>
                <span className="text-stone-700 group-hover/item:text-amber-900 leading-snug font-medium">日本三古湯＆飛鳥・万葉の昔から湧き出る最古の名湯と老舗名旅館</span>
              </a>
              <a href="/furusato-tax-three-great-ancient-capitals-heritage-stay/" className="p-2.5 rounded-xl border border-stone-100 hover:border-amber-400 hover:bg-amber-50/50 transition flex items-start gap-2 group/item">
                <span className="text-amber-500 font-bold shrink-0 mt-0.5">›</span>
                <span className="text-stone-700 group-hover/item:text-amber-900 leading-snug font-medium">日本三大古都＆千年千載の雅と武家の誇り・歴史息づく町並み宿</span>
              </a>
              <a href="/furusato-tax-three-great-ancient-lakes-resort-stay/" className="p-2.5 rounded-xl border border-stone-100 hover:border-amber-400 hover:bg-amber-50/50 transition flex items-start gap-2 group/item">
                <span className="text-amber-500 font-bold shrink-0 mt-0.5">›</span>
                <span className="text-stone-700 group-hover/item:text-amber-900 leading-snug font-medium">日本三大古代湖＆数十万年の歴史美・湖畔リゾートと温泉名宿</span>
              </a>
              <a href="/furusato-tax-three-great-ancient-salt-beds-coastal-stay/" className="p-2.5 rounded-xl border border-stone-100 hover:border-amber-400 hover:bg-amber-50/50 transition flex items-start gap-2 group/item">
                <span className="text-amber-500 font-bold shrink-0 mt-0.5">›</span>
                <span className="text-stone-700 group-hover/item:text-amber-900 leading-snug font-medium">日本三大塩田跡＆揚げ浜式塩田の伝統技と日本海シーサイド温泉宿</span>
              </a>
              <a href="/furusato-tax-three-great-ancient-shrines-sacred-stay/" className="p-2.5 rounded-xl border border-stone-100 hover:border-amber-400 hover:bg-amber-50/50 transition flex items-start gap-2 group/item">
                <span className="text-amber-500 font-bold shrink-0 mt-0.5">›</span>
                <span className="text-stone-700 group-hover/item:text-amber-900 leading-snug font-medium">日本三大古社＆神話と悠久の祈り・神域に寄り添う聖地宿</span>
              </a>
              <a href="/furusato-tax-three-great-ancient-shrines-torii-pilgrimage-stay/" className="p-2.5 rounded-xl border border-stone-100 hover:border-amber-400 hover:bg-amber-50/50 transition flex items-start gap-2 group/item">
                <span className="text-amber-500 font-bold shrink-0 mt-0.5">›</span>
                <span className="text-stone-700 group-hover/item:text-amber-900 leading-snug font-medium">日本三大弁財天＆開運金運・芸能上達の聖地巡礼と水辺の名宿</span>
              </a>
              <a href="/furusato-tax-three-great-ancient-trails-historic-stay/" className="p-2.5 rounded-xl border border-stone-100 hover:border-amber-400 hover:bg-amber-50/50 transition flex items-start gap-2 group/item">
                <span className="text-amber-500 font-bold shrink-0 mt-0.5">›</span>
                <span className="text-stone-700 group-hover/item:text-amber-900 leading-snug font-medium">日本三大古道＆歴史巡礼の山林トレッキング名宿</span>
              </a>
              <a href="/furusato-tax-three-great-bamboo-craft-historic-stay/" className="p-2.5 rounded-xl border border-stone-100 hover:border-amber-400 hover:bg-amber-50/50 transition flex items-start gap-2 group/item">
                <span className="text-amber-500 font-bold shrink-0 mt-0.5">›</span>
                <span className="text-stone-700 group-hover/item:text-amber-900 leading-snug font-medium">日本三大竹細工＆しなやかな曲線美・竹林景観と風雅な数寄屋名宿</span>
              </a>
              <a href="/furusato-tax-three-great-bamboo-groves-stay/" className="p-2.5 rounded-xl border border-stone-100 hover:border-amber-400 hover:bg-amber-50/50 transition flex items-start gap-2 group/item">
                <span className="text-amber-500 font-bold shrink-0 mt-0.5">›</span>
                <span className="text-stone-700 group-hover/item:text-amber-900 leading-snug font-medium">日本三大竹林＆風にそよぐ緑の回廊・静寂の美林と風雅名宿</span>
              </a>
              <a href="/furusato-tax-three-great-bamboo-shoots-culinary-stay/" className="p-2.5 rounded-xl border border-stone-100 hover:border-amber-400 hover:bg-amber-50/50 transition flex items-start gap-2 group/item">
                <span className="text-amber-500 font-bold shrink-0 mt-0.5">›</span>
                <span className="text-stone-700 group-hover/item:text-amber-900 leading-snug font-medium">日本三大筍の里＆春の朝掘り白子筍と竹林朝霧リトリート宿</span>
              </a>
              <a href="/furusato-tax-three-great-beautiful-forests-wood-stay/" className="p-2.5 rounded-xl border border-stone-100 hover:border-amber-400 hover:bg-amber-50/50 transition flex items-start gap-2 group/item">
                <span className="text-amber-500 font-bold shrink-0 mt-0.5">›</span>
                <span className="text-stone-700 group-hover/item:text-amber-900 leading-snug font-medium">日本三大美林＆天然木アロマ温泉宿</span>
              </a>
              <a href="/furusato-tax-three-great-beautiful-ports-stay/" className="p-2.5 rounded-xl border border-stone-100 hover:border-amber-400 hover:bg-amber-50/50 transition flex items-start gap-2 group/item">
                <span className="text-amber-500 font-bold shrink-0 mt-0.5">›</span>
                <span className="text-stone-700 group-hover/item:text-amber-900 leading-snug font-medium">日本三大美港＆世界遺産富士山と夜景パノラマ・ウォーターフロント宿</span>
              </a>
              <a href="/furusato-tax-three-great-bell-towers-historic-stay/" className="p-2.5 rounded-xl border border-stone-100 hover:border-amber-400 hover:bg-amber-50/50 transition flex items-start gap-2 group/item">
                <span className="text-amber-500 font-bold shrink-0 mt-0.5">›</span>
                <span className="text-stone-700 group-hover/item:text-amber-900 leading-snug font-medium">日本三大名鐘＆心の琴線に響く梵鐘・悠久の寺町宿</span>
              </a>
              <a href="/furusato-tax-three-great-bihada-onsen-stay/" className="p-2.5 rounded-xl border border-stone-100 hover:border-amber-400 hover:bg-amber-50/50 transition flex items-start gap-2 group/item">
                <span className="text-amber-500 font-bold shrink-0 mt-0.5">›</span>
                <span className="text-stone-700 group-hover/item:text-amber-900 leading-snug font-medium">日本三大美肌の湯＆とろとろ重曹泉・美肌会席宿</span>
              </a>
              <a href="/furusato-tax-three-great-bon-dances-heritage-stay/" className="p-2.5 rounded-xl border border-stone-100 hover:border-amber-400 hover:bg-amber-50/50 transition flex items-start gap-2 group/item">
                <span className="text-amber-500 font-bold shrink-0 mt-0.5">›</span>
                <span className="text-stone-700 group-hover/item:text-amber-900 leading-snug font-medium">日本三大盆踊り＆伝統文化・城下町宿</span>
              </a>
              <a href="/furusato-tax-three-great-bridges-heritage-stay/" className="p-2.5 rounded-xl border border-stone-100 hover:border-amber-400 hover:bg-amber-50/50 transition flex items-start gap-2 group/item">
                <span className="text-amber-500 font-bold shrink-0 mt-0.5">›</span>
                <span className="text-stone-700 group-hover/item:text-amber-900 leading-snug font-medium">日本三大名橋の歴史美と城下町名門宿</span>
              </a>
              <a href="/furusato-tax-three-great-buddhas-heritage-stay/" className="p-2.5 rounded-xl border border-stone-100 hover:border-amber-400 hover:bg-amber-50/50 transition flex items-start gap-2 group/item">
                <span className="text-amber-500 font-bold shrink-0 mt-0.5">›</span>
                <span className="text-stone-700 group-hover/item:text-amber-900 leading-snug font-medium">日本三大仏＆歴史古都の門前町・国宝仏閣と伝統会席宿</span>
              </a>
              <a href="/furusato-tax-three-great-cable-cars-ropeway-stay/" className="p-2.5 rounded-xl border border-stone-100 hover:border-amber-400 hover:bg-amber-50/50 transition flex items-start gap-2 group/item">
                <span className="text-amber-500 font-bold shrink-0 mt-0.5">›</span>
                <span className="text-stone-700 group-hover/item:text-amber-900 leading-snug font-medium">日本三大山岳ロープウェイ＆雲上パノラマ・絶景空中散歩のリゾート名宿</span>
              </a>
              <a href="/furusato-tax-three-great-calderas-geopark-stay/" className="p-2.5 rounded-xl border border-stone-100 hover:border-amber-400 hover:bg-amber-50/50 transition flex items-start gap-2 group/item">
                <span className="text-amber-500 font-bold shrink-0 mt-0.5">›</span>
                <span className="text-stone-700 group-hover/item:text-amber-900 leading-snug font-medium">日本三大カルデラ＆地球の息吹・巨大火口原パノラマと名湯宿</span>
              </a>
              <a href="/furusato-tax-three-great-capes-ocean-panorama-stay/" className="p-2.5 rounded-xl border border-stone-100 hover:border-amber-400 hover:bg-amber-50/50 transition flex items-start gap-2 group/item">
                <span className="text-amber-500 font-bold shrink-0 mt-0.5">›</span>
                <span className="text-stone-700 group-hover/item:text-amber-900 leading-snug font-medium">日本三大岬＆地球の丸みを感じる断崖・絶景パノラマ海宿</span>
              </a>
              <a href="/furusato-tax-three-great-castles-historic-stay/" className="p-2.5 rounded-xl border border-stone-100 hover:border-amber-400 hover:bg-amber-50/50 transition flex items-start gap-2 group/item">
                <span className="text-amber-500 font-bold shrink-0 mt-0.5">›</span>
                <span className="text-stone-700 group-hover/item:text-amber-900 leading-snug font-medium">日本三大名城＆不落の巨城を望む城見ステイ</span>
              </a>
              <a href="/furusato-tax-three-great-caves-ice-adventure-stay/" className="p-2.5 rounded-xl border border-stone-100 hover:border-amber-400 hover:bg-amber-50/50 transition flex items-start gap-2 group/item">
                <span className="text-amber-500 font-bold shrink-0 mt-0.5">›</span>
                <span className="text-stone-700 group-hover/item:text-amber-900 leading-snug font-medium">日本三大氷穴・洞窟探検宿</span>
              </a>
              <a href="/furusato-tax-three-great-citrus-kingdoms-resort-stay/" className="p-2.5 rounded-xl border border-stone-100 hover:border-amber-400 hover:bg-amber-50/50 transition flex items-start gap-2 group/item">
                <span className="text-amber-500 font-bold shrink-0 mt-0.5">›</span>
                <span className="text-stone-700 group-hover/item:text-amber-900 leading-snug font-medium">日本三大柑橘王国＆黄金色の果樹園・海風薫る爽快リゾートと名湯宿</span>
              </a>
              <a href="/furusato-tax-three-great-clear-rivers-stay/" className="p-2.5 rounded-xl border border-stone-100 hover:border-amber-400 hover:bg-amber-50/50 transition flex items-start gap-2 group/item">
                <span className="text-amber-500 font-bold shrink-0 mt-0.5">›</span>
                <span className="text-stone-700 group-hover/item:text-amber-900 leading-snug font-medium">日本三大清流＆奇跡の透明度と川魚・名水グルメ温泉宿</span>
              </a>
              <a href="/furusato-tax-three-great-clear-stream-valleys-stay/" className="p-2.5 rounded-xl border border-stone-100 hover:border-amber-400 hover:bg-amber-50/50 transition flex items-start gap-2 group/item">
                <span className="text-amber-500 font-bold shrink-0 mt-0.5">›</span>
                <span className="text-stone-700 group-hover/item:text-amber-900 leading-snug font-medium">日本三大美林清流渓谷＆エメラルドグリーンの激流と原生林リトリート温泉宿</span>
              </a>
              <a href="/furusato-tax-three-great-coastal-sceneries-stay/" className="p-2.5 rounded-xl border border-stone-100 hover:border-amber-400 hover:bg-amber-50/50 transition flex items-start gap-2 group/item">
                <span className="text-amber-500 font-bold shrink-0 mt-0.5">›</span>
                <span className="text-stone-700 group-hover/item:text-amber-900 leading-snug font-medium">日本三大白砂青松＆海の絶景パノラマ・海岸リゾート温泉宿</span>
              </a>
              <a href="/furusato-tax-three-great-columnar-joints-gorges-stay/" className="p-2.5 rounded-xl border border-stone-100 hover:border-amber-400 hover:bg-amber-50/50 transition flex items-start gap-2 group/item">
                <span className="text-amber-500 font-bold shrink-0 mt-0.5">›</span>
                <span className="text-stone-700 group-hover/item:text-amber-900 leading-snug font-medium">日本三大柱状節理峡谷＆幾何学絶壁とエメラルド清流名湯宿</span>
              </a>
              <a href="/furusato-tax-three-great-curious-bridges-canyon-stay/" className="p-2.5 rounded-xl border border-stone-100 hover:border-amber-400 hover:bg-amber-50/50 transition flex items-start gap-2 group/item">
                <span className="text-amber-500 font-bold shrink-0 mt-0.5">›</span>
                <span className="text-stone-700 group-hover/item:text-amber-900 leading-snug font-medium">日本三奇橋＆スリル満点の名橋・渓谷宿</span>
              </a>
              <a href="/furusato-tax-three-great-curious-festivals-heritage-stay/" className="p-2.5 rounded-xl border border-stone-100 hover:border-amber-400 hover:bg-amber-50/50 transition flex items-start gap-2 group/item">
                <span className="text-amber-500 font-bold shrink-0 mt-0.5">›</span>
                <span className="text-stone-700 group-hover/item:text-amber-900 leading-snug font-medium">日本三大奇祭＆天下の熱狂カルチャー宿</span>
              </a>
              <a href="/furusato-tax-three-great-cutlery-towns-craft-stay/" className="p-2.5 rounded-xl border border-stone-100 hover:border-amber-400 hover:bg-amber-50/50 transition flex items-start gap-2 group/item">
                <span className="text-amber-500 font-bold shrink-0 mt-0.5">›</span>
                <span className="text-stone-700 group-hover/item:text-amber-900 leading-snug font-medium">日本三大刃物の里＆職人クラフト宿</span>
              </a>
              <a href="/furusato-tax-three-great-dragon-deity-shrines-sacred-stay/" className="p-2.5 rounded-xl border border-stone-100 hover:border-amber-400 hover:bg-amber-50/50 transition flex items-start gap-2 group/item">
                <span className="text-amber-500 font-bold shrink-0 mt-0.5">›</span>
                <span className="text-stone-700 group-hover/item:text-amber-900 leading-snug font-medium">日本三大龍穴＆龍神信仰の強力パワースポットと雲海・渓谷名宿</span>
              </a>
              <a href="/furusato-tax-three-great-ekiben-gourmet-stay/" className="p-2.5 rounded-xl border border-stone-100 hover:border-amber-400 hover:bg-amber-50/50 transition flex items-start gap-2 group/item">
                <span className="text-amber-500 font-bold shrink-0 mt-0.5">›</span>
                <span className="text-stone-700 group-hover/item:text-amber-900 leading-snug font-medium">日本三大駅弁＆鉄道旅情・元祖の味と極上ブランド牛・名湯宿</span>
              </a>
              <a href="/furusato-tax-three-great-famous-stones-gardens-stay/" className="p-2.5 rounded-xl border border-stone-100 hover:border-amber-400 hover:bg-amber-50/50 transition flex items-start gap-2 group/item">
                <span className="text-amber-500 font-bold shrink-0 mt-0.5">›</span>
                <span className="text-stone-700 group-hover/item:text-amber-900 leading-snug font-medium">日本三大銘石＆枯山水庭園・名湯宿</span>
              </a>
              <a href="/furusato-tax-three-great-festivals-heritage-stay/" className="p-2.5 rounded-xl border border-stone-100 hover:border-amber-400 hover:bg-amber-50/50 transition flex items-start gap-2 group/item">
                <span className="text-amber-500 font-bold shrink-0 mt-0.5">›</span>
                <span className="text-stone-700 group-hover/item:text-amber-900 leading-snug font-medium">日本三大美祭＆伝統工芸・山鉾の街の老舗旅館</span>
              </a>
              <a href="/furusato-tax-three-great-fire-festivals-passion-stay/" className="p-2.5 rounded-xl border border-stone-100 hover:border-amber-400 hover:bg-amber-50/50 transition flex items-start gap-2 group/item">
                <span className="text-amber-500 font-bold shrink-0 mt-0.5">›</span>
                <span className="text-stone-700 group-hover/item:text-amber-900 leading-snug font-medium">日本三大火祭り＆燃え盛る情熱の伝統宿</span>
              </a>
              <a href="/furusato-tax-three-great-fireworks-riverside-stay/" className="p-2.5 rounded-xl border border-stone-100 hover:border-amber-400 hover:bg-amber-50/50 transition flex items-start gap-2 group/item">
                <span className="text-amber-500 font-bold shrink-0 mt-0.5">›</span>
                <span className="text-stone-700 group-hover/item:text-amber-900 leading-snug font-medium">日本三大花火大会＆リバーサイド展望宿</span>
              </a>
              <a href="/furusato-tax-three-great-floating-islands-marshland-stay/" className="p-2.5 rounded-xl border border-stone-100 hover:border-amber-400 hover:bg-amber-50/50 transition flex items-start gap-2 group/item">
                <span className="text-amber-500 font-bold shrink-0 mt-0.5">›</span>
                <span className="text-stone-700 group-hover/item:text-amber-900 leading-snug font-medium">日本三大浮島湿原＆風に揺れる神秘の浮島と高原温泉リゾート名宿</span>
              </a>
              <a href="/furusato-tax-three-great-forests-wood-villa-stay/" className="p-2.5 rounded-xl border border-stone-100 hover:border-amber-400 hover:bg-amber-50/50 transition flex items-start gap-2 group/item">
                <span className="text-amber-500 font-bold shrink-0 mt-0.5">›</span>
                <span className="text-stone-700 group-hover/item:text-amber-900 leading-snug font-medium">日本三大美林の木漏れ日と森林セラピー・ウッドヴィラ宿</span>
              </a>
              <a href="/furusato-tax-three-great-fruit-kingdoms-auberge-stay/" className="p-2.5 rounded-xl border border-stone-100 hover:border-amber-400 hover:bg-amber-50/50 transition flex items-start gap-2 group/item">
                <span className="text-amber-500 font-bold shrink-0 mt-0.5">›</span>
                <span className="text-stone-700 group-hover/item:text-amber-900 leading-snug font-medium">日本三大フルーツ王国＆もぎたて果実の恵み・果樹園パノラマと美食リゾート</span>
              </a>
              <a href="/furusato-tax-three-great-gardens-heritage-stay/" className="p-2.5 rounded-xl border border-stone-100 hover:border-amber-400 hover:bg-amber-50/50 transition flex items-start gap-2 group/item">
                <span className="text-amber-500 font-bold shrink-0 mt-0.5">›</span>
                <span className="text-stone-700 group-hover/item:text-amber-900 leading-snug font-medium">日本三名園＆大名庭園を望む老舗旅館</span>
              </a>
              <a href="/furusato-tax-three-great-giant-sacred-trees-stay/" className="p-2.5 rounded-xl border border-stone-100 hover:border-amber-400 hover:bg-amber-50/50 transition flex items-start gap-2 group/item">
                <span className="text-amber-500 font-bold shrink-0 mt-0.5">›</span>
                <span className="text-stone-700 group-hover/item:text-amber-900 leading-snug font-medium">日本三大巨樹＆樹齢千年の神木パワースポット・森林浴名湯宿</span>
              </a>
              <a href="/furusato-tax-three-great-glass-craft-towns-stay/" className="p-2.5 rounded-xl border border-stone-100 hover:border-amber-400 hover:bg-amber-50/50 transition flex items-start gap-2 group/item">
                <span className="text-amber-500 font-bold shrink-0 mt-0.5">›</span>
                <span className="text-stone-700 group-hover/item:text-amber-900 leading-snug font-medium">日本三大ガラス工芸の町＆光の芸術・切子の輝きと風雅名宿</span>
              </a>
              <a href="/furusato-tax-three-great-gorges-boat-ride-stay/" className="p-2.5 rounded-xl border border-stone-100 hover:border-amber-400 hover:bg-amber-50/50 transition flex items-start gap-2 group/item">
                <span className="text-amber-500 font-bold shrink-0 mt-0.5">›</span>
                <span className="text-stone-700 group-hover/item:text-amber-900 leading-snug font-medium">日本三大渓谷＆爽快舟下り・清流の奇岩と水辺の温泉名宿</span>
              </a>
              <a href="/furusato-tax-three-great-gorges-canyon-onsen-stay/" className="p-2.5 rounded-xl border border-stone-100 hover:border-amber-400 hover:bg-amber-50/50 transition flex items-start gap-2 group/item">
                <span className="text-amber-500 font-bold shrink-0 mt-0.5">›</span>
                <span className="text-stone-700 group-hover/item:text-amber-900 leading-snug font-medium">日本三大峡谷＆巨岩奇勝パノラマ露天風呂宿</span>
              </a>
              <a href="/furusato-tax-three-great-hachiman-shrines-sacred-stay/" className="p-2.5 rounded-xl border border-stone-100 hover:border-amber-400 hover:bg-amber-50/50 transition flex items-start gap-2 group/item">
                <span className="text-amber-500 font-bold shrink-0 mt-0.5">›</span>
                <span className="text-stone-700 group-hover/item:text-amber-900 leading-snug font-medium">日本三大八幡宮＆厄除け開運祈願・門前町名宿</span>
              </a>
              <a href="/furusato-tax-three-great-high-mountain-passes-stay/" className="p-2.5 rounded-xl border border-stone-100 hover:border-amber-400 hover:bg-amber-50/50 transition flex items-start gap-2 group/item">
                <span className="text-amber-500 font-bold shrink-0 mt-0.5">›</span>
                <span className="text-stone-700 group-hover/item:text-amber-900 leading-snug font-medium">日本三大急坂・天空峠道＆雲海パノラマ・絶景ドライブ温泉宿</span>
              </a>
              <a href="/furusato-tax-three-great-highlands-resort-stay/" className="p-2.5 rounded-xl border border-stone-100 hover:border-amber-400 hover:bg-amber-50/50 transition flex items-start gap-2 group/item">
                <span className="text-amber-500 font-bold shrink-0 mt-0.5">›</span>
                <span className="text-stone-700 group-hover/item:text-amber-900 leading-snug font-medium">日本三大高原＆爽快マウンテンリゾート・白樺と星空の露天風呂宿</span>
              </a>
              <a href="/furusato-tax-three-great-historic-canals-stay/" className="p-2.5 rounded-xl border border-stone-100 hover:border-amber-400 hover:bg-amber-50/50 transition flex items-start gap-2 group/item">
                <span className="text-amber-500 font-bold shrink-0 mt-0.5">›</span>
                <span className="text-stone-700 group-hover/item:text-amber-900 leading-snug font-medium">日本三大運河＆水郷レトロ・白壁の蔵屋敷と舟流し情趣の名宿</span>
              </a>
              <a href="/furusato-tax-three-great-hot-spring-cure-toji-stay/" className="p-2.5 rounded-xl border border-stone-100 hover:border-amber-400 hover:bg-amber-50/50 transition flex items-start gap-2 group/item">
                <span className="text-amber-500 font-bold shrink-0 mt-0.5">›</span>
                <span className="text-stone-700 group-hover/item:text-amber-900 leading-snug font-medium">日本三大湯治場＆名湯治リトリート・本格効能温泉と逗留宿</span>
              </a>
              <a href="/furusato-tax-three-great-hotsprings-luxury-villas-stay/" className="p-2.5 rounded-xl border border-stone-100 hover:border-amber-400 hover:bg-amber-50/50 transition flex items-start gap-2 group/item">
                <span className="text-amber-500 font-bold shrink-0 mt-0.5">›</span>
                <span className="text-stone-700 group-hover/item:text-amber-900 leading-snug font-medium">日本三大名湯の別邸＆極上離れ・客室露天風呂とおこもり贅沢宿</span>
              </a>
              <a href="/furusato-tax-three-great-illuminations-stay/" className="p-2.5 rounded-xl border border-stone-100 hover:border-amber-400 hover:bg-amber-50/50 transition flex items-start gap-2 group/item">
                <span className="text-amber-500 font-bold shrink-0 mt-0.5">›</span>
                <span className="text-stone-700 group-hover/item:text-amber-900 leading-snug font-medium">日本三大イルミネーション＆光の祭典・ファンタジーリゾートホテル宿</span>
              </a>
              <a href="/furusato-tax-three-great-inari-shrines-stay/" className="p-2.5 rounded-xl border border-stone-100 hover:border-amber-400 hover:bg-amber-50/50 transition flex items-start gap-2 group/item">
                <span className="text-amber-500 font-bold shrink-0 mt-0.5">›</span>
                <span className="text-stone-700 group-hover/item:text-amber-900 leading-snug font-medium">日本三大稲荷＆千本鳥居・商売繁盛開運祈願と門前町グルメ宿</span>
              </a>
              <a href="/furusato-tax-three-great-kannon-temples-stay/" className="p-2.5 rounded-xl border border-stone-100 hover:border-amber-400 hover:bg-amber-50/50 transition flex items-start gap-2 group/item">
                <span className="text-amber-500 font-bold shrink-0 mt-0.5">›</span>
                <span className="text-stone-700 group-hover/item:text-amber-900 leading-snug font-medium">日本三大観音＆諸願成就の霊場・下町風情と湖畔の祈り宿</span>
              </a>
              <a href="/furusato-tax-three-great-karsts-highland-drive-stay/" className="p-2.5 rounded-xl border border-stone-100 hover:border-amber-400 hover:bg-amber-50/50 transition flex items-start gap-2 group/item">
                <span className="text-amber-500 font-bold shrink-0 mt-0.5">›</span>
                <span className="text-stone-700 group-hover/item:text-amber-900 leading-snug font-medium">日本三大カルスト台地＆絶景スカイドライブ宿</span>
              </a>
              <a href="/furusato-tax-three-great-lacquer-craft-historic-inns-stay/" className="p-2.5 rounded-xl border border-stone-100 hover:border-amber-400 hover:bg-amber-50/50 transition flex items-start gap-2 group/item">
                <span className="text-amber-500 font-bold shrink-0 mt-0.5">›</span>
                <span className="text-stone-700 group-hover/item:text-amber-900 leading-snug font-medium">日本三大漆器＆漆黒と金蒔絵の雅・作家の器で味わう名旅館宿</span>
              </a>
              <a href="/furusato-tax-three-great-lacquer-tree-forests-stay/" className="p-2.5 rounded-xl border border-stone-100 hover:border-amber-400 hover:bg-amber-50/50 transition flex items-start gap-2 group/item">
                <span className="text-amber-500 font-bold shrink-0 mt-0.5">›</span>
                <span className="text-stone-700 group-hover/item:text-amber-900 leading-snug font-medium">日本三大漆原木美林＆うるしの森トレッキングと漆器ギャラリー名旅館</span>
              </a>
              <a href="/furusato-tax-three-great-lacquerwares-stay/" className="p-2.5 rounded-xl border border-stone-100 hover:border-amber-400 hover:bg-amber-50/50 transition flex items-start gap-2 group/item">
                <span className="text-amber-500 font-bold shrink-0 mt-0.5">›</span>
                <span className="text-stone-700 group-hover/item:text-amber-900 leading-snug font-medium">日本三大漆器＆匠の塗りと会席料理・伝統工芸名旅館宿</span>
              </a>
              <a href="/furusato-tax-three-great-limestone-caves-mystery-stay/" className="p-2.5 rounded-xl border border-stone-100 hover:border-amber-400 hover:bg-amber-50/50 transition flex items-start gap-2 group/item">
                <span className="text-amber-500 font-bold shrink-0 mt-0.5">›</span>
                <span className="text-stone-700 group-hover/item:text-amber-900 leading-snug font-medium">日本三大鍾乳洞＆神秘の地底美宿</span>
              </a>
              <a href="/furusato-tax-three-great-medicinal-springs-healing-stay/" className="p-2.5 rounded-xl border border-stone-100 hover:border-amber-400 hover:bg-amber-50/50 transition flex items-start gap-2 group/item">
                <span className="text-amber-500 font-bold shrink-0 mt-0.5">›</span>
                <span className="text-stone-700 group-hover/item:text-amber-900 leading-snug font-medium">日本三大薬湯＆濃厚生薬湯治宿</span>
              </a>
              <a href="/furusato-tax-three-great-miso-capitals-gastronomy-stay/" className="p-2.5 rounded-xl border border-stone-100 hover:border-amber-400 hover:bg-amber-50/50 transition flex items-start gap-2 group/item">
                <span className="text-amber-500 font-bold shrink-0 mt-0.5">›</span>
                <span className="text-stone-700 group-hover/item:text-amber-900 leading-snug font-medium">日本三大味噌の郷＆百花繚乱の郷土発酵美・老舗蔵と郷土鍋の名湯宿</span>
              </a>
              <a href="/furusato-tax-three-great-morning-markets-seafood-stay/" className="p-2.5 rounded-xl border border-stone-100 hover:border-amber-400 hover:bg-amber-50/50 transition flex items-start gap-2 group/item">
                <span className="text-amber-500 font-bold shrink-0 mt-0.5">›</span>
                <span className="text-stone-700 group-hover/item:text-amber-900 leading-snug font-medium">日本三大朝市＆獲れたて海鮮・朝ごはん宿</span>
              </a>
              <a href="/furusato-tax-three-great-mountain-castles-history-stay/" className="p-2.5 rounded-xl border border-stone-100 hover:border-amber-400 hover:bg-amber-50/50 transition flex items-start gap-2 group/item">
                <span className="text-amber-500 font-bold shrink-0 mt-0.5">›</span>
                <span className="text-stone-700 group-hover/item:text-amber-900 leading-snug font-medium">日本三大山城・天空の城の雲海と歴史浪漫宿</span>
              </a>
              <a href="/furusato-tax-three-great-night-cherry-blossoms-stay/" className="p-2.5 rounded-xl border border-stone-100 hover:border-amber-400 hover:bg-amber-50/50 transition flex items-start gap-2 group/item">
                <span className="text-amber-500 font-bold shrink-0 mt-0.5">›</span>
                <span className="text-stone-700 group-hover/item:text-amber-900 leading-snug font-medium">日本三大夜桜の名所と春の宵を彩る名門ホテル</span>
              </a>
              <a href="/furusato-tax-three-great-night-views-romantic-stay/" className="p-2.5 rounded-xl border border-stone-100 hover:border-amber-400 hover:bg-amber-50/50 transition flex items-start gap-2 group/item">
                <span className="text-amber-500 font-bold shrink-0 mt-0.5">›</span>
                <span className="text-stone-700 group-hover/item:text-amber-900 leading-snug font-medium">日本三大夜景＆煌めく光の海・100万ドルのパノラマ名宿</span>
              </a>
              <a href="/furusato-tax-three-great-pagodas-heritage-stay/" className="p-2.5 rounded-xl border border-stone-100 hover:border-amber-400 hover:bg-amber-50/50 transition flex items-start gap-2 group/item">
                <span className="text-amber-500 font-bold shrink-0 mt-0.5">›</span>
                <span className="text-stone-700 group-hover/item:text-amber-900 leading-snug font-medium">日本三大五重塔＆天を衝く木造美・国宝の塔と古都・門前名宿</span>
              </a>
              <a href="/furusato-tax-three-great-pagodas-scenic-stay/" className="p-2.5 rounded-xl border border-stone-100 hover:border-amber-400 hover:bg-amber-50/50 transition flex items-start gap-2 group/item">
                <span className="text-amber-500 font-bold shrink-0 mt-0.5">›</span>
                <span className="text-stone-700 group-hover/item:text-amber-900 leading-snug font-medium">日本三大名塔＆国宝五重塔の木造美と悠久の古都歴史宿</span>
              </a>
              <a href="/furusato-tax-three-great-pine-groves-stay/" className="p-2.5 rounded-xl border border-stone-100 hover:border-amber-400 hover:bg-amber-50/50 transition flex items-start gap-2 group/item">
                <span className="text-amber-500 font-bold shrink-0 mt-0.5">›</span>
                <span className="text-stone-700 group-hover/item:text-amber-900 leading-snug font-medium">日本三大松原＆白砂青松ドライブ・絶景シーサイドオーシャンビュー温泉宿</span>
              </a>
              <a href="/furusato-tax-three-great-post-towns-nakasendo-stay/" className="p-2.5 rounded-xl border border-stone-100 hover:border-amber-400 hover:bg-amber-50/50 transition flex items-start gap-2 group/item">
                <span className="text-amber-500 font-bold shrink-0 mt-0.5">›</span>
                <span className="text-stone-700 group-hover/item:text-amber-900 leading-snug font-medium">日本三大宿場町＆木曽路の出桁造り・江戸の面影残す街道名宿</span>
              </a>
              <a href="/furusato-tax-three-great-pottery-festivals-stay/" className="p-2.5 rounded-xl border border-stone-100 hover:border-amber-400 hover:bg-amber-50/50 transition flex items-start gap-2 group/item">
                <span className="text-amber-500 font-bold shrink-0 mt-0.5">›</span>
                <span className="text-stone-700 group-hover/item:text-amber-900 leading-snug font-medium">日本三大陶器まつり＆名窯の里・器と美食を愛でる工芸温泉宿</span>
              </a>
              <a href="/furusato-tax-three-great-pottery-towns-gourmet-stay/" className="p-2.5 rounded-xl border border-stone-100 hover:border-amber-400 hover:bg-amber-50/50 transition flex items-start gap-2 group/item">
                <span className="text-amber-500 font-bold shrink-0 mt-0.5">›</span>
                <span className="text-stone-700 group-hover/item:text-amber-900 leading-snug font-medium">日本三大陶磁器の里＆窯元めぐり・器と美食を愉しむ温泉宿</span>
              </a>
              <a href="/furusato-tax-three-great-primeval-forests-nature-stay/" className="p-2.5 rounded-xl border border-stone-100 hover:border-amber-400 hover:bg-amber-50/50 transition flex items-start gap-2 group/item">
                <span className="text-amber-500 font-bold shrink-0 mt-0.5">›</span>
                <span className="text-stone-700 group-hover/item:text-amber-900 leading-snug font-medium">日本三大原生林＆世界遺産ネイチャーリゾート</span>
              </a>
              <a href="/furusato-tax-three-great-ramen-capitals-stay/" className="p-2.5 rounded-xl border border-stone-100 hover:border-amber-400 hover:bg-amber-50/50 transition flex items-start gap-2 group/item">
                <span className="text-amber-500 font-bold shrink-0 mt-0.5">›</span>
                <span className="text-stone-700 group-hover/item:text-amber-900 leading-snug font-medium">日本三大ラーメン＆ご当地麺文化・名湯と屋台街の美食宿</span>
              </a>
              <a href="/furusato-tax-three-great-rapid-rivers-stay/" className="p-2.5 rounded-xl border border-stone-100 hover:border-amber-400 hover:bg-amber-50/50 transition flex items-start gap-2 group/item">
                <span className="text-amber-500 font-bold shrink-0 mt-0.5">›</span>
                <span className="text-stone-700 group-hover/item:text-amber-900 leading-snug font-medium">日本三大急流＆爽快川下り舟と清流鮎グルメ宿</span>
              </a>
              <a href="/furusato-tax-three-great-rapid-tidal-currents-stay/" className="p-2.5 rounded-xl border border-stone-100 hover:border-amber-400 hover:bg-amber-50/50 transition flex items-start gap-2 group/item">
                <span className="text-amber-500 font-bold shrink-0 mt-0.5">›</span>
                <span className="text-stone-700 group-hover/item:text-amber-900 leading-snug font-medium">日本三大急潮＆激流うず潮パノラマ・鳴門鯛と関門ふぐ美食宿</span>
              </a>
              <a href="/furusato-tax-three-great-rapids-river-boat-stay/" className="p-2.5 rounded-xl border border-stone-100 hover:border-amber-400 hover:bg-amber-50/50 transition flex items-start gap-2 group/item">
                <span className="text-amber-500 font-bold shrink-0 mt-0.5">›</span>
                <span className="text-stone-700 group-hover/item:text-amber-900 leading-snug font-medium">日本三大急流＆舟下り・リバーサイド宿</span>
              </a>
              <a href="/furusato-tax-three-great-rivers-riverside-stay/" className="p-2.5 rounded-xl border border-stone-100 hover:border-amber-400 hover:bg-amber-50/50 transition flex items-start gap-2 group/item">
                <span className="text-amber-500 font-bold shrink-0 mt-0.5">›</span>
                <span className="text-stone-700 group-hover/item:text-amber-900 leading-snug font-medium">日本三大河川の雄大な流れを望むリバーサイド名湯宿</span>
              </a>
              <a href="/furusato-tax-three-great-roof-tile-towns-stay/" className="p-2.5 rounded-xl border border-stone-100 hover:border-amber-400 hover:bg-amber-50/50 transition flex items-start gap-2 group/item">
                <span className="text-amber-500 font-bold shrink-0 mt-0.5">›</span>
                <span className="text-stone-700 group-hover/item:text-amber-900 leading-snug font-medium">日本三大瓦の町＆美しいいぶし銀の街並み・赤瓦景観と名湯美食宿</span>
              </a>
              <a href="/furusato-tax-three-great-sake-brewery-towns-auberge-stay/" className="p-2.5 rounded-xl border border-stone-100 hover:border-amber-400 hover:bg-amber-50/50 transition flex items-start gap-2 group/item">
                <span className="text-amber-500 font-bold shrink-0 mt-0.5">›</span>
                <span className="text-stone-700 group-hover/item:text-amber-900 leading-snug font-medium">日本三大酒蔵通り＆白壁土蔵の町並み散策と発酵美食オーベルジュ宿</span>
              </a>
              <a href="/furusato-tax-three-great-sake-capitals-brewery-stay/" className="p-2.5 rounded-xl border border-stone-100 hover:border-amber-400 hover:bg-amber-50/50 transition flex items-start gap-2 group/item">
                <span className="text-amber-500 font-bold shrink-0 mt-0.5">›</span>
                <span className="text-stone-700 group-hover/item:text-amber-900 leading-snug font-medium">日本三大酒どころ＆酒蔵ツーリズム宿</span>
              </a>
              <a href="/furusato-tax-three-great-sake-vessels-pottery-stay/" className="p-2.5 rounded-xl border border-stone-100 hover:border-amber-400 hover:bg-amber-50/50 transition flex items-start gap-2 group/item">
                <span className="text-amber-500 font-bold shrink-0 mt-0.5">›</span>
                <span className="text-stone-700 group-hover/item:text-amber-900 leading-snug font-medium">日本三大酒器＆銘酒を引き立てる名陶の里・窯元巡りと美食名宿</span>
              </a>
              <a href="/furusato-tax-three-great-scenic-coasts-stay/" className="p-2.5 rounded-xl border border-stone-100 hover:border-amber-400 hover:bg-amber-50/50 transition flex items-start gap-2 group/item">
                <span className="text-amber-500 font-bold shrink-0 mt-0.5">›</span>
                <span className="text-stone-700 group-hover/item:text-amber-900 leading-snug font-medium">日本三大名勝海岸＆奇岩断崖パノラマ・白砂青松の絶景オーシャンビュー宿</span>
              </a>
              <a href="/furusato-tax-three-great-scenic-passes-panorama-stay/" className="p-2.5 rounded-xl border border-stone-100 hover:border-amber-400 hover:bg-amber-50/50 transition flex items-start gap-2 group/item">
                <span className="text-amber-500 font-bold shrink-0 mt-0.5">›</span>
                <span className="text-stone-700 group-hover/item:text-amber-900 leading-snug font-medium">日本三大峠＆雲海パノラマ・歴史街道の難所と高原温泉宿</span>
              </a>
              <a href="/furusato-tax-three-great-sea-caves-mystery-stay/" className="p-2.5 rounded-xl border border-stone-100 hover:border-amber-400 hover:bg-amber-50/50 transition flex items-start gap-2 group/item">
                <span className="text-amber-500 font-bold shrink-0 mt-0.5">›</span>
                <span className="text-stone-700 group-hover/item:text-amber-900 leading-snug font-medium">日本三大海食洞＆波濤が穿った奇跡の洞門・神秘の青の洞窟と絶景海宿</span>
              </a>
              <a href="/furusato-tax-three-great-secret-hotsprings-stay/" className="p-2.5 rounded-xl border border-stone-100 hover:border-amber-400 hover:bg-amber-50/50 transition flex items-start gap-2 group/item">
                <span className="text-amber-500 font-bold shrink-0 mt-0.5">›</span>
                <span className="text-stone-700 group-hover/item:text-amber-900 leading-snug font-medium">日本三大秘湯＆原生林の一軒宿・ケーブルカー露天風呂</span>
              </a>
              <a href="/furusato-tax-three-great-shoyu-capitals-brewery-stay/" className="p-2.5 rounded-xl border border-stone-100 hover:border-amber-400 hover:bg-amber-50/50 transition flex items-start gap-2 group/item">
                <span className="text-amber-500 font-bold shrink-0 mt-0.5">›</span>
                <span className="text-stone-700 group-hover/item:text-amber-900 leading-snug font-medium">日本三大醤油の醸造地＆木桶仕込みの芳香・白壁の蔵元巡りと発酵美名宿</span>
              </a>
              <a href="/furusato-tax-three-great-soba-noodles-stay/" className="p-2.5 rounded-xl border border-stone-100 hover:border-amber-400 hover:bg-amber-50/50 transition flex items-start gap-2 group/item">
                <span className="text-amber-500 font-bold shrink-0 mt-0.5">›</span>
                <span className="text-stone-700 group-hover/item:text-amber-900 leading-snug font-medium">日本三大そば＆打ち立て蕎麦の芳香・名水と門前宿</span>
              </a>
              <a href="/furusato-tax-three-great-somen-noodles-stay/" className="p-2.5 rounded-xl border border-stone-100 hover:border-amber-400 hover:bg-amber-50/50 transition flex items-start gap-2 group/item">
                <span className="text-amber-500 font-bold shrink-0 mt-0.5">›</span>
                <span className="text-stone-700 group-hover/item:text-amber-900 leading-snug font-medium">日本三大そうめん＆手延べ極細麺の伝統技・名水と古都の湯宿</span>
              </a>
              <a href="/furusato-tax-three-great-spring-waters-stay/" className="p-2.5 rounded-xl border border-stone-100 hover:border-amber-400 hover:bg-amber-50/50 transition flex items-start gap-2 group/item">
                <span className="text-amber-500 font-bold shrink-0 mt-0.5">›</span>
                <span className="text-stone-700 group-hover/item:text-amber-900 leading-snug font-medium">日本三大名水・湧水水源地＆清流酒蔵グルメ・名水露天風呂宿</span>
              </a>
              <a href="/furusato-tax-three-great-stalactite-caves-stay/" className="p-2.5 rounded-xl border border-stone-100 hover:border-amber-400 hover:bg-amber-50/50 transition flex items-start gap-2 group/item">
                <span className="text-amber-500 font-bold shrink-0 mt-0.5">›</span>
                <span className="text-stone-700 group-hover/item:text-amber-900 leading-snug font-medium">日本三大鍾乳石洞窟＆無数の石筍が創る地底宮殿・ジオアドベンチャー名湯宿</span>
              </a>
              <a href="/furusato-tax-three-great-strange-festivals-stay/" className="p-2.5 rounded-xl border border-stone-100 hover:border-amber-400 hover:bg-amber-50/50 transition flex items-start gap-2 group/item">
                <span className="text-amber-500 font-bold shrink-0 mt-0.5">›</span>
                <span className="text-stone-700 group-hover/item:text-amber-900 leading-snug font-medium">日本三大奇祭＆天下の奇祭・熱狂の伝統文化と歴史名宿</span>
              </a>
              <a href="/furusato-tax-three-great-strange-sceneries-geopark-stay/" className="p-2.5 rounded-xl border border-stone-100 hover:border-amber-400 hover:bg-amber-50/50 transition flex items-start gap-2 group/item">
                <span className="text-amber-500 font-bold shrink-0 mt-0.5">›</span>
                <span className="text-stone-700 group-hover/item:text-amber-900 leading-snug font-medium">日本三大奇景＆奇岩怪石ジオパーク・絶景パノラマ温泉宿</span>
              </a>
              <a href="/furusato-tax-three-great-submerged-karst-springs-stay/" className="p-2.5 rounded-xl border border-stone-100 hover:border-amber-400 hover:bg-amber-50/50 transition flex items-start gap-2 group/item">
                <span className="text-amber-500 font-bold shrink-0 mt-0.5">›</span>
                <span className="text-stone-700 group-hover/item:text-amber-900 leading-snug font-medium">日本三大湧水群＆エメラルドの清冽な湧泉池と避暑リゾート名宿</span>
              </a>
              <a href="/furusato-tax-three-great-subterranean-waterfalls-caves-stay/" className="p-2.5 rounded-xl border border-stone-100 hover:border-amber-400 hover:bg-amber-50/50 transition flex items-start gap-2 group/item">
                <span className="text-amber-500 font-bold shrink-0 mt-0.5">›</span>
                <span className="text-stone-700 group-hover/item:text-amber-900 leading-snug font-medium">日本三大地底滝鍾乳洞＆地底アドベンチャー宿</span>
              </a>
              <a href="/furusato-tax-three-great-sumo-heritage-onsen-stay/" className="p-2.5 rounded-xl border border-stone-100 hover:border-amber-400 hover:bg-amber-50/50 transition flex items-start gap-2 group/item">
                <span className="text-amber-500 font-bold shrink-0 mt-0.5">›</span>
                <span className="text-stone-700 group-hover/item:text-amber-900 leading-snug font-medium">日本三大相撲辻＆国技の歴史とちゃんこ鍋美食・伝統名門宿</span>
              </a>
              <a href="/furusato-tax-three-great-tanabata-festivals-stay/" className="p-2.5 rounded-xl border border-stone-100 hover:border-amber-400 hover:bg-amber-50/50 transition flex items-start gap-2 group/item">
                <span className="text-amber-500 font-bold shrink-0 mt-0.5">›</span>
                <span className="text-stone-700 group-hover/item:text-amber-900 leading-snug font-medium">日本三大七夕まつり＆星空短冊散策宿</span>
              </a>
              <a href="/furusato-tax-three-great-tea-ceremony-cities-stay/" className="p-2.5 rounded-xl border border-stone-100 hover:border-amber-400 hover:bg-amber-50/50 transition flex items-start gap-2 group/item">
                <span className="text-amber-500 font-bold shrink-0 mt-0.5">›</span>
                <span className="text-stone-700 group-hover/item:text-amber-900 leading-snug font-medium">日本三大茶道文化都市＆茶室庭園と抹茶・上生菓子を愛でる数寄屋名宿</span>
              </a>
              <a href="/furusato-tax-three-great-tea-plantations-stay/" className="p-2.5 rounded-xl border border-stone-100 hover:border-amber-400 hover:bg-amber-50/50 transition flex items-start gap-2 group/item">
                <span className="text-amber-500 font-bold shrink-0 mt-0.5">›</span>
                <span className="text-stone-700 group-hover/item:text-amber-900 leading-snug font-medium">日本三大茶園＆天空の緑の絨毯・茶畑パノラマと最高峰の抹茶文化・茶香宿</span>
              </a>
              <a href="/furusato-tax-three-great-tenmangu-shrines-academic-stay/" className="p-2.5 rounded-xl border border-stone-100 hover:border-amber-400 hover:bg-amber-50/50 transition flex items-start gap-2 group/item">
                <span className="text-amber-500 font-bold shrink-0 mt-0.5">›</span>
                <span className="text-stone-700 group-hover/item:text-amber-900 leading-snug font-medium">日本三大天満宮＆学問の神様・合格祈願と梅香る門前町宿</span>
              </a>
              <a href="/furusato-tax-three-great-terraced-rice-fields-stay/" className="p-2.5 rounded-xl border border-stone-100 hover:border-amber-400 hover:bg-amber-50/50 transition flex items-start gap-2 group/item">
                <span className="text-amber-500 font-bold shrink-0 mt-0.5">›</span>
                <span className="text-stone-700 group-hover/item:text-amber-900 leading-snug font-medium">日本三大美田・棚田百選＆水鏡と黄金色の日本の原風景・農村リトリート宿</span>
              </a>
              <a href="/furusato-tax-three-great-tidal-flats-nature-stay/" className="p-2.5 rounded-xl border border-stone-100 hover:border-amber-400 hover:bg-amber-50/50 transition flex items-start gap-2 group/item">
                <span className="text-amber-500 font-bold shrink-0 mt-0.5">›</span>
                <span className="text-stone-700 group-hover/item:text-amber-900 leading-snug font-medium">日本三大干潟＆野鳥と海の満ち引きパノラマ・絶景海鮮シーサイド宿</span>
              </a>
              <a href="/furusato-tax-three-great-torii-gates-sacred-stay/" className="p-2.5 rounded-xl border border-stone-100 hover:border-amber-400 hover:bg-amber-50/50 transition flex items-start gap-2 group/item">
                <span className="text-amber-500 font-bold shrink-0 mt-0.5">›</span>
                <span className="text-stone-700 group-hover/item:text-amber-900 leading-snug font-medium">日本三大鳥居＆聖地パワースポット宿</span>
              </a>
              <a href="/furusato-tax-three-great-traditional-townscapes-stay/" className="p-2.5 rounded-xl border border-stone-100 hover:border-amber-400 hover:bg-amber-50/50 transition flex items-start gap-2 group/item">
                <span className="text-amber-500 font-bold shrink-0 mt-0.5">›</span>
                <span className="text-stone-700 group-hover/item:text-amber-900 leading-snug font-medium">日本三大伝統的町並み＆小江戸・白壁土蔵の重伝建と歴史情緒宿</span>
              </a>
              <a href="/furusato-tax-three-great-train-views-scenic-stay/" className="p-2.5 rounded-xl border border-stone-100 hover:border-amber-400 hover:bg-amber-50/50 transition flex items-start gap-2 group/item">
                <span className="text-amber-500 font-bold shrink-0 mt-0.5">›</span>
                <span className="text-stone-700 group-hover/item:text-amber-900 leading-snug font-medium">日本三大車窓を望む絶景鉄道旅と名湯リゾート宿</span>
              </a>
              <a href="/furusato-tax-three-great-train-window-views-stay/" className="p-2.5 rounded-xl border border-stone-100 hover:border-amber-400 hover:bg-amber-50/50 transition flex items-start gap-2 group/item">
                <span className="text-amber-500 font-bold shrink-0 mt-0.5">›</span>
                <span className="text-stone-700 group-hover/item:text-amber-900 leading-snug font-medium">日本三大車窓＆絶景スイッチバック・高原パノラマ温泉宿</span>
              </a>
              <a href="/furusato-tax-three-great-udons-gourmet-stay/" className="p-2.5 rounded-xl border border-stone-100 hover:border-amber-400 hover:bg-amber-50/50 transition flex items-start gap-2 group/item">
                <span className="text-amber-500 font-bold shrink-0 mt-0.5">›</span>
                <span className="text-stone-700 group-hover/item:text-amber-900 leading-snug font-medium">日本三大うどん＆名水と小麦の麺道・ご当地名湯宿</span>
              </a>
              <a href="/furusato-tax-three-great-unusual-bridges-stay/" className="p-2.5 rounded-xl border border-stone-100 hover:border-amber-400 hover:bg-amber-50/50 transition flex items-start gap-2 group/item">
                <span className="text-amber-500 font-bold shrink-0 mt-0.5">›</span>
                <span className="text-stone-700 group-hover/item:text-amber-900 leading-snug font-medium">日本三大奇橋＆木造アーチ・断崖渓谷の刎橋と名湯宿</span>
              </a>
              <a href="/furusato-tax-three-great-valleys-riverside-stay/" className="p-2.5 rounded-xl border border-stone-100 hover:border-amber-400 hover:bg-amber-50/50 transition flex items-start gap-2 group/item">
                <span className="text-amber-500 font-bold shrink-0 mt-0.5">›</span>
                <span className="text-stone-700 group-hover/item:text-amber-900 leading-snug font-medium">日本三大渓流の清澄を愛でる渓谷美露天風呂宿</span>
              </a>
              <a href="/furusato-tax-three-great-wagashi-tea-culture-stay/" className="p-2.5 rounded-xl border border-stone-100 hover:border-amber-400 hover:bg-amber-50/50 transition flex items-start gap-2 group/item">
                <span className="text-amber-500 font-bold shrink-0 mt-0.5">›</span>
                <span className="text-stone-700 group-hover/item:text-amber-900 leading-snug font-medium">日本三大銘菓＆歴史茶の湯・老舗和菓子めぐり風雅宿</span>
              </a>
              <a href="/furusato-tax-three-great-wagyu-beef-gourmet-stay/" className="p-2.5 rounded-xl border border-stone-100 hover:border-amber-400 hover:bg-amber-50/50 transition flex items-start gap-2 group/item">
                <span className="text-amber-500 font-bold shrink-0 mt-0.5">›</span>
                <span className="text-stone-700 group-hover/item:text-amber-900 leading-snug font-medium">日本三大和牛＆最高峰霜降り肉会席・本場美食宿</span>
              </a>
              <a href="/furusato-tax-three-great-washi-craft-heritage-stay/" className="p-2.5 rounded-xl border border-stone-100 hover:border-amber-400 hover:bg-amber-50/50 transition flex items-start gap-2 group/item">
                <span className="text-amber-500 font-bold shrink-0 mt-0.5">›</span>
                <span className="text-stone-700 group-hover/item:text-amber-900 leading-snug font-medium">日本三大和紙の里＆工芸温泉宿</span>
              </a>
              <a href="/furusato-tax-three-great-washi-papers-stay/" className="p-2.5 rounded-xl border border-stone-100 hover:border-amber-400 hover:bg-amber-50/50 transition flex items-start gap-2 group/item">
                <span className="text-amber-500 font-bold shrink-0 mt-0.5">›</span>
                <span className="text-stone-700 group-hover/item:text-amber-900 leading-snug font-medium">日本三大和紙＆清流の里の手漉き体験・紙漉き文化の湯宿</span>
              </a>
              <a href="/furusato-tax-three-great-water-castles-seaside-stay/" className="p-2.5 rounded-xl border border-stone-100 hover:border-amber-400 hover:bg-amber-50/50 transition flex items-start gap-2 group/item">
                <span className="text-amber-500 font-bold shrink-0 mt-0.5">›</span>
                <span className="text-stone-700 group-hover/item:text-amber-900 leading-snug font-medium">日本三大水城＆海に浮かぶ名城展望・瀬戸内海鮮名宿</span>
              </a>
              <a href="/furusato-tax-three-great-water-towns-canal-stay/" className="p-2.5 rounded-xl border border-stone-100 hover:border-amber-400 hover:bg-amber-50/50 transition flex items-start gap-2 group/item">
                <span className="text-amber-500 font-bold shrink-0 mt-0.5">›</span>
                <span className="text-stone-700 group-hover/item:text-amber-900 leading-snug font-medium">日本三大水郷の情緒あふれる川下りと水辺の名旅館</span>
              </a>
              <a href="/furusato-tax-three-great-water-towns-riverside-stay/" className="p-2.5 rounded-xl border border-stone-100 hover:border-amber-400 hover:bg-amber-50/50 transition flex items-start gap-2 group/item">
                <span className="text-amber-500 font-bold shrink-0 mt-0.5">›</span>
                <span className="text-stone-700 group-hover/item:text-amber-900 leading-snug font-medium">日本三大水郷＆川下り舟舟遊び・水上情景リバーサイド宿</span>
              </a>
              <a href="/furusato-tax-three-great-waterfalls-onsen-stay/" className="p-2.5 rounded-xl border border-stone-100 hover:border-amber-400 hover:bg-amber-50/50 transition flex items-start gap-2 group/item">
                <span className="text-amber-500 font-bold shrink-0 mt-0.5">›</span>
                <span className="text-stone-700 group-hover/item:text-amber-900 leading-snug font-medium">日本三名瀑＆ダイナミック滝見露天風呂宿</span>
              </a>
              <a href="/furusato-tax-three-great-wonders-rock-scenery-stay/" className="p-2.5 rounded-xl border border-stone-100 hover:border-amber-400 hover:bg-amber-50/50 transition flex items-start gap-2 group/item">
                <span className="text-amber-500 font-bold shrink-0 mt-0.5">›</span>
                <span className="text-stone-700 group-hover/item:text-amber-900 leading-snug font-medium">日本三大奇勝＆巨岩奇峰パノラマ・大自然の彫刻美を愛でる宿</span>
              </a>
              <a href="/furusato-tax-three-great-zen-rock-gardens-stay/" className="p-2.5 rounded-xl border border-stone-100 hover:border-amber-400 hover:bg-amber-50/50 transition flex items-start gap-2 group/item">
                <span className="text-amber-500 font-bold shrink-0 mt-0.5">›</span>
                <span className="text-stone-700 group-hover/item:text-amber-900 leading-snug font-medium">日本三大枯山水庭園＆白砂青松の禅の宇宙と瞑想リトリート名宿</span>
              </a>
              <a href="/furusato-tax-three-great-zen-temples-mindfulness-stay/" className="p-2.5 rounded-xl border border-stone-100 hover:border-amber-400 hover:bg-amber-50/50 transition flex items-start gap-2 group/item">
                <span className="text-amber-500 font-bold shrink-0 mt-0.5">›</span>
                <span className="text-stone-700 group-hover/item:text-amber-900 leading-snug font-medium">日本三大禅寺＆静寂の枯山水庭園・心洗われる坐禅・精進料理宿</span>
              </a>
              <a href="/furusato-tax-three-karst-plateaus-mountain-resort-stay/" className="p-2.5 rounded-xl border border-stone-100 hover:border-amber-400 hover:bg-amber-50/50 transition flex items-start gap-2 group/item">
                <span className="text-amber-500 font-bold shrink-0 mt-0.5">›</span>
                <span className="text-stone-700 group-hover/item:text-amber-900 leading-snug font-medium">日本三大カルスト台地＆白亜の石灰岩パノラマ高原リゾート</span>
              </a>
              <a href="/furusato-tax-three-major-bihada-hotspring-stay/" className="p-2.5 rounded-xl border border-stone-100 hover:border-amber-400 hover:bg-amber-50/50 transition flex items-start gap-2 group/item">
                <span className="text-amber-500 font-bold shrink-0 mt-0.5">›</span>
                <span className="text-stone-700 group-hover/item:text-amber-900 leading-snug font-medium">日本三大美肌の湯×炭酸水素塩泉・とろとろ美肌温泉ふるさと納税厳選ガイド嬉…</span>
              </a>
              <a href="/furusato-tax-three-major-forest-therapy-retreat-stay/" className="p-2.5 rounded-xl border border-stone-100 hover:border-amber-400 hover:bg-amber-50/50 transition flex items-start gap-2 group/item">
                <span className="text-amber-500 font-bold shrink-0 mt-0.5">›</span>
                <span className="text-stone-700 group-hover/item:text-amber-900 leading-snug font-medium">日本三大美林＆巨樹・森林セラピー癒やしの宿</span>
              </a>
              <a href="/furusato-tax-three-major-night-view-luxury-hotel-stay/" className="p-2.5 rounded-xl border border-stone-100 hover:border-amber-400 hover:bg-amber-50/50 transition flex items-start gap-2 group/item">
                <span className="text-amber-500 font-bold shrink-0 mt-0.5">›</span>
                <span className="text-stone-700 group-hover/item:text-amber-900 leading-snug font-medium">日本三大夜景＆天空スカイラウンジホテル</span>
              </a>
              <a href="/furusato-tax-three-master-brewers-toji-sake-inn-stay/" className="p-2.5 rounded-xl border border-stone-100 hover:border-amber-400 hover:bg-amber-50/50 transition flex items-start gap-2 group/item">
                <span className="text-amber-500 font-bold shrink-0 mt-0.5">›</span>
                <span className="text-stone-700 group-hover/item:text-amber-900 leading-snug font-medium">日本三大杜氏の郷＆極上純米大吟醸・仕込み水温泉宿</span>
              </a>
              <a href="/furusato-tax-three-medicinal-hotsprings-stay/" className="p-2.5 rounded-xl border border-stone-100 hover:border-amber-400 hover:bg-amber-50/50 transition flex items-start gap-2 group/item">
                <span className="text-amber-500 font-bold shrink-0 mt-0.5">›</span>
                <span className="text-stone-700 group-hover/item:text-amber-900 leading-snug font-medium">日本三大薬湯＆万病平癒・極上の濃厚泉質湯治リトリート宿</span>
              </a>
              <a href="/furusato-tax-three-national-treasure-teahouses-stay/" className="p-2.5 rounded-xl border border-stone-100 hover:border-amber-400 hover:bg-amber-50/50 transition flex items-start gap-2 group/item">
                <span className="text-amber-500 font-bold shrink-0 mt-0.5">›</span>
                <span className="text-stone-700 group-hover/item:text-amber-900 leading-snug font-medium">国宝三大茶室＆数寄屋建築の名旅館宿</span>
              </a>
              <a href="/furusato-tax-three-sacred-hachiman-shrines-stay/" className="p-2.5 rounded-xl border border-stone-100 hover:border-amber-400 hover:bg-amber-50/50 transition flex items-start gap-2 group/item">
                <span className="text-amber-500 font-bold shrink-0 mt-0.5">›</span>
                <span className="text-stone-700 group-hover/item:text-amber-900 leading-snug font-medium">日本三大八幡宮＆厄除開運・勝運祈願の聖地巡礼宿</span>
              </a>
              <a href="/furusato-tax-three-sacred-mountains-stay/" className="p-2.5 rounded-xl border border-stone-100 hover:border-amber-400 hover:bg-amber-50/50 transition flex items-start gap-2 group/item">
                <span className="text-amber-500 font-bold shrink-0 mt-0.5">›</span>
                <span className="text-stone-700 group-hover/item:text-amber-900 leading-snug font-medium">日本三大霊峰の神気満ちる聖地と雲海・高山温泉宿</span>
              </a>
              <a href="/furusato-tax-three-sacred-temple-bells-retreat-stay/" className="p-2.5 rounded-xl border border-stone-100 hover:border-amber-400 hover:bg-amber-50/50 transition flex items-start gap-2 group/item">
                <span className="text-amber-500 font-bold shrink-0 mt-0.5">›</span>
                <span className="text-stone-700 group-hover/item:text-amber-900 leading-snug font-medium">日本三名鐘＆歴史の響き・古刹めぐり宿坊・名旅館</span>
              </a>
              <a href="/furusato-tax-three-scenic-views-heritage-stay/" className="p-2.5 rounded-xl border border-stone-100 hover:border-amber-400 hover:bg-amber-50/50 transition flex items-start gap-2 group/item">
                <span className="text-amber-500 font-bold shrink-0 mt-0.5">›</span>
                <span className="text-stone-700 group-hover/item:text-amber-900 leading-snug font-medium">日本三景の絶景オーシャンビュー宿</span>
              </a>
              <a href="/furusato-tax-three-thatched-roof-villages-heritage-stay/" className="p-2.5 rounded-xl border border-stone-100 hover:border-amber-400 hover:bg-amber-50/50 transition flex items-start gap-2 group/item">
                <span className="text-amber-500 font-bold shrink-0 mt-0.5">›</span>
                <span className="text-stone-700 group-hover/item:text-amber-900 leading-snug font-medium">日本三大茅葺きの里＆原風景ノスタルジー宿</span>
              </a>
              <a href="/furusato-tax-traditional-hearth-irori-charcoal-stay/" className="p-2.5 rounded-xl border border-stone-100 hover:border-amber-400 hover:bg-amber-50/50 transition flex items-start gap-2 group/item">
                <span className="text-amber-500 font-bold shrink-0 mt-0.5">›</span>
                <span className="text-stone-700 group-hover/item:text-amber-900 leading-snug font-medium">赤々と燃える炭火と香ばしい煙！囲炉裏料理＆歴史ある古民家名湯宿</span>
              </a>
              <a href="/furusato-tax-traditional-kamado-rice-irori-stay/" className="p-2.5 rounded-xl border border-stone-100 hover:border-amber-400 hover:bg-amber-50/50 transition flex items-start gap-2 group/item">
                <span className="text-amber-500 font-bold shrink-0 mt-0.5">›</span>
                <span className="text-stone-700 group-hover/item:text-amber-900 leading-snug font-medium">古民家かまど炊きご飯＆囲炉裏郷土料理の宿</span>
              </a>
              <a href="/furusato-tax-traditional-unagi-eel-gourmet-stay/" className="p-2.5 rounded-xl border border-stone-100 hover:border-amber-400 hover:bg-amber-50/50 transition flex items-start gap-2 group/item">
                <span className="text-amber-500 font-bold shrink-0 mt-0.5">›</span>
                <span className="text-stone-700 group-hover/item:text-amber-900 leading-snug font-medium">名産地で味わう極上うなぎ会席＆蒲焼・ひつまぶし名湯宿</span>
              </a>
              <a href="/furusato-tax-travel-after-booking-discount-guide/" className="p-2.5 rounded-xl border border-stone-100 hover:border-amber-400 hover:bg-amber-50/50 transition flex items-start gap-2 group/item">
                <span className="text-amber-500 font-bold shrink-0 mt-0.5">›</span>
                <span className="text-stone-700 group-hover/item:text-amber-900 leading-snug font-medium">予約済みでも間に合う：楽天トラベル「ふるさと納税クーポンあとから適用」極…</span>
              </a>
              <a href="/furusato-tax-travel-beginners-complete-guide/" className="p-2.5 rounded-xl border border-stone-100 hover:border-amber-400 hover:bg-amber-50/50 transition flex items-start gap-2 group/item">
                <span className="text-amber-500 font-bold shrink-0 mt-0.5">›</span>
                <span className="text-stone-700 group-hover/item:text-amber-900 leading-snug font-medium">超初心者向け：ふるさと納税で旅行・ホテルに安く泊まる完全マニュアル</span>
              </a>
              <a href="/furusato-tax-tsukioka-onsen-emerald-bihada-stay/" className="p-2.5 rounded-xl border border-stone-100 hover:border-amber-400 hover:bg-amber-50/50 transition flex items-start gap-2 group/item">
                <span className="text-amber-500 font-bold shrink-0 mt-0.5">›</span>
                <span className="text-stone-700 group-hover/item:text-amber-900 leading-snug font-medium">月岡温泉をふるさと納税でお得に旅する！国内随一のエメラルドグリーン硫黄泉…</span>
              </a>
              <a href="/furusato-tax-wa-modern-twin-bed-comfortable-ryokan-stay/" className="p-2.5 rounded-xl border border-stone-100 hover:border-amber-400 hover:bg-amber-50/50 transition flex items-start gap-2 group/item">
                <span className="text-amber-500 font-bold shrink-0 mt-0.5">›</span>
                <span className="text-stone-700 group-hover/item:text-amber-900 leading-snug font-medium">畳の温もりと高級ベッドの極上快眠！和モダンツインベッド客室温泉旅館</span>
              </a>
              <a href="/furusato-tax-waterfall-river-gorge-healing-onsen-stay/" className="p-2.5 rounded-xl border border-stone-100 hover:border-amber-400 hover:bg-amber-50/50 transition flex items-start gap-2 group/item">
                <span className="text-amber-500 font-bold shrink-0 mt-0.5">›</span>
                <span className="text-stone-700 group-hover/item:text-amber-900 leading-snug font-medium">清流渓谷＆名瀑ヒーリング温泉宿</span>
              </a>
              <a href="/furusato-tax-waterfall-view-sound-stream-onsen-stay/" className="p-2.5 rounded-xl border border-stone-100 hover:border-amber-400 hover:bg-amber-50/50 transition flex items-start gap-2 group/item">
                <span className="text-amber-500 font-bold shrink-0 mt-0.5">›</span>
                <span className="text-stone-700 group-hover/item:text-amber-900 leading-snug font-medium">滝の轟きとマイナスイオンに包まれる！名瀑・清流を望む絶景露天風呂旅館</span>
              </a>
              <a href="/furusato-tax-welcome-baby-family-kids-stay/" className="p-2.5 rounded-xl border border-stone-100 hover:border-amber-400 hover:bg-amber-50/50 transition flex items-start gap-2 group/item">
                <span className="text-amber-500 font-bold shrink-0 mt-0.5">›</span>
                <span className="text-stone-700 group-hover/item:text-amber-900 leading-snug font-medium">赤ちゃん・未就学児連れ安心をふるさと納税でお得に旅する！ウェルカムベビー…</span>
              </a>
              <a href="/furusato-tax-whitewater-rafting-canyoning-adventure-stay/" className="p-2.5 rounded-xl border border-stone-100 hover:border-amber-400 hover:bg-amber-50/50 transition flex items-start gap-2 group/item">
                <span className="text-amber-500 font-bold shrink-0 mt-0.5">›</span>
                <span className="text-stone-700 group-hover/item:text-amber-900 leading-snug font-medium">激流ラフティング＆清流キャニオニング・水上アクティビティ宿</span>
              </a>
              <a href="/furusato-tax-winery-craft-beer-auberge-stay/" className="p-2.5 rounded-xl border border-stone-100 hover:border-amber-400 hover:bg-amber-50/50 transition flex items-start gap-2 group/item">
                <span className="text-amber-500 font-bold shrink-0 mt-0.5">›</span>
                <span className="text-stone-700 group-hover/item:text-amber-900 leading-snug font-medium">ワイン＆地ビールをふるさと納税でお得に旅する！ぶどう畑を望むワイナリーホ…</span>
              </a>
              <a href="/furusato-tax-winery-vineyard-auberge-stay/" className="p-2.5 rounded-xl border border-stone-100 hover:border-amber-400 hover:bg-amber-50/50 transition flex items-start gap-2 group/item">
                <span className="text-amber-500 font-bold shrink-0 mt-0.5">›</span>
                <span className="text-stone-700 group-hover/item:text-amber-900 leading-snug font-medium">銘酒ワイナリー＆葡萄畑オーベルジュ</span>
              </a>
              <a href="/furusato-tax-winter-crab-gourmet-luxury-stay/" className="p-2.5 rounded-xl border border-stone-100 hover:border-amber-400 hover:bg-amber-50/50 transition flex items-start gap-2 group/item">
                <span className="text-amber-500 font-bold shrink-0 mt-0.5">›</span>
                <span className="text-stone-700 group-hover/item:text-amber-900 leading-snug font-medium">冬の味覚の王様をふるさと納税でお得に旅する！越前ガニ・松葉ガニのタグ付き…</span>
              </a>
              <a href="/furusato-tax-yahiko-autumn-leaves-chrysanthemum-stay/" className="p-2.5 rounded-xl border border-stone-100 hover:border-amber-400 hover:bg-amber-50/50 transition flex items-start gap-2 group/item">
                <span className="text-amber-500 font-bold shrink-0 mt-0.5">›</span>
                <span className="text-stone-700 group-hover/item:text-amber-900 leading-snug font-medium">弥彦公園もみじ谷の朱塗りの橋紅葉＆越後一宮・弥彦温泉！菊まつり散策宿</span>
              </a>
              <a href="/furusato-tax-yakuzen-herbal-cuisine-detox-onsen-stay/" className="p-2.5 rounded-xl border border-stone-100 hover:border-amber-400 hover:bg-amber-50/50 transition flex items-start gap-2 group/item">
                <span className="text-amber-500 font-bold shrink-0 mt-0.5">›</span>
                <span className="text-stone-700 group-hover/item:text-amber-900 leading-snug font-medium">身体の内側から美しく整う！本格薬膳会席＆地熱ハーブ温泉宿</span>
              </a>
              <a href="/furusato-tax-yoro-falls-autumn-leaves-stay/" className="p-2.5 rounded-xl border border-stone-100 hover:border-amber-400 hover:bg-amber-50/50 transition flex items-start gap-2 group/item">
                <span className="text-amber-500 font-bold shrink-0 mt-0.5">›</span>
                <span className="text-stone-700 group-hover/item:text-amber-900 leading-snug font-medium">養老の滝の紅葉グラデーション＆養老公園散策！飛騨牛会席の隠れ宿</span>
              </a>
              <a href="/furusato-tax-yoro-keikoku-autumn-leaves-stay/" className="p-2.5 rounded-xl border border-stone-100 hover:border-amber-400 hover:bg-amber-50/50 transition flex items-start gap-2 group/item">
                <span className="text-amber-500 font-bold shrink-0 mt-0.5">›</span>
                <span className="text-stone-700 group-hover/item:text-amber-900 leading-snug font-medium">関東で最も遅い紅葉！千葉・養老渓谷の粟又の滝＆房総黒湯温泉旅館</span>
              </a>
              <a href="/furusato-tax-yoro-park-autumn-leaves-stay/" className="p-2.5 rounded-xl border border-stone-100 hover:border-amber-400 hover:bg-amber-50/50 transition flex items-start gap-2 group/item">
                <span className="text-amber-500 font-bold shrink-0 mt-0.5">›</span>
                <span className="text-stone-700 group-hover/item:text-amber-900 leading-snug font-medium">"日本の滝100選「養老の滝」約3</span>
              </a>
              <a href="/furusato/coupon-table/" className="p-2.5 rounded-xl border border-stone-100 hover:border-amber-400 hover:bg-amber-50/50 transition flex items-start gap-2 group/item">
                <span className="text-amber-500 font-bold shrink-0 mt-0.5">›</span>
                <span className="text-stone-700 group-hover/item:text-amber-900 leading-snug font-medium">ふるさと納税旅行クーポン一覧！草津・箱根・別府</span>
              </a>
              <a href="/furusato/simulator/" className="p-2.5 rounded-xl border border-stone-100 hover:border-amber-400 hover:bg-amber-50/50 transition flex items-start gap-2 group/item">
                <span className="text-amber-500 font-bold shrink-0 mt-0.5">›</span>
                <span className="text-stone-700 group-hover/item:text-amber-900 leading-snug font-medium">ふるさと納税控除上限額シミュレーター＆残り枠使い切り計算</span>
              </a>
              <a href="/posts/furusato-tax-luxury-ryokan-ranking-japan-hotels-guide/" className="p-2.5 rounded-xl border border-stone-100 hover:border-amber-400 hover:bg-amber-50/50 transition flex items-start gap-2 group/item">
                <span className="text-amber-500 font-bold shrink-0 mt-0.5">›</span>
                <span className="text-stone-700 group-hover/item:text-amber-900 leading-snug font-medium">ふるさと納税で泊まる憧れの高級温泉旅館ランキング12選！実質2000円</span>
              </a>
              <a href="/posts/furusato-tax-yearend-rush-rakuten-travel-coupon-guide/" className="p-2.5 rounded-xl border border-stone-100 hover:border-amber-400 hover:bg-amber-50/50 transition flex items-start gap-2 group/item">
                <span className="text-amber-500 font-bold shrink-0 mt-0.5">›</span>
                <span className="text-stone-700 group-hover/item:text-amber-900 leading-snug font-medium">楽天ふるさと納税旅行クーポンおすすめ宿20選</span>
              </a>
              <a href="/posts/rakuten-furusato-travel/" className="p-2.5 rounded-xl border border-stone-100 hover:border-amber-400 hover:bg-amber-50/50 transition flex items-start gap-2 group/item">
                <span className="text-amber-500 font-bold shrink-0 mt-0.5">›</span>
                <span className="text-stone-700 group-hover/item:text-amber-900 leading-snug font-medium">楽天トラベルふるさと納税クーポンの使い方！あとから割引手順</span>
              </a>
            </div>
          </details>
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
          {MONTHLY_RECOMMENDATIONS.slice(0, 4).map((item, idx) => (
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
    </div>
  );
}
