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
            楽天ふるさと納税なら、楽天ポイント還元も受けられて実質2,000円以上のメリットを獲得できます。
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
      </main>

      <FloatingMobileCTA
        affiliateUrl={AFFILIATE_FURUSATO_URL}
        hotelName="楽天ふるさと納税 クーポン＆返礼品"
      />
    </div>
  );
}
