import React from "react";
import Link from "next/link";
import FloatingMobileCTA from "@/app/components/FloatingMobileCTA";
import ShareButtons from "@/app/components/ShareButtons";

export const metadata = {
  title: "【残り枠3万円・5万円】ふるさと納税で選ぶ温泉宿泊券・ホテルクーポン活用ガイド！実質2,000円",
  description: "12月駆け込みで枠があと3万円・5万円余った方へ！楽天ふるさと納税の宿泊クーポン（9,000円・15,000円割引）で泊まれるおすすめ名湯旅館や客室露天風呂宿、有効期限3年の活用術を徹底解説。",
  keywords: ["ふるさと納税 残り枠 3万円", "ふるさと納税 残り枠 5万円", "宿泊クーポン 3万円", "ふるさと納税 宿泊券 5万円", "楽天トラベル ふるさと納税"],
  alternates: {
    canonical: "https://croud-travel.pages.dev/furusato-tax-remaining-allowance-30000-50000-guide/",
  },
  openGraph: {
    title: "【残り枠3万円・5万円】ふるさと納税で選ぶ温泉宿泊券・ホテルクーポン活用ガイド！実質2,000円",
    description: "12月駆け込みで枠があと3万円・5万円余った方へ！楽天ふるさと納税の宿泊クーポン（9,000円・15,000円割引）で泊まれるおすすめ名湯旅館を解説。",
    url: "https://croud-travel.pages.dev/furusato-tax-remaining-allowance-30000-50000-guide/",
    siteName: "旅行とホテル・ふるさと納税の総合ポータル",
    locale: "ja_JP",
    type: "article",
  },
};

const AFFILIATE_FURUSATO_URL = "https://hb.afl.rakuten.co.jp/hgc/54d2a438.4bc4abc2.54d2a439.aa1be583/?pc=https%3A%2F%2Ftravel.rakuten.co.jp%2Fspecial%2Ffurusato%2F";

export default function FurusatoTaxRemainingAllowanceGuidePage() {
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
          <span className="text-stone-800 font-bold">残り枠3万・5万円ガイド</span>
        </nav>

        <header className="space-y-4 border-b border-stone-200 pb-8">
          <div className="inline-flex items-center gap-2 px-3 py-1 bg-teal-100 text-teal-900 font-bold text-xs rounded-full">
            <span>🎯</span>
            <span>12月駆け込み・残枠ぴったり消化術</span>
          </div>
          <h1 className="text-2xl sm:text-4xl font-extrabold text-stone-950 font-journal-serif leading-tight">
            残り枠3万円・5万円で何にする？ふるさと納税で選ぶ温泉宿泊券・ホテルクーポンの賢い使い道完全ガイド
          </h1>
          <p className="text-sm sm:text-base text-stone-600 leading-relaxed">
            12月の源泉徴収票を確認し、控除シミュレーションを行ってみたら「あと3万円くらい枠が余っている」「ちょうど5万円分残っている」という方が非常に多くいらっしゃいます。
            食品を頼むと冷凍庫がいっぱいになってしまう年末だからこそ、保管場所不要で最長3年有効な「楽天トラベルふるさと納税宿泊クーポン」が最も賢明な選択肢です。
          </p>
        </header>

        {/* 相互リンク：駆け込みガイド＆シミュレーター */}
        <section className="my-8 grid grid-cols-1 sm:grid-cols-2 gap-4">
          <Link
            href="/furusato-tax-december-yearend-rush-guide/"
            className="p-4 rounded-2xl bg-red-50 border border-red-200 hover:border-red-400 transition block space-y-1"
          >
            <span className="text-xs font-bold text-red-700 block">🚨 12月31日締切直前</span>
            <strong className="text-sm font-bold text-stone-900 block">大晦日駆け込み完全ガイド｜失敗ゼロの手順 →</strong>
            <p className="text-xs text-stone-600">オンラインワンストップ申請や決済トラブル対策を網羅。</p>
          </Link>
          <Link
            href="/furusato/simulator/"
            className="p-4 rounded-2xl bg-teal-50 border border-teal-200 hover:border-teal-400 transition block space-y-1"
          >
            <span className="text-xs font-bold text-teal-700 block">📊 控除上限シミュレーター</span>
            <strong className="text-sm font-bold text-stone-900 block">源泉徴収票から正確な残り枠を計算する →</strong>
            <p className="text-xs text-stone-600">給与年収と家族構成を入力するだけで上限額がすぐ分かる。</p>
          </Link>
        </section>

        {/* 3万円の使い道 */}
        <section className="my-10 bg-white border border-stone-200 rounded-3xl p-6 sm:p-8 shadow-sm space-y-6">
          <div className="flex items-center justify-between border-b border-stone-100 pb-3">
            <h2 className="text-xl sm:text-2xl font-bold text-stone-900 flex items-center gap-2">
              <span className="px-3 py-1 bg-teal-600 text-white text-sm font-black rounded-lg">あと3万円</span>
              <span>宿泊クーポン9,000円分で楽しむ週末温泉旅</span>
            </h2>
          </div>
          <p className="text-xs sm:text-sm text-stone-700 leading-relaxed">
            寄付額30,000円に対して、<strong>宿泊割引クーポン9,000円分</strong>が獲得できます。
            実質自己負担2,000円を差し引いても7,000円相当が純粋にお得になり、首都圏や関西圏からの1泊温泉旅行の宿泊代を大幅に圧縮できます。
          </p>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs">
            <div className="p-4 rounded-xl bg-stone-50 border border-stone-200 space-y-1.5">
              <strong className="font-bold text-stone-900 block text-sm">草津温泉（群馬県草津町）</strong>
              <p className="text-stone-600">1泊2食付き2万円台のプランに充当すれば、ほぼ半額に近い感覚で名湯を満喫できます。</p>
            </div>
            <div className="p-4 rounded-xl bg-stone-50 border border-stone-200 space-y-1.5">
              <strong className="font-bold text-stone-900 block text-sm">箱根温泉郷（神奈川県箱根町）</strong>
              <p className="text-stone-600">箱根町は2万円からクーポンがありますが、3万円枠なら9,000円引きで露天風呂付き宿の夕食アップグレードに最適。</p>
            </div>
            <div className="p-4 rounded-xl bg-stone-50 border border-stone-200 space-y-1.5">
              <strong className="font-bold text-stone-900 block text-sm">別府温泉（大分県別府市）</strong>
              <p className="text-stone-600">2万円〜3万円の寄付で杉乃井ホテルや山水館などの大型リゾート＆温泉旅館をお得に利用。</p>
            </div>
          </div>
        </section>

        {/* 5万円の使い道 */}
        <section className="my-10 bg-white border border-stone-200 rounded-3xl p-6 sm:p-8 shadow-sm space-y-6">
          <div className="flex items-center justify-between border-b border-stone-100 pb-3">
            <h2 className="text-xl sm:text-2xl font-bold text-stone-900 flex items-center gap-2">
              <span className="px-3 py-1 bg-amber-600 text-white text-sm font-black rounded-lg">あと5万円</span>
              <span>宿泊クーポン15,000円分で憧れの客室露天風呂・名門老舗宿へ</span>
            </h2>
          </div>
          <p className="text-xs sm:text-sm text-stone-700 leading-relaxed">
            寄付額50,000円なら、<strong>宿泊割引クーポン15,000円分</strong>が進呈されます。
            1.5万円の割引があれば、普段は1人1泊3万円以上する「客室露天風呂付き特別室」「離れヴィラ」「部屋食・個室懐石プラン」に躊躇なく手が届きます。
          </p>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs">
            <div className="p-4 rounded-xl bg-stone-50 border border-stone-200 space-y-1.5">
              <strong className="font-bold text-stone-900 block text-sm">由布院温泉（大分県由布市）</strong>
              <p className="text-stone-600">金鱗湖周辺の全室離れ宿や露天風呂付き客室で、静寂とプライベート感を味わう贅沢ステイ。</p>
            </div>
            <div className="p-4 rounded-xl bg-stone-50 border border-stone-200 space-y-1.5">
              <strong className="font-bold text-stone-900 block text-sm">有馬温泉（兵庫県神戸市）</strong>
              <p className="text-stone-600">兵衛向陽閣や欽山など、金泉・銀泉を誇る日本屈指の名門旅館の極上会席プランに充当。</p>
            </div>
            <div className="p-4 rounded-xl bg-stone-50 border border-stone-200 space-y-1.5">
              <strong className="font-bold text-stone-900 block text-sm">城崎温泉（兵庫県豊岡市）</strong>
              <p className="text-stone-600">冬の味覚の王様・津居山ガニや松葉ガニフルコース付きの宿泊プランを実質負担を抑えて予約。</p>
            </div>
          </div>
        </section>

        {/* 寄付手順と3年有効の安心感 */}
        <section className="my-10 p-6 sm:p-8 bg-stone-100 rounded-3xl border border-stone-300 space-y-4">
          <h2 className="text-xl sm:text-2xl font-bold text-stone-900">
            大晦日に寄付しても安心！有効期限は利用開始日（寄付翌々日）から3年間
          </h2>
          <p className="text-xs sm:text-sm text-stone-700 leading-relaxed">
            「12月31日に寄付しても、旅行の予定が立っていない」という心配は無用です。
            楽天トラベルのふるさと納税クーポンは、公式定義に基づき<strong>「利用開始日（原則寄付日の翌々日）から3年間」</strong>有効です。
            年末に枠だけ確定させてクーポンを獲得しておけば、来年の春休み、ゴールデンウィーク、夏休み、紅葉の秋など、ベストな季節を選んでゆっくり旅行を楽しめます。
          </p>
          <div className="pt-2 text-center">
            <a
              href={AFFILIATE_FURUSATO_URL}
              target="_blank"
              rel="sponsored noopener noreferrer"
              className="inline-block px-8 py-3.5 bg-gradient-to-r from-teal-600 to-emerald-600 text-white font-extrabold text-sm md:text-base rounded-2xl shadow-md hover:opacity-95 transition"
            >
              👉 【公式】楽天トラベルふるさと納税で対象宿を探す →
            </a>
          </div>
        </section>

        <ShareButtons
          title={metadata.title}
          url="https://croud-travel.pages.dev/furusato-tax-remaining-allowance-30000-50000-guide/"
        />
      </main>

      <FloatingMobileCTA
        affiliateUrl={AFFILIATE_FURUSATO_URL}
        hotelName="ふるさと納税 宿泊クーポン"
        price="残り枠3万・5万円に最適"
      />
      
    </div>
  );
}
