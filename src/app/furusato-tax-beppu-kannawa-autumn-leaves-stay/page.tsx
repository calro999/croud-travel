import ShareButtons from "@/app/components/ShareButtons";
import HubRelatedPosts from "@/app/components/HubRelatedPosts";
import { Metadata } from 'next';
import Link from 'next/link';

export const metadata: Metadata = {
  title: '【12/31締切】別府鉄輪温泉・冬の地獄蒸しと湯煙展望露天！別府市ふるさと納税宿泊クーポン',
  description: '日本一の湧出量を誇る別府温泉郷・鉄輪温泉！名物「地獄蒸し料理」と湯けむり立ちのぼる風情ある温泉街。大分県別府市のふるさと納税で寄付額の最大30%分の宿泊クーポンを獲得。有効期限3年・実質2,000円負担で予約する別府温泉旅。',
  keywords: ["湯けむり立ち上る別府鉄輪温泉", "2026年末・冬休み対応", "大分", "温泉宿", "宿泊予約", "楽天トラベル", "国内旅行"],
  alternates: {
    canonical: "https://croud-travel.pages.dev/furusato-tax-beppu-kannawa-autumn-leaves-stay/"
  },
  openGraph: {
    title: '【12/31締切】別府鉄輪温泉・冬の地獄蒸しと湯煙展望露天！別府市ふるさと納税宿泊クーポン',
    description: '日本一の湧出量を誇る別府温泉郷・鉄輪温泉！名物「地獄蒸し料理」と湯けむり立ちのぼる風情ある温泉街。大分県別府市のふるさと納税で寄付額の最大30%分の宿泊クーポンを獲得。有効期限3年・実質2,000円負担で予約する別府温泉旅。',
    url: 'https://croud-travel.pages.dev/furusato-tax-beppu-kannawa-autumn-leaves-stay/',
    siteName: '旅宿クラウド',
    locale: 'ja_JP',
    type: 'article',
  }
};

export default function FeatureArticlePage() {

  const jsonLdArticle = {
    "@context": "https://schema.org",
    "@type": "Article",
    "headline": "湯けむり立ち上る別府鉄輪温泉＆別府ロープウェイ鶴見岳紅葉！地獄蒸し名宿×ふるさと納税完全ガイド【2026年末駆け込み・冬旅】大分",
    "description": "10月中旬〜11月中旬に鶴見岳の紅葉と湯けむりが織りなす「別府鉄輪（かんなわ）温泉」。標高1,375mから別府湾を見下ろす別府ロープウェイの紅葉パノラマ、高温の温泉蒸気で蒸し上げる名物「地獄蒸し料理」、名宿「旅館 みゆき屋」「日本旅館 器」「かんなわ荘」で豊後牛や関アジ・関サバを堪能。ふるさと納税（控除上限内なら自己負担実質2,000円で最大30%寄付額の最大30%分のクーポン）。",
    "url": "https://croud-travel.pages.dev/furusato-tax-beppu-kannawa-autumn-leaves-stay/",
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
      { "@type": "ListItem", "position": 2, "name": "湯けむり立ち上る別府鉄輪温泉＆別府ロープウェイ鶴見岳紅葉！地獄蒸し名宿×ふるさと納税完全ガイド【2026年末駆け込み・冬旅】大分", "item": "https://croud-travel.pages.dev/furusato-tax-beppu-kannawa-autumn-leaves-stay/" }
    ]
  };

  return (
    <main className="min-h-screen bg-stone-100/60 text-stone-900 pb-20">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify({"@context":"https://schema.org","@type":"FAQPage","mainEntity":[{"@type": "Question", "name": "Q. 「別府鉄輪温泉 旅館 みゆき屋」へのアクセスや移動方法について", "acceptedAnswer": {"@type": "Answer", "text": "A. 「別府鉄輪温泉 旅館 みゆき屋」へは、別府駅よりタクシーで約１５分／別府ＩＣから約７分※ナビは正確でない場合があります。最寄りの別府（大分）駅からの経路案内も充実しています。"}}, {"@type": "Question", "name": "Q. 「別府鉄輪温泉 旅館 みゆき屋」の魅力や予約時のポイントは？", "acceptedAnswer": {"@type": "Answer", "text": "A. 「別府鉄輪温泉 旅館 みゆき屋」は『名物！蒸し湯も人気♪レトロな空間と心温まるおもてなしが自慢！ 館内の設えを確かめながら、これからの滞在に備えてゆっくり休息する。』という点が旅行者から高く支持されています。連休や人気シーズンは予約が集中しやすいため、空室状況はお早めのチェックが安心です。"}}, {"@type": "Question", "name": "Q. プラン選びや宿の比較で意識すべき点は？", "acceptedAnswer": {"@type": "Answer", "text": "A. 「別府鉄輪温泉 旅館 みゆき屋」と「日本旅館 器 別府鉄輪」はそれぞれ立地や施設設備に独自の魅力があります。湯巡り重視か、料理やお部屋の寛ぎ重視かなど、今回の旅の目的に合わせてお選びください。"}}]}) }}
      />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLdArticle) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLdBreadcrumb) }} />
      {/* パンくずナビ */}
      <nav aria-label="Breadcrumb" className="max-w-5xl mx-auto px-4 sm:px-6 pt-6 pb-2 text-xs text-stone-500 flex items-center gap-2 flex-wrap">
        <Link href="/" className="hover:text-stone-800 underline">ホーム</Link>
        <span>&gt;</span>
        <Link href="/features/" className="hover:text-stone-800 underline">特集一覧</Link>
        <span>&gt;</span>
        <span className="text-stone-800 font-bold">大分・別府鉄輪温泉 湯けむり展望＆名物地獄蒸し温泉宿特集</span>
      </nav>

      {/* ヒーローセクション */}
      <header className="max-w-5xl mx-auto px-4 sm:px-6 pt-4 pb-10">
        <div className="bg-gradient-to-br from-stone-900 via-amber-950 to-stone-900 text-white rounded-3xl p-8 md:p-12 shadow-xl border border-amber-900/40 relative overflow-hidden">
          <div className="relative z-10 space-y-4">
            <span className="inline-block bg-amber-500/20 text-amber-300 text-xs md:text-sm font-bold px-3.5 py-1.5 rounded-full border border-amber-400/30">
              大分・別府鉄輪温泉＆鶴見岳紅葉特集
            </span>
            <h1 className="text-2xl md:text-4xl font-extrabold text-slate-900 tracking-tight leading-tight mb-4">【12/31締切】別府鉄輪温泉・冬の地獄蒸しと湯煙展望露天！別府市ふるさと納税宿泊クーポン</h1>
        <div className="my-2 flex items-center justify-center gap-2">
          <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded text-[11px] font-bold bg-stone-800 text-amber-400 border border-amber-500/30">
            <span>PR</span>
            <span>※本記事にはプロモーション（広告）が含まれています。</span>
          </span>
          <span className="text-xs text-stone-400 ml-2">最終更新日: 2026年11月30日</span>
        </div>
            <p className="text-stone-300 text-sm md:text-base max-w-3xl leading-relaxed">
              10月中旬〜11月中旬に鶴見岳の紅葉と湯けむりが織りなす「別府鉄輪（かんなわ）温泉」。標高1,375mから別府湾を見下ろす別府ロープウェイの紅葉パノラマ、高温の温泉蒸気で蒸し上げる名物「地獄蒸し料理」、名宿「旅館 みゆき屋」「日本旅館 器」「かんなわ荘」で豊後牛や関アジ・関サバを堪能。ふるさと納税（控除上限内なら自己負担実質2,000円で最大30%寄付額の最大30%分のクーポン）。
            </p>
            <div className="pt-2 flex flex-wrap items-center gap-4 text-xs md:text-sm text-amber-200/90 font-medium">
              <span className="flex items-center gap-1.5">
                <span>🗓️</span> 10月中旬〜11月中旬（鶴見岳紅葉ロープウェイ運行期）
              </span>
              <span className="flex items-center gap-1.5">
                <span>🎫</span> 楽天ふるさと納税トラベルクーポン対象
              </span>
              <span className="flex items-center gap-1.5">
                <span>💰</span> 寄付額の最大30%寄付額の最大30%分のクーポン（実質2,000円）
              </span>
            </div>
          </div>
        </div>
      </header>

        {/* 📍 同一エリア代表記事への案内リンク */}
        <div className="my-4 p-3 bg-teal-50 border border-teal-200 rounded-xl text-xs text-teal-950 flex items-center justify-between gap-2">
          <span>📍 <strong>別府温泉</strong>の総合ガイド・人気宿比較はこちら:</span>
          <Link href="/furusato-tax-beppu-onsen-jigoku-meguri-stay/" className="font-bold underline text-teal-800 hover:text-teal-950 whitespace-nowrap">
            別府温泉代表特集を見る →
          </Link>
        </div>
        
      <div className="max-w-5xl mx-auto px-4 sm:px-6 my-6">
        <ShareButtons title={"湯けむり立ち上る別府鉄輪温泉＆別府ロープウェイ鶴見岳紅葉！地獄蒸し名宿×ふるさと納税厳選ガイド大分"} url={"https://croud-travel.pages.dev/furusato-tax-beppu-kannawa-autumn-leaves-stay/"} />
      </div>

      {/* イントロダクション */}
      <section className="max-w-5xl mx-auto px-4 sm:px-6 mb-12">
        <div className="bg-white rounded-3xl p-6 md:p-10 border border-stone-200/80 shadow-sm space-y-6">
          <div className="border-l-4 border-amber-600 pl-4">
            <h2 className="text-xl md:text-2xl font-bold font-serif text-stone-900">重要文化的景観の湯けむりと鶴見岳の白銀冬景色！名湯別府八湯の中心・鉄輪</h2>
          </div>
          <p className="text-stone-700 text-sm md:text-base leading-relaxed">
            日本一の湧出量と源泉数を誇る温泉天国・別府。その中でも最も温泉情緒が色濃く残るのが、街のあちこちから白煙が立ち上る「鉄輪（かんなわ）温泉」です。秋のハイライトは、別府ロープウェイで登る「鶴見岳」。山頂から山麓へと駆け下りる紅葉グラデーションと、眼下に広がる別府湾・由布岳の360度大パノラマは圧巻です。観光後は、石畳の路地から立ち上る湯けむりを眺めながら、約100度の温泉蒸気釜で素材の旨味を凝縮させた名物「地獄蒸し料理」や豊後牛を、ふるさと納税トラベルクーポンでお得に心ゆくまで満喫しましょう。
          </p>

          <div className="grid md:grid-cols-3 gap-4 pt-2">
            
            <div className="bg-white rounded-2xl p-6 border border-stone-200 shadow-sm space-y-2">
              <h3 className="font-bold text-stone-900 text-lg flex items-center gap-2"><span className="w-7 h-7 rounded-full bg-amber-100 text-amber-800 text-sm font-bold flex items-center justify-center">1</span>
                別府ロープウェイで行く鶴見岳の白銀冬景色パノラマ</h3>
              <p className="text-stone-700 text-sm leading-relaxed pl-9">
                標高1,375mの山頂まで約10分の空中散歩。秋にはナナカマドやモミジが山肌を赤く染め、天気が良ければ遠く四国まで見渡せる絶景が広がります。
              </p>
            </div>
  

            <div className="bg-white rounded-2xl p-6 border border-stone-200 shadow-sm space-y-2">
              <h3 className="font-bold text-stone-900 text-lg flex items-center gap-2"><span className="w-7 h-7 rounded-full bg-amber-100 text-amber-800 text-sm font-bold flex items-center justify-center">2</span>
                江戸時代から続く伝統の調理法「地獄蒸し料理」体験</h3>
              <p className="text-stone-700 text-sm leading-relaxed pl-9">
                高温の温泉噴気で一気に蒸し上げる地獄蒸し。余分な脂が落ち、温泉の塩分とミネラルが素材本来の甘みと旨味を極限まで引き出します。
              </p>
            </div>
  

            <div className="bg-white rounded-2xl p-6 border border-stone-200 shadow-sm space-y-2">
              <h3 className="font-bold text-stone-900 text-lg flex items-center gap-2"><span className="w-7 h-7 rounded-full bg-amber-100 text-amber-800 text-sm font-bold flex items-center justify-center">3</span>
                大分ブランド「豊後牛（おおいた和牛）」＆関アジ・関サバ</h3>
              <p className="text-stone-700 text-sm leading-relaxed pl-9">
                きめ細かな霜降りととろける旨味の「おおいた和牛」、豊後水道の激流で育った身の引き締まった高級魚「関アジ」「関サバ」の姿造りを贅沢に堪能できます。
              </p>
            </div>
  
          </div>
        </div>
      </section>

      {/* 厳選ホテル一覧 */}
      <section className="max-w-5xl mx-auto px-4 sm:px-6 mb-12">
        <div className="space-y-8">
          <div className="text-center space-y-2">
            <span className="text-amber-800 text-xs md:text-sm font-bold tracking-wider uppercase">Recommended Ryokan & Hotels</span>
            <h2 className="text-2xl md:text-3xl font-extrabold font-serif text-stone-900">ふるさと納税トラベルクーポンで泊まりたい厳選宿3選</h2>
            <p className="text-stone-500 text-xs md:text-sm max-w-2xl mx-auto">楽天トラベルで高評価を獲得し、ふるさと納税クーポンが使える注目の名宿を徹底紹介。
            </p>
          </div>

          <div className="space-y-8">
            
            <div key="kannawa_miyukiso" className="bg-white rounded-3xl border border-stone-200/90 shadow-md overflow-hidden hover:shadow-xl transition duration-300">
              <div className="bg-gradient-to-r from-amber-700 to-amber-900 text-amber-50 px-6 py-3 text-xs md:text-sm font-bold flex justify-between items-center">
                <span>民芸調の温もりと絶品の手作り地獄蒸し会席！源泉掛け流し露天風呂と心のこもったおもてなし</span>
                <span className="bg-amber-500/30 text-amber-200 text-xs px-2.5 py-0.5 rounded-full border border-amber-400/40">厳選名宿 第1選</span>
              </div>
              <div className="p-6 md:p-8 space-y-6">
                <div>
                  <div className="flex flex-wrap items-center gap-3 mb-2">
                    <span className="bg-amber-100 text-amber-900 text-xs font-bold px-2.5 py-1 rounded-md">
                      ふるさと納税トラベルクーポン対象
                    </span>
                    <span className="text-amber-800 font-bold text-sm">
                      ★ 4.75 <span className="text-stone-400 text-xs">(192件)</span>
                    </span>
                  </div>
                  <h3 className="text-xl md:text-2xl font-bold font-serif text-stone-900">別府鉄輪温泉　旅館　みゆき屋</h3>
                  <p className="text-xs md:text-sm text-stone-500 mt-1">
                    📍 大分県別府市鉄輪東6組 ｜ 別府駅よりタクシーで約１５分／別府ＩＣから約７分※ナビは正確でない場合があります。お電話でお尋ねください。
                  </p>
                </div>

                <div className="flex flex-col gap-5 items-center">
                  <div className="md:col-span-6">
                    <div className="relative aspect-video rounded-2xl overflow-hidden shadow-inner bg-stone-100 group">
                      <img
                        src="https://img.travel.rakuten.co.jp/share/HOTEL/30969/30969.jpg"
                        alt="別府鉄輪温泉　旅館　みゆき屋"
                        className="w-full h-full object-cover group-hover:scale-105 transition duration-500"
                        loading="eager" fetchPriority="high"
                      />
                    </div>
                  </div>
                  <div className="md:col-span-6 space-y-4">
                    <p className="text-stone-700 text-sm md:text-base leading-relaxed">
                      名物！蒸し湯も人気♪レトロな空間と心温まるおもてなしが自慢！
                    </p>
                    <div className="bg-stone-50 rounded-xl p-4 border border-stone-200/60 text-xs space-y-1.5 text-stone-600">
                      <div><strong className="text-stone-800">♨️ 特徴・魅力：</strong> 名物！蒸し湯も人気♪レトロな空間と心温まるおもてなしが自慢！</div>
                      <div><strong className="text-stone-800">🚗 アクセス：</strong> 別府駅よりタクシーで約１５分／別府ＩＣから約７分※ナビは正確でない場合があります。お電話でお尋ねください。</div>
                      <div><strong className="text-stone-800">💰 料金目安：</strong> <span className="text-amber-900 font-bold text-sm">1名あたり 7,700円〜</span>（※クーポン利用で実質2,000円）</div>
                    </div>
                  </div>
                </div>

                <div className="pt-2 flex flex-col sm:flex-row gap-3">
                  <a
                    href="https://hb.afl.rakuten.co.jp/hgc/54d2a438.4bc4abc2.54d2a439.aa1be583/?pc=https%3A%2F%2Ftravel.rakuten.co.jp%2FHOTEL%2F30969%2F30969.html"
                    target="_blank"
                    rel="sponsored noopener noreferrer"
                    className="flex-1 bg-gradient-to-r from-amber-600 to-amber-700 hover:from-amber-700 hover:to-amber-800 text-white font-bold py-3.5 px-6 rounded-2xl shadow-md text-center transition flex items-center justify-center gap-2 text-sm"
                  >
                    <span>🏨 楽天トラベルで空室・宿泊プランを見る</span>
                    <span>→</span>
                  </a>
                  <a
                    href="https://hb.afl.rakuten.co.jp/hgc/54d2a438.4bc4abc2.54d2a439.aa1be583/?pc=https%3A%2F%2Fevent.travel.rakuten.co.jp%2Ffurusato%2F"
                    target="_blank"
                    rel="sponsored noopener noreferrer"
                    className="sm:w-auto bg-stone-100 hover:bg-stone-200 text-stone-800 font-bold py-3.5 px-6 rounded-2xl border border-stone-300 text-center transition text-sm flex items-center justify-center gap-1.5"
                  >
                    <span>🎫 自治体クーポン獲得</span>
                  </a>
                </div>
              </div>
            </div>
    

            <div key="kannawa_utsuwa" className="bg-white rounded-3xl border border-stone-200/90 shadow-md overflow-hidden hover:shadow-xl transition duration-300">
              <div className="bg-gradient-to-r from-amber-700 to-amber-900 text-amber-50 px-6 py-3 text-xs md:text-sm font-bold flex justify-between items-center">
                <span>日本伝統の器と現代アートが調和する隠れ家温泉旅館！旬の大分食材を美しく盛り付けた懐石</span>
                <span className="bg-amber-500/30 text-amber-200 text-xs px-2.5 py-0.5 rounded-full border border-amber-400/40">厳選名宿 第2選</span>
              </div>
              <div className="p-6 md:p-8 space-y-6">
                <div>
                  <div className="flex flex-wrap items-center gap-3 mb-2">
                    <span className="bg-amber-100 text-amber-900 text-xs font-bold px-2.5 py-1 rounded-md">
                      ふるさと納税トラベルクーポン対象
                    </span>
                    <span className="text-amber-800 font-bold text-sm">
                      ★ 4.60 <span className="text-stone-400 text-xs">(329件)</span>
                    </span>
                  </div>
                  <h3 className="text-xl md:text-2xl font-bold font-serif text-stone-900">日本旅館　器　別府鉄輪</h3>
                  <p className="text-xs md:text-sm text-stone-500 mt-1">
                    📍 大分県別府市鉄輪東4組-2 ｜ 鉄輪バスターミナルより徒歩5分・別府ICより車で10分・別府駅より車で15分・大分空港より車で50分
                  </p>
                </div>

                <div className="flex flex-col gap-5 items-center">
                  <div className="md:col-span-6">
                    <div className="relative aspect-video rounded-2xl overflow-hidden shadow-inner bg-stone-100 group">
                      <img
                        src="https://img.travel.rakuten.co.jp/share/HOTEL/166919/166919.jpg"
                        alt="日本旅館　器　別府鉄輪"
                        className="w-full h-full object-cover group-hover:scale-105 transition duration-500"
                        loading="lazy"
                      />
                    </div>
                  </div>
                  <div className="md:col-span-6 space-y-4">
                    <p className="text-stone-700 text-sm md:text-base leading-relaxed">
                      本館は総檜造り貸切露天風呂や無料生ビールなど本館限定特典が充実　離れは全室露天風呂・内湯付き
                    </p>
                    <div className="bg-stone-50 rounded-xl p-4 border border-stone-200/60 text-xs space-y-1.5 text-stone-600">
                      <div><strong className="text-stone-800">♨️ 特徴・魅力：</strong> 本館は総檜造り貸切露天風呂や無料生ビールなど本館限定特典が充実 離れは全室露天風呂・内湯付き</div>
                      <div><strong className="text-stone-800">🚗 アクセス：</strong> 鉄輪バスターミナルより徒歩5分・別府ICより車で10分・別府駅より車で15分・大分空港より車で50分</div>
                      <div><strong className="text-stone-800">💰 料金目安：</strong> <span className="text-amber-900 font-bold text-sm">1名あたり 9,053円〜</span>（※クーポン利用で実質2,000円）</div>
                    </div>
                  </div>
                </div>

                <div className="pt-2 flex flex-col sm:flex-row gap-3">
                  <a
                    href="https://hb.afl.rakuten.co.jp/hgc/54d2a438.4bc4abc2.54d2a439.aa1be583/?pc=https%3A%2F%2Ftravel.rakuten.co.jp%2FHOTEL%2F166919%2F166919.html"
                    target="_blank"
                    rel="sponsored noopener noreferrer"
                    className="flex-1 bg-gradient-to-r from-amber-600 to-amber-700 hover:from-amber-700 hover:to-amber-800 text-white font-bold py-3.5 px-6 rounded-2xl shadow-md text-center transition flex items-center justify-center gap-2 text-sm"
                  >
                    <span>🏨 楽天トラベルで空室・宿泊プランを見る</span>
                    <span>→</span>
                  </a>
                  <a
                    href="https://hb.afl.rakuten.co.jp/hgc/54d2a438.4bc4abc2.54d2a439.aa1be583/?pc=https%3A%2F%2Fevent.travel.rakuten.co.jp%2Ffurusato%2F"
                    target="_blank"
                    rel="sponsored noopener noreferrer"
                    className="sm:w-auto bg-stone-100 hover:bg-stone-200 text-stone-800 font-bold py-3.5 px-6 rounded-2xl border border-stone-300 text-center transition text-sm flex items-center justify-center gap-1.5"
                  >
                    <span>🎫 自治体クーポン獲得</span>
                  </a>
                </div>
              </div>
            </div>
    

            <div key="kannawa_kannawaso" className="bg-white rounded-3xl border border-stone-200/90 shadow-md overflow-hidden hover:shadow-xl transition duration-300">
              <div className="bg-gradient-to-r from-amber-700 to-amber-900 text-amber-50 px-6 py-3 text-xs md:text-sm font-bold flex justify-between items-center">
                <span>源泉100%掛け流しの美肌湯とアットホームな滞在！地獄蒸しと豊後牛をリーズナブルに満喫</span>
                <span className="bg-amber-500/30 text-amber-200 text-xs px-2.5 py-0.5 rounded-full border border-amber-400/40">厳選名宿 第3選</span>
              </div>
              <div className="p-6 md:p-8 space-y-6">
                <div>
                  <div className="flex flex-wrap items-center gap-3 mb-2">
                    <span className="bg-amber-100 text-amber-900 text-xs font-bold px-2.5 py-1 rounded-md">
                      ふるさと納税トラベルクーポン対象
                    </span>
                    <span className="text-amber-800 font-bold text-sm">
                      ★ 4.38 <span className="text-stone-400 text-xs">(191件)</span>
                    </span>
                  </div>
                  <h3 className="text-xl md:text-2xl font-bold font-serif text-stone-900">別府鉄輪温泉　かんなわ荘</h3>
                  <p className="text-xs md:text-sm text-stone-500 mt-1">
                    📍 大分県別府市井田2組 ｜ JR別府駅から車で13分、亀の井バス停から徒歩5分、大分交通バス停から徒歩1分
                  </p>
                </div>

                <div className="flex flex-col gap-5 items-center">
                  <div className="md:col-span-6">
                    <div className="relative aspect-video rounded-2xl overflow-hidden shadow-inner bg-stone-100 group">
                      <img
                        src="https://img.travel.rakuten.co.jp/share/HOTEL/137784/137784.jpg"
                        alt="別府鉄輪温泉　かんなわ荘"
                        className="w-full h-full object-cover group-hover:scale-105 transition duration-500"
                        loading="lazy"
                      />
                    </div>
                  </div>
                  <div className="md:col-span-6 space-y-4">
                    <p className="text-stone-700 text-sm md:text-base leading-relaxed">
                      【貸切湯無料】鉄輪散策に抜群の立地！掛け流しの温泉と手作り料理で心も身体もほっこり♪
                    </p>
                    <div className="bg-stone-50 rounded-xl p-4 border border-stone-200/60 text-xs space-y-1.5 text-stone-600">
                      <div><strong className="text-stone-800">♨️ 特徴・魅力：</strong> 【貸切湯無料】鉄輪散策に抜群の立地！掛け流しの温泉と手作り料理で心も身体もほっこり♪</div>
                      <div><strong className="text-stone-800">🚗 アクセス：</strong> JR別府駅から車で13分、亀の井バス停から徒歩5分、大分交通バス停から徒歩1分</div>
                      <div><strong className="text-stone-800">💰 料金目安：</strong> <span className="text-amber-900 font-bold text-sm">1名あたり 6,300円〜</span>（※クーポン利用で実質2,000円）</div>
                    </div>
                  </div>
                </div>

                <div className="pt-2 flex flex-col sm:flex-row gap-3">
                  <a
                    href="https://hb.afl.rakuten.co.jp/hgc/54d2a438.4bc4abc2.54d2a439.aa1be583/?pc=https%3A%2F%2Ftravel.rakuten.co.jp%2FHOTEL%2F137784%2F137784.html"
                    target="_blank"
                    rel="sponsored noopener noreferrer"
                    className="flex-1 bg-gradient-to-r from-amber-600 to-amber-700 hover:from-amber-700 hover:to-amber-800 text-white font-bold py-3.5 px-6 rounded-2xl shadow-md text-center transition flex items-center justify-center gap-2 text-sm"
                  >
                    <span>🏨 楽天トラベルで空室・宿泊プランを見る</span>
                    <span>→</span>
                  </a>
                  <a
                    href="https://hb.afl.rakuten.co.jp/hgc/54d2a438.4bc4abc2.54d2a439.aa1be583/?pc=https%3A%2F%2Fevent.travel.rakuten.co.jp%2Ffurusato%2F"
                    target="_blank"
                    rel="sponsored noopener noreferrer"
                    className="sm:w-auto bg-stone-100 hover:bg-stone-200 text-stone-800 font-bold py-3.5 px-6 rounded-2xl border border-stone-300 text-center transition text-sm flex items-center justify-center gap-1.5"
                  >
                    <span>🎫 自治体クーポン獲得</span>
                  </a>
                </div>
              </div>
            </div>
    
          </div>
        </div>
      </section>

      {/* ふるさと納税クーポンの活用手順 */}
      <section className="max-w-5xl mx-auto px-4 sm:px-6 mb-12">
        <div className="bg-gradient-to-br from-amber-50 to-stone-50 rounded-3xl p-6 md:p-10 border border-amber-200/70 shadow-sm space-y-6">
          <div className="text-center space-y-2">
            <span className="text-amber-800 text-xs font-bold tracking-wider uppercase">How to use</span>
            <h2 className="text-xl md:text-2xl font-bold font-serif text-stone-900">楽天ふるさと納税トラベルクーポンの簡単3ステップ</h2>
          </div>

          <div className="grid sm:grid-cols-3 gap-6 pt-4">
            <div className="bg-white rounded-2xl p-6 border border-stone-200/80 shadow-sm text-center space-y-3">
              <div className="w-10 h-10 mx-auto rounded-full bg-amber-600 text-white font-bold text-lg flex items-center justify-center shadow">1</div>
              <h3 className="font-bold text-stone-900 text-base">寄付してクーポン獲得</h3>
              <p className="text-stone-600 text-xs leading-relaxed">対象自治体へ寄付を申し込むと、寄付額の最大30%相当の楽天トラベルクーポンが即時または数日でマイクーポンに付与されます。
              </p>
            </div>

            <div className="bg-white rounded-2xl p-6 border border-stone-200/80 shadow-sm text-center space-y-3">
              <div className="w-10 h-10 mx-auto rounded-full bg-amber-600 text-white font-bold text-lg flex items-center justify-center shadow">2</div>
              <h3 className="font-bold text-stone-900 text-base">対象宿を予約</h3>
              <p className="text-stone-600 text-xs leading-relaxed">楽天トラベルで希望の宿・宿泊プランを選択。予約画面で取得したふるさと納税クーポンを適用して割引を受けます。
              </p>
            </div>

            <div className="bg-white rounded-2xl p-6 border border-stone-200/80 shadow-sm text-center space-y-3">
              <div className="w-10 h-10 mx-auto rounded-full bg-amber-600 text-white font-bold text-lg flex items-center justify-center shadow">3</div>
              <h3 className="font-bold text-stone-900 text-base">実質2,000円で贅沢旅行</h3>
              <p className="text-stone-600 text-xs leading-relaxed">自己負担額は年間2,000円のみ（上限額内）。翌年の住民税控除や所得税還付を受けながら、最高の秋旅をお楽しみいただけます。
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* フッター誘導 */}
      <footer className="max-w-5xl mx-auto px-4 sm:px-6 text-center space-y-4">
        <Link
          href="/features/"
          className="inline-flex items-center gap-2 bg-stone-800 hover:bg-stone-900 text-white font-bold py-3 px-8 rounded-full shadow transition text-sm"
        >
          <span>← 特集記事一覧に戻る</span>
        </Link>
      </footer>
        <section className="bg-white rounded-2xl p-6 md:p-10 shadow-sm border border-stone-200/80 mb-10">
          <div className="flex items-center gap-3 mb-6">
            <div className="w-2.5 h-8 bg-amber-500 rounded-full" />
            <h2 className="text-xl md:text-2xl font-bold text-stone-900">【1泊2日】別府鉄輪温泉 旅館 みゆき屋を拠点にするおすすめ滞在モデルコース</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="border-l-2 border-amber-500 pl-4 md:pl-6 space-y-4">
              <div className="flex items-center gap-2">
                <span className="bg-amber-600 text-white text-xs font-bold px-2.5 py-1 rounded">1日目</span>
                <h3 className="font-bold text-stone-900 text-base md:text-lg">到着〜チェックインと名湯巡り</h3>
              </div>
              <ul className="text-xs md:text-sm text-stone-600 space-y-2 leading-relaxed">
                <li>・<strong className="text-stone-800">14:00〜</strong> 別府（大分）駅よりアクセス。別府駅よりタクシーで約１５分／別府ＩＣから約７分※ナビは正確でない場合があります。</li>
                <li>・<strong className="text-stone-800">15:30〜</strong> 「別府鉄輪温泉 旅館 みゆき屋」にチェックイン。名物！蒸し湯も人気♪レトロな空間と心温まるおもてなしが自慢！ 窓外に広がる景色を眺めながらチェックイン後の寛ぎ時間を。</li>
                <li>・<strong className="text-stone-800">17:00〜</strong> 「別府鉄輪温泉 旅館 みゆき屋」の湯船で寛ぎタイム。季節の空気を感じながら手足を伸ばし、心豊かな夕方のリラックス時間を満喫。</li>
                <li>・<strong className="text-stone-800">19:00〜</strong> 「別府鉄輪温泉 旅館 みゆき屋」でいただく旬の夕食。地場産の味覚を取り入れたおもてなし料理を五感でじっくり味わう贅沢なひととき。</li>
              </ul>
            </div>
            <div className="border-l-2 border-teal-500 pl-4 md:pl-6 space-y-4">
              <div className="flex items-center gap-2">
                <span className="bg-teal-600 text-white text-xs font-bold px-2.5 py-1 rounded">2日目</span>
                <h3 className="font-bold text-stone-900 text-base md:text-lg">爽快な朝湯〜周辺散策と帰路へ</h3>
              </div>
              <ul className="text-xs md:text-sm text-stone-600 space-y-2 leading-relaxed">
                <li>・<strong className="text-stone-800">07:00〜</strong> 朝の光が差し込む「別府鉄輪温泉 旅館 みゆき屋」の湯船へ。清々しい空気の中で手足を伸ばし、心地よい目覚めを迎える。</li>
                <li>・<strong className="text-stone-800">08:00〜</strong> 「別府鉄輪温泉 旅館 みゆき屋」こだわりの朝食を堪能。炊きたてのごはんや身体に優しい料理で、一日のエネルギーをチャージ。</li>
                <li>・<strong className="text-stone-800">10:00〜</strong> チェックアウト後は宿周辺の散策とショッピングを満喫。地元の名産品やグルメを味わってから余裕をもって帰路につく。</li>
              </ul>
            </div>
          </div>
        </section>

        {/* FAQ Section */}
        <section className="bg-stone-50 rounded-2xl p-6 md:p-10 border border-stone-200/80 mb-10">
          <div className="flex items-center gap-3 mb-6">
            <div className="w-2.5 h-8 bg-amber-500 rounded-full" />
            <h2 className="text-2xl md:text-3xl font-bold text-stone-900">よくある質問（FAQ）と別府鉄輪温泉 旅館 みゆき屋の滞在ポイント</h2>
          </div>
          <div className="space-y-4">
            <details className="bg-white p-4 md:p-6 rounded-xl border border-stone-200/60 group">
              <summary className="font-bold text-stone-900 cursor-pointer flex items-center justify-between text-sm md:text-base">
                <span>Q. 「別府鉄輪温泉 旅館 みゆき屋」へのアクセスや移動方法について</span>
                <span className="text-amber-500 font-bold group-open:rotate-180 transition-transform">▼</span>
              </summary>
              <p className="mt-3 text-xs md:text-sm text-stone-600 leading-relaxed">
                A. 「別府鉄輪温泉 旅館 みゆき屋」へは、別府駅よりタクシーで約１５分／別府ＩＣから約７分※ナビは正確でない場合があります。最寄りの別府（大分）駅からの経路案内も充実しています。
              </p>
            </details>
            <details className="bg-white p-4 md:p-6 rounded-xl border border-stone-200/60 group">
              <summary className="font-bold text-stone-900 cursor-pointer flex items-center justify-between text-sm md:text-base">
                <span>Q. 「別府鉄輪温泉 旅館 みゆき屋」の魅力や予約時のポイントは？</span>
                <span className="text-amber-500 font-bold group-open:rotate-180 transition-transform">▼</span>
              </summary>
              <p className="mt-3 text-xs md:text-sm text-stone-600 leading-relaxed">
                A. 「別府鉄輪温泉 旅館 みゆき屋」は『名物！蒸し湯も人気♪レトロな空間と心温まるおもてなしが自慢！ 館内の設えを確かめながら、これからの滞在に備えてゆっくり休息する。』という点が旅行者から高く支持されています。連休や人気シーズンは予約が集中しやすいため、空室状況はお早めのチェックが安心です。
              </p>
            </details>
            <details className="bg-white p-4 md:p-6 rounded-xl border border-stone-200/60 group">
              <summary className="font-bold text-stone-900 cursor-pointer flex items-center justify-between text-sm md:text-base">
                <span>Q. プラン選びや宿の比較で意識すべき点は？</span>
                <span className="text-amber-500 font-bold group-open:rotate-180 transition-transform">▼</span>
              </summary>
              <p className="mt-3 text-xs md:text-sm text-stone-600 leading-relaxed">
                A. 「別府鉄輪温泉 旅館 みゆき屋」と「日本旅館 器 別府鉄輪」はそれぞれ立地や施設設備に独自の魅力があります。湯巡り重視か、料理やお部屋の寛ぎ重視かなど、今回の旅の目的に合わせてお選びください。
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
            <a href="/furusato-tax-natural-mud-bath-mineral-detox-onsen-stay/" className="block p-4 rounded-xl bg-stone-50 hover:bg-amber-50 border border-stone-200 transition group">
              <span className="text-[10px] font-bold text-amber-700 block mb-1">関連特集ガイド</span>
              <span className="text-xs font-bold text-stone-800 group-hover:text-amber-800 leading-relaxed">天然ミネラル泥パックで全身ツルツル美肌！極上泥湯温泉＆湯治名旅館×ふるさと納税厳選ガイド八幡平後生掛・霧島・別府鉄輪</span>
            </a>
            <a href="/furusato-tax-sand-bath-sunamushi-detox-onsen-stay/" className="block p-4 rounded-xl bg-stone-50 hover:bg-amber-50 border border-stone-200 transition group">
              <span className="text-[10px] font-bold text-amber-700 block mb-1">関連特集ガイド</span>
              <span className="text-xs font-bold text-stone-800 group-hover:text-amber-800 leading-relaxed">天然砂むし温泉＆海辺の名湯で極上デトックス！名門湯宿×ふるさと納税厳選ガイド指宿・別府</span>
            </a>
            <a href="/furusato-tax-yabakei-kurokawa-autumn-leaves-stay/" className="block p-4 rounded-xl bg-stone-50 hover:bg-amber-50 border border-stone-200 transition group">
              <span className="text-[10px] font-bold text-amber-700 block mb-1">関連特集ガイド</span>
              <span className="text-xs font-bold text-stone-800 group-hover:text-amber-800 leading-relaxed">奇岩と紅葉が織りなす山水画の世界！耶馬渓・九重連山＆黒川温泉入湯手形露天名宿×ふるさと納税厳選ガイド九州</span>
            </a>
            <a href="/furusato-tax-yufuin-onsen-hanare-private-stay/" className="block p-4 rounded-xl bg-stone-50 hover:bg-amber-50 border border-stone-200 transition group">
              <span className="text-[10px] font-bold text-amber-700 block mb-1">関連特集ガイド</span>
              <span className="text-xs font-bold text-stone-800 group-hover:text-amber-800 leading-relaxed">由布院温泉をふるさと納税でお得に旅する！全室離れ・客室露天風呂の極上リゾート！静寂の大人ステイ厳選ガイド｜梅園・なな川・由布院別邸樹</span>
            </a>
          </div>
          <div className="pt-6 border-t border-stone-100">
            <h3 className="text-xs font-bold text-stone-400 uppercase tracking-wider mb-3">人気の都道府県から宿を探す</h3>
            <div className="flex flex-wrap gap-2">
              <Link
                href="/prefectures/osaka/"
                className="text-xs px-3 py-1.5 rounded-lg bg-stone-100 hover:bg-amber-500 hover:text-white text-stone-700 transition font-medium"
              >
                大阪府の宿・温泉
              </Link>
              <Link
                href="/prefectures/yamaguchi/"
                className="text-xs px-3 py-1.5 rounded-lg bg-stone-100 hover:bg-amber-500 hover:text-white text-stone-700 transition font-medium"
              >
                山口県の宿・温泉
              </Link>
              <Link
                href="/prefectures/fukui/"
                className="text-xs px-3 py-1.5 rounded-lg bg-stone-100 hover:bg-amber-500 hover:text-white text-stone-700 transition font-medium"
              >
                福井県の宿・温泉
              </Link>
              <Link
                href="/prefectures/iwate/"
                className="text-xs px-3 py-1.5 rounded-lg bg-stone-100 hover:bg-amber-500 hover:text-white text-stone-700 transition font-medium"
              >
                岩手県の宿・温泉
              </Link>
            </div>
          
      <div className="max-w-5xl mx-auto px-4 sm:px-6 my-8">
        <ShareButtons title={"湯けむり立ち上る別府鉄輪温泉＆別府ロープウェイ鶴見岳紅葉！地獄蒸し名宿×ふるさと納税厳選ガイド大分"} url={"https://croud-travel.pages.dev/furusato-tax-beppu-kannawa-autumn-leaves-stay/"} />
      </div>
      
      {/* 📊 【楽天トラベル公式連携】宿泊クーポン額面＆有効期限早見表 */}
      ,{/* 📊 【楽天トラベル公式実データ】宿泊クーポン額面＆有効期限早見表 */}
      <section className="my-8 max-w-5xl mx-auto px-4 sm:px-6">
        <div className="bg-stone-900 border border-stone-800 rounded-2xl p-6 space-y-3">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-stone-800 pb-2">
            <h3 className="text-base md:text-lg font-bold text-amber-300">
              【大分県別府市 実在区分一覧】ふるさと納税 宿泊クーポン額面早見表
            </h3>
            <span className="text-xs text-amber-400/90 font-medium">※公式提供の主要区分を抜粋掲載</span>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-xs md:text-sm text-left border-collapse border border-stone-800 min-w-[580px] text-stone-300">
              <thead>
                <tr className="bg-stone-950 text-amber-200 font-bold">
                  <th className="border border-stone-800 p-2.5">自治体名</th>
                  <th className="border border-stone-800 p-2.5">寄付金額</th>
                  <th className="border border-stone-800 p-2.5">宿泊クーポン額面（最大30%分）</th>
                  <th className="border border-stone-800 p-2.5">実質自己負担</th>
                  <th className="border border-stone-800 p-2.5">有効期限</th>
                  <th className="border border-stone-800 p-2.5">あとから適用</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-stone-800">

                <tr className="hover:bg-stone-800/80">
                  <td className="border border-stone-800 p-2.5 font-bold text-amber-200" rowSpan={5}>大分県別府市</td>
                  <td className="border border-stone-800 p-2.5 font-mono text-stone-200">20,000円</td>
                  <td className="border border-stone-800 p-2.5 font-mono font-bold text-amber-300">6,000円分</td>
                  <td className="border border-stone-800 p-2.5 font-mono text-stone-300" rowSpan={5}>2,000円※</td>
                  <td className="border border-stone-800 p-2.5 text-xs text-stone-300" rowSpan={5}>利用開始日（寄付翌々日）から3年間</td>
                  <td className="border border-stone-800 p-2.5 font-bold text-emerald-400" rowSpan={5}>◯ 対応<br/><span className="text-[10px] font-normal text-stone-400">（前日23:59迄・一部除外あり）</span></td>
                </tr>
                <tr className="hover:bg-stone-800/80">
                  <td className="border border-stone-800 p-2.5 font-mono text-stone-200">30,000円</td>
                  <td className="border border-stone-800 p-2.5 font-mono font-bold text-amber-300">9,000円分</td>
                </tr>
                <tr className="hover:bg-stone-800/80">
                  <td className="border border-stone-800 p-2.5 font-mono text-stone-200">50,000円</td>
                  <td className="border border-stone-800 p-2.5 font-mono font-bold text-amber-300">15,000円分</td>
                </tr>
                <tr className="hover:bg-stone-800/80">
                  <td className="border border-stone-800 p-2.5 font-mono text-stone-200">100,000円</td>
                  <td className="border border-stone-800 p-2.5 font-mono font-bold text-amber-300">30,000円分</td>
                </tr>
                <tr className="hover:bg-stone-800/80">
                  <td className="border border-stone-800 p-2.5 font-mono text-stone-200">200,000円</td>
                  <td className="border border-stone-800 p-2.5 font-mono font-bold text-amber-300">60,000円分</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p className="text-[11px] text-stone-400">※自己負担は年間寄付総額に対して計2,000円（控除上限内）。有効期限は楽天トラベル公式定義に基づき利用開始日（原則寄付日の翌々日）から3年間有効。チェックイン前日23:59まであとから割引適用可能です（東横インなど一部除外あり）。</p>
        </div>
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
      <HubRelatedPosts currentSlug="furusato-tax-beppu-kannawa-autumn-leaves-stay" />
</div>
        </section>

      </main>
  );
}
