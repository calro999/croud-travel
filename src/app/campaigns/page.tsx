import { Metadata } from "next";
import { OG_DEFAULT_IMAGES } from "@/lib/ogDefaults";
import Link from "next/link";
import FloatingMobileCTA from "@/app/components/FloatingMobileCTA";
import ShareButtons from "@/app/components/ShareButtons";

export const metadata: Metadata = {
  alternates: { canonical: "https://croud-travel.pages.dev/campaigns/" },
  title: "楽天トラベル最新キャンペーン・割引クーポン・セール情報",
  description: "楽天トラベルの最新割引クーポン、5と0のつく日高級宿セール、ふるさと納税宿泊クーポン、ボーナスプログラム、初めて利用キャンペーンなどの超お得な最新セール情報を一挙ご紹介！",
  keywords: ["最新", "楽天トラベルお得キャンペーン", "クーポン", "セール一覧", "温泉宿", "宿泊予約", "楽天トラベル"],
  openGraph: {
    title: "最新：楽天トラベルお得キャンペーン・クーポン・セール一覧",
    description: "楽天トラベルの最新割引クーポン、5と0のつく日高級宿セール、ふるさと納税宿泊クーポンなどの超お得な最新セール情報を一挙ご紹介！",
    type: "website",
    url: "https://croud-travel.pages.dev/campaigns/",
    images: OG_DEFAULT_IMAGES,
  }
};

interface CampaignItem {
  id: string;
  title: string;
  badge: string;
  discountInfo: string;
  description: string;
  targetDays?: string;
  highlights: string[];
  affiliateUrl: string;
  imageUrl: string;
  category: "定期開催" | "大型セール" | "地域応援・クーポン";
}

const CAMPAIGNS: CampaignItem[] = [
  {
    id: "rakuten-5and0-luxury",
    title: "5と0のつく日 高級宿・温泉宿セール",
    badge: "毎月5,10,15,20,25,30日開催",
    discountInfo: "最大20%OFFクーポン＋楽天ポイント大量還元",
    description: "毎月「5」と「0」のつく日は、楽天トラベルの高級宿・温泉宿予約が一年で最もお得になるスペシャルデー！対象の宿で使える最大20%OFFクーポンが配布されます。",
    targetDays: "毎月 5日・10日・15日・20日・25日・30日",
    highlights: ["高級宿・露天風呂付き客室が大幅割引", "早期予約と組み合わせ可能", "エントリー＆楽天カード決済でポイント付与率アップ"],
    affiliateUrl: "https://hb.afl.rakuten.co.jp/hgc/54d2a438.4bc4abc2.54d2a439.aa1be583/?pc=https%3A%2F%2Ftravel.rakuten.co.jp%2Fcamp%2F50luxday%2Ftop%2F",
    imageUrl: "/images/rakuten_5and0_luxury.png",
    category: "定期開催"
  },
  {
    id: "rakuten-furusato-travel",
    title: "楽天トラベル ふるさと納税クーポン",
    badge: "寄付額の最大30%相当還元！",
    discountInfo: "寄付額の最大30%相当のクーポン進呈（控除上限内なら実質2,000円負担）",
    description: "年間の控除上限額の範囲内であれば自己負担実質2,000円で、憧れの高級温泉旅館やリゾートホテルに宿泊できる大人気制度！寄付後すぐに予約で使えるデジタルクーポンが発券されます。",
    targetDays: "通年開催中（控除上限額の確認はお早めに）",
    highlights: ["あとから予約にクーポンを適用することも可能", "有効期限が最長3年間と長くて安心", "控除上限内なら自己負担実質2,000円で贅沢宿泊"],
    affiliateUrl: "https://hb.afl.rakuten.co.jp/hgc/54d2a438.4bc4abc2.54d2a439.aa1be583/?pc=https%3A%2F%2Ftravel.rakuten.co.jp%2Fspecial%2Ffurusato%2F",
    imageUrl: "/images/rakuten_furusato_travel.png",
    category: "地域応援・クーポン"
  },
  {
    id: "rakuten-bonus-program",
    title: "楽天トラベル ボーナスプログラム（会員限定特典）",
    badge: "常時開催中・ポイント最大2.5倍",
    discountInfo: "国内宿泊で楽天ポイント倍率が常時アップ",
    description: "楽天トラベルを利用するほどステージが上がり、国内宿泊のポイント還元率がアップする常設プログラム！定期的な旅行や出張におすすめの制度です。",
    targetDays: "エントリー不要・常時適用",
    highlights: ["ランクに応じてポイント還元率が最大2.5倍", "全国の対象ホテル・温泉宿が対象", "他の割引クーポンと併用可能"],
    affiliateUrl: "https://hb.afl.rakuten.co.jp/hgc/54d2a438.4bc4abc2.54d2a439.aa1be583/?pc=https%3A%2F%2Ftravel.rakuten.co.jp%2Fcamp%2Fbonus-program%2F",
    imageUrl: "/images/rakuten_bonus_program.png",
    category: "定期開催"
  },
  {
    id: "rakuten-seasonal-deals",
    title: "冬休み・年末年始の雪見露天＆冬味覚応援セール",
    badge: "2026-2027冬季限定企画",
    discountInfo: "早期予約クーポン＆直前タイムセールプラン",
    description: "冬休み・年末年始の雪見露天風呂や温泉年越し、越前ガニ・松葉ガニ・とらふぐなど冬グルメを満喫するための期間限定セール！早期予約・直前割でお得なプランが続々登場。",
    targetDays: "冬季・年末年始シーズン限定・順次更新中",
    highlights: ["全国の雪見露天風呂・客室露天風呂付き宿がお得", "冬の味覚（カニ・寒ブリ・あんこう鍋など）プラン多数", "楽天トラベル限定の直前割・年末年始空室"],
    affiliateUrl: "https://hb.afl.rakuten.co.jp/hgc/54d2a438.4bc4abc2.54d2a439.aa1be583/?pc=https%3A%2F%2Ftravel.rakuten.co.jp%2Fcoupon%2F",
    imageUrl: "/images/travel_hero_onsen.png",
    category: "大型セール"
  },
  {
    id: "rakuten-service-debut",
    title: "楽天トラベル 初めて利用キャンペーン",
    badge: "初回利用限定",
    discountInfo: "最大5,000ポイントプレゼント",
    description: "楽天トラベルを初めてご利用の方、または久しぶりにご利用の方限定の特大ポイント還元キャンペーン！アプリからの予約でさらに付与率アップ。",
    targetDays: "常時エントリー受付中",
    highlights: ["国内宿泊・高速バス・レンタカーなど対象多数", "エントリーするだけでポイント対象に", "他のクーポンと併用OK"],
    affiliateUrl: "https://hb.afl.rakuten.co.jp/hgc/54d2a438.4bc4abc2.54d2a439.aa1be583/?pc=https%3A%2F%2Ftravel.rakuten.co.jp%2Fcamp%2Fservice_debut%2F",
    imageUrl: "/images/rakuten_service_debut.png",
    category: "定期開催"
  },
  {
    id: "noto-offers-coupon",
    title: "北陸・能登応援旅行割キャンペーン",
    badge: "地域応援特別企画",
    discountInfo: "北陸エリアの宿泊最大20%〜50%相当支援",
    description: "石川県・能登半島をはじめとする北陸応援キャンペーン！対象の宿泊施設で使える応援クーポンでお得に旅して、地元の観光・復興を強力サポート。",
    targetDays: "対象期間内実施",
    highlights: ["金沢・加賀温泉郷・能登の名宿が対象", "地物の蟹や能登牛などの絶品グルメを堪能", "旅することがそのまま現地への応援に"],
    affiliateUrl: "https://hb.afl.rakuten.co.jp/hgc/54d2a438.4bc4abc2.54d2a439.aa1be583/?pc=https%3A%2F%2Ftravel.rakuten.co.jp%2Fspecial%2Fprj%2F202003%2F",
    imageUrl: "/images/noto_offers.png",
    category: "地域応援・クーポン"
  },
  {
    id: "rakuten-cars-coupon",
    title: "楽天レンタカー 割引クーポン＆ポイントバック",
    badge: "ドラレコ・カーナビ標準装備",
    discountInfo: "最大30%OFF＋1,000円引きクーポン",
    description: "北海道・沖縄・九州などのドライブ旅行に欠かせないレンタカーをお得に予約！主要レンタカー会社を一括比較＆限定クーポンでお安くお出かけ。",
    targetDays: "事前エントリー開催中",
    highlights: ["トヨタ・日産・オリックス等の一括比較", "免責補償込みの安心プラン", "楽天ポイントがサクサク貯まる"],
    affiliateUrl: "https://hb.afl.rakuten.co.jp/hgc/54d2a438.4bc4abc2.54d2a439.aa1be583/?pc=https%3A%2F%2Ftravel.rakuten.co.jp%2Fcars%2F",
    imageUrl: "/images/rakuten_cars_coupon.png",
    category: "定期開催"
  }
];

export default function CampaignsPage() {
  return (
    <div className="space-y-10 max-w-5xl mx-auto">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify({"@context":"https://schema.org","@type":"BreadcrumbList","itemListElement":[{"@type":"ListItem","position":1,"name":"ホーム","item":"https://croud-travel.pages.dev/"},{"@type":"ListItem","position":2,"name":"特集一覧","item":"https://croud-travel.pages.dev/features/"},{"@type":"ListItem","position":3,"name":"【最新】楽天トラベルお得キャンペーン・クーポン・セール一覧 ｜ 日本全国・旅宿クラウド","item":"https://croud-travel.pages.dev/campaigns/"}]}) }}
      />
      {/* 戻るナビゲーション */}
      <nav aria-label="Breadcrumb" className="text-xs font-bold text-teal-900/60 flex items-center gap-2">
        <Link href="/" className="hover:text-teal-800 transition">ホーム</Link>
        <span>/</span>
        <span className="text-emerald-950 font-bold">お得キャンペーン・セール一覧</span>
      </nav>

      {/* ヒーローヘッダー */}
      <section className="relative rounded-3xl overflow-hidden bg-gradient-to-r from-amber-600 via-amber-700 to-emerald-900 p-8 md:p-12 text-white shadow-md space-y-4">
        <span className="inline-block text-[10px] font-extrabold tracking-widest bg-white/20 border border-white/30 px-3.5 py-1 rounded-full uppercase">
          お得に旅する攻略ガイド 🎁
        </span>
        <h1 className="text-2xl md:text-4xl font-black font-journal-serif leading-snug">楽天トラベル 最新キャンペーン・クーポン・セール特集</h1>
        <div className="my-2 flex items-center justify-center gap-2">
          <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded text-[11px] font-bold bg-stone-800 text-amber-400 border border-amber-500/30">
            <span>PR</span>
            <span>※本記事にはプロモーション（広告）が含まれています。</span>
          </span>
          <span className="text-xs text-stone-400 ml-2">最終更新日: 2026年11月30日</span>
        </div>
        <p className="text-amber-100/90 text-xs md:text-sm max-w-2xl leading-relaxed font-medium">
          高級ホテルや温泉旅館、家族旅行、ドライブ旅を最も安く賢く予約するための「最新セール・限定クーポン」を一挙にまとめてご紹介。予約前にぜひエントリー・クーポン獲得をお忘れなく！
        </p>
      </section>

      <ShareButtons
        url="https://croud-travel.pages.dev/campaigns/"
        title="【最新】楽天トラベルお得キャンペーン・クーポン・セール一覧 ｜ 日本全国・旅宿クラウド"
      />

      {/* キャンペーン一覧グリッド */}
      <div className="space-y-8">
        {CAMPAIGNS.map((campaign) => (
          <article
            key={campaign.id}
            className="border border-emerald-950/10 bg-white rounded-3xl overflow-hidden shadow-sm hover:shadow-md transition duration-300 flex flex-col p-5 sm:p-7 md:p-8 gap-5 md:p-8 items-center"
          >
            {/* 左側：イメージ画像 */}
            <div className="md:col-span-4 aspect-video md:aspect-square relative rounded-2xl overflow-hidden bg-emerald-50 border border-emerald-950/5 flex items-center justify-center">
              <img
                src={campaign.imageUrl}
                alt={campaign.title}
                className="w-full h-full object-cover"
              loading="eager" fetchPriority="high" decoding="async" />
              <span className="absolute top-3 left-3 bg-amber-600 text-white text-[9px] font-extrabold px-3 py-1 rounded-full shadow">
                {campaign.category}
              </span>
            </div>

            {/* 右側：詳細説明 */}
            <div className="md:col-span-8 space-y-4 flex flex-col justify-between h-full">
              <div className="space-y-2">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="text-[10px] font-bold text-amber-700 bg-amber-50 border border-amber-200 px-2.5 py-0.5 rounded-full">
                    {campaign.badge}
                  </span>
                  {campaign.targetDays && (
                    <span className="text-[10px] font-bold text-teal-800 bg-teal-50 border border-teal-200 px-2.5 py-0.5 rounded-full">
                      📅 {campaign.targetDays}
                    </span>
                  )}
                </div>

                <h2 className="text-xl md:text-2xl font-black font-journal-serif text-emerald-950">{campaign.title}</h2>

                <p className="text-xs md:text-sm font-bold text-amber-700 bg-amber-500/10 p-3 rounded-xl border border-amber-500/20">
                  🏷️ 割引・特典: {campaign.discountInfo}
                </p>

                <p className="text-xs text-emerald-950/80 leading-relaxed font-medium">
                  {campaign.description}
                </p>

                <div className="pt-2">
                  <span className="text-[10px] font-extrabold text-teal-900/60 uppercase tracking-widest block mb-1">
                    チェックすべきポイント:
                  </span>
                  <ul className="grid grid-cols-1 sm:grid-cols-2 gap-1.5 text-xs text-emerald-950/90 font-semibold">
                    {campaign.highlights.map((h, i) => (
                      <li key={i} className="flex items-center gap-1.5">
                        <span className="text-teal-800 font-bold">✓</span>
                        <span>{h}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* ボタン */}
              <div className="pt-4 border-t border-emerald-950/5 flex flex-col sm:flex-row items-center justify-between gap-4">
                <span className="text-[10px] text-emerald-950/50 font-bold">
                  ※楽天トラベルの公式キャンペーンページへ移動します
                </span>
                <a
                  href={campaign.affiliateUrl}
                  target="_blank"
                  rel="sponsored noopener noreferrer"
                  className="w-full sm:w-auto px-8 py-3.5 text-xs md:text-sm font-black text-white bg-gradient-to-r from-amber-600 to-amber-700 hover:from-amber-500 hover:to-amber-600 rounded-xl shadow-md text-center transition"
                >
                  公式エントリー＆クーポン獲得へ ✈️
                </a>
              </div>
            </div>
          </article>
        ))}
      </div>

      {/* 💡 楽天トラベル セール・割引クーポンお得利用ガイド (FAQ) */}
      <section className="bg-white border border-emerald-950/10 rounded-3xl p-6 md:p-10 space-y-6 shadow-sm">
        <div className="space-y-2 border-b border-emerald-950/10 pb-4">
          <span className="text-[10px] font-extrabold text-amber-800 bg-amber-100 px-3 py-0.5 rounded-full uppercase tracking-widest inline-block">
            SALE & COUPON FAQ
          </span>
          <h2 className="text-xl md:text-2xl font-black font-journal-serif text-emerald-950 flex items-center gap-2"><span>楽天トラベル セール・割引クーポン利用でよくある質問（FAQ）</span></h2>
          <p className="text-xs text-emerald-950/70 leading-relaxed font-medium">
            楽天トラベル セール・楽天トラベルスーパーSALEの次回開催タイミングや、クーポンの併用ルール、冬休み・年末年始のお得な予約方法をまとめました。
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-3 mb-4">
          <Link
            href="/posts/furusato-tax-yearend-rush-rakuten-travel-coupon-guide/"
            className="p-4 rounded-2xl bg-gradient-to-r from-amber-50 to-orange-50 border border-amber-300 hover:border-amber-500 transition block group"
          >
            <span className="inline-block text-[10px] font-black text-amber-900 bg-amber-200/80 px-2 py-0.5 rounded mb-1">12月31日締切・駆け込み必読</span>
            <p className="text-sm font-black text-amber-950 group-hover:underline">ふるさと納税の駆け込み寄付×楽天トラベル宿泊クーポン完全ガイド（20選） →</p>
          </Link>
          <Link
            href="/posts/winter-newyear-countdown-anaba-onsen-hotels-guide/"
            className="p-4 rounded-2xl bg-gradient-to-r from-sky-50 to-indigo-50 border border-sky-300 hover:border-sky-500 transition block group"
          >
            <span className="inline-block text-[10px] font-black text-sky-900 bg-sky-200/80 px-2 py-0.5 rounded mb-1">冬休み・年末年始特集</span>
            <p className="text-sm font-black text-sky-950 group-hover:underline">まだ間に合う！年末年始・年越しカウントダウン穴場温泉宿20選 →</p>
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="p-5 rounded-2xl bg-amber-50/50 border border-amber-200 space-y-2">
            <h3 className="text-sm font-bold text-amber-950 flex items-center gap-1.5"><span>楽天トラベル セールは次回いつ開催されますか？</span></h3>
            <p className="text-xs text-emerald-950/80 leading-relaxed pl-5 font-medium">
              楽天トラベルの大型セール（楽天トラベルスーパーSALE等）は3月・6月・9月・12月の年4回開催されます。また、毎月「5と0のつく日」や年末年始直前セール・ウィンターセールも随時開催されています。
            </p>
          </div>

          <div className="p-5 rounded-2xl bg-teal-50/50 border border-teal-200 space-y-2">
            <h3 className="text-sm font-bold text-teal-950 flex items-center gap-1.5"><span>楽天トラベルの割引クーポンは複数枚併用できますか？</span></h3>
            <p className="text-xs text-emerald-950/80 leading-relaxed pl-5 font-medium">
              はい！条件が合えば「宿独自クーポン」「楽天トラベル発行クーポン」「自治体・ふるさと納税クーポン」など、最大3種類までのクーポンを同時に組み合わせて併用利用が可能です。
            </p>
          </div>

          <div className="p-5 rounded-2xl bg-indigo-50/50 border border-indigo-200 space-y-2">
            <h3 className="text-sm font-bold text-indigo-950 flex items-center gap-1.5"><span>冬休みや年末年始のホテル・雪見露天宿はお得に予約できますか？</span></h3>
            <p className="text-xs text-emerald-950/80 leading-relaxed pl-5 font-medium">
              早期予約クーポンや「5と0のつく日」の高級宿最大20%OFFクーポン、ふるさと納税宿泊クーポンを活用するのがコツです。満室になりやすい雪見露天風呂やカニ付き温泉宿も事前クーポンでお得に予約できます。
            </p>
          </div>

          <div className="p-5 rounded-2xl bg-rose-50/50 border border-rose-200 space-y-2">
            <h3 className="text-sm font-bold text-rose-950 flex items-center gap-1.5"><span>楽天トラベル ふるさと納税クーポンとセールは併用できますか？</span></h3>
            <p className="text-xs text-emerald-950/80 leading-relaxed pl-5 font-medium">
              併用可能です！寄付で獲得した最大30%還元の旅行クーポンと、5と0のつく日などの割引クーポンを同時に適用することで、実質のご負担を最小限に抑えられます。
            </p>
          </div>
        </div>
      </section>

      {/* フッターリンク */}
      <div className="text-center pt-4">
        <Link
          href="/prefectures/"
          className="inline-flex items-center gap-2 text-xs font-bold text-emerald-950 bg-white hover:bg-emerald-50 border border-emerald-950/20 px-6 py-3 rounded-xl transition shadow-sm"
        >
          <span>🗾</span>
          <span>47都道府県の観光ガイド＆有名スポット一覧を見る</span>
          <span>→</span>
        </Link>
      </div>

      <ShareButtons
        url="https://croud-travel.pages.dev/campaigns/"
        title="【最新】楽天トラベルお得キャンペーン・クーポン・セール一覧 ｜ 日本全国・旅宿クラウド"
      />

      {/* キャンペーンページ用モバイル固定CTAバー */}
      <FloatingMobileCTA
        affiliateUrl="https://hb.afl.rakuten.co.jp/hgc/54d2a438.4bc4abc2.54d2a439.aa1be583/?pc=https%3A%2F%2Ftravel.rakuten.co.jp%2Fcamp%2F50luxday%2Ftop%2F"
        hotelName="楽天トラベル 毎月5と0のつく日セール"
        isSpecialFeature={true}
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
