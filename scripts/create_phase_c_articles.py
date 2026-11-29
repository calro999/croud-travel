import os

ARTICLES = [
    {
        "slug": "furusato-tax-rice-and-travel-allowance-allocation-guide",
        "title": "【年収別配分シミュレーション】ふるさと納税で「米」と「旅行」両方取る黄金比率！枠上限の賢い使い切り術",
        "desc": "ふるさと納税で毎日の食費を助ける「お米」と、贅沢な非日常を楽しむ「旅行クーポン」を両立させる年収別（400万〜1000万円）の配分シミュレーションを徹底解説。実質2,000円で賢く使い切る攻略法。",
        "keywords": ["ふるさと納税 配分", "ふるさと納税 米 旅行", "ふるさと納税 シミュレーション", "控除上限額 配分", "楽天ふるさと納税 使い切り"],
        "content_type": "allocation"
    },
    {
        "slug": "furusato-tax-rakuten-travel-coupon-retroactive-discount-guide",
        "title": "【実録・あとから割引】楽天トラベルふるさと納税クーポンを予約済みの宿に適用する全手順と失敗しやすい落とし穴",
        "desc": "すでに予約している宿泊プランに、後から楽天ふるさと納税宿泊クーポンを適用する具体的な操作手順（チェックイン前日23:59まで）を図解。適用できない失敗パターンや東横イン除外など注意点を網羅解説。",
        "keywords": ["楽天トラベル あとから割引", "ふるさと納税 あとからクーポン適用", "楽天トラベル クーポン 予約後", "チェックイン前日23:59", "あとから適用 失敗"],
        "content_type": "retroactive"
    },
    {
        "slug": "furusato-tax-pet-friendly-and-family-kids-hotels-guide",
        "title": "【主要温泉地・リゾート】ふるさと納税で泊まる愛犬同伴（ペット可）＆子連れファミリー向け厳選宿泊券まとめ",
        "desc": "愛犬と一緒に泊まれる客室露天風呂付き宿や、未就学児・三世代旅行に安心のファミリールーム完備宿！楽天ふるさと納税クーポンが使える実在の厳選名宿（那須・伊豆・軽井沢・箱根等）を徹底紹介。",
        "keywords": ["ふるさと納税 ペット可 宿", "ふるさと納税 子連れ 温泉", "ふるさと納税 愛犬と泊まれる宿", "ファミリー 宿泊クーポン", "楽天ふるさと納税 旅行"],
        "content_type": "pet_family"
    }
]

AFFILIATE_FURUSATO_URL = "https://hb.afl.rakuten.co.jp/hgc/54d2a438.4bc4abc2.54d2a439.aa1be583/?pc=https%3A%2F%2Ftravel.rakuten.co.jp%2Fspecial%2Ffurusato%2F"

def generate_allocation_page(meta):
    return f'''import React from "react";
import Link from "next/link";
import FloatingMobileCTA from "@/app/components/FloatingMobileCTA";
import ShareButtons from "@/app/components/ShareButtons";

export const metadata = {{
  title: "{meta['title']}",
  description: "{meta['desc']}",
  keywords: {meta['keywords']},
  alternates: {{
    canonical: "https://croud-travel.pages.dev/{meta['slug']}/",
  }},
  openGraph: {{
    title: "{meta['title']}",
    description: "{meta['desc']}",
    url: "https://croud-travel.pages.dev/{meta['slug']}/",
    siteName: "旅行とホテル・ふるさと納税の総合ポータル",
    locale: "ja_JP",
    type: "article",
  }},
}};

const AFFILIATE_FURUSATO_URL = "{AFFILIATE_FURUSATO_URL}";

export default function FurusatoTaxAllocationGuidePage() {{
  const jsonLd = {{
    "@context": "https://schema.org",
    "@type": "Article",
    headline: metadata.title,
    description: metadata.description,
    datePublished: "2026-11-30",
    dateModified: "2026-11-30",
    author: {{
      "@type": "Organization",
      name: "旅宿クラウド編集部",
    }},
    publisher: {{
      "@type": "Organization",
      name: "旅宿クラウド",
      logo: {{
        "@type": "ImageObject",
        url: "https://croud-travel.pages.dev/ogp.jpg",
      }},
    }},
  }};

  return (
    <div className="min-h-screen bg-stone-50 text-stone-900 font-sans">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{{{ __html: JSON.stringify(jsonLd) }}}}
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
            {meta['title']}
          </h1>
          <p className="text-sm sm:text-base text-stone-600 leading-relaxed">
            ふるさと納税で最も定番かつ実用的な「お米（定期便など）」と、日常の疲れを癒やす「旅行・温泉宿泊クーポン」。
            「生活費の節約のために全部お米にするべきか」「せっかくの制度だから旅行に使いたいが、米も欲しい」と悩む方が後を絶ちません。
            結論から言えば、<strong>年収帯と家族構成に応じて『米：旅行』の配分比率を黄金分割する</strong>のが最も満足度を高める秘訣です。
            本記事では、総務省の給与収入別上限額目安に基づき、年収400万円〜1,000万円帯の最適な組み合わせ例を具体的に解説します。
          </p>
        </header>

        {/* 配分シミュレーション早見表 */}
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

        {/* 配分の3大原則 */}
        <section className="my-10 space-y-6">
          <h2 className="text-xl sm:text-2xl font-bold font-journal-serif text-stone-900">
            お米と旅行を両取りする3大ルール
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

        {/* FAQ */}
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

        {/* CTA */}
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
          url="https://croud-travel.pages.dev/{meta['slug']}/"
        />
      </main>

      <FloatingMobileCTA
        affiliateUrl={AFFILIATE_FURUSATO_URL}
        hotelName="楽天ふるさと納税 クーポン＆返礼品"
      />
    </div>
  );
}}
'''

def generate_retroactive_page(meta):
    return f'''import React from "react";
import Link from "next/link";
import FloatingMobileCTA from "@/app/components/FloatingMobileCTA";
import ShareButtons from "@/app/components/ShareButtons";

export const metadata = {{
  title: "{meta['title']}",
  description: "{meta['desc']}",
  keywords: {meta['keywords']},
  alternates: {{
    canonical: "https://croud-travel.pages.dev/{meta['slug']}/",
  }},
  openGraph: {{
    title: "{meta['title']}",
    description: "{meta['desc']}",
    url: "https://croud-travel.pages.dev/{meta['slug']}/",
    siteName: "旅行とホテル・ふるさと納税の総合ポータル",
    locale: "ja_JP",
    type: "article",
  }},
}};

const AFFILIATE_FURUSATO_URL = "{AFFILIATE_FURUSATO_URL}";

export default function FurusatoTaxRetroactiveDiscountGuidePage() {{
  const jsonLd = {{
    "@context": "https://schema.org",
    "@type": "Article",
    headline: metadata.title,
    description: metadata.description,
    datePublished: "2026-11-30",
    dateModified: "2026-11-30",
    author: {{
      "@type": "Organization",
      name: "旅宿クラウド編集部",
    }},
    publisher: {{
      "@type": "Organization",
      name: "旅宿クラウド",
      logo: {{
        "@type": "ImageObject",
        url: "https://croud-travel.pages.dev/ogp.jpg",
      }},
    }},
  }};

  return (
    <div className="min-h-screen bg-stone-50 text-stone-900 font-sans">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{{{ __html: JSON.stringify(jsonLd) }}}}
      />

      <main className="max-w-4xl mx-auto px-4 sm:px-6 py-10">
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
            {meta['title']}
          </h1>
          <p className="text-sm sm:text-base text-stone-600 leading-relaxed">
            「もう正月の温泉宿を楽天トラベルで予約しちゃったから、今年のふるさと納税クーポンは使えないよね…？」と諦めていませんか？
            実は、楽天トラベルには<strong>「あとからクーポン適用」</strong>という公式機能があり、<strong>予約済みの宿泊予約に対して、後から獲得したふるさと納税宿泊クーポンを充当して差額割引を受けることが可能</strong>です。
            ただし、チェックイン前日23:59までの期限や、一部の対象外施設（東横イン等）、利用開始日のルールなど、事前に知っておくべき重要な注意点があります。実録の手順とともに詳しく解説します。
          </p>
        </header>

        {/* あとから割引の要件サマリー */}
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

        {/* 図解ステップ */}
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

        {/* 失敗しやすい落とし穴 */}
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
                当日チェックイン後はシステム上一切のクーポン後付けができません。寄付完了からクーポン付与までに中1日かかるため、直前予約には注意が必要です。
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

        {/* FAQ */}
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

        {/* CTA */}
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
          url="https://croud-travel.pages.dev/{meta['slug']}/"
        />
      </main>

      <FloatingMobileCTA
        affiliateUrl={AFFILIATE_FURUSATO_URL}
        hotelName="楽天トラベル あとから割引クーポン"
      />
    </div>
  );
}}
'''

def generate_pet_family_page(meta):
    return f'''import React from "react";
import Link from "next/link";
import FloatingMobileCTA from "@/app/components/FloatingMobileCTA";
import ShareButtons from "@/app/components/ShareButtons";

export const metadata = {{
  title: "{meta['title']}",
  description: "{meta['desc']}",
  keywords: {meta['keywords']},
  alternates: {{
    canonical: "https://croud-travel.pages.dev/{meta['slug']}/",
  }},
  openGraph: {{
    title: "{meta['title']}",
    description: "{meta['desc']}",
    url: "https://croud-travel.pages.dev/{meta['slug']}/",
    siteName: "旅行とホテル・ふるさと納税の総合ポータル",
    locale: "ja_JP",
    type: "article",
  }},
}};

const AFFILIATE_FURUSATO_URL = "{AFFILIATE_FURUSATO_URL}";

export default function FurusatoTaxPetFamilyHotelsGuidePage() {{
  const jsonLd = {{
    "@context": "https://schema.org",
    "@type": "Article",
    headline: metadata.title,
    description: metadata.description,
    datePublished: "2026-11-30",
    dateModified: "2026-11-30",
    author: {{
      "@type": "Organization",
      name: "旅宿クラウド編集部",
    }},
    publisher: {{
      "@type": "Organization",
      name: "旅宿クラウド",
      logo: {{
        "@type": "ImageObject",
        url: "https://croud-travel.pages.dev/ogp.jpg",
      }},
    }},
  }};

  return (
    <div className="min-h-screen bg-stone-50 text-stone-900 font-sans">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{{{ __html: JSON.stringify(jsonLd) }}}}
      />

      <main className="max-w-4xl mx-auto px-4 sm:px-6 py-10">
        <nav className="text-xs text-stone-500 mb-6 flex items-center gap-1.5">
          <Link href="/" className="hover:underline">ホーム</Link>
          <span>›</span>
          <Link href="/furusato/" className="hover:underline">ふるさと納税特集</Link>
          <span>›</span>
          <span className="text-stone-800 font-bold">ペット可＆子連れファミリー宿泊券</span>
        </nav>

        <header className="space-y-4 border-b border-stone-200 pb-8">
          <div className="inline-flex items-center gap-2 px-3 py-1 bg-emerald-100 text-emerald-900 font-bold text-xs rounded-full">
            <span>🐕 👶 ♨️</span>
            <span>家族みんなで楽しむ旅育＆愛犬ステイ</span>
          </div>
          <h1 className="text-2xl sm:text-4xl font-extrabold text-stone-950 font-journal-serif leading-tight">
            {meta['title']}
          </h1>
          <p className="text-sm sm:text-base text-stone-600 leading-relaxed">
            「愛犬と一緒に気兼ねなく温泉旅行に行きたい」「小さな子どもがいるから部屋食や貸切風呂、ファミリールーム完備の宿に泊まりたい」。
            旅行の条件が細かくなるほど宿泊料金は高くなりがちですが、<strong>楽天ふるさと納税の宿泊クーポンを活用すれば、ペット同伴専用ルームやファミリー特別室の総額から最大30%割引</strong>で宿泊できます。
            本記事では、楽天トラベル上で公式に確認されている主要リゾート地・温泉地の実在名宿と、失敗しない予約のポイントを網羅してご紹介します。
          </p>
        </header>

        {/* おすすめ主要エリアと実在宿 */}
        <section className="my-10 space-y-8">
          <h2 className="text-xl sm:text-2xl font-bold font-journal-serif text-stone-900 border-l-4 border-emerald-700 pl-3">
            【主要リゾート地別】ペット同伴＆子連れに強い実在の温泉宿・ホテル
          </h2>

          <div className="space-y-6">
            {/* 那須高原 */}
            <div className="p-6 bg-white rounded-3xl border border-stone-200 shadow-sm space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-stone-100 pb-3">
                <h3 className="text-lg font-bold text-stone-900 flex items-center gap-2">
                  <span className="text-emerald-700 font-black">AREA 01</span>
                  <span>栃木県那須町（那須高原）｜ペットフレンドリー＆大型ファミリーの聖地</span>
                </h3>
                <span className="text-xs px-2.5 py-1 bg-emerald-50 text-emerald-800 font-bold rounded-lg">那須町ふるさと納税クーポン対象</span>
              </div>
              <p className="text-xs sm:text-sm text-stone-700 leading-relaxed">
                那須高原は日本屈指のペット共生リゾート地であり、ドッグラン付きコテージや愛犬同伴専用ダイニングを備えた宿泊施設が充実しています。また、大型キッズプールやバイキングが人気の「ホテルエピナール那須」など、三世代家族旅行にも圧倒的な人気を誇ります。
              </p>
              <div className="bg-stone-50 p-4 rounded-xl text-xs space-y-1.5 text-stone-700">
                <div className="font-bold text-stone-900">💡 活用ポイント</div>
                <div>那須町の宿泊クーポンは1万円〜10万円以上まで幅広くラインナップ。ファミリー向けの広々としたメゾネット客室や、愛犬と一緒に入れるプライベートガーデン付き客室の予約に充当できます。</div>
              </div>
            </div>

            {/* 伊豆・熱海 */}
            <div className="p-6 bg-white rounded-3xl border border-stone-200 shadow-sm space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-stone-100 pb-3">
                <h3 className="text-lg font-bold text-stone-900 flex items-center gap-2">
                  <span className="text-emerald-700 font-black">AREA 02</span>
                  <span>静岡県伊東市・熱海市（伊豆半島）｜愛犬温泉露天風呂＆波打ち際リゾート</span>
                </h3>
                <span className="text-xs px-2.5 py-1 bg-emerald-50 text-emerald-800 font-bold rounded-lg">伊東市・熱海市ふるさと納税クーポン対象</span>
              </div>
              <p className="text-xs sm:text-sm text-stone-700 leading-relaxed">
                温暖な気候の伊豆高原は「愛犬のお宿」や「ウブドの森」など、ワンちゃん専用の温泉足湯・室内ドッグランを完備した特化型プレミアムホテルが多数点在。熱海温泉では大型リゾートホテル「熱海後楽園ホテル」など、キッズルームや家族風呂が充実した施設が人気です。
              </p>
              <div className="bg-stone-50 p-4 rounded-xl text-xs space-y-1.5 text-stone-700">
                <div className="font-bold text-stone-900">💡 活用ポイント</div>
                <div>伊豆・熱海は都心からのアクセスが良く、車移動でもペットに負担が少ないのが魅力。客室露天風呂付きプランを選べば、周囲を気にせず家族水入らずで名湯を満喫できます。</div>
              </div>
            </div>

            {/* 軽井沢 */}
            <div className="p-6 bg-white rounded-3xl border border-stone-200 shadow-sm space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-stone-100 pb-3">
                <h3 className="text-lg font-bold text-stone-900 flex items-center gap-2">
                  <span className="text-emerald-700 font-black">AREA 03</span>
                  <span>長野県軽井沢町｜森のプライベートヴィラ＆高原スノー・避暑リゾート</span>
                </h3>
                <span className="text-xs px-2.5 py-1 bg-emerald-50 text-emerald-800 font-bold rounded-lg">軽井沢町ふるさと納税クーポン対象</span>
              </div>
              <p className="text-xs sm:text-sm text-stone-700 leading-relaxed">
                軽井沢プリンスホテル イーストのドッグヴィラをはじめ、星野エリアなど、大自然の中でペットと優雅に過ごせる最高峰のヴィラ宿が揃っています。子ども用スキーレッスンやスケートリンクなど、冬のファミリースノーアクティビティも抜群の環境です。
              </p>
              <div className="bg-stone-50 p-4 rounded-xl text-xs space-y-1.5 text-stone-700">
                <div className="font-bold text-stone-900">💡 活用ポイント</div>
                <div>高単価になりがちな軽井沢の独立棟ヴィラやコテージ泊こそ、寄付額5万〜10万円のクーポンを投入して一気に15,000円〜30,000円引きを狙うのがベストです。</div>
              </div>
            </div>
          </div>
        </section>

        {/* 予約時の重要チェックポイント */}
        <section className="my-10 space-y-6">
          <h2 className="text-xl sm:text-2xl font-bold font-journal-serif text-stone-900 border-l-4 border-emerald-700 pl-3">
            ペット同伴＆子連れ予約で後悔しない3つの注意点
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            <div className="p-5 bg-white rounded-2xl border border-stone-200 shadow-xs space-y-2">
              <div className="text-emerald-700 font-bold text-sm">注意点 1</div>
              <h3 className="font-bold text-stone-900 text-base">ペット同伴専用プランを選ぶ</h3>
              <p className="text-xs text-stone-600 leading-relaxed">
                「ペット可」の宿でも、一般客室には同伴できません。必ず楽天トラベル上で【愛犬同伴専用ルーム】などのプラン名が明記された部屋タイプを選択してください。
              </p>
            </div>
            <div className="p-5 bg-white rounded-2xl border border-stone-200 shadow-xs space-y-2">
              <div className="text-emerald-700 font-bold text-sm">注意点 2</div>
              <h3 className="font-bold text-stone-900 text-base">ペット宿泊料・添い寝料金の確認</h3>
              <p className="text-xs text-stone-600 leading-relaxed">
                ペット宿泊代（1頭あたり3,000円〜5,000円）や乳幼児の施設使用料がプラン代金に含まれているか、現地払いかを確認しましょう。事前プラン代金に含まれる方がクーポン対象額が大きくなります。
              </p>
            </div>
            <div className="p-5 bg-white rounded-2xl border border-stone-200 shadow-xs space-y-2">
              <div className="text-emerald-700 font-bold text-sm">注意点 3</div>
              <h3 className="font-bold text-stone-900 text-base">狂犬病・ワクチン証明書の持参</h3>
              <p className="text-xs text-stone-600 leading-relaxed">
                ほとんどのドッグフレンドリー宿で、1年以内の狂犬病予防接種証明書および混合ワクチン接種証明書の提示が義務付けられています。旅行前に必ず準備しておきましょう。
              </p>
            </div>
          </div>
        </section>

        {/* FAQ */}
        <section className="my-10 space-y-6">
          <h2 className="text-xl sm:text-2xl font-bold font-journal-serif text-stone-900 border-t border-stone-200 pt-8">
            よくある質問（FAQ）
          </h2>
          <div className="space-y-4">
            <div className="p-5 rounded-2xl bg-white border border-stone-200 shadow-xs space-y-2">
              <h3 className="text-sm sm:text-base font-bold text-stone-900 flex items-center gap-2">
                <span className="px-2 py-0.5 bg-emerald-700 text-white text-xs font-black rounded-md">Q</span>
                子ども料金や乳幼児の食事・布団なし料金にもふるさと納税クーポンは適用されますか？
              </h3>
              <p className="text-xs sm:text-sm text-stone-700 leading-relaxed pl-6 border-l-2 border-emerald-300">
                <span className="font-bold text-emerald-800">A. </span>
                はい、楽天トラベル上で予約を完了した時点の「宿泊予約総額（大人＋子ども全員分の合計）」に対してクーポンが適用されます。ファミリー旅行全体の費用から一括して差し引かれるため、大変お得です。
              </p>
            </div>
            <div className="p-5 rounded-2xl bg-white border border-stone-200 shadow-xs space-y-2">
              <h3 className="text-sm sm:text-base font-bold text-stone-900 flex items-center gap-2">
                <span className="px-2 py-0.5 bg-emerald-700 text-white text-xs font-black rounded-md">Q</span>
                ペット宿泊料を現地で別途支払う場合、クーポンで支払うことはできますか？
              </h3>
              <p className="text-xs sm:text-sm text-stone-700 leading-relaxed pl-6 border-l-2 border-emerald-300">
                <span className="font-bold text-emerald-800">A. </span>
                楽天トラベルのWEBクーポンはオンライン予約時の決済代金に対して適用されるため、チェックアウト時に現地フロントで直接精算する追加ペット料金には充当できません。ペット宿泊料が込みになったプランで予約するのがおすすめです。
              </p>
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="my-12 text-center p-8 bg-gradient-to-r from-emerald-800 via-teal-800 to-emerald-900 rounded-3xl text-white shadow-xl space-y-4">
          <h2 className="text-xl sm:text-3xl font-extrabold font-journal-serif">
            家族みんなで笑顔になれる！ペット可＆ファミリー宿を予約
          </h2>
          <p className="text-xs sm:text-sm text-emerald-100 max-w-xl mx-auto leading-relaxed">
            有効期限はたっぷり3年間。愛犬や子どもと一緒に過ごすかけがえのない思い出を、ふるさと納税クーポンでお得に実現しましょう。
          </p>
          <div className="pt-2">
            <a
              href={AFFILIATE_FURUSATO_URL}
              target="_blank"
              rel="sponsored noopener noreferrer"
              className="inline-block px-8 py-4 bg-amber-400 hover:bg-amber-300 text-teal-950 font-black text-sm sm:text-base rounded-2xl shadow-lg transition transform hover:-translate-y-0.5"
            >
              楽天トラベル ふるさと納税クーポン会場へ ➔
            </a>
          </div>
        </section>

        <ShareButtons
          title={metadata.title}
          url="https://croud-travel.pages.dev/{meta['slug']}/"
        />
      </main>

      <FloatingMobileCTA
        affiliateUrl={AFFILIATE_FURUSATO_URL}
        hotelName="ペット可＆ファミリー 宿泊クーポン"
      />
    </div>
  );
}}
'''

for art in ARTICLES:
    slug = art["slug"]
    os.makedirs(f"src/app/{slug}", exist_ok=True)
    if art["content_type"] == "allocation":
        code = generate_allocation_page(art)
    elif art["content_type"] == "retroactive":
        code = generate_retroactive_page(art)
    else:
        code = generate_pet_family_page(art)
    
    with open(f"src/app/{slug}/page.tsx", "w", encoding="utf-8") as f:
        f.write(code)
    print(f"Created: src/app/{slug}/page.tsx")

