import ShareButtons from "@/app/components/ShareButtons";
import HubRelatedPosts from "@/app/components/HubRelatedPosts";
import { Metadata } from 'next';
import Link from 'next/link';
import Image from 'next/image';

export const metadata: Metadata = {
  title: '日本三景の絶景オーシャンビュー宿×ふるさと納税厳選ガイド松島・天橋立・安芸の宮島の名門旅館',
  description: '日本三景（松島・天橋立・宮島）を望む特等席の老舗旅館＆絶景ホテル！松島湾の多島美露天風呂、天橋立の白砂青松パノラマ、嚴島神社大鳥居の潮満ちる夜景。楽天ふるさと納税宿泊クーポンを活用して贅沢にお得ステイする完全ガイド。',
  keywords: ["2026年最新", "松島", "天橋立", "安芸の宮島の名門旅館", "温泉宿", "宿泊予約", "楽天トラベル"],
  alternates: {
    canonical: "https://croud-travel.pages.dev/furusato-tax-three-scenic-views-heritage-stay/"
  },
  openGraph: {
    title: '日本三景の絶景オーシャンビュー宿×ふるさと納税厳選ガイド松島・天橋立・安芸の宮島の名門旅館',
    description: '日本三景（松島・天橋立・宮島）を望む特等席の老舗旅館＆絶景ホテル！松島湾の多島美露天風呂、天橋立の白砂青松パノラマ、嚴島神社大鳥居の潮満ちる夜景。楽天ふるさと納税宿泊クーポンを活用して贅沢にお得ステイする完全ガイド。',
    url: 'https://croud-travel.pages.dev/furusato-tax-three-scenic-views-heritage-stay/',
    type: 'article',
    siteName: '旅宿クラウド'
  }
};

export default function FurusatoFeaturePage() {
  const officialFurusatoAffUrl = 'https://hb.afl.rakuten.co.jp/hgc/54d2a438.4bc4abc2.54d2a439.aa1be583/?pc=https%3A%2F%2Ftravel.rakuten.co.jp%2Fspecial%2Ffurusato%2F';


  const jsonLdArticle = {
    "@context": "https://schema.org",
    "@type": "Article",
    "headline": "日本三景の絶景オーシャンビュー宿×ふるさと納税完全ガイド【2026年最新】松島・天橋立・安芸の宮島の名門旅館",
    "description": "日本三景（松島・天橋立・宮島）を望む特等席の老舗旅館＆絶景ホテル！松島湾の多島美露天風呂、天橋立の白砂青松パノラマ、嚴島神社大鳥居の潮満ちる夜景。楽天ふるさと納税宿泊クーポンを活用して贅沢にお得ステイする完全ガイド。",
    "url": "https://croud-travel.pages.dev/furusato-tax-three-scenic-views-heritage-stay/",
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
      { "@type": "ListItem", "position": 2, "name": "日本三景の絶景オーシャンビュー宿×ふるさと納税完全ガイド【2026年最新】松島・天橋立・安芸の宮島の名門旅館", "item": "https://croud-travel.pages.dev/furusato-tax-three-scenic-views-heritage-stay/" }
    ]
  };

  return (
    <div className="min-h-screen bg-stone-900 text-stone-100 selection:bg-amber-500 selection:text-stone-950">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLdArticle) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLdBreadcrumb) }} />
      {/* ヒーローヘッダー */}
      <section className="relative py-24 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-stone-950 via-stone-900 to-stone-900 border-b border-stone-800">
        <div className="max-w-5xl mx-auto text-center">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-amber-500/10 border border-amber-500/30 text-amber-400 text-xs sm:text-sm font-semibold mb-6">
            <span>✨</span>
            <span>日本三景・絶景オーシャンビュー特集</span>
          </div>
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-black text-amber-100 tracking-tight leading-tight sm:leading-snug mb-6">日本三景の絶景オーシャンビュー宿×ふるさと納税ガイド</h1>
          <p className="text-base sm:text-lg lg:text-xl text-stone-300 max-w-3xl mx-auto leading-relaxed mb-8">
            江戸時代の儒学者・林春斎が『日本国事跡考』に記した「日本三景」――宮城の松島、京都の天橋立、広島の宮島。何百年もの間、日本人の美意識の象徴として愛され続けた絶景を、客室のテラスや源泉かけ流しの露天風呂から眺める贅沢は他では味わえません。楽天ふるさと納税を活用すれば、ハイシーズンでも最大30%オフのトラベルクーポン（返礼率上限適応）でお得に予約可能です。
          </p>

          {/* 公式キャンペーンCTA */}
          <div className="p-6 rounded-3xl bg-gradient-to-br from-amber-500/20 via-amber-600/10 to-transparent border border-amber-500/30 backdrop-blur max-w-2xl mx-auto">
            <h2 className="text-lg sm:text-xl font-bold text-amber-200 mb-2">楽天ふるさと納税なら寄附額の最大30%が宿泊クーポンに！</h2>
            <p className="text-xs sm:text-sm text-stone-300 mb-4 leading-relaxed">寄附翌日には楽天トラベルで使えるクーポンが付与。有効期限はたっぷり3年間あるため、次の大型連休や記念日旅行にも安心して活用いただけます。
            </p>
            <a
              href={officialFurusatoAffUrl}
              target="_blank"
              rel="sponsored noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 px-8 py-4 rounded-2xl bg-gradient-to-r from-amber-500 to-orange-500 hover:from-amber-400 hover:to-orange-400 text-stone-950 font-black text-base shadow-xl shadow-amber-500/20 hover:scale-[1.02] active:scale-[0.98] transition-all"
            >
              <span>楽天ふるさと納税 宿泊クーポンを獲得する</span>
              <span>→</span>
            </a>
          </div>
        </div>
      </section>
      <div className="max-w-5xl mx-auto px-4 sm:px-6 my-6">
        <ShareButtons title={"日本三景の絶景オーシャンビュー宿×ふるさと納税厳選ガイド松島・天橋立・安芸の宮島の名門旅館"} url={"https://croud-travel.pages.dev/furusato-tax-three-scenic-views-heritage-stay/"} />
      </div>

      {/* メリット3選 */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 max-w-5xl mx-auto border-b border-stone-800">
        <h2 className="text-2xl sm:text-3xl font-black text-amber-100 text-center mb-10">古の旅人たちを魅了し続けた日本の原風景。神聖なる三名勝を客室や露天風呂から独占する至高の滞在</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          
          <div key="0" className="p-6 rounded-2xl bg-stone-950/60 border border-stone-800">
            <div className="w-10 h-10 rounded-xl bg-amber-500/10 border border-amber-500/30 flex items-center justify-center text-amber-400 font-bold mb-4">
              01
            </div>
            <h3 className="text-lg font-bold text-stone-200 mb-2">世界遺産・国指定特別名勝の特等席ビューを客室から独占</h3>
            <p className="text-xs sm:text-sm text-stone-400 leading-relaxed">
              松島湾に浮かぶ260余の島々、天橋立のダイナミックな砂嘴、宮島の大鳥居が海に浮かぶ荘厳な景観を、混雑を避けてプライベート空間からゆったり堪能できます。
            </p>
          </div>
          
          <div key="1" className="p-6 rounded-2xl bg-stone-950/60 border border-stone-800">
            <div className="w-10 h-10 rounded-xl bg-amber-500/10 border border-amber-500/30 flex items-center justify-center text-amber-400 font-bold mb-4">
              02
            </div>
            <h3 className="text-lg font-bold text-stone-200 mb-2">三陸の牡蠣・丹後の旬魚・広島名物牡蠣と穴子を味わう名門会席</h3>
            <p className="text-xs sm:text-sm text-stone-400 leading-relaxed">
              日本三景の地はいずれも名だたる漁場に面した美食の宝庫。朝獲れの海の幸、銘柄牛、伝統の郷土料理を地酒とともに味わい尽くせます。
            </p>
          </div>
          
          <div key="2" className="p-6 rounded-2xl bg-stone-950/60 border border-stone-800">
            <div className="w-10 h-10 rounded-xl bg-amber-500/10 border border-amber-500/30 flex items-center justify-center text-amber-400 font-bold mb-4">
              03
            </div>
            <h3 className="text-lg font-bold text-stone-200 mb-2">3年間有効な楽天ふるさと納税宿泊クーポンで計画的に予約</h3>
            <p className="text-xs sm:text-sm text-stone-400 leading-relaxed">
              寄附の翌日には付与され、有効期間3年で予約可能。桜の春、新緑の初夏、紅葉の秋、雪景色の冬など、好みのベストシーズンに合わせて自由に宿泊できます。
            </p>
          </div>
          
        </div>
      </section>

      {/* エリア別 厳選ホテルリスト */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 max-w-5xl mx-auto">
        <div className="space-y-16">
          
          <div key="matsushima_view" className="space-y-8">
            <div className="border-l-4 border-amber-500 pl-4">
              <h2 className="text-2xl sm:text-3xl font-black text-amber-200 mb-2">宮城県松島町ふるさと納税：松島湾パノラマ露天風呂と三陸の極上海鮮を味わう海浜名宿</h2>
              <p className="text-sm sm:text-base text-stone-300 leading-relaxed">
                芭蕉も言葉を失ったとされる松島の美景。朝日が昇る松島湾の多島美を展望露天風呂から愛で、夕食には三陸の鮑、カキ、仙台牛を堪能できる贅沢な滞在です。
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              
              <div
                key="4964"
                className="group flex flex-col rounded-2xl bg-stone-950/80 border border-stone-800 overflow-hidden hover:border-amber-500/40 transition-all duration-300"
              >
                <div className="relative aspect-[16/9] sm:aspect-[21/9] w-full overflow-hidden bg-stone-900">
                  <img
                    src="https://img.travel.rakuten.co.jp/share/HOTEL/4964/4964.jpg"
                    alt="松島温泉　松島センチュリーホテル"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    loading="eager" fetchPriority="high"
                  />
                  <div className="absolute top-2 right-2 px-2.5 py-1 rounded-lg bg-stone-900/80 backdrop-blur border border-stone-700 text-amber-400 text-xs font-bold">
                    ★ 4.44 (1958件)
                  </div>
                </div>

                <div className="p-5 flex flex-col flex-1">
                  <span className="text-[11px] text-amber-400 font-semibold mb-1">
                    宮城県宮城郡松島町松島字仙随８番地
                  </span>
                  <h3 className="text-base font-bold text-stone-100 group-hover:text-amber-300 transition-colors mb-2">松島温泉　松島センチュリーホテル</h3>
                  <p className="text-xs text-stone-400 mb-4">
                    日本三景松島の中心部に位置し、主な観光施設へは徒歩圏内。目の前に広がる松島湾の風景は最高の贅沢。
                  </p>
                  
                  <div className="mt-auto pt-4 border-t border-stone-800/80 flex items-center justify-between">
                    <div>
                      <span className="text-[10px] text-stone-400 block">参考最安料金</span>
                      <span className="text-sm font-black text-amber-400">
                        ¥14,630〜
                      </span>
                    </div>
                    <a
                      href="https://hb.afl.rakuten.co.jp/hgc/54d2a438.4bc4abc2.54d2a439.aa1be583/?pc=https%3A%2F%2Ftravel.rakuten.co.jp%2FHOTEL%2F4964%2F4964.html"
                      target="_blank"
                      rel="sponsored noopener noreferrer"
                      className="px-3.5 py-2 rounded-xl bg-amber-500/10 hover:bg-amber-500 hover:text-stone-950 border border-amber-500/30 text-amber-300 text-xs font-bold transition-all"
                    >
                      詳細・予約 →
                    </a>
                  </div>
                </div>
              </div>
              
              <div
                key="29538"
                className="group flex flex-col rounded-2xl bg-stone-950/80 border border-stone-800 overflow-hidden hover:border-amber-500/40 transition-all duration-300"
              >
                <div className="relative aspect-[16/9] sm:aspect-[21/9] w-full overflow-hidden bg-stone-900">
                  <img
                    src="https://img.travel.rakuten.co.jp/share/HOTEL/29538/29538.jpg"
                    alt="松島温泉　ホテル絶景の館"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    loading="lazy"
                  />
                  <div className="absolute top-2 right-2 px-2.5 py-1 rounded-lg bg-stone-900/80 backdrop-blur border border-stone-700 text-amber-400 text-xs font-bold">
                    ★ 4.53 (1645件)
                  </div>
                </div>

                <div className="p-5 flex flex-col flex-1">
                  <span className="text-[11px] text-amber-400 font-semibold mb-1">
                    宮城県宮城郡松島町松島東浜4-6
                  </span>
                  <h3 className="text-base font-bold text-stone-100 group-hover:text-amber-300 transition-colors mb-2">松島温泉　ホテル絶景の館</h3>
                  <p className="text-xs text-stone-400 mb-4">
                    お部屋から刻々変化する180°のパノラマを体験しませんか
                  </p>
                  
                  <div className="mt-auto pt-4 border-t border-stone-800/80 flex items-center justify-between">
                    <div>
                      <span className="text-[10px] text-stone-400 block">参考最安料金</span>
                      <span className="text-sm font-black text-amber-400">
                        ¥8,550〜
                      </span>
                    </div>
                    <a
                      href="https://hb.afl.rakuten.co.jp/hgc/54d2a438.4bc4abc2.54d2a439.aa1be583/?pc=https%3A%2F%2Ftravel.rakuten.co.jp%2FHOTEL%2F29538%2F29538.html"
                      target="_blank"
                      rel="sponsored noopener noreferrer"
                      className="px-3.5 py-2 rounded-xl bg-amber-500/10 hover:bg-amber-500 hover:text-stone-950 border border-amber-500/30 text-amber-300 text-xs font-bold transition-all"
                    >
                      詳細・予約 →
                    </a>
                  </div>
                </div>
              </div>
              
              <div
                key="4675"
                className="group flex flex-col rounded-2xl bg-stone-950/80 border border-stone-800 overflow-hidden hover:border-amber-500/40 transition-all duration-300"
              >
                <div className="relative aspect-[16/9] sm:aspect-[21/9] w-full overflow-hidden bg-stone-900">
                  <img
                    src="https://img.travel.rakuten.co.jp/share/HOTEL/4675/4675.jpg"
                    alt="松島温泉　小松館　好風亭"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    loading="lazy"
                  />
                  <div className="absolute top-2 right-2 px-2.5 py-1 rounded-lg bg-stone-900/80 backdrop-blur border border-stone-700 text-amber-400 text-xs font-bold">
                    ★ 4.63 (1134件)
                  </div>
                </div>

                <div className="p-5 flex flex-col flex-1">
                  <span className="text-[11px] text-amber-400 font-semibold mb-1">
                    宮城県宮城郡松島町松島字仙随35-2
                  </span>
                  <h3 className="text-base font-bold text-stone-100 group-hover:text-amber-300 transition-colors mb-2">松島温泉　小松館　好風亭</h3>
                  <p className="text-xs text-stone-400 mb-4">
                    貸切露天風呂が大人気　　松島で一番海に近い宿/最高の料理といい景色と天然温泉
                  </p>
                  
                  <div className="mt-auto pt-4 border-t border-stone-800/80 flex items-center justify-between">
                    <div>
                      <span className="text-[10px] text-stone-400 block">参考最安料金</span>
                      <span className="text-sm font-black text-amber-400">
                        ¥11,000〜
                      </span>
                    </div>
                    <a
                      href="https://hb.afl.rakuten.co.jp/hgc/54d2a438.4bc4abc2.54d2a439.aa1be583/?pc=https%3A%2F%2Ftravel.rakuten.co.jp%2FHOTEL%2F4675%2F4675.html"
                      target="_blank"
                      rel="sponsored noopener noreferrer"
                      className="px-3.5 py-2 rounded-xl bg-amber-500/10 hover:bg-amber-500 hover:text-stone-950 border border-amber-500/30 text-amber-300 text-xs font-bold transition-all"
                    >
                      詳細・予約 →
                    </a>
                  </div>
                </div>
              </div>
              
            </div>
          </div>
            
          <div key="amanohashidate_view" className="space-y-8">
            <div className="border-l-4 border-amber-500 pl-4">
              <h2 className="text-2xl sm:text-3xl font-black text-amber-200 mb-2">京都府宮津市ふるさと納税：天橋立の白砂青松を眼下に望む老舗名湯旅館と丹後の海の恵み</h2>
              <p className="text-sm sm:text-base text-stone-300 leading-relaxed">
                天に架かる橋の如く伸びる約3.6kmの砂嘴。神話の息づく宮津湾の絶景と、美肌効果抜群の天橋立温泉、松葉ガニや丹後とり貝など極上の海の幸が旅人を迎えます。
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              
              <div
                key="8166"
                className="group flex flex-col rounded-2xl bg-stone-950/80 border border-stone-800 overflow-hidden hover:border-amber-500/40 transition-all duration-300"
              >
                <div className="relative aspect-[16/9] sm:aspect-[21/9] w-full overflow-hidden bg-stone-900">
                  <img
                    src="https://img.travel.rakuten.co.jp/share/HOTEL/8166/8166.jpg"
                    alt="天橋立温泉　旅館　松月＜京都府＞"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    loading="lazy"
                  />
                  <div className="absolute top-2 right-2 px-2.5 py-1 rounded-lg bg-stone-900/80 backdrop-blur border border-stone-700 text-amber-400 text-xs font-bold">
                    ★ 4.46 (170件)
                  </div>
                </div>

                <div className="p-5 flex flex-col flex-1">
                  <span className="text-[11px] text-amber-400 font-semibold mb-1">
                    京都府宮津市文珠460
                  </span>
                  <h3 className="text-base font-bold text-stone-100 group-hover:text-amber-300 transition-colors mb-2">天橋立温泉　旅館　松月＜京都府＞</h3>
                  <p className="text-xs text-stone-400 mb-4">
                    ＜天橋立で海の幸に舌鼓＞お料理と温泉を満喫◎天橋立観光に便利
                  </p>
                  
                  <div className="mt-auto pt-4 border-t border-stone-800/80 flex items-center justify-between">
                    <div>
                      <span className="text-[10px] text-stone-400 block">参考最安料金</span>
                      <span className="text-sm font-black text-amber-400">
                        ¥7,150〜
                      </span>
                    </div>
                    <a
                      href="https://hb.afl.rakuten.co.jp/hgc/54d2a438.4bc4abc2.54d2a439.aa1be583/?pc=https%3A%2F%2Ftravel.rakuten.co.jp%2FHOTEL%2F8166%2F8166.html"
                      target="_blank"
                      rel="sponsored noopener noreferrer"
                      className="px-3.5 py-2 rounded-xl bg-amber-500/10 hover:bg-amber-500 hover:text-stone-950 border border-amber-500/30 text-amber-300 text-xs font-bold transition-all"
                    >
                      詳細・予約 →
                    </a>
                  </div>
                </div>
              </div>
              
              <div
                key="13915"
                className="group flex flex-col rounded-2xl bg-stone-950/80 border border-stone-800 overflow-hidden hover:border-amber-500/40 transition-all duration-300"
              >
                <div className="relative aspect-[16/9] sm:aspect-[21/9] w-full overflow-hidden bg-stone-900">
                  <img
                    src="https://img.travel.rakuten.co.jp/share/HOTEL/13915/13915.jpg"
                    alt="天橋立温泉　料理旅館　鳥喜"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    loading="lazy"
                  />
                  <div className="absolute top-2 right-2 px-2.5 py-1 rounded-lg bg-stone-900/80 backdrop-blur border border-stone-700 text-amber-400 text-xs font-bold">
                    ★ 4.75 (455件)
                  </div>
                </div>

                <div className="p-5 flex flex-col flex-1">
                  <span className="text-[11px] text-amber-400 font-semibold mb-1">
                    京都府宮津市文珠463-5
                  </span>
                  <h3 className="text-base font-bold text-stone-100 group-hover:text-amber-300 transition-colors mb-2">天橋立温泉　料理旅館　鳥喜</h3>
                  <p className="text-xs text-stone-400 mb-4">
                    「一度食べたら本物だとわかる」天然にこだわる四季折々の旨いもんを堪能する天橋立の料理旅館
                  </p>
                  
                  <div className="mt-auto pt-4 border-t border-stone-800/80 flex items-center justify-between">
                    <div>
                      <span className="text-[10px] text-stone-400 block">参考最安料金</span>
                      <span className="text-sm font-black text-amber-400">
                        ¥17,600〜
                      </span>
                    </div>
                    <a
                      href="https://hb.afl.rakuten.co.jp/hgc/54d2a438.4bc4abc2.54d2a439.aa1be583/?pc=https%3A%2F%2Ftravel.rakuten.co.jp%2FHOTEL%2F13915%2F13915.html"
                      target="_blank"
                      rel="sponsored noopener noreferrer"
                      className="px-3.5 py-2 rounded-xl bg-amber-500/10 hover:bg-amber-500 hover:text-stone-950 border border-amber-500/30 text-amber-300 text-xs font-bold transition-all"
                    >
                      詳細・予約 →
                    </a>
                  </div>
                </div>
              </div>
              
              <div
                key="76500"
                className="group flex flex-col rounded-2xl bg-stone-950/80 border border-stone-800 overflow-hidden hover:border-amber-500/40 transition-all duration-300"
              >
                <div className="relative aspect-[16/9] sm:aspect-[21/9] w-full overflow-hidden bg-stone-900">
                  <img
                    src="https://img.travel.rakuten.co.jp/share/HOTEL/76500/76500.jpg"
                    alt="天橋立荘"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    loading="lazy"
                  />
                  <div className="absolute top-2 right-2 px-2.5 py-1 rounded-lg bg-stone-900/80 backdrop-blur border border-stone-700 text-amber-400 text-xs font-bold">
                    ★ 4.29 (247件)
                  </div>
                </div>

                <div className="p-5 flex flex-col flex-1">
                  <span className="text-[11px] text-amber-400 font-semibold mb-1">
                    京都府宮津市文珠赤岩584
                  </span>
                  <h3 className="text-base font-bold text-stone-100 group-hover:text-amber-300 transition-colors mb-2">天橋立荘</h3>
                  <p className="text-xs text-stone-400 mb-4">
                    日本三景天橋立の奥座敷、あたたかいおもてなしと漁港直送の新鮮素材を使った海鮮料理自慢の宿
                  </p>
                  
                  <div className="mt-auto pt-4 border-t border-stone-800/80 flex items-center justify-between">
                    <div>
                      <span className="text-[10px] text-stone-400 block">参考最安料金</span>
                      <span className="text-sm font-black text-amber-400">
                        ¥5,200〜
                      </span>
                    </div>
                    <a
                      href="https://hb.afl.rakuten.co.jp/hgc/54d2a438.4bc4abc2.54d2a439.aa1be583/?pc=https%3A%2F%2Ftravel.rakuten.co.jp%2FHOTEL%2F76500%2F76500.html"
                      target="_blank"
                      rel="sponsored noopener noreferrer"
                      className="px-3.5 py-2 rounded-xl bg-amber-500/10 hover:bg-amber-500 hover:text-stone-950 border border-amber-500/30 text-amber-300 text-xs font-bold transition-all"
                    >
                      詳細・予約 →
                    </a>
                  </div>
                </div>
              </div>
              
            </div>
          </div>
            
          <div key="miyajima_view" className="space-y-8">
            <div className="border-l-4 border-amber-500 pl-4">
              <h2 className="text-2xl sm:text-3xl font-black text-amber-200 mb-2">広島県廿日市市ふるさと納税：世界遺産嚴島神社・大鳥居を望む歴史の島・宮島のおもてなし宿</h2>
              <p className="text-sm sm:text-base text-stone-300 leading-relaxed">
                島全体が神の宿る地として崇められてきた宮島。潮の干満で姿を変える大鳥居のライトアップや瀬戸内海を望み、名物の穴子飯や広島牛に舌鼓を打つ雅な時間です。
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              
              <div
                key="18097"
                className="group flex flex-col rounded-2xl bg-stone-950/80 border border-stone-800 overflow-hidden hover:border-amber-500/40 transition-all duration-300"
              >
                <div className="relative aspect-[16/9] sm:aspect-[21/9] w-full overflow-hidden bg-stone-900">
                  <img
                    src="https://img.travel.rakuten.co.jp/share/HOTEL/18097/18097.jpg"
                    alt="宮島ホテルまこと"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    loading="lazy"
                  />
                  <div className="absolute top-2 right-2 px-2.5 py-1 rounded-lg bg-stone-900/80 backdrop-blur border border-stone-700 text-amber-400 text-xs font-bold">
                    ★ 4.23 (414件)
                  </div>
                </div>

                <div className="p-5 flex flex-col flex-1">
                  <span className="text-[11px] text-amber-400 font-semibold mb-1">
                    広島県廿日市市宮島町755
                  </span>
                  <h3 className="text-base font-bold text-stone-100 group-hover:text-amber-300 transition-colors mb-2">宮島ホテルまこと</h3>
                  <p className="text-xs text-stone-400 mb-4">
                    いにしえの歴史と自然にふれる宿
                  </p>
                  
                  <div className="mt-auto pt-4 border-t border-stone-800/80 flex items-center justify-between">
                    <div>
                      <span className="text-[10px] text-stone-400 block">参考最安料金</span>
                      <span className="text-sm font-black text-amber-400">
                        ¥12,100〜
                      </span>
                    </div>
                    <a
                      href="https://hb.afl.rakuten.co.jp/hgc/54d2a438.4bc4abc2.54d2a439.aa1be583/?pc=https%3A%2F%2Ftravel.rakuten.co.jp%2FHOTEL%2F18097%2F18097.html"
                      target="_blank"
                      rel="sponsored noopener noreferrer"
                      className="px-3.5 py-2 rounded-xl bg-amber-500/10 hover:bg-amber-500 hover:text-stone-950 border border-amber-500/30 text-amber-300 text-xs font-bold transition-all"
                    >
                      詳細・予約 →
                    </a>
                  </div>
                </div>
              </div>
              
              <div
                key="129976"
                className="group flex flex-col rounded-2xl bg-stone-950/80 border border-stone-800 overflow-hidden hover:border-amber-500/40 transition-all duration-300"
              >
                <div className="relative aspect-[16/9] sm:aspect-[21/9] w-full overflow-hidden bg-stone-900">
                  <img
                    src="https://img.travel.rakuten.co.jp/share/HOTEL/129976/129976.jpg"
                    alt="宮島　ホテル菊乃家"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    loading="lazy"
                  />
                  <div className="absolute top-2 right-2 px-2.5 py-1 rounded-lg bg-stone-900/80 backdrop-blur border border-stone-700 text-amber-400 text-xs font-bold">
                    ★ 4.39 (620件)
                  </div>
                </div>

                <div className="p-5 flex flex-col flex-1">
                  <span className="text-[11px] text-amber-400 font-semibold mb-1">
                    広島県廿日市市宮島町335
                  </span>
                  <h3 className="text-base font-bold text-stone-100 group-hover:text-amber-300 transition-colors mb-2">宮島　ホテル菊乃家</h3>
                  <p className="text-xs text-stone-400 mb-4">
                    ２０２５年８月菊乃家別邸オープン。宮島の自然に囲まれひっそりと佇む、大人の隠れ家宿。
                  </p>
                  
                  <div className="mt-auto pt-4 border-t border-stone-800/80 flex items-center justify-between">
                    <div>
                      <span className="text-[10px] text-stone-400 block">参考最安料金</span>
                      <span className="text-sm font-black text-amber-400">
                        ¥10,010〜
                      </span>
                    </div>
                    <a
                      href="https://hb.afl.rakuten.co.jp/hgc/54d2a438.4bc4abc2.54d2a439.aa1be583/?pc=https%3A%2F%2Ftravel.rakuten.co.jp%2FHOTEL%2F129976%2F129976.html"
                      target="_blank"
                      rel="sponsored noopener noreferrer"
                      className="px-3.5 py-2 rounded-xl bg-amber-500/10 hover:bg-amber-500 hover:text-stone-950 border border-amber-500/30 text-amber-300 text-xs font-bold transition-all"
                    >
                      詳細・予約 →
                    </a>
                  </div>
                </div>
              </div>
              
              <div
                key="18848"
                className="group flex flex-col rounded-2xl bg-stone-950/80 border border-stone-800 overflow-hidden hover:border-amber-500/40 transition-all duration-300"
              >
                <div className="relative aspect-[16/9] sm:aspect-[21/9] w-full overflow-hidden bg-stone-900">
                  <img
                    src="https://img.travel.rakuten.co.jp/share/HOTEL/18848/18848.jpg"
                    alt="宮島グランドホテル　有もと"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    loading="lazy"
                  />
                  <div className="absolute top-2 right-2 px-2.5 py-1 rounded-lg bg-stone-900/80 backdrop-blur border border-stone-700 text-amber-400 text-xs font-bold">
                    ★ 4.57 (1277件)
                  </div>
                </div>

                <div className="p-5 flex flex-col flex-1">
                  <span className="text-[11px] text-amber-400 font-semibold mb-1">
                    広島県廿日市市宮島町南町364
                  </span>
                  <h3 className="text-base font-bold text-stone-100 group-hover:text-amber-300 transition-colors mb-2">宮島グランドホテル　有もと</h3>
                  <p className="text-xs text-stone-400 mb-4">
                    すべてはお客様の満足と笑顔のために。宮島の歴史とともに時を重ねる、世界遺産「厳島神社」に最も近い宿。
                  </p>
                  
                  <div className="mt-auto pt-4 border-t border-stone-800/80 flex items-center justify-between">
                    <div>
                      <span className="text-[10px] text-stone-400 block">参考最安料金</span>
                      <span className="text-sm font-black text-amber-400">
                        ¥14,200〜
                      </span>
                    </div>
                    <a
                      href="https://hb.afl.rakuten.co.jp/hgc/54d2a438.4bc4abc2.54d2a439.aa1be583/?pc=https%3A%2F%2Ftravel.rakuten.co.jp%2FHOTEL%2F18848%2F18848.html"
                      target="_blank"
                      rel="sponsored noopener noreferrer"
                      className="px-3.5 py-2 rounded-xl bg-amber-500/10 hover:bg-amber-500 hover:text-stone-950 border border-amber-500/30 text-amber-300 text-xs font-bold transition-all"
                    >
                      詳細・予約 →
                    </a>
                  </div>
                </div>
              </div>
              
            </div>
          </div>
            
        </div>
      </section>

      {/* 下部CTAバナー */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 max-w-4xl mx-auto">
        <div className="p-8 sm:p-10 rounded-3xl bg-gradient-to-r from-amber-600/30 via-orange-600/20 to-stone-900 border border-amber-500/40 text-center relative overflow-hidden">
          <div className="relative z-10">
            <h2 className="text-2xl sm:text-3xl font-black text-amber-100 mb-4">ふるさと納税の宿泊クーポンでお得に極上の旅へ</h2>
            <p className="text-sm sm:text-base text-stone-300 max-w-2xl mx-auto mb-6 leading-relaxed">寄附上限額の範囲内なら、控除上限内であれば実質自己負担2,000円（寄付額の最大30%寄付額の最大30%分のクーポン）で憧れの特等席宿やリゾートに宿泊可能。有効期限最長3年のクーポンを活用して、賢く贅沢なひとときをお過ごしください。
            </p>
            <a
              href={officialFurusatoAffUrl}
              target="_blank"
              rel="sponsored noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 px-8 py-4 rounded-2xl bg-gradient-to-r from-amber-500 to-orange-500 hover:from-amber-400 hover:to-orange-400 text-stone-950 font-black text-base shadow-xl shadow-amber-500/20 hover:scale-[1.02] active:scale-[0.98] transition-all"
            >
              <span>楽天ふるさと納税 宿泊クーポンを獲得する</span>
              <span>→</span>
            </a>
          </div>
        </div>
      </section>

      {/* 関連記事 内部リンク */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 max-w-5xl mx-auto border-t border-stone-800">
        <h2 className="text-xl sm:text-2xl font-bold text-amber-200 mb-6">あわせて読みたい！テーマ別ふるさと納税トラベルガイド</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          
          <Link
            key="0"
            href="/furusato-tax-three-great-gardens-heritage-stay/"
            className="p-5 rounded-2xl bg-stone-950/60 border border-stone-800 hover:border-amber-500/40 transition-colors group flex flex-col justify-between"
          >
            <div>
              <h3 className="text-sm font-bold text-stone-200 group-hover:text-amber-300 transition-colors mb-2">日本三名園＆大名庭園を望む老舗旅館×ふるさと納税完全ガイド</h3>
              <p className="text-xs text-stone-400 leading-relaxed">
                兼六園・後楽園・偕楽園の四季折々の庭園美を愛でる歴史宿。
              </p>
            </div>
            <span className="text-xs font-semibold text-amber-400 mt-4 block">記事を読む →</span>
          </Link>
          
          <Link
            key="1"
            href="/furusato-tax-oceanfront-wave-sound-healing-stay/"
            className="p-5 rounded-2xl bg-stone-950/60 border border-stone-800 hover:border-amber-500/40 transition-colors group flex flex-col justify-between"
          >
            <div>
              <h3 className="text-sm font-bold text-stone-200 group-hover:text-amber-300 transition-colors mb-2">絶景オーシャンフロント×波音ヒーリングの海宿ふるさと納税完全ガイド</h3>
              <p className="text-xs text-stone-400 leading-relaxed">
                稲取・南房総・読谷村の全室オーシャンビューと潮騒露天。
              </p>
            </div>
            <span className="text-xs font-semibold text-amber-400 mt-4 block">記事を読む →</span>
          </Link>
          
          <Link
            key="2"
            href="/furusato-tax-ise-kumano-sacred-power-spot-stay/"
            className="p-5 rounded-2xl bg-stone-950/60 border border-stone-800 hover:border-amber-500/40 transition-colors group flex flex-col justify-between"
          >
            <div>
              <h3 className="text-sm font-bold text-stone-200 group-hover:text-amber-300 transition-colors mb-2">お伊勢参り＆熊野古道×聖地巡礼・門前宿ガイド</h3>
              <p className="text-xs text-stone-400 leading-relaxed">
                伊勢神宮・熊野三山・出雲大社の祈願ステイ。
              </p>
            </div>
            <span className="text-xs font-semibold text-amber-400 mt-4 block">記事を読む →</span>
          </Link>
          
        </div>
      </section>
    
      <div className="max-w-5xl mx-auto px-4 sm:px-6 my-8">
        <ShareButtons title={"日本三景の絶景オーシャンビュー宿×ふるさと納税厳選ガイド松島・天橋立・安芸の宮島の名門旅館"} url={"https://croud-travel.pages.dev/furusato-tax-three-scenic-views-heritage-stay/"} />
      </div>
      
      {/* ❓ よくある質問 FAQ（構造化データ＆表示部） */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "FAQPage",
            "mainEntity": [
              {
                "@type": "Question",
                "name": "すでに予約している宿泊にもふるさと納税クーポンは使えますか？",
                "acceptedAnswer": {
                  "@type": "Answer",
                  "text": "はい、楽天トラベルでは予約完了後でもチェックイン前日23:59まで「あとからクーポン適用」が可能です。"
                }
              },
              {
                "@type": "Question",
                "name": "ワンストップ特例申請の締め切りはいつですか？",
                "acceptedAnswer": {
                  "@type": "Answer",
                  "text": "寄付した翌年の1月10日必着です。遅れた場合は確定申告を行うことで税金控除を受けられます。"
                }
              },
              {
                "@type": "Question",
                "name": "宿泊クーポンの有効期限はどのくらいありますか？",
                "acceptedAnswer": {
                  "@type": "Answer",
                  "text": "利用開始日（原則として寄付日の翌々日）から3年間有効です。年末に寄付して翌年・翌々年の旅行に利用できます。"
                }
              }
            ]
          })
        }}
      />
      {/* 📊 【楽天トラベル公式連携】宿泊クーポン額面＆有効期限早見表（一般的仕組み） */}
      <section className="my-8 max-w-5xl mx-auto px-4 sm:px-6">
        <div className="bg-stone-900 border border-stone-800 rounded-2xl p-6 space-y-3">
          <div className="border-b border-stone-800 pb-2">
            <h3 className="text-base md:text-lg font-bold text-amber-300">
              【制度の仕組み】楽天ふるさと納税 宿泊クーポン額面早見表
            </h3>
            <p className="text-xs text-amber-400/90 mt-1">
              ※これは楽天トラベルクーポンの一般的な仕組みの早見表です。実際の寄付額の区分・ラインナップは自治体ごとに異なります。
            </p>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-xs text-left border-collapse border border-stone-800 min-w-[500px] text-stone-300">
              <thead>
                <tr className="bg-stone-950 text-amber-200 font-bold">
                  <th className="border border-stone-800 p-2.5">代表的な寄付金額</th>
                  <th className="border border-stone-800 p-2.5">宿泊クーポン額面（最大30%分）</th>
                  <th className="border border-stone-800 p-2.5">実質自己負担</th>
                  <th className="border border-stone-800 p-2.5">有効期限</th>
                  <th className="border border-stone-800 p-2.5">予約後適用</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-stone-800">
                <tr>
                  <td className="border border-stone-800 p-2 font-mono">10,000円</td>
                  <td className="border border-stone-800 p-2 font-mono font-bold text-amber-300">3,000円分</td>
                  <td className="border border-stone-800 p-2 font-mono" rowSpan={5}>2,000円※</td>
                  <td className="border border-stone-800 p-2 text-xs" rowSpan={5}>利用開始日（寄付翌々日）から3年間</td>
                  <td className="border border-stone-800 p-2 font-bold text-emerald-400" rowSpan={5}>◯ 可能<br/><span className="text-[10px] font-normal text-stone-400">（前日23:59迄・一部除外あり）</span></td>
                </tr>
                <tr>
                  <td className="border border-stone-800 p-2 font-mono">20,000円</td>
                  <td className="border border-stone-800 p-2 font-mono font-bold text-amber-300">6,000円分</td>
                </tr>
                <tr>
                  <td className="border border-stone-800 p-2 font-mono">30,000円</td>
                  <td className="border border-stone-800 p-2 font-mono font-bold text-amber-300">9,000円分</td>
                </tr>
                <tr>
                  <td className="border border-stone-800 p-2 font-mono">50,000円</td>
                  <td className="border border-stone-800 p-2 font-mono font-bold text-amber-300">15,000円分</td>
                </tr>
                <tr>
                  <td className="border border-stone-800 p-2 font-mono">100,000円</td>
                  <td className="border border-stone-800 p-2 font-mono font-bold text-amber-300">30,000円分</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p className="text-[11px] text-stone-500">※上限内なら年間何自治体に寄付しても実質負担は合計2,000円。有効期限は楽天トラベル公式定義に基づき利用開始日（原則寄付日の翌々日）から3年間有効。チェックイン前日23:59まであとから割引適用可能です（東横インなど一部除外あり）。</p>
        </div>
      </section>
    
      
      {/* 📊 【楽天トラベル公式連携】宿泊クーポン額面＆有効期限早見表 */}
      <section className="my-8 max-w-5xl mx-auto px-4 sm:px-6">
        <div className="bg-stone-900 border border-stone-800 rounded-2xl p-6 space-y-3">
          <h3 className="text-base md:text-lg font-bold text-amber-300 border-b border-stone-800 pb-2">
            【寄付額別】ふるさと納税 宿泊クーポン額面＆有効期限早見表
          </h3>
          <div className="overflow-x-auto">
            <table className="w-full text-xs text-left border-collapse border border-stone-800 min-w-[500px] text-stone-300">
              <thead>
                <tr className="bg-stone-950 text-amber-200 font-bold">
                  <th className="border border-stone-800 p-2.5">寄付金額</th>
                  <th className="border border-stone-800 p-2.5">宿泊クーポン額面（最大30%分）</th>
                  <th className="border border-stone-800 p-2.5">実質自己負担</th>
                  <th className="border border-stone-800 p-2.5">有効期限</th>
                  <th className="border border-stone-800 p-2.5">予約後適用</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-stone-800">
                <tr>
                  <td className="border border-stone-800 p-2 font-mono">10,000円</td>
                  <td className="border border-stone-800 p-2 font-mono font-bold text-amber-300">3,000円分</td>
                  <td className="border border-stone-800 p-2 font-mono" rowSpan={4}>2,000円※</td>
                  <td className="border border-stone-800 p-2" rowSpan={4}>最大3年間</td>
                  <td className="border border-stone-800 p-2 font-bold text-emerald-400" rowSpan={4}>◯ 可能</td>
                </tr>
                <tr>
                  <td className="border border-stone-800 p-2 font-mono">30,000円</td>
                  <td className="border border-stone-800 p-2 font-mono font-bold text-amber-300">9,000円分</td>
                </tr>
                <tr>
                  <td className="border border-stone-800 p-2 font-mono">50,000円</td>
                  <td className="border border-stone-800 p-2 font-mono font-bold text-amber-300">15,000円分</td>
                </tr>
                <tr>
                  <td className="border border-stone-800 p-2 font-mono">100,000円</td>
                  <td className="border border-stone-800 p-2 font-mono font-bold text-amber-300">30,000円分</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p className="text-[11px] text-stone-500">※上限内なら年間何自治体に寄付しても実質負担は合計2,000円。チェックイン前日まであとから割引適用可能です。</p>
        </div>
      </section>
    
      <HubRelatedPosts currentSlug="furusato-tax-three-scenic-views-heritage-stay" />
</div>
  );
}
