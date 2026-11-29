import ShareButtons from "@/app/components/ShareButtons";
import HubRelatedPosts from "@/app/components/HubRelatedPosts";
import { Metadata } from 'next';
import Link from 'next/link';

export const metadata: Metadata = {
  title: '【12/31締切】定山渓温泉・白銀の渓谷美と雪見露天風呂！札幌市ふるさと納税宿泊クーポン',
  description: '札幌中心部から約1時間の雪国温泉リゾート・定山渓温泉！渓谷の雪景色を望む絶景露天風呂と北海道ビュッフェ。札幌市のふるさと納税で寄付額の最大30%分の宿泊クーポンを獲得。有効期限3年・実質2,000円負担で予約する冬旅。',
  keywords: ["定山渓温泉の豊平峡ダム紅葉", "2026年末・冬休み対応", "北海道", "温泉宿", "宿泊予約", "楽天トラベル", "国内旅行"],
  alternates: {
    canonical: "https://croud-travel.pages.dev/furusato-tax-jozankei-hoheikyo-autumn-leaves-stay/"
  },
  openGraph: {
    title: '【12/31締切】定山渓温泉・白銀の渓谷美と雪見露天風呂！札幌市ふるさと納税宿泊クーポン',
    description: '札幌中心部から約1時間の雪国温泉リゾート・定山渓温泉！渓谷の雪景色を望む絶景露天風呂と北海道ビュッフェ。札幌市のふるさと納税で寄付額の最大30%分の宿泊クーポンを獲得。有効期限3年・実質2,000円負担で予約する冬旅。',
    url: 'https://croud-travel.pages.dev/furusato-tax-jozankei-hoheikyo-autumn-leaves-stay/',
    siteName: '旅宿クラウド',
    locale: 'ja_JP',
    type: 'article',
  }
};

const HOTEL_DATA = {
  jozankei_suichokan: {
    name: '定山渓温泉　女性のための宿　翠蝶館（旧：定山渓温泉　Ｓｐａ＆Ｅｓｔｈｅｔｉｑｕｅ　翠蝶館）',
    no: 44948,
    url: 'https://hb.afl.rakuten.co.jp/hgc/54d2a438.4bc4abc2.54d2a439.aa1be583/?pc=https%3A%2F%2Ftravel.rakuten.co.jp%2FHOTEL%2F44948%2F44948.html',
    planUrl: 'https://hb.afl.rakuten.co.jp/hgc/54d2a438.4bc4abc2.54d2a439.aa1be583/?pc=https%3A%2F%2Ftravel.rakuten.co.jp%2FHOTEL%2F44948%2F44948.html%26f_flg%3DPLAN',
    reviewUrl: 'https://hb.afl.rakuten.co.jp/hgc/54d2a438.4bc4abc2.54d2a439.aa1be583/?pc=https%3A%2F%2Fimg.travel.rakuten.co.jp%2Fimage%2Ftr%2Fapi%2Fkw%2FHTX0u%2F%3Ff_hotel_no%3D44948',
    img: 'https://img.travel.rakuten.co.jp/share/HOTEL/44948/44948.jpg',
    thumb: 'https://img.travel.rakuten.co.jp/HIMG/90/44948.jpg',
    minCharge: 12590,
    rating: 4.55,
    reviews: 533,
    special: '「体の内外からキレイになる」がコンセプト。身体にやさしいお料理とエステで自分にご褒美を。',
    address: '北海道札幌市南区定山渓温泉西3-57',
    access: '札幌より無料送迎バス運行（要予約） ／ＪＲ札幌駅より車で60分／新千歳空港より車で約2時間'
  },
  jozankei_shogetsu: {
    name: '定山渓温泉　章月グランドホテル',
    no: 2911,
    url: 'https://hb.afl.rakuten.co.jp/hgc/54d2a438.4bc4abc2.54d2a439.aa1be583/?pc=https%3A%2F%2Ftravel.rakuten.co.jp%2FHOTEL%2F2911%2F2911.html',
    planUrl: 'https://hb.afl.rakuten.co.jp/hgc/54d2a438.4bc4abc2.54d2a439.aa1be583/?pc=https%3A%2F%2Ftravel.rakuten.co.jp%2FHOTEL%2F2911%2F2911.html%26f_flg%3DPLAN',
    reviewUrl: 'https://hb.afl.rakuten.co.jp/hgc/54d2a438.4bc4abc2.54d2a439.aa1be583/?pc=https%3A%2F%2Fimg.travel.rakuten.co.jp%2Fimage%2Ftr%2Fapi%2Fkw%2FHTX0u%2F%3Ff_hotel_no%3D2911',
    img: 'https://img.travel.rakuten.co.jp/share/HOTEL/2911/2911.jpg',
    thumb: 'https://img.travel.rakuten.co.jp/HIMG/90/2911.jpg',
    minCharge: 24750,
    rating: 4.42,
    reviews: 905,
    special: '定山渓屈指の眺望とラウンジサービスの「蜂蜜バイキング」が大好評！',
    address: '北海道札幌市南区定山渓温泉東3-239',
    access: '札幌駅より片道1000円で送迎バス運行！要予約・運休日有／札幌中心部より車で約50分、駐車場有'
  },
  jozankei_suizantei: {
    name: '翠山亭倶楽部定山渓',
    no: 108130,
    url: 'https://hb.afl.rakuten.co.jp/hgc/54d2a438.4bc4abc2.54d2a439.aa1be583/?pc=https%3A%2F%2Ftravel.rakuten.co.jp%2FHOTEL%2F108130%2F108130.html',
    planUrl: 'https://hb.afl.rakuten.co.jp/hgc/54d2a438.4bc4abc2.54d2a439.aa1be583/?pc=https%3A%2F%2Ftravel.rakuten.co.jp%2FHOTEL%2F108130%2F108130.html%26f_flg%3DPLAN',
    reviewUrl: 'https://hb.afl.rakuten.co.jp/hgc/54d2a438.4bc4abc2.54d2a439.aa1be583/?pc=https%3A%2F%2Fimg.travel.rakuten.co.jp%2Fimage%2Ftr%2Fapi%2Fkw%2FHTX0u%2F%3Ff_hotel_no%3D108130',
    img: 'https://img.travel.rakuten.co.jp/share/HOTEL/108130/108130.jpg',
    thumb: 'https://img.travel.rakuten.co.jp/HIMG/90/108130.jpg',
    minCharge: 18480,
    rating: 4.61,
    reviews: 270,
    special: '全室温泉付でサウナ付客室もあり／当日11時から「休日湯」利用OK／山ノ風マチは敷地内',
    address: '北海道札幌市南区定山渓温泉西2-10',
    access: '札幌より便利な無料送迎バス運行（要予約）／ＪＲ札幌駅より車で60分／新千歳空港より車で約2時間'
  }
};

export default function FeatureArticlePage() {

  const jsonLdArticle = {
    "@context": "https://schema.org",
    "@type": "Article",
    "headline": "定山渓温泉の豊平峡ダム紅葉＆渓谷ネイチャールミナリエ！札幌奥座敷露天風呂宿×ふるさと納税完全ガイド【2026年末駆け込み・冬旅】北海道",
    "description": "10月上旬〜中旬に日本有数のダム湖紅葉が広がる「札幌奥座敷・定山渓温泉＆豊平峡ダム」。環境配慮のハイブリッド電気バスで行く大パノラマや二見吊橋の紅葉ライトアップ、渓谷沿いに湧く名湯「翠蝶館」「章月グランドホテル」「翠山亭倶楽部定山渓」で道産秋鮭・いくらや富良野牛・白老牛会席を堪能。ふるさと納税（控除上限内なら自己負担実質2,000円で最大30%寄付額の最大30%分のクーポン）。",
    "url": "https://croud-travel.pages.dev/furusato-tax-jozankei-hoheikyo-autumn-leaves-stay/",
    "publisher": {
      "@type": "Organization",
      "name": "日本全国・旅宿クラウド",
      "logo": { "@type": "ImageObject", "url": "https://croud-travel.pages.dev/icon.png" }
    }
  };
  const jsonLdBreadcrumb = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    "itemListElement": [
      { "@type": "ListItem", "position": 1, "name": "ホーム", "item": "https://croud-travel.pages.dev" },
      { "@type": "ListItem", "position": 2, "name": "定山渓温泉の豊平峡ダム紅葉＆渓谷ネイチャールミナリエ！札幌奥座敷露天風呂宿×ふるさと納税完全ガイド【2026年末駆け込み・冬旅】北海道", "item": "https://croud-travel.pages.dev/furusato-tax-jozankei-hoheikyo-autumn-leaves-stay/" }
    ]
  };

  return (
    <main className="min-h-screen bg-stone-100/60 text-stone-900 pb-20">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify({"@context":"https://schema.org","@type":"FAQPage","mainEntity":[{"@type":"Question","name":"「定山渓温泉 女性のための宿 翠蝶館」へのアクセスや移動方法について","acceptedAnswer":{"@type":"Answer","text":"「定山渓温泉 女性のための宿 翠蝶館」へは、札幌より無料送迎バス運行（要予約） ／ＪＲ札幌駅より車で60分／新千歳空港より車で約2時間。最寄りの札幌駅からの経路案内も充実しています。"}},{"@type":"Question","name":"「定山渓温泉 女性のための宿 翠蝶館」の魅力や予約時のポイントは？","acceptedAnswer":{"@type":"Answer","text":"「定山渓温泉 女性のための宿 翠蝶館」は『「体の内外からキレイになる」がコンセプト。身体にやさしいお料理とエステで自分にご褒美を。』という点が旅行者から高く支持されています。連休や人気シーズンは予約が集中しやすいため、空室状況はお早めのチェックが安心です。"}},{"@type":"Question","name":"プラン選びや宿の比較で意識すべき点は？","acceptedAnswer":{"@type":"Answer","text":"「定山渓温泉 女性のための宿 翠蝶館」と「定山渓温泉 章月グランドホテル」はそれぞれ立地や施設設備に独自の魅力があります。湯巡り重視か、料理やお部屋の寛ぎ重視かなど、今回の旅の目的に合わせてお選びください。"}}]}) }}
      />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLdArticle) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLdBreadcrumb) }} />
      {/* パンくずナビ */}
      <nav className="max-w-6xl mx-auto px-4 py-4 text-xs md:text-sm text-stone-600 flex items-center gap-2 flex-wrap">
        <Link href="/" className="hover:underline text-stone-500">トップ</Link>
        <span>&gt;</span>
        <Link href="/autumn-leaves/" className="hover:underline text-stone-500">秋・紅葉特集</Link>
        <span>&gt;</span>
        <span className="text-stone-800 font-medium">北海道・札幌定山渓 / 豊平峡ダム紅葉＆定山渓ネイチャールミナリエ・渓谷温泉</span>
      </nav>

      {/* ヒーローヘッダー */}
      <header className="bg-gradient-to-br from-amber-950 via-red-950 to-stone-900 text-white py-14 md:py-20 px-4 mb-10 shadow-lg">
        <div className="max-w-5xl mx-auto text-center">
          <div className="inline-flex items-center gap-2 bg-white/20 backdrop-blur-md px-4 py-1.5 rounded-full text-xs md:text-sm font-semibold mb-5 text-amber-200">
            <span>🍁 12/31締切 年末駆け込み＆冬休み対応</span>
            <span>•</span>
            <span>楽天ふるさと納税トラベルクーポン対応</span>
          </div>
          <h1 className="text-2xl md:text-4xl font-extrabold text-slate-900 tracking-tight leading-tight mb-4">【12/31締切】定山渓温泉・白銀の渓谷美と雪見露天風呂！札幌市ふるさと納税宿泊クーポン</h1>
          <p className="text-sm md:text-lg text-stone-200 max-w-3xl mx-auto leading-relaxed">
            豊平峡ダムの切り立つ岩壁を彩る錦秋パノラマと、定山渓渓谷美に浸る上質な札幌奥座敷ステイ。ふるさと納税の宿泊クーポンを活用すれば控除上限内なら実質自己負担2,000円（最大30%寄付額の最大30%分のクーポン）で憧れの上質宿へ滞在できます。
          </p>
        </div>
      </header>
      <div className="max-w-5xl mx-auto px-4 sm:px-6 my-6">
        <ShareButtons title={"定山渓温泉の豊平峡ダム紅葉＆渓谷ネイチャールミナリエ！札幌奥座敷露天風呂宿×ふるさと納税厳選ガイド北海道"} url={"https://croud-travel.pages.dev/furusato-tax-jozankei-hoheikyo-autumn-leaves-stay/"} />
      </div>

      <div className="max-w-5xl mx-auto px-4 grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* メインコンテンツ */}
        <article className="lg:col-span-2 space-y-10">

      {/* 📊 【楽天トラベル公式連携】定山渓温泉 ふるさと納税宿泊クーポン早見表 */}
      <section className="my-10 bg-white border border-slate-200 rounded-3xl p-6 md:p-8 shadow-xs space-y-4">
        <div className="space-y-1 border-b border-slate-100 pb-3">
          <span className="text-[10px] font-black uppercase tracking-wider text-teal-800 bg-teal-50 px-2 py-0.5 rounded">
            RAKUTEN TRAVEL FURUSATO COUPON TABLE
          </span>
          <h3 className="text-lg md:text-xl font-black text-slate-900">
            【寄付額別】北海道札幌市（定山渓温泉）ふるさと納税宿泊クーポン早見表
          </h3>
          <p className="text-xs text-slate-500">
            寄付額の最大30%分の宿泊クーポンが進呈されます。有効期限は最長3年間。予約完了後でもチェックイン前日23:59まで「あとから適用」が可能です。
          </p>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-xs md:text-sm text-left border-collapse border border-slate-200 min-w-[580px]">
            <thead>
              <tr className="bg-slate-100 text-slate-800 font-bold">
                <th className="border border-slate-200 p-2.5">自治体名</th>
                <th className="border border-slate-200 p-2.5">寄付金額</th>
                <th className="border border-slate-200 p-2.5">クーポン額面（最大30%分）</th>
                <th className="border border-slate-200 p-2.5">実質自己負担</th>
                <th className="border border-slate-200 p-2.5">有効期限</th>
                <th className="border border-slate-200 p-2.5">あとから適用</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              <tr className="hover:bg-slate-50/80">
                <td className="border border-slate-200 p-2.5 font-bold" rowSpan={5}>北海道札幌市</td>
                <td className="border border-slate-200 p-2.5 font-mono">10,000円</td>
                <td className="border border-slate-200 p-2.5 font-mono font-bold text-teal-900">3,000円分</td>
                <td className="border border-slate-200 p-2.5 font-mono" rowSpan={5}>2,000円※</td>
                <td className="border border-slate-200 p-2.5 text-xs" rowSpan={5}>利用開始日（寄付翌々日）から3年間</td>
                <td className="border border-slate-200 p-2.5 font-bold text-emerald-800" rowSpan={5}>◯ 対応<br/>(前日23:59迄)</td>
              </tr>
              <tr className="hover:bg-slate-50/80">
                <td className="border border-slate-200 p-2.5 font-mono">20,000円</td>
                <td className="border border-slate-200 p-2.5 font-mono font-bold text-teal-900">6,000円分</td>
              </tr>
              <tr className="hover:bg-slate-50/80">
                <td className="border border-slate-200 p-2.5 font-mono">30,000円</td>
                <td className="border border-slate-200 p-2.5 font-mono font-bold text-teal-900">9,000円分</td>
              </tr>
              <tr className="hover:bg-slate-50/80">
                <td className="border border-slate-200 p-2.5 font-mono">50,000円</td>
                <td className="border border-slate-200 p-2.5 font-mono font-bold text-teal-900">15,000円分</td>
              </tr>
              <tr className="hover:bg-slate-50/80">
                <td className="border border-slate-200 p-2.5 font-mono">100,000円</td>
                <td className="border border-slate-200 p-2.5 font-mono font-bold text-teal-900">30,000円分</td>
              </tr>
            </tbody>
          </table>
        </div>
        <p className="text-[11px] text-slate-500">
          ※控除上限額内の寄付であれば、年間何自治体に寄付しても実質自己負担は合計2,000円のみとなります。
        </p>

        {/* 🔗 同一地名・関連記事への本文リンク */}
        <div className="mt-4 pt-4 border-t border-slate-100 space-y-2">
          <span className="text-xs font-bold text-slate-700">📍 定山渓温泉 周辺のふるさと納税関連記事・おすすめ特集:</span>
          <ul className="text-xs space-y-1 pl-4 list-disc text-teal-800 font-medium">
            <li><Link href="/furusato-tax-jozankei-onsen-sapporo-retreat-stay/" className="underline hover:text-teal-900">定山渓温泉 札幌リトリートおすすめ宿特集 →</Link></li>
            <li><Link href="/furusato-tax-niseko-powder-snow-luxury-resort-stay/" className="underline hover:text-teal-900">北海道の冬・パウダースノー名宿ガイド →</Link></li>
            <li><Link href="/furusato/coupon-table/" className="underline hover:text-teal-900">【主要20自治体横断】ふるさと納税旅行クーポン比較表 →</Link></li>
            <li><Link href="/furusato/simulator/" className="underline hover:text-teal-900">【年収別目安】控除上限額シミュレーターで残り枠を計算 →</Link></li>
          </ul>
        </div>
      </section>
  
          {/* エリア概要セクション */}
          <section className="bg-white rounded-2xl p-6 md:p-8 shadow-sm border border-stone-200/80">
            <h2 className="text-xl md:text-2xl font-bold text-stone-900 mb-4 pb-3 border-b border-stone-200 flex items-center gap-3">秋の風情と旬の味覚を堪能する特別な旅</h2>
            <p className="text-stone-700 leading-relaxed text-sm md:text-base mb-6">
              札幌市中心部から車で約50分に位置する「定山渓温泉」は、支笏洞爺国立公園に位置する北海道屈指の温泉地。秋の最大の見どころは、奇岩怪石と壮大なダム湖が一体となった「豊平峡ダム」の紅葉。電気バスから見上げる渓谷美は息をのむ美しさです。夜には二見吊橋周辺で光と映像のアート「定山渓ネイチャールミナリエ」が開催され、旬を迎える秋鮭やいくら、北海道産ブランド牛の美食を堪能できます。
            </p>
            <div className="bg-amber-50/80 rounded-xl p-5 border border-amber-200/80">
              <h3 className="font-bold text-amber-950 text-sm md:text-base mb-2 flex items-center gap-2">年末〜冬休み・来春の旅を満喫する3大ポイント</h3>
              <ul className="text-xs md:text-sm text-amber-900 space-y-2 list-disc list-inside">
                <li><strong>見頃の紅葉パノラマ：</strong>標高や日当たりで刻一刻と変化するグラデーションを鑑賞</li>
                <li><strong>極上の温泉と湯巡り：</strong>朝夕の冷え込む秋風の中で入る露天風呂は格別の贅沢</li>
                <li><strong>控除上限内なら自己負担実質2,000円（最大30%寄付額の最大30%分のクーポン）：</strong>楽天ふるさと納税トラベルクーポンで賢く予約</li>
              </ul>
            </div>
          </section>

          {/* 厳選宿1 */}
          <section className="bg-white rounded-2xl p-6 md:p-8 shadow-sm border border-stone-200/80">
            <div className="flex flex-wrap items-center justify-between gap-2 mb-4 pb-3 border-b border-stone-200">
              <div className="flex items-center gap-2">
                <span className="bg-amber-600 text-white text-xs font-bold px-2.5 py-1 rounded-md">厳選の宿 1</span>
                <h3 className="text-lg md:text-2xl font-bold text-stone-900">{HOTEL_DATA.jozankei_suichokan.name}</h3>
              </div>
              <div className="text-xs bg-amber-100 text-amber-900 font-semibold px-2.5 py-1 rounded-full">
                ★ {HOTEL_DATA.jozankei_suichokan.rating} ({HOTEL_DATA.jozankei_suichokan.reviews}件)
              </div>
            </div>

            <div className="mb-6 rounded-xl overflow-hidden shadow-inner aspect-video relative bg-stone-200">
              <img
                src={HOTEL_DATA.jozankei_suichokan.img}
                alt={HOTEL_DATA.jozankei_suichokan.name}
                className="w-full h-full object-cover"
                loading="eager" fetchPriority="high"
              />
            </div>

            <p className="text-stone-700 text-sm md:text-base leading-relaxed mb-6">
              {HOTEL_DATA.jozankei_suichokan.special}。秋の彩りに包まれる極上のロケーションで、日頃の喧騒を忘れ心身を解きほぐす至福の滞在が楽しめます。旬の地元食材をふんだんに使った豪華なお料理とともに、贅沢なひとときを過ごせます。
            </p>

            <div className="bg-stone-50 rounded-xl p-4 text-xs md:text-sm text-stone-600 space-y-2 mb-6 border border-stone-200">
              <div className="flex items-start gap-2">
                <span className="font-bold text-stone-800 min-w-[60px]">住所:</span>
                <span>{HOTEL_DATA.jozankei_suichokan.address}</span>
              </div>
              <div className="flex items-start gap-2">
                <span className="font-bold text-stone-800 min-w-[60px]">アクセス:</span>
                <span>{HOTEL_DATA.jozankei_suichokan.access}</span>
              </div>
              <div className="flex items-start gap-2">
                <span className="font-bold text-stone-800 min-w-[60px]">参考料金:</span>
                <span className="text-rose-600 font-bold">1名あたり {HOTEL_DATA.jozankei_suichokan.minCharge.toLocaleString()}円〜（目安）</span>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row gap-3">
              <a
                href={HOTEL_DATA.jozankei_suichokan.planUrl || HOTEL_DATA.jozankei_suichokan.url}
                target="_blank"
                rel="sponsored noopener noreferrer"
                className="flex-1 bg-red-600 hover:bg-red-700 text-white font-bold py-3.5 px-6 rounded-xl text-center shadow-md transition-all text-sm md:text-base flex items-center justify-center gap-2"
              >
                <span>プラン一覧・空室確認（楽天トラベル）</span>
                <span>➔</span>
              </a>
              <a
                href={HOTEL_DATA.jozankei_suichokan.reviewUrl || HOTEL_DATA.jozankei_suichokan.url}
                target="_blank"
                rel="sponsored noopener noreferrer"
                className="bg-stone-100 hover:bg-stone-200 text-stone-700 font-bold py-3.5 px-5 rounded-xl text-center border border-stone-300 text-sm transition-all"
              >
                口コミを見る
              </a>
            </div>
          </section>

          {/* 厳選宿2 */}
          <section className="bg-white rounded-2xl p-6 md:p-8 shadow-sm border border-stone-200/80">
            <div className="flex flex-wrap items-center justify-between gap-2 mb-4 pb-3 border-b border-stone-200">
              <div className="flex items-center gap-2">
                <span className="bg-amber-600 text-white text-xs font-bold px-2.5 py-1 rounded-md">厳選の宿 2</span>
                <h3 className="text-lg md:text-2xl font-bold text-stone-900">{HOTEL_DATA.jozankei_shogetsu.name}</h3>
              </div>
              <div className="text-xs bg-amber-100 text-amber-900 font-semibold px-2.5 py-1 rounded-full">
                ★ {HOTEL_DATA.jozankei_shogetsu.rating} ({HOTEL_DATA.jozankei_shogetsu.reviews}件)
              </div>
            </div>

            <div className="mb-6 rounded-xl overflow-hidden shadow-inner aspect-video relative bg-stone-200">
              <img
                src={HOTEL_DATA.jozankei_shogetsu.img}
                alt={HOTEL_DATA.jozankei_shogetsu.name}
                className="w-full h-full object-cover"
                loading="lazy"
              />
            </div>

            <p className="text-stone-700 text-sm md:text-base leading-relaxed mb-6">
              {HOTEL_DATA.jozankei_shogetsu.special}。清らかな空気と美しい自然の景観に囲まれ、旅情あふれる温泉と自慢の料理を堪能できます。秋の心地よい夜長を過ごすのにぴったりの癒しの空間です。
            </p>

            <div className="bg-stone-50 rounded-xl p-4 text-xs md:text-sm text-stone-600 space-y-2 mb-6 border border-stone-200">
              <div className="flex items-start gap-2">
                <span className="font-bold text-stone-800 min-w-[60px]">住所:</span>
                <span>{HOTEL_DATA.jozankei_shogetsu.address}</span>
              </div>
              <div className="flex items-start gap-2">
                <span className="font-bold text-stone-800 min-w-[60px]">アクセス:</span>
                <span>{HOTEL_DATA.jozankei_shogetsu.access}</span>
              </div>
              <div className="flex items-start gap-2">
                <span className="font-bold text-stone-800 min-w-[60px]">参考料金:</span>
                <span className="text-rose-600 font-bold">1名あたり {HOTEL_DATA.jozankei_shogetsu.minCharge.toLocaleString()}円〜（目安）</span>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row gap-3">
              <a
                href={HOTEL_DATA.jozankei_shogetsu.planUrl || HOTEL_DATA.jozankei_shogetsu.url}
                target="_blank"
                rel="sponsored noopener noreferrer"
                className="flex-1 bg-red-600 hover:bg-red-700 text-white font-bold py-3.5 px-6 rounded-xl text-center shadow-md transition-all text-sm md:text-base flex items-center justify-center gap-2"
              >
                <span>プラン一覧・空室確認（楽天トラベル）</span>
                <span>➔</span>
              </a>
              <a
                href={HOTEL_DATA.jozankei_shogetsu.reviewUrl || HOTEL_DATA.jozankei_shogetsu.url}
                target="_blank"
                rel="sponsored noopener noreferrer"
                className="bg-stone-100 hover:bg-stone-200 text-stone-700 font-bold py-3.5 px-5 rounded-xl text-center border border-stone-300 text-sm transition-all"
              >
                口コミを見る
              </a>
            </div>
          </section>

          {/* 厳選宿3 */}
          <section className="bg-white rounded-2xl p-6 md:p-8 shadow-sm border border-stone-200/80">
            <div className="flex flex-wrap items-center justify-between gap-2 mb-4 pb-3 border-b border-stone-200">
              <div className="flex items-center gap-2">
                <span className="bg-amber-600 text-white text-xs font-bold px-2.5 py-1 rounded-md">厳選の宿 3</span>
                <h3 className="text-lg md:text-2xl font-bold text-stone-900">{HOTEL_DATA.jozankei_suizantei.name}</h3>
              </div>
              <div className="text-xs bg-amber-100 text-amber-900 font-semibold px-2.5 py-1 rounded-full">
                ★ {HOTEL_DATA.jozankei_suizantei.rating} ({HOTEL_DATA.jozankei_suizantei.reviews}件)
              </div>
            </div>

            <div className="mb-6 rounded-xl overflow-hidden shadow-inner aspect-video relative bg-stone-200">
              <img
                src={HOTEL_DATA.jozankei_suizantei.img}
                alt={HOTEL_DATA.jozankei_suizantei.name}
                className="w-full h-full object-cover"
                loading="lazy"
              />
            </div>

            <p className="text-stone-700 text-sm md:text-base leading-relaxed mb-6">
              {HOTEL_DATA.jozankei_suizantei.special}。旅の目的に合わせて快適に過ごせる温かなおもてなしと充実の設備が魅力。観光や散策の拠点として最適で、心地よい秋の滞在を叶えてくれます。
            </p>

            <div className="bg-stone-50 rounded-xl p-4 text-xs md:text-sm text-stone-600 space-y-2 mb-6 border border-stone-200">
              <div className="flex items-start gap-2">
                <span className="font-bold text-stone-800 min-w-[60px]">住所:</span>
                <span>{HOTEL_DATA.jozankei_suizantei.address}</span>
              </div>
              <div className="flex items-start gap-2">
                <span className="font-bold text-stone-800 min-w-[60px]">アクセス:</span>
                <span>{HOTEL_DATA.jozankei_suizantei.access}</span>
              </div>
              <div className="flex items-start gap-2">
                <span className="font-bold text-stone-800 min-w-[60px]">参考料金:</span>
                <span className="text-rose-600 font-bold">1名あたり {HOTEL_DATA.jozankei_suizantei.minCharge.toLocaleString()}円〜（目安）</span>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row gap-3">
              <a
                href={HOTEL_DATA.jozankei_suizantei.planUrl || HOTEL_DATA.jozankei_suizantei.url}
                target="_blank"
                rel="sponsored noopener noreferrer"
                className="flex-1 bg-red-600 hover:bg-red-700 text-white font-bold py-3.5 px-6 rounded-xl text-center shadow-md transition-all text-sm md:text-base flex items-center justify-center gap-2"
              >
                <span>プラン一覧・空室確認（楽天トラベル）</span>
                <span>➔</span>
              </a>
              <a
                href={HOTEL_DATA.jozankei_suizantei.reviewUrl || HOTEL_DATA.jozankei_suizantei.url}
                target="_blank"
                rel="sponsored noopener noreferrer"
                className="bg-stone-100 hover:bg-stone-200 text-stone-700 font-bold py-3.5 px-5 rounded-xl text-center border border-stone-300 text-sm transition-all"
              >
                口コミを見る
              </a>
            </div>
          </section>

          {/* ふるさと納税活用法 */}
          <section className="bg-gradient-to-r from-amber-500 to-orange-600 text-white rounded-2xl p-6 md:p-8 shadow-md">
            <h2 className="text-xl md:text-2xl font-bold mb-4 flex items-center gap-2">楽天ふるさと納税で控除上限内で実質2,000円自己負担・ふるさと納税クーポンで宿泊する方法</h2>
            <div className="space-y-4 text-xs md:text-sm text-amber-50 leading-relaxed">
              <p>楽天ふるさと納税の「トラベルクーポン（宿泊補助券）」を利用すると、寄付金額に応じた割引クーポンが即時または後日発行され、楽天トラベルでの宿泊予約時に直接利用できます。
              </p>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-3 pt-2 text-stone-900">
                <div className="bg-white rounded-xl p-3.5 text-center shadow-sm">
                  <div className="font-bold text-amber-800 text-xs mb-1">STEP 1</div>
                  <div className="font-bold text-sm">自治体へ寄付</div>
                  <div className="text-[11px] text-stone-600 mt-1">楽天ふるさと納税で対象地域の宿泊クーポンを選択</div>
                </div>
                <div className="bg-white rounded-xl p-3.5 text-center shadow-sm">
                  <div className="font-bold text-amber-800 text-xs mb-1">STEP 2</div>
                  <div className="font-bold text-sm">クーポン獲得</div>
                  <div className="text-[11px] text-stone-600 mt-1">myクーポンに対象クーポンが即時〜数日で付与</div>
                </div>
                <div className="bg-white rounded-xl p-3.5 text-center shadow-sm">
                  <div className="font-bold text-amber-800 text-xs mb-1">STEP 3</div>
                  <div className="font-bold text-sm">宿を予約</div>
                  <div className="text-[11px] text-stone-600 mt-1">楽天トラベル決済画面でクーポンを適用して予約完了</div>
                </div>
              </div>
            </div>
          </section>
        
      {/* 🚨 12月駆け込み完全ガイド＆上限シミュレーター内部リンク */}
      {/* 📊 【楽天トラベル公式実データ】宿泊クーポン額面＆有効期限早見表 */}
      <section className="my-8 bg-white border border-slate-200 rounded-2xl p-5 md:p-6 shadow-xs space-y-3">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-slate-100 pb-2">
          <h3 className="text-base md:text-lg font-bold text-slate-900">
            【北海道札幌市 実在区分一覧】ふるさと納税 宿泊クーポン額面早見表
          </h3>
          <span className="text-xs text-teal-800 font-medium">※公式提供の主要区分を抜粋掲載</span>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-xs md:text-sm text-left border-collapse border border-slate-200 min-w-[580px]">
            <thead>
              <tr className="bg-slate-100 text-slate-800 font-bold">
                <th className="border border-slate-200 p-2.5">自治体名</th>
                <th className="border border-slate-200 p-2.5">寄付金額</th>
                <th className="border border-slate-200 p-2.5">宿泊クーポン額面（最大30%分）</th>
                <th className="border border-slate-200 p-2.5">実質自己負担</th>
                <th className="border border-slate-200 p-2.5">有効期限</th>
                <th className="border border-slate-200 p-2.5">あとから適用</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">

                <tr className="hover:bg-slate-50/80">
                  <td className="border border-slate-200 p-2.5 font-bold text-slate-900" rowSpan={5}>北海道札幌市</td>
                  <td className="border border-slate-200 p-2.5 font-mono text-slate-800">10,000円</td>
                  <td className="border border-slate-200 p-2.5 font-mono font-bold text-teal-900">3,000円分</td>
                  <td className="border border-slate-200 p-2.5 font-mono text-slate-700" rowSpan={5}>2,000円※</td>
                  <td className="border border-slate-200 p-2.5 text-xs text-slate-700" rowSpan={5}>利用開始日（寄付翌々日）から3年間</td>
                  <td className="border border-slate-200 p-2.5 font-bold text-emerald-800" rowSpan={5}>◯ 対応<br/><span className="text-[10px] font-normal text-slate-500">（前日23:59迄・一部除外あり）</span></td>
                </tr>
                <tr className="hover:bg-slate-50/80">
                  <td className="border border-slate-200 p-2.5 font-mono text-slate-800">20,000円</td>
                  <td className="border border-slate-200 p-2.5 font-mono font-bold text-teal-900">6,000円分</td>
                </tr>
                <tr className="hover:bg-slate-50/80">
                  <td className="border border-slate-200 p-2.5 font-mono text-slate-800">30,000円</td>
                  <td className="border border-slate-200 p-2.5 font-mono font-bold text-teal-900">9,000円分</td>
                </tr>
                <tr className="hover:bg-slate-50/80">
                  <td className="border border-slate-200 p-2.5 font-mono text-slate-800">50,000円</td>
                  <td className="border border-slate-200 p-2.5 font-mono font-bold text-teal-900">15,000円分</td>
                </tr>
                <tr className="hover:bg-slate-50/80">
                  <td className="border border-slate-200 p-2.5 font-mono text-slate-800">100,000円</td>
                  <td className="border border-slate-200 p-2.5 font-mono font-bold text-teal-900">30,000円分</td>
                </tr>
            </tbody>
          </table>
        </div>
        <p className="text-[11px] text-slate-600">※自己負担は年間寄付総額に対して計2,000円（控除上限内）。有効期限は楽天トラベル公式定義に基づき利用開始日（原則寄付日の翌々日）から3年間有効。チェックイン前日23:59まであとから割引適用可能です（東横インなど一部除外あり）。</p>
      </section>
    
    </article>

        {/* サイドバー */}
        <aside className="space-y-6">
          <div className="bg-white rounded-2xl p-6 shadow-sm border border-stone-200/80 sticky top-6">
            <h3 className="font-bold text-stone-900 mb-4 pb-2 border-b border-stone-200 flex items-center gap-2">この特集で紹介した宿</h3>
            <ul className="space-y-4 text-xs md:text-sm">
              <li>
                <a href={HOTEL_DATA.jozankei_suichokan.url} target="_blank" rel="sponsored noopener noreferrer" className="block p-3 rounded-xl hover:bg-stone-50 transition border border-stone-100 hover:border-amber-200">
                  <div className="font-bold text-stone-800">{HOTEL_DATA.jozankei_suichokan.name}</div>
                  <div className="text-stone-500 text-xs mt-1">★ {HOTEL_DATA.jozankei_suichokan.rating} | 楽天トラベルで詳細確認</div>
                </a>
              </li>
              <li>
                <a href={HOTEL_DATA.jozankei_shogetsu.url} target="_blank" rel="sponsored noopener noreferrer" className="block p-3 rounded-xl hover:bg-stone-50 transition border border-stone-100 hover:border-amber-200">
                  <div className="font-bold text-stone-800">{HOTEL_DATA.jozankei_shogetsu.name}</div>
                  <div className="text-stone-500 text-xs mt-1">★ {HOTEL_DATA.jozankei_shogetsu.rating} | 楽天トラベルで詳細確認</div>
                </a>
              </li>
              <li>
                <a href={HOTEL_DATA.jozankei_suizantei.url} target="_blank" rel="sponsored noopener noreferrer" className="block p-3 rounded-xl hover:bg-stone-50 transition border border-stone-100 hover:border-amber-200">
                  <div className="font-bold text-stone-800">{HOTEL_DATA.jozankei_suizantei.name}</div>
                  <div className="text-stone-500 text-xs mt-1">★ {HOTEL_DATA.jozankei_suizantei.rating} | 楽天トラベルで詳細確認</div>
                </a>
              </li>
            </ul>

            <hr className="my-5 border-stone-200" />

            <h4 className="font-bold text-stone-900 text-xs mb-3">関連する秋の特集</h4>
            <ul className="space-y-2 text-xs text-stone-600">
              <li>
                <Link href="/furusato-tax-ouchijuku-yunokami-autumn-leaves-stay/" className="hover:text-amber-700 hover:underline block py-1">
                  ・福島・大内宿＆湯野上温泉
                </Link>
              </li>
              <li>
                <Link href="/furusato-tax-nasu-chause-autumn-leaves-stay/" className="hover:text-amber-700 hover:underline block py-1">
                  ・栃木・那須高原茶臼岳＆鹿の湯
                </Link>
              </li>
              <li>
                <Link href="/furusato-tax-gero-gassho-autumn-leaves-stay/" className="hover:text-amber-700 hover:underline block py-1">
                  ・岐阜・下呂温泉＆合掌村ライトアップ
                </Link>
              </li>
              <li>
                <Link href="/furusato-tax-arashiyama-togetsukyo-autumn-leaves-stay/" className="hover:text-amber-700 hover:underline block py-1">
                  ・京都・嵐山渡月橋＆嵯峨野トロッコ
                </Link>
              </li>
              <li>
                <Link href="/furusato-tax-arima-zuihoji-autumn-leaves-stay/" className="hover:text-amber-700 hover:underline block py-1">
                  ・兵庫・有馬温泉瑞宝寺公園＆金泉銀泉
                </Link>
              </li>
            </ul>
          </div>
        </aside>
      </div>
        <section className="bg-white rounded-2xl p-6 md:p-10 shadow-sm border border-stone-200/80 mb-10">
          <div className="flex items-center gap-3 mb-6">
            <div className="w-2.5 h-8 bg-amber-500 rounded-full" />
            <h2 className="text-xl md:text-2xl font-bold text-stone-900">【1泊2日】定山渓温泉 女性のための宿 翠蝶館を拠点にするおすすめ滞在モデルコース</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="border-l-2 border-amber-500 pl-4 md:pl-6 space-y-4">
              <div className="flex items-center gap-2">
                <span className="bg-amber-600 text-white text-xs font-bold px-2.5 py-1 rounded">1日目</span>
                <h3 className="font-bold text-stone-900 text-base md:text-lg">到着〜チェックインと名湯巡り</h3>
              </div>
              <ul className="text-xs md:text-sm text-stone-600 space-y-2 leading-relaxed">
                <li>・<strong className="text-stone-800">14:00〜</strong> 札幌駅よりアクセス。札幌より無料送迎バス運行（要予約） ／ＪＲ札幌駅より車で60分／新千歳空港より車で約2時間。</li>
                <li>・<strong className="text-stone-800">15:30〜</strong> 「定山渓温泉 女性のための宿 翠蝶館」にチェックイン。「体の内外からキレイになる」がコンセプト。身体にやさしいお料理とエステで自分にご褒美を。 客室で身支度を整え、この宿ならではの滞在をスタート。</li>
                <li>・<strong className="text-stone-800">17:00〜</strong> 「定山渓温泉 女性のための宿 翠蝶館」の大浴場・露天風呂へ。日暮れの静けさの中で湯に浸かり、旅の緊張をゆっくりと解きほぐす。</li>
                <li>・<strong className="text-stone-800">19:00〜</strong> 「定山渓温泉 女性のための宿 翠蝶館」でいただく旬の夕食。地場産の味覚を取り入れたおもてなし料理を五感でじっくり味わう贅沢なひととき。</li>
              </ul>
            </div>
            <div className="border-l-2 border-teal-500 pl-4 md:pl-6 space-y-4">
              <div className="flex items-center gap-2">
                <span className="bg-teal-600 text-white text-xs font-bold px-2.5 py-1 rounded">2日目</span>
                <h3 className="font-bold text-stone-900 text-base md:text-lg">爽快な朝湯〜周辺散策と帰路へ</h3>
              </div>
              <ul className="text-xs md:text-sm text-stone-600 space-y-2 leading-relaxed">
                <li>・<strong className="text-stone-800">07:00〜</strong> 朝の光が差し込む「定山渓温泉 女性のための宿 翠蝶館」の湯船へ。清々しい空気の中で手足を伸ばし、心地よい目覚めを迎える。</li>
                <li>・<strong className="text-stone-800">08:00〜</strong> 「定山渓温泉 女性のための宿 翠蝶館」こだわりの朝食を堪能。炊きたてのごはんや身体に優しい料理で、一日のエネルギーをチャージ。</li>
                <li>・<strong className="text-stone-800">10:00〜</strong> チェックアウト後は宿周辺の散策とショッピングを満喫。地元の名産品やグルメを味わってから余裕をもって帰路につく。</li>
              </ul>
            </div>
          </div>
        </section>

        {/* FAQ Section */}
        <section className="bg-stone-50 rounded-2xl p-6 md:p-10 border border-stone-200/80 mb-10">
          <div className="flex items-center gap-3 mb-6">
            <div className="w-2.5 h-8 bg-amber-500 rounded-full" />
            <h2 className="text-2xl md:text-3xl font-bold text-stone-900">よくある質問（FAQ）と定山渓温泉 女性のための宿 翠蝶館の滞在ポイント</h2>
          </div>
          <div className="space-y-4">
            <details className="bg-white p-4 md:p-6 rounded-xl border border-stone-200/60 group">
              <summary className="font-bold text-stone-900 cursor-pointer flex items-center justify-between text-sm md:text-base">
                <span>Q. 「定山渓温泉 女性のための宿 翠蝶館」へのアクセスや移動方法について</span>
                <span className="text-amber-500 font-bold group-open:rotate-180 transition-transform">▼</span>
              </summary>
              <p className="mt-3 text-xs md:text-sm text-stone-600 leading-relaxed">
                A. 「定山渓温泉 女性のための宿 翠蝶館」へは、札幌より無料送迎バス運行（要予約） ／ＪＲ札幌駅より車で60分／新千歳空港より車で約2時間。最寄りの札幌駅からの経路案内も充実しています。
              </p>
            </details>
            <details className="bg-white p-4 md:p-6 rounded-xl border border-stone-200/60 group">
              <summary className="font-bold text-stone-900 cursor-pointer flex items-center justify-between text-sm md:text-base">
                <span>Q. 「定山渓温泉 女性のための宿 翠蝶館」の魅力や予約時のポイントは？</span>
                <span className="text-amber-500 font-bold group-open:rotate-180 transition-transform">▼</span>
              </summary>
              <p className="mt-3 text-xs md:text-sm text-stone-600 leading-relaxed">
                A. 「定山渓温泉 女性のための宿 翠蝶館」は『「体の内外からキレイになる」がコンセプト。身体にやさしいお料理とエステで自分にご褒美を。 館内の設えを確かめながら、これからの滞在に備えてゆっくり休息する。』という点が旅行者から高く支持されています。連休や人気シーズンは予約が集中しやすいため、空室状況はお早めのチェックが安心です。
              </p>
            </details>
            <details className="bg-white p-4 md:p-6 rounded-xl border border-stone-200/60 group">
              <summary className="font-bold text-stone-900 cursor-pointer flex items-center justify-between text-sm md:text-base">
                <span>Q. プラン選びや宿の比較で意識すべき点は？</span>
                <span className="text-amber-500 font-bold group-open:rotate-180 transition-transform">▼</span>
              </summary>
              <p className="mt-3 text-xs md:text-sm text-stone-600 leading-relaxed">
                A. 「定山渓温泉 女性のための宿 翠蝶館」と「定山渓温泉 章月グランドホテル」はそれぞれ立地や施設設備に独自の魅力があります。湯巡り重視か、料理やお部屋の寛ぎ重視かなど、今回の旅の目的に合わせてお選びください。
              </p>
            </details>
          </div>
        </section>

        {/* Internal Link Mesh: Related Features & Prefectures */}
        <section className="bg-white rounded-2xl p-6 md:p-10 shadow-sm border border-stone-200/80">
          <div className="flex items-center gap-3 mb-6">
            <div className="w-2.5 h-8 bg-amber-500 rounded-full" />
            <h2 className="text-xl md:text-2xl font-bold text-stone-900">あわせて読みたい人気特集＆全国エリアガイド</h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4 mb-8">
            <a href="/autumn-budget-hokkaido-asahikawa-sounkyo-momiji-ramen-hotels-stay/" className="block p-4 rounded-xl bg-stone-50 hover:bg-amber-50 border border-stone-200 transition group">
              <span className="text-[10px] font-bold text-amber-700 block mb-1">関連特集ガイド</span>
              <span className="text-xs font-bold text-stone-800 group-hover:text-amber-800 leading-relaxed">旭川：日本一早い大雪山紅葉拠点＆旭川ラーメン！2,000円台〜格安ホテル5選</span>
            </a>
            <a href="/autumn-budget-hokkaido-kushiro-station-sunset-robata-hotels-stay/" className="block p-4 rounded-xl bg-stone-50 hover:bg-amber-50 border border-stone-200 transition group">
              <span className="text-[10px] font-bold text-amber-700 block mb-1">関連特集ガイド</span>
              <span className="text-xs font-bold text-stone-800 group-hover:text-amber-800 leading-relaxed">釧路駅前：世界三大夕日・幣舞橋＆名物炉端焼き・秋刀魚！4,000円台〜泊まれる格安ホテル5選</span>
            </a>
            <a href="/autumn-budget-hokkaido-sapporo-gourmet-large-bath-hotels-stay/" className="block p-4 rounded-xl bg-stone-50 hover:bg-amber-50 border border-stone-200 transition group">
              <span className="text-[10px] font-bold text-amber-700 block mb-1">関連特集ガイド</span>
              <span className="text-xs font-bold text-stone-800 group-hover:text-amber-800 leading-relaxed">秋の札幌×格安：紅葉散策とすすきのグルメ！大浴場付き1泊3,000円台〜のコスパ最強おすすめホテル5選「2026最新」</span>
            </a>
            <a href="/furusato-tax-noboribetsu-onsen-buffet-gourmet-stay/" className="block p-4 rounded-xl bg-stone-50 hover:bg-amber-50 border border-stone-200 transition group">
              <span className="text-[10px] font-bold text-amber-700 block mb-1">関連特集ガイド</span>
              <span className="text-xs font-bold text-stone-800 group-hover:text-amber-800 leading-relaxed">登別温泉をふるさと納税でお得に旅する！豪華バイキング＆名湯大浴場！北海道三大蟹と地獄谷の絶景を巡る宿ガイド</span>
            </a>
          </div>
          <div className="pt-6 border-t border-stone-100">
            <h3 className="text-xs font-bold text-stone-400 uppercase tracking-wider mb-3">人気の都道府県から宿を探す</h3>
            <div className="flex flex-wrap gap-2">
              <Link
                href="/prefectures/kagawa/"
                className="text-xs px-3 py-1.5 rounded-lg bg-stone-100 hover:bg-amber-500 hover:text-white text-stone-700 transition font-medium"
              >
                香川県の宿・温泉
              </Link>
              <Link
                href="/prefectures/yamaguchi/"
                className="text-xs px-3 py-1.5 rounded-lg bg-stone-100 hover:bg-amber-500 hover:text-white text-stone-700 transition font-medium"
              >
                山口県の宿・温泉
              </Link>
              <Link
                href="/prefectures/miyazaki/"
                className="text-xs px-3 py-1.5 rounded-lg bg-stone-100 hover:bg-amber-500 hover:text-white text-stone-700 transition font-medium"
              >
                宮崎県の宿・温泉
              </Link>
              <Link
                href="/prefectures/gunma/"
                className="text-xs px-3 py-1.5 rounded-lg bg-stone-100 hover:bg-amber-500 hover:text-white text-stone-700 transition font-medium"
              >
                群馬県の宿・温泉
              </Link>
            </div>
          
      <div className="max-w-5xl mx-auto px-4 sm:px-6 my-8">
        <ShareButtons title={"定山渓温泉の豊平峡ダム紅葉＆渓谷ネイチャールミナリエ！札幌奥座敷露天風呂宿×ふるさと納税厳選ガイド北海道"} url={"https://croud-travel.pages.dev/furusato-tax-jozankei-hoheikyo-autumn-leaves-stay/"} />
      </div>
      <HubRelatedPosts currentSlug="furusato-tax-jozankei-hoheikyo-autumn-leaves-stay" />
</div>
        </section>

      </main>
  );
}
