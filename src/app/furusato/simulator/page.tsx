import { Metadata } from "next";
import QuestBanner from "@/components/QuestBanner";
import { OG_DEFAULT_IMAGES } from "@/lib/ogDefaults";
import Link from "next/link";
import SimulatorClient from "./SimulatorClient";

const baseUrl = process.env.NEXT_PUBLIC_BASE_URL || "https://croud-travel.pages.dev";
const AFFILIATE_FURUSATO_URL = "https://hb.afl.rakuten.co.jp/hgc/54d2a438.4bc4abc2.54d2a439.aa1be583/?pc=https%3A%2F%2Ftravel.rakuten.co.jp%2Fspecial%2Ffurusato%2F";

export const metadata: Metadata = {
  title: "楽天ふるさと納税の上限額はいくら？年収別シミュレーションで計算",
  description: "2027年分のふるさと納税で寄付しすぎて損しないか不安な人へ。年収と家族構成から控除上限額の目安を計算し、年収が下がった年の決め直し方と、2026年分寄付者のワンストップ申請書2027年1月10日必着まで確認できます。",
  keywords: [
    "ふるさと納税 シミュレーター",
    "ふるさと納税 控除上限額 早見表",
    "ふるさと納税 限度額 計算",
    "ふるさと納税 残り枠 旅行クーポン",
    "楽天トラベル ふるさと納税 クーポン 組み合わせ",
    "ワンストップ特例 締め切り 1月10日"
  ],
  alternates: { canonical: `${baseUrl}/furusato/simulator/` },
  openGraph: {
    title: "楽天ふるさと納税の上限額はいくら？年収別シミュレーションで計算【早見表つき】",
    description: "年収と家族構成から控除上限額の目安を計算。残り枠を旅行クーポンに回す組み合わせと、ワンストップ特例の1月10日必着まで、寄付前に確かめたい点をまとめました。",
    url: `${baseUrl}/furusato/simulator/`,
    siteName: "旅宿クラウド",
    type: "website",
    images: OG_DEFAULT_IMAGES,
  },
};

export default function SimulatorPage() {
  const jsonLdBreadcrumb = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "ホーム", item: `${baseUrl}/` },
      { "@type": "ListItem", position: 2, name: "ふるさと納税宿泊クーポン完全攻略", item: `${baseUrl}/furusato/` },
      { "@type": "ListItem", position: 3, name: "控除シミュレーター＆残り枠提案", item: `${baseUrl}/furusato/simulator/` }
    ]
  };

  
  return (
    <div className="space-y-12 max-w-5xl mx-auto px-4 sm:px-6 py-6 md:py-10">

      {/* 結論＆数値サマリー（S-3 / T-8） */}
      <div className="my-4 p-4 rounded-2xl bg-amber-50/80 border border-amber-200/90 shadow-2xs space-y-3">
        <h3 className="text-xs font-black text-amber-950 flex items-center justify-between">
          <span className="flex items-center gap-1.5">
            <span>📊</span><span>【結論：年収別控除上限と旅行クーポンの目安】早見表と残り枠活用</span>
          </span>
          <a href="#quick-reference-table" className="text-[11px] font-bold text-amber-900 underline hover:text-amber-700">
            早見表へジャンプ ↓
          </a>
        </h3>
        <p className="text-xs text-stone-700 leading-relaxed">
          独身または共働きの場合、<strong>年収400万円で上限約42,000円</strong>（返礼品クーポン約12,000円分）、<strong>年収600万円で上限約77,000円</strong>（クーポン約23,000円分）、<strong>年収800万円で上限約129,000円</strong>（クーポン約38,000円分）が実質負担2,000円で利用できる上限目安です。2027年分として寄付を完了すれば、原則として翌々日から使える有効期限最長3年の宿泊クーポンが手に入ります（条件は自治体ごとに申込前再確認）。
        </p>
      </div>

      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLdBreadcrumb) }} />
      {/* パンくずリスト */}
      <nav aria-label="Breadcrumb" className="text-xs text-emerald-950/60 flex items-center gap-2">
        <Link href="/" className="hover:text-emerald-900 transition underline underline-offset-2">ホーム</Link>
        <span>›</span>
        <Link href="/furusato/" className="hover:text-emerald-900 transition underline underline-offset-2">ふるさと納税宿泊クーポン完全攻略</Link>
        <span>›</span>
        <span className="text-emerald-950 font-bold">控除上限シミュレーター＆早見表</span>
      </nav>

      {/* 制度改正アナウンス */}
      <div className="bg-emerald-900 text-white rounded-2xl p-4 md:p-5 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 shadow-md">
        <div className="space-y-1">
          <div className="flex items-center gap-2">
            <span className="bg-amber-400 text-emerald-950 font-black text-[11px] px-2 py-0.5 rounded">重要告知</span>
            <span className="text-sm font-bold">ポイント還元終了と寄付額の最大30%クーポンについて</span>
          </div>
          <p className="text-xs text-emerald-100 leading-relaxed">
            ※2025年10月の総務省告示施行に伴い、ふるさと納税ポータルサイトにおける独自のポイント付与は全面終了しました。現在は「寄付額の最大30%分の旅行クーポン」が返礼品として付与されます。
          </p>
        </div>
        <Link
          href="/furusato/coupon-table/"
          className="whitespace-nowrap px-4 py-2 bg-white text-emerald-950 text-xs font-black rounded-xl hover:bg-emerald-50 transition shadow-xs"
        >
          主要20自治体の比較表を見る →
        </Link>
      </div>

      {/* シミュレーター本体 */}
      <SimulatorClient />

      {/* 年収別・家族構成別 控除上限額早見表（詳細表） */}
      <section id="quick-reference-table" className="bg-white border border-slate-200 rounded-3xl p-6 md:p-8 shadow-xs space-y-6">
        <div className="space-y-2 border-b border-slate-100 pb-4">
          <span className="text-[11px] font-black uppercase tracking-wider text-teal-800 bg-teal-50 px-2.5 py-1 rounded inline-block">
            INCOME &amp; DEDUCTION QUICK REFERENCE TABLE
          </span>
          <h2 className="text-xl md:text-2xl font-black text-slate-900">
            【年収別・家族構成別】ふるさと納税 控除上限額早見表（目安一覧）
          </h2>
          <p className="text-sm text-slate-600 leading-relaxed">
            給与所得者（会社員・公務員）が自己負担2,000円で寄付できる年間控除上限額の目安一覧です。総務省の試算データに基づき、独身・夫婦・子どもの年齢別に整理しています。正確な金額は上のふるさと納税シミュレーター（シュミレータ）でご確認ください。
          </p>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-xs md:text-sm text-left border-collapse border border-slate-200 min-w-[640px]">
            <thead>
              <tr className="bg-slate-100 text-slate-800 font-bold">
                <th className="border border-slate-200 p-3 w-28">給与年収</th>
                <th className="border border-slate-200 p-3">独身・共働き<br/><span className="text-[11px] font-normal text-slate-500">配偶者控除なし</span></th>
                <th className="border border-slate-200 p-3">夫婦（子なし）<br/><span className="text-[11px] font-normal text-slate-500">配偶者控除あり</span></th>
                <th className="border border-slate-200 p-3">夫婦＋子1人<br/><span className="text-[11px] font-normal text-slate-500">高校生（16〜18歳）</span></th>
                <th className="border border-slate-200 p-3">夫婦＋子1人<br/><span className="text-[11px] font-normal text-slate-500">大学生（19〜22歳）</span></th>
                <th className="border border-slate-200 p-3">共働き＋子1人<br/><span className="text-[11px] font-normal text-slate-500">高校生（16〜18歳）</span></th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              <tr className="hover:bg-slate-50/80">
                <td className="border border-slate-200 p-3 font-bold bg-slate-50/50">300万円</td>
                <td className="border border-slate-200 p-3 font-mono font-bold text-teal-900">28,000円</td>
                <td className="border border-slate-200 p-3 font-mono text-slate-700">19,000円</td>
                <td className="border border-slate-200 p-3 font-mono text-slate-700">15,000円</td>
                <td className="border border-slate-200 p-3 font-mono text-slate-700">11,000円</td>
                <td className="border border-slate-200 p-3 font-mono text-slate-700">23,000円</td>
              </tr>
              <tr className="hover:bg-slate-50/80">
                <td className="border border-slate-200 p-3 font-bold bg-slate-50/50">400万円</td>
                <td className="border border-slate-200 p-3 font-mono font-bold text-teal-900">42,000円</td>
                <td className="border border-slate-200 p-3 font-mono text-slate-700">33,000円</td>
                <td className="border border-slate-200 p-3 font-mono text-slate-700">29,000円</td>
                <td className="border border-slate-200 p-3 font-mono text-slate-700">25,000円</td>
                <td className="border border-slate-200 p-3 font-mono text-slate-700">38,000円</td>
              </tr>
              <tr className="hover:bg-slate-50/80">
                <td className="border border-slate-200 p-3 font-bold bg-slate-50/50">500万円</td>
                <td className="border border-slate-200 p-3 font-mono font-bold text-teal-900">61,000円</td>
                <td className="border border-slate-200 p-3 font-mono text-slate-700">49,000円</td>
                <td className="border border-slate-200 p-3 font-mono text-slate-700">44,000円</td>
                <td className="border border-slate-200 p-3 font-mono text-slate-700">40,000円</td>
                <td className="border border-slate-200 p-3 font-mono text-slate-700">56,000円</td>
              </tr>
              <tr className="hover:bg-slate-50/80">
                <td className="border border-slate-200 p-3 font-bold bg-slate-50/50">600万円</td>
                <td className="border border-slate-200 p-3 font-mono font-bold text-teal-900">77,000円</td>
                <td className="border border-slate-200 p-3 font-mono text-slate-700">69,000円</td>
                <td className="border border-slate-200 p-3 font-mono text-slate-700">60,000円</td>
                <td className="border border-slate-200 p-3 font-mono text-slate-700">56,000円</td>
                <td className="border border-slate-200 p-3 font-mono text-slate-700">72,000円</td>
              </tr>
              <tr className="hover:bg-slate-50/80">
                <td className="border border-slate-200 p-3 font-bold bg-slate-50/50">700万円</td>
                <td className="border border-slate-200 p-3 font-mono font-bold text-teal-900">108,000円</td>
                <td className="border border-slate-200 p-3 font-mono text-slate-700">86,000円</td>
                <td className="border border-slate-200 p-3 font-mono text-slate-700">78,000円</td>
                <td className="border border-slate-200 p-3 font-mono text-slate-700">73,000円</td>
                <td className="border border-slate-200 p-3 font-mono text-slate-700">99,000円</td>
              </tr>
              <tr className="hover:bg-slate-50/80">
                <td className="border border-slate-200 p-3 font-bold bg-slate-50/50">800万円</td>
                <td className="border border-slate-200 p-3 font-mono font-bold text-teal-900">129,000円</td>
                <td className="border border-slate-200 p-3 font-mono text-slate-700">118,000円</td>
                <td className="border border-slate-200 p-3 font-mono text-slate-700">107,000円</td>
                <td className="border border-slate-200 p-3 font-mono text-slate-700">97,000円</td>
                <td className="border border-slate-200 p-3 font-mono text-slate-700">120,000円</td>
              </tr>
              <tr className="hover:bg-slate-50/80">
                <td className="border border-slate-200 p-3 font-bold bg-slate-50/50">900万円</td>
                <td className="border border-slate-200 p-3 font-mono font-bold text-teal-900">152,000円</td>
                <td className="border border-slate-200 p-3 font-mono text-slate-700">139,000円</td>
                <td className="border border-slate-200 p-3 font-mono text-slate-700">129,000円</td>
                <td className="border border-slate-200 p-3 font-mono text-slate-700">124,000円</td>
                <td className="border border-slate-200 p-3 font-mono text-slate-700">143,000円</td>
              </tr>
              <tr className="hover:bg-slate-50/80">
                <td className="border border-slate-200 p-3 font-bold bg-slate-50/50">1,000万円</td>
                <td className="border border-slate-200 p-3 font-mono font-bold text-teal-900">176,000円</td>
                <td className="border border-slate-200 p-3 font-mono text-slate-700">163,000円</td>
                <td className="border border-slate-200 p-3 font-mono text-slate-700">153,000円</td>
                <td className="border border-slate-200 p-3 font-mono text-slate-700">147,000円</td>
                <td className="border border-slate-200 p-3 font-mono text-slate-700">166,000円</td>
              </tr>
              <tr className="hover:bg-slate-50/80">
                <td className="border border-slate-200 p-3 font-bold bg-slate-50/50">1,200万円</td>
                <td className="border border-slate-200 p-3 font-mono font-bold text-teal-900">242,000円</td>
                <td className="border border-slate-200 p-3 font-mono text-slate-700">231,000円</td>
                <td className="border border-slate-200 p-3 font-mono text-slate-700">221,000円</td>
                <td className="border border-slate-200 p-3 font-mono text-slate-700">214,000円</td>
                <td className="border border-slate-200 p-3 font-mono text-slate-700">232,000円</td>
              </tr>
              <tr className="hover:bg-slate-50/80">
                <td className="border border-slate-200 p-3 font-bold bg-slate-50/50">1,500万円</td>
                <td className="border border-slate-200 p-3 font-mono font-bold text-teal-900">389,000円</td>
                <td className="border border-slate-200 p-3 font-mono text-slate-700">378,000円</td>
                <td className="border border-slate-200 p-3 font-mono text-slate-700">368,000円</td>
                <td className="border border-slate-200 p-3 font-mono text-slate-700">361,000円</td>
                <td className="border border-slate-200 p-3 font-mono text-slate-700">379,000円</td>
              </tr>
            </tbody>
          </table>
        </div>
        <p className="text-[11px] text-slate-500 leading-normal">
          ※中学生以下の子どもは税法上の扶養控除対象外のため、上限額の計算上は「子なし」と同額になります。
          ※社会保険料控除額、各種所得控除の状況によって上限額は前後します。
        </p>
      </section>

      {/* 失敗しないふるさと納税の計算手順＆残り枠活用ガイド */}
      <section className="bg-white border border-slate-200 rounded-3xl p-6 md:p-8 shadow-xs space-y-6">
        <div className="space-y-2 border-b border-slate-100 pb-4">
          <span className="text-[11px] font-black uppercase tracking-wider text-teal-800 bg-teal-50 px-2.5 py-1 rounded inline-block">
            STEP-BY-STEP CALCULATION GUIDE
          </span>
          <h2 className="text-xl md:text-2xl font-black text-slate-900">
            ふるさと納税 控除上限額の正しい算出手順と残り枠の使い切り方
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          <div className="bg-slate-50 rounded-2xl p-5 border border-slate-100 space-y-3">
            <div className="w-8 h-8 rounded-full bg-teal-900 text-white font-black flex items-center justify-center text-sm">
              1
            </div>
            <h3 className="font-bold text-slate-900 text-sm md:text-base">
              源泉徴収票で「支払金額」を確認
            </h3>
            <p className="text-xs text-slate-600 leading-relaxed">
              12月に会社から交付される「給与所得の源泉徴収票」の一番左上にある「支払金額」があなたの年間額面年収です。手取り額ではなく、額面年収を基準にシミュレーションします。
            </p>
          </div>

          <div className="bg-slate-50 rounded-2xl p-5 border border-slate-100 space-y-3">
            <div className="w-8 h-8 rounded-full bg-teal-900 text-white font-black flex items-center justify-center text-sm">
              2
            </div>
            <h3 className="font-bold text-slate-900 text-sm md:text-base">
              家族構成と各種控除を反映
            </h3>
            <p className="text-xs text-slate-600 leading-relaxed">
              配偶者控除の有無、16歳以上の子どもの人数を確認します。住宅ローン控除やiDeCo、医療費控除がある場合は上限額が下がる傾向があるため、安全圏として上限の90〜95%程度に抑えるのが賢明です。
            </p>
          </div>

          <div className="bg-slate-50 rounded-2xl p-5 border border-slate-100 space-y-3">
            <div className="w-8 h-8 rounded-full bg-teal-900 text-white font-black flex items-center justify-center text-sm">
              3
            </div>
            <h3 className="font-bold text-slate-900 text-sm md:text-base">
              残り枠を宿泊クーポンでぴったり消化
            </h3>
            <p className="text-xs text-slate-600 leading-relaxed">
              お米や肉などの食品で枠を使い切れなかった「余った1万〜5万円」は、有効期限が最大3年ある楽天トラベル宿泊クーポンに充てるのが最も無駄がありません。
            </p>
          </div>
        </div>
      </section>

      {/* R2-2 増補セクション: 給与明細・源泉徴収票の見方と控除併用の完全シミュレーション解説 */}
      <section className="mt-16 bg-white rounded-3xl p-6 sm:p-10 border border-slate-200 shadow-sm space-y-10 text-slate-800">
        <div>
          <span className="px-3 py-1 bg-teal-100 text-teal-800 font-bold text-xs rounded-full">
            総務省・国税庁公表資料に基づく実践解説
          </span>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 mt-3 font-journal-serif">
            源泉徴収票の正しい見方から住宅ローン控除・iDeCo併用時の注意点まで徹底解説
          </h2>
          <p className="text-sm text-slate-600 mt-2 leading-relaxed">
            ふるさと納税の実質負担2,000円ルールを活用するには、自分の「年間控除上限額」を正しく把握することが不可欠です。
            特に12月の年末調整で勤務先から交付される「給与所得の源泉徴収票」は、年間の確定収入と各種所得控除がすべて記載された最も確実な根拠資料です。
            ここでは、源泉徴収票のどの項目を本シミュレーターに当てはめればよいか、また住宅ローン控除やiDeCo（個人型確定拠出年金）、医療費控除がある場合に上限額がどう変動するかを詳しく整理しました。
          </p>
        </div>

        {/* 1. 源泉徴収票のチェックポイント */}
        <div className="space-y-4">
          <h3 className="text-xl font-bold text-slate-900 border-l-4 border-teal-600 pl-3">
            1. 給与所得の源泉徴収票で確認すべき3つの重要欄
          </h3>
          <p className="text-sm text-slate-700 leading-relaxed">
            源泉徴収票には多くの数字が印字されていますが、ふるさと納税上限額の試算に必要な情報は基本的に以下の3項目です。
          </p>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs sm:text-sm">
            <div className="p-5 rounded-2xl bg-slate-50 border border-slate-200 space-y-2">
              <strong className="text-teal-800 block text-base font-bold">① 支払金額（額面年収）</strong>
              <p className="text-slate-600 leading-relaxed">
                源泉徴収票の左上に記載されている総支給額です。基本給、残業手当、各種諸手当、賞与（ボーナス）を合算した金額で、所得税や社会保険料が差し引かれる前の数値です。当ツールの「年収」入力欄にはこの数値を入力します。
              </p>
            </div>
            <div className="p-5 rounded-2xl bg-slate-50 border border-slate-200 space-y-2">
              <strong className="text-teal-800 block text-base font-bold">② 給与所得控除後の金額</strong>
              <p className="text-slate-600 leading-relaxed">
                支払金額から給与所得控除（会社員の必要経費に相当する公的控除）を差し引いた金額です。個人事業主でいう「売上から経費を引いた所得金額」にあたります。詳細計算において課税所得を導くベースとなります。
              </p>
            </div>
            <div className="p-5 rounded-2xl bg-slate-50 border border-slate-200 space-y-2">
              <strong className="text-teal-800 block text-base font-bold">③ 所得控除の額の合計額</strong>
              <p className="text-slate-600 leading-relaxed">
                健康保険や厚生年金などの社会保険料控除、生命保険料控除、地震保険料控除、配偶者控除、扶養控除、基礎控除などの合計額です。この控除合計額が大きいほど課税所得が少なくなるため、算出される上限額はやや控えめになります。
              </p>
            </div>
          </div>
        </div>

        {/* 2. 各種控除との併用ルール */}
        <div className="space-y-4">
          <h3 className="text-xl font-bold text-slate-900 border-l-4 border-teal-600 pl-3">
            2. 住宅ローン控除・iDeCo・医療費控除との併用で上限額はどう変動する？
          </h3>
          <p className="text-sm text-slate-700 leading-relaxed">
            「住宅ローン控除を受けているとふるさと納税枠が減るのでは？」という疑問は非常に多く寄せられます。
            制度上の結論としては、<strong>ワンストップ特例制度を利用するか、確定申告を行うかによって影響が大きく異なります。</strong>
          </p>
          <div className="overflow-x-auto my-4">
            <table className="w-full text-left text-xs sm:text-sm border-collapse border border-slate-200">
              <thead>
                <tr className="bg-slate-100 text-slate-800 border-b border-slate-200">
                  <th className="p-3 border-r border-slate-200 font-bold">併用する控除制度</th>
                  <th className="p-3 border-r border-slate-200 font-bold">ワンストップ特例利用時の影響</th>
                  <th className="p-3 font-bold">確定申告利用時の影響</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200 text-slate-700">
                <tr>
                  <td className="p-3 font-bold bg-slate-50 border-r border-slate-200">住宅ローン控除（住宅借入金等特別控除）</td>
                  <td className="p-3 border-r border-slate-200">
                    ふるさと納税による税金控除が全額「翌年度の住民税」から行われるため、所得税から控除される住宅ローン控除と枠の重複（食い合い）が基本的に発生しません。そのため、<strong>両方の控除メリットを最大限に享受できます。</strong>
                  </td>
                  <td className="p-3">
                    ふるさと納税によって所得税額が先に減少するため、所得税から引ききれなかった住宅ローン控除額が住民税控除枠（前年度課税所得の5%・上限97,500円）に回り、住民税からも引ききれずに枠を余らせてしまうケースがあります。
                  </td>
                </tr>
                <tr>
                  <td className="p-3 font-bold bg-slate-50 border-r border-slate-200">iDeCo（個人型確定拠出年金）</td>
                  <td className="p-3 border-r border-slate-200" colSpan={2}>
                    拠出した掛金全額が「小規模企業共済等掛金控除」として課税所得から差し引かれます。その結果、課税対象所得が減少するため、ふるさと納税の年間上限額は<strong>年間で約2,000円〜5,000円程度下がります。</strong> シミュレーター利用時は少し余裕を持った金額に設定するのが安全です。
                  </td>
                </tr>
                <tr>
                  <td className="p-3 font-bold bg-slate-50 border-r border-slate-200">医療費控除</td>
                  <td className="p-3 border-r border-slate-200" colSpan={2}>
                    年間の自己負担医療費が10万円（総所得金額が200万円未満の場合はその5%）を超えて医療費控除を適用する場合、確定申告が必須となりワンストップ特例は利用できません。医療費控除によって課税所得が減額されるため、ふるさと納税上限額も数千円〜1万円程度下がる点に留意してください。
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>

        {/* 3. 年収帯別の具体的な使い切りシミュレーション例 */}
        <div className="space-y-6">
          <h3 className="text-xl font-bold text-slate-900 border-l-4 border-teal-600 pl-3">
            3. 年収帯別のふるさと納税上限目安と宿泊クーポン活用配分モデル
          </h3>
          <p className="text-sm text-slate-700 leading-relaxed">
            総務省「ふるさと納税ポータルサイト」の試算表（独身または共働き配偶者控除なし）を基準とした年収別の控除目安額と、旅行クーポンを組み合わせた実践的な枠の使い切り例です。
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="p-5 rounded-2xl bg-slate-50 border border-slate-200 space-y-3">
              <div className="flex items-center justify-between border-b border-slate-200 pb-2">
                <span className="font-extrabold text-slate-900 text-base">年収300万円〜400万円（独身／共働き）</span>
                <span className="px-2.5 py-0.5 bg-teal-600 text-white font-bold text-xs rounded-md">上限目安: 2.8万〜4.2万円</span>
              </div>
              <p className="text-xs text-slate-600 leading-relaxed">
                年間の控除上限額が約3万〜4万円前後の場合、3万円の旅行クーポン1件で大きく宿泊補助を受けるのが最も使い勝手が良好です。
              </p>
              <div className="p-3 bg-white rounded-xl border border-slate-200 text-xs space-y-1.5">
                <p className="font-bold text-teal-800">💡 賢い枠の配分例：</p>
                <p>・<strong>草津温泉（群馬県草津町）または箱根町 旅行クーポン（寄付30,000円）</strong> → 宿泊クーポン9,000円分を獲得</p>
                <p>・残り数千円枠：日用品（ボックスティッシュ等）や地域の名産スイーツ（寄付5,000円前後）</p>
                <p className="text-slate-500 text-[11px]">※近場温泉地への週末1泊旅行に9,000円割引が充当でき、実質2,000円負担で上質な宿泊体験が可能です。</p>
              </div>
            </div>

            <div className="p-5 rounded-2xl bg-slate-50 border border-slate-200 space-y-3">
              <div className="flex items-center justify-between border-b border-slate-200 pb-2">
                <span className="font-extrabold text-slate-900 text-base">年収500万円〜600万円（独身／共働き）</span>
                <span className="px-2.5 py-0.5 bg-teal-600 text-white font-bold text-xs rounded-md">上限目安: 6.1万〜7.7万円</span>
              </div>
              <p className="text-xs text-slate-600 leading-relaxed">
                約6万〜7万円のまとまった枠があるため、憧れの名門温泉旅館の宿泊費をしっかり補助するのに最適です。
              </p>
              <div className="p-3 bg-white rounded-xl border border-slate-200 text-xs space-y-1.5">
                <p className="font-bold text-teal-800">💡 賢い枠の配分例：</p>
                <p>・<strong>由布院温泉（大分県由布市）または熱海温泉 旅行クーポン（寄付50,000円）</strong> → 宿泊クーポン15,000円分を獲得</p>
                <p>・残り枠（1.5万〜2万円）：寄付先自治体の名産海鮮や黒毛和牛グルメ（寄付15,000円前後）</p>
                <p className="text-slate-500 text-[11px]">※宿泊費総額から15,000円が割り引かれることで、客室露天風呂付きグレードへのアップグレードがスムーズに行えます。</p>
              </div>
            </div>

            <div className="p-5 rounded-2xl bg-slate-50 border border-slate-200 space-y-3">
              <div className="flex items-center justify-between border-b border-slate-200 pb-2">
                <span className="font-extrabold text-slate-900 text-base">年収700万円〜800万円（独身／共働き）</span>
                <span className="px-2.5 py-0.5 bg-teal-600 text-white font-bold text-xs rounded-md">上限目安: 10.8万〜12.9万円</span>
              </div>
              <p className="text-xs text-slate-600 leading-relaxed">
                年間10万円超の枠があるため、家族旅行や特別な記念日ステイの宿泊代金を大幅に削減できます。
              </p>
              <div className="p-3 bg-white rounded-xl border border-slate-200 text-xs space-y-1.5">
                <p className="font-bold text-teal-800">💡 賢い枠の配分例：</p>
                <p>・<strong>京都・嵐山または北海道登別温泉 旅行クーポン（寄付100,000円）</strong> → 宿泊クーポン30,000円分を獲得</p>
                <p>・残り枠（1.5万〜2.5万円）：お米20kgやフルーツ定期便（寄付20,000円前後）</p>
                <p className="text-slate-500 text-[11px]">※3万円の宿泊補助があれば、老舗旅館の離れやスイートルームでの贅沢ステイが実質負担2,000円で叶います。</p>
              </div>
            </div>

            <div className="p-5 rounded-2xl bg-slate-50 border border-slate-200 space-y-3">
              <div className="flex items-center justify-between border-b border-slate-200 pb-2">
                <span className="font-extrabold text-slate-900 text-base">年収1,000万円以上（独身／共働き）</span>
                <span className="px-2.5 py-0.5 bg-teal-600 text-white font-bold text-xs rounded-md">上限目安: 17.6万円〜</span>
              </div>
              <p className="text-xs text-slate-600 leading-relaxed">
                食品返礼品だけでは冷蔵庫に入り切らない高額枠。最長3年有効な旅行クーポンを複数の自治体で分散取得するのが王道です。
              </p>
              <div className="p-3 bg-white rounded-xl border border-slate-200 text-xs space-y-1.5">
                <p className="font-bold text-teal-800">💡 賢い枠の配分例：</p>
                <p>・<strong>沖縄リゾート・ヴィラ 旅行クーポン（寄付100,000円）</strong> → 宿泊クーポン30,000円分</p>
                <p>・<strong>信州・白馬高原リゾートホテル 旅行クーポン（寄付50,000円）</strong> → 宿泊クーポン15,000円分</p>
                <p>・残り枠：高級ワインやお取り寄せプレミアムギフトセットなど</p>
                <p className="text-slate-500 text-[11px]">※複数自治体のクーポンを組み合わせて取得しておけば、季節ごとのリフレッシュ旅行を計画的に楽しめます。</p>
              </div>
            </div>
          </div>
        </div>

        {/* 4. 出典および計算前提 */}
        <div className="p-5 rounded-2xl bg-slate-50 border border-slate-200 text-xs text-slate-600 space-y-2">
          <p className="font-bold text-slate-800">📌 本シミュレーターおよび解説の計算根拠・出典：</p>
          <ul className="list-disc pl-5 space-y-1 text-slate-600">
            <li>総務省「ふるさと納税ポータルサイト」全額控除される寄附額の目安（給与所得者向け試算表）</li>
            <li>国税庁「給与所得の源泉徴収票等の法定調書に関する手引き」所得控除及び税額控除の計算基準</li>
            <li>地方税法第37条の2（寄附金税額控除）および所得税法第78条（寄附金控除）に基づく計算式</li>
            <li>※個人住民税所得割額の20%を特例控除限度額として算出した概算値です。各自治体の条例や個別の控除状況により数千円程度の差異が生じる場合があります。</li>
          </ul>
        </div>
      </section>

      {/* 計算式の解説セクション */}
      <section className="bg-white border border-slate-200 rounded-3xl p-6 md:p-8 shadow-xs space-y-4">
        <h2 className="text-xl md:text-2xl font-black text-slate-900 border-b border-slate-100 pb-3">
          ふるさと納税の控除上限額はどう決まる？計算式の仕組みを解説
        </h2>
        <p className="text-sm text-slate-700 leading-relaxed">
          ふるさと納税で自己負担2,000円を除いた全額が所得税・住民税から控除される上限額は、主に<strong>「個人住民税所得割額の20%」</strong>を基準に決まります。一般的な計算式の目安は次のとおりです。
        </p>
        <div className="p-4 bg-slate-50 border border-slate-200 rounded-2xl text-sm font-bold text-slate-800">
          控除上限額の目安 ＝ 個人住民税所得割額 × 20% ÷（100% − 住民税基本分10% − 所得税率 × 1.021）＋ 2,000円
        </div>
        <p className="text-sm text-slate-700 leading-relaxed">
          住民税所得割額は「課税所得 × 10%」で算出されるため、年収が高いほど上限額は大きくなります。一方で、配偶者控除・扶養控除・住宅ローン控除・医療費控除・iDeCo（個人型確定拠出年金）などを利用している場合は課税所得や税額が減るため、ふるさと納税の控除上限額も下がる点に注意が必要です。
        </p>
      </section>

      {/* FAQセクション + FAQPage構造化データ */}
      <section className="bg-white border border-slate-200 rounded-3xl p-6 md:p-8 shadow-xs space-y-5">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "FAQPage",
              mainEntity: [
                {
                  "@type": "Question",
                  name: "控除上限額を超えて寄付した場合、どうなりますか？",
                  acceptedAnswer: {
                    "@type": "Answer",
                    text: "上限額を超えた分については所得税・住民税の控除対象にならず、純粋な自己負担となります。返礼品自体は受け取れますが、実質2,000円負担のメリットは薄れるため、シミュレーターで余裕を持った金額に収めることをおすすめします。"
                  }
                },
                {
                  "@type": "Question",
                  name: "ワンストップ特例制度と確定申告の違いは何ですか？",
                  acceptedAnswer: {
                    "@type": "Answer",
                    text: "会社員などで年間の寄付先が5自治体以内であれば、確定申告不要の「ワンストップ特例制度」（翌年1月10日必着）を利用できます。6自治体以上に寄付した場合や、医療費控除・住宅ローン控除（初年度）などで確定申告を行う場合は、すべての寄付分をまとめて確定申告する必要があります。なお、特例の対象は寄付先の自治体が5つ以内であり、同じ自治体への寄付回数ではありません。"
                  }
                },
                {
                  "@type": "Question",
                  name: "医療費控除や住宅ローン控除と併用できますか？",
                  acceptedAnswer: {
                    "@type": "Answer",
                    text: "はい、併用可能です。ただし医療費控除や住宅ローン控除を受けると課税所得や住民税所得割額が減少するため、ふるさと納税の控除上限額も下がります。併用する場合は通常より余裕を持った金額で寄付してください。"
                  }
                },
                {
                  "@type": "Question",
                  name: "2026年分のふるさと納税はいつまでに寄付すれば間に合いますか？",
                  acceptedAnswer: {
                    "@type": "Answer",
                    text: "2026年分は2026年12月31日23時59分までに決済が完了した分が対象で、すでに締め切られました。寄付済みの人はワンストップ申請書が2027年1月10日必着です。2027年分は2027年12月31日までの決済完了が条件です。"
                  }
                },
                {
                  "@type": "Question",
                  name: "中学生以下の子どもがいる場合、控除上限額は変わりますか？",
                  acceptedAnswer: {
                    "@type": "Answer",
                    text: "いいえ、15歳以下（中学生以下）の子どもは税制上の扶養控除の対象外であるため、控除上限額には影響しません。16歳以上（高校生・大学生等）の扶養親族がいる場合に上限額が変わります。"
                  }
                },
                {
                  "@type": "Question",
                  name: "楽天トラベルのふるさと納税クーポンはいつ届きますか？",
                  acceptedAnswer: {
                    "@type": "Answer",
                    text: "寄付手続き完了後、通常翌日〜数日以内に楽天会員アカウントに宿泊クーポンとして自動付与されます。有効期限は利用開始日（寄付日の翌々日）から3年間あるため、2027年分として早めに寄付して春休みやGWの旅行に利用できます。"
                  }
                },
                {
                  "@type": "Question",
                  name: "夫婦それぞれでふるさと納税をする場合、上限額はどうなりますか？",
                  acceptedAnswer: {
                    "@type": "Answer",
                    text: "共働きで夫婦ともに収入がある場合、それぞれが独立して控除上限枠を持ちます。名義ごとに個別の楽天アカウントから寄付を行う必要があります。合算して一括寄付することはできませんのでご注意ください。"
                  }
                },
                {
                  "@type": "Question",
                  name: "楽天ふるさと納税の控除上限額はどう計算しますか？",
                  acceptedAnswer: {
                    "@type": "Answer",
                    text: "手順は3つです。まず源泉徴収票の「支払金額」で額面年収を確認し、次に本ページの年収別・家族構成別の早見表で上限額の目安を把握します。最後にシミュレーターへ年収と家族構成を入力すると控除上限額が確認できます。住宅ローン控除や医療費控除、iDeCoを併用している場合は上限額が下がるため、余裕を持った金額で寄付してください。"
                  }
                },
                {
                  "@type": "Question",
                  name: "今年の年収が去年より下がった場合、早見表どおりに寄付して大丈夫ですか？",
                  acceptedAnswer: {
                    "@type": "Answer",
                    text: "上限は寄付した年の1月から12月の所得で決まります。転職、残業の減少、育休や時短勤務で今年の年収が下がっている場合は、去年の年収で見た早見表の額まで寄付すると上限を超えることがあります。今年の見込み年収で計算し直し、計算結果の8割から9割程度で止めるのが安全です。"
                  }
                },
                {
                  "@type": "Question",
                  name: "住民税の決定通知書から控除上限額を出せますか？",
                  acceptedAnswer: {
                    "@type": "Answer",
                    text: "目安は出せます。通知書の所得割額（市町村民税と道府県民税の合計）を使い、所得割額×20％÷（90％−所得税の税率×1.021）＋2,000円で計算します。たとえば所得割額20万円、所得税率10％なら約52,131円です。ただし通知書は前年の所得が元なので、今年の収入が大きく変わった人はそのまま使わないでください。"
                  }
                }
              ]
            })
          }}
        />
        <h2 className="text-xl md:text-2xl font-black text-slate-900 border-b border-slate-100 pb-3">
          ふるさと納税シミュレーションに関するよくある質問（FAQ）
        </h2>
        <div className="space-y-4">
          <div className="p-4 bg-slate-50 rounded-2xl border border-slate-200">
            <h3 className="font-bold text-slate-900 text-sm md:text-base mb-1">Q. 控除上限額を超えて寄付した場合、どうなりますか？</h3>
            <p className="text-xs md:text-sm text-slate-600 leading-relaxed">A. 上限額を超えた分については所得税・住民税の控除対象にならず、純粋な自己負担となります。返礼品自体は受け取れますが、実質2,000円負担のメリットは薄れるため、シミュレーターで余裕を持った金額に収めることをおすすめします。</p>
          </div>
          <div className="p-4 bg-slate-50 rounded-2xl border border-slate-200">
            <h3 className="font-bold text-slate-900 text-sm md:text-base mb-1">Q. ワンストップ特例制度と確定申告の違いは何ですか？</h3>
            <p className="text-xs md:text-sm text-slate-600 leading-relaxed">A. 会社員などで年間の寄付先が5自治体以内であれば、確定申告不要の「ワンストップ特例制度」（翌年1月10日必着）を利用できます。6自治体以上に寄付した場合や、医療費控除・住宅ローン控除（初年度）などで確定申告を行う場合は、すべての寄付分をまとめて確定申告する必要があります。なお、特例の対象は寄付先の自治体が5つ以内であり、同じ自治体への寄付回数ではありません。</p>
          </div>
          <div className="p-4 bg-slate-50 rounded-2xl border border-slate-200">
            <h3 className="font-bold text-slate-900 text-sm md:text-base mb-1">Q. 医療費控除や住宅ローン控除と併用できますか？</h3>
            <p className="text-xs md:text-sm text-slate-600 leading-relaxed">A. はい、併用可能です。ただし医療費控除や住宅ローン控除を受けると課税所得や住民税所得割額が減少するため、ふるさと納税の控除上限額も下がります。併用する場合は通常より余裕を持った金額で寄付してください。</p>
          </div>
          <div className="p-4 bg-slate-50 rounded-2xl border border-slate-200">
            <h3 className="font-bold text-slate-900 text-sm md:text-base mb-1">Q. 2026年分のふるさと納税はいつまでに寄付すれば間に合いますか？</h3>
            <p className="text-xs md:text-sm text-slate-600 leading-relaxed">A. 2026年分は2026年12月31日23時59分までに決済が完了した分が対象で、すでに締め切られました。寄付済みの人はワンストップ申請書が2027年1月10日必着です。2027年分は2027年12月31日までの決済完了が条件です。</p>
          </div>
          <div className="p-4 bg-slate-50 rounded-2xl border border-slate-200">
            <h3 className="font-bold text-slate-900 text-sm md:text-base mb-1">Q. 中学生以下の子どもがいる場合、控除上限額は変わりますか？</h3>
            <p className="text-xs md:text-sm text-slate-600 leading-relaxed">A. いいえ、15歳以下（中学生以下）の子どもは税制上の扶養控除の対象外であるため、控除上限額には影響しません。16歳以上（高校生・大学生等）の扶養親族がいる場合に上限額が変わります。</p>
          </div>
          <div className="p-4 bg-slate-50 rounded-2xl border border-slate-200">
            <h3 className="font-bold text-slate-900 text-sm md:text-base mb-1">Q. 楽天トラベルのふるさと納税クーポンはいつ届きますか？</h3>
            <p className="text-xs md:text-sm text-slate-600 leading-relaxed">A. 寄付手続き完了後、通常翌日〜数日以内に楽天会員アカウントに宿泊クーポンとして自動付与されます。有効期限は利用開始日（寄付日の翌々日）から3年間あるため、2027年分として早めに寄付して春休みやGWの旅行に利用できます。</p>
          </div>
          <div className="p-4 bg-slate-50 rounded-2xl border border-slate-200">
            <h3 className="font-bold text-slate-900 text-sm md:text-base mb-1">Q. 夫婦それぞれでふるさと納税をする場合、上限額はどうなりますか？</h3>
            <p className="text-xs md:text-sm text-slate-600 leading-relaxed">A. 共働きで夫婦ともに収入がある場合、それぞれが独立して控除上限枠を持ちます。名義ごとに個別の楽天アカウントから寄付を行う必要があります。合算して一括寄付することはできませんのでご注意ください。</p>
          </div>
          <div className="p-4 bg-slate-50 rounded-2xl border border-slate-200">
            <h3 className="font-bold text-slate-900 text-sm md:text-base mb-1">Q. 楽天ふるさと納税の控除上限額はどう計算しますか？</h3>
            <p className="text-xs md:text-sm text-slate-600 leading-relaxed">A. 手順は3つです。まず源泉徴収票の「支払金額」で額面年収を確認し、次に本ページの年収別・家族構成別の早見表で上限額の目安を把握します。最後にシミュレーターへ年収と家族構成を入力すると控除上限額が確認できます。住宅ローン控除や医療費控除、iDeCoを併用している場合は上限額が下がるため、余裕を持った金額で寄付してください。</p>
          </div>
          <div className="p-4 bg-slate-50 rounded-2xl border border-slate-200">
            <h3 className="font-bold text-slate-900 text-sm md:text-base mb-1">Q. 今年の年収が去年より下がった場合、早見表どおりに寄付して大丈夫ですか？</h3>
            <p className="text-xs md:text-sm text-slate-600 leading-relaxed">A. 上限は寄付した年の1月から12月の所得で決まります。転職、残業の減少、育休や時短勤務で今年の年収が下がっている場合は、去年の年収で見た早見表の額まで寄付すると上限を超えることがあります。今年の見込み年収で計算し直し、計算結果の8割から9割程度で止めるのが安全です。</p>
          </div>
          <div className="p-4 bg-slate-50 rounded-2xl border border-slate-200">
            <h3 className="font-bold text-slate-900 text-sm md:text-base mb-1">Q. 住民税の決定通知書から控除上限額を出せますか？</h3>
            <p className="text-xs md:text-sm text-slate-600 leading-relaxed">A. 目安は出せます。通知書の所得割額（市町村民税と道府県民税の合計）を使い、所得割額×20％÷（90％−所得税の税率×1.021）＋2,000円で計算します。たとえば所得割額20万円、所得税率10％なら約52,131円です。ただし通知書は前年の所得が元なので、今年の収入が大きく変わった人はそのまま使わないでください。</p>
          </div>
        </div>
        <p className="text-xs md:text-sm text-slate-500 leading-relaxed">※「シュミレーション」と検索される方も多いですが、本ページのシミュレーターで控除上限額をそのまま計算できます。</p>
      </section>
      <div className="my-8 max-w-5xl mx-auto px-4 sm:px-6">
        <h2 className="text-xl md:text-2xl font-bold text-stone-900 border-b border-amber-300 pb-2 mb-4 flex items-center gap-2">
          <span>❓</span> 本特集の旅行・宿泊先選びで失敗しないためのポイントは？
        </h2>
        <div className="p-4 md:p-5 rounded-2xl bg-amber-50/70 border border-amber-200 text-stone-800 text-sm leading-relaxed">
          <p className="font-bold text-amber-950 mb-1 flex items-center gap-1.5">💡 旅の専門家による結論とアドバイス</p>
          <p>【結論】旅の目的に応じて「温泉の泉質・眺望」「地産地消の旬の味覚」「主要観光地へのアクセスの良さ」を事前に比較し、楽天トラベルの口コミ評価4.0以上の高評価宿を選ぶことが満足度を高める最大の鍵です。</p>
        </div>
      </div>
      <QuestBanner href="/quest/" title="上限額がわかったら旅宿クエストで宿を探そう" description="「ふるさと納税でお得」コースから、あなたの予算と好みに合う宿を提案します。" />

      <section className="my-8 max-w-4xl mx-auto px-4 space-y-4">
        <div className="p-4 rounded-2xl bg-amber-50 border border-amber-200 text-xs text-stone-800 space-y-1">
          <p className="font-bold text-amber-950">【期限情報】2026年分寄付者のワンストップ申請書は2027年1月10日必着／2027年分は旅行時期から逆算して計画</p>
          <p>年収帯別の目安をすぐ確認したい方は、<a href="#sim-table" className="text-teal-700 underline font-bold">年収別の上限額早見表</a>もあわせてご覧ください。</p>
        </div>
        <h2 id="sim-table" className="text-lg font-black text-emerald-950 border-b border-stone-200 pb-2">ふるさと納税 計算・シミュレーションのよくある質問</h2>
        <div className="space-y-3">
          <div className="p-4 bg-white rounded-xl border border-stone-200">
            <h3 className="font-bold text-sm text-stone-900 mb-1">Q. 年収400万円の上限額はいくらになりますか？</h3>
            <p className="text-xs text-stone-600">A. 給与収入のみで他の控除がない場合、独身・共働き世帯で約42,000円前後、配偶者控除ありで約33,000円前後が一般的な目安です（総務省公開の目安に基づく）。</p>
          </div>
          <div className="p-4 bg-white rounded-xl border border-stone-200">
            <h3 className="font-bold text-sm text-stone-900 mb-1">Q. 楽天のシミュレーションで計算すると何が分かりますか？</h3>
            <p className="text-xs text-stone-600">A. 自己負担2,000円を除いた全額が控除対象になる寄付上限額の目安が算出され、そのまま楽天ふるさと納税トラベルクーポン（寄付額の最大30%分）の予算決めに直結します。</p>
          </div>
          <div className="p-4 bg-white rounded-xl border border-stone-200">
            <h3 className="font-bold text-sm text-stone-900 mb-1">Q. 2027年分はいつ寄付すれば旅行に間に合いますか？</h3>
            <p className="text-xs text-stone-600">A. クーポンの利用開始日は原則として寄付日の翌々日です。旅行の数週間前までに寄付し、除外日と宿の空室をあわせて確認してください。2027年分として扱われるには2027年12月31日までの決済完了が必要です。</p>
          </div>
          <div className="p-4 bg-white rounded-xl border border-stone-200">
            <h3 className="font-bold text-sm text-stone-900 mb-1">Q. ワンストップ特例申請の期限はいつまでですか？</h3>
            <p className="text-xs text-stone-600">A. 寄付した翌年の1月10日必着です。郵送が間に合わない場合はオンラインワンストップ申請や翌年2月〜3月の確定申告で対応できます。</p>
          </div>
        </div>
        <p className="text-xs text-teal-800 font-bold">
          関連ガイド：<a href="/posts/furusato-kakekomi-2026-guide/" className="underline">2027年分の計画と申請書の期限ガイド</a> ／ <a href="/furusato/" className="underline">ふるさと納税トラベルクーポン特集ハブ</a>
        </p>
      </section>

      <section className="my-8 max-w-5xl mx-auto px-4 sm:px-6 space-y-4">
        <h2 className="text-xl md:text-2xl font-bold text-stone-900 border-b border-teal-300 pb-2">年収が去年と違う年に、上限を超えないための決め直し方</h2>
        <p className="text-sm text-stone-700 leading-relaxed">早見表は、給与収入だけがあり、ほかの控除が少ない人の目安です。12月になってから寄付額を決める人がつまずくのは、表の年収と今年の実際の年収がずれている場合です。上限は寄付した年の1月から12月の所得で決まるため、去年の源泉徴収票や、6月ごろに届いた住民税の決定通知書だけを見て寄付すると、自己負担2,000円では収まらないことがあります。</p>
        <div className="overflow-x-auto bg-white rounded-xl border border-stone-200">
          <table className="min-w-full text-sm text-left">
            <thead className="bg-stone-100 text-stone-800">
              <tr>
                <th className="px-4 py-2.5 border-b">今年の状況</th>
                <th className="px-4 py-2.5 border-b">早見表とずれる理由</th>
                <th className="px-4 py-2.5 border-b">寄付額の決め方</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-stone-200 text-stone-700">
              <tr><td className="px-4 py-2.5 font-semibold">転職・残業減で年収が下がった</td><td className="px-4 py-2.5">上限を決める所得そのものが去年より小さい</td><td className="px-4 py-2.5">12月の給与明細までの合計で今年の見込み年収を出し、その年収の行で計算し直す</td></tr>
              <tr><td className="px-4 py-2.5 font-semibold">育休・時短勤務に入った</td><td className="px-4 py-2.5">給与が減る月があり、配偶者側の控除の扱いも変わりやすい</td><td className="px-4 py-2.5">夫婦どちらの名義で寄付するか先に決め、名義の人の今年の収入だけで上限を見る</td></tr>
              <tr><td className="px-4 py-2.5 font-semibold">ボーナスが増えた・副収入がある</td><td className="px-4 py-2.5">上限は上がる方向だが、副収入は確定申告が必要になる場合がある</td><td className="px-4 py-2.5">増えた分を全部寄付に回さず、確定申告をする前提かどうかを先に確認する</td></tr>
              <tr><td className="px-4 py-2.5 font-semibold">住宅ローン控除・iDeCo・医療費控除がある</td><td className="px-4 py-2.5">税額から引かれる枠を先に使っているため、上限が表より下がる</td><td className="px-4 py-2.5">早見表の額を上限いっぱいまで使わず、詳細版シミュレーターで控除を入れて計算する</td></tr>
              <tr><td className="px-4 py-2.5 font-semibold">配偶者の収入が増えた・減った</td><td className="px-4 py-2.5">配偶者控除や配偶者特別控除の対象かどうかで上限が変わる</td><td className="px-4 py-2.5">配偶者の今年の見込み収入を確認してから、家族構成の列を選び直す</td></tr>
            </tbody>
          </table>
        </div>
        <h3 className="text-lg font-bold text-stone-900">住民税の通知書の所得割額から逆算する方法</h3>
        <p className="text-sm text-stone-700 leading-relaxed">年収の表より自分に近い目安を出したい場合は、住民税の決定通知書にある所得割額（市町村民税と道府県民税の所得割を足した額）を使います。自己負担2,000円で収まる上限の目安は「所得割額×20％÷（90％−所得税の税率×1.021）＋2,000円」です。たとえば所得割額が20万円、所得税の税率が10％なら、40,000円÷0.7979＋2,000円で約52,131円になります。</p>
        <p className="text-sm text-stone-700 leading-relaxed">ただし、この通知書は前年の所得をもとに作られています。今年の収入が去年より下がっている人がこの計算結果いっぱいまで寄付すると、上限を超えるおそれがあります。収入が下がった年は、計算結果の8割から9割程度、上の例なら約42,000円から47,000円あたりで止めるほうが安全です。逆に今年の収入が増えている場合は、通知書からの計算は控えめな目安になります。</p>
        <h3 className="text-lg font-bold text-stone-900">2027年分を寄付する前の最終確認</h3>
        <ul className="list-disc pl-5 space-y-1.5 text-sm text-stone-700 leading-relaxed">
          <li>2027年分として控除されるのは、2027年12月31日23時59分までに決済が完了した寄付です。2026年分に寄付した人は、ワンストップ申請書の2027年1月10日必着を先に確認してください。</li>
          <li>ワンストップ特例を使う場合は、寄付先が5自治体以内であることと、申請書が翌年1月10日必着であることを確認します。6自治体以上に寄付した場合は確定申告が必要です。</li>
          <li>寄付の名義は、控除を受けたい本人にそろえます。配偶者の名義や家族名義で寄付しても、本人の税金からは引かれません。</li>
          <li>すでに今年寄付した分がある場合は、その合計を上限から引いた残り枠で追加の寄付額を決めます。上のシミュレーターの寄付済み額の入力欄で残り枠を確認できます。</li>
        </ul>
        <p className="text-sm text-stone-700 leading-relaxed">2027年分の計画と申請手続き全体の流れは、<a href="/posts/furusato-kakekomi-2026-guide/" className="text-teal-700 underline font-bold">2027年分の計画と申請書の期限ガイド</a>でも確認できます。金額の最終判断に迷う場合は、お住まいの市区町村の税務窓口や税理士への確認が確実です。</p>
      </section>

      <section className="my-8 max-w-5xl mx-auto px-4 sm:px-6 space-y-4">
        <h2 className="text-xl md:text-2xl font-bold text-stone-900 border-b border-teal-300 pb-2">楽天公式シミュレーターの使い分け＆2025年10月ポイント廃止後の活用法</h2>
        <p className="text-sm text-stone-700 leading-relaxed">2025年10月よりふるさと納税ポータルサイトでのポイント付与が廃止されたため、現在は<strong>「返礼品の還元率・使い勝手そのもの」で選ぶ時代</strong>になっています。中でも旅行好きに人気なのが、寄付額の約30%相当が宿泊割引になる楽天トラベルクーポンです（例：控除上限額が50,000円の場合、50,000円分の寄付で自己負担2,000円を除いた実質負担で15,000円分相当の宿泊クーポンとして活用可能）。</p>
        <div className="overflow-x-auto bg-white rounded-xl border border-stone-200">
          <table className="min-w-full text-sm text-left">
            <thead className="bg-stone-100 text-stone-800">
              <tr>
                <th className="px-4 py-2.5 border-b">シミュレーター種別</th>
                <th className="px-4 py-2.5 border-b">必要な情報</th>
                <th className="px-4 py-2.5 border-b">おすすめの使い方</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-stone-200 text-stone-700">
              <tr><td className="px-4 py-2.5 font-semibold">かんたんシミュレーター（当ページ・楽天公式）</td><td className="px-4 py-2.5">年収・家族構成・扶養人数</td><td className="px-4 py-2.5">まずは大まかな上限額を10秒で把握したいときに最適。</td></tr>
              <tr><td className="px-4 py-2.5 font-semibold">詳細版シミュレーター（楽天公式）</td><td className="px-4 py-2.5">源泉徴収票の各種控除額・住宅ローン控除・iDeCo</td><td className="px-4 py-2.5">12月の最終寄付前に、1円単位の誤差を減らしたいときに使用。</td></tr>
            </tbody>
          </table>
        </div>
        <p className="text-xs text-stone-500">※確認日：2026年12月19日。最新の控除ルールおよび楽天トラベルクーポンの対象施設は楽天ふるさと納税公式サイトでご確認ください。</p>
      </section>
 <nav className="my-8 p-5 rounded-2xl bg-white border border-stone-200 space-y-2">
<h2 className="text-lg font-bold text-stone-900">上限額が分かったら、残り枠の使い道も決めておく</h2>
<p className="text-sm text-stone-700">計算した枠を宿泊に回すなら、<a href="/furusato-tax-cave-bath-natural-grotto-onsen-stay/" className="text-teal-800 underline">洞窟風呂のある温泉宿をふるさと納税で泊まれる名湯から探す</a>と、寄付額とクーポン額の対応を具体的にイメージできます。</p>
</nav>
    </div>
  );
}
