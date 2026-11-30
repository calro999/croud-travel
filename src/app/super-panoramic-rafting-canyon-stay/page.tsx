import ShareButtons from "@/app/components/ShareButtons";
import HubRelatedPosts from "@/app/components/HubRelatedPosts";
import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { Metadata } from 'next';
import { Star, MapPin, CheckCircle2, ChevronRight, Sparkles, Heart, Coffee, ShieldCheck, Award } from 'lucide-react';

export const metadata: Metadata = {
  title: "大激流ラフティング：吉野川・球磨川で挑む白波アドベンチャー＆天然温泉リゾート宿5選",
  description: "日本屈指の激流ポイント吉野川や球磨川、利根川で楽しむエキサイティングなラフティング！白波を乗り越える大興奮のアドベンチャーと、疲れた体を癒やす天然温泉大浴場・絶景サウナを備えた宿を厳選。",
  keywords: "ラフティング 温泉 ホテル, 温泉宿, 宿泊予約, 国内旅行, おすすめ旅館",
  alternates: {
    canonical: "https://croud-travel.pages.dev/super-panoramic-rafting-canyon-stay/",
  },
  openGraph: {
    title: "大激流ラフティング：吉野川・球磨川で挑む白波アドベンチャー＆天然温泉リゾート宿5選",
    description: "日本屈指の激流ポイント吉野川や球磨川、利根川で楽しむエキサイティングなラフティング！白波を乗り越える大興奮のアドベンチャーと、疲れた体を癒やす天然温泉大浴場・絶景サウナを備えた宿を厳選。",
    url: 'https://croud-travel.pages.dev/super-panoramic-rafting-canyon-stay/',
    siteName: '日本全国・旅宿クラウド',
    type: 'article',
    locale: 'ja_JP',
    images: [
      {
        url: 'https://img.travel.rakuten.co.jp/share/HOTEL/1614/1614.jpg',
        width: 1200,
        height: 630,
        alt: "【大激流ラフティング】吉野川・球磨川で挑む白波アドベンチャー＆天然温泉リゾート宿5選",
      }
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: "大激流ラフティング：吉野川・球磨川で挑む白波アドベンチャー＆天然温泉リゾート宿5選",
    description: "日本屈指の激流ポイント吉野川や球磨川、利根川で楽しむエキサイティングなラフティング！白波を乗り越える大興奮のアドベンチャーと、疲れた体を癒やす天然温泉大浴場・絶景サウナを備えた宿を厳選。",
  }
};

export default function FeaturePage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    "headline": "【大激流ラフティング】吉野川・球磨川で挑む白波アドベンチャー＆天然温泉リゾート宿5選",
    "description": "日本屈指の激流ポイント吉野川や球磨川、利根川で楽しむエキサイティングなラフティング！白波を乗り越える大興奮のアドベンチャーと、疲れた体を癒やす天然温泉大浴場・絶景サウナを備えた宿を厳選。",
    "image": "https://img.travel.rakuten.co.jp/share/HOTEL/1614/1614.jpg",
    "datePublished": "2026-10-18T00:00:00+09:00",
    "dateModified": "2026-10-18T00:00:00+09:00",
    "author": {
      "@type": "Organization",
      "name": "日本全国・旅宿クラウド 編集部",
      "url": "https://croud-travel.pages.dev"
    },
    "publisher": {
      "@type": "Organization",
      "name": "日本全国・旅宿クラウド",
      "logo": {
        "@type": "ImageObject",
        "url": "https://croud-travel.pages.dev/logo.png"
      }
    },
    "mainEntityOfPage": {
      "@type": "WebPage",
      "@id": "https://croud-travel.pages.dev/super-panoramic-rafting-canyon-stay/"
    }
  };

  const hotelList = [
            {
              name: "ホテルタングラム　斑尾東急リゾート",
              img: "https://img.travel.rakuten.co.jp/share/HOTEL/1614/1614.jpg",
              rating: 4.2,
              reviews: 1837,
              price: "¥5,530〜",
              access: "JR黒姫駅より路線バス(有料）　上信越道信濃町ＩＣ又は妙高高原ＩＣから車で20分。",
              features: ["【楽天トラベルブロンズアワード2025受賞】遊ぶ・泊まる・食べるが揃ったリゾートホテル！", "上水内郡信濃町古海3575-8", "楽天アワード受賞歴"]
            },
            {
              name: "あてま温泉　当間高原リゾート　ベルナティオ",
              img: "https://img.travel.rakuten.co.jp/share/HOTEL/13487/13487.jpg",
              rating: 4.7,
              reviews: 4338,
              price: "¥10,340〜",
              access: "【車】塩沢石打ICより約20分【新幹線】無料送迎バスにて、JR越後湯沢駅から約40分、JR十日町駅から約20分（要予約）",
              features: ["9年連続アワード受賞！朝フェス2019全国1位！食事評価の高い宿全国8位！ウェルカムベビー のお宿", "十日町市珠川", "楽天アワード受賞歴"]
            },
            {
              name: "ホテルハーヴェスト斑尾　タングラム斑尾東急リゾート",
              img: "https://img.travel.rakuten.co.jp/share/HOTEL/67911/67911.jpg",
              rating: 4.3,
              reviews: 144,
              price: "¥14,300〜",
              access: "JR黒姫駅より路線バス(有料）　上信越道信濃町ＩＣ又は妙高高原ＩＣから20分。JR黒姫駅より路線バス(有料）　",
              features: ["遊ぶ・泊まる・食べるがひとつになった大人の高原リゾート。緑萌える信州五岳に抱かれて心安らぐご滞在を。", "上水内郡信濃町古海3575-8", "楽天アワード受賞歴"]
            },
            {
              name: "札幌市定山渓天然温泉付リゾート別荘　”ＭＯＬＩＮ４０７”－札幌国際スキー場まで２０分－　＾",
              img: "https://img.travel.rakuten.co.jp/share/HOTEL/170118/170118.jpg",
              rating: 4.5,
              reviews: 120,
              price: "¥18,000〜",
              access: "電車事業所前駅から車で約３４分",
              features: ["北海道が誇る温泉地”定山渓”にある無人チェックインができる天然温泉付き貸切リゾート別荘。", "札幌市南区定山渓温泉西2-45-1　Ｌｉｏｎｓ　Ｍａｎｓｉｏｎ　Ｓａｐｐｏｒｏ　Ｊｏｚａｎｋｅｉ　Ｓａｎｂａｎｋａｎ　407", "楽天アワード受賞歴"]
            },
            {
              name: "ホテル　ロモサ　みなかみリバーサイドリゾート＆スパ",
              img: "https://img.travel.rakuten.co.jp/share/HOTEL/188021/188021.jpg",
              rating: 3.9,
              reviews: 163,
              price: "¥6,300〜",
              access: "JR上越線水上駅より徒歩約15分／上越新幹線上毛高原駅より車で約15分　送迎あり※ご希望の方は宿泊前日までにご連絡下さい",
              features: ["水上町唯一の源泉かけ流し！大展望露天風呂＆異国情緒♪親子で楽しむ自然リゾート", "利根郡みなかみ町湯原719", "楽天アワード受賞歴"]
            }
  ];


  return (
    <article className="min-h-screen bg-gradient-to-b from-stone-50 via-white to-stone-50 text-stone-800">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      {/* Hero Section */}
      <section className="relative h-[480px] md:h-[580px] flex items-center justify-center text-white overflow-hidden">
        <div className="absolute inset-0 bg-stone-900/40 z-10" />
        <div 
          className="absolute inset-0 bg-cover bg-center transform scale-105 transition-transform duration-1000"
          style={{ backgroundImage: "url('https://img.travel.rakuten.co.jp/share/HOTEL/1614/1614.jpg')" }}
        />
        
        <div className="relative z-20 max-w-4xl mx-auto px-4 text-center">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-amber-500/90 text-white text-sm font-semibold tracking-wider mb-6 shadow-lg backdrop-blur-sm">
            <Sparkles className="w-4 h-4" />
            <span>激流ラフティング＆天然温泉</span>
          </div>
          <h1 className="text-3xl md:text-5xl font-extrabold tracking-tight mb-6 leading-tight drop-shadow-md">「大激流ラフティング」吉野川・球磨川で挑む白波アドベンチャー＆天然温泉リゾート宿5選</h1>
        <div className="my-2 flex items-center justify-center gap-2">
          <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded text-[11px] font-bold bg-stone-800 text-amber-400 border border-amber-500/30">
            <span>PR</span>
            <span>※本記事にはプロモーション（広告）が含まれています。</span>
          </span>
          <span className="text-xs text-stone-400 ml-2">最終更新日: 2026年11月30日</span>
        </div>
          <p className="text-base md:text-xl text-stone-100 max-w-2xl mx-auto font-medium leading-relaxed drop-shadow">
            日本屈指の激流ポイント吉野川や球磨川、利根川で楽しむエキサイティングなラフティング！白波を乗り越える大興奮のアドベンチャーと、疲れた体を癒やす天然温泉大浴場・絶景サウナを備えた宿を厳選。
          </p>
        </div>
      <div className="max-w-5xl mx-auto px-4 sm:px-6 my-6">
        <ShareButtons title={"大激流ラフティング：吉野川・球磨川で挑む白波アドベンチャー＆天然温泉リゾート宿5選"} url={"https://croud-travel.pages.dev/super-panoramic-rafting-canyon-stay/"} />
      </div>
      </section>

      {/* Breadcrumbs */}
      <nav className="max-w-5xl mx-auto px-4 py-4 text-xs md:text-sm text-stone-500 flex items-center gap-1.5 overflow-x-auto">
        <Link href="/" className="hover:text-amber-600 transition-colors shrink-0">ホーム</Link>
        <ChevronRight className="w-3.5 h-3.5 text-stone-400 shrink-0" />
        <Link href="/features/" className="hover:text-amber-600 transition-colors shrink-0">特集一覧</Link>
        <ChevronRight className="w-3.5 h-3.5 text-stone-400 shrink-0" />
        <span className="text-stone-800 font-medium truncate">【大激流ラフティング】吉野川・球磨川で挑む白波アドベンチャー＆天然温泉リゾート宿5選</span>
      </nav>

      <main className="max-w-5xl mx-auto px-4 py-8 md:py-12 space-y-16">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify({"@context":"https://schema.org","@type":"FAQPage","mainEntity":[{"@type": "Question", "name": "Q. 「ホテルタングラム 斑尾東急リゾート」へのアクセスや移動方法について", "acceptedAnswer": {"@type": "Answer", "text": "A. 「ホテルタングラム 斑尾東急リゾート」へは、JR黒姫駅より路線バス(有料） 上信越道信濃町ＩＣ又は妙高高原ＩＣから車で20分。最寄りの妙高高原駅からの経路案内も充実しています。"}}, {"@type": "Question", "name": "Q. 「ホテルタングラム 斑尾東急リゾート」の魅力や予約時のポイントは？", "acceptedAnswer": {"@type": "Answer", "text": "A. 「ホテルタングラム 斑尾東急リゾート」は『楽天トラベルブロンズアワード2025受賞 遊ぶ・泊まる・食べるが揃ったリゾートホテル！』という点が旅行者から高く支持されています。連休や人気シーズンは予約が集中しやすいため、空室状況はお早めのチェックが安心です。"}}, {"@type": "Question", "name": "Q. プラン選びや宿の比較で意識すべき点は？", "acceptedAnswer": {"@type": "Answer", "text": "A. 「ホテルタングラム 斑尾東急リゾート」と「ホテルハーヴェスト斑尾 タングラム斑尾東急リゾート」はそれぞれ立地や施設設備に独自の魅力があります。湯巡り重視か、料理やお部屋の寛ぎ重視かなど、今回の旅の目的に合わせてお選びください。"}}]}) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify({"@context":"https://schema.org","@type":"BreadcrumbList","itemListElement":[{"@type":"ListItem","position":1,"name":"ホーム","item":"https://croud-travel.pages.dev/"},{"@type":"ListItem","position":2,"name":"特集一覧","item":"https://croud-travel.pages.dev/features/"},{"@type":"ListItem","position":3,"name":"【大激流ラフティング】吉野川・球磨川で挑む白波アドベンチャー＆天然温泉リゾート宿5選","item":"https://croud-travel.pages.dev/super-panoramic-rafting-canyon-stay/"}]}) }}
      />
        {/* Intro */}
        <section className="bg-white rounded-2xl p-6 md:p-10 shadow-sm border border-stone-200/80">
          <div className="flex items-center gap-3 mb-6">
            <div className="w-2.5 h-8 bg-amber-500 rounded-full" />
            <h2 className="text-2xl md:text-3xl font-bold text-stone-900">白波を突き抜ける爽快アドベンチャー！大自然の激流体験と極上温泉でエネルギーチャージ</h2>
          </div>
          <p className="text-stone-700 leading-relaxed text-base md:text-lg mb-8">
            水しぶきを浴びながら仲間と力を合わせて激流を下るラフティング。大自然の圧倒的スケールを肌で体感した後の達成感と爽快感は格別です。ツアー後は宿の温泉へ直行し、広々とした露天風呂やサウナでじんわり疲労回復。夜は地元産のお肉や魚介をふんだんに使ったスタミナ満点のごちそうを味わう、最高のアクティブホリデーをご提案します。
          </p>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 md:gap-6 pt-6 border-t border-stone-100">
            <div className="p-4 rounded-xl bg-stone-50 border border-stone-100">
              <div className="flex items-center gap-2 text-amber-600 font-bold mb-2">
                <CheckCircle2 className="w-5 h-5" />
                <span>Point 1</span>
              </div>
              <h3 className="font-bold text-stone-900 mb-1">公認プロガイド同行の本格ラフティング</h3>
              <p className="text-xs md:text-sm text-stone-600 leading-relaxed">初心者やファミリーも安心・安全。装備一式レンタル込みで手ぶら参加可能。</p>
            </div>
            <div className="p-4 rounded-xl bg-stone-50 border border-stone-100">
              <div className="flex items-center gap-2 text-amber-600 font-bold mb-2">
                <CheckCircle2 className="w-5 h-5" />
                <span>Point 2</span>
              </div>
              <h3 className="font-bold text-stone-900 mb-1">運動後の体をほぐす自家源泉温泉＆サウナ</h3>
              <p className="text-xs md:text-sm text-stone-600 leading-relaxed">渓谷のパノラマを望む大浴場。冷えた体を芯から温めて筋肉痛を和らげる名湯。</p>
            </div>
            <div className="p-4 rounded-xl bg-stone-50 border border-stone-100">
              <div className="flex items-center gap-2 text-amber-600 font-bold mb-2">
                <CheckCircle2 className="w-5 h-5" />
                <span>Point 3</span>
              </div>
              <h3 className="font-bold text-stone-900 mb-1">ボリューム満点！ご当地ブランド牛BBQ＆会席</h3>
              <p className="text-xs md:text-sm text-stone-600 leading-relaxed">運動後のお腹を満たす贅沢な肉料理や採れたて地元野菜のバイキング。</p>
            </div>
          </div>
        </section>

        {/* Hotel Cards List */}
        <section className="space-y-10">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-3 border-b border-stone-200 pb-4">
            <div>
              <span className="text-amber-600 font-bold tracking-wider text-xs md:text-sm uppercase">Recommended Accommodations</span>
              <h2 className="text-2xl md:text-3xl font-extrabold text-stone-900 mt-1">厳選おすすめ宿 5選</h2>
            </div>
            <p className="text-xs md:text-sm text-stone-500">※宿泊料金・空室情報は季節により変動します</p>
          </div>

          <div className="grid grid-cols-1 gap-8">
            {hotelList.map((hotel, index) => (
              <div 
                key={index} 
                className="bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-md transition-all duration-300 border border-stone-200/80 flex flex-col group"
              >
                <div className="relative w-full aspect-[16/9] sm:aspect-[21/9] md:aspect-[2/1] overflow-hidden">
                  <Image 
                    src={hotel.img} 
                    alt={hotel.name}
                    fill
                    className="object-cover group-hover:scale-105 transition-transform duration-500"
                    sizes="(max-width: 768px) 100vw, 400px"
                  />
                  <div className="absolute top-3 left-3 bg-stone-900/80 backdrop-blur-sm text-white px-3 py-1 rounded-full text-xs font-bold">
                    第{index + 1}位
                  </div>
                </div>

                <div className="p-6 md:p-8 w-full flex flex-col justify-between space-y-6">
                  <div>
                    <div className="flex items-center gap-2 mb-2">
                      <div className="flex items-center text-amber-500">
                        <Star className="w-4 h-4 fill-current" />
                        <span className="ml-1 font-bold text-sm text-stone-900">{hotel.rating}</span>
                      </div>
                      <span className="text-xs text-stone-400">({hotel.reviews}件のクチコミ)</span>
                    </div>

                    <h3 className="text-xl md:text-2xl font-bold text-stone-900 group-hover:text-amber-600 transition-colors mb-3">{hotel.name}</h3>

                    <div className="flex items-start gap-1.5 text-xs md:text-sm text-stone-500 mb-4">
                      <MapPin className="w-4 h-4 text-stone-400 shrink-0 mt-0.5" />
                      <span>{hotel.access}</span>
                    </div>

                    <div className="space-y-2 mb-4">
                      {hotel.features.map((feat, fIdx) => (
                        <div key={fIdx} className="flex items-start gap-2 text-xs md:text-sm text-stone-600">
                          <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
                          <span>{feat}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="pt-4 border-t border-stone-100 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                    <div>
                      <span className="text-xs text-stone-500 block">参考料金 (2名1室利用時/1名あたり)</span>
                      <span className="text-xl md:text-2xl font-black text-amber-600">{hotel.price}</span>
                    </div>
                    <a
                      href={(() => { const id = hotel.img?.match(/HOTEL\/(\d+)/)?.[1]; return id ? `https://hb.afl.rakuten.co.jp/hgc/54d2a438.4bc4abc2.54d2a439.aa1be583/?pc=${encodeURIComponent(`https://travel.rakuten.co.jp/HOTEL/${id}/${id}.html`)}` : `https://hb.afl.rakuten.co.jp/hgc/54d2a438.4bc4abc2.54d2a439.aa1be583/?pc=${encodeURIComponent(`https://travel.rakuten.co.jp/`)}`; })()}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl bg-amber-500 hover:bg-amber-600 text-white font-bold text-sm shadow-sm hover:shadow transition-all duration-200"
                    >
                      <span>宿泊プラン・空室を見る</span>
                      <ChevronRight className="w-4 h-4" />
                    </a>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Feature summary tips */}
        <section className="bg-stone-900 text-stone-100 rounded-2xl p-8 md:p-10 shadow-lg">
          <div className="flex items-center gap-3 mb-6">
            <Award className="w-7 h-7 text-amber-400" />
            <h2 className="text-xl md:text-2xl font-bold text-white">旅をより最高にするためのワンポイントアドバイス</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-sm text-stone-300">
            <div className="space-y-2">
              <h3 className="font-bold text-amber-400 flex items-center gap-2"><ShieldCheck className="w-4 h-4" />
                ベストシーズンの早期予約が鍵</h3>
              <p className="leading-relaxed text-xs md:text-sm">
                「大激流ラフティング（吉野川・球磨川で挑む白波アドベンチャー＆天然温泉リゾート宿5選）」エリアの週末や連休枠は早期に埋まりやすいため、予定が決まり次第「公認プロガイド同行の本格ラフティング」等の空室を早めに確保しておくのが安心です。
              </p>
            </div>
            <div className="space-y-2">
              <h3 className="font-bold text-amber-400 flex items-center gap-2"><Coffee className="w-4 h-4" />
                こだわりの食事プランを選択</h3>
              <p className="leading-relaxed text-xs md:text-sm">
                「大激流ラフティング（吉野川・球磨川で挑む白波アドベンチャー＆天然温泉リゾート宿5選）」では、地元食材を活かした夕食コースや特典付きプランを事前に選んでおくことで、より満足度の高い滞在が叶います。
              </p>
            </div>
          </div>
        </section>

        {/* Related Callout */}
        <section className="text-center py-8 border-t border-stone-200">
          <h3 className="text-lg font-bold text-stone-800 mb-3">他の特集記事もチェック</h3>
          <p className="text-sm text-stone-500 mb-6">全国各地の魅力あふれるテーマ別おすすめ宿泊施設をご紹介しています</p>
          <Link
            href="/features/"
            className="inline-flex items-center gap-2 px-8 py-3.5 rounded-xl bg-stone-800 hover:bg-stone-900 text-white font-bold text-sm shadow-sm transition-colors"
          >
            <span>特集一覧ページへ戻る</span>
            <ChevronRight className="w-4 h-4" />
          </Link>
        </section>
        <section className="bg-white rounded-2xl p-6 md:p-10 shadow-sm border border-stone-200/80 mb-10">
          <div className="flex items-center gap-3 mb-6">
            <div className="w-2.5 h-8 bg-amber-500 rounded-full" />
            <h2 className="text-xl md:text-2xl font-bold text-stone-900">【1泊2日】ホテルタングラム 斑尾東急リゾートを拠点にするおすすめ滞在モデルコース</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="border-l-2 border-amber-500 pl-4 md:pl-6 space-y-4">
              <div className="flex items-center gap-2">
                <span className="bg-amber-600 text-white text-xs font-bold px-2.5 py-1 rounded">1日目</span>
                <h3 className="font-bold text-stone-900 text-base md:text-lg">到着〜チェックインと名湯巡り</h3>
              </div>
              <ul className="text-xs md:text-sm text-stone-600 space-y-2 leading-relaxed">
                <li>・<strong className="text-stone-800">14:00〜</strong> 妙高高原駅よりアクセス。JR黒姫駅より路線バス(有料） 上信越道信濃町ＩＣ又は妙高高原ＩＣから車で20分。</li>
                <li>・<strong className="text-stone-800">15:30〜</strong> 「ホテルタングラム 斑尾東急リゾート」にチェックイン。楽天トラベルブロンズアワード2025受賞 遊ぶ・泊まる・食べるが揃ったリゾートホテル！ 客室で身支度を整え、この宿ならではの滞在をスタート。</li>
                <li>・<strong className="text-stone-800">17:00〜</strong> 「ホテルタングラム 斑尾東急リゾート」の大浴場・露天風呂へ。日暮れの静けさの中で湯に浸かり、旅の緊張をゆっくりと解きほぐす。</li>
                <li>・<strong className="text-stone-800">19:00〜</strong> 「ホテルタングラム 斑尾東急リゾート」でいただく旬の夕食。地場産の味覚を取り入れたおもてなし料理を五感でじっくり味わう贅沢なひととき。</li>
              </ul>
            </div>
            <div className="border-l-2 border-teal-500 pl-4 md:pl-6 space-y-4">
              <div className="flex items-center gap-2">
                <span className="bg-teal-600 text-white text-xs font-bold px-2.5 py-1 rounded">2日目</span>
                <h3 className="font-bold text-stone-900 text-base md:text-lg">爽快な朝湯〜周辺散策と帰路へ</h3>
              </div>
              <ul className="text-xs md:text-sm text-stone-600 space-y-2 leading-relaxed">
                <li>・<strong className="text-stone-800">07:00〜</strong> 朝の光が差し込む「ホテルタングラム 斑尾東急リゾート」の湯船へ。清々しい空気の中で手足を伸ばし、心地よい目覚めを迎える。</li>
                <li>・<strong className="text-stone-800">08:00〜</strong> 「ホテルタングラム 斑尾東急リゾート」こだわりの朝食を堪能。炊きたてのごはんや身体に優しい料理で、一日のエネルギーをチャージ。</li>
                <li>・<strong className="text-stone-800">10:00〜</strong> チェックアウト後は宿周辺の散策とショッピングを満喫。地元の名産品やグルメを味わってから余裕をもって帰路につく。</li>
              </ul>
            </div>
          </div>
        </section>

        {/* FAQ Section */}
        <section className="bg-stone-50 rounded-2xl p-6 md:p-10 border border-stone-200/80 mb-10">
          <div className="flex items-center gap-3 mb-6">
            <div className="w-2.5 h-8 bg-amber-500 rounded-full" />
            <h2 className="text-2xl md:text-3xl font-bold text-stone-900">よくある質問（FAQ）とホテルタングラム 斑尾東急リゾートの滞在ポイント</h2>
          </div>
          <div className="space-y-4">
            <details className="bg-white p-4 md:p-6 rounded-xl border border-stone-200/60 group">
              <summary className="font-bold text-stone-900 cursor-pointer flex items-center justify-between text-sm md:text-base">
                <span>Q. 「ホテルタングラム 斑尾東急リゾート」へのアクセスや移動方法について</span>
                <span className="text-amber-500 font-bold group-open:rotate-180 transition-transform">▼</span>
              </summary>
              <p className="mt-3 text-xs md:text-sm text-stone-600 leading-relaxed">
                A. 「ホテルタングラム 斑尾東急リゾート」へは、JR黒姫駅より路線バス(有料） 上信越道信濃町ＩＣ又は妙高高原ＩＣから車で20分。最寄りの妙高高原駅からの経路案内も充実しています。
              </p>
            </details>
            <details className="bg-white p-4 md:p-6 rounded-xl border border-stone-200/60 group">
              <summary className="font-bold text-stone-900 cursor-pointer flex items-center justify-between text-sm md:text-base">
                <span>Q. 「ホテルタングラム 斑尾東急リゾート」の魅力や予約時のポイントは？</span>
                <span className="text-amber-500 font-bold group-open:rotate-180 transition-transform">▼</span>
              </summary>
              <p className="mt-3 text-xs md:text-sm text-stone-600 leading-relaxed">
                A. 「ホテルタングラム 斑尾東急リゾート」は『楽天トラベルブロンズアワード2025受賞 遊ぶ・泊まる・食べるが揃ったリゾートホテル！』という点が旅行者から高く支持されています。連休や人気シーズンは予約が集中しやすいため、空室状況はお早めのチェックが安心です。
              </p>
            </details>
            <details className="bg-white p-4 md:p-6 rounded-xl border border-stone-200/60 group">
              <summary className="font-bold text-stone-900 cursor-pointer flex items-center justify-between text-sm md:text-base">
                <span>Q. プラン選びや宿の比較で意識すべき点は？</span>
                <span className="text-amber-500 font-bold group-open:rotate-180 transition-transform">▼</span>
              </summary>
              <p className="mt-3 text-xs md:text-sm text-stone-600 leading-relaxed">
                A. 「ホテルタングラム 斑尾東急リゾート」と「ホテルハーヴェスト斑尾 タングラム斑尾東急リゾート」はそれぞれ立地や施設設備に独自の魅力があります。湯巡り重視か、料理やお部屋の寛ぎ重視かなど、今回の旅の目的に合わせてお選びください。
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
            <a href="/autumn-budget-hokkaido-obihiro-station-tokachi-butadon-hotels-stay/" className="block p-4 rounded-xl bg-stone-50 hover:bg-amber-50 border border-stone-200 transition group">
              <span className="text-[10px] font-bold text-amber-700 block mb-1">関連特集ガイド</span>
              <span className="text-xs font-bold text-stone-800 group-hover:text-amber-800 leading-relaxed">帯広駅前：ばんえい十勝の迫力＆名物十勝豚丼・モール温泉！3,000円台〜泊まれる格安ホテル5選</span>
            </a>
            <a href="/furusato-tax-hokkaido-kushiro-akan-autumn-stay/" className="block p-4 rounded-xl bg-stone-50 hover:bg-amber-50 border border-stone-200 transition group">
              <span className="text-[10px] font-bold text-amber-700 block mb-1">関連特集ガイド</span>
              <span className="text-xs font-bold text-stone-800 group-hover:text-amber-800 leading-relaxed">北海道・阿寒湖温泉と釧路湿原の秋！マリモの森紅葉クルーズ＆鶴雅リゾート極上ビュッフェ</span>
            </a>
            <a href="/furusato-tax-noboribetsu-onsen-jigokudani-resort-stay/" className="block p-4 rounded-xl bg-stone-50 hover:bg-amber-50 border border-stone-200 transition group">
              <span className="text-[10px] font-bold text-amber-700 block mb-1">関連特集ガイド</span>
              <span className="text-xs font-bold text-stone-800 group-hover:text-amber-800 leading-relaxed">登別温泉をふるさと納税でお得に旅する！地獄谷の大パノラマ＆五大泉質温泉天国！巨大露天風呂と北海道ビュッフェガイド</span>
            </a>
            <a href="/hokkaido-hakodate-motomachi-goryokaku-nightview-stay/" className="block p-4 rounded-xl bg-stone-50 hover:bg-amber-50 border border-stone-200 transition group">
              <span className="text-[10px] font-bold text-amber-700 block mb-1">関連特集ガイド</span>
              <span className="text-xs font-bold text-stone-800 group-hover:text-amber-800 leading-relaxed">北海道・函館＆五稜郭：世界三大夜景・星形城郭＆朝市海鮮宿 厳選ガイド</span>
            </a>
          </div>
          <div className="pt-6 border-t border-stone-100">
            <h3 className="text-xs font-bold text-stone-400 uppercase tracking-wider mb-3">人気の都道府県から宿を探す</h3>
            <div className="flex flex-wrap gap-2">
              <Link
                href="/prefectures/tottori/"
                className="text-xs px-3 py-1.5 rounded-lg bg-stone-100 hover:bg-amber-500 hover:text-white text-stone-700 transition font-medium"
              >
                鳥取県の宿・温泉
              </Link>
              <Link
                href="/prefectures/kumamoto/"
                className="text-xs px-3 py-1.5 rounded-lg bg-stone-100 hover:bg-amber-500 hover:text-white text-stone-700 transition font-medium"
              >
                熊本県の宿・温泉
              </Link>
              <Link
                href="/prefectures/kagawa/"
                className="text-xs px-3 py-1.5 rounded-lg bg-stone-100 hover:bg-amber-500 hover:text-white text-stone-700 transition font-medium"
              >
                香川県の宿・温泉
              </Link>
              <Link
                href="/prefectures/yamanashi/"
                className="text-xs px-3 py-1.5 rounded-lg bg-stone-100 hover:bg-amber-500 hover:text-white text-stone-700 transition font-medium"
              >
                山梨県の宿・温泉
              </Link>
            </div>
          
      <div className="max-w-5xl mx-auto px-4 sm:px-6 my-8">
        <ShareButtons title={"大激流ラフティング：吉野川・球磨川で挑む白波アドベンチャー＆天然温泉リゾート宿5選"} url={"https://croud-travel.pages.dev/super-panoramic-rafting-canyon-stay/"} />
      </div>
      
      <div className="my-8 max-w-5xl mx-auto px-4 sm:px-6">
        <h2 className="text-xl md:text-2xl font-bold text-stone-900 border-b border-amber-300 pb-2 mb-4 flex items-center gap-2">
          <span>❓</span> 本特集の旅行・宿泊先選びで失敗しないためのポイントは？
        </h2>
        <div className="p-4 md:p-5 rounded-2xl bg-amber-50/70 border border-amber-200 text-stone-800 text-sm leading-relaxed">
          <p className="font-bold text-amber-950 mb-1 flex items-center gap-1.5">💡 旅の専門家による結論とアドバイス</p>
          <p>【結論】旅の目的に応じて「温泉の泉質・眺望」「地産地消の旬の味覚」「主要観光地へのアクセスの良さ」を事前に比較し、楽天トラベルの口コミ評価4.0以上の高評価宿を選ぶことが満足度を高める最大の鍵です。</p>
        </div>
      </div>
      <HubRelatedPosts currentSlug="super-panoramic-rafting-canyon-stay" />
</div>
        </section>

      </main>
    </article>
  );
}
