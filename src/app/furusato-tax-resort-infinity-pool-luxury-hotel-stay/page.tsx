import ShareButtons from "@/app/components/ShareButtons";
import FurusatoStepSection from "@/app/components/FurusatoStepSection";
import HubRelatedPosts from "@/app/components/HubRelatedPosts";
import React from 'react';
import type { Metadata } from 'next';
import Link from 'next/link';

const baseUrl = process.env.NEXT_PUBLIC_BASE_URL || 'https://croud-travel.pages.dev';

export const metadata: Metadata = {
  title: '海と空に溶け込む圧倒的開放感！絶景インフィニティプール＆ラグジュアリーリゾートホテル×ふるさと納税厳選ガイド熱海・沖縄恩納村・別府',
  description: '水面と水平線がシームレスに交わる非日常の楽園！相模灘を見渡す全長約25mの露天立ち湯インフィニティ「熱海後楽園ホテル（オーシャンスパ Fuua）」、ハワイの名門が恩納村に創り上げた象徴的オーキッドプール「ハレクラニ沖縄」、',
  keywords: ["2026年最新", "熱海", "沖縄恩納村", "別府", "温泉宿", "宿泊予約", "楽天トラベル"],
  alternates: { canonical: baseUrl + '/furusato-tax-resort-infinity-pool-luxury-hotel-stay/' },
  openGraph: {
    title: '海と空に溶け込む圧倒的開放感！絶景インフィニティプール＆ラグジュアリーリゾートホテル×ふるさと納税厳選ガイド熱海・沖縄恩納村・別府',
    description: '水面と水平線がシームレスに交わる非日常の楽園！相模灘を見渡す全長約25mの露天立ち湯インフィニティ「熱海後楽園ホテル（オーシャンスパ Fuua）」、ハワイの名門が恩納村に創り上げた象徴的オーキッドプール「ハレクラニ沖縄」、別府湾を一望する棚湯と幻想的な温泉プールアクアガーデン「別府温泉 杉乃井ホテル」。カバナで過ごす優雅なカクテルタイムやスパ体験を、楽天ふるさと納税トラベルクーポンで実質2,000円負担で楽しむ完全ガイド。',
    url: baseUrl + '/furusato-tax-resort-infinity-pool-luxury-hotel-stay',
    siteName: '旅宿クラウド',
    type: 'article',
  },
};

export default function FurusatoResortInfinityPoolStayPage() {
  const jsonLdBreadcrumb = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'ホーム', item: baseUrl },
      { '@type': 'ListItem', position: 2, name: '旅行節約ハブ', item: baseUrl + '/travel-savings-guide' },
      { '@type': 'ListItem', position: 3, name: '絶景インフィニティプール＆ラグジュアリーホテル特集', item: baseUrl + '/furusato-tax-resort-infinity-pool-luxury-hotel-stay' },
    ],
  };


  const jsonLdArticle = {
    "@context": "https://schema.org",
    "@type": "Article",
    "headline": "海と空に溶け込む圧倒的開放感！絶景インフィニティプール＆ラグジュアリーリゾートホテル×ふるさと納税完全ガイド【2026年最新】熱海・沖縄恩納村・別府",
    "description": "水面と水平線がシームレスに交わる非日常の楽園！相模灘を見渡す全長約25mの露天立ち湯インフィニティ「熱海後楽園ホテル（オーシャンスパ Fuua）」、ハワイの名門が恩納村に創り上げた象徴的オーキッドプール「ハレクラニ沖縄」、別府湾を一望する棚湯と幻想的な温泉プールアクアガーデン「別府温泉 杉乃井ホテル」。カバナで過ごす優雅なカクテルタイムやスパ体験を、楽天ふるさと納税トラベルクーポンで実質2,000円負担で楽しむ完全ガイド。",
    "url": "https://croud-travel.pages.dev/furusato-tax-resort-infinity-pool-luxury-hotel-stay/",
    "publisher": {
      "@type": "Organization",
      "name": "日本全国・旅宿クラウド",
      "logo": { "@type": "ImageObject", "url": "https://croud-travel.pages.dev/icon.png" }
    }
  };

  return (
    <main className="min-h-screen bg-stone-100/60 text-stone-900 py-12 px-4 sm:px-6 lg:px-8 font-sans">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify({"@context":"https://schema.org","@type":"FAQPage","mainEntity":[{"@type":"Question","name":"「熱海温泉 熱海後楽園ホテル」へのアクセスや移動方法について","acceptedAnswer":{"@type":"Answer","text":"「熱海温泉 熱海後楽園ホテル」へは、東京から新幹線で50分！熱海駅よりタクシーで約10分。最寄りの熱海駅からの経路案内も充実しています。"}},{"@type":"Question","name":"「熱海温泉 熱海後楽園ホテル」の魅力や予約時のポイントは？","acceptedAnswer":{"@type":"Answer","text":"「熱海温泉 熱海後楽園ホテル」は『熱海の夜景と相模灘を眼前に望める絶好のロケーション！源泉を使用した大展望風呂で、ゆっくりと。』という点が旅行者から高く支持されています。連休や人気シーズンは予約が集中しやすいため、空室状況はお早めのチェックが安心です。"}},{"@type":"Question","name":"プラン選びや宿の比較で意識すべき点は？","acceptedAnswer":{"@type":"Answer","text":"「熱海温泉 熱海後楽園ホテル」と「ハレクラニ沖縄」はそれぞれ立地や施設設備に独自の魅力があります。湯巡り重視か、料理やお部屋の寛ぎ重視かなど、今回の旅の目的に合わせてお選びください。"}}]}) }}
      />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLdArticle) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLdBreadcrumb) }} />
      <div className="max-w-5xl mx-auto">
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLdBreadcrumb) }} />

        {/* パンくずリスト */}
        <nav className="text-xs md:text-sm text-stone-500 mb-6 flex items-center gap-2 flex-wrap">
          <Link href="/" className="hover:text-stone-900 underline transition">ホーム</Link>
          <span>/</span>
          <Link href="/travel-savings-guide/" className="hover:text-stone-900 underline transition">旅行節約ハブ</Link>
          <span>/</span>
          <span className="text-stone-800 font-medium">絶景インフィニティプール＆ラグジュアリーホテル特集</span>
        </nav>

        {/* ヒーローヘッダー */}
        <header className="bg-gradient-to-r from-stone-900 via-amber-950 to-stone-900 text-white rounded-3xl p-8 md:p-12 mb-12 shadow-xl border border-amber-900/40">
          <div className="inline-block px-3.5 py-1 bg-amber-500/20 text-amber-200 border border-amber-400/30 rounded-full text-xs font-semibold mb-4 tracking-wider">
            極上インフィニティプール＆天空オーシャンビューホテル特集
          </div>
          <h1 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold font-serif mb-6 leading-tight tracking-tight text-amber-50">海と空に溶け込む圧倒的開放感！絶景インフィニティプール＆ラグジュアリーリゾートホテル×ふるさと納税厳選ガイド熱海・沖縄恩納村・別府</h1>
          <p className="text-stone-300 text-sm md:text-base lg:text-lg leading-relaxed max-w-4xl mb-6">
            水面と海や空がシームレスに繋がり、まるで広大な大海原や大空にそのまま浮かんでいるかのような感覚を味わえる「インフィニティプール（インフィニティバス）」。海外の高級リゾートを彷彿とさせるその圧倒的な開放感とスタイリッシュな景観は、SNSでも絶大な人気を誇り、非日常のラグジュアリーステイを象徴する憧れのスポットとなっています。都心から新幹線で約45分の熱海で、相模灘を一望する日本最大級の露天立ち湯インフィニティ温泉プール「オーシャンスパ Fuua」を擁する「熱海後楽園ホテル」、ハワイで百年の伝統を誇るラグジュアリーホテルが沖縄・恩納村の海岸線に創り上げ、約150万枚のモザイクタイルで蘭の花を描いた象徴的なオーキッドプールを誇る「ハレクラニ沖縄」、そして別府の高台から別府湾と街の夜景を見下ろす大展望露天風呂「棚湯」や水着で楽しむ屋外温泉プール「アクアガーデン」で圧巻のスケールを誇る「杉乃井ホテル」。プールサイドのカバナやデッキチェアでシャンパンを傾け、夕暮れのマジックアワーを眺める時間は、すべての疲れを洗い流してくれる至福のひとときです。大人気のインフィニティプール宿を、楽天ふるさと納税トラベルクーポン（寄付額の最大30％割引・有効期限3年）を使って実質2,000円で賢く予約し、極上の天空バカンスへ出かけましょう。
          </p>
          <div className="flex flex-wrap gap-4 pt-4 border-t border-amber-900/50 text-xs text-amber-200/90 font-medium">
            <span>✓ 寄付額の最大30％相当が宿泊クーポンに</span>
            <span>✓ クーポン有効期限は発行からゆとりの3年間</span>
            <span>✓ すでに予約済みの宿泊にも「あとから割引」可能</span>
          </div>
          <div className="mt-8 flex flex-col sm:flex-row gap-4">
            <a
              href="https://hb.afl.rakuten.co.jp/hgc/54d2a438.4bc4abc2.54d2a439.aa1be583/?pc=https%3A%2F%2Ftravel.rakuten.co.jp%2Fspecial%2Ffurusato%2F"
              target="_blank"
              rel="sponsored noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 bg-gradient-to-r from-red-600 via-rose-600 to-amber-600 text-white font-black px-7 py-3.5 rounded-2xl shadow-xl hover:opacity-95 transition transform hover:-translate-y-0.5 text-sm md:text-base border border-amber-400/30"
            >
              楽天ふるさと納税トラベルクーポンを獲得する →
            </a>
            <Link
              href="/furusato-tax-travel-beginners-complete-guide/"
              className="inline-flex items-center justify-center gap-2 bg-white/10 hover:bg-white/20 text-amber-200 font-bold px-5 py-3 rounded-2xl border border-amber-300/20 text-xs sm:text-sm transition"
            >
              📖 初めての方向け完全マニュアル
            </Link>
          </div>
        </header>
      <div className="max-w-5xl mx-auto px-4 sm:px-6 my-6">
        <ShareButtons title={"海と空に溶け込む圧倒的開放感！絶景インフィニティプール＆ラグジュアリーリゾートホテル×ふるさと納税厳選ガイド熱海・沖縄恩納村・別府"} url={"https://croud-travel.pages.dev/furusato-tax-resort-infinity-pool-luxury-hotel-stay/"} />
      </div>

        {/* 3つの醍醐味セクション */}
        <section className="mb-16">
          <h2 className="text-2xl md:text-3xl font-bold font-serif text-stone-800 mb-6 flex items-center gap-3"><span className="text-amber-600 text-xl md:text-2xl">◆</span>
            この旅で体感したい3つの醍醐味</h2>
          <div className="grid gap-6">

            <div className="bg-white rounded-2xl p-6 md:p-8 border border-stone-200/80 shadow-xs">
              <div className="flex items-center gap-3 mb-3">
                <span className="w-8 h-8 rounded-full bg-amber-100 text-amber-800 font-bold text-sm flex items-center justify-center shrink-0">
                  01
                </span>
                <h3 className="text-lg md:text-xl font-bold text-stone-900 font-serif">海と空に浮かんでいるかのようなシームレスな浮遊感と圧巻のフォトジェニック美</h3>
              </div>
              <p className="text-stone-600 text-sm md:text-base leading-relaxed pl-11">
                プールの端が水平線や空と完全に一体化。水面に青空や雲、夕陽が美しく反射し、息をのむような美しい写真と思い出が残せます。日常を完全に忘れさせる非日常のスケール感が魅力です。
              </p>
            </div>
  

            <div className="bg-white rounded-2xl p-6 md:p-8 border border-stone-200/80 shadow-xs">
              <div className="flex items-center gap-3 mb-3">
                <span className="w-8 h-8 rounded-full bg-amber-100 text-amber-800 font-bold text-sm flex items-center justify-center shrink-0">
                  02
                </span>
                <h3 className="text-lg md:text-xl font-bold text-stone-900 font-serif">プールサイドバーや温水ジャグジー！1日中プールサイドで寛げる大人のラグジュアリー</h3>
              </div>
              <p className="text-stone-600 text-sm md:text-base leading-relaxed pl-11">
                冷えた身体を温める温水スパやジャグジー、カクテルやモクテルを提供するプールサイドバーを完備。デイベッドに寝そべって読書をしたり、夕暮れの光の移ろいを眺めたりと贅沢な時間を過ごせます。
              </p>
            </div>
  

            <div className="bg-white rounded-2xl p-6 md:p-8 border border-stone-200/80 shadow-xs">
              <div className="flex items-center gap-3 mb-3">
                <span className="w-8 h-8 rounded-full bg-amber-100 text-amber-800 font-bold text-sm flex items-center justify-center shrink-0">
                  03
                </span>
                <h3 className="text-lg md:text-xl font-bold text-stone-900 font-serif">夜には幻想的なライトアップやナイトプール！大人のナイトタイムエンターテインメント</h3>
              </div>
              <p className="text-stone-600 text-sm md:text-base leading-relaxed pl-11">
                夜になるとプールが青や紫の幻想的な光にライトアップ。水辺に心地よいアンビエント音楽が流れ、噴水ショーや星空を眺めながらのロマンチックなナイトスイミングを満喫できます。
              </p>
            </div>
  
          </div>
        </section>

        {/* 厳選名宿セクション */}
        <section className="mb-16">
          <div className="mb-8">
            <h2 className="text-2xl md:text-3xl font-bold font-serif text-stone-800 mb-3 flex items-center gap-3"><span className="text-amber-600 text-xl md:text-2xl">◆</span>
              ふるさと納税で泊まる厳選名宿</h2>
            <p className="text-stone-600 text-sm leading-relaxed">楽天トラベル公式データから最新の実在宿データを取得。対象自治体のふるさと納税クーポンを利用して控除上限内で実質2,000円自己負担（最大30%寄付額の最大30%分のクーポン）で泊まれる名宿です。
            </p>
          </div>

          <div className="space-y-8">

            {/* ホテルカード 1 */}
            <article className="bg-white rounded-3xl shadow-lg border border-stone-200/80 overflow-hidden hover:shadow-xl transition-all duration-300 flex flex-col">
              <div className="relative h-64 sm:h-72 w-full overflow-hidden bg-stone-100">
                <img
                  src="https://img.travel.rakuten.co.jp/share/HOTEL/1656/1656.jpg"
                  alt="熱海温泉　熱海後楽園ホテル"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  loading="eager" fetchPriority="high"
                />
                <div className="absolute top-4 left-4 bg-stone-900/85 text-amber-300 text-xs font-bold px-3 py-1.5 rounded-full backdrop-blur-xs border border-amber-400/30">
                  厳選名宿 第1選
                </div>
                <div className="absolute bottom-4 right-4 bg-amber-500 text-stone-950 text-xs font-black px-3 py-1 rounded-md shadow-md">
                  ★ 4.4 (3127件)
                </div>
              </div>

              <div className="p-6 md:p-8 flex-1 flex flex-col justify-between">
                <div>
                  <div className="inline-block text-xs text-amber-800 bg-amber-50 font-semibold px-2.5 py-1 rounded-md mb-2 border border-amber-200/60">
                    静岡県熱海市・相模灘を一望する全長約25mの露天立ち湯インフィニティ「Fuua」と名湯リゾート
                  </div>
                  <h3 className="text-xl md:text-2xl font-bold font-serif text-stone-900 mb-3 leading-snug">熱海温泉　熱海後楽園ホテル</h3>
                  <p className="text-stone-700 text-sm md:text-base leading-relaxed mb-4 font-normal">
                    熱海港の岬に位置し、相模灘と熱海市街の美しい夜景を一望する大型温泉リゾートホテル。敷地内の日帰り温泉施設「オーシャンスパ Fuua（フーア）」には、日本最大級の長さを誇る全長約25mの「露天立ち湯インフィニティ温泉」があり、海にそのまま浮かんでいるかのような圧倒的開放感を味わえます。客室は全室オーシャンビューのタワー館や新館アクアスクエアを備え、熱海名物の海上花火大会も部屋やテラスから特等席で鑑賞可能。伊豆の新鮮な山海の幸を味わえるブッフェや和食ディナーとともに、都心至近の贅沢な海辺のリフレッシュが叶います。
                  </p>
                  <p className="text-stone-500 text-xs italic bg-stone-50 p-3 rounded-xl border border-stone-100 mb-4 leading-relaxed">
                    「プリンのケーキが食べられなかったのは… 投」
                  </p>
                  
                  <div className="bg-stone-50 rounded-xl p-3.5 border border-stone-200/60 mb-6 text-xs text-stone-600 space-y-1">
                    <div><strong>所在地:</strong> 静岡県熱海市和田浜南町10-1</div>
                    <div><strong>アクセス:</strong> 東京から新幹線で50分！熱海駅よりタクシーで約10分。送迎バス　9:40～19:00まで40分毎</div>
                    <div><strong>参考宿泊料金:</strong> 1名あたり約11,000円〜（時期・プランによる）</div>
                  </div>
                </div>

                <div className="pt-4 border-t border-stone-100 flex flex-col sm:flex-row gap-3">
                  <a
                    href="https://hb.afl.rakuten.co.jp/hgc/54d2a438.4bc4abc2.54d2a439.aa1be583/?pc=https%3A%2F%2Ftravel.rakuten.co.jp%2FHOTEL%2F1656%2F1656.html"
                    target="_blank"
                    rel="sponsored noopener noreferrer"
                    className="flex-1 inline-flex items-center justify-center gap-2 bg-gradient-to-r from-amber-600 to-amber-700 hover:from-amber-700 hover:to-amber-800 text-white font-bold py-3.5 px-4 rounded-xl text-sm transition shadow-sm"
                  >
                    楽天トラベルで空室・プランを見る ➔
                  </a>
                  <a
                    href="https://hb.afl.rakuten.co.jp/hgc/54d2a438.4bc4abc2.54d2a439.aa1be583/?pc=https%3A%2F%2Ftravel.rakuten.co.jp%2Fspecial%2Ffurusato%2F"
                    target="_blank"
                    rel="sponsored noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 bg-stone-900 hover:bg-stone-800 text-amber-300 font-bold py-3.5 px-5 rounded-xl text-xs sm:text-sm transition"
                  >
                    ふるさと納税クーポンを使う
                  </a>
                </div>
              </div>
            
      {/* 🚨 12月駆け込み完全ガイド＆上限シミュレーター内部リンク */}
      {/* 📊 【楽天トラベル公式連携】宿泊クーポン額面＆有効期限早見表（一般的仕組み） */}
      <section className="my-8 bg-white border border-slate-200 rounded-2xl p-5 md:p-6 shadow-xs space-y-3">
        <div className="border-b border-slate-100 pb-2">
          <h3 className="text-base md:text-lg font-bold text-slate-900">
            【制度の仕組み】楽天ふるさと納税 宿泊クーポン額面早見表
          </h3>
          <p className="text-xs text-slate-500 mt-1">
            ※これは楽天トラベルクーポンの一般的な仕組みの早見表です。実際の寄付額の区分・ラインナップは自治体ごとに異なります。
          </p>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-xs text-left border-collapse border border-slate-200 min-w-[500px]">
            <thead>
              <tr className="bg-slate-100 text-slate-800 font-bold">
                <th className="border border-slate-200 p-2">代表的な寄付金額</th>
                <th className="border border-slate-200 p-2">宿泊クーポン額面（最大30%分）</th>
                <th className="border border-slate-200 p-2">実質自己負担</th>
                <th className="border border-slate-200 p-2">有効期限</th>
                <th className="border border-slate-200 p-2">予約後適用</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              <tr>
                <td className="border border-slate-200 p-2 font-mono">10,000円</td>
                <td className="border border-slate-200 p-2 font-mono font-bold text-teal-900">3,000円分</td>
                <td className="border border-slate-200 p-2 font-mono" rowSpan={5}>2,000円※</td>
                <td className="border border-slate-200 p-2 text-xs" rowSpan={5}>利用開始日（寄付翌々日）から3年間</td>
                <td className="border border-slate-200 p-2 font-bold text-emerald-800" rowSpan={5}>◯ 可能<br/><span className="text-[10px] font-normal text-slate-500">（前日23:59迄・一部除外あり）</span></td>
              </tr>
              <tr>
                <td className="border border-slate-200 p-2 font-mono">20,000円</td>
                <td className="border border-slate-200 p-2 font-mono font-bold text-teal-900">6,000円分</td>
              </tr>
              <tr>
                <td className="border border-slate-200 p-2 font-mono">30,000円</td>
                <td className="border border-slate-200 p-2 font-mono font-bold text-teal-900">9,000円分</td>
              </tr>
              <tr>
                <td className="border border-slate-200 p-2 font-mono">50,000円</td>
                <td className="border border-slate-200 p-2 font-mono font-bold text-teal-900">15,000円分</td>
              </tr>
              <tr>
                <td className="border border-slate-200 p-2 font-mono">100,000円</td>
                <td className="border border-slate-200 p-2 font-mono font-bold text-teal-900">30,000円分</td>
              </tr>
            </tbody>
          </table>
        </div>
        <p className="text-[11px] text-slate-500">※上限内なら自己負担は年間計2,000円。有効期限は楽天トラベル公式定義に基づき利用開始日（原則寄付日の翌々日）から3年間有効。チェックイン前日23:59まであとから割引適用可能です（東横インなど一部除外あり）。</p>
      </section>
    
    
      {/* 📊 【楽天トラベル公式連携】ふるさと納税宿泊クーポン早見表 */}
      <section className="my-8 bg-white border border-slate-200 rounded-2xl p-5 md:p-6 shadow-xs space-y-3">
        <h3 className="text-base md:text-lg font-bold text-slate-900 border-b border-slate-100 pb-2">
          【寄付額別】ふるさと納税 宿泊クーポン額面＆有効期限早見表
        </h3>
        <div className="overflow-x-auto">
          <table className="w-full text-xs text-left border-collapse border border-slate-200 min-w-[500px]">
            <thead>
              <tr className="bg-slate-100 text-slate-800 font-bold">
                <th className="border border-slate-200 p-2">寄付金額</th>
                <th className="border border-slate-200 p-2">宿泊クーポン額面（最大30%分）</th>
                <th className="border border-slate-200 p-2">実質自己負担</th>
                <th className="border border-slate-200 p-2">有効期限</th>
                <th className="border border-slate-200 p-2">予約後適用</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              <tr>
                <td className="border border-slate-200 p-2 font-mono">10,000円</td>
                <td className="border border-slate-200 p-2 font-mono font-bold text-teal-900">3,000円分</td>
                <td className="border border-slate-200 p-2 font-mono" rowSpan={4}>2,000円※</td>
                <td className="border border-slate-200 p-2" rowSpan={4}>最大3年間</td>
                <td className="border border-slate-200 p-2 font-bold text-emerald-800" rowSpan={4}>◯ 可能</td>
              </tr>
              <tr>
                <td className="border border-slate-200 p-2 font-mono">30,000円</td>
                <td className="border border-slate-200 p-2 font-mono font-bold text-teal-900">9,000円分</td>
              </tr>
              <tr>
                <td className="border border-slate-200 p-2 font-mono">50,000円</td>
                <td className="border border-slate-200 p-2 font-mono font-bold text-teal-900">15,000円分</td>
              </tr>
              <tr>
                <td className="border border-slate-200 p-2 font-mono">100,000円</td>
                <td className="border border-slate-200 p-2 font-mono font-bold text-teal-900">30,000円分</td>
              </tr>
            </tbody>
          </table>
        </div>
        <p className="text-[11px] text-slate-500">※上限内なら自己負担は年間計2,000円。チェックイン前日まであとから割引適用可能です。</p>
      </section>
    
    </article>
    

            {/* ホテルカード 2 */}
            <article className="bg-white rounded-3xl shadow-lg border border-stone-200/80 overflow-hidden hover:shadow-xl transition-all duration-300 flex flex-col">
              <div className="relative h-64 sm:h-72 w-full overflow-hidden bg-stone-100">
                <img
                  src="https://img.travel.rakuten.co.jp/share/HOTEL/172611/172611.jpg"
                  alt="ハレクラニ沖縄"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  loading="lazy"
                />
                <div className="absolute top-4 left-4 bg-stone-900/85 text-amber-300 text-xs font-bold px-3 py-1.5 rounded-full backdrop-blur-xs border border-amber-400/30">
                  厳選名宿 第2選
                </div>
                <div className="absolute bottom-4 right-4 bg-amber-500 text-stone-950 text-xs font-black px-3 py-1 rounded-md shadow-md">
                  ★ 4.81 (717件)
                </div>
              </div>

              <div className="p-6 md:p-8 flex-1 flex flex-col justify-between">
                <div>
                  <div className="inline-block text-xs text-amber-800 bg-amber-50 font-semibold px-2.5 py-1 rounded-md mb-2 border border-amber-200/60">
                    沖縄県恩納村・ハワイの名門が手掛ける世界的ラグジュアリー！象徴的なオーキッドプールと極上ステイ
                  </div>
                  <h3 className="text-xl md:text-2xl font-bold font-serif text-stone-900 mb-3 leading-snug">ハレクラニ沖縄</h3>
                  <p className="text-stone-700 text-sm md:text-base leading-relaxed mb-4 font-normal">
                    ハワイで百有余年の歴史を誇る名門「ハレクラニ」が、沖縄屈指の美しい海を望む恩納村に創り上げた最高峰ラグジュアリーリゾート。ホテルのシンボルである「オーキッドプール」は、約150万枚のガラスモザイクタイルで巨大な蘭の花が描かれ、水平線へと溶け込むインフィニティ設計が息をのむ美しさです。さらに大人のためのクワイエットプールやサンセットプールなど多彩な水辺空間を完備。全客室が50平米以上のオーシャンフロントで、ミシュラン星付きシェフ監修のダイニングや上質なスパとともに、天国にふさわしい至極の休日をご堪能いただけます。
                  </p>
                  <p className="text-stone-500 text-xs italic bg-stone-50 p-3 rounded-xl border border-stone-100 mb-4 leading-relaxed">
                    「サンセットと朝の眺めが最高、清潔感も抜群サンセットビーチvillaに宿泊しました。朝の眺めも日が落ちる瞬間も最高に綺麗でした!お部屋も清潔感があり安心して泊まることができました!」
                  </p>
                  
                  <div className="bg-stone-50 rounded-xl p-3.5 border border-stone-200/60 mb-6 text-xs text-stone-600 space-y-1">
                    <div><strong>所在地:</strong> 沖縄県国頭郡恩納村名嘉真1967-1</div>
                    <div><strong>アクセス:</strong> 那覇空港よりお車にて約７５分</div>
                    <div><strong>参考宿泊料金:</strong> 1名あたり約36,021円〜（時期・プランによる）</div>
                  </div>
                </div>

                <div className="pt-4 border-t border-stone-100 flex flex-col sm:flex-row gap-3">
                  <a
                    href="https://hb.afl.rakuten.co.jp/hgc/54d2a438.4bc4abc2.54d2a439.aa1be583/?pc=https%3A%2F%2Ftravel.rakuten.co.jp%2FHOTEL%2F172611%2F172611.html"
                    target="_blank"
                    rel="sponsored noopener noreferrer"
                    className="flex-1 inline-flex items-center justify-center gap-2 bg-gradient-to-r from-amber-600 to-amber-700 hover:from-amber-700 hover:to-amber-800 text-white font-bold py-3.5 px-4 rounded-xl text-sm transition shadow-sm"
                  >
                    楽天トラベルで空室・プランを見る ➔
                  </a>
                  <a
                    href="https://hb.afl.rakuten.co.jp/hgc/54d2a438.4bc4abc2.54d2a439.aa1be583/?pc=https%3A%2F%2Ftravel.rakuten.co.jp%2Fspecial%2Ffurusato%2F"
                    target="_blank"
                    rel="sponsored noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 bg-stone-900 hover:bg-stone-800 text-amber-300 font-bold py-3.5 px-5 rounded-xl text-xs sm:text-sm transition"
                  >
                    ふるさと納税クーポンを使う
                  </a>
                </div>
              </div>
            </article>
    

            {/* ホテルカード 3 */}
            <article className="bg-white rounded-3xl shadow-lg border border-stone-200/80 overflow-hidden hover:shadow-xl transition-all duration-300 flex flex-col">
              <div className="relative h-64 sm:h-72 w-full overflow-hidden bg-stone-100">
                <img
                  src="https://img.travel.rakuten.co.jp/share/HOTEL/5547/5547.jpg"
                  alt="別府温泉　杉乃井ホテル（オリックスホテルズ＆リゾーツ）"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  loading="lazy"
                />
                <div className="absolute top-4 left-4 bg-stone-900/85 text-amber-300 text-xs font-bold px-3 py-1.5 rounded-full backdrop-blur-xs border border-amber-400/30">
                  厳選名宿 第3選
                </div>
                <div className="absolute bottom-4 right-4 bg-amber-500 text-stone-950 text-xs font-black px-3 py-1 rounded-md shadow-md">
                  ★ 4.63 (12861件)
                </div>
              </div>

              <div className="p-6 md:p-8 flex-1 flex flex-col justify-between">
                <div>
                  <div className="inline-block text-xs text-amber-800 bg-amber-50 font-semibold px-2.5 py-1 rounded-md mb-2 border border-amber-200/60">
                    大分県別府市・別府湾を一望する棚田状の絶景大露天「棚湯」＆水着で楽しむ温泉プール「アクアガーデン」
                  </div>
                  <h3 className="text-xl md:text-2xl font-bold font-serif text-stone-900 mb-3 leading-snug">別府温泉　杉乃井ホテル（オリックスホテルズ＆リゾーツ）</h3>
                  <p className="text-stone-700 text-sm md:text-base leading-relaxed mb-4 font-normal">
                    別府温泉の高台に位置し、全国屈指の人気と圧倒的スケールを誇る大型温泉リゾート。段々畑のように広がる五段の湯船から別府湾と街の夜景を一望する大展望露天風呂「棚湯」に加え、水着で温泉に入れる屋外型インフィニティ温泉プール「ザ アクアガーデン」を完備。夜には光と音の噴水アートショーが開催され、幻想的なナイトエンターテインメントを楽しめます。贅を尽くした豪華バイキングやボウリング場、キッズパークなども充実し、ファミリーからカップルまで誰もが感動できる九州の温泉リゾートの最高峰です。
                  </p>
                  <p className="text-stone-500 text-xs italic bg-stone-50 p-3 rounded-xl border border-stone-100 mb-4 leading-relaxed">
                    「毎年来たいホテルNo. 1初めての杉乃井ホテル仕事場の上司に勧められて来ましたが想像以上に満足できるホテルで、毎年遊びに来たいと思えるホテルです。一日中遊べて子供も大人も楽しめます。」
                  </p>
                  
                  <div className="bg-stone-50 rounded-xl p-3.5 border border-stone-200/60 mb-6 text-xs text-stone-600 space-y-1">
                    <div><strong>所在地:</strong> 大分県別府市観海寺1</div>
                    <div><strong>アクセス:</strong> 大分自動車道別府ＩＣより観海寺方面へ車で５分。ＪＲ別府駅より車で１０分。JR別府駅とホテル間を結ぶ無料シャトルバス有り。</div>
                    <div><strong>参考宿泊料金:</strong> 1名あたり約16,600円〜（時期・プランによる）</div>
                  </div>
                </div>

                <div className="pt-4 border-t border-stone-100 flex flex-col sm:flex-row gap-3">
                  <a
                    href="https://hb.afl.rakuten.co.jp/hgc/54d2a438.4bc4abc2.54d2a439.aa1be583/?pc=https%3A%2F%2Ftravel.rakuten.co.jp%2FHOTEL%2F5547%2F5547.html"
                    target="_blank"
                    rel="sponsored noopener noreferrer"
                    className="flex-1 inline-flex items-center justify-center gap-2 bg-gradient-to-r from-amber-600 to-amber-700 hover:from-amber-700 hover:to-amber-800 text-white font-bold py-3.5 px-4 rounded-xl text-sm transition shadow-sm"
                  >
                    楽天トラベルで空室・プランを見る ➔
                  </a>
                  <a
                    href="https://hb.afl.rakuten.co.jp/hgc/54d2a438.4bc4abc2.54d2a439.aa1be583/?pc=https%3A%2F%2Ftravel.rakuten.co.jp%2Fspecial%2Ffurusato%2F"
                    target="_blank"
                    rel="sponsored noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 bg-stone-900 hover:bg-stone-800 text-amber-300 font-bold py-3.5 px-5 rounded-xl text-xs sm:text-sm transition"
                  >
                    ふるさと納税クーポンを使う
                  </a>
                </div>
              </div>
            </article>
    
          </div>
        </section>

        <FurusatoStepSection />

        {/* 関連特集クロスリンク */}
        <section className="bg-stone-50 rounded-3xl p-8 border border-stone-200/80 mb-16">
          <h2 className="text-lg md:text-xl font-bold font-serif text-stone-800 mb-4">あわせて読みたい関連特集</h2>
          <ul className="grid sm:grid-cols-2 gap-2">

              <li key="furusato-tax-infinity-onsen-sky-ocean-view-stay">
                <Link href="/furusato-tax-infinity-onsen-sky-ocean-view-stay/" className="group flex items-start gap-2 py-2 px-3 rounded-xl hover:bg-amber-50 transition">
                  <span className="text-amber-600 mt-0.5 text-sm shrink-0">▸</span>
                  <span className="text-stone-700 group-hover:text-amber-800 transition text-sm leading-relaxed">【インフィニティ露天風呂×ふるさと納税】空と海が一体化する絶景宿</span>
                </Link>
              </li>
  

              <li key="furusato-tax-private-pool-luxury-suite-villa-stay">
                <Link href="/furusato-tax-private-pool-luxury-suite-villa-stay/" className="group flex items-start gap-2 py-2 px-3 rounded-xl hover:bg-amber-50 transition">
                  <span className="text-amber-600 mt-0.5 text-sm shrink-0">▸</span>
                  <span className="text-stone-700 group-hover:text-amber-800 transition text-sm leading-relaxed">【客室プライベートプール付きヴィラ×ふるさと納税】誰にも邪魔されないおこもり宿</span>
                </Link>
              </li>
  

              <li key="furusato-tax-three-major-night-view-luxury-hotel-stay">
                <Link href="/furusato-tax-three-major-night-view-luxury-hotel-stay/" className="group flex items-start gap-2 py-2 px-3 rounded-xl hover:bg-amber-50 transition">
                  <span className="text-amber-600 mt-0.5 text-sm shrink-0">▸</span>
                  <span className="text-stone-700 group-hover:text-amber-800 transition text-sm leading-relaxed">【日本三大夜景ホテル×ふるさと納税】宝石のような夜景パノラマ宿</span>
                </Link>
              </li>
  

              <li key="furusato-tax-all-inclusive-luxury-onsen-stay">
                <Link href="/furusato-tax-all-inclusive-luxury-onsen-stay/" className="group flex items-start gap-2 py-2 px-3 rounded-xl hover:bg-amber-50 transition">
                  <span className="text-amber-600 mt-0.5 text-sm shrink-0">▸</span>
                  <span className="text-stone-700 group-hover:text-amber-800 transition text-sm leading-relaxed">【オールインクルーシブ温泉宿×ふるさと納税】お酒もカフェも追加料金なしの贅沢ステイ</span>
                </Link>
              </li>
  
          </ul>
        </section>

        {/* ハブページへの誘導フッター */}
        <div className="bg-gradient-to-r from-stone-900 via-amber-950 to-stone-900 text-white rounded-3xl p-8 md:p-10 shadow-xl border border-amber-900/40 text-center mb-12">
          <h2 className="text-xl sm:text-2xl font-bold font-serif mb-3 text-amber-50">もっとお得に旅を楽しむためのハブページへ</h2>
          <p className="text-stone-300 text-xs sm:text-sm mb-6 max-w-xl mx-auto">全国のテーマ別宿特集や、旅行費を最大30％安くする裏ワザを網羅した総合ガイドを公開中。
          </p>
          <Link
            href="/travel-savings-guide/"
            className="inline-flex items-center justify-center gap-2 bg-gradient-to-r from-amber-500 to-orange-500 text-stone-950 font-black px-7 py-3.5 rounded-2xl shadow-xl hover:opacity-95 transition text-sm"
          >
            🏨 旅行節約総合ハブページを見る ➔
          </Link>
        </div>

        {/* フッター */}
        <footer className="text-center text-xs text-stone-400 pt-6 border-t border-stone-200">
          <p>※「海と空に溶け込む圧倒的開放感（絶景インフィニティプール＆ラグジュアリーリゾートホテル×ふるさと納税厳選ガイド熱海・沖縄恩納村・別府）」の掲載情報は最新データに基づいています。日程別の空室状況や配布中クーポンは楽天トラベル各宿ページにてご確認ください。</p>
          <p className="mt-2">
            <Link href="/" className="text-stone-500 hover:text-stone-800 underline transition">旅宿クラウド トップページへ</Link>
          </p>
        </footer>
      </div>
        <section className="bg-white rounded-2xl p-6 md:p-10 shadow-sm border border-stone-200/80 mb-10">
          <div className="flex items-center gap-3 mb-6">
            <div className="w-2.5 h-8 bg-amber-500 rounded-full" />
            <h2 className="text-xl md:text-2xl font-bold text-stone-900">【1泊2日】熱海温泉 熱海後楽園ホテルを拠点にするおすすめ滞在モデルコース</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="border-l-2 border-amber-500 pl-4 md:pl-6 space-y-4">
              <div className="flex items-center gap-2">
                <span className="bg-amber-600 text-white text-xs font-bold px-2.5 py-1 rounded">1日目</span>
                <h3 className="font-bold text-stone-900 text-base md:text-lg">到着〜チェックインと名湯巡り</h3>
              </div>
              <ul className="text-xs md:text-sm text-stone-600 space-y-2 leading-relaxed">
                <li>・<strong className="text-stone-800">14:00〜</strong> 熱海駅よりアクセス。東京から新幹線で50分！熱海駅よりタクシーで約10分。</li>
                <li>・<strong className="text-stone-800">15:30〜</strong> 「熱海温泉 熱海後楽園ホテル」にチェックイン。熱海の夜景と相模灘を眼前に望める絶好のロケーション！源泉を使用した大展望風呂で、ゆっくりと温泉三昧。 窓外に広がる景色を眺めながらチェックイン後の寛ぎ時間を。</li>
                <li>・<strong className="text-stone-800">17:00〜</strong> 「熱海温泉 熱海後楽園ホテル」の大浴場・露天風呂へ。日暮れの静けさの中で湯に浸かり、旅の緊張をゆっくりと解きほぐす。</li>
                <li>・<strong className="text-stone-800">19:00〜</strong> 「熱海温泉 熱海後楽園ホテル」でいただく旬の夕食。地場産の味覚を取り入れたおもてなし料理を五感でじっくり味わう贅沢なひととき。</li>
              </ul>
            </div>
            <div className="border-l-2 border-teal-500 pl-4 md:pl-6 space-y-4">
              <div className="flex items-center gap-2">
                <span className="bg-teal-600 text-white text-xs font-bold px-2.5 py-1 rounded">2日目</span>
                <h3 className="font-bold text-stone-900 text-base md:text-lg">爽快な朝湯〜周辺散策と帰路へ</h3>
              </div>
              <ul className="text-xs md:text-sm text-stone-600 space-y-2 leading-relaxed">
                <li>・<strong className="text-stone-800">07:00〜</strong> 朝の光が差し込む「熱海温泉 熱海後楽園ホテル」の湯船へ。清々しい空気の中で手足を伸ばし、心地よい目覚めを迎える。</li>
                <li>・<strong className="text-stone-800">08:00〜</strong> 「熱海温泉 熱海後楽園ホテル」こだわりの朝食を堪能。炊きたてのごはんや身体に優しい料理で、一日のエネルギーをチャージ。</li>
                <li>・<strong className="text-stone-800">10:00〜</strong> チェックアウト後は宿周辺の散策とショッピングを満喫。地元の名産品やグルメを味わってから余裕をもって帰路につく。</li>
              </ul>
            </div>
          </div>
        </section>

        {/* FAQ Section */}
        <section className="bg-stone-50 rounded-2xl p-6 md:p-10 border border-stone-200/80 mb-10">
          <div className="flex items-center gap-3 mb-6">
            <div className="w-2.5 h-8 bg-amber-500 rounded-full" />
            <h2 className="text-2xl md:text-3xl font-bold text-stone-900">よくある質問（FAQ）と熱海温泉 熱海後楽園ホテルの滞在ポイント</h2>
          </div>
          <div className="space-y-4">
            <details className="bg-white p-4 md:p-6 rounded-xl border border-stone-200/60 group">
              <summary className="font-bold text-stone-900 cursor-pointer flex items-center justify-between text-sm md:text-base">
                <span>Q. 「熱海温泉 熱海後楽園ホテル」へのアクセスや移動方法について</span>
                <span className="text-amber-500 font-bold group-open:rotate-180 transition-transform">▼</span>
              </summary>
              <p className="mt-3 text-xs md:text-sm text-stone-600 leading-relaxed">
                A. 「熱海温泉 熱海後楽園ホテル」へは、東京から新幹線で50分！熱海駅よりタクシーで約10分。最寄りの熱海駅からの経路案内も充実しています。
              </p>
            </details>
            <details className="bg-white p-4 md:p-6 rounded-xl border border-stone-200/60 group">
              <summary className="font-bold text-stone-900 cursor-pointer flex items-center justify-between text-sm md:text-base">
                <span>Q. 「熱海温泉 熱海後楽園ホテル」の魅力や予約時のポイントは？</span>
                <span className="text-amber-500 font-bold group-open:rotate-180 transition-transform">▼</span>
              </summary>
              <p className="mt-3 text-xs md:text-sm text-stone-600 leading-relaxed">
                A. 「熱海温泉 熱海後楽園ホテル」は『熱海の夜景と相模灘を眼前に望める絶好のロケーション！源泉を使用した大展望風呂で、ゆっくりと温泉三昧。 館内の設えを確かめながら、これからの滞在に備えてゆっくり休息する。』という点が旅行者から高く支持されています。連休や人気シーズンは予約が集中しやすいため、空室状況はお早めのチェックが安心です。
              </p>
            </details>
            <details className="bg-white p-4 md:p-6 rounded-xl border border-stone-200/60 group">
              <summary className="font-bold text-stone-900 cursor-pointer flex items-center justify-between text-sm md:text-base">
                <span>Q. プラン選びや宿の比較で意識すべき点は？</span>
                <span className="text-amber-500 font-bold group-open:rotate-180 transition-transform">▼</span>
              </summary>
              <p className="mt-3 text-xs md:text-sm text-stone-600 leading-relaxed">
                A. 「熱海温泉 熱海後楽園ホテル」と「ハレクラニ沖縄」はそれぞれ立地や施設設備に独自の魅力があります。湯巡り重視か、料理やお部屋の寛ぎ重視かなど、今回の旅の目的に合わせてお選びください。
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
            <a href="/winter-iwate-appi-kogen-snow-resort-stay/" className="block p-4 rounded-xl bg-stone-50 hover:bg-amber-50 border border-stone-200 transition group">
              <span className="text-[10px] font-bold text-amber-700 block mb-1">関連特集ガイド</span>
              <span className="text-xs font-bold text-stone-800 group-hover:text-amber-800 leading-relaxed">【12月オープン！安比高原シルキースノー】東北随一のビッグゲレンデと白樺美肌温泉宿5選</span>
            </a>
            <a href="/winter-iwate-sanriku-kotatsu-train-kaisen-stay/" className="block p-4 rounded-xl bg-stone-50 hover:bg-amber-50 border border-stone-200 transition group">
              <span className="text-[10px] font-bold text-amber-700 block mb-1">関連特集ガイド</span>
              <span className="text-xs font-bold text-stone-800 group-hover:text-amber-800 leading-relaxed">【11・12・1月岩手】三陸鉄道こたつ列車の冬絶景と浄土ヶ浜雪景色・名物瓶ドン＆極上三陸あわび・毛ガニを味わう海沿いの名宿5選</span>
            </a>
            <a href="/furusato-tax-hiraizumi-chusonji-genbikei-autumn-stay/" className="block p-4 rounded-xl bg-stone-50 hover:bg-amber-50 border border-stone-200 transition group">
              <span className="text-[10px] font-bold text-amber-700 block mb-1">関連特集ガイド</span>
              <span className="text-xs font-bold text-stone-800 group-hover:text-amber-800 leading-relaxed">平泉・中尊寺金色堂の紅葉ライトアップ＆厳美渓郭公だんご！前沢牛・花巻温泉郷×ふるさと納税厳選ガイド岩手</span>
            </a>
            <a href="/iwate-hiraizumi-chusonji-heritage-stay/" className="block p-4 rounded-xl bg-stone-50 hover:bg-amber-50 border border-stone-200 transition group">
              <span className="text-[10px] font-bold text-amber-700 block mb-1">関連特集ガイド</span>
              <span className="text-xs font-bold text-stone-800 group-hover:text-amber-800 leading-relaxed">岩手・平泉中尊寺＆厳美渓：世界遺産金色堂・空飛ぶだんご＆前沢牛極上宿 厳選ガイド</span>
            </a>
          </div>
          <div className="pt-6 border-t border-stone-100">
            <h3 className="text-xs font-bold text-stone-400 uppercase tracking-wider mb-3">人気の都道府県から宿を探す</h3>
            <div className="flex flex-wrap gap-2">
              <Link
                href="/prefectures/kumamoto/"
                className="text-xs px-3 py-1.5 rounded-lg bg-stone-100 hover:bg-amber-500 hover:text-white text-stone-700 transition font-medium"
              >
                熊本県の宿・温泉
              </Link>
              <Link
                href="/prefectures/okayama/"
                className="text-xs px-3 py-1.5 rounded-lg bg-stone-100 hover:bg-amber-500 hover:text-white text-stone-700 transition font-medium"
              >
                岡山県の宿・温泉
              </Link>
              <Link
                href="/prefectures/iwate/"
                className="text-xs px-3 py-1.5 rounded-lg bg-stone-100 hover:bg-amber-500 hover:text-white text-stone-700 transition font-medium"
              >
                岩手県の宿・温泉
              </Link>
              <Link
                href="/prefectures/chiba/"
                className="text-xs px-3 py-1.5 rounded-lg bg-stone-100 hover:bg-amber-500 hover:text-white text-stone-700 transition font-medium"
              >
                千葉県の宿・温泉
              </Link>
            </div>
          
      <div className="max-w-5xl mx-auto px-4 sm:px-6 my-8">
        <ShareButtons title={"海と空に溶け込む圧倒的開放感！絶景インフィニティプール＆ラグジュアリーリゾートホテル×ふるさと納税厳選ガイド熱海・沖縄恩納村・別府"} url={"https://croud-travel.pages.dev/furusato-tax-resort-infinity-pool-luxury-hotel-stay/"} />
      </div>
      <HubRelatedPosts currentSlug="furusato-tax-resort-infinity-pool-luxury-hotel-stay" />
</div>
        </section>

      </main>
  );
}
