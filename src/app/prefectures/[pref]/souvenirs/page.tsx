import fs from "fs";
import path from "path";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Metadata } from "next";
import { getPrefectureBySlug, PREFECTURES_DATA } from "@/data/prefecturesData";

export const dynamicParams = false;

export async function generateStaticParams() {
  return PREFECTURES_DATA.map((pref) => ({ pref: pref.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ pref: string }> }): Promise<Metadata> {
  const { pref } = await params;
  const prefInfo = getPrefectureBySlug(pref);
  const baseUrl = process.env.NEXT_PUBLIC_BASE_URL || 'https://croud-travel.pages.dev';

  if (!prefInfo) return { title: "Souvenirs情報が見つかりません" };

  return {
    title: prefInfo.slug === "iwate" ? "【2026年最新】岩手県の名産・人気お土産・銘菓おすすめ比較ランキング | 旅宿クラウド" : `【2026年最新】${prefInfo.name}の人気お土産・銘菓・名物おすすめ比較ランキング | 旅宿クラウド`,
    description: `${prefInfo.name}で絶対買いたい人気お土産・有名銘菓・ご当地グルメを徹底比較。${prefInfo.souvenirs.slice(0, 3).map((s) => s.name).join("、")}など定番から話題の手土産まで、買える場所や日持ち、おすすめシーンをプロが解説します。`,
    keywords: [prefInfo.name, "お土産", "銘菓", "特産品", "手土産", "名物", "ランキング", "観光", "楽天トラベル"],
    alternates: {
      canonical: `${baseUrl}/prefectures/${prefInfo.slug}/souvenirs/`,
    },
    openGraph: {
      title: `${prefInfo.name}の人気お土産・銘菓・名物おすすめ比較ランキング`,
      description: `${prefInfo.name}の失敗しない名物お土産・銘菓をプロが徹底比較！`,
      url: `${baseUrl}/prefectures/${prefInfo.slug}/souvenirs/`,
      siteName: "旅宿クラウド",
      images: prefInfo.bannerImage ? [{ url: prefInfo.bannerImage, alt: `${prefInfo.name} お土産` }] : [],
    },
  };
}

export default async function PrefectureSouvenirsPage({ params }: { params: Promise<{ pref: string }> }) {
  const { pref } = await params;
  const prefInfo = getPrefectureBySlug(pref);

  if (!prefInfo) notFound();

  const baseUrl = process.env.NEXT_PUBLIC_BASE_URL || 'https://croud-travel.pages.dev';

  // JSON-LD
  const jsonLdBreadcrumb = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    "itemListElement": [
      { "@type": "ListItem", "position": 1, "name": "ホーム", "item": baseUrl },
      { "@type": "ListItem", "position": 2, "name": "都道府県一覧", "item": `${baseUrl}/prefectures` },
      { "@type": "ListItem", "position": 3, "name": `${prefInfo.name}観光ハブ`, "item": `${baseUrl}/prefectures/${prefInfo.slug}/` },
      { "@type": "ListItem", "position": 4, "name": `${prefInfo.name}お土産・銘菓特集`, "item": `${baseUrl}/prefectures/${prefInfo.slug}/souvenirs/` }
    ]
  };

  const jsonLdItemList = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    "name": `${prefInfo.name}のお土産・銘菓おすすめランキング`,
    "itemListElement": prefInfo.souvenirs.map((item, index) => ({
      "@type": "ListItem",
      "position": index + 1,
      "name": item.name,
      "description": item.description
    }))
  };

  const faqList = [
    {
      q: `${prefInfo.name}のお土産は主要駅や空港、どこでまとめて買うのが最もおすすめですか？`,
      a: `${prefInfo.name}の主要ターミナル駅やお土産売店、空港のショップには本ページで紹介している定番銘菓から限定手土産まで一堂に揃っています。旅行最終日にまとめて購入すると荷物にならずスムーズです。`
    },
    {
      q: `職場や大人数へ配る用として日持ちする${prefInfo.name}のお土産はどれですか？`,
      a: `個包装された焼き菓子やラングドシャ、煎餅・スナック類が日持ち（常温で2週間〜1ヶ月以上）し、職場へのばらまき用手土産として圧倒的に支持されています。`
    },
    {
      q: `${prefInfo.name}でしか買えない期間限定や地域限定のお土産はありますか？`,
      a: `季節限定のフルーツを使ったスイーツや、特定の直営店・空港限定パッケージの商品が多数販売されています。旅先で見かけたら早めの購入がおすすめです。`
    }
  ];

  
  return (
    <div className="space-y-10 max-w-4xl mx-auto">
      {/* 構造化データ */}
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLdBreadcrumb) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLdItemList) }} />
      {/* パンくずリスト */}
      <nav aria-label="Breadcrumb" className="text-xs font-bold text-teal-900/60 flex items-center flex-wrap gap-2">
        <Link href="/" className="hover:text-teal-800 transition">ホーム</Link>
        <span>/</span>
        <Link href="/prefectures/" className="hover:text-teal-800 transition">都道府県一覧</Link>
        <span>/</span>
        <Link href={`/prefectures/${prefInfo.slug}/`} className="hover:text-teal-800 transition">{prefInfo.name}</Link>
        <span>/</span>
        <span className="text-emerald-950 font-bold">人気お土産・銘菓・名物ガイド</span>
      </nav>

      {/* ヒーローヘッダー */}
      <header className="relative rounded-3xl overflow-hidden bg-gradient-to-br from-emerald-900 via-teal-950 to-emerald-950 p-8 md:p-12 text-white shadow-xl space-y-6">
        <div className="flex flex-wrap items-center gap-3">
          <span className="text-[10px] font-extrabold tracking-widest bg-emerald-400 text-emerald-950 px-3.5 py-1 rounded-full uppercase shadow">
            2026年最新 保存版 🛍️
          </span>
          <span className="text-xs font-bold text-emerald-200 bg-white/10 px-3 py-1 rounded-full border border-white/20">
            {prefInfo.name}厳選 お土産＆銘菓
          </span>
        </div>

        <h1 className="text-3xl md:text-5xl font-black font-journal-serif leading-tight text-white">{prefInfo.name}の人気お土産・銘菓・特産品おすすめ比較ランキング</h1>
        <div className="my-2 flex items-center gap-2">
          <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded text-[11px] font-bold bg-stone-100 text-stone-600 border border-stone-200">
            <span>PR</span>
            <span>※本記事にはプロモーション（広告）が含まれています。</span>
          </span>
          <span className="text-xs text-stone-500 font-bold ml-2">最終更新日: 2026年11月30日</span>
        </div>

        <p className="text-emerald-100/90 text-xs md:text-sm max-w-3xl leading-relaxed font-medium">
          {prefInfo.name}旅行の思い出や大切な方への手土産としてぜひ失敗しない人気お土産を厳選比較！長年愛される伝統の和菓子・名物銘菓から、SNSやメディアで話題のおしゃれな洋菓子・スイーツ、職場へ配りやすい常温・個包装のばらまき土産、お酒のお供に最高な特産グルメまで徹底紹介します。
        </p>
      </header>

      {/* イントロダクション＆比較・選び方ガイド（長文SEOコンテンツ） */}
      <article className="bg-white border border-emerald-950/10 rounded-3xl p-6 md:p-10 space-y-6 shadow-sm leading-relaxed text-sm md:text-base text-emerald-950/90">
        <h2 className="text-2xl font-black font-journal-serif text-emerald-950 border-b border-emerald-200 pb-3 flex items-center gap-2"><span></span><span>{prefInfo.name}のお土産選びで失敗しないための3つのチェックポイント</span></h2>

        <p className="text-sm leading-relaxed">
          {prefInfo.name}には魅力的な銘菓や名産品が溢れており、いざお土産売り場へ行くとどれを選ぶべきか迷ってしまいがちです。贈る相手や用途に合わせた最適なお土産を選ぶための重要ポイントをまとめました。
        </p>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pt-2">
          <div className="p-5 rounded-2xl bg-emerald-50/60 border border-emerald-200 space-y-2">
            <span className="text-xs font-extrabold text-emerald-800 bg-emerald-200/60 px-2.5 py-0.5 rounded-full block w-fit">ポイント1</span>
            <h3 className="font-bold text-emerald-950 text-base">賞味期限・日持ちと保存方法</h3>
            <p className="text-xs text-emerald-950/80">職場や親戚への配り用には常温で2週間以上日持ちする個包装タイプが安全です。生菓子は自分用や当日〜翌日用として手配しましょう。</p>
          </div>
          <div className="p-5 rounded-2xl bg-emerald-50/60 border border-emerald-200 space-y-2">
            <span className="text-xs font-extrabold text-emerald-800 bg-emerald-200/60 px-2.5 py-0.5 rounded-full block w-fit">ポイント2</span>
            <h3 className="font-bold text-emerald-950 text-base">地場食材・特産品の配合度</h3>
            <p className="text-xs text-emerald-950/80">{prefInfo.name}特産の高級フルーツや名産品、地場産のバターや抹茶などがふんだんに使われているかでご当地感が変わります。</p>
          </div>
          <div className="p-5 rounded-2xl bg-emerald-50/60 border border-emerald-200 space-y-2">
            <span className="text-xs font-extrabold text-emerald-800 bg-emerald-200/60 px-2.5 py-0.5 rounded-full block w-fit">ポイント3</span>
            <h3 className="font-bold text-emerald-950 text-base">個包装パッケージのデザイン</h3>
            <p className="text-xs text-emerald-950/80">洗練されたデザインや和モダンなパッケージは、目上の方や大切な友人への贈答品として高い満足感を与えてくれます。</p>
          </div>
        </div>
      </article>

      {/* お土産ランキング比較表 */}
      <section className="bg-emerald-50/40 border border-emerald-300/40 rounded-3xl p-6 md:p-8 space-y-6 shadow-sm">
        <h2 className="text-xl md:text-2xl font-black font-journal-serif text-emerald-950 flex items-center gap-2"><span>【一目でわかる】{prefInfo.name}のおすすめ人気お土産比較一覧表</span></h2>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs md:text-sm border-collapse bg-white rounded-2xl overflow-hidden shadow-sm">
            <thead>
              <tr className="bg-emerald-900 text-white font-bold">
                <th className="p-3.5 border-b border-emerald-800">順位 / 商品名</th>
                <th className="p-3.5 border-b border-emerald-800">ジャンル・カテゴリ</th>
                <th className="p-3.5 border-b border-emerald-800">おすすめ用途・贈り先</th>
                <th className="p-3.5 border-b border-emerald-800">商品の魅力と味わいの特徴</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-emerald-100">
              {prefInfo.souvenirs.map((item, i) => (
                <tr key={i} className="hover:bg-emerald-50/50 transition">
                  <td className="p-3.5 font-bold text-emerald-950">
                    <span className="inline-block w-5 h-5 rounded-full bg-emerald-700 text-white text-[10px] text-center leading-5 mr-2 font-black">
                      {i + 1}
                    </span>
                    {item.name}
                  </td>
                  <td className="p-3.5 font-semibold text-emerald-900">{item.category}</td>
                  <td className="p-3.5 font-bold text-teal-800">職場ばらまき / ご自宅用 / 贈答用</td>
                  <td className="p-3.5 text-emerald-950/80">{item.description}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* 各お土産の詳細ルポ・比較分析 */}
      <section className="space-y-8">
        <h2 className="text-2xl font-black font-journal-serif text-emerald-950 border-b border-emerald-950/10 pb-4">{prefInfo.name}の人気お土産・銘菓 詳細比較ガイド</h2>

        <div className="space-y-8">
          {prefInfo.souvenirs.map((item, i) => (
            <article key={i} className="bg-white border border-emerald-200 rounded-3xl p-6 md:p-8 space-y-4 shadow-sm hover:shadow-md transition">
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-emerald-100 pb-3">
                <div className="flex items-center gap-2">
                  <span className="bg-emerald-800 text-white text-xs font-black px-3 py-1 rounded-full">
                    第{i + 1}位
                  </span>
                  <span className="text-xs font-extrabold text-emerald-800 bg-emerald-100 px-3 py-1 rounded-full">
                    {item.category}
                  </span>
                </div>
                <span className="text-xs font-bold text-emerald-900 bg-emerald-50 px-3 py-1 rounded-lg border border-emerald-200">
                  ご当地名産・王道チョイス
                </span>
              </div>

              <h3 className="text-xl md:text-2xl font-black font-journal-serif text-emerald-950">{item.name}</h3>

              <div className="prose prose-emerald max-w-none text-xs md:text-sm text-emerald-950/80 leading-relaxed space-y-3">
                <p>{item.description}</p>
                <p>
                  {prefInfo.name}のお土産選びで迷ったら、まず第一候補にあげるべき大ヒット商品です。素材本来の風味を活かし、熟練の職人技や最新の製法によって一口食べた瞬間に広がる豊かな味わいに仕上げられています。お子様からご年配の方まで幅広く喜ばれる万能な美味しさが魅力です。
                </p>
                <p>
                  【購入のおすすめスポット】主要駅のお土産売り場や空港、観光地中心部の直営店にて買い求めることができます。まとめ買いもしやすく、旅行の締めくくりのお買い物にぴったりです。
                </p>
              </div>

              <div className="pt-4 border-t border-emerald-100 flex flex-wrap items-center justify-between gap-4 text-xs font-bold text-emerald-950">
                <span>📍 主な取扱店: {prefInfo.name}主要駅・空港・お土産店</span>
                <Link
                  href={`/prefectures/${prefInfo.slug}/`}
                  className="text-teal-800 hover:underline flex items-center gap-1 font-extrabold"
                >
                  <span>{prefInfo.name}の周辺宿・観光ガイドを見る</span>
                  <span>→</span>
                </Link>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* FAQセクション */}
      <section className="bg-white border border-emerald-950/10 rounded-3xl p-6 md:p-10 shadow-sm space-y-6">
        <h2 className="text-xl md:text-2xl font-black font-journal-serif text-emerald-950 flex items-center gap-2"><span>{prefInfo.name}のお土産購入に関するよくある質問（FAQ）</span></h2>
        <div className="space-y-4">
          {faqList.map((faq, idx) => (
            <div key={idx} className="p-5 rounded-2xl bg-emerald-50/40 border border-emerald-200/60 space-y-2">
              <h3 className="text-sm font-bold text-emerald-950 flex items-start gap-2"><span className="text-emerald-800 font-extrabold">Q.</span><span>{faq.q}</span></h3>
              <p className="text-xs text-emerald-950/80 leading-relaxed pl-6">
                {faq.a}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* ボトムナビゲーション */}
      <section className="p-8 rounded-3xl bg-emerald-950 text-white text-center space-y-4 shadow-xl">
        <h2 className="text-xl font-black font-journal-serif">{prefInfo.name}の旅をもっと豊かに</h2>
        <p className="text-xs text-emerald-100 max-w-xl mx-auto leading-relaxed">
          お土産をチェックした後は、{prefInfo.name}の絶景カフェや極上の地酒・日本酒、そして快適な滞在を叶える厳選宿をチェックしましょう。
        </p>
        <div className="flex flex-wrap justify-center gap-3 pt-2">
          <Link
            href={`/prefectures/${prefInfo.slug}/cafes`}
            className="px-6 py-3 text-xs font-bold text-amber-950 bg-amber-100 hover:bg-amber-200 rounded-xl transition shadow"
          >
            ☕ 絶景カフェ＆スイーツランキングを見る
          </Link>
          <Link
            href={`/prefectures/${prefInfo.slug}/sakes`}
            className="px-6 py-3 text-xs font-bold text-white bg-indigo-900 hover:bg-indigo-800 rounded-xl transition shadow border border-indigo-700"
          >
            🍶 銘酒・地酒ランキングを見る
          </Link>
          <Link
            href={`/prefectures/${prefInfo.slug}/`}
            className="px-6 py-3 text-xs font-bold text-white bg-emerald-800 hover:bg-emerald-700 rounded-xl transition shadow"
          >
            🗾 {prefInfo.name}観光＆宿ハブへ戻る
          </Link>
        </div>
      </section>
      <div className="my-8 max-w-5xl mx-auto px-4 sm:px-6">
        <h2 className="text-xl md:text-2xl font-bold text-stone-900 border-b border-amber-300 pb-2 mb-4 flex items-center gap-2">
          <span>❓</span> Souvenirs情報が見つかりませんの旅行・宿泊先選びで失敗しないためのポイントは？
        </h2>
        <div className="p-4 md:p-5 rounded-2xl bg-amber-50/70 border border-amber-200 text-stone-800 text-sm leading-relaxed">
          <p className="font-bold text-amber-950 mb-1 flex items-center gap-1.5">💡 旅の専門家による結論とアドバイス</p>
          <p>【結論】旅の目的に応じて「温泉の泉質・眺望」「地産地消の旬の味覚」「主要観光地へのアクセスの良さ」を事前に比較し、楽天トラベルの口コミ評価4.0以上の高評価宿を選ぶことが満足度を高める最大の鍵です。</p>
        </div>
      </div>
      {prefInfo.slug === "aomori" && (<section className="my-8 max-w-5xl mx-auto px-4 sm:px-6 space-y-4"><h2 className="text-xl font-bold text-stone-900 border-b border-amber-300 pb-2">青森お土産ランキングのよくある質問（FAQ）</h2><div className="space-y-3"><div className="p-4 bg-white rounded-xl border border-stone-200"><h3 className="font-bold text-sm text-stone-900 mb-1">Q. 青森のお土産で日持ちする定番は何ですか？</h3><p className="text-xs text-stone-600">A. りんごを使った焼き菓子やジュース、ねぶた漬のような漬物、ホタテやいかの加工品は日持ちしやすく、車で長距離を帰る場合にも扱いやすい定番です。生のりんごは傷みやすいので、宅配を使うか最後に買うのが安心です。</p></div><div className="p-4 bg-white rounded-xl border border-stone-200"><h3 className="font-bold text-sm text-stone-900 mb-1">Q. 青森のお土産はどこでまとめて買えますか？</h3><p className="text-xs text-stone-600">A. 新青森駅や青森空港の売店は品揃えが広く、弘前や八戸へ車で回る場合は道の駅なみおかアップルヒルのような地元直売所でりんごや加工品を比べられます。ねぶた祭の時期は駅周辺が混むため、帰路の高速道路のサービスエリアで補う手もあります。</p></div><div className="p-4 bg-white rounded-xl border border-stone-200"><h3 className="font-bold text-sm text-stone-900 mb-1">Q. 青森土産で津軽と南部、違いはありますか？</h3><p className="text-xs text-stone-600">A. 津軽側はりんごや嶽きみなど農産物、八戸を中心とする南部側はせんべい汁や海産物が目立ちます。県内を車で横断する行程なら、行きと帰りで買うものを分けると両方の名物を楽しめます。</p></div></div><script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({"@context": "https://schema.org", "@type": "FAQPage", "mainEntity": [{"@type": "Question", "name": "青森のお土産で日持ちする定番は何ですか？", "acceptedAnswer": {"@type": "Answer", "text": "りんごを使った焼き菓子やジュース、ねぶた漬のような漬物、ホタテやいかの加工品は日持ちしやすく、車で長距離を帰る場合にも扱いやすい定番です。生のりんごは傷みやすいので、宅配を使うか最後に買うのが安心です。"}}, {"@type": "Question", "name": "青森のお土産はどこでまとめて買えますか？", "acceptedAnswer": {"@type": "Answer", "text": "新青森駅や青森空港の売店は品揃えが広く、弘前や八戸へ車で回る場合は道の駅なみおかアップルヒルのような地元直売所でりんごや加工品を比べられます。ねぶた祭の時期は駅周辺が混むため、帰路の高速道路のサービスエリアで補う手もあります。"}}, {"@type": "Question", "name": "青森土産で津軽と南部、違いはありますか？", "acceptedAnswer": {"@type": "Answer", "text": "津軽側はりんごや嶽きみなど農産物、八戸を中心とする南部側はせんべい汁や海産物が目立ちます。県内を車で横断する行程なら、行きと帰りで買うものを分けると両方の名物を楽しめます。"}}]}) }} /></section>)}
      {prefInfo.slug === "iwate" && (<section className="my-8 max-w-5xl mx-auto px-4 sm:px-6 space-y-4"><h2 className="text-xl font-bold text-stone-900 border-b border-amber-300 pb-2">岩手県の名産・お土産のよくある質問（FAQ）</h2><div className="space-y-3"><div className="p-4 bg-white rounded-xl border border-stone-200"><h3 className="font-bold text-sm text-stone-900 mb-1">Q. 岩手県の名産で日持ちするお土産は何ですか？</h3><p className="text-xs text-stone-600">A. かもめの玉子などの銘菓、乾麺のわんこそばや盛岡冷麺の麺セット、前沢牛を使ったレトルトやジャーキー類は日持ちしやすく、車で持ち帰る場合にも崩れにくい名産品です。乳製品は要冷蔵のものが多いので、保冷バッグを用意してください。</p></div><div className="p-4 bg-white rounded-xl border border-stone-200"><h3 className="font-bold text-sm text-stone-900 mb-1">Q. 岩手の名産は盛岡以外でも買えますか？</h3><p className="text-xs text-stone-600">A. 平泉では中尊寺周辺の売店、花巻では温泉街や道の駅、三陸海岸では宮古や大船渡の市場で海産物の加工品が揃います。県土が広いため、観光した土地ごとに名産を買い足す回り方が車旅行では効率的です。</p></div><div className="p-4 bg-white rounded-xl border border-stone-200"><h3 className="font-bold text-sm text-stone-900 mb-1">Q. わんこそばはお土産として持ち帰れますか？</h3><p className="text-xs text-stone-600">A. 乾麺タイプのわんこそばが販売されており、自宅で小分けの椀に盛って楽しめます。お店で何杯食べられるか挑戦する体験とは別物なので、旅行中は東家などの専門店で実食し、土産には乾麺を選ぶのがおすすめです。</p></div></div><script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({"@context": "https://schema.org", "@type": "FAQPage", "mainEntity": [{"@type": "Question", "name": "岩手県の名産で日持ちするお土産は何ですか？", "acceptedAnswer": {"@type": "Answer", "text": "かもめの玉子などの銘菓、乾麺のわんこそばや盛岡冷麺の麺セット、前沢牛を使ったレトルトやジャーキー類は日持ちしやすく、車で持ち帰る場合にも崩れにくい名産品です。乳製品は要冷蔵のものが多いので、保冷バッグを用意してください。"}}, {"@type": "Question", "name": "岩手の名産は盛岡以外でも買えますか？", "acceptedAnswer": {"@type": "Answer", "text": "平泉では中尊寺周辺の売店、花巻では温泉街や道の駅、三陸海岸では宮古や大船渡の市場で海産物の加工品が揃います。県土が広いため、観光した土地ごとに名産を買い足す回り方が車旅行では効率的です。"}}, {"@type": "Question", "name": "わんこそばはお土産として持ち帰れますか？", "acceptedAnswer": {"@type": "Answer", "text": "乾麺タイプのわんこそばが販売されており、自宅で小分けの椀に盛って楽しめます。お店で何杯食べられるか挑戦する体験とは別物なので、旅行中は東家などの専門店で実食し、土産には乾麺を選ぶのがおすすめです。"}}]}) }} /></section>)}
      {prefInfo.slug === "chiba" && (
        <section className="my-8 max-w-5xl mx-auto px-4 sm:px-6">
          <div className="bg-white border border-slate-200 rounded-3xl p-6 space-y-4">
            <h2 className="text-xl font-black text-emerald-950 border-b border-slate-200 pb-2">
              千葉お土産ランキング＆車で買える場所（SA・道の駅）
            </h2>
            <ol className="list-decimal pl-5 text-xs md:text-sm text-stone-700 space-y-1.5">
              <li><strong>落花生菓子・ピーナッツペースト</strong>：八街産落花生を使った定番土産。</li>
              <li><strong>びわゼリー・房総びわスイーツ</strong>：南房総・館山方面のドライブ土産に人気。</li>
              <li><strong>ぬれ煎餅・銚子醤油グルメ</strong>：銚子電鉄のぬれ煎餅など日持ちする定番品。</li>
            </ol>
            <p className="text-xs text-stone-600">
              <strong>車で買える主なスポット：</strong>アクアライン「海ほたるPA」、京葉道路「幕張PA」、館山自動車道「市原SA」、道の駅「木更津うまくたの里」「保田小学校」など。
            </p>
            <div className="space-y-2 pt-2">
              <h3 className="font-bold text-sm text-stone-900">Q. 千葉のお土産を車での帰り道にまとめて買える場所は？</h3>
              <p className="text-xs text-stone-600">A. 館山道「市原SA」やアクアライン「海ほたるPA」、道の駅「木更津うまくたの里」は駐車場が広く、落花生から海産物まで一通り揃います。</p>
            </div>
          </div>
        </section>
      )}
    </div>
  );
}
