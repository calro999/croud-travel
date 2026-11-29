import ShareButtons from "@/app/components/ShareButtons";
import HubRelatedPosts from "@/app/components/HubRelatedPosts";
import { Metadata } from 'next';
import Link from 'next/link';

export const metadata: Metadata = {
  title: '【12/31締切】修善寺温泉・冬の竹林の小径と伊豆の小京都！伊豆市ふるさと納税宿泊クーポン',
  description: '伊豆の小京都・修善寺温泉！清流桂川沿いの竹林の小径や独鈷の湯を散策。静岡県伊豆市のふるさと納税で寄付額の最大30%分の宿泊クーポンを獲得。有効期限3年・あとから適用対応で風情ある老舗旅館に実質2,000円で泊まる旅。',
  keywords: ["伊豆修善寺温泉の竹林の小径紅葉", "2026年末・冬休み対応", "静岡", "温泉宿", "宿泊予約", "楽天トラベル", "国内旅行"],
  alternates: {
    canonical: "https://croud-travel.pages.dev/furusato-tax-shuzenji-atami-late-autumn-leaves-stay/"
  },
  openGraph: {
    title: '【12/31締切】修善寺温泉・冬の竹林の小径と伊豆の小京都！伊豆市ふるさと納税宿泊クーポン',
    description: '伊豆の小京都・修善寺温泉！清流桂川沿いの竹林の小径や独鈷の湯を散策。静岡県伊豆市のふるさと納税で寄付額の最大30%分の宿泊クーポンを獲得。有効期限3年・あとから適用対応で風情ある老舗旅館に実質2,000円で泊まる旅。',
    url: 'https://croud-travel.pages.dev/furusato-tax-shuzenji-autumn-leaves-bamboo-stay/',
    siteName: '旅宿クラウド',
    locale: 'ja_JP',
    type: 'article',
  }
};

const HOTEL_DATA = {
  shuzenji_katsuragawa: {
    name: '修善寺温泉　国の登録文化財の宿　新井旅館',
    no: 31865,
    url: 'https://hb.afl.rakuten.co.jp/hgc/54d2a438.4bc4abc2.54d2a439.aa1be583/?pc=https%3A%2F%2Ftravel.rakuten.co.jp%2FHOTEL%2F31865%2F31865.html',
    planUrl: 'https://hb.afl.rakuten.co.jp/hgc/54d2a438.4bc4abc2.54d2a439.aa1be583/?pc=https%3A%2F%2Ftravel.rakuten.co.jp%2FHOTEL%2F31865%2F31865.html%26f_flg%3DPLAN',
    reviewUrl: 'https://hb.afl.rakuten.co.jp/hgc/54d2a438.4bc4abc2.54d2a439.aa1be583/?pc=https%3A%2F%2Fimg.travel.rakuten.co.jp%2Fimage%2Ftr%2Fapi%2Fkw%2FHTX0u%2F%3Ff_hotel_no%3D31865',
    img: 'https://img.travel.rakuten.co.jp/share/HOTEL/31865/31865.jpg',
    thumb: 'https://img.travel.rakuten.co.jp/HIMG/90/31865.jpg',
    minCharge: 24420,
    rating: 4.68,
    reviews: 266,
    special: 'ミシュランで二つ星の竹林の小径まで徒歩2分、修善寺温泉の中心で観光に便利です',
    address: '静岡県伊豆市修善寺970',
    access: '伊豆箱根鉄道線 修善寺駅よりバスまたはタクシーで10分／東名・新東名高速 沼津ICより伊豆縦貫道経由45分'
  },
  shuzenji_marukyu: {
    name: '修善寺温泉　瑞の里　〇久（まるきゅう）旅館',
    no: 29806,
    url: 'https://hb.afl.rakuten.co.jp/hgc/54d2a438.4bc4abc2.54d2a439.aa1be583/?pc=https%3A%2F%2Ftravel.rakuten.co.jp%2FHOTEL%2F29806%2F29806.html',
    planUrl: 'https://hb.afl.rakuten.co.jp/hgc/54d2a438.4bc4abc2.54d2a439.aa1be583/?pc=https%3A%2F%2Ftravel.rakuten.co.jp%2FHOTEL%2F29806%2F29806.html%26f_flg%3DPLAN',
    reviewUrl: 'https://hb.afl.rakuten.co.jp/hgc/54d2a438.4bc4abc2.54d2a439.aa1be583/?pc=https%3A%2F%2Fimg.travel.rakuten.co.jp%2Fimage%2Ftr%2Fapi%2Fkw%2FHTX0u%2F%3Ff_hotel_no%3D29806',
    img: 'https://img.travel.rakuten.co.jp/share/HOTEL/29806/29806.jpg',
    thumb: 'https://img.travel.rakuten.co.jp/HIMG/90/29806.jpg',
    minCharge: 14850,
    rating: 4.43,
    reviews: 680,
    special: '冷蔵庫飲物無料★2024「泳ぎ湯」「寝湯」新設★宴処新装★『お客様が選ぶ人気宿』常連宿',
    address: '静岡県伊豆市修善寺1146',
    access: '修善寺駅よりタクシー約10分／東名高速　沼津ＩＣより伊豆縦貫道を通り約30分'
  },
  shuzenji_yukairou: {
    name: '修善寺温泉　柳生の庄',
    no: 72797,
    url: 'https://hb.afl.rakuten.co.jp/hgc/54d2a438.4bc4abc2.54d2a439.aa1be583/?pc=https%3A%2F%2Ftravel.rakuten.co.jp%2FHOTEL%2F72797%2F72797.html',
    planUrl: 'https://hb.afl.rakuten.co.jp/hgc/54d2a438.4bc4abc2.54d2a439.aa1be583/?pc=https%3A%2F%2Ftravel.rakuten.co.jp%2FHOTEL%2F72797%2F72797.html%26f_flg%3DPLAN',
    reviewUrl: 'https://hb.afl.rakuten.co.jp/hgc/54d2a438.4bc4abc2.54d2a439.aa1be583/?pc=https%3A%2F%2Fimg.travel.rakuten.co.jp%2Fimage%2Ftr%2Fapi%2Fkw%2FHTX0u%2F%3Ff_hotel_no%3D72797',
    img: 'https://img.travel.rakuten.co.jp/share/HOTEL/72797/72797.jpg',
    thumb: 'https://img.travel.rakuten.co.jp/HIMG/90/72797.jpg',
    minCharge: 52030,
    rating: 5,
    reviews: 36,
    special: '修善寺温泉の奥にある閑静な旅館。本格懐石料理と露天風呂が好評。露天風呂付客室や離れもおすすめ。',
    address: '静岡県伊豆市修善寺1116-6',
    access: '伊豆箱根鉄道　修善寺駅から車で約１０分 東名高速道路沼津ICまたは新東名高速道路長泉沼津ICから30分　'
  }
};

export default function FeatureArticlePage() {

  const jsonLdArticle = {
    "@context": "https://schema.org",
    "@type": "Article",
    "headline": "伊豆修善寺温泉の竹林の小径紅葉＆桂川の朱塗りの橋！文化財名旅館×ふるさと納税完全ガイド【2026年末駆け込み・冬旅】静岡",
    "description": "11月中旬〜12月上旬に見頃を迎える伊豆最古の温泉地「修善寺温泉」。桂川沿いの遊歩道や竹林の小径を彩る鮮やかな紅葉、修禅寺庭園の特別公開と、国の登録有形文化財「新井旅館」「瑞の里 〇久旅館」「柳生の庄」で伊豆の旬山海の幸・金目鯛や伊豆牛を堪能。ふるさと納税トラベルクーポンで実質2,000円。",
    "url": "https://croud-travel.pages.dev/furusato-tax-shuzenji-autumn-leaves-bamboo-stay/",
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
      { "@type": "ListItem", "position": 2, "name": "伊豆修善寺温泉の竹林の小径紅葉＆桂川の朱塗りの橋！文化財名旅館×ふるさと納税完全ガイド【2026年末駆け込み・冬旅】静岡", "item": "https://croud-travel.pages.dev/furusato-tax-shuzenji-autumn-leaves-bamboo-stay/" }
    ]
  };

  return (
    <main className="min-h-screen bg-stone-100/60 text-stone-900 pb-20">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify({"@context":"https://schema.org","@type":"FAQPage","mainEntity":[{"@type":"Question","name":"「修善寺温泉 国の登録文化財の宿 新井旅館」へのアクセスや移動方法について","acceptedAnswer":{"@type":"Answer","text":"「修善寺温泉 国の登録文化財の宿 新井旅館」へは、伊豆箱根鉄道線 修善寺駅よりバスまたはタクシーで10分／東名・新東名高速 沼津ICより伊豆縦貫道経由45分。最寄りの修善寺駅からの経路案内も充実しています。"}},{"@type":"Question","name":"「修善寺温泉 国の登録文化財の宿 新井旅館」の魅力や予約時のポイントは？","acceptedAnswer":{"@type":"Answer","text":"「修善寺温泉 国の登録文化財の宿 新井旅館」は『ミシュランで二つ星の竹林の小径まで徒歩2分、修善寺温泉の中心で観光に便利です。』という点が旅行者から高く支持されています。連休や人気シーズンは予約が集中しやすいため、空室状況はお早めのチェックが安心です。"}},{"@type":"Question","name":"プラン選びや宿の比較で意識すべき点は？","acceptedAnswer":{"@type":"Answer","text":"「修善寺温泉 国の登録文化財の宿 新井旅館」と「修善寺温泉 瑞の里 〇久旅館」はそれぞれ立地や施設設備に独自の魅力があります。湯巡り重視か、料理やお部屋の寛ぎ重視かなど、今回の旅の目的に合わせてお選びください。"}}]}) }}
      />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLdArticle) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLdBreadcrumb) }} />
      {/* パンくずナビ */}
      <nav className="max-w-6xl mx-auto px-4 py-4 text-xs md:text-sm text-stone-600 flex items-center gap-2 flex-wrap">
        <Link href="/" className="hover:underline text-stone-500">トップ</Link>
        <span>&gt;</span>
        <Link href="/autumn-leaves/" className="hover:underline text-stone-500">秋・紅葉特集</Link>
        <span>&gt;</span>
        <span className="text-stone-800 font-medium">静岡・伊豆 / 修善寺温泉竹林の小径＆桂川紅葉散策・文化財宿</span>
      </nav>

      {/* ヒーローヘッダー */}
      <header className="bg-gradient-to-br from-emerald-950 via-stone-900 to-amber-950 text-white py-14 md:py-20 px-4 mb-10 shadow-lg">
        <div className="max-w-5xl mx-auto text-center">
          <div className="inline-flex items-center gap-2 bg-white/20 backdrop-blur-md px-4 py-1.5 rounded-full text-xs md:text-sm font-semibold mb-5 text-amber-200">
            <span>🍁 12/31締切 年末駆け込み＆冬休み対応</span>
            <span>•</span>
            <span>楽天ふるさと納税トラベルクーポン対応</span>
          </div>
          <h1 className="text-2xl md:text-4xl font-extrabold text-slate-900 tracking-tight leading-tight mb-4">【12/31締切】修善寺温泉・冬の竹林の小径と伊豆の小京都！伊豆市ふるさと納税宿泊クーポン</h1>
          <p className="text-sm md:text-lg text-stone-200 max-w-3xl mx-auto leading-relaxed">
            静寂の竹林の小径と桂川の朱塗りの橋を彩る紅葉絵巻、文豪が愛した伊豆最古の湯宿。ふるさと納税の宿泊クーポンを活用すれば控除上限内なら実質自己負担2,000円（最大30%寄付額の最大30%分のクーポン）で憧れの上質宿へ滞在できます。
          </p>
        </div>
      </header>
      <div className="max-w-5xl mx-auto px-4 sm:px-6 my-6">
        <ShareButtons title={"伊豆修善寺温泉の竹林の小径紅葉＆桂川の朱塗りの橋！文化財名旅館×ふるさと納税厳選ガイド静岡"} url={"https://croud-travel.pages.dev/furusato-tax-shuzenji-autumn-leaves-bamboo-stay/"} />
      </div>

      <div className="max-w-5xl mx-auto px-4 grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* メインコンテンツ */}
        <article className="lg:col-span-2 space-y-10">

      {/* 📊 【楽天トラベル公式連携】伊豆修善寺温泉 ふるさと納税宿泊クーポン早見表 */}
      <section className="my-10 bg-white border border-slate-200 rounded-3xl p-6 md:p-8 shadow-xs space-y-4">
        <div className="space-y-1 border-b border-slate-100 pb-3">
          <span className="text-[10px] font-black uppercase tracking-wider text-teal-800 bg-teal-50 px-2 py-0.5 rounded">
            RAKUTEN TRAVEL FURUSATO COUPON TABLE
          </span>
          <h3 className="text-lg md:text-xl font-black text-slate-900">
            【寄付額別】静岡県伊豆市（伊豆修善寺温泉）ふるさと納税宿泊クーポン早見表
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
                <td className="border border-slate-200 p-2.5 font-bold" rowSpan={5}>静岡県伊豆市</td>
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
          <span className="text-xs font-bold text-slate-700">📍 伊豆修善寺温泉 周辺のふるさと納税関連記事・おすすめ特集:</span>
          <ul className="text-xs space-y-1 pl-4 list-disc text-teal-800 font-medium">
            <li><Link href="/furusato-tax-shuzenji-onsen-bamboo-heritage-stay/" className="underline hover:text-teal-900">修善寺温泉 竹林の小径と歴史の宿特集 →</Link></li>
            <li><Link href="/furusato-tax-shizuoka-shuzenji-nakaizu-autumn-stay/" className="underline hover:text-teal-900">中伊豆・天城の自然と美食宿ガイド →</Link></li>
            <li><Link href="/furusato/coupon-table/" className="underline hover:text-teal-900">【主要20自治体横断】ふるさと納税旅行クーポン比較表 →</Link></li>
            <li><Link href="/furusato/simulator/" className="underline hover:text-teal-900">【年収別目安】控除上限額シミュレーターで残り枠を計算 →</Link></li>
          </ul>
        </div>
      </section>
  
          {/* エリア概要セクション */}
          <section className="bg-white rounded-2xl p-6 md:p-8 shadow-sm border border-stone-200/80">
            <h2 className="text-xl md:text-2xl font-bold text-stone-900 mb-4 pb-3 border-b border-stone-200 flex items-center gap-3">秋の風情と旬の味覚を堪能する特別な旅</h2>
            <p className="text-stone-700 leading-relaxed text-sm md:text-base mb-6">
              伊豆半島の山間に位置する修善寺温泉は、弘法大師が開湯したと伝わる伊豆屈指の歴史ある名湯地。「伊豆の小京都」とも称され、桂川沿いの「竹林の小径」や朱塗りの橋、修禅寺境内が深紅や黄金のモミジで彩られます。文豪たちがこよなく愛した風情ある数寄屋造りの名旅館で、滑らかなアルカリ性単純温泉に浸かり、駿河湾の地魚や伊豆牛の贅を味わえます。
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
                <h3 className="text-lg md:text-2xl font-bold text-stone-900">{HOTEL_DATA.shuzenji_katsuragawa.name}</h3>
              </div>
              <div className="text-xs bg-amber-100 text-amber-900 font-semibold px-2.5 py-1 rounded-full">
                ★ {HOTEL_DATA.shuzenji_katsuragawa.rating} ({HOTEL_DATA.shuzenji_katsuragawa.reviews}件)
              </div>
            </div>

            <div className="mb-6 rounded-xl overflow-hidden shadow-inner aspect-video relative bg-stone-200">
              <img
                src={HOTEL_DATA.shuzenji_katsuragawa.img}
                alt={HOTEL_DATA.shuzenji_katsuragawa.name}
                className="w-full h-full object-cover"
                loading="eager" fetchPriority="high"
              />
            </div>

            <p className="text-stone-700 text-sm md:text-base leading-relaxed mb-6">
              {HOTEL_DATA.shuzenji_katsuragawa.special}。秋の彩りに包まれる極上のロケーションで、日頃の喧騒を忘れ心身を解きほぐす至福の滞在が楽しめます。旬の地元食材をふんだんに使った豪華なお料理とともに、贅沢なひとときを過ごせます。
            </p>

            <div className="bg-stone-50 rounded-xl p-4 text-xs md:text-sm text-stone-600 space-y-2 mb-6 border border-stone-200">
              <div className="flex items-start gap-2">
                <span className="font-bold text-stone-800 min-w-[60px]">住所:</span>
                <span>{HOTEL_DATA.shuzenji_katsuragawa.address}</span>
              </div>
              <div className="flex items-start gap-2">
                <span className="font-bold text-stone-800 min-w-[60px]">アクセス:</span>
                <span>{HOTEL_DATA.shuzenji_katsuragawa.access}</span>
              </div>
              <div className="flex items-start gap-2">
                <span className="font-bold text-stone-800 min-w-[60px]">参考料金:</span>
                <span className="text-rose-600 font-bold">1名あたり {HOTEL_DATA.shuzenji_katsuragawa.minCharge.toLocaleString()}円〜（目安）</span>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row gap-3">
              <a
                href={HOTEL_DATA.shuzenji_katsuragawa.planUrl || HOTEL_DATA.shuzenji_katsuragawa.url}
                target="_blank"
                rel="sponsored noopener noreferrer"
                className="flex-1 bg-red-600 hover:bg-red-700 text-white font-bold py-3.5 px-6 rounded-xl text-center shadow-md transition-all text-sm md:text-base flex items-center justify-center gap-2"
              >
                <span>プラン一覧・空室確認（楽天トラベル）</span>
                <span>➔</span>
              </a>
              <a
                href={HOTEL_DATA.shuzenji_katsuragawa.reviewUrl || HOTEL_DATA.shuzenji_katsuragawa.url}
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
                <h3 className="text-lg md:text-2xl font-bold text-stone-900">{HOTEL_DATA.shuzenji_marukyu.name}</h3>
              </div>
              <div className="text-xs bg-amber-100 text-amber-900 font-semibold px-2.5 py-1 rounded-full">
                ★ {HOTEL_DATA.shuzenji_marukyu.rating} ({HOTEL_DATA.shuzenji_marukyu.reviews}件)
              </div>
            </div>

            <div className="mb-6 rounded-xl overflow-hidden shadow-inner aspect-video relative bg-stone-200">
              <img
                src={HOTEL_DATA.shuzenji_marukyu.img}
                alt={HOTEL_DATA.shuzenji_marukyu.name}
                className="w-full h-full object-cover"
                loading="lazy"
              />
            </div>

            <p className="text-stone-700 text-sm md:text-base leading-relaxed mb-6">
              {HOTEL_DATA.shuzenji_marukyu.special}。清らかな空気と美しい自然の景観に囲まれ、旅情あふれる温泉と自慢の料理を堪能できます。秋の心地よい夜長を過ごすのにぴったりの癒しの空間です。
            </p>

            <div className="bg-stone-50 rounded-xl p-4 text-xs md:text-sm text-stone-600 space-y-2 mb-6 border border-stone-200">
              <div className="flex items-start gap-2">
                <span className="font-bold text-stone-800 min-w-[60px]">住所:</span>
                <span>{HOTEL_DATA.shuzenji_marukyu.address}</span>
              </div>
              <div className="flex items-start gap-2">
                <span className="font-bold text-stone-800 min-w-[60px]">アクセス:</span>
                <span>{HOTEL_DATA.shuzenji_marukyu.access}</span>
              </div>
              <div className="flex items-start gap-2">
                <span className="font-bold text-stone-800 min-w-[60px]">参考料金:</span>
                <span className="text-rose-600 font-bold">1名あたり {HOTEL_DATA.shuzenji_marukyu.minCharge.toLocaleString()}円〜（目安）</span>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row gap-3">
              <a
                href={HOTEL_DATA.shuzenji_marukyu.planUrl || HOTEL_DATA.shuzenji_marukyu.url}
                target="_blank"
                rel="sponsored noopener noreferrer"
                className="flex-1 bg-red-600 hover:bg-red-700 text-white font-bold py-3.5 px-6 rounded-xl text-center shadow-md transition-all text-sm md:text-base flex items-center justify-center gap-2"
              >
                <span>プラン一覧・空室確認（楽天トラベル）</span>
                <span>➔</span>
              </a>
              <a
                href={HOTEL_DATA.shuzenji_marukyu.reviewUrl || HOTEL_DATA.shuzenji_marukyu.url}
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
                <h3 className="text-lg md:text-2xl font-bold text-stone-900">{HOTEL_DATA.shuzenji_yukairou.name}</h3>
              </div>
              <div className="text-xs bg-amber-100 text-amber-900 font-semibold px-2.5 py-1 rounded-full">
                ★ {HOTEL_DATA.shuzenji_yukairou.rating} ({HOTEL_DATA.shuzenji_yukairou.reviews}件)
              </div>
            </div>

            <div className="mb-6 rounded-xl overflow-hidden shadow-inner aspect-video relative bg-stone-200">
              <img
                src={HOTEL_DATA.shuzenji_yukairou.img}
                alt={HOTEL_DATA.shuzenji_yukairou.name}
                className="w-full h-full object-cover"
                loading="lazy"
              />
            </div>

            <p className="text-stone-700 text-sm md:text-base leading-relaxed mb-6">
              {HOTEL_DATA.shuzenji_yukairou.special}。旅の目的に合わせて快適に過ごせる温かなおもてなしと充実の設備が魅力。観光や散策の拠点として最適で、心地よい秋の滞在を叶えてくれます。
            </p>

            <div className="bg-stone-50 rounded-xl p-4 text-xs md:text-sm text-stone-600 space-y-2 mb-6 border border-stone-200">
              <div className="flex items-start gap-2">
                <span className="font-bold text-stone-800 min-w-[60px]">住所:</span>
                <span>{HOTEL_DATA.shuzenji_yukairou.address}</span>
              </div>
              <div className="flex items-start gap-2">
                <span className="font-bold text-stone-800 min-w-[60px]">アクセス:</span>
                <span>{HOTEL_DATA.shuzenji_yukairou.access}</span>
              </div>
              <div className="flex items-start gap-2">
                <span className="font-bold text-stone-800 min-w-[60px]">参考料金:</span>
                <span className="text-rose-600 font-bold">1名あたり {HOTEL_DATA.shuzenji_yukairou.minCharge.toLocaleString()}円〜（目安）</span>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row gap-3">
              <a
                href={HOTEL_DATA.shuzenji_yukairou.planUrl || HOTEL_DATA.shuzenji_yukairou.url}
                target="_blank"
                rel="sponsored noopener noreferrer"
                className="flex-1 bg-red-600 hover:bg-red-700 text-white font-bold py-3.5 px-6 rounded-xl text-center shadow-md transition-all text-sm md:text-base flex items-center justify-center gap-2"
              >
                <span>プラン一覧・空室確認（楽天トラベル）</span>
                <span>➔</span>
              </a>
              <a
                href={HOTEL_DATA.shuzenji_yukairou.reviewUrl || HOTEL_DATA.shuzenji_yukairou.url}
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
            【静岡県伊豆市 実在区分一覧】ふるさと納税 宿泊クーポン額面早見表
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
                  <td className="border border-slate-200 p-2.5 font-bold text-slate-900" rowSpan={5}>静岡県伊豆市</td>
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
                <a href={HOTEL_DATA.shuzenji_katsuragawa.url} target="_blank" rel="sponsored noopener noreferrer" className="block p-3 rounded-xl hover:bg-stone-50 transition border border-stone-100 hover:border-amber-200">
                  <div className="font-bold text-stone-800">{HOTEL_DATA.shuzenji_katsuragawa.name}</div>
                  <div className="text-stone-500 text-xs mt-1">★ {HOTEL_DATA.shuzenji_katsuragawa.rating} | 楽天トラベルで詳細確認</div>
                </a>
              </li>
              <li>
                <a href={HOTEL_DATA.shuzenji_marukyu.url} target="_blank" rel="sponsored noopener noreferrer" className="block p-3 rounded-xl hover:bg-stone-50 transition border border-stone-100 hover:border-amber-200">
                  <div className="font-bold text-stone-800">{HOTEL_DATA.shuzenji_marukyu.name}</div>
                  <div className="text-stone-500 text-xs mt-1">★ {HOTEL_DATA.shuzenji_marukyu.rating} | 楽天トラベルで詳細確認</div>
                </a>
              </li>
              <li>
                <a href={HOTEL_DATA.shuzenji_yukairou.url} target="_blank" rel="sponsored noopener noreferrer" className="block p-3 rounded-xl hover:bg-stone-50 transition border border-stone-100 hover:border-amber-200">
                  <div className="font-bold text-stone-800">{HOTEL_DATA.shuzenji_yukairou.name}</div>
                  <div className="text-stone-500 text-xs mt-1">★ {HOTEL_DATA.shuzenji_yukairou.rating} | 楽天トラベルで詳細確認</div>
                </a>
              </li>
            </ul>

            <hr className="my-5 border-stone-200" />

            <h4 className="font-bold text-stone-900 text-xs mb-3">関連する秋の特集</h4>
            <ul className="space-y-2 text-xs text-stone-600">
              <li>
                <Link href="/furusato-tax-narukokyo-autumn-leaves-onsen-stay/" className="hover:text-amber-700 hover:underline block py-1">
                  ・宮城・鳴子温泉郷＆鳴子峡紅葉
                </Link>
              </li>
              <li>
                <Link href="/furusato-tax-unazuki-kurobe-gorge-autumn-leaves-stay/" className="hover:text-amber-700 hover:underline block py-1">
                  ・富山・宇奈月温泉＆黒部峡谷トロッコ
                </Link>
              </li>
              <li>
                <Link href="/furusato-tax-iya-valley-autumn-leaves-stay/" className="hover:text-amber-700 hover:underline block py-1">
                  ・徳島・祖谷渓かずら橋＆秘境祖谷温泉
                </Link>
              </li>
              <li>
                <Link href="/furusato-tax-yahiko-autumn-leaves-chrysanthemum-stay/" className="hover:text-amber-700 hover:underline block py-1">
                  ・新潟・弥彦公園もみじ谷＆菊まつり
                </Link>
              </li>
              <li>
                <Link href="/furusato-tax-omihachiman-suigo-autumn-stay/" className="hover:text-amber-700 hover:underline block py-1">
                  ・滋賀・近江八幡水郷めぐり＆近江牛
                </Link>
              </li>
            </ul>
          </div>
        </aside>
      </div>
        <section className="bg-white rounded-2xl p-6 md:p-10 shadow-sm border border-stone-200/80 mb-10">
          <div className="flex items-center gap-3 mb-6">
            <div className="w-2.5 h-8 bg-amber-500 rounded-full" />
            <h2 className="text-xl md:text-2xl font-bold text-stone-900">【1泊2日】修善寺温泉 国の登録文化財の宿 新井旅館を拠点にするおすすめ滞在モデルコース</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="border-l-2 border-amber-500 pl-4 md:pl-6 space-y-4">
              <div className="flex items-center gap-2">
                <span className="bg-amber-600 text-white text-xs font-bold px-2.5 py-1 rounded">1日目</span>
                <h3 className="font-bold text-stone-900 text-base md:text-lg">到着〜チェックインと名湯巡り</h3>
              </div>
              <ul className="text-xs md:text-sm text-stone-600 space-y-2 leading-relaxed">
                <li>・<strong className="text-stone-800">14:00〜</strong> 修善寺駅よりアクセス。伊豆箱根鉄道線 修善寺駅よりバスまたはタクシーで10分／東名・新東名高速 沼津ICより伊豆縦貫道経由45分。</li>
                <li>・<strong className="text-stone-800">15:30〜</strong> 「修善寺温泉 国の登録文化財の宿 新井旅館」にチェックイン。ミシュランで二つ星の竹林の小径まで徒歩2分、修善寺温泉の中心で観光に便利ですが魅力の一軒。客室で荷物をほどいて穏やかな午後のひとときを。</li>
                <li>・<strong className="text-stone-800">17:00〜</strong> 「修善寺温泉 国の登録文化財の宿 新井旅館」の自慢の湯処へ。温かな湯気と落ち着いた雰囲気に癒やされながら、夕食前の贅沢なひとときを過ごす。</li>
                <li>・<strong className="text-stone-800">19:00〜</strong> 「修善寺温泉 国の登録文化財の宿 新井旅館」でいただく旬の夕食。地場産の味覚を取り入れたおもてなし料理を五感でじっくり味わう贅沢なひととき。</li>
              </ul>
            </div>
            <div className="border-l-2 border-teal-500 pl-4 md:pl-6 space-y-4">
              <div className="flex items-center gap-2">
                <span className="bg-teal-600 text-white text-xs font-bold px-2.5 py-1 rounded">2日目</span>
                <h3 className="font-bold text-stone-900 text-base md:text-lg">爽快な朝湯〜周辺散策と帰路へ</h3>
              </div>
              <ul className="text-xs md:text-sm text-stone-600 space-y-2 leading-relaxed">
                <li>・<strong className="text-stone-800">07:00〜</strong> 朝の光が差し込む「修善寺温泉 国の登録文化財の宿 新井旅館」の湯船へ。清々しい空気の中で手足を伸ばし、心地よい目覚めを迎える。</li>
                <li>・<strong className="text-stone-800">08:00〜</strong> 「修善寺温泉 国の登録文化財の宿 新井旅館」こだわりの朝食を堪能。炊きたてのごはんや身体に優しい料理で、一日のエネルギーをチャージ。</li>
                <li>・<strong className="text-stone-800">10:00〜</strong> チェックアウト後は「修善寺温泉 国の登録文化財の宿 新井旅館」周辺の観光スポットや地元の名産店に立ち寄り、ご当地のお土産を選んで帰路へ。</li>
              </ul>
            </div>
          </div>
        </section>

        {/* FAQ Section */}
        <section className="bg-stone-50 rounded-2xl p-6 md:p-10 border border-stone-200/80 mb-10">
          <div className="flex items-center gap-3 mb-6">
            <div className="w-2.5 h-8 bg-amber-500 rounded-full" />
            <h2 className="text-2xl md:text-3xl font-bold text-stone-900">よくある質問（FAQ）と修善寺温泉 国の登録文化財の宿 新井旅館の滞在ポイント</h2>
          </div>
          <div className="space-y-4">
            <details className="bg-white p-4 md:p-6 rounded-xl border border-stone-200/60 group">
              <summary className="font-bold text-stone-900 cursor-pointer flex items-center justify-between text-sm md:text-base">
                <span>Q. 「修善寺温泉 国の登録文化財の宿 新井旅館」へのアクセスや移動方法について</span>
                <span className="text-amber-500 font-bold group-open:rotate-180 transition-transform">▼</span>
              </summary>
              <p className="mt-3 text-xs md:text-sm text-stone-600 leading-relaxed">
                A. 「修善寺温泉 国の登録文化財の宿 新井旅館」へは、伊豆箱根鉄道線 修善寺駅よりバスまたはタクシーで10分／東名・新東名高速 沼津ICより伊豆縦貫道経由45分。最寄りの修善寺駅からの経路案内も充実しています。
              </p>
            </details>
            <details className="bg-white p-4 md:p-6 rounded-xl border border-stone-200/60 group">
              <summary className="font-bold text-stone-900 cursor-pointer flex items-center justify-between text-sm md:text-base">
                <span>Q. 「修善寺温泉 国の登録文化財の宿 新井旅館」の魅力や予約時のポイントは？</span>
                <span className="text-amber-500 font-bold group-open:rotate-180 transition-transform">▼</span>
              </summary>
              <p className="mt-3 text-xs md:text-sm text-stone-600 leading-relaxed">
                A. 「修善寺温泉 国の登録文化財の宿 新井旅館」は『ミシュランで二つ星の竹林の小径まで徒歩2分、修善寺温泉の中心で観光に便利です。』という点が旅行者から高く支持されています。連休や人気シーズンは予約が集中しやすいため、空室状況はお早めのチェックが安心です。
              </p>
            </details>
            <details className="bg-white p-4 md:p-6 rounded-xl border border-stone-200/60 group">
              <summary className="font-bold text-stone-900 cursor-pointer flex items-center justify-between text-sm md:text-base">
                <span>Q. プラン選びや宿の比較で意識すべき点は？</span>
                <span className="text-amber-500 font-bold group-open:rotate-180 transition-transform">▼</span>
              </summary>
              <p className="mt-3 text-xs md:text-sm text-stone-600 leading-relaxed">
                A. 「修善寺温泉 国の登録文化財の宿 新井旅館」と「修善寺温泉 瑞の里 〇久旅館」はそれぞれ立地や施設設備に独自の魅力があります。湯巡り重視か、料理やお部屋の寛ぎ重視かなど、今回の旅の目的に合わせてお選びください。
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
            <a href="/winter-shizuoka-shimoda-onsen-kinmedai-ocean-view-stay/" className="block p-4 rounded-xl bg-stone-50 hover:bg-amber-50 border border-stone-200 transition group">
              <span className="text-[10px] font-bold text-amber-700 block mb-1">関連特集ガイド</span>
              <span className="text-xs font-bold text-stone-800 group-hover:text-amber-800 leading-relaxed">【11・12月静岡・下田南伊豆温泉郷の初冬海絶景と極上地金目鯛】水揚げ日本一の金目鯛姿煮＆伊勢海老会席を満喫する絶景宿5選</span>
            </a>
            <a href="/autumn-budget-shizuoka-hamamatsu-hamanako-unagi-hotels-stay/" className="block p-4 rounded-xl bg-stone-50 hover:bg-amber-50 border border-stone-200 transition group">
              <span className="text-[10px] font-bold text-amber-700 block mb-1">関連特集ガイド</span>
              <span className="text-xs font-bold text-stone-800 group-hover:text-amber-800 leading-relaxed">浜松・浜名湖：秋の旬うなぎと湖畔の絶景夕陽！格安・高コスパホテル5選</span>
            </a>
            <a href="/autumn-shizuoka-sumatakyo-yume-no-tsuribashi-hotels-stay/" className="block p-4 rounded-xl bg-stone-50 hover:bg-amber-50 border border-stone-200 transition group">
              <span className="text-[10px] font-bold text-amber-700 block mb-1">関連特集ガイド</span>
              <span className="text-xs font-bold text-stone-800 group-hover:text-amber-800 leading-relaxed">秋の寸又峡：夢の吊橋のエメラルド湖水と鮮烈な紅葉！美女づくりの湯を満喫するおすすめ秘境宿5選「2026最新」</span>
            </a>
            <a href="/furusato-tax-sumatakyo-yumenotsuribashi-autumn-stay/" className="block p-4 rounded-xl bg-stone-50 hover:bg-amber-50 border border-stone-200 transition group">
              <span className="text-[10px] font-bold text-amber-700 block mb-1">関連特集ガイド</span>
              <span className="text-xs font-bold text-stone-800 group-hover:text-amber-800 leading-relaxed">寸又峡・夢の吊橋のエメラルド湖面紅葉＆美女づくりの湯！秘境寸又峡温泉×ふるさと納税厳選ガイド静岡</span>
            </a>
          </div>
          <div className="pt-6 border-t border-stone-100">
            <h3 className="text-xs font-bold text-stone-400 uppercase tracking-wider mb-3">人気の都道府県から宿を探す</h3>
            <div className="flex flex-wrap gap-2">
              <Link
                href="/prefectures/nagasaki/"
                className="text-xs px-3 py-1.5 rounded-lg bg-stone-100 hover:bg-amber-500 hover:text-white text-stone-700 transition font-medium"
              >
                長崎県の宿・温泉
              </Link>
              <Link
                href="/prefectures/ehime/"
                className="text-xs px-3 py-1.5 rounded-lg bg-stone-100 hover:bg-amber-500 hover:text-white text-stone-700 transition font-medium"
              >
                愛媛県の宿・温泉
              </Link>
              <Link
                href="/prefectures/hyogo/"
                className="text-xs px-3 py-1.5 rounded-lg bg-stone-100 hover:bg-amber-500 hover:text-white text-stone-700 transition font-medium"
              >
                兵庫県の宿・温泉
              </Link>
              <Link
                href="/prefectures/shiga/"
                className="text-xs px-3 py-1.5 rounded-lg bg-stone-100 hover:bg-amber-500 hover:text-white text-stone-700 transition font-medium"
              >
                滋賀県の宿・温泉
              </Link>
            </div>
          
      <div className="max-w-5xl mx-auto px-4 sm:px-6 my-8">
        <ShareButtons title={"伊豆修善寺温泉の竹林の小径紅葉＆桂川の朱塗りの橋！文化財名旅館×ふるさと納税厳選ガイド静岡"} url={"https://croud-travel.pages.dev/furusato-tax-shuzenji-autumn-leaves-bamboo-stay/"} />
      </div>
      <HubRelatedPosts currentSlug="furusato-tax-shuzenji-autumn-leaves-bamboo-stay" />
</div>
        </section>

      </main>
  );
}
