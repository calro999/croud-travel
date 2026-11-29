import { Metadata } from "next";
import Link from "next/link";
import ShareButtons from "@/app/components/ShareButtons";
import FloatingMobileCTA from "@/app/components/FloatingMobileCTA";

const baseUrl = process.env.NEXT_PUBLIC_BASE_URL || "https://croud-travel.pages.dev";
const AFFILIATE_FURUSATO_URL = "https://hb.afl.rakuten.co.jp/hgc/54d2a438.4bc4abc2.54d2a439.aa1be583/?pc=https%3A%2F%2Ftravel.rakuten.co.jp%2Fspecial%2Ffurusato%2F";

export const metadata: Metadata = {
  title: "【ふるさと納税12月駆け込み完全ガイド】31日23:59締切・失敗しない宿泊クーポン攻略",
  description: "12月31日23:59のふるさと納税駆け込み完全マニュアル！支払方法別の締切時間、31日夜のアクセス集中失敗パターン、ワンストップ申請（翌年1月10日必着）の注意点、期限3年の楽天トラベル宿泊クーポンによる賢い残り枠消化法を徹底解説。",
  keywords: [
    "ふるさと納税 12月 駆け込み",
    "ふるさと納税 締切 12月31日",
    "ふるさと納税 ワンストップ 締め切り 1月10日",
    "ふるさと納税 残り枠 消化",
    "楽天トラベル ふるさと納税 クーポン 駆け込み",
    "ふるさと納税 年末 失敗"
  ],
  alternates: { canonical: `${baseUrl}/furusato-tax-december-yearend-rush-guide/` },
  openGraph: {
    title: "【ふるさと納税12月駆け込み完全ガイド】31日23:59締切・失敗しない宿泊クーポン攻略",
    description: "12月31日23:59締切！支払方法別の決済期限、大晦日の失敗パターン、翌年1月10日必着のワンストップ特例申請まで、年末のふるさと納税を安全に完結させる完全ガイド。",
    url: `${baseUrl}/furusato-tax-december-yearend-rush-guide/`,
    siteName: "旅宿クラウド",
    type: "article",
  },
};

export default function FurusatoDecemberYearendRushGuidePage() {
  const jsonLdBreadcrumb = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "ホーム", item: `${baseUrl}/` },
      { "@type": "ListItem", position: 2, name: "ふるさと納税宿泊クーポン完全攻略", item: `${baseUrl}/furusato/` },
      { "@type": "ListItem", position: 3, name: "12月駆け込み完全ガイド", item: `${baseUrl}/furusato-tax-december-yearend-rush-guide/` }
    ]
  };

  const jsonLdFaq = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: [
      {
        "@type": "Question",
        name: "12月31日の何時何分までに寄付すれば今年分の控除に間に合いますか？",
        acceptedAnswer: {
          "@type": "Answer",
          text: "12月31日 23:59までにクレジットカードやキャッシュレス決済等の決済手続きが完了している必要があります。大晦日の23時台はアクセス集中により決済サーバーが重くなる可能性があるため、23時00分頃までの完了を強く推奨します。"
        }
      },
      {
        "@type": "Question",
        name: "銀行振込やコンビニ払いは12月31日でも間に合いますか？",
        acceptedAnswer: {
          "@type": "Answer",
          text: "間に合わない可能性が高いです。銀行振込やコンビニ決済は「自治体側の入金確認日」が受領日となるため、多くの自治体で12月中旬〜下旬に受付が締め切られます。大晦日の駆け込みでは、必ず即時決済されるクレジットカードを利用してください。"
        }
      },
      {
        "@type": "Question",
        name: "ワンストップ特例申請の提出期限（1月10日）に遅れたらどうなりますか？",
        acceptedAnswer: {
          "@type": "Answer",
          text: "翌年1月10日の必着期限に遅れた場合でも、寄付自体が無効になるわけではありません。2月16日〜3月15日の期間中に税務署へ「確定申告」を行えば、問題なく所得税の還付と住民税の控除を受けられます。"
        }
      },
      {
        "@type": "Question",
        name: "年末に急いで宿泊クーポンを寄付した場合、いつまでに旅行すればいいですか？",
        acceptedAnswer: {
          "@type": "Answer",
          text: "楽天トラベルのふるさと納税クーポンは、寄付完了日の翌々年同月末まで（実質約3年間）有効です。年末に駆け込みで寄付したクーポンは、来年のゴールデンウィーク・夏休み・年末年始や、再来年の旅行まで長期間じっくり利用できます。"
        }
      }
    ]
  };

  return (
    <article className="max-w-5xl mx-auto px-4 py-8 text-slate-800 leading-relaxed font-sans space-y-10">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLdBreadcrumb) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLdFaq) }} />

      {/* パンくずリスト */}
      <nav aria-label="Breadcrumb" className="text-xs text-slate-500 flex items-center gap-2">
        <Link href="/" className="hover:text-amber-700 transition underline underline-offset-2">ホーム</Link>
        <span>›</span>
        <Link href="/furusato/" className="hover:text-amber-700 transition underline underline-offset-2">ふるさと納税宿泊クーポン完全攻略</Link>
        <span>›</span>
        <span className="text-slate-900 font-bold">12月駆け込み完全ガイド</span>
      </nav>

      {/* ヘッダー */}
      <header className="space-y-4 border-b border-slate-200 pb-6">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-red-100 text-red-900 text-xs font-black">
          <span>🚨</span>
          <span>12月31日 23:59 決済完了期限・年末最終防衛ライン</span>
        </div>
        <h1 className="text-2xl md:text-4xl font-extrabold text-slate-900 tracking-tight leading-tight">
          【ふるさと納税12月駆け込み完全ガイド】31日23:59締切・失敗しない宿泊クーポン攻略
        </h1>
        <p className="text-sm md:text-base text-slate-600 leading-relaxed">
          12月のふるさと納税は年間の3〜5倍の寄付が集中する最大のピークです。支払方法別の決済締切、大晦日23時台のアクセス集中トラブル、翌年1月10日必着のワンストップ特例申請、そして「枠が余ったけれど何を選べばいいか分からない」を解決する楽天トラベル宿泊クーポンの活用法まで、失敗を防ぐ全ノウハウを凝縮しました。
        </p>
      </header>

      <div className="max-w-5xl mx-auto px-2">
        <ShareButtons title={"【ふるさと納税12月駆け込み完全ガイド】31日23:59締切・失敗しない宿泊クーポン攻略"} url={`${baseUrl}/furusato-tax-december-yearend-rush-guide/`} />
      </div>

      {/* ⚠️ 制度改正の告知 */}
      <div className="bg-amber-50 border border-amber-300 rounded-2xl p-4 md:p-5 text-xs text-amber-950 space-y-1.5 shadow-xs">
        <div className="font-bold text-amber-900 flex items-center gap-1.5">
          <span>📢</span>
          <span>総務省告示に伴うポイント付与終了と旅行クーポンについて</span>
        </div>
        <p className="leading-relaxed">
          2025年10月の総務省告示施行に伴い、ふるさと納税ポータルサイトにおける独自のポイント付与は全面終了しました。現在は「寄付額の最大30%分の宿泊クーポン」が適正な返礼品として付与されます。
        </p>
      </div>

      {/* 1. 支払方法別の締切時間比較表 */}
      <section className="bg-white border border-slate-200 rounded-3xl p-6 md:p-8 shadow-xs space-y-4">
        <div className="space-y-1 border-b border-slate-100 pb-3">
          <span className="text-[10px] font-black uppercase tracking-wider text-teal-800 bg-teal-50 px-2 py-0.5 rounded">
            PAYMENT DEADLINE TABLE
          </span>
          <h2 className="text-xl md:text-2xl font-black text-slate-900">
            【支払方法別】12月駆け込み寄付の決済締切時間 一覧比較表
          </h2>
          <p className="text-xs text-slate-500">
            「申込完了」ではなく「自治体側の決済・入金完了」が当年控除の判定基準となります。
          </p>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-xs md:text-sm text-left border-collapse border border-slate-200 min-w-[580px]">
            <thead>
              <tr className="bg-slate-100 text-slate-800 font-bold">
                <th className="border border-slate-200 p-3">決済手段</th>
                <th className="border border-slate-200 p-3">当年控除の締切日時</th>
                <th className="border border-slate-200 p-3">安全圏の目安</th>
                <th className="border border-slate-200 p-3">大晦日駆け込みの可否</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              <tr className="hover:bg-slate-50/80">
                <td className="border border-slate-200 p-3 font-bold text-teal-900">クレジットカード決済</td>
                <td className="border border-slate-200 p-3 font-semibold text-slate-900">12月31日 23:59 決済完了</td>
                <td className="border border-slate-200 p-3 text-emerald-800 font-bold">12月31日 23:00頃まで</td>
                <td className="border border-slate-200 p-3 text-emerald-800 font-black">◯ 最もおすすめ</td>
              </tr>
              <tr className="hover:bg-slate-50/80">
                <td className="border border-slate-200 p-3 font-bold text-teal-900">楽天ペイ / キャッシュレス</td>
                <td className="border border-slate-200 p-3 font-semibold text-slate-900">12月31日 23:59 決済完了</td>
                <td className="border border-slate-200 p-3 text-emerald-800 font-bold">12月31日 23:00頃まで</td>
                <td className="border border-slate-200 p-3 text-emerald-800 font-black">◯ 即時決済対応</td>
              </tr>
              <tr className="hover:bg-slate-50/80">
                <td className="border border-slate-200 p-3 font-bold text-slate-700">コンビニ決済</td>
                <td className="border border-slate-200 p-3 text-slate-700">12月中旬〜下旬（自治体による）</td>
                <td className="border border-slate-200 p-3 text-amber-700">12月20日前後まで</td>
                <td className="border border-slate-200 p-3 text-red-700 font-bold">× 大晦日は不可</td>
              </tr>
              <tr className="hover:bg-slate-50/80">
                <td className="border border-slate-200 p-3 font-bold text-slate-700">銀行振込（納付書）</td>
                <td className="border border-slate-200 p-3 text-slate-700">12月中旬（金融機関最終営業日）</td>
                <td className="border border-slate-200 p-3 text-amber-700">12月15日前後まで</td>
                <td className="border border-slate-200 p-3 text-red-700 font-bold">× 大晦日は不可</td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>

      {/* 2. 大晦日夜の3大失敗パターン */}
      <section className="bg-white border border-slate-200 rounded-3xl p-6 md:p-8 shadow-xs space-y-5">
        <div className="space-y-1 border-b border-slate-100 pb-3">
          <span className="text-[10px] font-black uppercase tracking-wider text-red-800 bg-red-50 px-2 py-0.5 rounded">
            PITFALLS TO AVOID
          </span>
          <h2 className="text-xl md:text-2xl font-black text-slate-900">
            大晦日31日夜に多発する「ふるさと納税3大失敗パターン」
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          <div className="bg-red-50/50 border border-red-200 rounded-2xl p-5 space-y-2">
            <div className="text-2xl">⏳</div>
            <h3 className="font-bold text-red-950 text-sm md:text-base">1. 23時台の回線混雑で決済エラー</h3>
            <p className="text-xs text-red-900/80 leading-relaxed">
              毎年12月31日の23時台は全国からアクセスが集中し、カード会社の3Dセキュア認証（本人確認）やサイトの決済画面でタイムアウトが発生し、気づけば0時を過ぎて翌年扱いになる事故が頻発します。
            </p>
          </div>

          <div className="bg-red-50/50 border border-red-200 rounded-2xl p-5 space-y-2">
            <div className="text-2xl">📋</div>
            <h3 className="font-bold text-red-950 text-sm md:text-base">2. ワンストップの5自治体超過</h3>
            <p className="text-xs text-red-900/80 leading-relaxed">
              少額の返礼品を小分けに頼みすぎて、年間寄付先が「6自治体以上」になってしまうパターンです。この場合、ワンストップ申請書を出していても無効となり、確定申告が必須になります。
            </p>
          </div>

          <div className="bg-red-50/50 border border-red-200 rounded-2xl p-5 space-y-2">
            <div className="text-2xl">📦</div>
            <h3 className="font-bold text-red-950 text-sm md:text-base">3. 冷凍庫に入り切らない食品事故</h3>
            <p className="text-xs text-red-900/80 leading-relaxed">
              肉やカニ、アイスなどを大量に駆け込み注文し、年明けに一斉に届いて冷凍庫がパンクするケースです。保管場所をとらない「旅行宿泊クーポン」を組み合わせるのが賢明な対策です。
            </p>
          </div>
        </div>
      </section>

      {/* 3. 年間スケジュールとワンストップ特例（翌年1/10必着） */}
      <section className="bg-white border border-slate-200 rounded-3xl p-6 md:p-8 shadow-xs space-y-4">
        <div className="space-y-1 border-b border-slate-100 pb-3">
          <span className="text-[10px] font-black uppercase tracking-wider text-teal-800 bg-teal-50 px-2 py-0.5 rounded">
            ANNUAL SCHEDULE
          </span>
          <h2 className="text-xl md:text-2xl font-black text-slate-900">
            ふるさと納税 駆け込み後の年間手続きスケジュール
          </h2>
        </div>

        <div className="relative border-l-2 border-teal-800 pl-6 ml-3 space-y-6 text-xs md:text-sm">
          <div className="space-y-1">
            <div className="font-black text-teal-900 text-sm md:text-base">12月31日 23:59【寄付申込・決済完了締切】</div>
            <p className="text-slate-600">クレジットカード・即時決済で今年の控除枠を使い切る最終期限。</p>
          </div>
          <div className="space-y-1">
            <div className="font-black text-amber-800 text-sm md:text-base">翌年1月10日 必着【ワンストップ特例申請書 提出期限】</div>
            <p className="text-slate-600">
              各自治体へ申請書と本人確認書類を郵送、またはスマートフォンで「オンラインワンストップ申請」を完了させる期限。1日でも遅れると確定申告が必要になります。
            </p>
          </div>
          <div className="space-y-1">
            <div className="font-black text-slate-900 text-sm md:text-base">翌年2月16日〜3月15日【確定申告 申請期間】</div>
            <p className="text-slate-600">
              6自治体以上に寄付した方、または1月10日のワンストップ期限に間に合わなかった方が税金還付・控除を受けるための期間。
            </p>
          </div>
          <div className="space-y-1">
            <div className="font-black text-slate-900 text-sm md:text-base">翌年6月以降【住民税の控除開始】</div>
            <p className="text-slate-600">給与明細の「住民税決定通知書」にて、毎月の住民税から控除されていることが確認できます。</p>
          </div>
        </div>
      </section>

      {/* 4. 残り枠を使い切る楽天トラベル宿泊クーポン */}
      <section className="bg-white border border-slate-200 rounded-3xl p-6 md:p-8 shadow-xs space-y-4">
        <div className="space-y-1 border-b border-slate-100 pb-3">
          <span className="text-[10px] font-black uppercase tracking-wider text-teal-800 bg-teal-50 px-2 py-0.5 rounded">
            RECOMMENDED SOLUTION
          </span>
          <h2 className="text-xl md:text-2xl font-black text-slate-900">
            残り枠の消化は「楽天トラベルふるさと納税宿泊クーポン」が最強の理由
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs md:text-sm">
          <div className="p-4 rounded-2xl bg-slate-50 border border-slate-100 space-y-1.5">
            <h3 className="font-bold text-slate-900">① 有効期限が最長3年間</h3>
            <p className="text-slate-600 leading-relaxed">
              年末に寄付してクーポンだけ先に獲得しておき、実際の宿泊予約は来年のGWや夏休み、あるいは再来年までゆっくり選べます。
            </p>
          </div>
          <div className="p-4 rounded-2xl bg-slate-50 border border-slate-100 space-y-1.5">
            <h3 className="font-bold text-slate-900">② 予約済みの宿に「あとから適用」OK</h3>
            <p className="text-slate-600 leading-relaxed">
              すでに楽天トラベルで予約してある宿泊にも、チェックイン前日23:59までならマイページからクーポンを後から適用できます。
            </p>
          </div>
          <div className="p-4 rounded-2xl bg-slate-50 border border-slate-100 space-y-1.5">
            <h3 className="font-bold text-slate-900">③ 冷凍庫や保管場所の心配ゼロ</h3>
            <p className="text-slate-600 leading-relaxed">
              電子クーポンとして楽天アカウントに付与されるため、年末年始の荷物の受け取りや冷凍庫のスペースを圧迫しません。
            </p>
          </div>
          <div className="p-4 rounded-2xl bg-slate-50 border border-slate-100 space-y-1.5">
            <h3 className="font-bold text-slate-900">④ 1万円単位で端数調整が可能</h3>
            <p className="text-slate-600 leading-relaxed">
              寄付額は1万円（3,000円分クーポン）〜10万円以上まで柔軟。あと1万円、あと3万円といった端数の残り枠を綺麗に使い切れます。
            </p>
          </div>
        </div>

        <div className="pt-4 border-t border-slate-100 flex flex-wrap gap-4">
          <Link
            href="/furusato/coupon-table/"
            className="px-5 py-3 rounded-xl bg-teal-800 text-white font-bold text-xs md:text-sm hover:bg-teal-900 transition"
          >
            主要20自治体のクーポン比較表を見る →
          </Link>
          <Link
            href="/furusato/simulator/"
            className="px-5 py-3 rounded-xl bg-slate-100 text-slate-800 font-bold text-xs md:text-sm hover:bg-slate-200 transition"
          >
            年収別シミュレーターで上限額を試算する →
          </Link>
        </div>
      </section>

      {/* CTAセクション */}
      <section className="bg-gradient-to-br from-amber-500 via-amber-600 to-amber-700 rounded-3xl p-8 text-white shadow-xl text-center space-y-4">
        <span className="inline-block text-xs font-black uppercase tracking-widest bg-black/20 px-3.5 py-1 rounded-full">
          12月31日 23:59 締切！
        </span>
        <h3 className="text-xl md:text-2xl font-black">
          今すぐ楽天ふるさと納税で宿泊クーポンを確保する
        </h3>
        <p className="text-amber-100 text-xs md:text-sm max-w-xl mx-auto leading-relaxed">
          控除上限内なら実質自己負担は2,000円のみ。有効期限は最大3年！今年の枠を安心してお得な旅行クーポンに変えておきましょう。
        </p>
        <div className="pt-2">
          <a
            href={AFFILIATE_FURUSATO_URL}
            target="_blank"
            rel="sponsored noopener noreferrer"
            className="inline-flex items-center gap-2 px-8 py-3.5 text-sm md:text-base font-black text-amber-950 bg-white hover:bg-amber-50 rounded-2xl shadow-xl transition transform hover:scale-105"
          >
            <span>👉 楽天ふるさと納税トラベル公式ページへ</span>
            <span>↗</span>
          </a>
        </div>
      </section>

      <FloatingMobileCTA
        affiliateUrl={AFFILIATE_FURUSATO_URL}
        hotelName="ふるさと納税 宿泊クーポン"
        price="12月31日締切・実質2,000円負担"
      />
    </article>
  );
}
