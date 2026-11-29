import ShareButtons from "@/app/components/ShareButtons";
import HubRelatedPosts from "@/app/components/HubRelatedPosts";
import { Metadata } from 'next';
import Link from 'next/link';

export const metadata: Metadata = {
  title: '日本三大薬湯＆奇跡の濃厚湯治宿×ふるさと納税厳選ガイド有馬・草津・松之山の名湯治体験',
  description: '温泉療養の最高峰！兵庫有馬温泉の含鉄強塩泉金泉、群馬草津温泉の強酸性天下の名湯、新潟十日町松之山温泉の太古の化石海水ジオ温泉。数多くの文人や湯治客を癒やし続けてきた「日本三大薬湯」を楽天ふるさと納税宿泊クーポンでお得に巡る完全ガイド。',
  keywords: ["日本三大薬湯", "奇跡の濃厚湯治宿×ふるさと納税", "2026年最新", "有馬", "草津", "松之山の名湯治体験", "温泉宿"],
  alternates: {
    canonical: "https://croud-travel.pages.dev/furusato-tax-three-great-medicinal-baths-onsen-stay/"
  },
  openGraph: {
    title: '日本三大薬湯＆奇跡の濃厚湯治宿×ふるさと納税厳選ガイド有馬・草津・松之山の名湯治体験',
    description: '温泉療養の最高峰！兵庫有馬温泉の含鉄強塩泉金泉、群馬草津温泉の強酸性天下の名湯、新潟十日町松之山温泉の太古の化石海水ジオ温泉。数多くの文人や湯治客を癒やし続けてきた「日本三大薬湯」を楽天ふるさと納税宿泊クーポンでお得に巡る完全ガイド。',
    url: 'https://croud-travel.pages.dev/furusato-tax-three-great-medicinal-baths-onsen-stay/',
    type: 'article',
    siteName: '旅宿クラウド'
  }
};

export default function FurusatoFeaturePage() {
  const officialFurusatoAffUrl = 'https://hb.afl.rakuten.co.jp/hgc/54d2a438.4bc4abc2.54d2a439.aa1be583/?pc=https%3A%2F%2Ftravel.rakuten.co.jp%2Fspecial%2Ffurusato%2F';


  const jsonLdArticle = {
    "@context": "https://schema.org",
    "@type": "Article",
    "headline": "日本三大薬湯＆奇跡の濃厚湯治宿×ふるさと納税完全ガイド【2026年最新】有馬・草津・松之山の名湯治体験",
    "description": "温泉療養の最高峰！兵庫有馬温泉の含鉄強塩泉金泉、群馬草津温泉の強酸性天下の名湯、新潟十日町松之山温泉の太古の化石海水ジオ温泉。数多くの文人や湯治客を癒やし続けてきた「日本三大薬湯」を楽天ふるさと納税宿泊クーポンでお得に巡る完全ガイド。",
    "url": "https://croud-travel.pages.dev/furusato-tax-three-great-medicinal-baths-onsen-stay/",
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
      { "@type": "ListItem", "position": 2, "name": "日本三大薬湯＆奇跡の濃厚湯治宿×ふるさと納税完全ガイド【2026年最新】有馬・草津・松之山の名湯治体験", "item": "https://croud-travel.pages.dev/furusato-tax-three-great-medicinal-baths-onsen-stay/" }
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
            <span>日本三大薬湯・本格濃厚湯治特集</span>
          </div>
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-black text-amber-100 tracking-tight leading-tight sm:leading-snug mb-6">日本三大薬湯＆奇跡の濃厚湯治宿×ふるさと納税ガイド</h1>
          <p className="text-base sm:text-lg lg:text-xl text-stone-300 max-w-3xl mx-auto leading-relaxed mb-8">
            日本全国に数千ある温泉地の中でも、群を抜く濃厚な有効成分と効能から「日本三大薬湯」と称される有馬温泉・草津温泉・松之山温泉。海水よりも塩分濃度が高く鉄分で赤褐色に染まる有馬の金泉、強力な殺菌力と毎分三万リットルの湧出量を誇る草津の酸性泉、そして太古の海水が地熱で温められた松之山の化石海水ジオ温泉。身体の芯までエネルギーが満ちる本格湯治の旅を、楽天ふるさと納税でお得に体験しましょう。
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
        <ShareButtons title={"日本三大薬湯＆奇跡の濃厚湯治宿×ふるさと納税厳選ガイド有馬・草津・松之山の名湯治体験"} url={"https://croud-travel.pages.dev/furusato-tax-three-great-medicinal-baths-onsen-stay/"} />
      </div>

      {/* メリット3選 */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 max-w-5xl mx-auto border-b border-stone-800">
        <h2 className="text-2xl sm:text-3xl font-black text-amber-100 text-center mb-10">五臓六腑に染み渡る大地のエネルギー。古より奇跡の効能と称えられた日本最高峰の薬効ステイ</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          
          <div key="0" className="p-6 rounded-2xl bg-stone-950/60 border border-stone-800">
            <div className="w-10 h-10 rounded-xl bg-amber-500/10 border border-amber-500/30 flex items-center justify-center text-amber-400 font-bold mb-4">
              01
            </div>
            <h3 className="text-lg font-bold text-stone-200 mb-2">基準値の数十倍！圧倒的な成分含有量を誇るホンモノの名湯</h3>
            <p className="text-xs sm:text-sm text-stone-400 leading-relaxed">
              一度浸かれば肌がピリリとする強酸性泉や、湯上がりのポカポカ感が翌朝まで持続する濃厚塩化物泉の圧倒的パワーを体感できます。
            </p>
          </div>
          
          <div key="1" className="p-6 rounded-2xl bg-stone-950/60 border border-stone-800">
            <div className="w-10 h-10 rounded-xl bg-amber-500/10 border border-amber-500/30 flex items-center justify-center text-amber-400 font-bold mb-4">
              02
            </div>
            <h3 className="text-lg font-bold text-stone-200 mb-2">歴史ある湯畑や外湯めぐり、湯もみ体験など温泉文化を満喫</h3>
            <p className="text-xs sm:text-sm text-stone-400 leading-relaxed">
              温泉街の情緒豊かな街歩きや、古くから伝わる湯守の作法・湯治文化に触れることで、心まで洗われる知的好奇心に満ちた滞在が叶います。
            </p>
          </div>
          
          <div key="2" className="p-6 rounded-2xl bg-stone-950/60 border border-stone-800">
            <div className="w-10 h-10 rounded-xl bg-amber-500/10 border border-amber-500/30 flex items-center justify-center text-amber-400 font-bold mb-4">
              03
            </div>
            <h3 className="text-lg font-bold text-stone-200 mb-2">神戸牛・上州牛・越後魚沼ご当地グルメと地酒の滋味会席</h3>
            <p className="text-xs sm:text-sm text-stone-400 leading-relaxed">
              身体を芯から癒やした後は、各名湯の地元が誇る高級ブランド牛や旬の山海の恵みを贅沢に使った会席ディナーに舌鼓を打てます。
            </p>
          </div>
          
        </div>
      </section>

      {/* エリア別 厳選ホテルリスト */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 max-w-5xl mx-auto">
        <div className="space-y-16">
          
          <div key="kusatsu_yakuto" className="space-y-8">
            <div className="border-l-4 border-amber-500 pl-4">
              <h2 className="text-2xl sm:text-3xl font-black text-amber-200 mb-2">群馬県草津町ふるさと納税：日本三大名泉・草津温泉の強酸性硫黄泉と湯畑散策名宿</h2>
              <p className="text-sm sm:text-base text-stone-300 leading-relaxed">
                pH2.1前後の強酸性で驚異の殺菌力を誇る草津温泉。湯けむり立ち上る湯畑を中心に、西の河原露天風呂や老舗旅館の内湯で、昔ながらの時間湯文化と上州牛会席を堪能できます。
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              
              <div
                key="31675"
                className="group flex flex-col rounded-2xl bg-stone-950/80 border border-stone-800 overflow-hidden hover:border-amber-500/40 transition-all duration-300"
              >
                <div className="relative aspect-[16/9] sm:aspect-[21/9] w-full overflow-hidden bg-stone-900">
                  <img
                    src="https://img.travel.rakuten.co.jp/share/HOTEL/31675/31675.jpg"
                    alt="草津温泉　中村屋旅館＜群馬県＞"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    loading="eager" fetchPriority="high"
                  />
                  <div className="absolute top-2 right-2 px-2.5 py-1 rounded-lg bg-stone-900/80 backdrop-blur border border-stone-700 text-amber-400 text-xs font-bold">
                    ★ 4.78 (581件)
                  </div>
                </div>

                <div className="p-5 flex flex-col flex-1">
                  <span className="text-[11px] text-amber-400 font-semibold mb-1">
                    群馬県吾妻郡草津町草津98
                  </span>
                  <h3 className="text-base font-bold text-stone-100 group-hover:text-amber-300 transition-colors mb-2">草津温泉　中村屋旅館＜群馬県＞</h3>
                  <p className="text-xs text-stone-400 mb-4">
                    2024シルバーアワード受賞☆看板猫のなかにゃんずがお出迎え！/湯畑まで30秒♪
                  </p>
                  
                  <div className="mt-auto pt-4 border-t border-stone-800/80 flex items-center justify-between">
                    <div>
                      <span className="text-[10px] text-stone-400 block">参考最安料金</span>
                      <span className="text-sm font-black text-amber-400">
                        ¥11,900〜
                      </span>
                    </div>
                    <a
                      href="https://hb.afl.rakuten.co.jp/hgc/54d2a438.4bc4abc2.54d2a439.aa1be583/?pc=https%3A%2F%2Ftravel.rakuten.co.jp%2FHOTEL%2F31675%2F31675.html"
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
                key="136294"
                className="group flex flex-col rounded-2xl bg-stone-950/80 border border-stone-800 overflow-hidden hover:border-amber-500/40 transition-all duration-300"
              >
                <div className="relative aspect-[16/9] sm:aspect-[21/9] w-full overflow-hidden bg-stone-900">
                  <img
                    src="https://img.travel.rakuten.co.jp/share/HOTEL/136294/136294.jpg"
                    alt="草津温泉　松坂屋旅館＜群馬県＞"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    loading="lazy"
                  />
                  <div className="absolute top-2 right-2 px-2.5 py-1 rounded-lg bg-stone-900/80 backdrop-blur border border-stone-700 text-amber-400 text-xs font-bold">
                    ★ 4.16 (60件)
                  </div>
                </div>

                <div className="p-5 flex flex-col flex-1">
                  <span className="text-[11px] text-amber-400 font-semibold mb-1">
                    群馬県吾妻郡草津町178-4
                  </span>
                  <h3 className="text-base font-bold text-stone-100 group-hover:text-amber-300 transition-colors mb-2">草津温泉　松坂屋旅館＜群馬県＞</h3>
                  <p className="text-xs text-stone-400 mb-4">
                    湯畑源泉とヒノキ（檜）のお風呂。湯治滞在歓迎。湯畑源泉の貸切風呂とおふくろの味、素泊まりも大歓迎！！
                  </p>
                  
                  <div className="mt-auto pt-4 border-t border-stone-800/80 flex items-center justify-between">
                    <div>
                      <span className="text-[10px] text-stone-400 block">参考最安料金</span>
                      <span className="text-sm font-black text-amber-400">
                        ¥6,000〜
                      </span>
                    </div>
                    <a
                      href="https://hb.afl.rakuten.co.jp/hgc/54d2a438.4bc4abc2.54d2a439.aa1be583/?pc=https%3A%2F%2Ftravel.rakuten.co.jp%2FHOTEL%2F136294%2F136294.html"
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
                key="108634"
                className="group flex flex-col rounded-2xl bg-stone-950/80 border border-stone-800 overflow-hidden hover:border-amber-500/40 transition-all duration-300"
              >
                <div className="relative aspect-[16/9] sm:aspect-[21/9] w-full overflow-hidden bg-stone-900">
                  <img
                    src="https://img.travel.rakuten.co.jp/share/HOTEL/108634/108634.jpg"
                    alt="草津温泉　源泉かけ流しの宿　ひのき亭　牧水"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    loading="lazy"
                  />
                  <div className="absolute top-2 right-2 px-2.5 py-1 rounded-lg bg-stone-900/80 backdrop-blur border border-stone-700 text-amber-400 text-xs font-bold">
                    ★ 4.37 (189件)
                  </div>
                </div>

                <div className="p-5 flex flex-col flex-1">
                  <span className="text-[11px] text-amber-400 font-semibold mb-1">
                    群馬県吾妻郡草津町草津19-9
                  </span>
                  <h3 className="text-base font-bold text-stone-100 group-hover:text-amber-300 transition-colors mb-2">草津温泉　源泉かけ流しの宿　ひのき亭　牧水</h3>
                  <p className="text-xs text-stone-400 mb-4">
                    草津温泉にある全室木曽檜で数寄屋造の純和風旅館。源泉かけ流しの3つの無料貸切風呂
                  </p>
                  
                  <div className="mt-auto pt-4 border-t border-stone-800/80 flex items-center justify-between">
                    <div>
                      <span className="text-[10px] text-stone-400 block">参考最安料金</span>
                      <span className="text-sm font-black text-amber-400">
                        ¥10,500〜
                      </span>
                    </div>
                    <a
                      href="https://hb.afl.rakuten.co.jp/hgc/54d2a438.4bc4abc2.54d2a439.aa1be583/?pc=https%3A%2F%2Ftravel.rakuten.co.jp%2FHOTEL%2F108634%2F108634.html"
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
            
          <div key="arima_yakuto" className="space-y-8">
            <div className="border-l-4 border-amber-500 pl-4">
              <h2 className="text-2xl sm:text-3xl font-black text-amber-200 mb-2">兵庫県神戸市ふるさと納税：日本最古の名湯・有馬温泉の含鉄強塩泉「金泉」と極上神戸牛宿</h2>
              <p className="text-sm sm:text-base text-stone-300 leading-relaxed">
                深さ約60kmの地殻深くから自噴する有馬の金泉。塩分が肌に皮膜を作って驚異の保温力を誇り、太閤秀吉も愛した歴史情緒と世界最高峰の神戸牛ステーキを心ゆくまで味わえます。
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              
              <div
                key="1206"
                className="group flex flex-col rounded-2xl bg-stone-950/80 border border-stone-800 overflow-hidden hover:border-amber-500/40 transition-all duration-300"
              >
                <div className="relative aspect-[16/9] sm:aspect-[21/9] w-full overflow-hidden bg-stone-900">
                  <img
                    src="https://img.travel.rakuten.co.jp/share/HOTEL/1206/1206.jpg"
                    alt="神戸牛と有馬温泉　天然金泉・銀泉の宿　有馬御苑"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    loading="lazy"
                  />
                  <div className="absolute top-2 right-2 px-2.5 py-1 rounded-lg bg-stone-900/80 backdrop-blur border border-stone-700 text-amber-400 text-xs font-bold">
                    ★ 4.39 (2796件)
                  </div>
                </div>

                <div className="p-5 flex flex-col flex-1">
                  <span className="text-[11px] text-amber-400 font-semibold mb-1">
                    兵庫県神戸市北区有馬町1296
                  </span>
                  <h3 className="text-base font-bold text-stone-100 group-hover:text-amber-300 transition-colors mb-2">神戸牛と有馬温泉　天然金泉・銀泉の宿　有馬御苑</h3>
                  <p className="text-xs text-stone-400 mb-4">
                    【楽天ゴールド＆日本の宿アワード受賞】部屋食プラン多数★温泉街すぐ！金銀２種の温泉と神戸牛が自慢♪
                  </p>
                  
                  <div className="mt-auto pt-4 border-t border-stone-800/80 flex items-center justify-between">
                    <div>
                      <span className="text-[10px] text-stone-400 block">参考最安料金</span>
                      <span className="text-sm font-black text-amber-400">
                        ¥9,900〜
                      </span>
                    </div>
                    <a
                      href="https://hb.afl.rakuten.co.jp/hgc/54d2a438.4bc4abc2.54d2a439.aa1be583/?pc=https%3A%2F%2Ftravel.rakuten.co.jp%2FHOTEL%2F1206%2F1206.html"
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
                key="111249"
                className="group flex flex-col rounded-2xl bg-stone-950/80 border border-stone-800 overflow-hidden hover:border-amber-500/40 transition-all duration-300"
              >
                <div className="relative aspect-[16/9] sm:aspect-[21/9] w-full overflow-hidden bg-stone-900">
                  <img
                    src="https://img.travel.rakuten.co.jp/share/HOTEL/111249/111249.jpg"
                    alt="有馬温泉　四季の彩　旅篭　客前料理と全室金泉露天付の湯籠り宿"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    loading="lazy"
                  />
                  <div className="absolute top-2 right-2 px-2.5 py-1 rounded-lg bg-stone-900/80 backdrop-blur border border-stone-700 text-amber-400 text-xs font-bold">
                    ★ 4.75 (83件)
                  </div>
                </div>

                <div className="p-5 flex flex-col flex-1">
                  <span className="text-[11px] text-amber-400 font-semibold mb-1">
                    兵庫県神戸市北区有馬町東門口1389-3
                  </span>
                  <h3 className="text-base font-bold text-stone-100 group-hover:text-amber-300 transition-colors mb-2">有馬温泉　四季の彩　旅篭　客前料理と全室金泉露天付の湯籠り宿</h3>
                  <p className="text-xs text-stone-400 mb-4">
                    全6室金泉露天風呂付客室。2023年3月リニューアルオープン（ご予約はＷＥＢ予約のみ受付）
                  </p>
                  
                  <div className="mt-auto pt-4 border-t border-stone-800/80 flex items-center justify-between">
                    <div>
                      <span className="text-[10px] text-stone-400 block">参考最安料金</span>
                      <span className="text-sm font-black text-amber-400">
                        ¥55,000〜
                      </span>
                    </div>
                    <a
                      href="https://hb.afl.rakuten.co.jp/hgc/54d2a438.4bc4abc2.54d2a439.aa1be583/?pc=https%3A%2F%2Ftravel.rakuten.co.jp%2FHOTEL%2F111249%2F111249.html"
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
                key="80573"
                className="group flex flex-col rounded-2xl bg-stone-950/80 border border-stone-800 overflow-hidden hover:border-amber-500/40 transition-all duration-300"
              >
                <div className="relative aspect-[16/9] sm:aspect-[21/9] w-full overflow-hidden bg-stone-900">
                  <img
                    src="https://img.travel.rakuten.co.jp/share/HOTEL/80573/80573.jpg"
                    alt="神戸有馬温泉　元湯龍泉閣～赤ちゃんも楽しめるお部屋食の宿～"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    loading="lazy"
                  />
                  <div className="absolute top-2 right-2 px-2.5 py-1 rounded-lg bg-stone-900/80 backdrop-blur border border-stone-700 text-amber-400 text-xs font-bold">
                    ★ 4.57 (683件)
                  </div>
                </div>

                <div className="p-5 flex flex-col flex-1">
                  <span className="text-[11px] text-amber-400 font-semibold mb-1">
                    兵庫県神戸市北区有馬町ウツギ谷1663
                  </span>
                  <h3 className="text-base font-bold text-stone-100 group-hover:text-amber-300 transition-colors mb-2">神戸有馬温泉　元湯龍泉閣～赤ちゃんも楽しめるお部屋食の宿～</h3>
                  <p className="text-xs text-stone-400 mb-4">
                    有馬温泉の家族で楽しめる源泉宿。ご夕食はお部屋食で。室内プールなど設備も充実！
                  </p>
                  
                  <div className="mt-auto pt-4 border-t border-stone-800/80 flex items-center justify-between">
                    <div>
                      <span className="text-[10px] text-stone-400 block">参考最安料金</span>
                      <span className="text-sm font-black text-amber-400">
                        ¥12,100〜
                      </span>
                    </div>
                    <a
                      href="https://hb.afl.rakuten.co.jp/hgc/54d2a438.4bc4abc2.54d2a439.aa1be583/?pc=https%3A%2F%2Ftravel.rakuten.co.jp%2FHOTEL%2F80573%2F80573.html"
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
            
          <div key="matsunoyama_yakuto" className="space-y-8">
            <div className="border-l-4 border-amber-500 pl-4">
              <h2 className="text-2xl sm:text-3xl font-black text-amber-200 mb-2">新潟県十日町市ふるさと納税：太古の海水が閉じ込められた奇跡のジオ温泉・松之山温泉と雪国ご馳走宿</h2>
              <p className="text-sm sm:text-base text-stone-300 leading-relaxed">
                約1,200万年前の化石海水が高温で湧き出る松之山温泉。ホウ酸含有量は日本一を誇り、切り傷や美肌に驚異的な効能を発揮。棚田米と越後の山菜・地酒に心満たされる隠れ湯治旅です。
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              
              <div
                key="153680"
                className="group flex flex-col rounded-2xl bg-stone-950/80 border border-stone-800 overflow-hidden hover:border-amber-500/40 transition-all duration-300"
              >
                <div className="relative aspect-[16/9] sm:aspect-[21/9] w-full overflow-hidden bg-stone-900">
                  <img
                    src="https://img.travel.rakuten.co.jp/share/HOTEL/153680/153680.jpg"
                    alt="松之山温泉　和泉屋　＜新潟県＞"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    loading="lazy"
                  />
                  <div className="absolute top-2 right-2 px-2.5 py-1 rounded-lg bg-stone-900/80 backdrop-blur border border-stone-700 text-amber-400 text-xs font-bold">
                    ★ 4.65 (94件)
                  </div>
                </div>

                <div className="p-5 flex flex-col flex-1">
                  <span className="text-[11px] text-amber-400 font-semibold mb-1">
                    新潟県十日町市松之山湯本7-1
                  </span>
                  <h3 className="text-base font-bold text-stone-100 group-hover:text-amber-300 transition-colors mb-2">松之山温泉　和泉屋　＜新潟県＞</h3>
                  <p className="text-xs text-stone-400 mb-4">
                    5つの無料貸切風呂で日本三大薬湯・松之山温泉を独り占め！ベッドのある全5室の小さな小さな湯宿
                  </p>
                  
                  <div className="mt-auto pt-4 border-t border-stone-800/80 flex items-center justify-between">
                    <div>
                      <span className="text-[10px] text-stone-400 block">参考最安料金</span>
                      <span className="text-sm font-black text-amber-400">
                        ¥15,125〜
                      </span>
                    </div>
                    <a
                      href="https://hb.afl.rakuten.co.jp/hgc/54d2a438.4bc4abc2.54d2a439.aa1be583/?pc=https%3A%2F%2Ftravel.rakuten.co.jp%2FHOTEL%2F153680%2F153680.html"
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
                key="108273"
                className="group flex flex-col rounded-2xl bg-stone-950/80 border border-stone-800 overflow-hidden hover:border-amber-500/40 transition-all duration-300"
              >
                <div className="relative aspect-[16/9] sm:aspect-[21/9] w-full overflow-hidden bg-stone-900">
                  <img
                    src="https://img.travel.rakuten.co.jp/share/HOTEL/108273/108273.jpg"
                    alt="越後松之山温泉　凌雲閣"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    loading="lazy"
                  />
                  <div className="absolute top-2 right-2 px-2.5 py-1 rounded-lg bg-stone-900/80 backdrop-blur border border-stone-700 text-amber-400 text-xs font-bold">
                    ★ 4.14 (242件)
                  </div>
                </div>

                <div className="p-5 flex flex-col flex-1">
                  <span className="text-[11px] text-amber-400 font-semibold mb-1">
                    新潟県十日町市松之山天水越81
                  </span>
                  <h3 className="text-base font-bold text-stone-100 group-hover:text-amber-300 transition-colors mb-2">越後松之山温泉　凌雲閣</h3>
                  <p className="text-xs text-stone-400 mb-4">
                    本館は国の登録有形文化財。浴場は自家源泉「鏡の湯」、家族風呂は「鷹の湯」をかけ流し、２種の温泉有
                  </p>
                  
                  <div className="mt-auto pt-4 border-t border-stone-800/80 flex items-center justify-between">
                    <div>
                      <span className="text-[10px] text-stone-400 block">参考最安料金</span>
                      <span className="text-sm font-black text-amber-400">
                        ¥11,000〜
                      </span>
                    </div>
                    <a
                      href="https://hb.afl.rakuten.co.jp/hgc/54d2a438.4bc4abc2.54d2a439.aa1be583/?pc=https%3A%2F%2Ftravel.rakuten.co.jp%2FHOTEL%2F108273%2F108273.html"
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
                key="31236"
                className="group flex flex-col rounded-2xl bg-stone-950/80 border border-stone-800 overflow-hidden hover:border-amber-500/40 transition-all duration-300"
              >
                <div className="relative aspect-[16/9] sm:aspect-[21/9] w-full overflow-hidden bg-stone-900">
                  <img
                    src="https://img.travel.rakuten.co.jp/share/HOTEL/31236/31236.jpg"
                    alt="松之山温泉　酒の宿　玉城屋"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    loading="lazy"
                  />
                  <div className="absolute top-2 right-2 px-2.5 py-1 rounded-lg bg-stone-900/80 backdrop-blur border border-stone-700 text-amber-400 text-xs font-bold">
                    ★ 4.76 (137件)
                  </div>
                </div>

                <div className="p-5 flex flex-col flex-1">
                  <span className="text-[11px] text-amber-400 font-semibold mb-1">
                    新潟県十日町市松之山湯本13
                  </span>
                  <h3 className="text-base font-bold text-stone-100 group-hover:text-amber-300 transition-colors mb-2">松之山温泉　酒の宿　玉城屋</h3>
                  <p className="text-xs text-stone-400 mb-4">
                    日本三大薬湯松之山温泉源泉かけ流し。酒に寄り添う雪国キュイジーヌとともに玉城屋だけのペアリング体験を
                  </p>
                  
                  <div className="mt-auto pt-4 border-t border-stone-800/80 flex items-center justify-between">
                    <div>
                      <span className="text-[10px] text-stone-400 block">参考最安料金</span>
                      <span className="text-sm font-black text-amber-400">
                        ¥21,200〜
                      </span>
                    </div>
                    <a
                      href="https://hb.afl.rakuten.co.jp/hgc/54d2a438.4bc4abc2.54d2a439.aa1be583/?pc=https%3A%2F%2Ftravel.rakuten.co.jp%2FHOTEL%2F31236%2F31236.html"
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
            href="/furusato-tax-carbonated-spring-effervescent-onsen-stay/"
            className="p-5 rounded-2xl bg-stone-950/60 border border-stone-800 hover:border-amber-500/40 transition-colors group flex flex-col justify-between"
          >
            <div>
              <h3 className="text-sm font-bold text-stone-200 group-hover:text-amber-300 transition-colors mb-2">天然炭酸泉＆シュワシュワ美肌の湯宿×ふるさと納税完全ガイド</h3>
              <p className="text-xs text-stone-400 leading-relaxed">
                長湯・下呂・有馬の極上泡風呂。
              </p>
            </div>
            <span className="text-xs font-semibold text-amber-400 mt-4 block">記事を読む →</span>
          </Link>
          
          <Link
            key="1"
            href="/furusato-tax-three-major-bihada-hotspring-stay/"
            className="p-5 rounded-2xl bg-stone-950/60 border border-stone-800 hover:border-amber-500/40 transition-colors group flex flex-col justify-between"
          >
            <div>
              <h3 className="text-sm font-bold text-stone-200 group-hover:text-amber-300 transition-colors mb-2">日本三大美肌の湯×炭酸水素塩泉・美肌温泉ふるさと納税完全ガイド</h3>
              <p className="text-xs text-stone-400 leading-relaxed">
                嬉野・喜連川・玉造の名湯治宿。
              </p>
            </div>
            <span className="text-xs font-semibold text-amber-400 mt-4 block">記事を読む →</span>
          </Link>
          
          <Link
            key="2"
            href="/furusato-tax-secluded-canyon-isolated-onsen-stay/"
            className="p-5 rounded-2xl bg-stone-950/60 border border-stone-800 hover:border-amber-500/40 transition-colors group flex flex-col justify-between"
          >
            <div>
              <h3 className="text-sm font-bold text-stone-200 group-hover:text-amber-300 transition-colors mb-2">秘境・渓谷の一軒宿×ふるさと納税完全ガイド</h3>
              <p className="text-xs text-stone-400 leading-relaxed">
                黒部峡谷・祖谷・みちのく深山の完全遮断リトリート。
              </p>
            </div>
            <span className="text-xs font-semibold text-amber-400 mt-4 block">記事を読む →</span>
          </Link>
          
        </div>
      </section>
    
      <div className="max-w-5xl mx-auto px-4 sm:px-6 my-8">
        <ShareButtons title={"日本三大薬湯＆奇跡の濃厚湯治宿×ふるさと納税厳選ガイド有馬・草津・松之山の名湯治体験"} url={"https://croud-travel.pages.dev/furusato-tax-three-great-medicinal-baths-onsen-stay/"} />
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
    
      <HubRelatedPosts currentSlug="furusato-tax-three-great-medicinal-baths-onsen-stay" />
</div>
  );
}
