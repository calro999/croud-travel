import React from "react";
import Link from "next/link";
import FloatingMobileCTA from "@/app/components/FloatingMobileCTA";
import ShareButtons from "@/app/components/ShareButtons";

export const metadata = {
  title: "【年収別配分シミュレーション】ふるさと納税で「米」と「旅行」両方取る黄金比率！枠上限の賢い使い切り術",
  description: "ふるさと納税で毎日の食費を助ける「お米」と、贅沢な非日常を楽しむ「旅行クーポン」を両立させる年収別（400万〜1000万円）の配分シミュレーションを徹底解説。実質2,000円で賢く使い切る攻略法。",
  keywords: ["ふるさと納税 配分", "ふるさと納税 米 旅行", "ふるさと納税 シミュレーション", "控除上限額 配分", "楽天ふるさと納税 使い切り"],
  alternates: {
    canonical: "https://croud-travel.pages.dev/furusato-tax-rice-and-travel-allowance-allocation-guide/",
  },
  openGraph: {
    title: "【年収別配分シミュレーション】ふるさと納税で「米」と「旅行」両方取る黄金比率！枠上限の賢い使い切り術",
    description: "ふるさと納税で毎日の食費を助ける「お米」と、贅沢な非日常を楽しむ「旅行クーポン」を両立させる年収別（400万〜1000万円）の配分シミュレーションを徹底解説。",
    url: "https://croud-travel.pages.dev/furusato-tax-rice-and-travel-allowance-allocation-guide/",
    siteName: "旅行とホテル・ふるさと納税の総合ポータル",
    locale: "ja_JP",
    type: "article",
  },
};

const AFFILIATE_FURUSATO_URL = "https://hb.afl.rakuten.co.jp/hgc/54d2a438.4bc4abc2.54d2a439.aa1be583/?pc=https%3A%2F%2Ftravel.rakuten.co.jp%2Fspecial%2Ffurusato%2F";

export default function FurusatoTaxAllocationGuidePage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: metadata.title,
    description: metadata.description,
    datePublished: "2026-11-30",
    dateModified: "2026-11-30",
    author: {
      "@type": "Organization",
      name: "旅宿クラウド編集部",
    },
    publisher: {
      "@type": "Organization",
      name: "旅宿クラウド",
      logo: {
        "@type": "ImageObject",
        url: "https://croud-travel.pages.dev/ogp.jpg",
      },
    },
  };

  return (
    <div className="min-h-screen bg-stone-50 text-stone-900 font-sans">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <main className="max-w-4xl mx-auto px-4 sm:px-6 py-10">

      {/* 12月厳選特集ハブリンク（S-2） */}
      <div className="my-6 p-4 rounded-2xl bg-gradient-to-r from-emerald-950 via-teal-950 to-slate-900 text-white shadow-md border border-emerald-800/30">
        <div className="flex items-center justify-between mb-3">
          <span className="text-xs font-bold text-amber-300 flex items-center gap-1.5">
            <span>✨</span><span>12月最新！年末駆け込み＆冬の4大特設特集</span>
          </span>
          <span className="text-[10px] text-emerald-200/80">2027年分を計画・有効期限は自治体ごとに確認</span>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2 text-xs">
          <a href="/features/furusato-tax-december-yearend-rush-luxury-stay" className="p-2.5 rounded-xl bg-white/10 hover:bg-white/20 transition flex items-center gap-2">
            <span>👑</span><span className="font-bold truncate">年末駆け込み最高峰宿</span>
          </a>
          <a href="/features/december-christmas-luxury-anniversary-hotel" className="p-2.5 rounded-xl bg-white/10 hover:bg-white/20 transition flex items-center gap-2">
            <span>🎄</span><span className="font-bold truncate">クリスマス記念日ホテル</span>
          </a>
          <a href="/features/december-snow-view-onsen-retreat" className="p-2.5 rounded-xl bg-white/10 hover:bg-white/20 transition flex items-center gap-2">
            <span>❄️</span><span className="font-bold truncate">雪見・冬ごもり名湯</span>
          </a>
          <a href="/features/december-year-end-gourmet-hotpot-ryokan" className="p-2.5 rounded-xl bg-white/10 hover:bg-white/20 transition flex items-center gap-2">
            <span>🍲</span><span className="font-bold truncate">年末ご褒美美食・蟹鍋</span>
          </a>
        </div>
      </div>


      {/* 結論＆数値サマリー（S-3） */}
      <div className="my-6 p-5 rounded-2xl bg-amber-50/80 border border-amber-200/90 shadow-2xs space-y-3">
        <h3 className="text-sm font-black text-amber-950 flex items-center gap-2">
          <span>📊</span><span>【お米と旅行の黄金配分】生活防衛とお得な旅行の両立比率</span>
        </h3>
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 text-center">
          <div className="p-2.5 bg-white rounded-xl border border-amber-200/60 shadow-2xs">
            <span className="block text-[11px] text-stone-500 font-bold">おすすめ配分比率</span>
            <span className="text-sm font-black text-emerald-700">お米3割：旅行7割</span>
          </div>
          <div className="p-2.5 bg-white rounded-xl border border-amber-200/60 shadow-2xs">
            <span className="block text-[11px] text-stone-500 font-bold">お米（10kg目安）</span>
            <span className="text-sm font-black text-stone-800">寄付額約1.5万〜2万円</span>
          </div>
          <div className="p-2.5 bg-white rounded-xl border border-amber-200/60 shadow-2xs">
            <span className="block text-[11px] text-stone-500 font-bold">旅行クーポン活用</span>
            <span className="text-sm font-black text-amber-800">有効期限3年で安心</span>
          </div>
        </div>
      </div>

        <nav className="text-xs text-stone-500 mb-6 flex items-center gap-1.5">
          <Link href="/" className="hover:underline">ホーム</Link>
          <span>›</span>
          <Link href="/furusato/" className="hover:underline">ふるさと納税特集</Link>
          <span>›</span>
          <span className="text-stone-800 font-bold">米と旅行の配分シミュレーション</span>
        </nav>

        <header className="space-y-4 border-b border-stone-200 pb-8">
          <div className="inline-flex items-center gap-2 px-3 py-1 bg-amber-100 text-amber-900 font-bold text-xs rounded-full">
            <span>🌾 ✈️</span>
            <span>生活防衛×贅沢体験・黄金ポートフォリオ</span>
          </div>
          <h1 className="text-2xl sm:text-4xl font-extrabold text-stone-950 font-journal-serif leading-tight">
            {metadata.title}
          </h1>
        <div className="my-2 flex items-center justify-center gap-2">
          <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded text-[11px] font-bold bg-stone-800 text-amber-400 border border-amber-500/30">
            <span>PR</span>
            <span>※本記事にはプロモーション（広告）が含まれています。</span>
          </span>
          <span className="text-xs text-stone-400 ml-2">最終更新日: 2026年11月30日</span>
        </div>
          <p className="text-sm sm:text-base text-stone-600 leading-relaxed">
            ふるさと納税で最も定番かつ実用的な「お米（定期便など）」と、日常の疲れを癒やす「旅行・温泉宿泊クーポン」。
            「生活費の節約のために全部お米にするべきか」「せっかくの制度だから旅行に使いたいが、米も欲しい」と悩む方が後を絶ちません。
            結論から言えば、<strong>年収帯と家族構成に応じて『米：旅行』の配分比率を黄金分割する</strong>のが最も満足度を高める秘訣です。
            本記事では、総務省の給与収入別上限額目安に基づき、年収400万円〜1,000万円帯の最適な組み合わせ例を具体的に解説します。
          </p>
        </header>

        <section className="my-10 space-y-6">
          <h2 className="text-xl sm:text-2xl font-bold font-journal-serif text-stone-900 border-l-4 border-amber-600 pl-3">
            【年収別】お米×旅行クーポンの理想配分シミュレーション早見表
          </h2>
          <p className="text-xs sm:text-sm text-stone-600">
            ※給与所得者・配偶者控除あり（夫婦・子ども1人高校生）をモデルとした総務省基準の目安です。独身・共働きの場合は上限額がさらに高くなります。
          </p>

          <div className="overflow-x-auto my-6">
            <table className="w-full text-xs sm:text-sm text-left border-collapse border border-slate-200 min-w-[620px]">
              <thead>
                <tr className="bg-slate-100 text-slate-800 font-bold">
                  <th className="border border-slate-200 p-3">給与年収目安</th>
                  <th className="border border-slate-200 p-3">控除上限額（目安）</th>
                  <th className="border border-slate-200 p-3">お米の配分例</th>
                  <th className="border border-slate-200 p-3">旅行クーポンの配分例</th>
                  <th className="border border-slate-200 p-3">獲得メリット・総評</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200 bg-white">
                <tr className="hover:bg-slate-50">
                  <td className="border border-slate-200 p-3 font-bold text-teal-900 font-mono">年収400万円</td>
                  <td className="border border-slate-200 p-3 font-mono font-bold text-stone-800">約33,000円</td>
                  <td className="border border-slate-200 p-3 text-stone-700">13,000円（米約10kg〜15kg）</td>
                  <td className="border border-slate-200 p-3 font-bold text-amber-700">20,000円（クーポン6,000円分）</td>
                  <td className="border border-slate-200 p-3 text-xs text-stone-600">近場温泉1泊の日帰り入浴やランチ付きプランに最適</td>
                </tr>
                <tr className="hover:bg-slate-50">
                  <td className="border border-slate-200 p-3 font-bold text-teal-900 font-mono">年収500万円</td>
                  <td className="border border-slate-200 p-3 font-mono font-bold text-stone-800">約49,000円</td>
                  <td className="border border-slate-200 p-3 text-stone-700">19,000円（新米20kg前後）</td>
                  <td className="border border-slate-200 p-3 font-bold text-amber-700">30,000円（クーポン9,000円分）</td>
                  <td className="border border-slate-200 p-3 text-xs text-stone-600">草津・下呂・由布院など人気温泉旅館の1泊2食に充当</td>
                </tr>
                <tr className="hover:bg-slate-50">
                  <td className="border border-slate-200 p-3 font-bold text-teal-900 font-mono">年収700万円</td>
                  <td className="border border-slate-200 p-3 font-mono font-bold text-stone-800">約86,000円</td>
                  <td className="border border-slate-200 p-3 text-stone-700">36,000円（米定期便3回〜4回）</td>
                  <td className="border border-slate-200 p-3 font-bold text-amber-700">50,000円（クーポン15,000円分）</td>
                  <td className="border border-slate-200 p-3 text-xs text-stone-600">箱根・別府の客室露天風呂宿や高級リゾートのグレードアップ</td>
                </tr>
                <tr className="hover:bg-slate-50">
                  <td className="border border-slate-200 p-3 font-bold text-teal-900 font-mono">年収1,000万円</td>
                  <td className="border border-slate-200 p-3 font-mono font-bold text-stone-800">約166,000円</td>
                  <td className="border border-slate-200 p-3 text-stone-700">66,000円（特A米年間定期便）</td>
                  <td className="border border-slate-200 p-3 font-bold text-amber-700">100,000円（クーポン30,000円分）</td>
                  <td className="border border-slate-200 p-3 text-xs text-stone-600">憧れの名門老舗旅館スイートや家族全員での贅沢旅行</td>
                </tr>
              </tbody>
            </table>
          </div>
        </section>

        <section className="my-10 space-y-6">
          <h2 className="text-xl sm:text-2xl font-bold font-journal-serif text-stone-900">
            お米と旅行を両取りする3大原則
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            <div className="p-5 bg-white rounded-2xl border border-stone-200 shadow-xs space-y-2">
              <div className="text-amber-600 font-bold text-sm">原則 1</div>
              <h3 className="font-bold text-stone-900 text-base">お米は「定期便」で時期を分散</h3>
              <p className="text-xs text-stone-600 leading-relaxed">
                一度に60kgなど大量のお米を頼むと保管場所や虫・味の劣化に悩まされます。3回〜6回に分けて届く定期便を選ぶのが賢い方法です。
              </p>
            </div>
            <div className="p-5 bg-white rounded-2xl border border-stone-200 shadow-xs space-y-2">
              <div className="text-teal-700 font-bold text-sm">原則 2</div>
              <h3 className="font-bold text-stone-900 text-base">旅行クーポンは「3年有効」を活かす</h3>
              <p className="text-xs text-stone-600 leading-relaxed">
                楽天トラベルクーポンは有効期限が利用開始日から3年間あります。年内はお米を食べて節約し、旅行クーポンは来年秋の連休に使うなど時期をずらせます。
              </p>
            </div>
            <div className="p-5 bg-white rounded-2xl border border-stone-200 shadow-xs space-y-2">
              <div className="text-emerald-700 font-bold text-sm">原則 3</div>
              <h3 className="font-bold text-stone-900 text-base">実在する寄付区分に合わせて微調整</h3>
              <p className="text-xs text-stone-600 leading-relaxed">
                自治体によって提供されるクーポンの段（2万円、3万円、5万円等）は決まっています。端数が出た分をお米や日用品の寄付額に充当するのがコツです。
              </p>
            </div>
          </div>
        </section>

        <section className="my-10 space-y-6">
          <h2 className="text-xl sm:text-2xl font-bold font-journal-serif text-stone-900 border-t border-stone-200 pt-8">
            よくある質問（FAQ）
          </h2>
          <div className="space-y-4">
            <div className="p-5 rounded-2xl bg-white border border-stone-200 shadow-xs space-y-2">
              <h3 className="text-sm sm:text-base font-bold text-stone-900 flex items-center gap-2">
                <span className="px-2 py-0.5 bg-amber-600 text-white text-xs font-black rounded-md">Q</span>
                お米と旅行クーポンを同じ自治体から選ぶ必要はありますか？
              </h3>
              <p className="text-xs sm:text-sm text-stone-700 leading-relaxed pl-6 border-l-2 border-amber-300">
                <span className="font-bold text-amber-800">A. </span>
                全く必要ありません。お米は山形県酒田市や秋田県大館市などの米どころ自治体に寄付し、旅行クーポンは行きたい温泉地（神奈川県箱根町や大分県別府市など）に寄付して問題ありません。ワンストップ特例を利用する場合でも、年間5自治体以内であれば複数自治体への寄付が可能です。
              </p>
            </div>
            <div className="p-5 rounded-2xl bg-white border border-stone-200 shadow-xs space-y-2">
              <h3 className="text-sm sm:text-base font-bold text-stone-900 flex items-center gap-2">
                <span className="px-2 py-0.5 bg-amber-600 text-white text-xs font-black rounded-md">Q</span>
                年末ギリギリに両方申し込む場合、どちらを先に決済すべきですか？
              </h3>
              <p className="text-xs sm:text-sm text-stone-700 leading-relaxed pl-6 border-l-2 border-amber-300">
                <span className="font-bold text-amber-800">A. </span>
                まず先に「旅行クーポン」の寄付額（2万円、3万円、5万円など決まった段）を確定させ、その後に残った端数の上限額をぴったり使い切るようにお米（1万円、1万2千円、1万5千円など柔軟に選べる品）を申し込むのが最も端数を出さない手順です。
              </p>
            </div>
          </div>
        </section>

        <section className="my-12 text-center p-8 bg-gradient-to-r from-amber-500 via-orange-500 to-amber-600 rounded-3xl text-white shadow-xl space-y-4">
          <h2 className="text-xl sm:text-3xl font-extrabold font-journal-serif">
            上限額を計算して、お米と憧れの温泉宿を両方手に入れよう
          </h2>
          <p className="text-xs sm:text-sm text-amber-50 max-w-xl mx-auto leading-relaxed">
            楽天ふるさと納税なら、旅行代金の直接割引が受けられて実質2,000円以上のメリットを獲得できます。
          </p>
          <div className="pt-2">
            <a
              href={AFFILIATE_FURUSATO_URL}
              target="_blank"
              rel="sponsored noopener noreferrer"
              className="inline-block px-8 py-4 bg-stone-950 hover:bg-stone-900 text-amber-300 font-bold text-sm sm:text-base rounded-2xl shadow-lg transition transform hover:-translate-y-0.5"
            >
              楽天トラベル ふるさと納税特設会場を見る ➔
            </a>
          </div>
        </section>

        <ShareButtons
          title={metadata.title}
          url="https://croud-travel.pages.dev/furusato-tax-rice-and-travel-allowance-allocation-guide/"
        />
      
        <section className="mb-12 bg-white rounded-2xl p-6 md:p-8 border border-stone-200 shadow-sm">
          <h2 className="text-2xl font-bold text-stone-900 mb-4 pb-2 border-b border-amber-200 flex items-center gap-2">
            <span>🍚✈️</span>
            <span>「お米定期便×旅行クーポン」年間支出削減効果シミュレーションと失敗しない保管・発送設計</span>
          </h2>
          <p className="text-stone-700 leading-relaxed mb-4">
            お米と旅行クーポンを組み合わせる最大のメリットは、「毎月の食費という確実な固定費削減」と「年に1〜2回の非日常体験の充実」を完全両立できる点にあります。特に単身者や少人数家族において、一括でお米が20kg〜30kg届いてしまうと保存場所や虫・酸化の問題が発生するため、必ず「定期便」を選択することが重要です。
          </p>
          <div className="overflow-x-auto mb-6">
            <table className="min-w-full text-sm border-collapse border border-stone-200">
              <thead>
                <tr className="bg-amber-50">
                  <th className="border border-stone-200 p-2 text-left font-bold">年収帯</th>
                  <th className="border border-stone-200 p-2 text-left font-bold">控除上限目安</th>
                  <th className="border border-stone-200 p-2 text-left font-bold">お米定期便の配分</th>
                  <th className="border border-stone-200 p-2 text-left font-bold">旅行クーポンの配分</th>
                  <th className="border border-stone-200 p-2 text-left font-bold">年間経済効果の目安</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td className="border border-stone-200 p-2 font-bold">500万円前後</td>
                  <td className="border border-stone-200 p-2">約61,000円</td>
                  <td className="border border-stone-200 p-2">30,000円（5kg×3回）</td>
                  <td className="border border-stone-200 p-2 font-semibold text-amber-900">30,000円（9,000円引）</td>
                  <td className="border border-stone-200 p-2">米15kg（約9,000円相当）＋宿泊割引9,000円＝約18,000円浮く</td>
                </tr>
                <tr className="bg-stone-50">
                  <td className="border border-stone-200 p-2 font-bold">700万円前後</td>
                  <td className="border border-stone-200 p-2">約108,000円</td>
                  <td className="border border-stone-200 p-2">50,000円（10kg×3回）</td>
                  <td className="border border-stone-200 p-2 font-semibold text-amber-900">50,000円（15,000円引）</td>
                  <td className="border border-stone-200 p-2">米30kg（約18,000円相当）＋宿泊割引15,000円＝約33,000円浮く</td>
                </tr>
                <tr>
                  <td className="border border-stone-200 p-2 font-bold">900万円前後</td>
                  <td className="border border-stone-200 p-2">約151,000円</td>
                  <td className="border border-stone-200 p-2">70,000円（10kg×5回）</td>
                  <td className="border border-stone-200 p-2 font-semibold text-amber-900">80,000円（24,000円引）</td>
                  <td className="border border-stone-200 p-2">米50kg（約30,000円相当）＋宿泊割引24,000円＝約54,000円浮く</td>
                </tr>
              </tbody>
            </table>
          </div>
          <div className="space-y-4 mb-4 text-stone-700 leading-relaxed text-sm">
            <p>
              <strong>定期便の発送月指定のコツ：</strong> 新米の収穫時期である秋（9月〜11月）に合わせて初回発送を指定すると、最も美味しい状態の特Aブランド米（魚沼産コシヒカリ、つや姫、ゆめぴりか等）を楽しむことができます。
            </p>
            <p>
              <strong>旅行クーポンの有効期限管理：</strong> 楽天トラベルクーポンは発行日の翌々日から「3年間」有効です。今年度のお米を味わいながら、翌年のゴールデンウィークや夏休みの家族旅行に向けて計画的にクーポンを温存・ストックしておくことが可能です。
            </p>
          </div>
        </section>


        <section className="mb-12 bg-white rounded-2xl p-6 md:p-8 border border-stone-200 shadow-sm">
          <h2 className="text-2xl font-bold text-stone-900 mb-4 pb-2 border-b border-amber-200 flex items-center gap-2">
            <span>🍚</span>
            <span>お米の鮮度を落とさない家庭での保存術＆おすすめブランド銘柄ガイド</span>
          </h2>
          <p className="text-stone-700 leading-relaxed mb-4">
            定期便で届く美味しいお米を最後まで美味しく味わうためには、密閉容器に移し替えて冷暗所（可能であれば冷蔵庫の野菜室）で保管するのが理想的です。特に気温が上がる夏季は常温保存だと虫や酸化による食味低下が進みやすいため、1〜2ヶ月で食べ切れるキロ数を指定して定期便を組むのがスマートです。
          </p>
          <div className="space-y-3 text-stone-700 text-sm leading-relaxed mb-4">
            <p>
              人気の「山形県産つや姫」「新潟県魚沼産コシヒカリ」「北海道産ゆめぴりか」などは、ふるさと納税の返礼品の中でも常にランキング上位を独占しており、レビュー評価も非常に安定しています。旅行クーポンと合わせて申し込むことで、日々の食卓の幸福感と週末の旅の楽しみを両立できます。
            </p>
          </div>
        </section>


        <section className="mb-12 bg-white rounded-2xl p-6 md:p-8 border border-stone-200 shadow-sm">
          <h2 className="text-2xl font-bold text-stone-900 mb-4 pb-2 border-b border-amber-200 flex items-center gap-2">
            <span>🌾</span>
            <span>全国主要お米産地とおすすめ温泉郷のペアリング提案</span>
          </h2>
          <p className="text-stone-700 leading-relaxed mb-4">
            お米の産地と旅行先をリンクさせることで、旅の思い出と日常の食卓を深く結びつける「ふるさと体感型」の寄付も大人気です。
          </p>
          <div className="space-y-4 text-stone-700 text-sm leading-relaxed mb-4">
            <div className="p-4 rounded-xl bg-stone-50 border border-stone-200">
              <h3 className="font-bold text-stone-900 mb-1">新潟県魚沼市・南魚沼市 × 越後湯沢温泉</h3>
              <p>
                最高峰の南魚沼産コシヒカリを定期便で味わいつつ、冬の雪景色と名湯が楽しめる越後湯沢温泉への旅行クーポンを組み合わせる贅沢なペアリング。
              </p>
            </div>
            <div className="p-4 rounded-xl bg-stone-50 border border-stone-200">
              <h3 className="font-bold text-stone-900 mb-1">山形県庄内地方 × 銀山温泉・天童温泉</h3>
              <p>
                白く輝く粒立ちと甘みが際立つ「つや姫」「雪若丸」を自宅で楽しみ、冬のガス灯が美しい銀山温泉や将棋の宿・天童温泉で名湯を堪能。
              </p>
            </div>
            <div className="p-4 rounded-xl bg-stone-50 border border-stone-200">
              <h3 className="font-bold text-stone-900 mb-1">熊本県阿蘇地域 × 黒川温泉・内牧温泉</h3>
              <p>
                阿蘇の大自然と名水で育まれた「くまさんの輝き」や「阿蘇コシヒカリ」を味わい、湯巡り手形で有名な黒川温泉の露天風呂へ出かける旅。
              </p>
            </div>
          </div>
        </section>


        <section className="mb-12 bg-white rounded-2xl p-6 md:p-8 border border-stone-200 shadow-sm">
          <h2 className="text-2xl font-bold text-stone-900 mb-4 pb-2 border-b border-amber-200 flex items-center gap-2">
            <span>🍚🍳</span>
            <span>「お米×旅行」ハイブリッド返礼品ライフを120%楽しむ実践スケジュール</span>
          </h2>
          <div className="space-y-4 text-stone-700 leading-relaxed text-sm">
            <p>
              ふるさと納税を「年間を通じて最大限に楽しむ」ための黄金年間スケジュールをご紹介します。一過性の年末駆け込みではなく、季節の循環に合わせたスマートな活用術です。
            </p>
            <div className="space-y-3">
              <div className="p-3 rounded-lg bg-stone-50 border border-stone-200">
                <span className="font-bold text-amber-900 block mb-1">【1月〜3月】昨年度の旅行クーポンを使って春・GWの温泉旅行を予約</span>
                <p>年末に寄付して獲得した有効期限3年の楽天トラベルクーポンを使い、早割プランを活用してゴールデンウィークや春休みの温泉旅を割安に確保します。</p>
              </div>
              <div className="p-3 rounded-lg bg-stone-50 border border-stone-200">
                <span className="font-bold text-amber-900 block mb-1">【4月〜6月】お米定期便の先行予約（新米確約コースの申し込み）</span>
                <p>各自治体が早期受付を開始する「新米確約定期便」をこの時期に申し込んでおくことで、秋口の品薄や値上がりリスクを完全回避できます。</p>
              </div>
              <div className="p-3 rounded-lg bg-stone-50 border border-stone-200">
                <span className="font-bold text-amber-900 block mb-1">【7月〜9月】夏休みの家族旅行・避暑リゾートへ出発</span>
                <p>夏休み本番は高原リゾートや海沿いホテルでリフレッシュ。浮いた旅行予算で現地でのアクティビティやご当地グルメを贅沢に楽しめます。</p>
              </div>
              <div className="p-3 rounded-lg bg-stone-50 border border-stone-200">
                <span className="font-bold text-amber-900 block mb-1">【10月〜12月】新米が自宅に到着＆残りの控除枠で冬の温泉クーポン獲得</span>
                <p>炊きたての新米定期便が毎月届き食費を強力にセーブ。源泉徴収票で確定した残枠をすべて冬の温泉・カニ旅クーポンへ集中投下して年を締めくくります。</p>
              </div>
            </div>
            <p>
              このように、日々の食卓を支える「実利（米）」と、人生の豊かな思い出を紡ぐ「感動（旅）」を緻密に組み合わせることで、納税という制度を極上のライフスタイル向上ツールへと昇華させることができます。
            </p>
          </div>
        </section>

</main>

      <FloatingMobileCTA
        affiliateUrl={AFFILIATE_FURUSATO_URL}
        hotelName="楽天ふるさと納税 クーポン＆返礼品"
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
