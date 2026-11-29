import React from "react";
import Link from "next/link";
import FloatingMobileCTA from "@/app/components/FloatingMobileCTA";
import ShareButtons from "@/app/components/ShareButtons";

export const metadata = {
  title: "【主要9社横断比較】ふるさと納税旅行クーポンの方式ぜんぶ比較！有効期限・あとから適用・対象施設数",
  description: "楽天トラベル／じゃらん／一休／Yahoo!トラベル／ふるなびトラベル／チョイスPay／JTB／HIS／ANAのふるさと納税旅行クーポンを徹底比較。有効期限・予約後適用の可否・使いやすさ・還元率を中立検証。",
  keywords: ["ふるさと納税 旅行クーポン", "楽天トラベル ふるさと納税", "じゃらん ふるさと納税", "一休 ふるさと納税", "チョイスPay", "ふるなびトラベル", "旅行クーポン 比較"],
  alternates: {
    canonical: "https://croud-travel.pages.dev/furusato-tax-travel-coupon-comparison-all-portals-guide/",
  },
  openGraph: {
    title: "【主要9社横断比較】ふるさと納税旅行クーポンの方式ぜんぶ比較！有効期限・あとから適用・対象施設数",
    description: "楽天トラベル／じゃらん／一休／Yahoo!トラベル／ふるなびトラベル／チョイスPay／JTB／HIS／ANAのふるさと納税旅行クーポンを徹底比較。有効期限・予約後適用の可否・使いやすさを中立検証。",
    url: "https://croud-travel.pages.dev/furusato-tax-travel-coupon-comparison-all-portals-guide/",
    siteName: "旅行とホテル・ふるさと納税の総合ポータル",
    locale: "ja_JP",
    type: "article",
  },
};

const AFFILIATE_FURUSATO_URL = "https://hb.afl.rakuten.co.jp/hgc/54d2a438.4bc4abc2.54d2a439.aa1be583/?pc=https%3A%2F%2Ftravel.rakuten.co.jp%2Fspecial%2Ffurusato%2F";

export default function FurusatoTravelCouponComparisonAllPortalsGuidePage() {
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
          <span className="text-stone-800 font-bold">旅行クーポン9社横断比較</span>
        </nav>

        <header className="space-y-4 border-b border-stone-200 pb-8">
          <div className="inline-flex items-center gap-2 px-3 py-1 bg-amber-100 text-amber-900 font-bold text-xs rounded-full">
            <span>⚖️</span>
            <span>2026年最新版・ポータル横断中立比較</span>
          </div>
          <h1 className="text-2xl sm:text-4xl font-extrabold text-stone-950 font-journal-serif leading-tight">
            ふるさと納税 旅行クーポンの方式ぜんぶ比較！主要9社（楽天・じゃらん・一休・ふるなび等）の有効期限・予約後適用・対象宿一覧
          </h1>
          <p className="text-sm sm:text-base text-stone-600 leading-relaxed">
            ふるさと納税で旅行を楽しむための「旅行クーポン」や「宿泊ギフト券」は、各ポータルサイトや旅行予約サイトごとに仕組みが大きく異なります。
            「予約済みの宿に使えるか？」「有効期限は何年あるか？」「対象となる宿泊施設の数はどれくらいか？」など、
            主要9大サービス（楽天トラベル、じゃらん、一休.com、Yahoo!トラベル、ふるなびトラベル、チョイスPay、JTB、HIS、ANA）を徹底比較しました。
          </p>
        </header>

        {/* 9社横断比較表 */}
        <section className="my-10 bg-white border border-stone-200 rounded-3xl p-6 sm:p-8 shadow-sm space-y-6">
          <div className="border-b border-stone-100 pb-3">
            <h2 className="text-xl sm:text-2xl font-bold text-stone-900">
              主要9大サービス 旅行クーポン方式横断比較表
            </h2>
            <p className="text-xs text-stone-500 mt-1">※各社公式公表規約に基づく（2026年11月現在）</p>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-xs sm:text-sm text-left border-collapse border border-stone-200 min-w-[640px]">
              <thead>
                <tr className="bg-stone-100 text-stone-800 font-bold">
                  <th className="border border-stone-200 p-2.5">サービス名</th>
                  <th className="border border-stone-200 p-2.5">還元率</th>
                  <th className="border border-stone-200 p-2.5">有効期限</th>
                  <th className="border border-stone-200 p-2.5">あとから適用</th>
                  <th className="border border-stone-200 p-2.5">特徴・強み</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 text-stone-700">
                <tr className="bg-amber-50/50 font-medium">
                  <td className="border border-stone-200 p-2.5 font-bold text-amber-950">楽天トラベル</td>
                  <td className="border border-stone-200 p-2.5 font-bold text-teal-800">最大30%</td>
                  <td className="border border-stone-200 p-2.5">利用開始日（寄付翌々日）から3年間</td>
                  <td className="border border-stone-200 p-2.5 font-bold text-emerald-700">◯ 可能（前日23:59迄）</td>
                  <td className="border border-stone-200 p-2.5 text-xs">対象宿数日本最大級。予約済み宿泊へのあとから割引や3年の長期有効期限で圧倒的人気。</td>
                </tr>
                <tr>
                  <td className="border border-stone-200 p-2.5 font-bold text-stone-900">じゃらん</td>
                  <td className="border border-stone-200 p-2.5">最大30%</td>
                  <td className="border border-stone-200 p-2.5">寄付翌日から約1〜3年間（自治体別）</td>
                  <td className="border border-stone-200 p-2.5 text-stone-500">✕ 不可（取り直し要）</td>
                  <td className="border border-stone-200 p-2.5 text-xs">リクルートポイント連携。宿数は豊富だが既存予約へのあとから適用は非対応。</td>
                </tr>
                <tr>
                  <td className="border border-stone-200 p-2.5 font-bold text-stone-900">一休.com</td>
                  <td className="border border-stone-200 p-2.5">最大30%</td>
                  <td className="border border-stone-200 p-2.5">発行から約1年間</td>
                  <td className="border border-stone-200 p-2.5 text-stone-500">✕ 不可</td>
                  <td className="border border-stone-200 p-2.5 text-xs">高級ホテル・名門旅館に特化。厳選されたラグジュアリーステイを求める人向け。</td>
                </tr>
                <tr>
                  <td className="border border-stone-200 p-2.5 font-bold text-stone-900">Yahoo!トラベル</td>
                  <td className="border border-stone-200 p-2.5">最大30%</td>
                  <td className="border border-stone-200 p-2.5">発行から約1年間</td>
                  <td className="border border-stone-200 p-2.5 text-stone-500">✕ 不可</td>
                  <td className="border border-stone-200 p-2.5 text-xs">PayPayポイント連携。一休掲載宿も予約可能だが予約後適用は不可。</td>
                </tr>
                <tr>
                  <td className="border border-stone-200 p-2.5 font-bold text-stone-900">ふるなびトラベル</td>
                  <td className="border border-stone-200 p-2.5">30%（ポイント）</td>
                  <td className="border border-stone-200 p-2.5 font-bold text-emerald-800">無期限（失効なし）</td>
                  <td className="border border-stone-200 p-2.5">現地精算（QR決済）</td>
                  <td className="border border-stone-200 p-2.5 text-xs">電子ポイント方式。有効期限が無期限なのが最大の特徴。提携宿での現地QR決済に利用。</td>
                </tr>
                <tr>
                  <td className="border border-stone-200 p-2.5 font-bold text-stone-900">チョイスPay</td>
                  <td className="border border-stone-200 p-2.5">30%（ポイント）</td>
                  <td className="border border-stone-200 p-2.5">寄付から約1年間</td>
                  <td className="border border-stone-200 p-2.5">現地精算（QR決済）</td>
                  <td className="border border-stone-200 p-2.5 text-xs">ふるさとチョイスの電子地域通貨。宿泊だけでなく現地の加盟飲食店・お土産店でも利用可能。</td>
                </tr>
                <tr>
                  <td className="border border-stone-200 p-2.5 font-bold text-stone-900">JTBふるさと納税旅行クーポン</td>
                  <td className="border border-stone-200 p-2.5">最大30%</td>
                  <td className="border border-stone-200 p-2.5">寄付から1〜2年間</td>
                  <td className="border border-stone-200 p-2.5 text-stone-500">✕ 不可</td>
                  <td className="border border-stone-200 p-2.5 text-xs">JTB店舗窓口およびWEB予約で利用可能。交通付きツアーパッケージにも充当可能。</td>
                </tr>
                <tr>
                  <td className="border border-stone-200 p-2.5 font-bold text-stone-900">HISふるさと納税宿泊券</td>
                  <td className="border border-stone-200 p-2.5">最大30%</td>
                  <td className="border border-stone-200 p-2.5">寄付から約1年間</td>
                  <td className="border border-stone-200 p-2.5 text-stone-500">✕ 不可</td>
                  <td className="border border-stone-200 p-2.5 text-xs">紙の宿泊券や専用クーポンコード発行。HISツアーや指定宿で利用可能。</td>
                </tr>
                <tr>
                  <td className="border border-stone-200 p-2.5 font-bold text-stone-900">ANAのふるさと納税</td>
                  <td className="border border-stone-200 p-2.5">最大30%（トラベラーズクーポン）</td>
                  <td className="border border-stone-200 p-2.5">寄付から約1年間</td>
                  <td className="border border-stone-200 p-2.5 text-stone-500">✕ 不可</td>
                  <td className="border border-stone-200 p-2.5 text-xs">ANAトラベラーズホテルやダイナミックパッケージ（航空券＋宿泊）で利用可能。マイラーに人気。</td>
                </tr>
              </tbody>
            </table>
          </div>
        </section>

        {/* 方式別の特徴と選び方 */}
        <section className="my-10 space-y-6">
          <h2 className="text-xl sm:text-2xl font-bold text-stone-900 border-l-4 border-amber-600 pl-3">
            3つの方式の違いを知る｜ネット予約型 vs 現地QR型 vs 紙・ギフト券型
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-xs sm:text-sm">
            <div className="p-5 rounded-2xl bg-white border border-stone-200 shadow-2xs space-y-2">
              <strong className="text-amber-800 text-base font-bold block">① ネット予約型（楽天トラベル・じゃらん・一休）</strong>
              <p className="text-stone-600 leading-relaxed">
                寄付完了後にアカウントへ直接クーポンが付与され、宿泊予約時に即座に割引が適用される最も手軽な方式です。
                特に楽天トラベルは「有効期限が3年と長い」「すでに予約済みの宿泊にもあとから割引を適用できる」という他社にない強力なメリットを備えています。
              </p>
            </div>
            <div className="p-5 rounded-2xl bg-white border border-stone-200 shadow-2xs space-y-2">
              <strong className="text-emerald-800 text-base font-bold block">② 現地QR・アプリ決済型（ふるなび・チョイスPay）</strong>
              <p className="text-stone-600 leading-relaxed">
                寄付額に応じた電子ポイントが即時発行され、宿泊施設のチェックアウト時や提携レストランでスマートフォンのQRコードを読み取って決済する方式です。
                ふるなびトラベルは有効期限が無期限である点が魅力ですが、加盟施設での現地決済に限定されます。
              </p>
            </div>
            <div className="p-5 rounded-2xl bg-white border border-stone-200 shadow-2xs space-y-2">
              <strong className="text-blue-800 text-base font-bold block">③ 旅行券・パッケージ型（JTB・HIS・ANA）</strong>
              <p className="text-stone-600 leading-relaxed">
                航空券や新幹線と宿泊がセットになったツアープランにも充当できるのが特徴です。
                交通費込みで遠方へ旅行したい方には便利ですが、店舗窓口での手続きが必要だったり、有効期限が1年程度と短めな点に注意が必要です。
              </p>
            </div>
          </div>
        </section>

        {/* 結論: なぜ年末駆け込みは楽天トラベルが選ばれるのか */}
        <section className="my-10 p-6 sm:p-8 bg-amber-50 rounded-3xl border border-amber-200 space-y-4">
          <h2 className="text-xl sm:text-2xl font-bold text-stone-900">
            結論：年末の駆け込み期に「楽天トラベル」が最も選ばれる3つの決定打
          </h2>
          <ul className="space-y-3 text-xs sm:text-sm text-stone-700 leading-relaxed list-disc pl-5">
            <li>
              <strong>理由1：有効期限が公式定義で「利用開始日（寄付翌々日）から3年間」</strong><br />
              他社クーポンの多くが1年期限であるのに対し、楽天トラベルは3年間じっくり旅行先を選べます。「大晦日に慌てて旅行日を決めなくていい」という安心感は年末に最大のメリットです。
            </li>
            <li>
              <strong>理由2：唯一「あとから割引適用」ができる</strong><br />
              「すでにお正月の宿を予約してしまった」という場合でも、キャンセルして取り直すことなく既存の予約にクーポンを充当して割引が受けられます。満室リスクを回避できます。
            </li>
            <li>
              <strong>理由3：対象宿泊施設数が圧倒的</strong><br />
              全国の主要温泉街（草津・箱根・別府・由布院など）の高級旅館からシティホテル、リゾートホテルまで提携自治体と登録施設が網羅されています。
            </li>
          </ul>

          <div className="pt-4 text-center">
            <a
              href={AFFILIATE_FURUSATO_URL}
              target="_blank"
              rel="sponsored noopener noreferrer"
              className="inline-block px-8 py-3.5 bg-gradient-to-r from-red-600 via-amber-600 to-orange-600 text-white font-extrabold text-sm md:text-base rounded-2xl shadow-md hover:opacity-95 transition"
            >
              🏷 【公式】楽天トラベルふるさと納税特設会場へ進む →
            </a>
          </div>
        </section>

        <ShareButtons
          title={metadata.title}
          url="https://croud-travel.pages.dev/furusato-tax-travel-coupon-comparison-all-portals-guide/"
        />
      </main>

      <FloatingMobileCTA
        affiliateUrl={AFFILIATE_FURUSATO_URL}
        hotelName="ふるさと納税 旅行クーポン"
        price="実質2,000円・最大30%割引"
      />
      
    </div>
  );
}
