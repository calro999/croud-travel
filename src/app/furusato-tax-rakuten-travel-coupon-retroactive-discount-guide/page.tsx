import React from "react";
import Link from "next/link";
import FloatingMobileCTA from "@/app/components/FloatingMobileCTA";
import ShareButtons from "@/app/components/ShareButtons";

export const metadata = {
  title: "【実録・あとから割引】楽天トラベルふるさと納税クーポンを予約済みの宿に適用する全手順と失敗しやす",
  description: "すでに予約している宿泊プランに、後から楽天ふるさと納税宿泊クーポンを適用する具体的な操作手順（チェックイン前日23:59まで）を図解。適用できない失敗パターンや東横イン除外など注意点を網羅解説。",
  keywords: ["楽天トラベル あとから割引", "ふるさと納税 あとからクーポン適用", "楽天トラベル クーポン 予約後", "チェックイン前日23:59", "あとから適用 失敗"],
  alternates: {
    canonical: "https://croud-travel.pages.dev/furusato-tax-rakuten-travel-coupon-retroactive-discount-guide/",
  },
  openGraph: {
    title: "【実録・あとから割引】楽天トラベルふるさと納税クーポンを予約済みの宿に適用する全手順と失敗しやす",
    description: "すでに予約している宿泊プランに、後から楽天ふるさと納税宿泊クーポンを適用する具体的な操作手順（チェックイン前日23:59まで）を図解。",
    url: "https://croud-travel.pages.dev/furusato-tax-rakuten-travel-coupon-retroactive-discount-guide/",
    siteName: "旅行とホテル・ふるさと納税の総合ポータル",
    locale: "ja_JP",
    type: "article",
  },
};

const AFFILIATE_FURUSATO_URL = "https://hb.afl.rakuten.co.jp/hgc/54d2a438.4bc4abc2.54d2a439.aa1be583/?pc=https%3A%2F%2Ftravel.rakuten.co.jp%2Fspecial%2Ffurusato%2F";

export default function FurusatoTaxRetroactiveDiscountGuidePage() {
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
          <span className="text-[10px] text-emerald-200/80">12月31日締切・有効期限3年</span>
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
          <span>📊</span><span>【あとから割引の要点】キャンセル不要で最大30%割引</span>
        </h3>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-center">
          <div className="p-2.5 bg-white rounded-xl border border-amber-200/60 shadow-2xs">
            <span className="block text-[11px] text-stone-500 font-bold">予約取り直し</span>
            <span className="text-sm font-black text-emerald-700">不要（既存予約OK）</span>
          </div>
          <div className="p-2.5 bg-white rounded-xl border border-amber-200/60 shadow-2xs">
            <span className="block text-[11px] text-stone-500 font-bold">利用開始日</span>
            <span className="text-sm font-black text-stone-800">寄付日の翌々日</span>
          </div>
          <div className="p-2.5 bg-white rounded-xl border border-amber-200/60 shadow-2xs">
            <span className="block text-[11px] text-stone-500 font-bold">適用期限</span>
            <span className="text-sm font-black text-amber-800">チェックイン前日</span>
          </div>
          <div className="p-2.5 bg-white rounded-xl border border-amber-200/60 shadow-2xs">
            <span className="block text-[11px] text-stone-500 font-bold">有効期限</span>
            <span className="text-sm font-black text-emerald-700">利用開始から3年</span>
          </div>
        </div>
      </div>

        <nav className="text-xs text-stone-500 mb-6 flex items-center gap-1.5">
          <Link href="/" className="hover:underline">ホーム</Link>
          <span>›</span>
          <Link href="/furusato/" className="hover:underline">ふるさと納税特集</Link>
          <span>›</span>
          <span className="text-stone-800 font-bold">予約済みの宿にあとから割引</span>
        </nav>

        <header className="space-y-4 border-b border-stone-200 pb-8">
          <div className="inline-flex items-center gap-2 px-3 py-1 bg-teal-100 text-teal-900 font-bold text-xs rounded-full">
            <span>⚙️ 📱</span>
            <span>楽天公式機能・徹底図解ガイド</span>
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
            「もう正月の温泉宿を楽天トラベルで予約しちゃったから、今年のふるさと納税クーポンは使えないよね…？」と諦めていませんか？
            実は、楽天トラベルには<strong>「あとからクーポン適用」</strong>という公式機能があり、<strong>予約済みの宿泊予約に対して、後から獲得したふるさと納税宿泊クーポンを充当して差額割引を受けることが可能</strong>です。
            ただし、チェックイン前日23:59までの期限や、一部の対象外施設（東横イン等）、利用開始日のルールなど、事前に知っておくべき重要な注意点があります。実録の手順とともに詳しく解説します。
          </p>
        </header>

        <section className="my-10 p-6 bg-gradient-to-br from-teal-900 to-slate-900 text-white rounded-3xl shadow-xl space-y-4">
          <h2 className="text-lg sm:text-xl font-bold font-journal-serif flex items-center gap-2">
            <span>✅</span>
            <span>「あとからクーポン適用」ができる4つの必須条件</span>
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs sm:text-sm">
            <div className="bg-white/10 p-4 rounded-xl border border-white/10">
              <span className="font-bold text-teal-300 block mb-1">条件 1: チェックイン前日23:59まで</span>
              <p className="text-stone-200 leading-relaxed">
                宿泊当日の適用は不可。必ずチェックイン日の前日23時59分までに個人ページから操作する必要があります。
              </p>
            </div>
            <div className="bg-white/10 p-4 rounded-xl border border-white/10">
              <span className="font-bold text-teal-300 block mb-1">条件 2: 宿泊先が自治体の対象宿であること</span>
              <p className="text-stone-200 leading-relaxed">
                予約している宿が、寄付した自治体のふるさと納税クーポン対象施設として登録されている必要があります。
              </p>
            </div>
            <div className="bg-white/10 p-4 rounded-xl border border-white/10">
              <span className="font-bold text-teal-300 block mb-1">条件 3: クーポンが「利用開始日」を迎えていること</span>
              <p className="text-stone-200 leading-relaxed">
                クーポンの利用開始日は「原則寄付日の翌々日」です。寄付直後（当日）は予約に適用できないため2日待つ必要があります。
              </p>
            </div>
            <div className="bg-white/10 p-4 rounded-xl border border-white/10">
              <span className="font-bold text-teal-300 block mb-1">条件 4: オンライン決済または現地決済の予約</span>
              <p className="text-stone-200 leading-relaxed">
                楽天トラベル上の通常国内宿泊予約であれば、事前カード決済・現地決済のどちらでもあとから適用可能です（カード決済は差額が自動返金）。
              </p>
            </div>
          </div>
        </section>

        <section className="my-10 space-y-6">
          <h2 className="text-xl sm:text-2xl font-bold font-journal-serif text-stone-900 border-l-4 border-teal-800 pl-3">
            あとから割引を適用する具体的な操作ステップ（スマホ／PC共通）
          </h2>

          <div className="space-y-4">
            <div className="p-5 bg-white rounded-2xl border border-stone-200 shadow-xs flex items-start gap-4">
              <span className="w-8 h-8 rounded-full bg-teal-800 text-white font-bold flex items-center justify-center shrink-0">1</span>
              <div className="space-y-1">
                <h3 className="font-bold text-stone-900 text-sm sm:text-base">楽天トラベルにログインし「個人ページ（予約確認）」を開く</h3>
                <p className="text-xs sm:text-sm text-stone-600 leading-relaxed">
                  楽天トラベルのトップページ右上またはアプリから「個人ページ」へアクセスし、現在予約中の国内宿泊一覧を表示します。
                </p>
              </div>
            </div>

            <div className="p-5 bg-white rounded-2xl border border-stone-200 shadow-xs flex items-start gap-4">
              <span className="w-8 h-8 rounded-full bg-teal-800 text-white font-bold flex items-center justify-center shrink-0">2</span>
              <div className="space-y-1">
                <h3 className="font-bold text-stone-900 text-sm sm:text-base">対象予約の「クーポンの利用条件を満たしています」ボタンを押す</h3>
                <p className="text-xs sm:text-sm text-stone-600 leading-relaxed">
                  クーポン利用条件を満たしている予約には、緑色または青色のバナーで「あとからクーポン適用」ボタンが表示されます。
                </p>
              </div>
            </div>

            <div className="p-5 bg-white rounded-2xl border border-stone-200 shadow-xs flex items-start gap-4">
              <span className="w-8 h-8 rounded-full bg-teal-800 text-white font-bold flex items-center justify-center shrink-0">3</span>
              <div className="space-y-1">
                <h3 className="font-bold text-stone-900 text-sm sm:text-base">保有しているふるさと納税クーポンを選択し、適用を確定する</h3>
                <p className="text-xs sm:text-sm text-stone-600 leading-relaxed">
                  マイクーポン内のふるさと納税クーポンにチェックを入れます。宿泊代金総額からクーポン額面分（例: 15,000円）が差し引かれた新しい支払総額を確認し、確定します。
                </p>
              </div>
            </div>

            <div className="p-5 bg-white rounded-2xl border border-stone-200 shadow-xs flex items-start gap-4">
              <span className="w-8 h-8 rounded-full bg-teal-800 text-white font-bold flex items-center justify-center shrink-0">4</span>
              <div className="space-y-1">
                <h3 className="font-bold text-stone-900 text-sm sm:text-base">事前決済済みの場合はクレジットカードへ差額返金される</h3>
                <p className="text-xs sm:text-sm text-stone-600 leading-relaxed">
                  事前オンラインカード決済ですでに決済が完了している場合、カード会社を通じてクーポン額面分の差額が自動返金されます（現地決済の場合は現地での支払額が安くなります）。
                </p>
              </div>
            </div>
          </div>
        </section>

        <section className="my-10 space-y-6">
          <h2 className="text-xl sm:text-2xl font-bold font-journal-serif text-stone-900 border-l-4 border-rose-600 pl-3">
            注意！「あとから適用」ができない5つの失敗パターン
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="p-4 bg-rose-50/60 rounded-2xl border border-rose-200 space-y-1">
              <h3 className="font-bold text-rose-950 text-sm flex items-center gap-1.5">
                <span>❌</span>
                <span>東横インなどの一部チェーンホテル</span>
              </h3>
              <p className="text-xs text-stone-700 leading-relaxed">
                東横インなど一部の宿泊施設は、楽天トラベルのあとからクーポン適用システム自体が非対応となっています。予約前に宿ページをご確認ください。
              </p>
            </div>

            <div className="p-4 bg-rose-50/60 rounded-2xl border border-rose-200 space-y-1">
              <h3 className="font-bold text-rose-950 text-sm flex items-center gap-1.5">
                <span>❌</span>
                <span>チェックイン前日の23:59を過ぎてしまった</span>
              </h3>
              <p className="text-xs text-stone-700 leading-relaxed">
                当日チェックイン後はシステム上一切のクーポン後付けができません。寄付完了からクーポンが利用開始日（原則翌々日）を迎えるまでに中1日かかるため、直前予約には注意が必要です。
              </p>
            </div>

            <div className="p-4 bg-rose-50/60 rounded-2xl border border-rose-200 space-y-1">
              <h3 className="font-bold text-rose-950 text-sm flex items-center gap-1.5">
                <span>❌</span>
                <span>日帰り・デイユースプランの予約</span>
              </h3>
              <p className="text-xs text-stone-700 leading-relaxed">
                ふるさと納税宿泊クーポンは「宿泊を伴うプラン」限定です。日帰り温泉入浴やデイユーステレワークプランには適用できません。
              </p>
            </div>

            <div className="p-4 bg-rose-50/60 rounded-2xl border border-rose-200 space-y-1">
              <h3 className="font-bold text-rose-950 text-sm flex items-center gap-1.5">
                <span>❌</span>
                <span>ANA/JAL楽パック（航空券付きツアー）</span>
              </h3>
              <p className="text-xs text-stone-700 leading-relaxed">
                交通機関がセットになったツアーパック予約は、通常の宿泊クーポンとは別枠となるため、宿泊単品のふるさと納税クーポンは適用対象外です。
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
                <span className="px-2 py-0.5 bg-teal-700 text-white text-xs font-black rounded-md">Q</span>
                すでに他のクーポン（宿クーポンや5と0のつく日）を使って予約していても併用できますか？
              </h3>
              <p className="text-xs sm:text-sm text-stone-700 leading-relaxed pl-6 border-l-2 border-teal-300">
                <span className="font-bold text-teal-800">A. </span>
                はい、クーポンの併用上限枚数（原則最大3枚まで）以内であれば、既存の割引クーポンを維持したまま、ふるさと納税クーポンを追加適用して二重割引にすることができます。
              </p>
            </div>
            <div className="p-5 rounded-2xl bg-white border border-stone-200 shadow-xs space-y-2">
              <h3 className="text-sm sm:text-base font-bold text-stone-900 flex items-center gap-2">
                <span className="px-2 py-0.5 bg-teal-700 text-white text-xs font-black rounded-md">Q</span>
                大晦日12月31日に寄付した場合、三が日（1月1日〜3日）の宿泊にあとから適用できますか？
              </h3>
              <p className="text-xs sm:text-sm text-stone-700 leading-relaxed pl-6 border-l-2 border-teal-300">
                <span className="font-bold text-teal-800">A. </span>
                間に合わない可能性が高いです。12月31日寄付の場合、利用開始日は翌々日（1月2日頃）となり、チェックイン前日23:59までの期限に引っかかります。年明けすぐの旅行ではなく、1月中旬以降や春以降の旅行への適用をおすすめします。
              </p>
            </div>
          </div>
        </section>

        <section className="my-12 text-center p-8 bg-gradient-to-r from-teal-800 via-emerald-800 to-teal-900 rounded-3xl text-white shadow-xl space-y-4">
          <h2 className="text-xl sm:text-3xl font-extrabold font-journal-serif">
            予約済みの宿もあきらめない！ふるさと納税クーポンをチェック
          </h2>
          <p className="text-xs sm:text-sm text-teal-100 max-w-xl mx-auto leading-relaxed">
            チェックイン前日23:59までなら後から割引OK。まずは泊まる宿がある自治体のクーポンを探してみましょう。
          </p>
          <div className="pt-2">
            <a
              href={AFFILIATE_FURUSATO_URL}
              target="_blank"
              rel="sponsored noopener noreferrer"
              className="inline-block px-8 py-4 bg-amber-400 hover:bg-amber-300 text-teal-950 font-black text-sm sm:text-base rounded-2xl shadow-lg transition transform hover:-translate-y-0.5"
            >
              楽天トラベル ふるさと納税クーポンを探す ➔
            </a>
          </div>
        </section>

        <ShareButtons
          title={metadata.title}
          url="https://croud-travel.pages.dev/furusato-tax-rakuten-travel-coupon-retroactive-discount-guide/"
        />
      
        <section className="mb-12 bg-white rounded-2xl p-6 md:p-8 border border-stone-200 shadow-sm">
          <h2 className="text-2xl font-bold text-stone-900 mb-4 pb-2 border-b border-amber-200 flex items-center gap-2">
            <span>📱</span>
            <span>「あとから割引」適用時のトラブル防止チェックリスト＆返金スケジュールの実態</span>
          </h2>
          <p className="text-stone-700 leading-relaxed mb-4">
            すでに楽天トラベルで成立している予約に対して、後からふるさと納税クーポンを適用する「あとから割引（既存予約への適用）」は非常に便利ですが、一部の決済方法やタイミングによってはエラーとなるケースがあります。適用前に必ず以下の要件を確認してください。
          </p>
          <div className="overflow-x-auto mb-6">
            <table className="min-w-full text-sm border-collapse border border-stone-200">
              <thead>
                <tr className="bg-amber-50">
                  <th className="border border-stone-200 p-2 text-left font-bold">項目</th>
                  <th className="border border-stone-200 p-2 text-left font-bold">適用可能（○）の条件</th>
                  <th className="border border-stone-200 p-2 text-left font-bold">適用不可（×）の注意点</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td className="border border-stone-200 p-2 font-bold">決済方法</td>
                  <td className="border border-stone-200 p-2">オンラインカード決済 / 現地決済（対応プラン）</td>
                  <td className="border border-stone-200 p-2">一部の法人決済、コンビニ決済などの即時確定枠</td>
                </tr>
                <tr className="bg-stone-50">
                  <td className="border border-stone-200 p-2 font-bold">適用期限</td>
                  <td className="border border-stone-200 p-2">チェックイン日前日の23:59まで</td>
                  <td className="border border-stone-200 p-2 font-bold text-rose-600">チェックイン日当日（0:00以降）はシステム上変更不可</td>
                </tr>
                <tr>
                  <td className="border border-stone-200 p-2 font-bold">自治体の一致</td>
                  <td className="border border-stone-200 p-2">予約先宿の所在地と寄付先自治体が完全一致</td>
                  <td className="border border-stone-200 p-2">隣接自治体の宿には適用不可（例：箱根町の宿に小田原市クーポン）</td>
                </tr>
                <tr className="bg-stone-50">
                  <td className="border border-stone-200 p-2 font-bold">クーポン併用</td>
                  <td className="border border-stone-200 p-2">楽天スーパーSALE、5と0のつく日、宿独自クーポン</td>
                  <td className="border border-stone-200 p-2">他のふるさと納税クーポンの重複（1予約1自治体1枚まで）</td>
                </tr>
              </tbody>
            </table>
          </div>
          <div className="bg-amber-50/50 p-4 rounded-xl border border-amber-200 text-sm text-stone-700 leading-relaxed mb-4">
            <h3 className="font-bold text-amber-950 mb-1">クレジットカード決済の場合の返金タイミング</h3>
            <p>
              オンラインカード決済済みの予約にあとから割引を適用した場合、元の決済金額からクーポン割引額を差し引いた差額で再オーソリ（再決済）が行われます。カード会社によっては一度全額引き落とされた後、翌月または翌々月の明細でクーポン分がマイナス返金される場合があります。
            </p>
          </div>
          <p className="text-stone-700 leading-relaxed text-sm">
            「予約は先に確保しておきたいが、年末のボーナス額や控除限度額が確定するまで寄付を待ちたい」というケースにおいて、あとから割引は最大の武器となります。
          </p>
        </section>


        <section className="mb-12 bg-white rounded-2xl p-6 md:p-8 border border-stone-200 shadow-sm">
          <h2 className="text-2xl font-bold text-stone-900 mb-4 pb-2 border-b border-amber-200 flex items-center gap-2">
            <span>❓</span>
            <span>「あとから割引」に関するよくあるトラブルと解決QAまとめ</span>
          </h2>
          <div className="space-y-4 text-stone-700 text-sm leading-relaxed mb-4">
            <div className="p-4 rounded-xl bg-stone-50 border border-stone-200">
              <h3 className="font-bold text-stone-900 mb-1">Q. あとから割引ボタンが表示されません。なぜですか？</h3>
              <p>
                A. チェックイン日当日を過ぎている場合、あるいは予約した宿の自治体と獲得したクーポンの自治体が異なっている可能性があります。また、すでに満額割引が適用されているプランなど、一部の特殊プランではあとから割引が利用できない場合があります。
              </p>
            </div>
            <div className="p-4 rounded-xl bg-stone-50 border border-stone-200">
              <h3 className="font-bold text-stone-900 mb-1">Q. 楽天ポイントを使って支払った予約にも適用できますか？</h3>
              <p>
                A. はい、適用可能です。クーポン適用後にポイント利用分の余剰が発生した場合は、利用ポイントが自動的に口座へ返還されます。
              </p>
            </div>
          </div>
        </section>


        <section className="mb-12 bg-white rounded-2xl p-6 md:p-8 border border-stone-200 shadow-sm">
          <h2 className="text-2xl font-bold text-stone-900 mb-4 pb-2 border-b border-amber-200 flex items-center gap-2">
            <span>🔍</span>
            <span>「あとから割引」を成功させるためのマイページ操作画面完全ガイド</span>
          </h2>
          <p className="text-stone-700 leading-relaxed mb-4">
            楽天トラベルの「個人ページ（予約確認・変更）」からあとから割引を適用する具体的な操作手順を分かりやすく図解解説します。
          </p>
          <div className="space-y-3 text-stone-700 text-sm leading-relaxed mb-4">
            <p>
              1. <strong>楽天トラベルにログイン：</strong> 予約時に使用した楽天IDでログインし、トップページ右上の「個人ページ（予約の確認・変更）」をクリックします。<br/>
              2. <strong>現在の予約一覧を開く：</strong> 対象の宿泊予約の詳細画面を表示し、「クーポンの利用条件を変更する」または「あとから割引を適用する」ボタンが表示されているかを確認します。<br/>
              3. <strong>獲得済みクーポンの選択：</strong> 自治体から付与された楽天トラベルふるさと納税クーポンを選択し、割引額が再計算された合計金額を確認します。<br/>
              4. <strong>変更手続きの完了：</strong> 変更確認画面で「変更を確定する」ボタンを押すと、登録メールアドレス宛に「予約内容変更完了メール」が即座に配信されます。
            </p>
          </div>
        </section>


        <section className="mb-12 bg-white rounded-2xl p-6 md:p-8 border border-stone-200 shadow-sm">
          <h2 className="text-2xl font-bold text-stone-900 mb-4 pb-2 border-b border-amber-200 flex items-center gap-2">
            <span>💡</span>
            <span>「あとから割引」を駆使した人気温泉旅館の最安値予約テクニック</span>
          </h2>
          <div className="space-y-4 text-stone-700 leading-relaxed text-sm">
            <p>
              ハイシーズン（年末年始、ゴールデンウィーク、お盆、紅葉・桜の特異日）の人気宿は、宿泊日の数ヶ月前から予約枠が埋まってしまいます。ふるさと納税クーポンの寄付手続きを行ってから空室を探していては、希望の客室がすでに満室となっているケースが珍しくありません。
            </p>
            <div className="p-4 rounded-xl bg-stone-50 border border-stone-200 space-y-2">
              <p><strong>ステップ1（空室の早期確保）：</strong> まずはキャンセル料無料プランで、希望の宿・希望の日程・お気に入りの客室（露天風呂付き客室など）を通常予約で押さえます。</p>
              <p><strong>ステップ2（利用開始と有効期限）：</strong> 宿泊クーポンは寄付日の翌々日から利用開始でき、有効期限は利用開始日から3年間あります。旅程に合わせて余裕を持って適用できます。</p>
              <p><strong>ステップ3（あとから割引のワンクリック実行）：</strong> クーポンが付与されたら、マイページから先ほどの予約にクーポンを適用。宿泊代金が即座に30%割り引かれます。</p>
            </div>
            <p>
              この「予約先行・あとから寄付割引」の戦略をとることで、人気宿の空室を確実に確保しつつ、ふるさと納税の控除メリットと楽天トラベルクーポンの割引活用を無理なく両立することが可能です。
            </p>
          </div>
        </section>

</main>

      <FloatingMobileCTA
        affiliateUrl={AFFILIATE_FURUSATO_URL}
        hotelName="楽天トラベル あとから割引クーポン"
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
