import ShareButtons from "@/app/components/ShareButtons";
import HubRelatedPosts from "@/app/components/HubRelatedPosts";
import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { ChevronRight, Star, MapPin, Tag, CheckCircle2, AlertCircle, Utensils, Mountain, Waves, Sparkles, Train } from 'lucide-react';
import { Metadata } from 'next';

export const metadata: Metadata = {
  alternates: {
    canonical: "https://croud-travel.pages.dev/autumn-budget-tottori-yonago-daisen-sakaiminato-crab-hotels-stay/",
  },

  title: '米子：国立公園大山の紅葉ドライブ拠点＆境港紅ずわいがに！1,000円台〜ホテル5選',
  description: '西日本屈指の名峰・伯耆富士「大山（だいせん）」の錦秋ブナ林と、水揚げ日本一・境港の紅ずわいがに！皆生温泉の海辺足湯。米子駅前で1泊1,000円台〜3,000円台で泊まれる超高コスパ宿5選。',
  openGraph: {
    title: "米子：国立公園大山の紅葉ドライブ拠点＆境港紅ずわいがに！1,000円台〜ホテル5選",
    description: "西日本屈指の名峰・伯耆富士「大山（だいせん）」の錦秋ブナ林と、水揚げ日本一・境港の紅ずわいがに！皆生温泉の海辺足湯。米子駅前で1泊1,000円台〜3,000円台で泊まれる超高コスパ宿5選。",
    type: "article",
  },
  twitter: {
    card: "summary_large_image",
    title: "米子：国立公園大山の紅葉ドライブ拠点＆境港紅ずわいがに！1,000円台〜ホテル5選",
    description: "西日本屈指の名峰・伯耆富士「大山（だいせん）」の錦秋ブナ林と、水揚げ日本一・境港の紅ずわいがに！皆生温泉の海辺足湯。米子駅前で1泊1,000円台〜3,000円台で泊まれる超高コスパ宿5選。",
  }
};

export default function AutumnBudgetYonagoHotelsPage() {
  return (
    <main className="min-h-screen bg-slate-50 text-slate-800 pb-24">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: "{\"@context\":\"https://schema.org\",\"@type\":\"Article\",\"headline\":\"米子：国立公園大山の紅葉ドライブ拠点＆境港紅ずわいがに！1,000円台〜ホテル5選\",\"description\":\"西日本屈指の名峰・伯耆富士「大山（だいせん）」の錦秋ブナ林と、水揚げ日本一・境港の紅ずわいがに！皆生温泉の海辺足湯。米子駅前で1泊1,000円台〜3,000円台で泊まれる超高コスパ宿5選。\",\"url\":\"https://croud-travel.pages.dev/autumn-budget-tottori-yonago-daisen-sakaiminato-crab-hotels-stay/\",\"datePublished\":\"2026-10-18T12:00:00+09:00\",\"dateModified\":\"2026-10-19T07:00:00+09:00\",\"author\":{\"@type\":\"Organization\",\"name\":\"日本全国・旅宿クラウド 編集部\",\"url\":\"https://croud-travel.pages.dev/\"},\"publisher\":{\"@type\":\"Organization\",\"name\":\"日本全国・旅宿クラウド\",\"logo\":{\"@type\":\"ImageObject\",\"url\":\"https://croud-travel.pages.dev/icon.png\"}}}" }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: "{\"@context\":\"https://schema.org\",\"@type\":\"BreadcrumbList\",\"itemListElement\":[{\"@type\":\"ListItem\",\"position\":1,\"name\":\"ホーム\",\"item\":\"https://croud-travel.pages.dev/\"},{\"@type\":\"ListItem\",\"position\":2,\"name\":\"特集一覧\",\"item\":\"https://croud-travel.pages.dev/features/\"},{\"@type\":\"ListItem\",\"position\":3,\"name\":\"米子：国立公園大山の紅葉ドライブ拠点＆境港紅ずわいがに！1,000円台〜ホテル5選\",\"item\":\"https://croud-travel.pages.dev/autumn-budget-tottori-yonago-daisen-sakaiminato-crab-hotels-stay/\"}]}" }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: "{\"@context\":\"https://schema.org\",\"@type\":\"ItemList\",\"name\":\"米子：国立公園大山の紅葉ドライブ拠点＆境港紅ずわいがに！1,000円台〜ホテル5選\",\"numberOfItems\":9,\"itemListElement\":[{\"@type\":\"ListItem\",\"position\":1,\"name\":\"ホテル真田\",\"url\":\"https://croud-travel.pages.dev/autumn-budget-tottori-yonago-daisen-sakaiminato-crab-hotels-stay/\"},{\"@type\":\"ListItem\",\"position\":2,\"name\":\"ホテルハーベストイン米子\",\"url\":\"https://croud-travel.pages.dev/autumn-budget-tottori-yonago-daisen-sakaiminato-crab-hotels-stay/\"},{\"@type\":\"ListItem\",\"position\":3,\"name\":\"スーパーホテル米子駅前\",\"url\":\"https://croud-travel.pages.dev/autumn-budget-tottori-yonago-daisen-sakaiminato-crab-hotels-stay/\"},{\"@type\":\"ListItem\",\"position\":4,\"name\":\"グリーンリッチホテル米子駅前　人工温泉・二股湯の華\",\"url\":\"https://croud-travel.pages.dev/autumn-budget-tottori-yonago-daisen-sakaiminato-crab-hotels-stay/\"},{\"@type\":\"ListItem\",\"position\":5,\"name\":\"米子ニューアーバンホテル\",\"url\":\"https://croud-travel.pages.dev/autumn-budget-tottori-yonago-daisen-sakaiminato-crab-hotels-stay/\"},{\"@type\":\"ListItem\",\"position\":6,\"name\":\"鳥取砂丘\",\"url\":\"https://croud-travel.pages.dev/autumn-budget-tottori-yonago-daisen-sakaiminato-crab-hotels-stay/\"},{\"@type\":\"ListItem\",\"position\":7,\"name\":\"水木しげるロード（境港）\",\"url\":\"https://croud-travel.pages.dev/autumn-budget-tottori-yonago-daisen-sakaiminato-crab-hotels-stay/\"},{\"@type\":\"ListItem\",\"position\":8,\"name\":\"大山（伯耆富士）\",\"url\":\"https://croud-travel.pages.dev/autumn-budget-tottori-yonago-daisen-sakaiminato-crab-hotels-stay/\"},{\"@type\":\"ListItem\",\"position\":9,\"name\":\"浦富海岸（うらどみかいがん）\",\"url\":\"https://croud-travel.pages.dev/autumn-budget-tottori-yonago-daisen-sakaiminato-crab-hotels-stay/\"}]}" }} />
      {/* パンくずリスト */}
      <div className="bg-white border-b border-slate-200">
        <div className="max-w-5xl mx-auto px-4 py-3 text-xs text-slate-500 flex items-center space-x-2 overflow-x-auto whitespace-nowrap">
          <Link href="/" className="hover:text-teal-600 transition">ホーム</Link>
          <ChevronRight className="w-3.5 h-3.5 text-slate-400 shrink-0" />
          <Link href="/#autumn-features" className="hover:text-teal-600 transition">秋の特集一覧</Link>
          <ChevronRight className="w-3.5 h-3.5 text-slate-400 shrink-0" />
          <span className="text-slate-800 font-medium">米子 大山紅葉・境港カニ 格安宿5選</span>
        </div>
      </div>

      {/* ヒーローセクション */}
      <section className="relative bg-gradient-to-br from-teal-950 via-slate-900 to-emerald-950 text-white py-16 px-4">
        <div className="max-w-4xl mx-auto text-center space-y-4">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-teal-500/20 text-teal-300 text-xs font-semibold tracking-wider border border-teal-400/30">
            <Sparkles className="w-3.5 h-3.5" />
            <span>名峰大山の錦秋ブナ林＆境港紅ずわいがに</span>
          </div>
          <h1 className="text-2xl md:text-4xl font-extrabold tracking-tight leading-snug">「米子」大山の紅葉＆境港カニを満喫！<br className="hidden sm:inline" />1,000円台〜泊まれる格安・高コスパ宿5選</h1>
        <div className="my-2 flex items-center justify-center gap-2">
          <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded text-[11px] font-bold bg-stone-800 text-amber-400 border border-amber-500/30">
            <span>PR</span>
            <span>※本記事にはプロモーション（広告）が含まれています。</span>
          </span>
          <span className="text-xs text-stone-400 ml-2">最終更新日: 2026年11月30日</span>
        </div>
          <p className="text-sm md:text-base text-teal-100/90 max-w-2xl mx-auto leading-relaxed">
            西日本最大級のブナ天然林が黄金色と深紅に染まる「伯耆大山（ほうきだいせん）」の鍵掛峠パノラマビュー！そして9月解禁で今が旬の境港水揚げ「紅ずわいがに」や境港サーモン。大山ドライブと皆生温泉への玄関口・米子駅前で、1,000円台から泊まれる破格の良質ホテルを厳選！
          </p>
        </div>
      </section>
      <div className="max-w-5xl mx-auto px-4 sm:px-6 my-6">
        <ShareButtons title={"米子：国立公園大山の紅葉ドライブ拠点＆境港紅ずわいがに！1,000円台〜ホテル5選"} url={"https://croud-travel.pages.dev/autumn-budget-tottori-yonago-daisen-sakaiminato-crab-hotels-stay/"} />
      </div>

      {/* イントロダクション */}
      <section className="max-w-4xl mx-auto px-4 py-8">
        <div className="bg-white rounded-2xl p-6 border border-slate-200 shadow-sm space-y-4">
          <h2 className="text-lg font-bold text-slate-900 flex items-center gap-2"><Utensils className="w-5 h-5 text-teal-600" />
            宿泊代1,000円〜3,000円台！浮いた予算で境港の茹でたて紅ずわいがに一杯丸ごと</h2>
          <p className="text-sm text-slate-600 leading-relaxed">
            皆生温泉の高級旅館は秋に高騰しますが、JR米子駅前に泊まれば1,000円台〜3,000円台で快適なホテルを確保可能。路線バスでわずか20分で皆生温泉の日帰り入浴や海辺の足湯に行けるため、温泉情緒も格安で味わえます。浮いた予算で境港水産物直売センターで新鮮なカニや大山地鶏・大山牛を贅沢に味わいましょう。
          </p>
        </div>
      </section>

      
        
        {/* 宿一覧 */}
      <section className="max-w-4xl mx-auto px-4 space-y-8">
        {/* 宿1 */}
        <div className="bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-sm hover:shadow-md transition">
          <div className="p-6 space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 pb-3">
              <span className="px-2.5 py-1 bg-teal-100 text-teal-800 text-xs font-bold rounded-md">衝撃の1,000円台・駅前すぐ</span>
              <div className="flex items-center gap-1 text-amber-500 font-bold text-sm">
                <Star className="w-4 h-4 fill-current" />
                <span>{4.25}</span>
                <span className="text-slate-400 text-xs font-normal">（破格1,000円台）</span>
              </div>
            </div>
            <h3 className="text-xl font-bold text-slate-900 leading-snug">ホテル真田</h3>
            <div className="flex items-center gap-2 text-xs text-slate-500">
              <MapPin className="w-3.5 h-3.5 text-slate-400 shrink-0" />
              <span>米子</span>
            </div>
            <div className="grid md:grid-cols-2 gap-4 pt-2">
              <div className="relative aspect-video rounded-xl overflow-hidden bg-slate-100">
                <Image src="https://img.travel.rakuten.co.jp/share/HOTEL/19434/19434.jpg" alt="ホテル真田" fill className="object-cover" unoptimized />
              </div>
              <div className="flex flex-col justify-between space-y-3">
                <p className="text-xs text-slate-600 leading-relaxed">
                  JR米子駅より徒歩3分。1泊1,990円〜という驚天動地のプライス！清潔な客室と親切なフロント対応でクチコミ★4.25を獲得している、全国トップクラスの奇跡の高コスパ宿です。
                </p>
                <div className="bg-slate-50 p-3 rounded-xl border border-slate-100">
                  <div className="text-xs text-slate-500">最安参考料金（1名利用時）</div>
                  <div className="text-lg font-black text-rose-600">¥1,990<span className="text-xs font-normal text-slate-500">〜 / 人</span></div>
                </div>
              </div>
            </div>
            <div className="pt-2">
              <a href="https://hb.afl.rakuten.co.jp/hgc/54d2a438.4bc4abc2.54d2a439.aa1be583/?pc=https%3A%2F%2Ftravel.rakuten.co.jp%2FHOTEL%2F19434%2F19434.html" target="_blank" rel="sponsored noopener noreferrer" className="block w-full py-3 bg-gradient-to-r from-teal-600 to-emerald-600 hover:from-teal-700 hover:to-emerald-700 text-white font-bold text-center rounded-xl transition shadow-sm">
                楽天トラベルでプラン・空室を見る
              </a>
            </div>
          </div>
        </div>

        {/* 宿2 */}
        <div className="bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-sm hover:shadow-md transition">
          <div className="p-6 space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 pb-3">
              <span className="px-2.5 py-1 bg-blue-100 text-blue-800 text-xs font-bold rounded-md">ヨーロピアン調・米子駅直結感覚</span>
              <div className="flex items-center gap-1 text-amber-500 font-bold text-sm">
                <Star className="w-4 h-4 fill-current" />
                <span>{4.03}</span>
                <span className="text-slate-400 text-xs font-normal">（駅前至便）</span>
              </div>
            </div>
            <h3 className="text-xl font-bold text-slate-900 leading-snug">ホテルハーベストイン米子</h3>
            <div className="flex items-center gap-2 text-xs text-slate-500">
              <MapPin className="w-3.5 h-3.5 text-slate-400 shrink-0" />
              <span>米子</span>
            </div>
            <div className="grid md:grid-cols-2 gap-4 pt-2">
              <div className="relative aspect-video rounded-xl overflow-hidden bg-slate-100">
                <Image src="https://img.travel.rakuten.co.jp/share/HOTEL/814/814.jpg" alt="ホテルハーベストイン米子" fill className="object-cover" unoptimized />
              </div>
              <div className="flex flex-col justify-between space-y-3">
                <p className="text-xs text-slate-600 leading-relaxed">
                  米子駅前に位置する優雅なヨーロピアン調ホテル。広々としたロビーと清潔感あふれる客室で、大山観光や境港へのアクセス拠点に抜群の利便性を誇ります。
                </p>
                <div className="bg-slate-50 p-3 rounded-xl border border-slate-100">
                  <div className="text-xs text-slate-500">最安参考料金（1名利用時）</div>
                  <div className="text-lg font-black text-rose-600">¥3,740<span className="text-xs font-normal text-slate-500">〜 / 人</span></div>
                </div>
              </div>
            </div>
            <div className="pt-2">
              <a href="https://hb.afl.rakuten.co.jp/hgc/54d2a438.4bc4abc2.54d2a439.aa1be583/?pc=https%3A%2F%2Ftravel.rakuten.co.jp%2FHOTEL%2F814%2F814.html" target="_blank" rel="sponsored noopener noreferrer" className="block w-full py-3 bg-gradient-to-r from-teal-600 to-emerald-600 hover:from-teal-700 hover:to-emerald-700 text-white font-bold text-center rounded-xl transition shadow-sm">
                楽天トラベルでプラン・空室を見る
              </a>
            </div>
          </div>
        </div>

        {/* 宿3 */}
        <div className="bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-sm hover:shadow-md transition">
          <div className="p-6 space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 pb-3">
              <span className="px-2.5 py-1 bg-amber-100 text-amber-800 text-xs font-bold rounded-md">駅前徒歩すぐ・無料健康朝食</span>
              <div className="flex items-center gap-1 text-amber-500 font-bold text-sm">
                <Star className="w-4 h-4 fill-current" />
                <span>{4.05}</span>
                <span className="text-slate-400 text-xs font-normal">（朝食無料◎）</span>
              </div>
            </div>
            <h3 className="text-xl font-bold text-slate-900 leading-snug">スーパーホテル米子駅前</h3>
            <div className="flex items-center gap-2 text-xs text-slate-500">
              <MapPin className="w-3.5 h-3.5 text-slate-400 shrink-0" />
              <span>米子</span>
            </div>
            <div className="grid md:grid-cols-2 gap-4 pt-2">
              <div className="relative aspect-video rounded-xl overflow-hidden bg-slate-100">
                <Image src="https://img.travel.rakuten.co.jp/share/HOTEL/104681/104681.jpg" alt="スーパーホテル米子駅前" fill className="object-cover" unoptimized />
              </div>
              <div className="flex flex-col justify-between space-y-3">
                <p className="text-xs text-slate-600 leading-relaxed">
                  JR米子駅の目の前。毎朝焼き上げるパンやオーガニック野菜が並ぶ健康朝食バイキングが無料で付き、3,000円台で快適な滞在を提供します。
                </p>
                <div className="bg-slate-50 p-3 rounded-xl border border-slate-100">
                  <div className="text-xs text-slate-500">最安参考料金（1名利用時）</div>
                  <div className="text-lg font-black text-rose-600">¥3,780<span className="text-xs font-normal text-slate-500">〜 / 人</span></div>
                </div>
              </div>
            </div>
            <div className="pt-2">
              <a href="https://hb.afl.rakuten.co.jp/hgc/54d2a438.4bc4abc2.54d2a439.aa1be583/?pc=https%3A%2F%2Ftravel.rakuten.co.jp%2FHOTEL%2F104681%2F104681.html" target="_blank" rel="sponsored noopener noreferrer" className="block w-full py-3 bg-gradient-to-r from-teal-600 to-emerald-600 hover:from-teal-700 hover:to-emerald-700 text-white font-bold text-center rounded-xl transition shadow-sm">
                楽天トラベルでプラン・空室を見る
              </a>
            </div>
          </div>
        </div>

        {/* 宿4 */}
        <div className="bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-sm hover:shadow-md transition">
          <div className="p-6 space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 pb-3">
              <span className="px-2.5 py-1 bg-emerald-100 text-emerald-800 text-xs font-bold rounded-md">人工温泉大浴場・モダン客室</span>
              <div className="flex items-center gap-1 text-amber-500 font-bold text-sm">
                <Star className="w-4 h-4 fill-current" />
                <span>{4.29}</span>
                <span className="text-slate-400 text-xs font-normal">（人工温泉完備）</span>
              </div>
            </div>
            <h3 className="text-xl font-bold text-slate-900 leading-snug">グリーンリッチホテル米子駅前　人工温泉・二股湯の華</h3>
            <div className="flex items-center gap-2 text-xs text-slate-500">
              <MapPin className="w-3.5 h-3.5 text-slate-400 shrink-0" />
              <span>米子</span>
            </div>
            <div className="grid md:grid-cols-2 gap-4 pt-2">
              <div className="relative aspect-video rounded-xl overflow-hidden bg-slate-100">
                <Image src="https://img.travel.rakuten.co.jp/share/HOTEL/177821/177821.jpg" alt="グリーンリッチホテル米子駅前　人工温泉・二股湯の華" fill className="object-cover" unoptimized />
              </div>
              <div className="flex flex-col justify-between space-y-3">
                <p className="text-xs text-slate-600 leading-relaxed">
                  米子駅前徒歩3分。足を伸ばせる炭酸カルシウム人工温泉大浴場とサウナを備え、大山トレッキングやドライブで疲れた体を芯からリフレッシュできます。
                </p>
                <div className="bg-slate-50 p-3 rounded-xl border border-slate-100">
                  <div className="text-xs text-slate-500">最安参考料金（1名利用時）</div>
                  <div className="text-lg font-black text-rose-600">¥5,100<span className="text-xs font-normal text-slate-500">〜 / 人</span></div>
                </div>
              </div>
            </div>
            <div className="pt-2">
              <a href="https://hb.afl.rakuten.co.jp/hgc/54d2a438.4bc4abc2.54d2a439.aa1be583/?pc=https%3A%2F%2Ftravel.rakuten.co.jp%2FHOTEL%2F177821%2F177821.html" target="_blank" rel="sponsored noopener noreferrer" className="block w-full py-3 bg-gradient-to-r from-teal-600 to-emerald-600 hover:from-teal-700 hover:to-emerald-700 text-white font-bold text-center rounded-xl transition shadow-sm">
                楽天トラベルでプラン・空室を見る
              </a>
            </div>
          </div>
        </div>

        {/* 宿5 */}
        <div className="bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-sm hover:shadow-md transition">
          <div className="p-6 space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 pb-3">
              <span className="px-2.5 py-1 bg-purple-100 text-purple-800 text-xs font-bold rounded-md">中海レイクビュー・展望大浴場</span>
              <div className="flex items-center gap-1 text-amber-500 font-bold text-sm">
                <Star className="w-4 h-4 fill-current" />
                <span>{4.15}</span>
                <span className="text-slate-400 text-xs font-normal">（レイクビュー）</span>
              </div>
            </div>
            <h3 className="text-xl font-bold text-slate-900 leading-snug">米子ニューアーバンホテル</h3>
            <div className="flex items-center gap-2 text-xs text-slate-500">
              <MapPin className="w-3.5 h-3.5 text-slate-400 shrink-0" />
              <span>米子</span>
            </div>
            <div className="grid md:grid-cols-2 gap-4 pt-2">
              <div className="relative aspect-video rounded-xl overflow-hidden bg-slate-100">
                <Image src="https://img.travel.rakuten.co.jp/share/HOTEL/19478/19478.jpg" alt="米子ニューアーバンホテル" fill className="object-cover" unoptimized />
              </div>
              <div className="flex flex-col justify-between space-y-3">
                <p className="text-xs text-slate-600 leading-relaxed">
                  中海のほとりに位置し、宍道湖・中海の美しい水辺のパノラマを一望。館内に展望大浴場を備え、落ち着いたくつろぎの夜を過ごせます。
                </p>
                <div className="bg-slate-50 p-3 rounded-xl border border-slate-100">
                  <div className="text-xs text-slate-500">最安参考料金（1名利用時）</div>
                  <div className="text-lg font-black text-rose-600">¥5,272<span className="text-xs font-normal text-slate-500">〜 / 人</span></div>
                </div>
              </div>
            </div>
            <div className="pt-2">
              <a href="https://hb.afl.rakuten.co.jp/hgc/54d2a438.4bc4abc2.54d2a439.aa1be583/?pc=https%3A%2F%2Ftravel.rakuten.co.jp%2FHOTEL%2F19478%2F19478.html" target="_blank" rel="sponsored noopener noreferrer" className="block w-full py-3 bg-gradient-to-r from-teal-600 to-emerald-600 hover:from-teal-700 hover:to-emerald-700 text-white font-bold text-center rounded-xl transition shadow-sm">
                楽天トラベルでプラン・空室を見る
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* まとめ */}
      <section className="max-w-4xl mx-auto px-4 mt-12">
        <div className="bg-gradient-to-r from-slate-950 to-teal-950 text-white rounded-2xl p-6 sm:p-8 space-y-4">
          <h2 className="text-xl font-bold flex items-center gap-2 text-teal-300"><CheckCircle2 className="w-5 h-5" />
            秋の大山・米子観光を満喫するヒント</h2>
          <p className="text-sm text-teal-100 leading-relaxed">
            大山環状道路の鍵掛峠（かぎかけとうげ）から望む南壁の紅葉は10月下旬〜11月上旬が最高潮。ブナの黄色とナナカマドの赤が荒々しい山肌を覆い尽くします。境港の水木しげるロード観光と合わせてレンタカーで周遊するのがベストルートです。
          </p>
          <div className="pt-2">
            <Link href="/#autumn-features" className="inline-flex items-center gap-1.5 text-xs text-teal-300 hover:text-white transition underline">
              秋の旅行特集一覧へ戻る <ChevronRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        </div>
      </section>
    
        {/* Enriched Rakuten Travel Hotel Specs */}
        <section data-enriched-rakuten-wiki="true" className="bg-white rounded-2xl p-6 md:p-10 shadow-sm border border-stone-200 space-y-8 my-10">
          <div className="space-y-2 border-b border-stone-200 pb-4">
            <span className="text-[11px] font-extrabold text-amber-700 bg-amber-50 border border-amber-200 px-3 py-0.5 rounded-full uppercase">
              HOTEL SPECS &amp; ACCESS GUIDE
            </span>
            <h2 className="text-xl md:text-2xl font-bold text-stone-900">米子：国立公園大山の紅葉ドライブ拠点＆境港紅ずわいがに！1,000円台〜ホテル5選：掲載宿スペック一覧比較表＆宿泊者クチコミ・アクセス詳細分析</h2>
            <p className="text-xs md:text-sm text-stone-600 leading-relaxed">
              「米子：国立公園大山の紅葉ドライブ拠点＆境港紅ずわいがに！1,000円台〜ホテル5選」掲載宿の所在地・最寄り駅・駐車場条件・クチコミ評価・参考最安料金を一覧で比較できます。公共交通機関（新幹線・在来線・送迎バス）利用の方もマイカー・レンタカー利用の方も、旅のスタイルに合った一軒をお選びください。
            </p>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs border-collapse bg-white rounded-xl overflow-hidden border border-stone-200">
              <thead>
                <tr className="bg-stone-900 text-white font-bold">
                  <th className="p-3">宿名</th>
                  <th className="p-3">所在地</th>
                  <th className="p-3">最寄り駅・交通</th>
                  <th className="p-3">駐車場情報</th>
                  <th className="p-3">楽天評価</th>
                  <th className="p-3">最安目安</th>
                  <th className="p-3">予約・詳細</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-stone-200">
              <tr className="hover:bg-amber-50/40 transition">
                <td className="p-3 font-bold text-stone-900">1. ホテル真田</td>
                <td className="p-3 text-stone-600">鳥取県米子市明治町197</td>
                <td className="p-3 text-stone-600">JR米子駅より徒歩3分の好立地です♪ 米子自動車道 米子ICより車で1０分♪ 米子空港よりバス電車で１５分♪</td>
                <td className="p-3 text-stone-600">有り　60台　￥480／泊（税込み）　全てのお客様の駐車台数有ります。</td>
                <td className="p-3 font-bold text-amber-600">★4.24（2180件）</td>
                <td className="p-3 font-bold text-rose-600">¥1,990〜</td>
                <td className="p-3"><a href="https://hb.afl.rakuten.co.jp/hgc/54d2a438.4bc4abc2.54d2a439.aa1be583/?pc=https%3A%2F%2Ftravel.rakuten.co.jp%2FHOTEL%2F19434%2F19434.html" target="_blank" rel="sponsored noopener noreferrer" className="text-teal-700 font-bold underline">空室・料金</a></td>
              </tr>
              <tr className="hover:bg-amber-50/40 transition">
                <td className="p-3 font-bold text-stone-900">2. ホテルハーベストイン米子</td>
                <td className="p-3 text-stone-600">鳥取県米子市弥生町8-27</td>
                <td className="p-3 text-stone-600">米子駅/バスターミナルより徒歩1分。米子空港よりシャトルバスにて２５分。 米子道米子ＩＣより車で１０分。</td>
                <td className="p-3 text-stone-600">契約40台【有料1台800円/泊】隣接：弥生町有料駐車場・日本交通立体駐車場　満車時近隣案内</td>
                <td className="p-3 font-bold text-amber-600">★4.05（3250件）</td>
                <td className="p-3 font-bold text-rose-600">¥4,180〜</td>
                <td className="p-3"><a href="https://hb.afl.rakuten.co.jp/hgc/54d2a438.4bc4abc2.54d2a439.aa1be583/?pc=https%3A%2F%2Ftravel.rakuten.co.jp%2FHOTEL%2F814%2F814.html" target="_blank" rel="sponsored noopener noreferrer" className="text-teal-700 font-bold underline">空室・料金</a></td>
              </tr>
              <tr className="hover:bg-amber-50/40 transition">
                <td className="p-3 font-bold text-stone-900">3. スーパーホテル米子駅前</td>
                <td className="p-3 text-stone-600">鳥取県米子市万能町112番地</td>
                <td className="p-3 text-stone-600">JR米子駅より徒歩2分／米子空港より空港の有料シャトルバスで30分／コンベンションセンターまで徒歩５分</td>
                <td className="p-3 text-stone-600">提携駐車場３０台（予約不可の先着順）。１泊５００円（税込み）高さ制限2ｍ。途中入出庫不可</td>
                <td className="p-3 font-bold text-amber-600">★4.05（2339件）</td>
                <td className="p-3 font-bold text-rose-600">¥3,710〜</td>
                <td className="p-3"><a href="https://hb.afl.rakuten.co.jp/hgc/54d2a438.4bc4abc2.54d2a439.aa1be583/?pc=https%3A%2F%2Ftravel.rakuten.co.jp%2FHOTEL%2F104681%2F104681.html" target="_blank" rel="sponsored noopener noreferrer" className="text-teal-700 font-bold underline">空室・料金</a></td>
              </tr>
              <tr className="hover:bg-amber-50/40 transition">
                <td className="p-3 font-bold text-stone-900">4. グリーンリッチホテル米子駅前　人工温泉・二股湯の華</td>
                <td className="p-3 text-stone-600">鳥取県米子市明治町175</td>
                <td className="p-3 text-stone-600">ＪＲ米子駅北口より徒歩にて約３分／山陰道 米子中ＩＣよりお車にて約４分／米子鬼太郎空港より空港リムジンバスにて約２５分</td>
                <td className="p-3 text-stone-600">有り　２３台（1000円/1泊）　先着順　※満車の場合は、お近くの駐車場をご案内いたします。</td>
                <td className="p-3 font-bold text-amber-600">★4.27（726件）</td>
                <td className="p-3 font-bold text-rose-600">¥4,100〜</td>
                <td className="p-3"><a href="https://hb.afl.rakuten.co.jp/hgc/54d2a438.4bc4abc2.54d2a439.aa1be583/?pc=https%3A%2F%2Ftravel.rakuten.co.jp%2FHOTEL%2F177821%2F177821.html" target="_blank" rel="sponsored noopener noreferrer" className="text-teal-700 font-bold underline">空室・料金</a></td>
              </tr>
              <tr className="hover:bg-amber-50/40 transition">
                <td className="p-3 font-bold text-stone-900">5. 米子ニューアーバンホテル</td>
                <td className="p-3 text-stone-600">鳥取県米子市中町28</td>
                <td className="p-3 text-stone-600">JR米子駅より徒歩約15分・車で約3分・定期バスで約4分「市役所前」下車／米子鬼太郎空港より米子駅行きバス 市役所前下車</td>
                <td className="p-3 text-stone-600">無料　20台完備　予約不可　 敷地内満車時は、別途無料契約駐車をご案内いたします(徒歩1分)</td>
                <td className="p-3 font-bold text-amber-600">★4.15（1421件）</td>
                <td className="p-3 font-bold text-rose-600">¥5,272〜</td>
                <td className="p-3"><a href="https://hb.afl.rakuten.co.jp/hgc/54d2a438.4bc4abc2.54d2a439.aa1be583/?pc=https%3A%2F%2Ftravel.rakuten.co.jp%2FHOTEL%2F19478%2F19478.html" target="_blank" rel="sponsored noopener noreferrer" className="text-teal-700 font-bold underline">空室・料金</a></td>
              </tr>
              </tbody>
            </table>
          </div>

          <div className="space-y-4">
            <h3 className="text-lg font-bold text-stone-900 border-l-4 border-amber-600 pl-3">米子で比較したい各宿のロケーション・駐車場・料金詳細</h3>
            <div className="bg-stone-50 rounded-2xl p-5 md:p-6 border border-stone-200 space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-stone-200 pb-3">
                <div>
                  <span className="text-[11px] font-bold text-amber-700 bg-amber-100 px-2.5 py-0.5 rounded-full mr-2">詳細データ #1</span>
                  <h3 className="text-base md:text-lg font-bold text-stone-900 inline">ホテル真田</h3>
                  <span className="text-xs text-stone-400 ml-2">（さなだ）</span>
                </div>
                <span className="text-xs font-bold text-rose-700 bg-rose-50 px-3 py-1 rounded-lg border border-rose-200">参考最安料金: ¥1,990〜</span>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 items-start">
                <div className="aspect-video rounded-xl overflow-hidden bg-stone-200 border border-stone-300"><img src="https://img.travel.rakuten.co.jp/share/HOTEL/19434/19434_fro.jpg" alt="ホテル真田 客室・施設イメージ" className="w-full h-full object-cover" loading="eager" fetchPriority="high" /></div>
                <div className="md:col-span-2 space-y-2 text-xs text-stone-700 leading-relaxed">
                  <p><strong>【宿の特徴・魅力】</strong>低料金。無料朝食サービス。無料インターネツト（無線LAN）客室内装備。米子駅前徒歩３分。</p>
                  <p><strong>【所在地・アクセス】</strong>鳥取県米子市明治町197 ／ 最寄り駅：米子 ／ 交通案内：JR米子駅より徒歩3分の好立地です♪　米子自動車道 米子ICより車で1０分♪　米子空港よりバス電車で１５分♪</p>
                  <p><strong>【駐車場・マイカー利用】</strong>有り　60台　￥480／泊（税込み）　全てのお客様の駐車台数有ります。</p>
                  <p className="text-amber-800 font-semibold"><strong>【楽天トラベル項目別評価】</strong>サービス ★4.35 ／ 立地 ★4.26 ／ 部屋 ★4.1 ／ 設備 ★4.01 ／ 風呂 ★3.96 ／ 食事 ★4.1</p>
                  <blockquote className="bg-white p-3 rounded-xl border-l-4 border-amber-500 text-stone-600 italic">
                    💬 <strong>宿泊者クチコミ抜粋：</strong>「シャワーの水圧が時間帯によって不安定19時ごろシャワーを浴びましたが、非常に水圧が低かったです、シャワーの本体、水栓などは今の物にアップデートされてましたが...翌朝7時ごろにもシャワー浴びた。」
                  </blockquote>
                </div>
              </div>
            </div>
            <div className="bg-stone-50 rounded-2xl p-5 md:p-6 border border-stone-200 space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-stone-200 pb-3">
                <div>
                  <span className="text-[11px] font-bold text-amber-700 bg-amber-100 px-2.5 py-0.5 rounded-full mr-2">詳細データ #2</span>
                  <h3 className="text-base md:text-lg font-bold text-stone-900 inline">ホテルハーベストイン米子</h3>
                  <span className="text-xs text-stone-400 ml-2">（はーべすといん　よなご）</span>
                </div>
                <span className="text-xs font-bold text-rose-700 bg-rose-50 px-3 py-1 rounded-lg border border-rose-200">参考最安料金: ¥4,180〜</span>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 items-start">
                <div className="aspect-video rounded-xl overflow-hidden bg-stone-200 border border-stone-300"><img src="https://img.travel.rakuten.co.jp/share/HOTEL/814/814_sgl.jpg" alt="ホテルハーベストイン米子 客室・施設イメージ" className="w-full h-full object-cover" loading="lazy" /></div>
                <div className="md:col-span-2 space-y-2 text-xs text-stone-700 leading-relaxed">
                  <p><strong>【宿の特徴・魅力】</strong>ＪＲ米子駅の隣に建つヨーロッパ調の外観。ＪＲ米子駅・バスターミナルから徒歩１分とアクセス環境も抜群。</p>
                  <p><strong>【所在地・アクセス】</strong>鳥取県米子市弥生町8-27 ／ 最寄り駅：米子 ／ 交通案内：米子駅/バスターミナルより徒歩1分。米子空港よりシャトルバスにて２５分。　米子道米子ＩＣより車で１０分。</p>
                  <p><strong>【駐車場・マイカー利用】</strong>契約40台【有料1台800円/泊】隣接：弥生町有料駐車場・日本交通立体駐車場　満車時近隣案内</p>
                  <p className="text-amber-800 font-semibold"><strong>【楽天トラベル項目別評価】</strong>サービス ★4.07 ／ 立地 ★4.12 ／ 部屋 ★4.01 ／ 設備 ★3.93 ／ 風呂 ★3.92</p>
                  <blockquote className="bg-white p-3 rounded-xl border-l-4 border-amber-500 text-stone-600 italic">
                    💬 <strong>宿泊者クチコミ抜粋：</strong>「駅近でアクセス抜群、朝食も美味しく快適出張のたびにこちらに宿泊しています。駅前にあるのでアクセスもよく、スタッフの方も親切で、お部屋も清潔感があります。」
                  </blockquote>
                </div>
              </div>
            </div>
            <div className="bg-stone-50 rounded-2xl p-5 md:p-6 border border-stone-200 space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-stone-200 pb-3">
                <div>
                  <span className="text-[11px] font-bold text-amber-700 bg-amber-100 px-2.5 py-0.5 rounded-full mr-2">詳細データ #3</span>
                  <h3 className="text-base md:text-lg font-bold text-stone-900 inline">スーパーホテル米子駅前</h3>
                  <span className="text-xs text-stone-400 ml-2">（すーぱーほてるよなごえきまえ）</span>
                </div>
                <span className="text-xs font-bold text-rose-700 bg-rose-50 px-3 py-1 rounded-lg border border-rose-200">参考最安料金: ¥3,710〜</span>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 items-start">
                <div className="aspect-video rounded-xl overflow-hidden bg-stone-200 border border-stone-300"><img src="https://img.travel.rakuten.co.jp/share/HOTEL/104681/104681_kya.jpg" alt="スーパーホテル米子駅前 客室・施設イメージ" className="w-full h-full object-cover" loading="lazy" /></div>
                <div className="md:col-span-2 space-y-2 text-xs text-stone-700 leading-relaxed">
                  <p><strong>【宿の特徴・魅力】</strong>ＪＲ米子駅より徒歩2分！焼き立てパンと和洋朝食ビュッフェ無料・天然温泉完備（男女入替制）♪</p>
                  <p><strong>【所在地・アクセス】</strong>鳥取県米子市万能町112番地 ／ 最寄り駅：米子 ／ 交通案内：JR米子駅より徒歩2分／米子空港より空港の有料シャトルバスで30分／コンベンションセンターまで徒歩５分</p>
                  <p><strong>【駐車場・マイカー利用】</strong>提携駐車場３０台（予約不可の先着順）。１泊５００円（税込み）高さ制限2ｍ。途中入出庫不可</p>
                  <p className="text-amber-800 font-semibold"><strong>【楽天トラベル項目別評価】</strong>サービス ★4.11 ／ 立地 ★4.07 ／ 部屋 ★4.07 ／ 設備 ★4.04 ／ 風呂 ★3.91 ／ 食事 ★4.04</p>
                  <blockquote className="bg-white p-3 rounded-xl border-l-4 border-amber-500 text-stone-600 italic">
                    💬 <strong>宿泊者クチコミ抜粋：</strong>「便利な立地客室は広くありませんがひとりで泊まるには充分です。近くに飲食店もたくさんあり便利です。」
                  </blockquote>
                </div>
              </div>
            </div>
            <div className="bg-stone-50 rounded-2xl p-5 md:p-6 border border-stone-200 space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-stone-200 pb-3">
                <div>
                  <span className="text-[11px] font-bold text-amber-700 bg-amber-100 px-2.5 py-0.5 rounded-full mr-2">詳細データ #4</span>
                  <h3 className="text-base md:text-lg font-bold text-stone-900 inline">グリーンリッチホテル米子駅前　人工温泉・二股湯の華</h3>
                  <span className="text-xs text-stone-400 ml-2">（ぐりーんりっちほてる　よなごえきまえ）</span>
                </div>
                <span className="text-xs font-bold text-rose-700 bg-rose-50 px-3 py-1 rounded-lg border border-rose-200">参考最安料金: ¥4,100〜</span>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 items-start">
                <div className="aspect-video rounded-xl overflow-hidden bg-stone-200 border border-stone-300"><img src="https://img.travel.rakuten.co.jp/share/HOTEL/177821/177821.jpg" alt="グリーンリッチホテル米子駅前　人工温泉・二股湯の華 客室・施設イメージ" className="w-full h-full object-cover" loading="lazy" /></div>
                <div className="md:col-span-2 space-y-2 text-xs text-stone-700 leading-relaxed">
                  <p><strong>【宿の特徴・魅力】</strong>ＪＲ米子駅北口徒歩３分■男女別大浴場完備■米子コンベンションセンター・ビッグシップまで徒歩5分■</p>
                  <p><strong>【所在地・アクセス】</strong>鳥取県米子市明治町175 ／ 最寄り駅：米子 ／ 交通案内：ＪＲ米子駅北口より徒歩にて約３分／山陰道　米子中ＩＣよりお車にて約４分／米子鬼太郎空港より空港リムジンバスにて約２５分</p>
                  <p><strong>【駐車場・マイカー利用】</strong>有り　２３台（1000円/1泊）　先着順　※満車の場合は、お近くの駐車場をご案内いたします。</p>
                  
                  <blockquote className="bg-white p-3 rounded-xl border-l-4 border-amber-500 text-stone-600 italic">
                    💬 <strong>宿泊者クチコミ抜粋：</strong>「部屋は清潔でパンが絶品、駐車場は少し難あり部屋は清潔で真新しく設備も整っていたので快適に過ごせました。」
                  </blockquote>
                </div>
              </div>
            </div>
            <div className="bg-stone-50 rounded-2xl p-5 md:p-6 border border-stone-200 space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-stone-200 pb-3">
                <div>
                  <span className="text-[11px] font-bold text-amber-700 bg-amber-100 px-2.5 py-0.5 rounded-full mr-2">詳細データ #5</span>
                  <h3 className="text-base md:text-lg font-bold text-stone-900 inline">米子ニューアーバンホテル</h3>
                  <span className="text-xs text-stone-400 ml-2">（よなご　にゅーあーばんほてる）</span>
                </div>
                <span className="text-xs font-bold text-rose-700 bg-rose-50 px-3 py-1 rounded-lg border border-rose-200">参考最安料金: ¥5,272〜</span>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 items-start">
                <div className="aspect-video rounded-xl overflow-hidden bg-stone-200 border border-stone-300"><img src="https://img.travel.rakuten.co.jp/share/HOTEL/19478/19478_kya.jpg" alt="米子ニューアーバンホテル 客室・施設イメージ" className="w-full h-full object-cover" loading="lazy" /></div>
                <div className="md:col-span-2 space-y-2 text-xs text-stone-700 leading-relaxed">
                  <p><strong>【宿の特徴・魅力】</strong>【米子城を望む下町ホテル】広めのお部屋でゆったり滞在。周辺に繁華街。コンビニまで徒歩1分。無料駐車場</p>
                  <p><strong>【所在地・アクセス】</strong>鳥取県米子市中町28 ／ 最寄り駅：米子 ／ 交通案内：JR米子駅より徒歩約15分・車で約3分・定期バスで約4分「市役所前」下車／米子鬼太郎空港より米子駅行きバス　市役所前下車</p>
                  <p><strong>【駐車場・マイカー利用】</strong>無料　20台完備　予約不可　 敷地内満車時は、別途無料契約駐車をご案内いたします(徒歩1分)</p>
                  <p className="text-amber-800 font-semibold"><strong>【楽天トラベル項目別評価】</strong>サービス ★4.26 ／ 立地 ★4.12 ／ 部屋 ★4.07 ／ 設備 ★3.99 ／ 風呂 ★4.01 ／ 食事 ★4.41</p>
                  <blockquote className="bg-white p-3 rounded-xl border-l-4 border-amber-500 text-stone-600 italic">
                    💬 <strong>宿泊者クチコミ抜粋：</strong>「古さはあるが値段相応で可もなく不可もなし普通です古い感じですが値段は安い可もなく不可もなし」
                  </blockquote>
                </div>
              </div>
            </div>
          </div></section>
      <div className="max-w-5xl mx-auto px-4 sm:px-6 my-8">
        <ShareButtons title={"米子：国立公園大山の紅葉ドライブ拠点＆境港紅ずわいがに！1,000円台〜ホテル5選"} url={"https://croud-travel.pages.dev/autumn-budget-tottori-yonago-daisen-sakaiminato-crab-hotels-stay/"} />
      </div>
        <div className="max-w-4xl mx-auto px-4 sm:px-6">
          
      <div className="my-8 max-w-5xl mx-auto px-4 sm:px-6">
        <h2 className="text-xl md:text-2xl font-bold text-stone-900 border-b border-amber-300 pb-2 mb-4 flex items-center gap-2">
          <span>❓</span> 本特集の旅行・宿泊先選びで失敗しないためのポイントは？
        </h2>
        <div className="p-4 md:p-5 rounded-2xl bg-amber-50/70 border border-amber-200 text-stone-800 text-sm leading-relaxed">
          <p className="font-bold text-amber-950 mb-1 flex items-center gap-1.5">💡 旅の専門家による結論とアドバイス</p>
          <p>【結論】旅の目的に応じて「温泉の泉質・眺望」「地産地消の旬の味覚」「主要観光地へのアクセスの良さ」を事前に比較し、楽天トラベルの口コミ評価4.0以上の高評価宿を選ぶことが満足度を高める最大の鍵です。</p>
        </div>
      </div>
      <HubRelatedPosts currentSlug="autumn-budget-tottori-yonago-daisen-sakaiminato-crab-hotels-stay" />
        </div>

      </main>
  );
}
