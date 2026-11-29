import ShareButtons from "@/app/components/ShareButtons";
import FurusatoStepSection from "@/app/components/FurusatoStepSection";
import HubRelatedPosts from "@/app/components/HubRelatedPosts";
import React from 'react';
import type { Metadata } from 'next';
import Link from 'next/link';

const baseUrl = process.env.NEXT_PUBLIC_BASE_URL || 'https://croud-travel.pages.dev';

export const metadata: Metadata = {
  title: '満天の星空・天体観測＆星空露天風呂リトリート極上宿×ふるさと納税厳選ガイド阿智村・野辺山高原・石垣島',
  description: '降るような星々の輝きと宇宙の神秘に包まれる！環境省認定「日本一の星空」として名高い長野県阿智村・昼神温泉「信州公共の宿 鶴巻荘」、国立天文台野辺山宇宙電波観測所を擁する日本三選星名所「八ヶ岳グレイスホテル」、',
  keywords: ["満天の星空", "天体観測", "2026年最新", "阿智村", "野辺山高原", "石垣島", "温泉宿"],
  alternates: { canonical: baseUrl + '/furusato-tax-starry-sky-astronomy-night-view-stay/' },
  openGraph: {
    title: '満天の星空・天体観測＆星空露天風呂リトリート極上宿×ふるさと納税厳選ガイド阿智村・野辺山高原・石垣島',
    description: '降るような星々の輝きと宇宙の神秘に包まれる！環境省認定「日本一の星空」として名高い長野県阿智村・昼神温泉「信州公共の宿 鶴巻荘」、国立天文台野辺山宇宙電波観測所を擁する日本三選星名所「八ヶ岳グレイスホテル」、国際ダークスカイ協会認定の星空保護区で南十字星を望む「石垣島ビーチホテルサンシャイン」。天体望遠鏡案内や星空露天風呂を誇る名宿に、楽天ふるさと納税トラベルクーポンで控除上限内で実質2,000円負担・宿泊クーポンで宿泊する完全ガイド。',
    url: baseUrl + '/furusato-tax-starry-sky-astronomy-night-view-stay',
    siteName: '旅宿クラウド',
    type: 'article',
  },
};

export default function FurusatoStarrySkyAstronomyStayPage() {
  const jsonLdBreadcrumb = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'ホーム', item: baseUrl },
      { '@type': 'ListItem', position: 2, name: '旅行節約ハブ', item: baseUrl + '/travel-savings-guide' },
      { '@type': 'ListItem', position: 3, name: '満天の星空観測＆星空露天名宿特集', item: baseUrl + '/furusato-tax-starry-sky-astronomy-night-view-stay' },
    ],
  };


  const jsonLdArticle = {
    "@context": "https://schema.org",
    "@type": "Article",
    "headline": "満天の星空・天体観測＆星空露天風呂リトリート極上宿×ふるさと納税完全ガイド【2026年最新】阿智村・野辺山高原・石垣島",
    "description": "降るような星々の輝きと宇宙の神秘に包まれる！環境省認定「日本一の星空」として名高い長野県阿智村・昼神温泉「信州公共の宿 鶴巻荘」、国立天文台野辺山宇宙電波観測所を擁する日本三選星名所「八ヶ岳グレイスホテル」、国際ダークスカイ協会認定の星空保護区で南十字星を望む「石垣島ビーチホテルサンシャイン」。天体望遠鏡案内や星空露天風呂を誇る名宿に、楽天ふるさと納税トラベルクーポンで控除上限内で実質2,000円負担・宿泊クーポンで宿泊する完全ガイド。",
    "url": "https://croud-travel.pages.dev/furusato-tax-starry-sky-astronomy-night-view-stay/",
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
        dangerouslySetInnerHTML={{ __html: JSON.stringify({"@context":"https://schema.org","@type":"FAQPage","mainEntity":[{"@type":"Question","name":"「昼神温泉 信州公共の宿 鶴巻荘」へのアクセスや移動方法について","acceptedAnswer":{"@type":"Answer","text":"「昼神温泉 信州公共の宿 鶴巻荘」へは、天竜峡駅よりお車にて約３０分（車でお迎えあり）。最寄りの天竜峡駅からの経路案内も充実しています。"}},{"@type":"Question","name":"「昼神温泉 信州公共の宿 鶴巻荘」の魅力や予約時のポイントは？","acceptedAnswer":{"@type":"Answer","text":"「昼神温泉 信州公共の宿 鶴巻荘」は『やわらかな畳敷きの浴場で和の粋と深いやさしさに包まれる、ツルツルの温泉と豊かな自然に囲まれ。』という点が旅行者から高く支持されています。連休や人気シーズンは予約が集中しやすいため、空室状況はお早めのチェックが安心です。"}},{"@type":"Question","name":"プラン選びや宿の比較で意識すべき点は？","acceptedAnswer":{"@type":"Answer","text":"「昼神温泉 信州公共の宿 鶴巻荘」と「八ヶ岳グレイスホテル」はそれぞれ立地や施設設備に独自の魅力があります。湯巡り重視か、料理やお部屋の寛ぎ重視かなど、今回の旅の目的に合わせてお選びください。"}}]}) }}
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
          <span className="text-stone-800 font-medium">満天の星空観測＆星空露天名宿特集</span>
        </nav>

        {/* ヒーローヘッダー */}
        <header className="bg-gradient-to-r from-stone-900 via-amber-950 to-stone-900 text-white rounded-3xl p-8 md:p-12 mb-12 shadow-xl border border-amber-900/40">
          <div className="inline-block px-3.5 py-1 bg-amber-500/20 text-amber-200 border border-amber-400/30 rounded-full text-xs font-semibold mb-4 tracking-wider">
            星空保護区＆満天の星空天体観測名宿特集
          </div>
          <h1 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold font-serif mb-6 leading-tight tracking-tight text-amber-50">満天の星空・天体観測＆星空露天風呂リトリート極上宿×ふるさと納税厳選ガイド阿智村・野辺山高原・石垣島</h1>
          <p className="text-stone-300 text-sm md:text-base lg:text-lg leading-relaxed max-w-4xl mb-6">
            忙しい日常の中でふと見上げる夜空。都市の街明かりにかき消されていた満天の星々が、視界いっぱいに広がる場所があります。環境省の全国星空継続観察で「星が最も輝いて見える場所」第1位に認定された長野県・阿智村。標高1,300mの澄んだ高原の空気と広大な空が広がり、国立天文台の巨大電波望遠鏡が設置されている日本屈指の天体観測の聖地・八ヶ岳野辺山高原。そして日本初の「星空保護区」に認定され、全天88星座のうち84星座や憧れの南十字星を肉眼で観測できる沖縄県・石垣島。湯煙立ち上る露天風呂の湯船に身を委ね、照明を落としたテラスでリクライニングチェアに腰掛けながら天の川の帯を眺める時間は、宇宙の広大さと命の尊さを実感させる唯一無二の感動体験です。人気の星空リゾート宿を、楽天ふるさと納税トラベルクーポン（寄付額の最大30％割引）を使って実質2,000円負担で賢く予約。星の瞬きと静寂に包まれるロマンチックな天体観測旅へ出かけましょう。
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
        <ShareButtons title={"満天の星空・天体観測＆星空露天風呂リトリート極上宿×ふるさと納税厳選ガイド阿智村・野辺山高原・石垣島"} url={"https://croud-travel.pages.dev/furusato-tax-starry-sky-astronomy-night-view-stay/"} />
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
                <h3 className="text-lg md:text-xl font-bold text-stone-900 font-serif">圧倒的な星の数と天の川！条件が揃えば肉眼で流れ星や人工衛星まで観測可能</h3>
              </div>
              <p className="text-stone-600 text-sm md:text-base leading-relaxed pl-11">
                都市部では見ることのできない6等星や淡い天の川のディテールまでくっきりと浮かび上がる暗黒の夜空。新月の前後や空気の澄んだ季節には、数分おきに流れる流れ星や人工衛星の軌跡、星座の全貌を肉眼で捉えることができ、息を呑む感動が広がります。
              </p>
            </div>
  

            <div className="bg-white rounded-2xl p-6 md:p-8 border border-stone-200/80 shadow-xs">
              <div className="flex items-center gap-3 mb-3">
                <span className="w-8 h-8 rounded-full bg-amber-100 text-amber-800 font-bold text-sm flex items-center justify-center shrink-0">
                  02
                </span>
                <h3 className="text-lg md:text-xl font-bold text-stone-900 font-serif">星空ソムリエ・天体望遠鏡付き観測会など専門ガイドによる充実の星空ツアー</h3>
              </div>
              <p className="text-stone-600 text-sm md:text-base leading-relaxed pl-11">
                天体観測に特化した宿では、大型の天体望遠鏡を使った土星の環や木星の縞模様の観察会、星空案内人（星空ソムリエ）による星座解説ツアーが毎夜開催されます。双眼鏡の無料貸出や温かい防寒着、星座早見盤のサービスもあり、初心者でも天体の魅力を深く学べます。
              </p>
            </div>
  

            <div className="bg-white rounded-2xl p-6 md:p-8 border border-stone-200/80 shadow-xs">
              <div className="flex items-center gap-3 mb-3">
                <span className="w-8 h-8 rounded-full bg-amber-100 text-amber-800 font-bold text-sm flex items-center justify-center shrink-0">
                  03
                </span>
                <h3 className="text-lg md:text-xl font-bold text-stone-900 font-serif">暗闇の中で浸かる「星空露天風呂」！波音や森のせせらぎに包まれるリラクゼーション</h3>
              </div>
              <p className="text-stone-600 text-sm md:text-base leading-relaxed pl-11">
                浴場の照明を最小限に落とした星空専用露天風呂では、視界を遮る屋根がなく、首まであたたかい温泉に浸かりながら夜空一面の星を仰ぐことができます。温泉の温もりと夜風の清々しさが織りなす癒やしの空間は、日常のストレスを完全に洗い流してくれます。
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
                  src="https://img.travel.rakuten.co.jp/share/HOTEL/153619/153619.jpg"
                  alt="昼神温泉　信州公共の宿　鶴巻荘"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  loading="eager" fetchPriority="high"
                />
                <div className="absolute top-4 left-4 bg-stone-900/85 text-amber-300 text-xs font-bold px-3 py-1.5 rounded-full backdrop-blur-xs border border-amber-400/30">
                  厳選名宿 第1選
                </div>
                <div className="absolute bottom-4 right-4 bg-amber-500 text-stone-950 text-xs font-black px-3 py-1 rounded-md shadow-md">
                  ★ 4.37 (290件)
                </div>
              </div>

              <div className="p-6 md:p-8 flex-1 flex flex-col justify-between">
                <div>
                  <div className="inline-block text-xs text-amber-800 bg-amber-50 font-semibold px-2.5 py-1 rounded-md mb-2 border border-amber-200/60">
                    長野県阿智村・日本一の星空ナイトツアー拠点と美肌の昼神温泉
                  </div>
                  <h3 className="text-xl md:text-2xl font-bold font-serif text-stone-900 mb-3 leading-snug">昼神温泉　信州公共の宿　鶴巻荘</h3>
                  <p className="text-stone-700 text-sm md:text-base leading-relaxed mb-4 font-normal">
                    環境省認定の「日本一星空が美しい村」長野県阿智村に佇み、名湯・昼神温泉の良質な美肌の湯を湛える温もりある温泉宿。阿智村名物の「天空の楽園 日本一の星空ナイトツアー」へのアクセス拠点として最適で、ゴンドラで標高1,400mの山頂へ登れば、街の光が完全に消えた漆黒の夜空に圧倒的な星の大パノラマが広がります。pH9.7を誇るアルカリ性単純硫黄泉の大浴場で身体をしっとりと潤し、信州牛や地元の山の幸を使った手作り会席に舌鼓を打つ、心癒やされる星空温泉旅が楽しめます。
                  </p>
                  <p className="text-stone-500 text-xs italic bg-stone-50 p-3 rounded-xl border border-stone-100 mb-4 leading-relaxed">
                    「また行きたくなるお宿です。すごく接客態度が良く、ホスピタリティの高いお宿です。「夜の星空観測」は是非とも行くべき。いい企画だと思いました。
                  </p>
                  
                  <div className="bg-stone-50 rounded-xl p-3.5 border border-stone-200/60 mb-6 text-xs text-stone-600 space-y-1">
                    <div><strong>所在地:</strong> 長野県下伊那郡阿智村智里332-4</div>
                    <div><strong>アクセス:</strong> 天竜峡駅よりお車にて約３０分（車でお迎えあり）</div>
                    <div><strong>参考宿泊料金:</strong> 1名あたり約10,000円〜（時期・プランによる）</div>
                  </div>
                </div>

                <div className="pt-4 border-t border-stone-100 flex flex-col sm:flex-row gap-3">
                  <a
                    href="https://hb.afl.rakuten.co.jp/hgc/54d2a438.4bc4abc2.54d2a439.aa1be583/?pc=https%3A%2F%2Ftravel.rakuten.co.jp%2FHOTEL%2F153619%2F153619.html"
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
                  src="https://img.travel.rakuten.co.jp/share/HOTEL/38754/38754.jpg"
                  alt="八ヶ岳グレイスホテル"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  loading="lazy"
                />
                <div className="absolute top-4 left-4 bg-stone-900/85 text-amber-300 text-xs font-bold px-3 py-1.5 rounded-full backdrop-blur-xs border border-amber-400/30">
                  厳選名宿 第2選
                </div>
                <div className="absolute bottom-4 right-4 bg-amber-500 text-stone-950 text-xs font-black px-3 py-1 rounded-md shadow-md">
                  ★ 4.54 (2185件)
                </div>
              </div>

              <div className="p-6 md:p-8 flex-1 flex flex-col justify-between">
                <div>
                  <div className="inline-block text-xs text-amber-800 bg-amber-50 font-semibold px-2.5 py-1 rounded-md mb-2 border border-amber-200/60">
                    長野県南牧村・日本三選星名所・八ヶ岳野辺山高原の全室南向き絶景ホテル
                  </div>
                  <h3 className="text-xl md:text-2xl font-bold font-serif text-stone-900 mb-3 leading-snug">八ヶ岳グレイスホテル</h3>
                  <p className="text-stone-700 text-sm md:text-base leading-relaxed mb-4 font-normal">
                    日本屈指の天体観測地として知られる標高1,300mの八ヶ岳野辺山高原に位置し、全客室から雄大な八ヶ岳連峰のパノラマを望むリゾートホテル。毎夜開催される無料の「星空観察会」では、星空案内人による解説とともに大型天体望遠鏡で惑星や星雲を観察可能。晴天率が非常に高く、肉眼でも満天の星屑と天の川がくっきりと見渡せます。八ヶ岳山麓の新鮮な高原野菜や信州サーモン、上質な甲州ワインを取り入れたディナーも大好評で、星と大自然を愛する旅人に愛され続けています。
                  </p>
                  <p className="text-stone-500 text-xs italic bg-stone-50 p-3 rounded-xl border border-stone-100 mb-4 leading-relaxed">
                    「雨でも星ソムリエの解説で大満足!満点の星空を見たくて予約しましたが、あいにく一晩中、雨でした。しかし、このホテルの売りの星ソムリエの方が、室内の簡易プラネタリウムで、ここから見える夜空を開設してい… 投」
                  </p>
                  
                  <div className="bg-stone-50 rounded-xl p-3.5 border border-stone-200/60 mb-6 text-xs text-stone-600 space-y-1">
                    <div><strong>所在地:</strong> 長野県南佐久郡南牧村野辺山217-1</div>
                    <div><strong>アクセス:</strong> 野辺山駅より車で約5分（無料送迎あり・予約制／お電話または公式HPのご予約フォームより） 中央道・長坂ICより約20分</div>
                    <div><strong>参考宿泊料金:</strong> 1名あたり約10,200円〜（時期・プランによる）</div>
                  </div>
                </div>

                <div className="pt-4 border-t border-stone-100 flex flex-col sm:flex-row gap-3">
                  <a
                    href="https://hb.afl.rakuten.co.jp/hgc/54d2a438.4bc4abc2.54d2a439.aa1be583/?pc=https%3A%2F%2Ftravel.rakuten.co.jp%2FHOTEL%2F38754%2F38754.html"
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
                  src="https://img.travel.rakuten.co.jp/share/HOTEL/13633/13633.jpg"
                  alt="石垣島ビーチホテルサンシャイン＜石垣島＞"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  loading="lazy"
                />
                <div className="absolute top-4 left-4 bg-stone-900/85 text-amber-300 text-xs font-bold px-3 py-1.5 rounded-full backdrop-blur-xs border border-amber-400/30">
                  厳選名宿 第3選
                </div>
                <div className="absolute bottom-4 right-4 bg-amber-500 text-stone-950 text-xs font-black px-3 py-1 rounded-md shadow-md">
                  ★ 4.54 (380件)
                </div>
              </div>

              <div className="p-6 md:p-8 flex-1 flex flex-col justify-between">
                <div>
                  <div className="inline-block text-xs text-amber-800 bg-amber-50 font-semibold px-2.5 py-1 rounded-md mb-2 border border-amber-200/60">
                    沖縄県石垣市・日本初の星空保護区に輝く南十字星とオーシャンフロントステイ
                  </div>
                  <h3 className="text-xl md:text-2xl font-bold font-serif text-stone-900 mb-3 leading-snug">石垣島ビーチホテルサンシャイン＜石垣島＞</h3>
                  <p className="text-stone-700 text-sm md:text-base leading-relaxed mb-4 font-normal">
                    国際ダークスカイ協会により日本で初めて認定された「星空保護区」西表石垣国立公園内に位置し、東シナ海を望む絶好のオーシャンフロントリゾート。ホテルの星空テラスや海へと繋がるインフィニティプールからは、南国の心地よい潮風を感じながら、全天88星座中84星座と憧れの「南十字星」を観測できます。客室はバルコニー付きで穏やかな波音が心地よい寛ぎの空間。石垣牛のステーキや島野菜、近海魚のフレンチ・郷土ディナーとともに、南国の星空バカンスを満喫できます。
                  </p>
                  <p className="text-stone-500 text-xs italic bg-stone-50 p-3 rounded-xl border border-stone-100 mb-4 leading-relaxed">
                    「海と空を望む絶景とプールで癒やされる台風の影響で急遽西表島から石垣島に退避することになり、2泊3日で予約させていただきました。中庭のプールと海との一体感がとても気持ちよかったです。また、新…」
                  </p>
                  
                  <div className="bg-stone-50 rounded-xl p-3.5 border border-stone-200/60 mb-6 text-xs text-stone-600 space-y-1">
                    <div><strong>所在地:</strong> 沖縄県石垣市新川2484</div>
                    <div><strong>アクセス:</strong> 新石垣空港からタクシーで約30分（約4,500円）離島ターミナル（石垣港）からバスまたはタクシーで約12分の好立地</div>
                    <div><strong>参考宿泊料金:</strong> 1名あたり約6,600円〜（時期・プランによる）</div>
                  </div>
                </div>

                <div className="pt-4 border-t border-stone-100 flex flex-col sm:flex-row gap-3">
                  <a
                    href="https://hb.afl.rakuten.co.jp/hgc/54d2a438.4bc4abc2.54d2a439.aa1be583/?pc=https%3A%2F%2Ftravel.rakuten.co.jp%2FHOTEL%2F13633%2F13633.html"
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

              <li key="furusato-tax-starry-sky-open-air-bath-observatory-stay">
                <Link href="/furusato-tax-starry-sky-open-air-bath-observatory-stay/" className="group flex items-start gap-2 py-2 px-3 rounded-xl hover:bg-amber-50 transition">
                  <span className="text-amber-600 mt-0.5 text-sm shrink-0">▸</span>
                  <span className="text-stone-700 group-hover:text-amber-800 transition text-sm leading-relaxed">【満天の星空露天風呂×ふるさと納税】天文台併設＆星降る夜の極上宿</span>
                </Link>
              </li>
  

              <li key="furusato-tax-sea-of-clouds-sky-terrace-hotel-stay">
                <Link href="/furusato-tax-sea-of-clouds-sky-terrace-hotel-stay/" className="group flex items-start gap-2 py-2 px-3 rounded-xl hover:bg-amber-50 transition">
                  <span className="text-amber-600 mt-0.5 text-sm shrink-0">▸</span>
                  <span className="text-stone-700 group-hover:text-amber-800 transition text-sm leading-relaxed">【雲海テラス＆天空リゾート×ふるさと納税】奇跡の絶景に包まれる感動ステイ</span>
                </Link>
              </li>
  

              <li key="furusato-tax-remote-island-luxury-resort-stay">
                <Link href="/furusato-tax-remote-island-luxury-resort-stay/" className="group flex items-start gap-2 py-2 px-3 rounded-xl hover:bg-amber-50 transition">
                  <span className="text-amber-600 mt-0.5 text-sm shrink-0">▸</span>
                  <span className="text-stone-700 group-hover:text-amber-800 transition text-sm leading-relaxed">【大人の隠れ家・極上の離島リゾート】日常を完全遮断する南国アイランドステイ</span>
                </Link>
              </li>
  

              <li key="furusato-tax-three-major-night-view-luxury-hotel-stay">
                <Link href="/furusato-tax-three-major-night-view-luxury-hotel-stay/" className="group flex items-start gap-2 py-2 px-3 rounded-xl hover:bg-amber-50 transition">
                  <span className="text-amber-600 mt-0.5 text-sm shrink-0">▸</span>
                  <span className="text-stone-700 group-hover:text-amber-800 transition text-sm leading-relaxed">【日本三大夜景ホテル×ふるさと納税】宝石を散りばめたような天空パノラマ名宿</span>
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
          <p>※「満天の星空・天体観測＆星空露天風呂リトリート極上宿×ふるさと納税厳選ガイド阿智村・野辺山高原・石垣島」の掲載情報は最新データに基づいています。日程別の空室状況や配布中クーポンは楽天トラベル各宿ページにてご確認ください。</p>
          <p className="mt-2">
            <Link href="/" className="text-stone-500 hover:text-stone-800 underline transition">旅宿クラウド トップページへ</Link>
          </p>
        </footer>
      </div>
        <section className="bg-white rounded-2xl p-6 md:p-10 shadow-sm border border-stone-200/80 mb-10">
          <div className="flex items-center gap-3 mb-6">
            <div className="w-2.5 h-8 bg-amber-500 rounded-full" />
            <h2 className="text-xl md:text-2xl font-bold text-stone-900">【1泊2日】昼神温泉 信州公共の宿 鶴巻荘を拠点にするおすすめ滞在モデルコース</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="border-l-2 border-amber-500 pl-4 md:pl-6 space-y-4">
              <div className="flex items-center gap-2">
                <span className="bg-amber-600 text-white text-xs font-bold px-2.5 py-1 rounded">1日目</span>
                <h3 className="font-bold text-stone-900 text-base md:text-lg">到着〜チェックインと名湯巡り</h3>
              </div>
              <ul className="text-xs md:text-sm text-stone-600 space-y-2 leading-relaxed">
                <li>・<strong className="text-stone-800">14:00〜</strong> 天竜峡駅よりアクセス。天竜峡駅よりお車にて約３０分（車でお迎えあり）。</li>
                <li>・<strong className="text-stone-800">15:30〜</strong> 「昼神温泉 信州公共の宿 鶴巻荘」にチェックイン。やわらかな畳敷きの浴場で和の粋と深いやさしさに包まれる、ツルツルの温泉と豊かな自然に囲まれた純和風宿が魅力の一軒。客室で荷物をほどいて穏やかな午後のひとときを。</li>
                <li>・<strong className="text-stone-800">17:00〜</strong> 「昼神温泉 信州公共の宿 鶴巻荘」の大浴場・露天風呂へ。日暮れの静けさの中で湯に浸かり、旅の緊張をゆっくりと解きほぐす。</li>
                <li>・<strong className="text-stone-800">19:00〜</strong> 「昼神温泉 信州公共の宿 鶴巻荘」でいただく旬の夕食。地場産の味覚を取り入れたおもてなし料理を五感でじっくり味わう贅沢なひととき。</li>
              </ul>
            </div>
            <div className="border-l-2 border-teal-500 pl-4 md:pl-6 space-y-4">
              <div className="flex items-center gap-2">
                <span className="bg-teal-600 text-white text-xs font-bold px-2.5 py-1 rounded">2日目</span>
                <h3 className="font-bold text-stone-900 text-base md:text-lg">爽快な朝湯〜周辺散策と帰路へ</h3>
              </div>
              <ul className="text-xs md:text-sm text-stone-600 space-y-2 leading-relaxed">
                <li>・<strong className="text-stone-800">07:00〜</strong> 朝の光が差し込む「昼神温泉 信州公共の宿 鶴巻荘」の湯船へ。清々しい空気の中で手足を伸ばし、心地よい目覚めを迎える。</li>
                <li>・<strong className="text-stone-800">08:00〜</strong> 「昼神温泉 信州公共の宿 鶴巻荘」こだわりの朝食を堪能。炊きたてのごはんや身体に優しい料理で、一日のエネルギーをチャージ。</li>
                <li>・<strong className="text-stone-800">10:00〜</strong> チェックアウト後は宿周辺の散策とショッピングを満喫。地元の名産品やグルメを味わってから余裕をもって帰路につく。</li>
              </ul>
            </div>
          </div>
        </section>

        {/* FAQ Section */}
        <section className="bg-stone-50 rounded-2xl p-6 md:p-10 border border-stone-200/80 mb-10">
          <div className="flex items-center gap-3 mb-6">
            <div className="w-2.5 h-8 bg-amber-500 rounded-full" />
            <h2 className="text-2xl md:text-3xl font-bold text-stone-900">よくある質問（FAQ）と昼神温泉 信州公共の宿 鶴巻荘の滞在ポイント</h2>
          </div>
          <div className="space-y-4">
            <details className="bg-white p-4 md:p-6 rounded-xl border border-stone-200/60 group">
              <summary className="font-bold text-stone-900 cursor-pointer flex items-center justify-between text-sm md:text-base">
                <span>Q. 「昼神温泉 信州公共の宿 鶴巻荘」へのアクセスや移動方法について</span>
                <span className="text-amber-500 font-bold group-open:rotate-180 transition-transform">▼</span>
              </summary>
              <p className="mt-3 text-xs md:text-sm text-stone-600 leading-relaxed">
                A. 「昼神温泉 信州公共の宿 鶴巻荘」へは、天竜峡駅よりお車にて約３０分（車でお迎えあり）。最寄りの天竜峡駅からの経路案内も充実しています。
              </p>
            </details>
            <details className="bg-white p-4 md:p-6 rounded-xl border border-stone-200/60 group">
              <summary className="font-bold text-stone-900 cursor-pointer flex items-center justify-between text-sm md:text-base">
                <span>Q. 「昼神温泉 信州公共の宿 鶴巻荘」の魅力や予約時のポイントは？</span>
                <span className="text-amber-500 font-bold group-open:rotate-180 transition-transform">▼</span>
              </summary>
              <p className="mt-3 text-xs md:text-sm text-stone-600 leading-relaxed">
                A. 「昼神温泉 信州公共の宿 鶴巻荘」は『やわらかな畳敷きの浴場で和の粋と深いやさしさに包まれる、ツルツルの温泉と豊かな自然に囲まれた純和風宿。』という点が旅行者から高く支持されています。連休や人気シーズンは予約が集中しやすいため、空室状況はお早めのチェックが安心です。
              </p>
            </details>
            <details className="bg-white p-4 md:p-6 rounded-xl border border-stone-200/60 group">
              <summary className="font-bold text-stone-900 cursor-pointer flex items-center justify-between text-sm md:text-base">
                <span>Q. プラン選びや宿の比較で意識すべき点は？</span>
                <span className="text-amber-500 font-bold group-open:rotate-180 transition-transform">▼</span>
              </summary>
              <p className="mt-3 text-xs md:text-sm text-stone-600 leading-relaxed">
                A. 「昼神温泉 信州公共の宿 鶴巻荘」と「八ヶ岳グレイスホテル」はそれぞれ立地や施設設備に独自の魅力があります。湯巡り重視か、料理やお部屋の寛ぎ重視かなど、今回の旅の目的に合わせてお選びください。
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
            <a href="/nagano-karuizawa-kyu-stay/" className="block p-4 rounded-xl bg-stone-50 hover:bg-amber-50 border border-stone-200 transition group">
              <span className="text-[10px] font-bold text-amber-700 block mb-1">関連特集ガイド</span>
              <span className="text-xs font-bold text-stone-800 group-hover:text-amber-800 leading-relaxed">長野・旧軽井沢＆中軽井沢：雲場池・ハルニレテラス＆高原リゾート宿 厳選ガイド</span>
            </a>
            <a href="/nagano-shibu-solo-retreat-retro-kyutou-onsen-stay/" className="block p-4 rounded-xl bg-stone-50 hover:bg-amber-50 border border-stone-200 transition group">
              <span className="text-[10px] font-bold text-amber-700 block mb-1">関連特集ガイド</span>
              <span className="text-xs font-bold text-stone-800 group-hover:text-amber-800 leading-relaxed">信州・渋温泉ひとり旅・石畳小路と九湯巡りおこもり：厄除巡浴外湯めぐり・登録有形文化財の街並み・信州牛朴葉味噌！レトロ温泉街厳選3宿</span>
            </a>
            <a href="/nagano-yudanaka-solo-retreat-onsen-stay/" className="block p-4 rounded-xl bg-stone-50 hover:bg-amber-50 border border-stone-200 transition group">
              <span className="text-[10px] font-bold text-amber-700 block mb-1">関連特集ガイド</span>
              <span className="text-xs font-bold text-stone-800 group-hover:text-amber-800 leading-relaxed">信州湯田中温泉ひとり旅・開湯千三百年おこもり：長命長寿の霊泉・スノーモンキー拠点・信州郷土会席！志賀高原の麓で静寂にととのう厳選3宿</span>
            </a>
            <a href="/winter-nagano-bessho-onsen-shinshu-beef-heritage-stay/" className="block p-4 rounded-xl bg-stone-50 hover:bg-amber-50 border border-stone-200 transition group">
              <span className="text-[10px] font-bold text-amber-700 block mb-1">関連特集ガイド</span>
              <span className="text-xs font-bold text-stone-800 group-hover:text-amber-800 leading-relaxed">【11・12月長野・信州 別所温泉の古湯情緒と北向観音初冬参拝】極上信州プレミアム牛＆名湯掛け流し硫黄泉で寛ぐ老舗旅館5選</span>
            </a>
          </div>
          <div className="pt-6 border-t border-stone-100">
            <h3 className="text-xs font-bold text-stone-400 uppercase tracking-wider mb-3">人気の都道府県から宿を探す</h3>
            <div className="flex flex-wrap gap-2">
              <Link
                href="/prefectures/wakayama/"
                className="text-xs px-3 py-1.5 rounded-lg bg-stone-100 hover:bg-amber-500 hover:text-white text-stone-700 transition font-medium"
              >
                和歌山県の宿・温泉
              </Link>
              <Link
                href="/prefectures/shimane/"
                className="text-xs px-3 py-1.5 rounded-lg bg-stone-100 hover:bg-amber-500 hover:text-white text-stone-700 transition font-medium"
              >
                島根県の宿・温泉
              </Link>
              <Link
                href="/prefectures/nara/"
                className="text-xs px-3 py-1.5 rounded-lg bg-stone-100 hover:bg-amber-500 hover:text-white text-stone-700 transition font-medium"
              >
                奈良県の宿・温泉
              </Link>
              <Link
                href="/prefectures/osaka/"
                className="text-xs px-3 py-1.5 rounded-lg bg-stone-100 hover:bg-amber-500 hover:text-white text-stone-700 transition font-medium"
              >
                大阪府の宿・温泉
              </Link>
            </div>
          
      <div className="max-w-5xl mx-auto px-4 sm:px-6 my-8">
        <ShareButtons title={"満天の星空・天体観測＆星空露天風呂リトリート極上宿×ふるさと納税厳選ガイド阿智村・野辺山高原・石垣島"} url={"https://croud-travel.pages.dev/furusato-tax-starry-sky-astronomy-night-view-stay/"} />
      </div>
      <HubRelatedPosts currentSlug="furusato-tax-starry-sky-astronomy-night-view-stay" />
</div>
        </section>

      </main>
  );
}
