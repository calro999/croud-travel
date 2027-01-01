import ShareButtons from "@/app/components/ShareButtons";
import HubRelatedPosts from "@/app/components/HubRelatedPosts";
import React from 'react';
import Link from 'next/link';
import { Metadata } from 'next';

export const metadata: Metadata = {
  title: "金沢をふるさと納税でお得に旅する！兼六園の美景＆近江町市場の海の幸！加賀百万石の名門ホテル特集",
  description: '北陸新幹線で東京から最速約2時間15分！加賀百万石の城下町・石川県金沢市を楽天ふるさと納税でお得に贅沢ステイ。金沢駅東口直結のランドマーク「ホテル日航金沢」、兼六園すぐ隣で天然温泉が湧くクラシック宿「金沢白鳥路 ホテル山楽」、',
  keywords: '金沢 ホテル ふるさと納税,ホテル日航金沢 ふるさと納税,金沢白鳥路ホテル山楽 クーポン,THE HOTEL SANRAKU KANAZAWA 宿泊,金沢市 ふるさと納税 旅行',
  alternates: {
    canonical: "https://croud-travel.pages.dev/furusato-tax-kanazawa-kenrokuen-gourmet-stay/",
  },
  openGraph: {
    title: "金沢をふるさと納税でお得に旅する！兼六園の美景＆近江町市場の海の幸！加賀百万石の名門ホテル特集",
    description: '北陸新幹線で東京から最速約2時間15分！加賀百万石の城下町・石川県金沢市を楽天ふるさと納税でお得に贅沢ステイ。金沢駅東口直結のランドマーク「ホテル日航金沢」、兼六園すぐ隣で天然温泉が湧くクラシック宿「金沢白鳥路 ホテル山楽」、近江町市場徒歩すぐの中庭庭園ホテル「THE HOTEL SANRAKU K…',
    url: 'https://croud-travel.pages.dev/furusato-tax-kanazawa-kenrokuen-gourmet-stay/',
    siteName: 'トラベルガイド - 旅宿クラウド',
    locale: 'ja_JP',
    type: 'article',
  },
};

export default function FurusatoArticlePage() {
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: '金沢をふるさと納税でお得に旅する！兼六園の美景＆近江町市場の海の幸！加賀百万石の名門ホテル特集｜ホテル日航金沢・白鳥路山楽・THE HOTEL SANRAKU',
    description: '北陸新幹線で東京から最速約2時間15分！加賀百万石の城下町・石川県金沢市を楽天ふるさと納税でお得に贅沢ステイ。金沢駅東口直結のランドマーク「ホテル日航金沢」、兼六園すぐ隣で天然温泉が湧くクラシック宿「金沢白鳥路 ホテル山楽」、近江町市場徒歩すぐの中庭庭園ホテル「THE HOTEL SANRAKU KANAZAWA」を徹底比較。金沢市トラベルクーポン活用術を網羅。',
    author: {
      '@type': 'Organization',
      name: '旅宿クラウド 観光・ふるさと納税調査班',
      url: 'https://croud-travel.pages.dev/',
    },
    publisher: {
      '@type': 'Organization',
      name: '旅宿クラウド',
      logo: {
        '@type': 'ImageObject',
        url: 'https://croud-travel.pages.dev/logo.png',
      },
    },
    datePublished: '2026-10-18T01:10:00+09:00',
    dateModified: '2026-10-19T01:10:00+09:00',
    mainEntityOfPage: 'https://croud-travel.pages.dev/furusato-tax-kanazawa-kenrokuen-gourmet-stay/',
  };


  return (
    <main className="min-h-screen bg-stone-50 text-stone-800 antialiased font-sans pb-20">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify({"@context":"https://schema.org","@type":"FAQPage","mainEntity":[{"@type": "Question", "name": "Q. 「ホテル日航金沢」へのアクセスや移動方法について", "acceptedAnswer": {"@type": "Answer", "text": "A. 「ホテル日航金沢」へは、JR金沢駅兼六園口（東口）より地下道で直結、徒歩3分程／小松空港より車で約40分。最寄りの金沢駅からの経路案内も充実しています。"}}, {"@type": "Question", "name": "Q. 「ホテル日航金沢」の魅力や予約時のポイントは？", "acceptedAnswer": {"@type": "Answer", "text": "A. 「ホテル日航金沢」は『ＪＲ金沢駅兼六園口（東口）より徒歩３分程の高層ホテル。客室は全て１７階以上／全室Wi-Fi接続無料。』という点が旅行者から高く支持されています。連休や人気シーズンは予約が集中しやすいため、空室状況はお早めのチェックが安心です。"}}, {"@type": "Question", "name": "Q. プラン選びや宿の比較で意識すべき点は？", "acceptedAnswer": {"@type": "Answer", "text": "A. 「ホテル日航金沢」と「金沢白鳥路 ホテル山楽」はそれぞれ立地や施設設備に独自の魅力があります。湯巡り重視か、料理やお部屋の寛ぎ重視かなど、今回の旅の目的に合わせてお選びください。"}}]}) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify({"@context":"https://schema.org","@type":"BreadcrumbList","itemListElement":[{"@type":"ListItem","position":1,"name":"ホーム","item":"https://croud-travel.pages.dev/"},{"@type":"ListItem","position":2,"name":"特集一覧","item":"https://croud-travel.pages.dev/features/"},{"@type":"ListItem","position":3,"name":"【金沢×ふるさと納税】兼六園の美景＆近江町市場の海の幸！加賀百万石の名門ホテル特集｜ホテル日航金沢・白鳥路山楽・THE HOTEL SANRAKU","item":"https://croud-travel.pages.dev/furusato-tax-kanazawa-kenrokuen-gourmet-stay/"}]}) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      {/* パンくずリスト */}
      <nav className="max-w-4xl mx-auto px-4 sm:px-6 pt-6 pb-2 text-xs text-stone-500 flex items-center gap-1.5">
        <Link href="/" className="hover:underline">ホーム</Link>
        <span>/</span>
        <Link href="/travel-savings-guide/" className="hover:underline">ふるさと納税旅行ガイド</Link>
        <span>/</span>
        <span className="text-stone-700 font-medium truncate">【金沢×ふるさと納税】兼六園の美景＆近江町市場の海の幸！加賀百万石の名門ホテル特集｜ホテル日航金沢・白鳥路山楽・THE HOTEL SANRAKU</span>
      </nav>

      {/* ヒーローセクション */}
      <header className="max-w-4xl mx-auto px-4 sm:px-6 py-8 sm:py-12 space-y-4">
        <div className="inline-flex items-center gap-2 bg-amber-100/80 text-amber-900 text-xs font-semibold px-3 py-1 rounded-full border border-amber-200">
          <span>♨️</span>
          <span>石川県金沢市（兼六園・ひがし茶屋街） ふるさと納税・名湯宿特集</span>
        </div>
        <h1 className="text-2xl sm:text-4xl font-extrabold font-serif text-stone-900 tracking-tight leading-snug">金沢をふるさと納税でお得に旅する！兼六園の美景＆近江町市場の海の幸！加賀百万石の名門ホテル特集｜ホテル日航金沢・白鳥路山楽・THE HOTEL SANRAKU</h1>
        <div className="my-2 flex items-center justify-center gap-2">
          <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded text-[11px] font-bold bg-stone-800 text-amber-400 border border-amber-500/30">
            <span>PR</span>
            <span>※本記事にはプロモーション（広告）が含まれています。</span>
          </span>
          <span className="text-xs text-stone-400 ml-2">最終更新日: 2026年11月30日</span>
        </div>
        <p className="text-stone-600 text-sm sm:text-base leading-relaxed">
          北陸新幹線で東京から最速約2時間15分！加賀百万石の城下町・石川県金沢市を楽天ふるさと納税でお得に贅沢ステイ。金沢駅東口直結のランドマーク「ホテル日航金沢」、兼六園すぐ隣で天然温泉が湧くクラシック宿「金沢白鳥路 ホテル山楽」、近江町市場徒歩すぐの中庭庭園ホテル「THE HOTEL SANRAKU KANAZAWA」を徹底比較。金沢市トラベルクーポン活用術を網羅。
        </p>
      </header>
      <div className="max-w-5xl mx-auto px-4 sm:px-6 my-6">
        <ShareButtons title={"金沢をふるさと納税でお得に旅する！兼六園の美景＆近江町市場の海の幸！加賀百万石の名門ホテル特集"} url={"https://croud-travel.pages.dev/furusato-tax-kanazawa-kenrokuen-gourmet-stay/"} />
      </div>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 space-y-12">
        {/* リード文セクション */}
        <section className="bg-white rounded-3xl p-6 sm:p-8 shadow-sm border border-stone-200/80 space-y-4">
          <h2 className="text-lg sm:text-xl font-bold font-serif text-amber-900 border-b border-amber-100 pb-3">雪吊りの兼六園と紅殻格子の茶屋街——加賀百万石の美意識と日本海の極上鮮魚を味わう雅な古都ステイ</h2>
          <p className="text-stone-700 text-sm sm:text-base leading-relaxed">
            石川県の中央部に位置し、前田家加賀百万石の栄華を今に伝える城下町・金沢。国の特別名勝「兼六園」では春の桜、初夏のかきつばた、秋の紅葉、そして冬の風物詩「雪吊り」と四季を通じて日本庭園の最高峰の景観が広がります。金沢城公園の壮麗な菱櫓・五十間長屋や、石畳に格子戸が連なる「ひがし茶屋街」「主計町茶屋街」、現代アートの発信地「金沢21世紀美術館」など、伝統とモダンが美しく共存する日本有数の文化都市です。
          </p>
          <p className="text-stone-700 text-sm sm:text-base leading-relaxed">
            金沢滞在の大きな楽しみは、「金沢の台所」近江町市場から届く新鮮なのどぐろ、加能ガニ、甘エビ、香箱ガニ、ブリなどの日本海の幸と、伝統の加賀野菜を取り入れた治部煮などの本格加賀料理。石川県金沢市へのふるさと納税を利用すれば、30%相当の楽天トラベルクーポンにより憧れのハイクラスホテルへお得に宿泊でき、観光・グルメ・文化体験を最高に贅沢にアップグレードできます。
          </p>
        </section>

        {/* 比較サマリー表 */}
        <section className="bg-amber-50/50 rounded-3xl p-6 sm:p-8 border border-amber-100/80 space-y-4">
          <h3 className="text-base sm:text-lg font-bold font-serif text-stone-900">今回ご紹介する厳選3名宿の比較サマリー</h3>
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs sm:text-sm border-collapse bg-white rounded-xl shadow-xs">
              <thead>
                <tr className="border-b border-stone-200 bg-stone-100/70 text-stone-700">
                  <th className="p-3 font-bold">宿名</th>
                  <th className="p-3 font-bold">評価</th>
                  <th className="p-3 font-bold">最大の特徴</th>
                  <th className="p-3 font-bold">おすすめの過ごし方</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-stone-100">
                
                <tr>
                  <td className="p-3 font-bold text-amber-900">ホテル日航金沢</td>
                  <td className="p-3 font-bold">★ 4.7</td>
                  <td className="p-3 text-stone-600">JR金沢駅東口地下直結・地上30階の超高層ランドマーク！金沢の街並みを一望するスカイビューと朝食日本一クラスの美食</td>
                  <td className="p-3 text-stone-600">最高峰の格式・贅沢ステイ</td>
                </tr>
                <tr>
                  <td className="p-3 font-bold text-amber-900">金沢白鳥路　ホテル山楽</td>
                  <td className="p-3 font-bold">★ 4.55</td>
                  <td className="p-3 text-stone-600">兼六園・金沢城公園へ徒歩約3分！大正ロマンのステンドグラスと金沢市内屈指の美肌天然温泉</td>
                  <td className="p-3 text-stone-600">抜群の立地・名湯満喫</td>
                </tr>
                <tr>
                  <td className="p-3 font-bold text-amber-900">ＴＨＥ　ＨＯＴＥＬ　ＳＡＮＲＡＫＵ　ＫＡＮＡＺＡＷＡ（ザ　ホテル山楽　金沢）</td>
                  <td className="p-3 font-bold">★ 4.7</td>
                  <td className="p-3 text-stone-600">近江町市場まで徒歩1分！四季を映す中庭日本庭園の滝と贅を尽くした全室クラシックスイート仕様</td>
                  <td className="p-3 text-stone-600">温もり空間・アットホーム旅</td>
                </tr>
              </tbody>
            </table>
          </div>
        </section>

        {/* ホテル詳細カード一覧 */}
        <section className="space-y-8">
          <h2 className="text-xl sm:text-2xl font-bold font-serif text-stone-900 flex items-center gap-2">厳選3宿の詳細レビュー＆ふるさと納税活用ガイド</h2>

          {/* ホテル 1 */}
          <article className="bg-white rounded-3xl overflow-hidden shadow-sm border border-stone-200/80 transition hover:shadow-md">
            <div className="relative aspect-video sm:aspect-[16/9] w-full overflow-hidden bg-stone-100">
              <img
                src="https://img.travel.rakuten.co.jp/share/HOTEL/2050/2050.jpg"
                alt="ホテル日航金沢"
                className="w-full h-full object-cover"
                loading="eager" fetchPriority="high"
              />
              <div className="absolute top-4 left-4 bg-stone-900/80 backdrop-blur-sm text-white text-xs px-3 py-1.5 rounded-full font-semibold">
                第1選
              </div>
              <div className="absolute bottom-4 right-4 bg-white/90 backdrop-blur-sm text-stone-900 text-xs px-3 py-1.5 rounded-full font-bold shadow">
                ★ 4.7（口コミ 2812件）
              </div>
            </div>

            <div className="p-6 sm:p-8 space-y-6">
              <div className="space-y-2">
                <span className="text-xs font-bold text-amber-700 uppercase tracking-wider">石川県金沢市（兼六園・ひがし茶屋街）</span>
                <h3 className="text-xl sm:text-2xl font-bold font-serif text-stone-900 leading-snug">ホテル日航金沢</h3>
                <p className="text-xs sm:text-sm font-medium text-amber-800">
                  JR金沢駅東口地下直結・地上30階の超高層ランドマーク！金沢の街並みを一望するスカイビューと朝食日本一クラスの美食
                </p>
              </div>

              <div className="border-t border-b border-stone-100 py-4 space-y-3">
                <h4 className="font-bold text-stone-900 text-sm sm:text-base font-serif">ホテル日航金沢 —— 北陸随一の高層ホテル。地上130mからのパノラマと一流シェフが織りなす極上ダイニング</h4>
                <div className="grid gap-3 text-xs sm:text-sm text-stone-700">
                  
                  <div className="bg-stone-50 p-3.5 rounded-xl border border-stone-200/60">
                    <h5 className="font-bold text-stone-900 mb-1 flex items-center gap-1.5">JR金沢駅東口から地下道直結で徒歩わずか3分の圧倒的利便性</h5>
                    <p className="text-stone-600 leading-relaxed">新幹線改札から雨や雪に濡れずにチェックイン。金沢駅バスターミナルも目の前で、市内観光の拠点として最高峰です。</p>
                  </div>
                  <div className="bg-stone-50 p-3.5 rounded-xl border border-stone-200/60">
                    <h5 className="font-bold text-stone-900 mb-1 flex items-center gap-1.5">全客室が17階以上の高層階に位置する贅沢なパノラマビュー</h5>
                    <p className="text-stone-600 leading-relaxed">客室の大きな窓から金沢市街や日本海、白山連峰を一望。夜には宝石箱のような夜景が広がります。</p>
                  </div>
                  <div className="bg-stone-50 p-3.5 rounded-xl border border-stone-200/60">
                    <h5 className="font-bold text-stone-900 mb-1 flex items-center gap-1.5">楽天トラベル朝食フェスティバル上位の豪華朝食バイキング</h5>
                    <p className="text-stone-600 leading-relaxed">名物の車麩フレンチトーストや近江町市場直送の刺身、郷土料理治部煮など、贅を尽くした朝の食体験が評判です。</p>
                  </div>
                </div>
              </div>

              {/* レビュー抜粋 */}
              <div className="bg-amber-50/60 p-4 rounded-2xl border border-amber-100 text-xs sm:text-sm space-y-1.5">
                <span className="font-bold text-amber-900 flex items-center gap-1.5">
                  <span>💬</span> 実際の宿泊者からの評価・口コミ
                </span>
                <p className="text-stone-700 leading-relaxed">楽天トラベル評価4.70点、口コミ7000件超。「駅直結で立地最高、お部屋からの眺望と朝食の美味しさが異次元」「スタッフのサービスが洗練されていて金沢ならここ一択」と絶賛。</p>
              </div>

              {/* 宿基本情報 */}
              <div className="text-xs text-stone-500 grid sm:grid-cols-2 gap-2 bg-stone-50 p-4 rounded-xl">
                <div><span className="font-semibold text-stone-700">住所：</span>石川県 金沢市本町2-15-1</div>
                <div><span className="font-semibold text-stone-700">宿泊目安：</span>¥10,200〜 /人</div>
                <div><span className="font-semibold text-stone-700">楽天施設ID：</span>2050</div>
                <div><span className="font-semibold text-stone-700">予約区分：</span>楽天ふるさと納税トラベルクーポン対象</div>
              </div>

              <div className="pt-2">
                <a
                  href="https://hb.afl.rakuten.co.jp/hgc/54d2a438.4bc4abc2.54d2a439.aa1be583/?pc=https%3A%2F%2Ftravel.rakuten.co.jp%2FHOTEL%2F2050%2F2050.html"
                  target="_blank"
                  rel="sponsored noopener noreferrer"
                  className="block w-full text-center bg-gradient-to-r from-amber-700 to-amber-900 hover:from-amber-800 hover:to-stone-900 text-white font-bold py-3.5 px-6 rounded-xl shadow transition"
                >
                  【楽天トラベル】ホテル日航金沢 の宿泊プランとクーポン適用はこちら →
                </a>
              </div>
            </div>
          
      {/* 🚨 12月駆け込み完全ガイド＆上限シミュレーター内部リンク */}
      <section className="my-8 bg-amber-50/80 border border-amber-300 rounded-2xl p-5 text-xs text-amber-950 space-y-2">
        <h4 className="font-bold text-amber-900 flex items-center gap-1.5 text-sm">
          <span>🚨</span>
          <span>2027年分のふるさと納税 計画・控除上限お役立ちガイド</span>
        </h4>
        <p className="text-slate-700 leading-relaxed">
          2026年分に寄付した人は、ワンストップ特例申請書が2027年1月10日必着です。2027年分は旅行時期と控除上限の目安を先に決めてから自治体を比べましょう（2027年1月1日確認）。
        </p>
        <div className="flex flex-wrap gap-3 pt-1">
          <Link href="/furusato-tax-december-yearend-rush-guide/" className="font-bold text-amber-800 underline hover:text-amber-950">
            👉 【12月駆け込み完全ガイド】31日締切・失敗しない宿泊クーポン攻略 →
          </Link>
          <Link href="/furusato/simulator/" className="font-bold text-teal-800 underline hover:text-teal-950">
            📊 【控除シミュレーター】年収別上限額と残り枠を計算する →
          </Link>
          <Link href="/furusato/coupon-table/" className="font-bold text-teal-800 underline hover:text-teal-950">
            📋 【主要20自治体横断】宿泊クーポン比較一覧表 →
          </Link>
        </div>
      </section>
    
    </article>

          {/* ホテル 2 */}
          <article className="bg-white rounded-3xl overflow-hidden shadow-sm border border-stone-200/80 transition hover:shadow-md">
            <div className="relative aspect-video sm:aspect-[16/9] w-full overflow-hidden bg-stone-100">
              <img
                src="https://img.travel.rakuten.co.jp/share/HOTEL/9004/9004.jpg"
                alt="金沢白鳥路　ホテル山楽"
                className="w-full h-full object-cover"
                loading="lazy"
              />
              <div className="absolute top-4 left-4 bg-stone-900/80 backdrop-blur-sm text-white text-xs px-3 py-1.5 rounded-full font-semibold">
                第2選
              </div>
              <div className="absolute bottom-4 right-4 bg-white/90 backdrop-blur-sm text-stone-900 text-xs px-3 py-1.5 rounded-full font-bold shadow">
                ★ 4.55（口コミ 2831件）
              </div>
            </div>

            <div className="p-6 sm:p-8 space-y-6">
              <div className="space-y-2">
                <span className="text-xs font-bold text-amber-700 uppercase tracking-wider">石川県金沢市（兼六園・ひがし茶屋街）</span>
                <h3 className="text-xl sm:text-2xl font-bold font-serif text-stone-900 leading-snug">金沢白鳥路　ホテル山楽</h3>
                <p className="text-xs sm:text-sm font-medium text-amber-800">
                  兼六園・金沢城公園へ徒歩約3分！大正ロマンのステンドグラスと金沢市内屈指の美肌天然温泉
                </p>
              </div>

              <div className="border-t border-b border-stone-100 py-4 space-y-3">
                <h4 className="font-bold text-stone-900 text-sm sm:text-base font-serif">金沢白鳥路 ホテル山楽 —— 金沢城の麓に佇むクラシックホテル。自家源泉の琥珀色天然温泉と加賀会席</h4>
                <div className="grid gap-3 text-xs sm:text-sm text-stone-700">
                  
                  <div className="bg-stone-50 p-3.5 rounded-xl border border-stone-200/60">
                    <h5 className="font-bold text-stone-900 mb-1 flex items-center gap-1.5">金沢城公園に隣接し兼六園や21世紀美術館へも徒歩すぐの好立地</h5>
                    <p className="text-stone-600 leading-relaxed">早朝の無料開園時の兼六園散歩に最適。緑豊かな白鳥路の遊歩道に面し、静寂な大人の時間を過ごせます。</p>
                  </div>
                  <div className="bg-stone-50 p-3.5 rounded-xl border border-stone-200/60">
                    <h5 className="font-bold text-stone-900 mb-1 flex items-center gap-1.5">敷地内から湧出する炭酸水素塩泉の自家源泉「美肌の湯」</h5>
                    <p className="text-stone-600 leading-relaxed">金沢市街地では希少な本格天然温泉。とろりとした琥珀色のお湯が旅の疲れを優しく解きほぐします。</p>
                  </div>
                  <div className="bg-stone-50 p-3.5 rounded-xl border border-stone-200/60">
                    <h5 className="font-bold text-stone-900 mb-1 flex items-center gap-1.5">大正ロマン薫るステンドグラスのロビーと伝統の加賀会席料理</h5>
                    <p className="text-stone-600 leading-relaxed">九谷焼や金箔をあしらった気品ある空間。のどぐろや能登牛、加賀野菜を贅沢に使った料理を堪能できます。</p>
                  </div>
                </div>
              </div>

              {/* レビュー抜粋 */}
              <div className="bg-amber-50/60 p-4 rounded-2xl border border-amber-100 text-xs sm:text-sm space-y-1.5">
                <span className="font-bold text-amber-900 flex items-center gap-1.5">
                  <span>💬</span> 実際の宿泊者からの評価・口コミ
                </span>
                <p className="text-stone-700 leading-relaxed">楽天トラベル評価4.55点、口コミ3400件超。「兼六園がすぐ隣で観光に最高、天然温泉がお肌すべすべになった」「クラシカルなステンドグラスが美しくお料理も絶品」と大好評。</p>
              </div>

              {/* 宿基本情報 */}
              <div className="text-xs text-stone-500 grid sm:grid-cols-2 gap-2 bg-stone-50 p-4 rounded-xl">
                <div><span className="font-semibold text-stone-700">住所：</span>石川県 金沢市丸の内6-3</div>
                <div><span className="font-semibold text-stone-700">宿泊目安：</span>¥7,250〜 /人</div>
                <div><span className="font-semibold text-stone-700">楽天施設ID：</span>9004</div>
                <div><span className="font-semibold text-stone-700">予約区分：</span>楽天ふるさと納税トラベルクーポン対象</div>
              </div>

              <div className="pt-2">
                <a
                  href="https://hb.afl.rakuten.co.jp/hgc/54d2a438.4bc4abc2.54d2a439.aa1be583/?pc=https%3A%2F%2Ftravel.rakuten.co.jp%2FHOTEL%2F9004%2F9004.html"
                  target="_blank"
                  rel="sponsored noopener noreferrer"
                  className="block w-full text-center bg-gradient-to-r from-amber-700 to-amber-900 hover:from-amber-800 hover:to-stone-900 text-white font-bold py-3.5 px-6 rounded-xl shadow transition"
                >
                  【楽天トラベル】金沢白鳥路　ホテル山楽 の宿泊プランとクーポン適用はこちら →
                </a>
              </div>
            </div>
          </article>

          {/* ホテル 3 */}
          <article className="bg-white rounded-3xl overflow-hidden shadow-sm border border-stone-200/80 transition hover:shadow-md">
            <div className="relative aspect-video sm:aspect-[16/9] w-full overflow-hidden bg-stone-100">
              <img
                src="https://img.travel.rakuten.co.jp/share/HOTEL/184275/184275.jpg"
                alt="ＴＨＥ　ＨＯＴＥＬ　ＳＡＮＲＡＫＵ　ＫＡＮＡＺＡＷＡ（ザ　ホテル山楽　金沢）"
                className="w-full h-full object-cover"
                loading="lazy"
              />
              <div className="absolute top-4 left-4 bg-stone-900/80 backdrop-blur-sm text-white text-xs px-3 py-1.5 rounded-full font-semibold">
                第3選
              </div>
              <div className="absolute bottom-4 right-4 bg-white/90 backdrop-blur-sm text-stone-900 text-xs px-3 py-1.5 rounded-full font-bold shadow">
                ★ 4.7（口コミ 848件）
              </div>
            </div>

            <div className="p-6 sm:p-8 space-y-6">
              <div className="space-y-2">
                <span className="text-xs font-bold text-amber-700 uppercase tracking-wider">石川県金沢市（兼六園・ひがし茶屋街）</span>
                <h3 className="text-xl sm:text-2xl font-bold font-serif text-stone-900 leading-snug">ＴＨＥ　ＨＯＴＥＬ　ＳＡＮＲＡＫＵ　ＫＡＮＡＺＡＷＡ（ザ　ホテル山楽　金沢）</h3>
                <p className="text-xs sm:text-sm font-medium text-amber-800">
                  近江町市場まで徒歩1分！四季を映す中庭日本庭園の滝と贅を尽くした全室クラシックスイート仕様
                </p>
              </div>

              <div className="border-t border-b border-stone-100 py-4 space-y-3">
                <h4 className="font-bold text-stone-900 text-sm sm:text-base font-serif">THE HOTEL SANRAKU KANAZAWA —— 伝統とモダンが美しく融合。中庭の滝を眺めるクラブラウンジと美食</h4>
                <div className="grid gap-3 text-xs sm:text-sm text-stone-700">
                  
                  <div className="bg-stone-50 p-3.5 rounded-xl border border-stone-200/60">
                    <h5 className="font-bold text-stone-900 mb-1 flex items-center gap-1.5">ホテル中央に広がる約120坪の中庭日本庭園と流れる滝の借景</h5>
                    <p className="text-stone-600 leading-relaxed">客室やロビーから眺める四季折々の庭園風景。夜のライトアップされた水と緑のコントラストが幻想的です。</p>
                  </div>
                  <div className="bg-stone-50 p-3.5 rounded-xl border border-stone-200/60">
                    <h5 className="font-bold text-stone-900 mb-1 flex items-center gap-1.5">近江町市場まで徒歩わずか1分・ひがし茶屋街も徒歩圏内</h5>
                    <p className="text-stone-600 leading-relaxed">市場での海鮮丼の朝食や食べ歩き、夜の割烹巡りにも抜群の立地。金沢の食文化を間近に体感できます。</p>
                  </div>
                  <div className="bg-stone-50 p-3.5 rounded-xl border border-stone-200/60">
                    <h5 className="font-bold text-stone-900 mb-1 flex items-center gap-1.5">専任スタッフがもてなす優雅なプレミアクラブラウンジ</h5>
                    <p className="text-stone-600 leading-relaxed">クラブフロア宿泊者限定のラウンジ。金沢銘菓や地酒、カクテルタイムのオードブルを心ゆくまで楽しめます。</p>
                  </div>
                </div>
              </div>

              {/* レビュー抜粋 */}
              <div className="bg-amber-50/60 p-4 rounded-2xl border border-amber-100 text-xs sm:text-sm space-y-1.5">
                <span className="font-bold text-amber-900 flex items-center gap-1.5">
                  <span>💬</span> 実際の宿泊者からの評価・口コミ
                </span>
                <p className="text-stone-700 leading-relaxed">楽天トラベル評価4.70点、口コミ極めて高評価。「近江町市場の目の前で便利、中庭の滝を見ながら過ごすラウンジが最高」「お部屋の内装が豪華でスタッフも親切」とリピーター続出。</p>
              </div>

              {/* 宿基本情報 */}
              <div className="text-xs text-stone-500 grid sm:grid-cols-2 gap-2 bg-stone-50 p-4 rounded-xl">
                <div><span className="font-semibold text-stone-700">住所：</span>石川県 金沢市尾張町1丁目1番1号</div>
                <div><span className="font-semibold text-stone-700">宿泊目安：</span>¥8,700〜 /人</div>
                <div><span className="font-semibold text-stone-700">楽天施設ID：</span>184275</div>
                <div><span className="font-semibold text-stone-700">予約区分：</span>楽天ふるさと納税トラベルクーポン対象</div>
              </div>

              <div className="pt-2">
                <a
                  href="https://hb.afl.rakuten.co.jp/hgc/54d2a438.4bc4abc2.54d2a439.aa1be583/?pc=https%3A%2F%2Ftravel.rakuten.co.jp%2FHOTEL%2F184275%2F184275.html"
                  target="_blank"
                  rel="sponsored noopener noreferrer"
                  className="block w-full text-center bg-gradient-to-r from-amber-700 to-amber-900 hover:from-amber-800 hover:to-stone-900 text-white font-bold py-3.5 px-6 rounded-xl shadow transition"
                >
                  【楽天トラベル】ＴＨＥ　ＨＯＴＥＬ　ＳＡＮＲＡＫＵ　ＫＡＮＡＺＡＷＡ（ザ　ホテル山楽　金沢） の宿泊プランとクーポン適用はこちら →
                </a>
              </div>
            </div>
          </article>
        </section>

        {/* エリア観光・見どころ */}
        <section className="space-y-4">
          <h2 className="text-xl sm:text-2xl font-bold font-serif text-stone-900 flex items-center gap-2">兼六園・金沢城公園＆ひがし茶屋街・近江町市場観光ガイド</h2>
          <div className="grid gap-4">

            <div className="bg-white p-5 rounded-2xl border border-stone-200/80 shadow-sm space-y-2">
              <h4 className="font-bold text-stone-900 text-sm sm:text-base font-serif flex items-center gap-2"><span className="w-6 h-6 rounded-full bg-amber-100 text-amber-900 flex items-center justify-center text-xs font-sans font-bold">1</span>
                特別名勝「兼六園」の六勝（宏大・幽邃・人力・蒼古・水泉・眺望）</h4>
              <p className="text-xs sm:text-sm text-stone-600 leading-relaxed pl-8">
                徽軫灯籠（ことじとうろう）や霞ヶ池。冬の雪吊りや初夏のかきつばた、秋の紅葉など、どの季節に訪れても息をのむ名園の美に出会えます。
              </p>
            </div>
            <div className="bg-white p-5 rounded-2xl border border-stone-200/80 shadow-sm space-y-2">
              <h4 className="font-bold text-stone-900 text-sm sm:text-base font-serif flex items-center gap-2"><span className="w-6 h-6 rounded-full bg-amber-100 text-amber-900 flex items-center justify-center text-xs font-sans font-bold">2</span>
                ひがし茶屋街の紅殻格子（ベンガラ）と金箔ソフトクリーム</h4>
              <p className="text-xs sm:text-sm text-stone-600 leading-relaxed pl-8">
                江戸時代の茶屋建築が美しく残る重要伝統的建造物群保存地区。金箔貼り体験や、お茶屋美術館の見学、町家カフェ巡りが人気です。
              </p>
            </div>
            <div className="bg-white p-5 rounded-2xl border border-stone-200/80 shadow-sm space-y-2">
              <h4 className="font-bold text-stone-900 text-sm sm:text-base font-serif flex items-center gap-2"><span className="w-6 h-6 rounded-full bg-amber-100 text-amber-900 flex items-center justify-center text-xs font-sans font-bold">3</span>
                「金沢市民の台所」近江町市場での日本海海鮮グルメ食べ歩き</h4>
              <p className="text-xs sm:text-sm text-stone-600 leading-relaxed pl-8">
                約170店舗がひしめく活気あふれる市場。新鮮なウニや牡蠣の立ち食い、豪華海鮮丼、のどぐろの塩焼きを心ゆくまで堪能できます。
              </p>
            </div>
          </div>
        </section>

        {/* ふるさと納税活用ステップ */}
        <section className="bg-gradient-to-br from-amber-900 via-stone-900 to-stone-950 text-white rounded-3xl p-6 sm:p-8 shadow-xl space-y-6">
          <div className="space-y-2">
            <span className="text-xs uppercase tracking-widest text-amber-300 font-semibold">How to Use Coupon</span>
            <h2 className="text-xl sm:text-2xl font-bold font-serif text-amber-50">石川県金沢市ふるさと納税×楽天トラベルクーポン活用手順</h2>
            <p className="text-stone-300 text-xs sm:text-sm">初めての方でも迷わず利用できる3ステップ。予約済みのプランにも後から適用可能です。
            </p>
          </div>

          <div className="grid sm:grid-cols-3 gap-4 text-xs sm:text-sm">

            <div className="bg-stone-900/60 p-4 rounded-2xl border border-amber-500/20 space-y-2">
              <span className="inline-block bg-amber-500/20 text-amber-300 font-mono text-xs px-2.5 py-0.5 rounded font-semibold">
                Step 1: 楽天ふるさと納税で「石川県金沢市」クーポンを獲得
              </span>
              <p className="text-stone-300 text-xs sm:text-sm leading-relaxed">
                楽天ふるさと納税で金沢市を選び、トラベルクーポンを返礼品として申し込みます。寄付額の30%相当のクーポンがアカウントに付与されます。
              </p>
            </div>
            <div className="bg-stone-900/60 p-4 rounded-2xl border border-amber-500/20 space-y-2">
              <span className="inline-block bg-amber-500/20 text-amber-300 font-mono text-xs px-2.5 py-0.5 rounded font-semibold">
                Step 2: 北陸新幹線で東京駅から約2時間15分、敦賀経由で関西からも快適
              </span>
              <p className="text-stone-300 text-xs sm:text-sm leading-relaxed">
                北陸新幹線「かがやき」で一直線。3年間の有効期間内で、冬のカニシーズンや春の兼六園桜、秋の紅葉に合わせて計画できます。
              </p>
            </div>
            <div className="bg-stone-900/60 p-4 rounded-2xl border border-amber-500/20 space-y-2">
              <span className="inline-block bg-amber-500/20 text-amber-300 font-mono text-xs px-2.5 py-0.5 rounded font-semibold">
                Step 3: 楽天トラベル予約画面でクーポン割引を適用して予約完了
              </span>
              <p className="text-stone-300 text-xs sm:text-sm leading-relaxed">
                ホテル日航金沢、白鳥路ホテル山楽、THE HOTEL SANRAKUなどの宿泊プランを選び、決済時にクーポンを選択すれば宿泊代金から大幅な割引が適用されます。
              </p>
            </div>
          </div>

          <div className="text-center pt-2">
            <a
              href="https://hb.afl.rakuten.co.jp/hgc/54d2a438.4bc4abc2.54d2a439.aa1be583/?pc=https%3A%2F%2Ftravel.rakuten.co.jp%2Fspecial%2Ffurusato%2F"
              target="_blank"
              rel="sponsored noopener noreferrer"
              className="inline-flex items-center gap-2 bg-gradient-to-r from-red-500 to-amber-500 text-white font-extrabold px-8 py-3.5 rounded-xl shadow-lg hover:opacity-95 transition"
            >
              <span>楽天ふるさと納税トラベルクーポンを獲得する</span>
              <span>→</span>
            </a>
          </div>
        </section>

        {/* 内部リンク・ハブ導線 */}
        <section className="border-t border-stone-200 pt-8 space-y-4">
          <h3 className="text-base sm:text-lg font-bold font-serif text-stone-900">関連するふるさと納税トラベル特集</h3>
          <ul className="grid sm:grid-cols-2 gap-3 text-xs sm:text-sm text-stone-600">
            <li>
              <Link href="/travel-savings-guide/" className="hover:text-amber-800 underline flex items-center gap-1.5 py-1">
                <span>▸</span> ふるさと納税×旅行 完全攻略ハブページトップ
              </Link>
            </li>
            <li>
              <Link href="/furusato-tax-travel-after-booking-discount-guide/" className="hover:text-amber-800 underline flex items-center gap-1.5 py-1">
                <span>▸</span> 予約済みでも間に合う！楽天トラベル「あとから適用」ガイド
              </Link>
            </li>
            <li>
              <Link href="/furusato-tax-kyoto-station-luxury-convenience-stay/" className="hover:text-amber-800 underline flex items-center gap-1.5 py-1">
                <span>▸</span> 京都駅直結 新幹線直結＆抜群のアクセス名門ホテル特集
              </Link>
            </li>
            <li>
              <Link href="/furusato-tax-tokyo-station-marunouchi-luxury-stay/" className="hover:text-amber-800 underline flex items-center gap-1.5 py-1">
                <span>▸</span> 東京駅・丸の内 重要文化財駅舎＆皇居ビュー名門ホテル特集
              </Link>
            </li>
          </ul>
        </section>
      </div>
        <section className="bg-white rounded-2xl p-6 md:p-10 shadow-sm border border-stone-200/80 mb-10">
          <div className="flex items-center gap-3 mb-6">
            <div className="w-2.5 h-8 bg-amber-500 rounded-full" />
            <h2 className="text-xl md:text-2xl font-bold text-stone-900">【1泊2日】ホテル日航金沢を拠点にするおすすめ滞在モデルコース</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="border-l-2 border-amber-500 pl-4 md:pl-6 space-y-4">
              <div className="flex items-center gap-2">
                <span className="bg-amber-600 text-white text-xs font-bold px-2.5 py-1 rounded">1日目</span>
                <h3 className="font-bold text-stone-900 text-base md:text-lg">到着〜チェックインと名湯巡り</h3>
              </div>
              <ul className="text-xs md:text-sm text-stone-600 space-y-2 leading-relaxed">
                <li>・<strong className="text-stone-800">14:00〜</strong> 金沢駅よりアクセス。JR金沢駅兼六園口（東口）より地下道で直結、徒歩3分程／小松空港より車で約40分。</li>
                <li>・<strong className="text-stone-800">15:30〜</strong> 「ホテル日航金沢」にチェックイン。ＪＲ金沢駅兼六園口（東口）より徒歩３分程の高層ホテル。客室は全て１７階以上／全室Wi-Fi接続無料が魅力の一軒。客室で荷物をほどいて穏やかな午後のひとときを。</li>
                <li>・<strong className="text-stone-800">17:00〜</strong> 「ホテル日航金沢」の湯船で寛ぎタイム。季節の空気を感じながら手足を伸ばし、心豊かな夕方のリラックス時間を満喫。</li>
                <li>・<strong className="text-stone-800">19:00〜</strong> 「ホテル日航金沢」でいただく旬の夕食。地場産の味覚を取り入れたおもてなし料理を五感でじっくり味わう贅沢なひととき。</li>
              </ul>
            </div>
            <div className="border-l-2 border-teal-500 pl-4 md:pl-6 space-y-4">
              <div className="flex items-center gap-2">
                <span className="bg-teal-600 text-white text-xs font-bold px-2.5 py-1 rounded">2日目</span>
                <h3 className="font-bold text-stone-900 text-base md:text-lg">爽快な朝湯〜周辺散策と帰路へ</h3>
              </div>
              <ul className="text-xs md:text-sm text-stone-600 space-y-2 leading-relaxed">
                <li>・<strong className="text-stone-800">07:00〜</strong> 朝の光が差し込む「ホテル日航金沢」の湯船へ。清々しい空気の中で手足を伸ばし、心地よい目覚めを迎える。</li>
                <li>・<strong className="text-stone-800">08:00〜</strong> 「ホテル日航金沢」こだわりの朝食を堪能。炊きたてのごはんや身体に優しい料理で、一日のエネルギーをチャージ。</li>
                <li>・<strong className="text-stone-800">10:00〜</strong> チェックアウト後は宿周辺の散策とショッピングを満喫。地元の名産品やグルメを味わってから余裕をもって帰路につく。</li>
              </ul>
            </div>
          </div>
        </section>

        {/* FAQ Section */}
        <section className="bg-stone-50 rounded-2xl p-6 md:p-10 border border-stone-200/80 mb-10">
          <div className="flex items-center gap-3 mb-6">
            <div className="w-2.5 h-8 bg-amber-500 rounded-full" />
            <h2 className="text-2xl md:text-3xl font-bold text-stone-900">よくある質問（FAQ）とホテル日航金沢の滞在ポイント</h2>
          </div>
          <div className="space-y-4">
            <details className="bg-white p-4 md:p-6 rounded-xl border border-stone-200/60 group">
              <summary className="font-bold text-stone-900 cursor-pointer flex items-center justify-between text-sm md:text-base">
                <span>Q. 「ホテル日航金沢」へのアクセスや移動方法について</span>
                <span className="text-amber-500 font-bold group-open:rotate-180 transition-transform">▼</span>
              </summary>
              <p className="mt-3 text-xs md:text-sm text-stone-600 leading-relaxed">
                A. 「ホテル日航金沢」へは、JR金沢駅兼六園口（東口）より地下道で直結、徒歩3分程／小松空港より車で約40分。最寄りの金沢駅からの経路案内も充実しています。
              </p>
            </details>
            <details className="bg-white p-4 md:p-6 rounded-xl border border-stone-200/60 group">
              <summary className="font-bold text-stone-900 cursor-pointer flex items-center justify-between text-sm md:text-base">
                <span>Q. 「ホテル日航金沢」の魅力や予約時のポイントは？</span>
                <span className="text-amber-500 font-bold group-open:rotate-180 transition-transform">▼</span>
              </summary>
              <p className="mt-3 text-xs md:text-sm text-stone-600 leading-relaxed">
                A. 「ホテル日航金沢」は『ＪＲ金沢駅兼六園口（東口）より徒歩３分程の高層ホテル。客室は全て１７階以上／全室Wi-Fi接続無料。』という点が旅行者から高く支持されています。連休や人気シーズンは予約が集中しやすいため、空室状況はお早めのチェックが安心です。
              </p>
            </details>
            <details className="bg-white p-4 md:p-6 rounded-xl border border-stone-200/60 group">
              <summary className="font-bold text-stone-900 cursor-pointer flex items-center justify-between text-sm md:text-base">
                <span>Q. プラン選びや宿の比較で意識すべき点は？</span>
                <span className="text-amber-500 font-bold group-open:rotate-180 transition-transform">▼</span>
              </summary>
              <p className="mt-3 text-xs md:text-sm text-stone-600 leading-relaxed">
                A. 「ホテル日航金沢」と「金沢白鳥路 ホテル山楽」はそれぞれ立地や施設設備に独自の魅力があります。湯巡り重視か、料理やお部屋の寛ぎ重視かなど、今回の旅の目的に合わせてお選びください。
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
            <a href="/traditional-crafts-pottery-gold-leaf-washi-stay/" className="block p-4 rounded-xl bg-stone-50 hover:bg-amber-50 border border-stone-200 transition group">
              <span className="text-[10px] font-bold text-amber-700 block mb-1">関連特集ガイド</span>
              <span className="text-xs font-bold text-stone-800 group-hover:text-amber-800 leading-relaxed">伝統工芸体験宿厳選ガイド「金沢金箔・越前和紙・有田焼陶芸ステイ」</span>
            </a>
            <a href="/traditional-ishikawa-wajima-nuri-lacquer-stay/" className="block p-4 rounded-xl bg-stone-50 hover:bg-amber-50 border border-stone-200 transition group">
              <span className="text-[10px] font-bold text-amber-700 block mb-1">関連特集ガイド</span>
              <span className="text-xs font-bold text-stone-800 group-hover:text-amber-800 leading-relaxed">「輪島塗の器で味わう能登前寿司（能登復興応援＆和倉温泉・七尾湾オーシャン宿5選）」輪島塗の器で味わう能登前寿司！能登復興応援＆和倉温泉・七尾湾オーシャン宿5選</span>
            </a>
            <a href="/winter-ishikawa-awazu-onsen-kanogani-notogyu-kaga-stay/" className="block p-4 rounded-xl bg-stone-50 hover:bg-amber-50 border border-stone-200 transition group">
              <span className="text-[10px] font-bold text-amber-700 block mb-1">関連特集ガイド</span>
              <span className="text-xs font-bold text-stone-800 group-hover:text-amber-800 leading-relaxed">【11・12月石川・粟津温泉＆加賀温泉郷】白山霊泉と冬の美食 全宿自家堀り源泉の純度100%硫酸塩泉・解禁加能ガニ＆香箱ガニと能登牛を味わう名宿5選</span>
            </a>
            <a href="/winter-ishikawa-kaga-yamashiro-luxury-araya-totoan-kanogani-stay/" className="block p-4 rounded-xl bg-stone-50 hover:bg-amber-50 border border-stone-200 transition group">
              <span className="text-[10px] font-bold text-amber-700 block mb-1">関連特集ガイド</span>
              <span className="text-xs font-bold text-stone-800 group-hover:text-amber-800 leading-relaxed">【魯山人の美意識が宿る数寄屋造りの名門と加能ガニ極上フルコース】2026-2027年11-12月初冬の石川・加賀温泉郷！名門「あらや滔々庵」＆「山中温泉 花紫」・源泉掛け流し客室露</span>
            </a>
          </div>
          <div className="pt-6 border-t border-stone-100">
            <h3 className="text-xs font-bold text-stone-400 uppercase tracking-wider mb-3">人気の都道府県から宿を探す</h3>
            <div className="flex flex-wrap gap-2">
              <Link
                href="/prefectures/ishikawa/"
                className="text-xs px-3 py-1.5 rounded-lg bg-stone-100 hover:bg-amber-500 hover:text-white text-stone-700 transition font-medium"
              >
                石川県の宿・温泉
              </Link>
              <Link
                href="/prefectures/akita/"
                className="text-xs px-3 py-1.5 rounded-lg bg-stone-100 hover:bg-amber-500 hover:text-white text-stone-700 transition font-medium"
              >
                秋田県の宿・温泉
              </Link>
              <Link
                href="/prefectures/shizuoka/"
                className="text-xs px-3 py-1.5 rounded-lg bg-stone-100 hover:bg-amber-500 hover:text-white text-stone-700 transition font-medium"
              >
                静岡県の宿・温泉
              </Link>
              <Link
                href="/prefectures/saitama/"
                className="text-xs px-3 py-1.5 rounded-lg bg-stone-100 hover:bg-amber-500 hover:text-white text-stone-700 transition font-medium"
              >
                埼玉県の宿・温泉
              </Link>
            </div>
          
      <div className="max-w-5xl mx-auto px-4 sm:px-6 my-8">
        <ShareButtons title={"金沢をふるさと納税でお得に旅する！兼六園の美景＆近江町市場の海の幸！加賀百万石の名門ホテル特集"} url={"https://croud-travel.pages.dev/furusato-tax-kanazawa-kenrokuen-gourmet-stay/"} />
      </div>
      
      <div className="my-8 max-w-5xl mx-auto px-4 sm:px-6">
        <h2 className="text-xl md:text-2xl font-bold text-stone-900 border-b border-amber-300 pb-2 mb-4 flex items-center gap-2">
          <span>❓</span> 金沢をふるさと納税でお得に旅するの旅行・宿泊先選びで失敗しないためのポイントは？
        </h2>
        <div className="p-4 md:p-5 rounded-2xl bg-amber-50/70 border border-amber-200 text-stone-800 text-sm leading-relaxed">
          <p className="font-bold text-amber-950 mb-1 flex items-center gap-1.5">💡 旅の専門家による結論とアドバイス</p>
          <p>【結論】旅の目的に応じて「温泉の泉質・眺望」「地産地消の旬の味覚」「主要観光地へのアクセスの良さ」を事前に比較し、楽天トラベルの口コミ評価4.0以上の高評価宿を選ぶことが満足度を高める最大の鍵です。</p>
        </div>
      </div>
      <HubRelatedPosts currentSlug="furusato-tax-kanazawa-kenrokuen-gourmet-stay" />
</div>
        </section>

      </main>
  );
}
