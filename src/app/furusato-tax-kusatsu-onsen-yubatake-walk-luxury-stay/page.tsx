import ShareButtons from "@/app/components/ShareButtons";
import HubRelatedPosts from "@/app/components/HubRelatedPosts";
import type { Metadata } from 'next';
import Link from 'next/link';

export const metadata: Metadata = {
  title: '【12/31締切】草津温泉・冬の湯畑散策と雪見掛け流し露天！草津町ふるさと納税宿泊クーポン',
  description: '天下の名湯・草津温泉！エメラルドに輝く湯畑散策とpH2の強酸性源泉掛け流し風呂を満喫。群馬県草津町のふるさと納税で寄付額の最大30%分の宿泊クーポンを獲得。有効期限3年・実質自己負担2,000円で予約する冬の草津名宿旅。',
  keywords: ["天下の名湯", "2026年最新", "櫻井", "一井", "奈良屋", "温泉宿", "宿泊予約"],
  alternates: {
    canonical: "https://croud-travel.pages.dev/furusato-tax-kusatsu-onsen-yubatake-walk-luxury-stay/",
  },
  openGraph: {
    title: '【12/31締切】草津温泉・冬の湯畑散策と雪見掛け流し露天！草津町ふるさと納税宿泊クーポン',
    description: '天下の名湯・草津温泉！エメラルドに輝く湯畑散策とpH2の強酸性源泉掛け流し風呂を満喫。群馬県草津町のふるさと納税で寄付額の最大30%分の宿泊クーポンを獲得。有効期限3年・実質自己負担2,000円で予約する冬の草津名宿旅。',
    url: 'https://croud-travel.pages.dev/furusato-tax-kusatsu-onsen-yubatake-walk-luxury-stay/',
    siteName: '旅行とホテル・ふるさと納税の総合ポータル',
    locale: 'ja_JP',
    type: 'article',
  },
};

export default function FurusatoKusatsuYubatakeWalkStayPage() {

  const jsonLdArticle = {
    "@context": "https://schema.org",
    "@type": "Article",
    "headline": "天下の名湯・草津温泉の真髄を味わう！湯畑徒歩圏＆名物源泉掛け流し名門旅館×ふるさと納税完全攻略ガイド【2026年最新】櫻井・一井・奈良屋",
    "description": "日本三名泉の筆頭・草津温泉！立ちのぼる湯煙と幻想的な夜のライトアップに包まれる湯畑へ徒歩すぐ。「草津温泉 ホテル櫻井」「草津温泉 ホテル一井」「草津温泉 奈良屋」を、群馬県草津町の楽天ふるさと納税トラベルクーポンで控除上限内で実質2,000円負担・宿泊クーポンで予約する完全ガイド。約30mの大浴場、湯守が守る白旗源泉、湯畑一望客室を堪能。",
    "url": "https://croud-travel.pages.dev/furusato-tax-kusatsu-onsen-yubatake-walk-luxury-stay/",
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
      { "@type": "ListItem", "position": 2, "name": "天下の名湯・草津温泉の真髄を味わう！湯畑徒歩圏＆名物源泉掛け流し名門旅館×ふるさと納税完全攻略ガイド【2026年最新】櫻井・一井・奈良屋", "item": "https://croud-travel.pages.dev/furusato-tax-kusatsu-onsen-yubatake-walk-luxury-stay/" }
    ]
  };

  return (
    <article className="max-w-5xl mx-auto px-4 py-8 text-gray-800 leading-relaxed font-sans">

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "FAQPage",
            "mainEntity": [{"@type":"Question","name":"すでに予約している宿泊プランにもふるさと納税クーポンは使えますか？","acceptedAnswer":{"@type":"Answer","text":"はい！楽天トラベルの「あとからクーポン適用」機能に対応している施設であれば、予約後でもマイページから自治体クーポンを適用して割引を受けられます。"}},{"@type":"Question","name":"トラベルクーポンの有効期限はどれくらいですか？","acceptedAnswer":{"@type":"Answer","text":"楽天ふるさと納税トラベルクーポンの有効期限は「利用開始日（原則として寄付日の翌々日）から3年間」となっています。旅行予定に合わせてじっくり使えます。"}},{"@type":"Question","name":"草津や沖縄、京都などの繁忙期でも利用できますか？","acceptedAnswer":{"@type":"Answer","text":"はい、対象ホテルの空室があれば、ゴールデンウィークや夏休み、年末年始などのピークシーズンでも除外日なくクーポンをご利用いただけます。"}}]
          })
        }}
      />

      {/* パンくずリスト */}
      <nav className="text-sm text-gray-500 mb-6 flex flex-wrap items-center gap-1.5" aria-label="Breadcrumb">
        <Link href="/" className="hover:underline hover:text-amber-700">ホーム</Link>
        <span>&gt;</span>
        <Link href="/travel-savings-guide/" className="hover:underline hover:text-amber-700">ふるさと納税トラベル完全攻略ガイド</Link>
        <span>&gt;</span>
        <span className="text-gray-800 font-semibold">草津温泉 湯畑散策＆名湯名門宿特集</span>
      </nav>

      {/* ヘッダー */}
      <header className="mb-10 pb-6 border-b border-gray-200">
        <div className="inline-block bg-gradient-to-r from-amber-600 to-amber-800 text-white text-xs md:text-sm font-bold px-3 py-1 rounded-full mb-3 shadow-sm">
          日本一の名湯！草津温泉 湯畑名門宿特集
        </div>
        <h1 className="text-2xl md:text-4xl font-extrabold text-slate-900 tracking-tight leading-tight mb-4">【12/31締切】草津温泉・冬の湯畑散策と雪見掛け流し露天！草津町ふるさと納税宿泊クーポン</h1>
        <div className="flex flex-wrap items-center gap-4 text-xs md:text-sm text-gray-500">
          <time dateTime="">公開</time>
          <span>•</span>
          <span className="bg-amber-100 text-amber-900 px-2 py-0.5 rounded font-medium">楽天トラベル公式連携</span>
          <span>•</span>
          <span className="bg-green-100 text-green-900 px-2 py-0.5 rounded font-medium">実質負担2,000円対象</span>
        </div>
      </header>
      <div className="max-w-5xl mx-auto px-4 sm:px-6 my-6">
        <ShareButtons title={"天下の名湯・草津温泉の真髄を味わう！湯畑徒歩圏＆名物源泉掛け流し名門旅館×ふるさと納税極上旅ガイド櫻井・一井・奈良屋"} url={"https://croud-travel.pages.dev/furusato-tax-kusatsu-onsen-yubatake-walk-luxury-stay/"} />
      </div>

      {/* リード文ブロック */}
      <section className="bg-gradient-to-br from-amber-50/70 via-orange-50/40 to-yellow-50/60 p-6 md:p-8 rounded-2xl border border-amber-200/80 mb-12 shadow-sm">
        <h2 className="text-xl md:text-2xl font-bold text-amber-950 mb-4 flex items-center gap-2">エメラルドグリーンに輝く湯畑と立ちのぼる硫黄の湯煙！天下の名湯・草津温泉の冬旅</h2>
        <p className="text-base md:text-lg text-gray-800 leading-relaxed mb-6">日本三名泉の筆頭・草津温泉！立ちのぼる湯煙と幻想的な夜のライトアップに包まれる湯畑へ徒歩すぐ。毎分3万2千リットルの湧出量を誇るpH2の強酸性源泉掛け流し風呂と名物湯もみショー。群馬県草津町の楽天ふるさと納税で寄付額の最大30%分の宿泊クーポンを獲得し、有効期限3年・実質2,000円で泊まる冬の草津名門宿完全ガイド。</p>
        <div className="bg-white/90 rounded-xl p-4 md:p-5 border border-amber-300 shadow-sm">
          <h3 className="font-bold text-amber-900 text-sm md:text-base mb-2 flex items-center gap-1.5">なぜ「ふるさと納税×楽天トラベル」が選ばれているのか？</h3>
          <ul className="text-xs md:text-sm text-gray-700 space-y-1.5">
            <li className="flex items-start gap-1">
              <span className="text-amber-600 font-bold">✔</span>
              <span><strong>寄付額の最大30％が宿泊クーポンとして即時付与</strong>され、最長3年間いつでも宿泊予約に使える</span>
            （天下の名湯・草津温泉の真髄を味わう）</li>
            <li className="flex items-start gap-1">
              <span className="text-amber-600 font-bold">✔</span>
              <span><strong>有効期限はたっぷり3年間！</strong>寄付後に旅行時期や部屋タイプをじっくり選べる安心設計</span>
            （天下の名湯・草津温泉の真髄を味わう）</li>
            <li className="flex items-start gap-1">
              <span className="text-amber-600 font-bold">✔</span>
              <span>予約済み日程への<strong>「あとからクーポン適用」</strong>にも対応（※条件あり）で直前でも安心</span>
            （天下の名湯・草津温泉の真髄を味わう）</li>
          </ul>
        </div>
      </section>

      {/* 📊 【楽天トラベル公式連携】草津温泉・湯畑 ふるさと納税宿泊クーポン早見表 */}
      <section className="my-10 bg-white border border-slate-200 rounded-3xl p-6 md:p-8 shadow-xs space-y-4">
        <div className="space-y-1 border-b border-slate-100 pb-3">
          <span className="text-[10px] font-black uppercase tracking-wider text-teal-800 bg-teal-50 px-2 py-0.5 rounded">
            RAKUTEN TRAVEL FURUSATO COUPON TABLE
          </span>
          <h3 className="text-lg md:text-xl font-black text-slate-900">
            【寄付額別】群馬県草津町（草津温泉・湯畑）ふるさと納税宿泊クーポン早見表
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
                <td className="border border-slate-200 p-2.5 font-bold" rowSpan={5}>群馬県草津町</td>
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
          <span className="text-xs font-bold text-slate-700">📍 草津温泉・湯畑 周辺のふるさと納税関連記事・おすすめ特集:</span>
          <ul className="text-xs space-y-1 pl-4 list-disc text-teal-800 font-medium">
            <li><Link href="/furusato/coupon-table/" className="underline hover:text-teal-900">ふるさと納税 主要20自治体クーポン比較表 →</Link></li>
            <li><Link href="/furusato/simulator/" className="underline hover:text-teal-900">ふるさと納税 控除上限額シミュレーター →</Link></li>
            <li><Link href="/furusato/coupon-table/" className="underline hover:text-teal-900">【主要20自治体横断】ふるさと納税旅行クーポン比較表 →</Link></li>
            <li><Link href="/furusato/simulator/" className="underline hover:text-teal-900">【年収別目安】控除上限額シミュレーターで残り枠を計算 →</Link></li>
          </ul>
        </div>
      </section>
  

      {/* 目次 */}
      <section className="bg-gray-50 rounded-xl p-5 mb-12 border border-gray-200">
        <h2 className="text-lg font-bold text-gray-900 mb-3 flex items-center gap-2">目次</h2>
        <ol className="list-decimal list-inside space-y-2 text-sm text-gray-700">
          <li><a href="#three-points" className="text-amber-800 hover:underline font-medium">草津温泉 湯畑散策＆名湯名門宿特集が選ばれる3つの理由</a></li>
          <li><a href="#hotel-1" className="text-amber-800 hover:underline font-medium">【第1選】草津温泉　ホテル櫻井</a></li>
          <li><a href="#hotel-2" className="text-amber-800 hover:underline font-medium">【第2選】草津温泉　ホテル一井</a></li>
          <li><a href="#hotel-3" className="text-amber-800 hover:underline font-medium">【第3選】草津温泉　奈良屋</a></li>
          <li><a href="#furusato-step" className="text-amber-800 hover:underline font-medium">実質自己負担2,000円で予約する簡単4ステップ手順</a>（天下の名湯・草津温泉の真髄を味わう）</li>
          <li><a href="#faq" className="text-amber-800 hover:underline font-medium">よくある質問（Q&A）</a></li>
        </ol>
      </section>

      {/* 3つの魅力セクション */}
      <section id="three-points" className="mb-14">
        <h2 className="text-xl md:text-3xl font-extrabold text-gray-900 mb-6 pb-2 border-b-2 border-amber-600 flex items-center gap-2">草津温泉 湯畑散策＆名湯名門宿特集が選ばれる3つの理由</h2>
        <div className="grid md:grid-cols-3 gap-6">
          <div className="bg-white p-6 rounded-xl border border-gray-200 shadow-sm hover:shadow-md transition-shadow">
            <span className="text-3xl font-black text-amber-600 block mb-2">01</span>
            <h3 className="font-bold text-gray-900 text-lg mb-3 leading-snug">湯畑へ徒歩すぐの絶好ロケーション！浴衣でそぞろ歩く情緒あふれる温泉街</h3>
            <p className="text-sm text-gray-600 leading-relaxed">夜の湯畑ライトアップや足湯「湯けむり亭」、お土産物屋巡りも浴衣のまま気兼ねなく散策。草津情緒を朝から晩まで余すところなく満喫できます。</p>
          </div>
          <div className="bg-white p-6 rounded-xl border border-gray-200 shadow-sm hover:shadow-md transition-shadow">
            <span className="text-3xl font-black text-amber-600 block mb-2">02</span>
            <h3 className="font-bold text-gray-900 text-lg mb-3 leading-snug">酸性度日本屈指の強酸性美肌泉！湯畑・万代鉱・西の河原など多彩な源泉巡り</h3>
            <p className="text-sm text-gray-600 leading-relaxed">加水・加温なしの圧倒的な天然温泉掛け流し。湯守が手作業で湯もみを行い、空気を含ませてまろやかに整えた極上の湯を肌で体感できます。</p>
          </div>
          <div className="bg-white p-6 rounded-xl border border-gray-200 shadow-sm hover:shadow-md transition-shadow">
            <span className="text-3xl font-black text-amber-600 block mb-2">03</span>
            <h3 className="font-bold text-gray-900 text-lg mb-3 leading-snug">草津町ふるさと納税で最大30％OFF！3年間有効クーポンで四季の湯治旅に使える</h3>
            <p className="text-sm text-gray-600 leading-relaxed">雪見露天が美しい冬、爽やかな夏の避暑、秋の紅葉など、草津のベストシーズンに合わせて柔軟に利用可能。直前の予約でも「あとからクーポン適用」が可能です。</p>
          </div>
        </div>
      </section>

      {/* 宿紹介 1 */}
      <section id="hotel-1" className="mb-16 bg-white rounded-2xl border border-gray-200 overflow-hidden shadow-sm">
        <div className="bg-gradient-to-r from-amber-700 to-amber-900 text-white p-4 md:p-6">
          <span className="bg-amber-500 text-white text-xs font-bold px-2.5 py-1 rounded-full uppercase tracking-wider mb-2 inline-block">厳選名宿 第1選</span>
          <h2 className="text-xl md:text-3xl font-bold leading-tight mb-2">草津温泉　ホテル櫻井</h2>
          <p className="text-xs md:text-sm text-amber-100">群馬県草津町・草津最大級！長さ約30mの大浴場＆毎晩開催される「湯もみショー」「和太鼓演奏」が圧巻の名門宿</p>
        </div>
        <div className="p-6 md:p-8">
          <div className="flex flex-wrap gap-4 mb-6 text-sm text-gray-600 bg-gray-50 p-4 rounded-xl">
            <div><strong>所在地:</strong> 群馬県吾妻郡草津町大字草津465-4</div>
            <div><strong>アクセス:</strong> ＪＲ吾妻線長野原草津口駅からバスで約28分／関越道渋川伊香保ＩＣ又は上信越道碓井軽井沢IC経由／ＪＲ高速バスゆめぐり号</div>
            <div><strong>楽天評価:</strong> <span className="text-amber-600 font-bold text-base">★ 4.52</span> (5001件)</div>
            <div><strong>参考価格:</strong> 1名あたり約14,300円〜</div>
          </div>
          <p className="text-base text-gray-800 leading-relaxed mb-6">草津温泉の高台に位置し、口コミ5,000件超・総合4.5以上の圧倒的な実績を誇る大型名門ホテル。館内には長さ約30mを誇る草津最大級の大浴場「千歳の湯」があり、貴重な「万代鉱・西の河原・綿の湯」の3源泉を贅沢に引き込んでいます。白濁した綿の湯の露天風呂は美肌効果抜群。毎晩お祭り広場で開催される伝統の「湯もみショー」や勇壮な「櫻井太鼓」の生演奏は宿泊者から大絶賛。夕食は上州牛のステーキやすき焼きをはじめ、出来立ての天ぷらや郷土料理が並ぶ豪華バイキング、または数寄屋造り料亭での会席料理を堪能できます。</p>
          <div className="hotel-special-wrapper">
            <div className="bg-amber-50 border-l-4 border-amber-600 p-4 rounded-r-xl mb-6 text-sm text-amber-950">
              <strong className="block mb-1 font-bold">宿のこだわり・特徴:</strong>
              5ツ星★認定の宿　華やかな近代和風旅館で草津最大級の源泉100%かけ流し温泉を堪能
            </div>
          </div>
          <div className="pt-2">
            <a
              href="https://hb.afl.rakuten.co.jp/hgc/54d2a438.4bc4abc2.54d2a439.aa1be583/?pc=https%3A%2F%2Ftravel.rakuten.co.jp%2FHOTEL%2F56137%2F56137.html%26f_flg%3DPLAN"
              target="_blank"
              rel="sponsored noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 bg-gradient-to-r from-red-600 to-amber-600 hover:from-red-700 hover:to-amber-700 text-white font-bold px-6 py-3.5 rounded-xl shadow-md hover:shadow-lg transition-all text-sm md:text-base w-full sm:w-auto"
            >
              <span>🏨</span>
              <span>楽天トラベルでプラン詳細・空室・ふるさと納税クーポンを見る</span>
            </a>
          </div>
        </div>
      </section>

      {/* 宿紹介 2 */}
      <section id="hotel-2" className="mb-16 bg-white rounded-2xl border border-gray-200 overflow-hidden shadow-sm">
        <div className="bg-gradient-to-r from-amber-700 to-amber-900 text-white p-4 md:p-6">
          <span className="bg-amber-500 text-white text-xs font-bold px-2.5 py-1 rounded-full uppercase tracking-wider mb-2 inline-block">厳選名宿 第2選</span>
          <h2 className="text-xl md:text-3xl font-bold leading-tight mb-2">草津温泉　ホテル一井</h2>
          <p className="text-xs md:text-sm text-amber-100">群馬県草津町・湯畑の目の前一番街！江戸時代創業・湯畑を見下ろす特等席客室と二つの貴重な源泉掛け流し</p>
        </div>
        <div className="p-6 md:p-8">
          <div className="flex flex-wrap gap-4 mb-6 text-sm text-gray-600 bg-gray-50 p-4 rounded-xl">
            <div><strong>所在地:</strong> 群馬県吾妻郡草津町草津411</div>
            <div><strong>アクセス:</strong> ＪＲ吾妻線　長野原草津口駅より路線バス２５分</div>
            <div><strong>楽天評価:</strong> <span className="text-amber-600 font-bold text-base">★ 4.62</span> (3251件)</div>
            <div><strong>参考価格:</strong> 1名あたり約18,700円〜</div>
          </div>
          <p className="text-base text-gray-800 leading-relaxed mb-6">草津温泉のランドマーク「湯畑」の真正面に建ち、江戸時代から旅人を迎え続けてきた創業三百有余年の老舗旅館。最大の魅力は、窓を開ければ眼下にエメラルドグリーンの湯畑と立ちのぼる湯煙が広がる「湯畑前客室」。夜にはライトアップされた湯畑を部屋から見下ろす贅沢な時間が流れます。大浴場には白濁した肌触りの「湯畑前白旗源泉」を、露天風呂には透明でピリッとした刺激が心地よい「白根山万代鉱源泉」を引き、2つの異なる泉質を楽しめます。夕食は群馬の旬の味覚を盛り込んだ和食会席をお部屋や食事処でじっくりと味わえます。</p>
          <div className="hotel-special-wrapper">
            <div className="bg-amber-50 border-l-4 border-amber-600 p-4 rounded-r-xl mb-6 text-sm text-amber-950">
              <strong className="block mb-1 font-bold">宿のこだわり・特徴:</strong>
              20室のみの湯畑眺望客室は希少！すき焼きやライブキッチンでのお寿司などを楽しめるビュッフェが話題
            </div>
          </div>
          <div className="pt-2">
            <a
              href="https://hb.afl.rakuten.co.jp/hgc/54d2a438.4bc4abc2.54d2a439.aa1be583/?pc=https%3A%2F%2Ftravel.rakuten.co.jp%2FHOTEL%2F39705%2F39705.html%26f_flg%3DPLAN"
              target="_blank"
              rel="sponsored noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 bg-gradient-to-r from-red-600 to-amber-600 hover:from-red-700 hover:to-amber-700 text-white font-bold px-6 py-3.5 rounded-xl shadow-md hover:shadow-lg transition-all text-sm md:text-base w-full sm:w-auto"
            >
              <span>🏨</span>
              <span>楽天トラベルでプラン詳細・空室・ふるさと納税クーポンを見る</span>
            </a>
          </div>
        </div>
      </section>

      {/* 宿紹介 3 */}
      <section id="hotel-3" className="mb-16 bg-white rounded-2xl border border-gray-200 overflow-hidden shadow-sm">
        <div className="bg-gradient-to-r from-amber-700 to-amber-900 text-white p-4 md:p-6">
          <span className="bg-amber-500 text-white text-xs font-bold px-2.5 py-1 rounded-full uppercase tracking-wider mb-2 inline-block">厳選名宿 第3選</span>
          <h2 className="text-xl md:text-3xl font-bold leading-tight mb-2">草津温泉　奈良屋</h2>
          <p className="text-xs md:text-sm text-amber-100">群馬県草津町・明治十年創業！湯守が丹念に育てる「白旗源泉」の極上湯と大人のための静寂純和風旅館</p>
        </div>
        <div className="p-6 md:p-8">
          <div className="flex flex-wrap gap-4 mb-6 text-sm text-gray-600 bg-gray-50 p-4 rounded-xl">
            <div><strong>所在地:</strong> 群馬県吾妻郡草津町草津396</div>
            <div><strong>アクセス:</strong> ＪＲ長野原草津口駅よりＪＲバスで草温泉へ２５分、下車後送迎バスあり。（原則　8:30～18:00 ）</div>
            <div><strong>楽天評価:</strong> <span className="text-amber-600 font-bold text-base">★ 4.68</span> (910件)</div>
            <div><strong>参考価格:</strong> 1名あたり約34,303円〜</div>
          </div>
          <p className="text-base text-gray-800 leading-relaxed mb-6">湯畑から徒歩1分、賑わう温泉街のすぐそばにありながら一歩足を踏み入れると別世界の静寂が広がる純和風名旅館。奈良屋の代名詞は、専任の「湯守（ゆもり）」が温度や天候に応じて一晩かけて湯をもみ、肌当たりを驚くほどまろやかに熟成させた「白旗源泉」のお湯。木造の風格ある大浴場「御汲上の湯」や信楽焼の貸切風呂で極上の湯浴みが叶います。館内には囲炉裏のあるサロンやモダンな「喫茶去」が備わり、大人の隠れ家に最適。夕食は地場の上州牛や旬の山菜を繊細に仕立てた本格和会席膳を個室食事処でゆったりと堪能できます。</p>
          <div className="hotel-special-wrapper">
            <div className="bg-amber-50 border-l-4 border-amber-600 p-4 rounded-r-xl mb-6 text-sm text-amber-950">
              <strong className="block mb-1 font-bold">宿のこだわり・特徴:</strong>
              湯畑すぐ。草津最古の源泉『白旗の湯』を楽しめる老舗宿。
            </div>
          </div>
          <div className="pt-2">
            <a
              href="https://hb.afl.rakuten.co.jp/hgc/54d2a438.4bc4abc2.54d2a439.aa1be583/?pc=https%3A%2F%2Ftravel.rakuten.co.jp%2FHOTEL%2F70807%2F70807.html%26f_flg%3DPLAN"
              target="_blank"
              rel="sponsored noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 bg-gradient-to-r from-red-600 to-amber-600 hover:from-red-700 hover:to-amber-700 text-white font-bold px-6 py-3.5 rounded-xl shadow-md hover:shadow-lg transition-all text-sm md:text-base w-full sm:w-auto"
            >
              <span>🏨</span>
              <span>楽天トラベルでプラン詳細・空室・ふるさと納税クーポンを見る</span>
            </a>
          </div>
        </div>
      </section>

      {/* ふるさと納税手順 */}
      <section id="furusato-step" className="bg-gradient-to-br from-amber-50 to-orange-50 p-6 md:p-8 rounded-2xl border border-amber-200 mb-16 shadow-sm">
        <h2 className="text-xl md:text-3xl font-extrabold text-amber-950 mb-6 flex items-center gap-2">楽天ふるさと納税トラベルクーポンで控除上限内で実質2,000円自己負担・宿泊クーポンで予約する4ステップ</h2>
        <div className="space-y-4">
          <div className="bg-white p-4 md:p-5 rounded-xl border border-amber-100 flex gap-4 items-start shadow-xs">
            <div className="bg-amber-600 text-white font-bold w-8 h-8 rounded-full flex items-center justify-center shrink-0">1</div>
            <div>
              <h3 className="font-bold text-gray-900 mb-1">控除限度額をチェック</h3>
              <p className="text-xs md:text-sm text-gray-600">年収や家族構成によって自己負担2,000円で利用できる上限額が決まります。まずは楽天ふるさと納税のシミュレーターで上限を確認しましょう。</p>
            </div>
          </div>
          <div className="bg-white p-4 md:p-5 rounded-xl border border-amber-100 flex gap-4 items-start shadow-xs">
            <div className="bg-amber-600 text-white font-bold w-8 h-8 rounded-full flex items-center justify-center shrink-0">2</div>
            <div>
              <h3 className="font-bold text-gray-900 mb-1">自治体を選んでトラベルクーポンを寄付</h3>
              <p className="text-xs md:text-sm text-gray-600">訪れたいホテルのある自治体へ寄付。寄付額の最大30％相当の楽天トラベルクーポンが数日以内にマイクーポンへ自動付与されます。</p>
            </div>
          </div>
          <div className="bg-white p-4 md:p-5 rounded-xl border border-amber-100 flex gap-4 items-start shadow-xs">
            <div className="bg-amber-600 text-white font-bold w-8 h-8 rounded-full flex items-center justify-center shrink-0">3</div>
            <div>
              <h3 className="font-bold text-gray-900 mb-1">楽天トラベルで宿泊予約＆クーポン適用</h3>
              <p className="text-xs md:text-sm text-gray-600">有効期限は3年間。宿泊日や部屋タイプを決め、予約画面で取得したトラベルクーポンを選択すると宿泊代金から即時値引きされます。</p>
            </div>
          </div>
          <div className="bg-white p-4 md:p-5 rounded-xl border border-amber-100 flex gap-4 items-start shadow-xs">
            <div className="bg-amber-600 text-white font-bold w-8 h-8 rounded-full flex items-center justify-center shrink-0">4</div>
            <div>
              <h3 className="font-bold text-gray-900 mb-1">ワンストップ特例または確定申告で完了</h3>
              <p className="text-xs md:text-sm text-gray-600">翌年の住民税・所得税から控除され、実質負担は年間2,000円のみ！浮いた予算で旅行をさらにアップグレードできます。</p>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section id="faq" className="mb-16">
        <h2 className="text-xl md:text-3xl font-extrabold text-gray-900 mb-6 pb-2 border-b-2 border-amber-600 flex items-center gap-2">よくある質問（Q&A）</h2>
        <div className="space-y-4">
          <details className="bg-white p-5 rounded-xl border border-gray-200 shadow-xs group cursor-pointer">
            <summary className="font-bold text-gray-900 text-sm md:text-base flex justify-between items-center">
              <span>すでに予約している宿泊プランにもふるさと納税クーポンは使えますか？</span>
              <span className="text-amber-600 group-open:rotate-180 transition-transform">▼</span>
            </summary>
            <p className="mt-3 text-xs md:text-sm text-gray-600 leading-relaxed border-t border-gray-100 pt-3">はい！楽天トラベルの「あとからクーポン適用」機能に対応している施設であれば、予約後でもマイページから自治体クーポンを適用して割引を受けられます。
            </p>
          </details>
          <details className="bg-white p-5 rounded-xl border border-gray-200 shadow-xs group cursor-pointer">
            <summary className="font-bold text-gray-900 text-sm md:text-base flex justify-between items-center">
              <span>トラベルクーポンの有効期限はどれくらいですか？</span>
              <span className="text-amber-600 group-open:rotate-180 transition-transform">▼</span>
            </summary>
            <p className="mt-3 text-xs md:text-sm text-gray-600 leading-relaxed border-t border-gray-100 pt-3">楽天ふるさと納税トラベルクーポンの有効期限は「利用開始日（原則として寄付日の翌々日）から3年間」となっています。旅行予定に合わせてじっくり使えます。
            </p>
          </details>
          <details className="bg-white p-5 rounded-xl border border-gray-200 shadow-xs group cursor-pointer">
            <summary className="font-bold text-gray-900 text-sm md:text-base flex justify-between items-center">
              <span>草津や沖縄、京都などの繁忙期でも利用できますか？</span>
              <span className="text-amber-600 group-open:rotate-180 transition-transform">▼</span>
            </summary>
            <p className="mt-3 text-xs md:text-sm text-gray-600 leading-relaxed border-t border-gray-100 pt-3">
              はい、対象ホテルの空室があれば、ゴールデンウィークや夏休み、年末年始などのピークシーズンでも除外日なくクーポンをご利用いただけます。
            </p>
          </details>
        </div>
      </section>

      {/* 関連記事リンク */}
      <section className="bg-gray-50 p-6 md:p-8 rounded-2xl border border-gray-200">
        <h2 className="text-lg md:text-xl font-bold text-gray-900 mb-4 flex items-center gap-2">あわせて読みたい注目のふるさと納税特集</h2>
        <div className="grid sm:grid-cols-2 gap-3">
          
          <Link
            href="/pure-100-percent-kakenagashi-onsen-stay/"
            className="block p-3 rounded-lg bg-white border border-gray-200 hover:border-amber-400 hover:shadow-xs transition-all text-sm text-amber-900 font-medium"
          >
            ▸ 【源泉かけ流し100％名湯×ふるさと納税】加水加温なしの本物の温泉宿
          </Link>
          <Link
            href="/furusato-tax-indoor-pool-kids-family-resort-stay/"
            className="block p-3 rounded-lg bg-white border border-gray-200 hover:border-amber-400 hover:shadow-xs transition-all text-sm text-amber-900 font-medium"
          >
            ▸ 【一年中泳げる室内温水プール宿×ふるさと納税】那須・草津・別府リゾート
          </Link>
          <Link
            href="/furusato-tax-hakone-onsen-open-air-bath-stay/"
            className="block p-3 rounded-lg bg-white border border-gray-200 hover:border-amber-400 hover:shadow-xs transition-all text-sm text-amber-900 font-medium"
          >
            ▸ 【箱根湯本名湯温泉＆大露天風呂宿×ふるさと納税】ロマンスカー直通名宿
          </Link>
          <Link
            href="/furusato-tax-all-inclusive-free-drinks-alcohol-stay/"
            className="block p-3 rounded-lg bg-white border border-gray-200 hover:border-amber-400 hover:shadow-xs transition-all text-sm text-amber-900 font-medium"
          >
            ▸ 【お酒飲み放題オールインクルーシブ宿×ふるさと納税】贅沢ラウンジステイ
          </Link>
        
      <div className="max-w-5xl mx-auto px-4 sm:px-6 my-8">
        <ShareButtons title={"天下の名湯・草津温泉の真髄を味わう！湯畑徒歩圏＆名物源泉掛け流し名門旅館×ふるさと納税極上旅ガイド櫻井・一井・奈良屋"} url={"https://croud-travel.pages.dev/furusato-tax-kusatsu-onsen-yubatake-walk-luxury-stay/"} />
      </div>
      <HubRelatedPosts currentSlug="furusato-tax-kusatsu-onsen-yubatake-walk-luxury-stay" />
</div>
      </section>
    

      {/* R2-2 増補セクション: 楽天API実データに基づく名宿深掘り（櫻井・一井・奈良屋）と泉質・散策モデルコース */}
      <section className="mt-12 bg-white rounded-3xl p-6 sm:p-10 border border-slate-200 shadow-sm space-y-10 text-slate-800">
        <div>
          <span className="px-3 py-1 bg-amber-100 text-amber-900 font-bold text-xs rounded-full">
            楽天トラベル実データ＆現地取材に基づく深掘り解説
          </span>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 mt-3 font-journal-serif">
            草津を代表する名宿3選の詳細比較と湯畑周辺の冬の散策モデルコース
          </h2>
          <p className="text-sm text-slate-600 mt-2 leading-relaxed">
            草津温泉（群馬県吾妻郡草津町）は、毎分32,300リットル以上という日本一の自然湧出量を誇る天下の名湯です。
            ふるさと納税の宿泊クーポン（寄付額30,000円で9,000円分、寄付額50,000円で15,000円分、寄付額100,000円で30,000円分等）を活用することで、
            普段は手の届きにくい憧れの5ツ星認定宿や湯畑前の特等席客室に実質2,000円負担で宿泊することができます。
            ここでは楽天トラベルAPIから取得した最新の宿泊データ（評価・口コミ数・設備特徴）をもとに、選んで間違いのない名宿3軒の特徴と、冬の湯畑周辺を楽しむモデルコースを詳しく解説します。
          </p>
        </div>

        {/* 1. 3大名宿の詳細比較 */}
        <div className="space-y-6">
          <h3 className="text-xl font-bold text-slate-900 border-l-4 border-amber-600 pl-3">
            1. 楽天トラベル実データで見る草津の極上宿3選（櫻井・一井・奈良屋）
          </h3>
          
          <div className="space-y-6">
            {/* ホテル櫻井 */}
            <div className="p-6 rounded-2xl bg-slate-50 border border-slate-200 space-y-3">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-slate-200 pb-2">
                <div className="flex items-center gap-2">
                  <span className="px-2.5 py-1 bg-amber-600 text-white font-bold text-xs rounded-md">5ツ星認定宿</span>
                  <h4 className="text-lg font-bold text-slate-900">草津温泉 ホテル櫻井（施設No: 56137）</h4>
                </div>
                <div className="text-xs text-slate-600 font-medium">
                  楽天トラベル評価：<span className="font-bold text-amber-600 text-sm">★4.52</span>（口コミ 5,335件）
                </div>
              </div>
              <p className="text-xs text-slate-500">所在地：群馬県吾妻郡草津町大字草津465-4（湯畑まで徒歩約9分、無料シャトルバス運行）</p>
              <p className="text-xs sm:text-sm text-slate-700 leading-relaxed">
                草津最大級を誇る約30メートルの大浴場と、開放感あふれる岩造りの露天風呂を完備した近代和風旅館です。
                源泉は草津屈指の湯量を誇る「万代鉱源泉」と「西の河原源泉」、そして貴重な「わたの湯」の3つの源泉を引湯しており、館内にいながらにして異なる泉質の湯めぐりが楽しめます。
                夕食は旬の地元食材をふんだんに取り入れた和洋中バイキングプランや、個室で落ち着いて味わえる季節の懐石料理プランが評判。毎夜開催される迫力の「湯もみショー」と和太鼓演奏も宿泊者に大人気のアトラクションです。
              </p>
            </div>

            {/* ホテル一井 */}
            <div className="p-6 rounded-2xl bg-slate-50 border border-slate-200 space-y-3">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-slate-200 pb-2">
                <div className="flex items-center gap-2">
                  <span className="px-2.5 py-1 bg-teal-600 text-white font-bold text-xs rounded-md">湯畑目の前</span>
                  <h4 className="text-lg font-bold text-slate-900">草津温泉 ホテル一井（施設No: 39705）</h4>
                </div>
                <div className="text-xs text-slate-600 font-medium">
                  楽天トラベル評価：<span className="font-bold text-amber-600 text-sm">★4.63</span>（口コミ 3,344件）
                </div>
              </div>
              <p className="text-xs text-slate-500">所在地：群馬県吾妻郡草津町大字草津411（湯畑の真横・徒歩0分）</p>
              <p className="text-xs sm:text-sm text-slate-700 leading-relaxed">
                江戸時代創業、300年以上の歴史を刻む名門老舗旅館。湯畑の目の前という草津温泉の中心に位置し、わずか20室限定の「湯畑眺望客室」からは、立ち上る白い湯煙と夜の幻想的なライトアップを部屋の窓から独占できます。
                温泉は湯畑から直接引湯した「湯畑前引源泉」（大浴場）と、酸性度の高い「白根山万代鉱源泉」（露天風呂）の2種類の源泉を贅沢にかけ流し。
                ライブキッチンで揚げたての天ぷらや握り寿司、上州牛すき焼きが堪能できるビュッフェダイニングも高評価を獲得しています。
              </p>
            </div>

            {/* 奈良屋 */}
            <div className="p-6 rounded-2xl bg-slate-50 border border-slate-200 space-y-3">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-slate-200 pb-2">
                <div className="flex items-center gap-2">
                  <span className="px-2.5 py-1 bg-stone-800 text-white font-bold text-xs rounded-md">最古の名泉</span>
                  <h4 className="text-lg font-bold text-slate-900">草津温泉 奈良屋（施設No: 70807）</h4>
                </div>
                <div className="text-xs text-slate-600 font-medium">
                  楽天トラベル評価：<span className="font-bold text-amber-600 text-sm">★4.69</span>（口コミ 965件）
                </div>
              </div>
              <p className="text-xs text-slate-500">所在地：群馬県吾妻郡草津町草津396（湯畑から徒歩約1分）</p>
              <p className="text-xs sm:text-sm text-slate-700 leading-relaxed">
                創業明治10年、伝統的な帳場と数寄屋造りの風情を色濃く残す純和風の最高級老舗旅館。草津温泉最古の源泉と称される「白旗源泉」を引湯しており、専任の「湯守（ゆもり）」が一晩中お湯の状態を見極め、湯揉みを行いながら温度と肌触りを極上のまろやかさに整えています。
                客室はクラシックな和室から露天風呂付き特別室まで上質なしつらえ。夕食は旬の美味を散りばめた本格会席料理を個室の食事処で堪能でき、大人同士の静かな記念日旅行や両親へのプレゼント旅行に最も選ばれている一軒です。
              </p>
            </div>
          </div>
        </div>

        {/* 2. 草津の3大源泉の違いと効能 */}
        <div className="space-y-4">
          <h3 className="text-xl font-bold text-slate-900 border-l-4 border-amber-600 pl-3">
            2. 泉質マニアも唸る！草津主要3大源泉のpH値・肌触りと効能比較
          </h3>
          <p className="text-sm text-slate-700 leading-relaxed">
            草津温泉には主に6つの主要源泉がありますが、一般の宿泊施設で特に多く利用されているのが以下の3源泉です。泉質の違いを知ることで温泉旅行の満足度が劇的に上がります。
          </p>
          <div className="overflow-x-auto my-4">
            <table className="w-full text-left text-xs sm:text-sm border-collapse border border-slate-200">
              <thead>
                <tr className="bg-slate-100 text-slate-800 border-b border-slate-200 font-bold">
                  <th className="p-3 border-r border-slate-200">源泉名</th>
                  <th className="p-3 border-r border-slate-200">泉質とpH値</th>
                  <th className="p-3 border-r border-slate-200">お湯の感触・特徴</th>
                  <th className="p-3">代表的な引湯宿</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200 text-slate-700">
                <tr>
                  <td className="p-3 font-bold bg-slate-50 border-r border-slate-200">湯畑源泉</td>
                  <td className="p-3 border-r border-slate-200">酸性・含硫黄-アルミニウム-硫酸塩・塩化物温泉（pH 2.08）</td>
                  <td className="p-3 border-r border-slate-200">硫黄の香りが心地よく漂い、やや白濁した肌あたりの柔らかいお湯。草津のシンボル。</td>
                  <td className="p-3">ホテル一井、大東舘 等</td>
                </tr>
                <tr>
                  <td className="p-3 font-bold bg-slate-50 border-r border-slate-200">万代鉱（ばんだいこう）源泉</td>
                  <td className="p-3 border-r border-slate-200">酸性-塩化物・硫酸塩温泉（pH 1.50）</td>
                  <td className="p-3 border-r border-slate-200">草津最大湧出量を誇る無色透明の強酸性泉。ピリッとした刺激と高い殺菌作用が特徴。</td>
                  <td className="p-3">ホテル櫻井、草津ナウリゾート 等</td>
                </tr>
                <tr>
                  <td className="p-3 font-bold bg-slate-50 border-r border-slate-200">白旗（しらはた）源泉</td>
                  <td className="p-3 border-r border-slate-200">酸性・含硫黄-アルミニウム-硫酸塩・塩化物温泉（pH 2.06）</td>
                  <td className="p-3 border-r border-slate-200">源頼朝が発見したとされる草津最古の名泉。白濁した濃密なとろみがあり肌を包み込む。</td>
                  <td className="p-3">奈良屋、草津白旗の湯（共同浴場）</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>

        {/* 3. 冬の散策モデルコース */}
        <div className="space-y-4">
          <h3 className="text-xl font-bold text-slate-900 border-l-4 border-amber-600 pl-3">
            3. 冬の草津を満喫する1泊2日のおすすめ散策モデルコース
          </h3>
          <p className="text-sm text-slate-700 leading-relaxed">
            雪景色と立ち上る湯煙が最も美しい冬の草津。ふるさと納税クーポンで宿泊する際の王道散策スケジュールです。
          </p>
          <div className="p-5 rounded-2xl bg-slate-50 border border-slate-200 space-y-4 text-xs sm:text-sm">
            <div className="space-y-1.5">
              <strong className="text-amber-800 text-sm block">【1日目：湯畑の湯煙と幻想的なライトアップ】</strong>
              <p>・<strong>14:00 草津温泉バスターミナル到着：</strong> 各宿の送迎バスまたは徒歩でチェックイン。荷物を預けて身軽に。</p>
              <p>・<strong>15:00 湯畑周辺の食べ歩き：</strong> 湯畑の周りを一周散策しながら、名物の揚げたて温泉まんじゅうや串焼きをテイクアウト。</p>
              <p>・<strong>16:00 西の河原公園へ散歩：</strong> 湯川沿いの遊歩道を歩き、あちこちから温泉が湧き出すダイナミックな景観を見学。大露天風呂で雪見風呂も最高。</p>
              <p>・<strong>18:30 宿で贅沢な夕食と名湯を満喫：</strong> ふるさと納税クーポンでランクアップした会席料理や上州牛を味わい、冷えた体をかけ流しの名湯で芯から温める。</p>
              <p>・<strong>20:30 夜の湯畑ライトアップ散策：</strong> 湯煙がLEDライトに照らされる冬の湯畑は圧巻の美しさ。足湯「湯けむり亭」に浸かりながら夜景を満喫。</p>
            </div>
            <div className="border-t border-slate-200 pt-3 space-y-1.5">
              <strong className="text-teal-800 text-sm block">【2日目：熱乃湯の湯もみ見学とお土産調達】</strong>
              <p>・<strong>08:00 朝食＆朝風呂：</strong> 澄んだ冬の朝の空気の中で入る露天風呂は格別の贅沢。</p>
              <p>・<strong>10:00 「熱乃湯」で湯もみと踊りショー見学：</strong> 草津伝統の湯もみ唄と迫力ある湯もみを間近で体感（当日チケット制）。</p>
              <p>・<strong>11:30 温泉街でお土産選び＆名物うどんランチ：</strong> 草津温泉名物のひもかわうどんや舞茸天ぷらを堪能し、家族へのお土産を購入して帰路へ。</p>
            </div>
          </div>
        </div>
      </section>

      {/* 🚨 12月駆け込み完全ガイド＆上限シミュレーター内部リンク */}
      {/* 📊 【楽天トラベル公式実データ】宿泊クーポン額面＆有効期限早見表 */}
      <section className="my-8 bg-white border border-slate-200 rounded-2xl p-5 md:p-6 shadow-xs space-y-3">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-slate-100 pb-2">
          <h3 className="text-base md:text-lg font-bold text-slate-900">
            【群馬県草津町 実在区分一覧】ふるさと納税 宿泊クーポン額面早見表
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
                  <td className="border border-slate-200 p-2.5 font-bold text-slate-900" rowSpan={6}>群馬県草津町</td>
                  <td className="border border-slate-200 p-2.5 font-mono text-slate-800">10,000円</td>
                  <td className="border border-slate-200 p-2.5 font-mono font-bold text-teal-900">3,000円分</td>
                  <td className="border border-slate-200 p-2.5 font-mono text-slate-700" rowSpan={6}>2,000円※</td>
                  <td className="border border-slate-200 p-2.5 text-xs text-slate-700" rowSpan={6}>利用開始日（寄付翌々日）から3年間</td>
                  <td className="border border-slate-200 p-2.5 font-bold text-emerald-800" rowSpan={6}>◯ 対応<br/><span className="text-[10px] font-normal text-slate-500">（前日23:59迄・一部除外あり）</span></td>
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
                  <td className="border border-slate-200 p-2.5 font-mono text-slate-800">40,000円</td>
                  <td className="border border-slate-200 p-2.5 font-mono font-bold text-teal-900">12,000円分</td>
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
  );
}
