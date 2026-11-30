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
        <div className="my-2 flex items-center justify-center gap-2">
          <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded text-[11px] font-bold bg-stone-800 text-amber-400 border border-amber-500/30">
            <span>PR</span>
            <span>※本記事にはプロモーション（広告）が含まれています。</span>
          </span>
          <span className="text-xs text-stone-400 ml-2">最終更新日: 2026年11月30日</span>
        </div>
          <p className="text-sm sm:text-base text-stone-600 leading-relaxed">
            12月の源泉徴収票を確認し、控除シミュレーションを行ってみたら「あと3万円くらい枠が余っている」「ちょうど5万円分残っている」という方が非常に多くいらっしゃいます。
            食品を頼むと冷凍庫がいっぱいになってしまう、かといって日用品ばかり頼むのも味気ない……そんなときに最も満足度が高い選択肢が<strong>「楽天ふるさと納税の宿泊クーポン」</strong>です。
            本記事では、寄付額3万円（9,000円クーポン）・5万円（15,000円クーポン）で実際にどのような温泉旅館やホテルに泊まれるのか、端数枠の組み合わせ方、有効期限3年間の賢い活かし方を徹底解説します。
          </p>
        </header>

        <section className="my-10 p-6 bg-gradient-to-br from-teal-900 to-slate-900 text-white rounded-3xl shadow-xl">
          <h2 className="text-lg sm:text-xl font-bold font-journal-serif mb-4 flex items-center gap-2">
            <span>💡</span>
            <span>3万円・5万円の残り枠が宿泊クーポンに最も向いている3つの決定打</span>
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs sm:text-sm">
            <div className="bg-white/10 p-4 rounded-2xl border border-white/10">
              <div className="font-bold text-teal-300 mb-1">① 冷凍庫を圧迫しない</div>
              <p className="text-stone-200 text-xs leading-relaxed">
                お肉や海鮮をまとめて申し込むと冷凍庫がパンクしますが、宿泊クーポンなら物理的なお届け物はゼロ。楽天市場のデジタルマイクーポンに直接付与されます。
              </p>
            </div>
            <div className="bg-white/10 p-4 rounded-2xl border border-white/10">
              <div className="font-bold text-teal-300 mb-1">② 有効期限がたっぷり3年</div>
              <p className="text-stone-200 text-xs leading-relaxed">
                利用開始日（原則寄付翌々日）から3年間有効。年内に寄付だけ済ませておけば、来年のゴールデンウィークや夏休み、再来年の記念日旅行にゆっくり充当できます。
              </p>
            </div>
            <div className="bg-white/10 p-4 rounded-2xl border border-white/10">
              <div className="font-bold text-teal-300 mb-1">③ 予約後でも「あとから割引」可能</div>
              <p className="text-stone-200 text-xs leading-relaxed">
                すでに楽天トラベルで予約している日程があっても、チェックイン前日23:59までなら個人ページから後からクーポンを適用して割引を受けられます。
              </p>
            </div>
          </div>
        </section>

        {/* 金額帯別（3万円／5万円）の具体的な使い道の表 */}
        <section className="my-10 space-y-6">
          <h2 className="text-xl sm:text-2xl font-bold font-journal-serif text-stone-900 border-l-4 border-teal-800 pl-3">
            【寄付額別】3万円・5万円の宿泊クーポン額面と活用プラン早見表
          </h2>
          <p className="text-sm text-stone-700 leading-relaxed">
            ふるさと納税の宿泊クーポンは、総務省告示に基づき<strong>寄付額の最大30%分</strong>が宿泊補助クーポンとして付与されます。実質2,000円の自己負担を除き、全額が翌年の住民税控除および所得税還付の対象となります。
          </p>

          <div className="overflow-x-auto my-6">
            <table className="w-full text-xs sm:text-sm text-left border-collapse border border-slate-200 min-w-[600px]">
              <thead>
                <tr className="bg-slate-100 text-slate-800 font-bold">
                  <th className="border border-slate-200 p-3">寄付金額</th>
                  <th className="border border-slate-200 p-3">クーポン額面（30%）</th>
                  <th className="border border-slate-200 p-3">実質自己負担</th>
                  <th className="border border-slate-200 p-3">おすすめの宿泊・旅行スタイル</th>
                  <th className="border border-slate-200 p-3">主な対象実在自治体例</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200 bg-white">
                <tr className="hover:bg-slate-50">
                  <td className="border border-slate-200 p-3 font-bold text-teal-900 font-mono text-base">30,000円</td>
                  <td className="border border-slate-200 p-3 font-bold text-amber-600 font-mono text-base">9,000円分</td>
                  <td className="border border-slate-200 p-3 text-stone-600 font-mono">2,000円※</td>
                  <td className="border border-slate-200 p-3 text-stone-700 leading-relaxed">
                    ・週末の温泉宿1泊2食付きプランの値引き（1人あたり4,500円引）<br/>
                    ・夫婦・カップルの記念日ディナー付きアップグレード<br/>
                    ・出張や一人旅での高評価ビジネスホテル連泊利用
                  </td>
                  <td className="border border-slate-200 p-3 text-xs text-stone-600">
                    群馬県草津町、大分県由布市、岐阜県下呂市、北海道登別市など多数
                  </td>
                </tr>
                <tr className="hover:bg-slate-50">
                  <td className="border border-slate-200 p-3 font-bold text-teal-900 font-mono text-base">50,000円</td>
                  <td className="border border-slate-200 p-3 font-bold text-amber-600 font-mono text-base">15,000円分</td>
                  <td className="border border-slate-200 p-3 text-stone-600 font-mono">2,000円※</td>
                  <td className="border border-slate-200 p-3 text-stone-700 leading-relaxed">
                    ・憧れの客室露天風呂付き客室や離れ宿の予約<br/>
                    ・家族3〜4人の温泉旅行での総額大幅ディスカウント<br/>
                    ・高級リゾートホテル（星野リゾート等）の宿泊補助
                  </td>
                  <td className="border border-slate-200 p-3 text-xs text-stone-600">
                    神奈川県箱根町、大分県別府市、広島県廿日市市、兵庫県豊岡市など多数
                  </td>
                </tr>
                <tr className="hover:bg-slate-50 bg-stone-50/50">
                  <td className="border border-slate-200 p-3 font-bold text-teal-900 font-mono text-base">80,000円（合算）</td>
                  <td className="border border-slate-200 p-3 font-bold text-amber-600 font-mono text-base">24,000円分</td>
                  <td className="border border-slate-200 p-3 text-stone-600 font-mono">2,000円※</td>
                  <td className="border border-slate-200 p-3 text-stone-700 leading-relaxed">
                    ・3万円と5万円を同一自治体に寄付し、両方のクーポンを獲得<br/>
                    ・1回の宿泊予約で複数枚クーポンを併用して一括大幅割引
                  </td>
                  <td className="border border-slate-200 p-3 text-xs text-stone-600">
                    3万・5万円両方の段を提供する自治体（草津町、由布市等）
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-stone-500">
            ※実質自己負担2,000円は、年間の全ふるさと納税寄付の合計額に対して適用される控除上限額内の負担額です。
          </p>
        </section>

        {/* 3万円の使い道詳細 */}
        <section className="my-10 space-y-6">
          <div className="border-t border-stone-200 pt-8">
            <span className="text-xs font-bold text-teal-800 tracking-wider uppercase block mb-1">Use Case 01</span>
            <h2 className="text-xl sm:text-2xl font-bold font-journal-serif text-stone-900">
              あと3万円の残り枠活用法：宿泊クーポン9,000円分で楽しむ週末温泉旅
            </h2>
          </div>

          <div className="prose prose-stone max-w-none text-stone-700 space-y-4 text-sm sm:text-base leading-relaxed">
            <p>
              寄付額30,000円で発行される<strong>9,000円分の宿泊クーポン</strong>は、週末の1泊2日温泉旅行で最も使い勝手が良い金額帯です。
              1泊2食付きで1人あたり18,000円〜25,000円前後の人気温泉旅館（2名1室利用で総額36,000円〜50,000円）を予約する際、9,000円引きが適用されると、支払い総額が約20%〜25%オフになります。
            </p>
            <p>
              浮いた予算で、夕食時に地酒の飲み比べセットを追加したり、特選和牛への料理グレードアップを行ったり、貸切露天風呂の利用料に充てたりと、旅行全体の満足度を劇的に引き上げることができます。
            </p>

            <div className="bg-amber-50/70 p-5 rounded-2xl border border-amber-200 my-4 space-y-2">
              <h3 className="font-bold text-amber-950 text-sm flex items-center gap-2">
                <span>📍</span>
                <span>3万円枠で人気の実在温泉地・自治体モデル</span>
              </h3>
              <ul className="text-xs sm:text-sm text-stone-700 list-disc list-inside space-y-1.5">
                <li><strong>群馬県草津町（3万円寄付→9,000円クーポン）：</strong>名湯・草津温泉の湯畑周辺老舗旅館やリゾートホテル櫻井など。</li>
                <li><strong>大分県由布市（3万円寄付→9,000円クーポン）：</strong>金鱗湖近くの風情ある温泉宿や山あいの静かな離れ宿。</li>
                <li><strong>岐阜県下呂市（3万円寄付→9,000円クーポン）：</strong>日本三名泉の美肌湯を誇る飛騨川沿いの温泉旅館。</li>
              </ul>
            </div>
          </div>
        </section>

        {/* 5万円の使い道詳細 */}
        <section className="my-10 space-y-6">
          <div className="border-t border-stone-200 pt-8">
            <span className="text-xs font-bold text-teal-800 tracking-wider uppercase block mb-1">Use Case 02</span>
            <h2 className="text-xl sm:text-2xl font-bold font-journal-serif text-stone-900">
              あと5万円の残り枠活用法：宿泊クーポン15,000円分で憧れの客室露天風呂・名門老舗宿へ
            </h2>
          </div>

          <div className="prose prose-stone max-w-none text-stone-700 space-y-4 text-sm sm:text-base leading-relaxed">
            <p>
              寄付額50,000円で発行される<strong>15,000円分の宿泊クーポン</strong>は、普段なら少し躊躇してしまう「客室露天風呂付きスイート」や「ハイクラス名門旅館」に泊まる絶好のきっかけになります。
              例えば、1泊1人あたり30,000円〜40,000円の高級離れ宿（2名で総額60,000円〜80,000円）を予約する場合、15,000円の補助が入ることで、通常のスタンダード客室とほぼ変わらない自己負担額で最上位プランを体験できます。
            </p>
            <p>
              また、お子様連れのファミリー旅行でも、家族全員分の宿泊総額から15,000円が直接差し引かれるため、家計に大きなゆとりが生まれます。
            </p>

            <div className="bg-amber-50/70 p-5 rounded-2xl border border-amber-200 my-4 space-y-2">
              <h3 className="font-bold text-amber-950 text-sm flex items-center gap-2">
                <span>📍</span>
                <span>5万円枠で人気の実在温泉地・自治体モデル</span>
              </h3>
              <ul className="text-xs sm:text-sm text-stone-700 list-disc list-inside space-y-1.5">
                <li><strong>神奈川県箱根町（5万円寄付→15,000円クーポン）：</strong>強羅温泉の客室露天風呂宿や仙石原のラグジュアリーリゾート。</li>
                <li><strong>大分県別府市（5万円寄付→15,000円クーポン）：</strong>杉乃井ホテルや鉄輪温泉の源泉かけ流し老舗旅館。</li>
                <li><strong>兵庫県豊岡市（5万円寄付→15,000円クーポン）：</strong>城崎温泉の七大外湯めぐりと松葉ガニフルコース会席旅館。</li>
              </ul>
            </div>
          </div>
        </section>

        {/* 失敗しない端数枠消化のステップ */}
        <section className="my-10 space-y-6">
          <div className="border-t border-stone-200 pt-8">
            <h2 className="text-xl sm:text-2xl font-bold font-journal-serif text-stone-900">
              年末駆け込みで失敗しない！残り枠を宿泊クーポンに換える4ステップ
            </h2>
          </div>

          <div className="space-y-4">
            <div className="p-4 bg-white rounded-2xl border border-stone-200 shadow-sm flex items-start gap-4">
              <span className="w-8 h-8 rounded-full bg-teal-800 text-white font-bold flex items-center justify-center shrink-0">1</span>
              <div>
                <h3 className="font-bold text-stone-900 text-sm sm:text-base">上限額シミュレーターで正確な残り枠を計算する</h3>
                <p className="text-xs sm:text-sm text-stone-600 mt-1 leading-relaxed">
                  源泉徴収票の「支払金額」と家族構成を入力し、本年の年間控除上限額を正確に算出します。すでに他の返礼品に寄付した金額を差し引いた差額が今回のターゲットです。
                </p>
              </div>
            </div>

            <div className="p-4 bg-white rounded-2xl border border-stone-200 shadow-sm flex items-start gap-4">
              <span className="w-8 h-8 rounded-full bg-teal-800 text-white font-bold flex items-center justify-center shrink-0">2</span>
              <div>
                <h3 className="font-bold text-stone-900 text-sm sm:text-base">行きたい温泉地・行きたい宿の自治体（市区町村）を確認する</h3>
                <p className="text-xs sm:text-sm text-stone-600 mt-1 leading-relaxed">
                  宿泊クーポンは「自治体単位」で発行されます。例えば草津温泉なら「群馬県草津町」、別府温泉なら「大分県別府市」です。泊まりたい宿が所在する市町村のクーポンを選びましょう。
                </p>
              </div>
            </div>

            <div className="p-4 bg-white rounded-2xl border border-stone-200 shadow-sm flex items-start gap-4">
              <span className="w-8 h-8 rounded-full bg-teal-800 text-white font-bold flex items-center justify-center shrink-0">3</span>
              <div>
                <h3 className="font-bold text-stone-900 text-sm sm:text-base">12月31日23:59までに楽天ふるさと納税で寄付決済を完了する</h3>
                <p className="text-xs sm:text-sm text-stone-600 mt-1 leading-relaxed">
                  クレジットカード決済であれば、12月31日の深夜でも即時年内寄付扱いとなります。寄付完了後、原則として翌々日に楽天トラベルの「マイクーポン」に自動反映されます。
                </p>
              </div>
            </div>

            <div className="p-4 bg-white rounded-2xl border border-stone-200 shadow-sm flex items-start gap-4">
              <span className="w-8 h-8 rounded-full bg-teal-800 text-white font-bold flex items-center justify-center shrink-0">4</span>
              <div>
                <h3 className="font-bold text-stone-900 text-sm sm:text-base">有効期間3年の間にゆっくり宿を予約・適用する</h3>
                <p className="text-xs sm:text-sm text-stone-600 mt-1 leading-relaxed">
                  クーポンが付与されたら、焦って年末年始に泊まる必要はありません。有効期限はたっぷり3年間ありますので、希望の季節や連休に合わせて自由に旅行を計画できます。
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* よくある質問（FAQ） */}
        <section className="my-10 space-y-6">
          <div className="border-t border-stone-200 pt-8">
            <h2 className="text-xl sm:text-2xl font-bold font-journal-serif text-stone-900">
              残り枠3万・5万円の宿泊クーポンに関するよくある質問（FAQ）
            </h2>
          </div>

          <div className="space-y-4">
            <div className="p-5 rounded-2xl bg-white border border-stone-200 shadow-xs space-y-2">
              <h3 className="text-sm sm:text-base font-bold text-stone-900 flex items-center gap-2">
                <span className="px-2 py-0.5 bg-teal-700 text-white text-xs font-black rounded-md">Q</span>
                残り枠が4万円の場合、3万円と1万円に分けて寄付できますか？
              </h3>
              <p className="text-xs sm:text-sm text-stone-700 leading-relaxed pl-6 border-l-2 border-teal-200">
                <span className="font-bold text-teal-800">A. </span>
                はい、可能です。例えば草津町のように10,000円段と30,000円段の両方を提供している自治体であれば、3万円（9,000円クーポン）と1万円（3,000円クーポン）をそれぞれ寄付して合計12,000円分の割引を獲得できます。ただし、1回の宿泊予約で使えるクーポンの併用ルールは予約時に確認してください。
              </p>
            </div>

            <div className="p-5 rounded-2xl bg-white border border-stone-200 shadow-xs space-y-2">
              <h3 className="text-sm sm:text-base font-bold text-stone-900 flex items-center gap-2">
                <span className="px-2 py-0.5 bg-teal-700 text-white text-xs font-black rounded-md">Q</span>
                宿泊代金がクーポン額面より安い場合、お釣りは出ますか？
              </h3>
              <p className="text-xs sm:text-sm text-stone-700 leading-relaxed pl-6 border-l-2 border-teal-200">
                <span className="font-bold text-teal-800">A. </span>
                お釣りは出ません。例えば9,000円分のクーポンを8,000円の素泊まりプランに利用した場合、差額の1,000円分は失効してしまいます。クーポン額面以上の宿泊代金プラン（9,000円クーポンなら10,000円以上の宿泊プラン）で利用するのが最も無駄がありません。
              </p>
            </div>

            <div className="p-5 rounded-2xl bg-white border border-stone-200 shadow-xs space-y-2">
              <h3 className="text-sm sm:text-base font-bold text-stone-900 flex items-center gap-2">
                <span className="px-2 py-0.5 bg-teal-700 text-white text-xs font-black rounded-md">Q</span>
                楽天トラベルの「5と0のつく日」キャンペーンや他の宿クーポンと併用できますか？
              </h3>
              <p className="text-xs sm:text-sm text-stone-700 leading-relaxed pl-6 border-l-2 border-teal-200">
                <span className="font-bold text-teal-800">A. </span>
                はい、原則として楽天トラベルの「ふるさと納税宿泊クーポン」は、通常の宿泊割引クーポン（自治体発行クーポンや宿独自クーポン、5と0のつく日特典等）と最大3枚まで併用が可能です。二重・三重の割引を重ねることで、驚くほどお得に高級宿へ宿泊できます。
              </p>
            </div>

            <div className="p-5 rounded-2xl bg-white border border-stone-200 shadow-xs space-y-2">
              <h3 className="text-sm sm:text-base font-bold text-stone-900 flex items-center gap-2">
                <span className="px-2 py-0.5 bg-teal-700 text-white text-xs font-black rounded-md">Q</span>
                ワンストップ特例申請の手続きはいつまでに必要ですか？
              </h3>
              <p className="text-xs sm:text-sm text-stone-700 leading-relaxed pl-6 border-l-2 border-teal-200">
                <span className="font-bold text-teal-800">A. </span>
                寄付した翌年の1月10日自治体必着です。12月31日の大晦日に寄付した場合、郵送申請だと書類の返送が間に合わないリスクがあるため、マイナンバーカードを使ったオンラインワンストップ申請（「自治体マイページ」や「IAM」アプリ等）に対応している自治体を選ぶと即日完了できて安心です。
              </p>
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="my-12 text-center p-8 bg-gradient-to-r from-amber-500 via-orange-500 to-amber-600 rounded-3xl text-white shadow-xl space-y-4">
          <h2 className="text-xl sm:text-3xl font-extrabold font-journal-serif">
            今年の残り枠を無駄にしない！楽天ふるさと納税で宿を探す
          </h2>
          <p className="text-xs sm:text-sm text-amber-50 max-w-xl mx-auto leading-relaxed">
            有効期限は利用開始日からたっぷり3年間。12月31日の寄付締切直前でも間に合います。全国の人気温泉地・リゾートホテルの宿泊クーポンを今すぐチェックしましょう。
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
          url="https://croud-travel.pages.dev/furusato-tax-remaining-allowance-30000-50000-guide/"
        />
      
        <section className="mb-12 bg-white rounded-2xl p-6 md:p-8 border border-stone-200 shadow-sm">
          <h2 className="text-2xl font-bold text-stone-900 mb-4 pb-2 border-b border-amber-200 flex items-center gap-2">
            <span>💡</span>
            <span>年収別・残枠3万〜5万円の具体的おすすめ活用モデルケース徹底解説</span>
          </h2>
          <p className="text-stone-700 leading-relaxed mb-4">
            残枠が30,000円〜50,000円ある場合、1つの返礼品に全額を投入するだけでなく、寄付先を賢く分割して「週末の近場温泉旅＋日常の高級グルメ」に分散させるポートフォリオ戦略も極めて有効です。以下に年収別の実践的な配分モデルを示します。
          </p>
          <div className="space-y-4 mb-6">
            <div className="p-4 rounded-xl bg-amber-50/50 border border-amber-200">
              <h3 className="font-bold text-amber-950 mb-2">【年収500万円・独身または共働き世帯】寄付枠50,000円の配分例</h3>
              <p className="text-sm text-stone-700 leading-relaxed">
                ・<strong>楽天トラベルふるさと納税クーポン（30,000円寄付＝9,000円分クーポン）</strong>：近場の温泉地（箱根・伊豆・有馬など）の1泊2食付きプランに適用。<br/>
                ・<strong>お米定期便またはブランド牛（20,000円寄付）</strong>：家計の固定食費を強力に浮かせ、旅と日常の双方で満足度を最大化。
              </p>
            </div>
            <div className="p-4 rounded-xl bg-amber-50/50 border border-amber-200">
              <h3 className="font-bold text-amber-950 mb-2">【年収700万円・夫婦子1人世帯】残枠40,000円の配分例</h3>
              <p className="text-sm text-stone-700 leading-relaxed">
                ・<strong>家族向けリゾートホテル用クーポン（30,000円寄付＝9,000円分クーポン）</strong>：ファミリー歓迎宿やバイキングが充実したリゾートに充当。<br/>
                ・<strong>地域名産スイーツ・フルーツ（10,000円寄付）</strong>：家族みんなで楽しめる旬の特産品をチョイス。
              </p>
            </div>
            <div className="p-4 rounded-xl bg-amber-50/50 border border-amber-200">
              <h3 className="font-bold text-amber-950 mb-2">【年末駆け込み時】端数枠35,000円のスマート消化術</h3>
              <p className="text-sm text-stone-700 leading-relaxed">
                12月31日直前に端数が出た場合、有効期限3年間の楽天トラベルクーポン（10,000円×2口＝6,000円クーポン＋15,000円×1口＝4,500円クーポン）に全額寄付しておけば、翌年〜翌々年の旅行計画が決まるまでじっくり保有できます。
              </p>
            </div>
          </div>
          <p className="text-stone-700 leading-relaxed">
            寄付の完了は12月31日23:59までの決済完了が条件となります。クレジットカードの承認遅延やメンテナンスを考慮し、12月31日の22:00頃までには寄付手続きを完了させておくのが鉄則です。
          </p>
        </section>


        <section className="mb-12 bg-white rounded-2xl p-6 md:p-8 border border-stone-200 shadow-sm">
          <h2 className="text-2xl font-bold text-stone-900 mb-4 pb-2 border-b border-amber-200 flex items-center gap-2">
            <span>📝</span>
            <span>残枠消化で失敗しないための確定申告・ワンストップ特例申請の手順と注意点</span>
          </h2>
          <p className="text-stone-700 leading-relaxed mb-4">
            年末に複数自治体へ寄付を行った場合、申請方式のルールを誤ると控除が正常に適用されないリスクがあります。特に年間寄付自治体数が5自治体以内であれば「ワンストップ特例制度」が利用できますが、6自治体以上になった場合は確定申告が必須となります。
          </p>
          <div className="space-y-4 text-stone-700 text-sm leading-relaxed mb-4">
            <p>
              ・<strong>ワンストップ申請書の提出期限：</strong> 寄付を行った翌年の1月10日必着です。年末ギリギリの寄付では郵送申請書の到着が間に合わない可能性があるため、マイナンバーカードを用いた「オンラインワンストップ申請（自治体マイページやIAMアプリ等）」に対応している自治体を選ぶと安心です。<br/>
              ・<strong>確定申告を行う場合：</strong> 医療費控除や住宅ローン控除初年度などの理由で確定申告を行うと、過去に提出したワンストップ申請はすべて無効化されます。必ず確定申告書内にすべてのふるさと納税寄付額を記載して提出してください。<br/>
              ・<strong>寄付金受領証明書の保管：</strong> 確定申告時に必要となるため、自治体から送付される証明書（または楽天ふるさと納税の年間寄付額証明書XMLデータ）を大切に保管しましょう。
            </p>
          </div>
        </section>


        <section className="mb-12 bg-white rounded-2xl p-6 md:p-8 border border-stone-200 shadow-sm">
          <h2 className="text-2xl font-bold text-stone-900 mb-4 pb-2 border-b border-amber-200 flex items-center gap-2">
            <span>💰</span>
            <span>「控除限度額シミュレーションのズレ」を防ぐ給与明細・源泉徴収票の読み解き方</span>
          </h2>
          <div className="space-y-4 text-stone-700 leading-relaxed text-sm">
            <p>
              12月に残枠計算を行う際、多くの方が「年収の見積もり」を誤ることで控除上限を超過し、自己負担金が2,000円を超えてしまうトラブルが見られます。特に以下の3つの変動要素に注意が必要です。
            </p>
            <div className="p-4 rounded-xl bg-stone-50 border border-stone-200 space-y-2">
              <p><strong>1. 冬季賞与（ボーナス）の最終確定額：</strong> 会社の業績評価によって12月の支給額が増減した場合、年間総所得が変動します。12月の給与明細が手元に届いてから正確な年収を確定させましょう。</p>
              <p><strong>2. 配偶者控除・扶養控除の変更：</strong> 配偶者のパート年収が103万円・150万円の壁を超えたか、大学生の子どものアルバイト収入などによる扶養控除の適用可否によって、本人の控除上限額が数万円単位で変動します。</p>
              <p><strong>3. 住宅ローン控除やiDeCo（個人型確定拠出年金）：</strong> iDeCoの掛金は全額所得控除となるため、年間の掛金合計額に応じてふるさと納税上限額が数千円〜1万円程度引き下がります。シミュレーターには必ずiDeCoの拠出額を入力してください。</p>
            </div>
            <p>
              万が一上限を数千円オーバーした場合でも、超過分は全額無駄になるわけではなく、通常の寄附金控除（所得税からの還付）として一部戻る仕組みになっていますが、実質自己負担2,000円で最大の返礼品メリットを享受するためには、シミュレーション結果の90%〜95%程度にとどめておく「安全バッファ設計」が最も賢明な立ち回りとなります。
            </p>
          </div>
        </section>

</main>

      <FloatingMobileCTA
        affiliateUrl={AFFILIATE_FURUSATO_URL}
        hotelName="楽天トラベル ふるさと納税クーポン"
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
