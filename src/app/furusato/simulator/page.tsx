import { Metadata } from "next";
import Link from "next/link";
import SimulatorClient from "./SimulatorClient";

const baseUrl = process.env.NEXT_PUBLIC_BASE_URL || "https://croud-travel.pages.dev";
const AFFILIATE_FURUSATO_URL = "https://hb.afl.rakuten.co.jp/hgc/54d2a438.4bc4abc2.54d2a439.aa1be583/?pc=https%3A%2F%2Ftravel.rakuten.co.jp%2Fspecial%2Ffurusato%2F";

export const metadata: Metadata = {
  title: "【年収別早見表】ふるさと納税控除上限額シミュレーター＆残り枠使い切り計算",
  description: "年収・家族構成別のふるさと納税控除上限額早見表とシミュレーター！12月31日締切の残り枠を実質自己負担2,000円で賢く使い切る楽天トラベル宿泊クーポンの組み合わせ方、計算手順、注意点、ワンストップ申請（翌年1月10日必着）まで徹底解説。",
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
    title: "【年収別早見表】ふるさと納税控除上限額シミュレーター＆残り枠使い切り計算",
    description: "年収と家族構成から控除上限目安を即座に算出！12月31日締切の残り枠を使い切る旅行クーポン組み合わせ例をご提案。ワンストップ特例申請は翌年1月10日必着対応。",
    url: `${baseUrl}/furusato/simulator/`,
    siteName: "旅宿クラウド",
    type: "article",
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

  const jsonLdFaq = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: [
      {
        "@type": "Question",
        name: "控除上限額を超えて寄付してしまった場合はどうなりますか？",
        acceptedAnswer: {
          "@type": "Answer",
          text: "上限額を超えた寄付分は自己負担（純粋な寄付）となり、翌年の税金控除を受けられなくなります。本シミュレーターの目安や各ポータルサイトの詳細シミュレーターで上限額を事前にしっかり確認して寄付を行いましょう。"
        }
      },
      {
        "@type": "Question",
        name: "ワンストップ特例制度の「5自治体」とは寄付回数のことですか？",
        acceptedAnswer: {
          "@type": "Answer",
          text: "寄付回数ではなく「自治体の数」です。同じ1つの自治体に年5回寄付しても自治体数は「1」とカウントされます。年間で寄付した自治体が5自治体以内であれば、確定申告不要のワンストップ特例制度を利用できます。"
        }
      },
      {
        "@type": "Question",
        name: "楽天トラベルのふるさと納税クーポンはいつ届きますか？",
        acceptedAnswer: {
          "@type": "Answer",
          text: "寄付手続き完了後、通常翌日〜数日以内に楽天会員アカウントに宿泊クーポンとして自動付与されます。有効期限は寄付翌日から最長3年間あるため、年末に寄付して翌年の連休や旅行に利用できます。"
        }
      },
      {
        "@type": "Question",
        name: "医療費控除や住宅ローン控除を併用する場合の上限額はどう変わりますか？",
        acceptedAnswer: {
          "@type": "Answer",
          text: "住宅ローン控除や医療費控除、iDeCo等を利用している場合、住民税や所得税の課税額が変わるため、ふるさと納税の控除上限額が下がることがあります。特に住宅ローン控除で所得税から引ききれず住民税からも控除を受けている方は、上限額の試算にご注意ください。"
        }
      },
      {
        "@type": "Question",
        name: "12月31日の何時までに寄付を完了すれば今年分の控除に間に合いますか？",
        acceptedAnswer: {
          "@type": "Answer",
          text: "12月31日 23:59までにクレジットカード等の決済処理が完了した寄付が当年の対象です。銀行振込やコンビニ決済は入金確認に日数がかかるため、年末は即時決済可能なクレジットカードやキャッシュレス決済を選択してください。"
        }
      },
      {
        "@type": "Question",
        name: "夫婦それぞれでふるさと納税をする場合、上限額はどうなりますか？",
        acceptedAnswer: {
          "@type": "Answer",
          text: "共働きで夫婦ともに収入がある場合、それぞれが独立して控除上限枠を持ちます。名義ごとに個別の楽天アカウントから寄付を行う必要があります。合算して一括寄付することはできませんのでご注意ください。"
        }
      }
    ]
  };

  return (
    <div className="space-y-12 max-w-5xl mx-auto px-4 sm:px-6 py-6 md:py-10">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLdBreadcrumb) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLdFaq) }} />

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
      <section className="bg-white border border-slate-200 rounded-3xl p-6 md:p-8 shadow-xs space-y-6">
        <div className="space-y-2 border-b border-slate-100 pb-4">
          <span className="text-[11px] font-black uppercase tracking-wider text-teal-800 bg-teal-50 px-2.5 py-1 rounded inline-block">
            INCOME &amp; DEDUCTION QUICK REFERENCE TABLE
          </span>
          <h2 className="text-xl md:text-2xl font-black text-slate-900">
            【年収別・家族構成別】ふるさと納税 控除上限額早見表（目安一覧）
          </h2>
          <p className="text-sm text-slate-600 leading-relaxed">
            給与所得者（会社員・公務員）が自己負担2,000円で寄付できる年間控除上限額の目安一覧です。総務省の試算データに基づき、独身・夫婦・子どもの年齢別に整理しています。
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

      {/* よくある質問 FAQ（6問） */}
      <section className="bg-white border border-slate-200 rounded-3xl p-6 md:p-8 shadow-xs space-y-6">
        <div className="space-y-2 border-b border-slate-100 pb-4">
          <span className="text-[11px] font-black uppercase tracking-wider text-teal-800 bg-teal-50 px-2.5 py-1 rounded inline-block">
            FREQUENTLY ASKED QUESTIONS
          </span>
          <h2 className="text-xl md:text-2xl font-black text-slate-900">
            ふるさと納税シミュレーション＆限度額計算のよくある質問
          </h2>
        </div>

        <div className="space-y-4">
          <div className="p-4 rounded-2xl bg-slate-50 border border-slate-100 space-y-2">
            <h3 className="font-bold text-slate-900 text-sm md:text-base flex items-center gap-2">
              <span className="text-teal-800 font-black">Q.</span>
              控除上限額を超えて寄付してしまった場合はどうなりますか？
            </h3>
            <p className="text-xs md:text-sm text-slate-600 leading-relaxed pl-6">
              上限額を超えた寄付分は全額が自己負担（純粋な寄付）となり、翌年の税金控除を受けられなくなります。本シミュレーターの早見表や各ポータルサイトの詳細シミュレーターで上限額を事前にしっかり確認し、ギリギリを攻めずに余裕を持った金額で寄付を行いましょう。
            </p>
          </div>

          <div className="p-4 rounded-2xl bg-slate-50 border border-slate-100 space-y-2">
            <h3 className="font-bold text-slate-900 text-sm md:text-base flex items-center gap-2">
              <span className="text-teal-800 font-black">Q.</span>
              ワンストップ特例制度の「5自治体」とは寄付回数のことですか？
            </h3>
            <p className="text-xs md:text-sm text-slate-600 leading-relaxed pl-6">
              寄付回数ではなく「自治体の数」です。同じ1つの自治体に年5回寄付しても自治体数は「1」とカウントされます。年間で寄付した自治体が5自治体以内であれば、確定申告不要のワンストップ特例制度を利用できます。
            </p>
          </div>

          <div className="p-4 rounded-2xl bg-slate-50 border border-slate-100 space-y-2">
            <h3 className="font-bold text-slate-900 text-sm md:text-base flex items-center gap-2">
              <span className="text-teal-800 font-black">Q.</span>
              楽天トラベルのふるさと納税クーポンはいつ届きますか？
            </h3>
            <p className="text-xs md:text-sm text-slate-600 leading-relaxed pl-6">
              寄付手続き完了後、通常翌日〜数日以内に楽天会員アカウントに宿泊クーポンとして自動付与されます。有効期限は寄付翌日から最長3年間あるため、年末に寄付して翌年の連休や旅行に利用できます。
            </p>
          </div>

          <div className="p-4 rounded-2xl bg-slate-50 border border-slate-100 space-y-2">
            <h3 className="font-bold text-slate-900 text-sm md:text-base flex items-center gap-2">
              <span className="text-teal-800 font-black">Q.</span>
              医療費控除や住宅ローン控除を併用する場合の上限額はどう変わりますか？
            </h3>
            <p className="text-xs md:text-sm text-slate-600 leading-relaxed pl-6">
              住宅ローン控除や医療費控除、iDeCo等を利用している場合、住民税や所得税の課税額が変わるため、ふるさと納税の控除上限額が下がることがあります。特に住宅ローン控除で所得税から引ききれず住民税からも控除を受けている方は、上限額の試算にご注意ください。
            </p>
          </div>

          <div className="p-4 rounded-2xl bg-slate-50 border border-slate-100 space-y-2">
            <h3 className="font-bold text-slate-900 text-sm md:text-base flex items-center gap-2">
              <span className="text-teal-800 font-black">Q.</span>
              12月31日の何時までに寄付を完了すれば今年分の控除に間に合いますか？
            </h3>
            <p className="text-xs md:text-sm text-slate-600 leading-relaxed pl-6">
              12月31日 23:59までにクレジットカード等の決済処理が完了した寄付が当年の対象です。銀行振込やコンビニ決済は入金確認に日数がかかるため、年末は即時決済可能なクレジットカードやキャッシュレス決済を選択してください。
            </p>
          </div>

          <div className="p-4 rounded-2xl bg-slate-50 border border-slate-100 space-y-2">
            <h3 className="font-bold text-slate-900 text-sm md:text-base flex items-center gap-2">
              <span className="text-teal-800 font-black">Q.</span>
              夫婦それぞれでふるさと納税をする場合、上限額はどうなりますか？
            </h3>
            <p className="text-xs md:text-sm text-slate-600 leading-relaxed pl-6">
              共働きで夫婦ともに収入がある場合、それぞれが独立して控除上限枠を持ちます。名義ごとに個別の楽天アカウントから寄付を行う必要があります。合算して一括寄付することはできませんのでご注意ください。
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
