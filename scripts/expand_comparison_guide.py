import re

content = '''import React from "react";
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
          <span className="text-stone-800 font-bold">主要9社旅行クーポン比較</span>
        </nav>

        <header className="space-y-4 border-b border-stone-200 pb-8">
          <div className="inline-flex items-center gap-2 px-3 py-1 bg-amber-100 text-amber-900 font-bold text-xs rounded-full">
            <span>⚖️</span>
            <span>2026-2027年最新版・ポータル徹底検証</span>
          </div>
          <h1 className="text-2xl sm:text-4xl font-extrabold text-stone-950 font-journal-serif leading-tight">
            【主要9社横断比較】ふるさと納税旅行クーポンの方式ぜんぶ比較！有効期限・あとから適用・向いている人完全ガイド
          </h1>
          <p className="text-sm sm:text-base text-stone-600 leading-relaxed">
            ふるさと納税で旅行に行くためのサービスは、楽天トラベルだけではありません。「じゃらん」「一休.com」「Yahoo!トラベル」「ふるなびトラベル」「チョイスPay」「JTB」「HIS」「ANAのふるさと納税」など、主要9社がそれぞれ異なる方式で旅行クーポンやポイントを提供しています。
            しかし、サービスによって「有効期限が3年あるのか、1年で失効するのか」「予約した後に割引を適用できるか」「高級宿に強いか、宿数が多いか」が根本的に異なります。
            本記事では、主要9社の旅行クーポン方式を徹底比較し、各ポータルの特徴・メリット・デメリット・向いている人を分かりやすく中立に解説します。
          </p>
        </header>

        {/* 比較一覧テーブル */}
        <section className="my-10 space-y-6">
          <h2 className="text-xl sm:text-2xl font-bold font-journal-serif text-stone-900 border-l-4 border-amber-600 pl-3">
            主要9社ふるさと納税旅行クーポン 徹底比較一覧表
          </h2>
          <p className="text-xs sm:text-sm text-stone-600">
            スクロールして全9社の仕様を比較できます。年末の駆け込み期には「あとから適用」と「有効期限の長さ」が最も重要な選定基準となります。
          </p>

          <div className="overflow-x-auto my-6">
            <table className="w-full text-xs sm:text-sm text-left border-collapse border border-slate-200 min-w-[720px]">
              <thead>
                <tr className="bg-slate-100 text-slate-800 font-bold">
                  <th className="border border-slate-200 p-3">サービス名</th>
                  <th className="border border-slate-200 p-3">提供方式</th>
                  <th className="border border-slate-200 p-3">有効期限</th>
                  <th className="border border-slate-200 p-3">あとから割引</th>
                  <th className="border border-slate-200 p-3">対象宿の強み・特徴</th>
                  <th className="border border-slate-200 p-3">向いている人</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200 bg-white">
                <tr className="hover:bg-amber-50/50 bg-amber-50/20">
                  <td className="border border-slate-200 p-3 font-bold text-teal-900">楽天トラベル</td>
                  <td className="border border-slate-200 p-3 text-xs">WEBクーポン（寄付翌々日付与）</td>
                  <td className="border border-slate-200 p-3 font-bold text-emerald-800">利用開始日から3年間</td>
                  <td className="border border-slate-200 p-3 font-bold text-emerald-700">◯ 可能（前日23:59迄）</td>
                  <td className="border border-slate-200 p-3 text-xs text-stone-700 leading-relaxed">
                    全国最大級の掲載数。高級旅館からビジネス・温泉宿まで圧倒的網羅性。
                  </td>
                  <td className="border border-slate-200 p-3 text-xs font-bold text-teal-900">
                    大半の旅行者・年末駆け込み・楽天ポイント重視派
                  </td>
                </tr>
                <tr className="hover:bg-slate-50">
                  <td className="border border-slate-200 p-3 font-bold text-stone-900">じゃらん</td>
                  <td className="border border-slate-200 p-3 text-xs">WEBクーポン（即時〜翌日）</td>
                  <td className="border border-slate-200 p-3 text-stone-700">約1年間〜自治体設定</td>
                  <td className="border border-slate-200 p-3 text-stone-500">△ 原則不可（再予約要）</td>
                  <td className="border border-slate-200 p-3 text-xs text-stone-700 leading-relaxed">
                    楽天に匹敵する豊富な宿数。Ponta・dポイントが貯まる・使える。
                  </td>
                  <td className="border border-slate-200 p-3 text-xs text-stone-700">
                    リクルートID利用者、直近で旅行日程が決まっている人
                  </td>
                </tr>
                <tr className="hover:bg-slate-50">
                  <td className="border border-slate-200 p-3 font-bold text-stone-900">一休.com</td>
                  <td className="border border-slate-200 p-3 text-xs">電子割引クーポン</td>
                  <td className="border border-slate-200 p-3 font-bold text-emerald-800">最長10年間（自治体規約）</td>
                  <td className="border border-slate-200 p-3 text-stone-500">× 予約時適用のみ</td>
                  <td className="border border-slate-200 p-3 text-xs text-stone-700 leading-relaxed">
                    厳選された高級旅館・ラグジュアリーホテル特化。有効期限が極めて長い。
                  </td>
                  <td className="border border-slate-200 p-3 text-xs text-stone-700">
                    ハイクラス宿好き、数年先の記念日や定年退職祝い用
                  </td>
                </tr>
                <tr className="hover:bg-slate-50">
                  <td className="border border-slate-200 p-3 font-bold text-stone-900">Yahoo!トラベル</td>
                  <td className="border border-slate-200 p-3 text-xs">WEB宿泊クーポン</td>
                  <td className="border border-slate-200 p-3 text-stone-700">約1年〜2年間</td>
                  <td className="border border-slate-200 p-3 text-stone-500">× 予約時適用のみ</td>
                  <td className="border border-slate-200 p-3 text-xs text-stone-700 leading-relaxed">
                    PayPayポイント還元との組み合わせに強み。ヤフー経済圏向け。
                  </td>
                  <td className="border border-slate-200 p-3 text-xs text-stone-700">
                    PayPayメイン利用者、LYPプレミアム会員
                  </td>
                </tr>
                <tr className="hover:bg-slate-50">
                  <td className="border border-slate-200 p-3 font-bold text-stone-900">ふるなびトラベル</td>
                  <td className="border border-slate-200 p-3 text-xs">トラベルポイント（無期限）</td>
                  <td className="border border-slate-200 p-3 font-bold text-emerald-800">無期限（失効なし）</td>
                  <td className="border border-slate-200 p-3 font-bold text-emerald-700">◯ 現地決済時利用</td>
                  <td className="border border-slate-200 p-3 text-xs text-stone-700 leading-relaxed">
                    1ポイント=1円で現地QR決済。有効期限が無期限のため失効リスクゼロ。
                  </td>
                  <td className="border border-slate-200 p-3 text-xs text-stone-700">
                    旅行時期が全く未定の人、ポイントを貯めて大口利用したい人
                  </td>
                </tr>
                <tr className="hover:bg-slate-50">
                  <td className="border border-slate-200 p-3 font-bold text-stone-900">チョイスPay</td>
                  <td className="border border-slate-200 p-3 text-xs">アプリ内地域通貨（電子ポイント）</td>
                  <td className="border border-slate-200 p-3 text-stone-700">1年間〜自治体設定</td>
                  <td className="border border-slate-200 p-3 font-bold text-emerald-700">◯ 現地決済時利用</td>
                  <td className="border border-slate-200 p-3 text-xs text-stone-700 leading-relaxed">
                    宿だけでなく現地の飲食店・お土産物店・体験施設でも幅広く利用可能。
                  </td>
                  <td className="border border-slate-200 p-3 text-xs text-stone-700">
                    現地での飲食・観光・お土産代まで全部まかないたい人
                  </td>
                </tr>
                <tr className="hover:bg-slate-50">
                  <td className="border border-slate-200 p-3 font-bold text-stone-900">JTBふるさと納税</td>
                  <td className="border border-slate-200 p-3 text-xs">旅物語・JTB旅行クーポン</td>
                  <td className="border border-slate-200 p-3 text-stone-700">約1年〜2年間</td>
                  <td className="border border-slate-200 p-3 text-stone-500">× 予約時適用のみ</td>
                  <td className="border border-slate-200 p-3 text-xs text-stone-700 leading-relaxed">
                    JTB店舗での相談窓口対応が可能。JRや航空券付きパッケージプラン対応。
                  </td>
                  <td className="border border-slate-200 p-3 text-xs text-stone-700">
                    窓口で対面相談したいシニア層、交通付きパック旅行派
                  </td>
                </tr>
                <tr className="hover:bg-slate-50">
                  <td className="border border-slate-200 p-3 font-bold text-stone-900">HISふるさと納税</td>
                  <td className="border border-slate-200 p-3 text-xs">旅行商品割引クーポン</td>
                  <td className="border border-slate-200 p-3 text-stone-700">約1年間</td>
                  <td className="border border-slate-200 p-3 text-stone-500">× 予約時適用のみ</td>
                  <td className="border border-slate-200 p-3 text-xs text-stone-700 leading-relaxed">
                    HIS取り扱いの国内ツアーやテーマパーク周辺宿の企画パックに強み。
                  </td>
                  <td className="border border-slate-200 p-3 text-xs text-stone-700">
                    レンタカー付き周遊ツアーやテーマパーク旅行を検討している人
                  </td>
                </tr>
                <tr className="hover:bg-slate-50">
                  <td className="border border-slate-200 p-3 font-bold text-stone-900">ANAのふるさと納税</td>
                  <td className="border border-slate-200 p-3 text-xs">ANAトラベラーズクーポン</td>
                  <td className="border border-slate-200 p-3 text-stone-700">約1年間</td>
                  <td className="border border-slate-200 p-3 text-stone-500">× 予約時適用のみ</td>
                  <td className="border border-slate-200 p-3 text-xs text-stone-700 leading-relaxed">
                    航空券＋宿の「ダイナミックパッケージ」で利用可能。マイルが貯まる。
                  </td>
                  <td className="border border-slate-200 p-3 text-xs text-stone-700">
                    ANAマイラー、北海道・沖縄など飛行機を利用する遠方旅行派
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </section>

        {/* 各方式の「向いている人・注意点」の徹底解説 */}
        <section className="my-10 space-y-8">
          <h2 className="text-xl sm:text-2xl font-bold font-journal-serif text-stone-900 border-l-4 border-amber-600 pl-3">
            旅行クーポンの3大提供方式：仕組み・メリット・向いている人・注意点
          </h2>

          {/* 方式1: WEBクーポン型 */}
          <div className="p-6 bg-white rounded-3xl border border-stone-200 shadow-sm space-y-4">
            <div className="flex items-center gap-2">
              <span className="px-3 py-1 bg-teal-100 text-teal-900 font-bold text-xs rounded-full">方式 01</span>
              <h3 className="text-lg sm:text-xl font-bold text-stone-950 font-journal-serif">
                オンライン予約サイト直接割引型（楽天トラベル／じゃらん／Yahoo!）
              </h3>
            </div>
            <p className="text-xs sm:text-sm text-stone-700 leading-relaxed">
              寄付後、寄付者の会員アカウントにデジタルクーポンが自動付与され、宿泊予約の決済画面でクーポンを選択して代金を割り引く最もスタンダードな方式です。
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs pt-2">
              <div className="bg-emerald-50 p-3.5 rounded-xl border border-emerald-200">
                <span className="font-bold text-emerald-900 block mb-1">👍 メリット＆向いている人</span>
                <p className="text-emerald-800 leading-relaxed">
                  宿泊プランの種類が圧倒的に多く、早割や直前割、部屋食プランなど好みのプランにそのまま充当できます。特に楽天トラベルは「有効期限3年」「あとから適用可能」と使い勝手で他社を一歩リードしています。
                </p>
              </div>
              <div className="bg-amber-50 p-3.5 rounded-xl border border-amber-200">
                <span className="font-bold text-amber-900 block mb-1">⚠️ 注意点・落とし穴</span>
                <p className="text-amber-800 leading-relaxed">
                  現地で追加した飲食代やマッサージ代には使えません。また、楽天トラベル以外（じゃらん等）は予約後の「あとから適用」が原則できないため、必ずクーポン付与後に新規予約する必要があります。
                </p>
              </div>
            </div>
          </div>

          {/* 方式2: 電子ポイント・QR決済型 */}
          <div className="p-6 bg-white rounded-3xl border border-stone-200 shadow-sm space-y-4">
            <div className="flex items-center gap-2">
              <span className="px-3 py-1 bg-amber-100 text-amber-900 font-bold text-xs rounded-full">方式 02</span>
              <h3 className="text-lg sm:text-xl font-bold text-stone-950 font-journal-serif">
                現地QR決済・電子ポイント型（ふるなびトラベル／チョイスPay）
              </h3>
            </div>
            <p className="text-xs sm:text-sm text-stone-700 leading-relaxed">
              寄付額の30%相当の独自電子ポイントが即時発行され、旅行当日に宿のフロントや提携店舗に設置されたQRコードをスマホで読み取って1円単位で支払う方式です。
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs pt-2">
              <div className="bg-emerald-50 p-3.5 rounded-xl border border-emerald-200">
                <span className="font-bold text-emerald-900 block mb-1">👍 メリット＆向いている人</span>
                <p className="text-emerald-800 leading-relaxed">
                  ふるなびトラベルは「有効期限が無期限」のため、いつ旅行に行くか決まっていない人に最適。チョイスPayはお土産屋や飲食店でも使えるため、現地での滞在費を丸ごとふるさと納税で賄いたい人に向いています。
                </p>
              </div>
              <div className="bg-amber-50 p-3.5 rounded-xl border border-amber-200">
                <span className="font-bold text-amber-900 block mb-1">⚠️ 注意点・落とし穴</span>
                <p className="text-amber-800 leading-relaxed">
                  現地決済が必須となるため、「事前カード決済限定の格安プラン」が使えない場合があります。また、宿泊予約サイト（じゃらん等）独自のポイント還元やWEB限定割引と併用しにくい点に注意が必要です。
                </p>
              </div>
            </div>
          </div>

          {/* 方式3: 旅行会社パッケージ型 */}
          <div className="p-6 bg-white rounded-3xl border border-stone-200 shadow-sm space-y-4">
            <div className="flex items-center gap-2">
              <span className="px-3 py-1 bg-blue-100 text-blue-900 font-bold text-xs rounded-full">方式 03</span>
              <h3 className="text-lg sm:text-xl font-bold text-stone-950 font-journal-serif">
                大手旅行会社・交通セットパッケージ型（JTB／ANA／HIS）
              </h3>
            </div>
            <p className="text-xs sm:text-sm text-stone-700 leading-relaxed">
              大手旅行会社の店頭窓口やWEBサイトで、新幹線チケットや往復航空券がセットになったパッケージ旅行の代金に充当できるクーポン方式です。
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs pt-2">
              <div className="bg-emerald-50 p-3.5 rounded-xl border border-emerald-200">
                <span className="font-bold text-emerald-900 block mb-1">👍 メリット＆向いている人</span>
                <p className="text-emerald-800 leading-relaxed">
                  北海道や沖縄、九州など、高額になりがちな飛行機代を含めた旅行総額に対して割引を利かせることができます。JTBなら店舗で旅行のプロに相談しながら行程を決められる安心感があります。
                </p>
              </div>
              <div className="bg-amber-50 p-3.5 rounded-xl border border-amber-200">
                <span className="font-bold text-amber-900 block mb-1">⚠️ 注意点・落とし穴</span>
                <p className="text-amber-800 leading-relaxed">
                  有効期限が約1年間と短めのものが多く、予約変更の柔軟性が低めです。また、宿単体で予約するよりもパッケージ全体の料金設定が割高になるケースがあるため、個別に新幹線を手配した方が安い場合もあります。
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* よくある質問（FAQ） */}
        <section className="my-10 space-y-6">
          <div className="border-t border-stone-200 pt-8">
            <h2 className="text-xl sm:text-2xl font-bold font-journal-serif text-stone-900">
              ふるさと納税旅行クーポンの方式比較に関するよくある質問（FAQ）
            </h2>
          </div>

          <div className="space-y-4">
            <div className="p-5 rounded-2xl bg-white border border-stone-200 shadow-xs space-y-2">
              <h3 className="text-sm sm:text-base font-bold text-stone-900 flex items-center gap-2">
                <span className="px-2 py-0.5 bg-amber-600 text-white text-xs font-black rounded-md">Q</span>
                12月31日の大晦日に駆け込み寄付する場合、一番安全なポータルはどこですか？
              </h3>
              <p className="text-xs sm:text-sm text-stone-700 leading-relaxed pl-6 border-l-2 border-amber-300">
                <span className="font-bold text-amber-800">A. </span>
                圧倒的に<strong>楽天トラベル</strong>が安全です。理由は「有効期限が3年と長い」「あとから割引ができる」の2点に尽きます。年末に焦って宿を決める必要がなく、寄付決済だけ年内に完了させておけば、年明けにゆっくり旅行計画を立てられます。
              </p>
            </div>

            <div className="p-5 rounded-2xl bg-white border border-stone-200 shadow-xs space-y-2">
              <h3 className="text-sm sm:text-base font-bold text-stone-900 flex items-center gap-2">
                <span className="px-2 py-0.5 bg-amber-600 text-white text-xs font-black rounded-md">Q</span>
                複数の自治体で旅行クーポンをもらった場合、1回の旅行で合算して使えますか？
              </h3>
              <p className="text-xs sm:text-sm text-stone-700 leading-relaxed pl-6 border-l-2 border-amber-300">
                <span className="font-bold text-amber-800">A. </span>
                異なる自治体のクーポンを1つの宿で合算することはできません。宿泊クーポンは「その宿が所在する自治体」に寄付したクーポンのみ利用可能です。ただし、同一自治体に複数回寄付して獲得した同自治体のクーポンであれば、予約サイトの併用ルール内で同時に利用できる場合があります。
              </p>
            </div>

            <div className="p-5 rounded-2xl bg-white border border-stone-200 shadow-xs space-y-2">
              <h3 className="text-sm sm:text-base font-bold text-stone-900 flex items-center gap-2">
                <span className="px-2 py-0.5 bg-amber-600 text-white text-xs font-black rounded-md">Q</span>
                ポイントの有効期限が無期限の「ふるなびトラベル」のデメリットは何ですか？
              </h3>
              <p className="text-xs sm:text-sm text-stone-700 leading-relaxed pl-6 border-l-2 border-amber-300">
                <span className="font-bold text-amber-800">A. </span>
                対象となる宿泊施設数が楽天トラベルやじゃらんに比べて少ない点と、現地QR決済に対応しているプランしか選べない点です。行きたい宿がふるなびトラベルの提携施設に含まれているか、事前に検索して確認しておく必要があります。
              </p>
            </div>

            <div className="p-5 rounded-2xl bg-white border border-stone-200 shadow-xs space-y-2">
              <h3 className="text-sm sm:text-base font-bold text-stone-900 flex items-center gap-2">
                <span className="px-2 py-0.5 bg-amber-600 text-white text-xs font-black rounded-md">Q</span>
                クーポンの換金や知人への譲渡、キャンセル時の返金はどうなりますか？
              </h3>
              <p className="text-xs sm:text-sm text-stone-700 leading-relaxed pl-6 border-l-2 border-amber-300">
                <span className="font-bold text-amber-800">A. </span>
                ふるさと納税の性質上、クーポンの現金化や他者への転売・譲渡は全社禁止されています。予約をキャンセルした場合、有効期限内であればクーポンはマイクーポンに返還されますが、キャンセル料が発生した場合はキャンセル料への充当はできず、別途自己負担となるためご注意ください。
              </p>
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="my-12 text-center p-8 bg-gradient-to-r from-teal-800 via-emerald-800 to-teal-900 rounded-3xl text-white shadow-xl space-y-4">
          <h2 className="text-xl sm:text-3xl font-extrabold font-journal-serif">
            迷ったら最も使い勝手の良い楽天トラベルクーポンがおすすめ
          </h2>
          <p className="text-xs sm:text-sm text-teal-100 max-w-xl mx-auto leading-relaxed">
            掲載宿数No.1、有効期限3年間、予約後のあとから割引に対応。12月31日の締切直前でも即日寄付して枠をキープできます。
          </p>
          <div className="pt-2">
            <a
              href={AFFILIATE_FURUSATO_URL}
              target="_blank"
              rel="sponsored noopener noreferrer"
              className="inline-block px-8 py-4 bg-amber-400 hover:bg-amber-300 text-teal-950 font-black text-sm sm:text-base rounded-2xl shadow-lg transition transform hover:-translate-y-0.5"
            >
              楽天トラベル ふるさと納税クーポンをチェック ➔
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
        hotelName="主要9社 ふるさと納税旅行クーポン"
      />
    </div>
  );
}
'''

with open("src/app/furusato-tax-travel-coupon-comparison-all-portals-guide/page.tsx", "w", encoding="utf-8") as f:
    f.write(content)

print("Expanded furusato-tax-travel-coupon-comparison-all-portals-guide successfully!")
