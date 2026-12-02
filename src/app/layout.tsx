import type { Metadata, Viewport } from "next";
import Script from "next/script";
import Link from "next/link";
import TravelBanner from "./components/TravelBanner";
import SpecialCouponBanner from "./components/SpecialCouponBanner";
import DynamicSidebar from "./components/DynamicSidebar";
import SiteHeader from "./components/SiteHeader";
import { REGIONS_MAP, PREFECTURES_DATA } from "@/data/prefecturesData";
import BookmarksModal from "./components/BookmarksModal";
import "./globals.css";

const siteName = "日本全国・旅宿クラウド｜楽天トラベルでめぐる厳選宿・観光マガジン";
const description = "日本全国47都道府県の魅力的な温泉宿、リゾート、高級ホテル、観光の見所を旅ライターの極上ルポでお届け。楽天トラベルの最新お得プランや特集と公式連携し、今すぐ行きたい憧れの旅プランを見つけましょう。";
const url = process.env.NEXT_PUBLIC_BASE_URL || 'https://croud-travel.pages.dev';

export const metadata: Metadata = {
  metadataBase: new URL(url),
  title: {
    default: siteName,
    template: `%s ｜ 旅宿クラウド`,
  },
  description: description,
  keywords: [
    "旅行", "観光", "温泉", "露天風呂", "高級宿", "リゾート", "ホテル", "グルメ", "女子旅", "ファミリー旅行", "楽天トラベル", "47都道府県", "キャンペーン", "5と0のつく日", "ふるさと納税"
  ],
  authors: [{ name: "旅宿クラウド編集部", url: `${url}/about/` }],
  creator: "旅宿クラウド編集部",
  publisher: "旅宿クラウド",
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  openGraph: {
    title: siteName,
    description: description,
    url: `${url}/`,
    siteName: siteName,
    images: [
      {
        url: '/icon.png',
        width: 1024,
        height: 1024,
        alt: '旅宿クラウド',
      },
    ],
    locale: 'ja_JP',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: siteName,
    description: description,
    images: ['/icon.png'],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  icons: {
    icon: '/icon.png?v=2',
    shortcut: '/icon.png?v=2',
    apple: '/apple-icon.png?v=2',
  },
};

export const viewport: Viewport = {
  themeColor: "#042f2e",
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ja" className="h-full">
      <head>
        <link rel="manifest" href="/manifest.json" />
        <link rel="alternate" type="application/rss+xml" title="旅宿クラウド 新着記事" href="/feed.xml" />
        <link rel="alternate" type="text/plain" title="llms.txt" href="/llms.txt" />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=Outfit:wght@400;600;700;900&family=Noto+Sans+JP:wght@400;700&family=Noto+Serif+JP:wght@700;900&display=swap" rel="stylesheet" />

        {/* Google Analytics */}
        <Script
          src="https://www.googletagmanager.com/gtag/js?id=G-EPZG8ZHQ7T"
          strategy="afterInteractive"
        />
        <Script id="google-analytics" strategy="afterInteractive">
          {`
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());
            gtag('config', 'G-EPZG8ZHQ7T');
          `}
        </Script>
      </head>
      <body className="min-h-full flex flex-col selection:bg-teal-700 selection:text-white antialiased">

        {/* 日本旅行情緒を高めるインフォバー（洗練された1列レイアウト・モバイル＆PC完全レスポンシブ） */}
        <div className="w-full bg-gradient-to-r from-teal-900 via-emerald-800 to-amber-800 text-white shadow-xs">
          <div className="max-w-6xl mx-auto px-3 sm:px-4 py-2 flex items-center justify-between text-[11px] sm:text-xs">
            <div className="flex items-center gap-1.5 sm:gap-2 truncate font-medium">
              <span className="inline-flex items-center justify-center w-4 h-4 rounded-full bg-amber-400/20 text-amber-300 text-[10px] shrink-0">
                🧭
              </span>
              <span className="truncate tracking-wide text-white/95">
                日本全国の隠れた名宿・憧れリゾートを毎日発信中
              </span>
            </div>
            <div className="flex items-center gap-2 sm:gap-3 shrink-0 pl-2 border-l border-white/15 text-[10px] sm:text-[11px] font-bold">
              <Link
                href="/campaigns/"
                className="inline-flex items-center gap-1 text-amber-300 hover:text-amber-200 transition"
              >
                <span>🎁 クーポン・セール</span>
              </Link>
              <a
                href="https://hb.afl.rakuten.co.jp/hgc/54d2a438.4bc4abc2.54d2a439.aa1be583/?pc=https%3A%2F%2Fsearch.travel.rakuten.co.jp%2Fds%2Fundated%2Fsearch%3Ff_query%3D%25E4%25BA%25BA%25E6%25B0%2597%25E6%25B8%25A9%25E6%25B3%2589%25E5%25AE%25BF"
                target="_blank"
                rel="sponsored noopener noreferrer"
                className="hidden sm:inline-flex items-center gap-0.5 text-emerald-200 hover:text-white transition"
              >
                <span>楽天トラベル公式</span>
                <span className="text-[9px]">↗</span>
              </a>
            </div>
          </div>
        </div>

        {/* プレミアム和モダン風ヘッダー */}
        <SiteHeader />

        {/* メインコンテンツ */}
        <div className="flex-grow w-full relative flex justify-center items-start">
          {/* 左サイド追従バナー */}
          <DynamicSidebar side="left" />

          <main className="flex-grow max-w-6xl w-full mx-auto px-4 py-8 md:py-12">
            {children}
          </main>

          {/* 右サイド追従バナー */}
          <DynamicSidebar side="right" />
        </div>

        {/* 2xl未満（タブレット・モバイル）では本文の後・フッターの前に縦積み表示 */}
        <DynamicSidebar side="mobile-stack" />

        {/* 旅行雑誌の奥付をイメージしたフッター（47都道府県リンク＆キャンペーン導線網） */}
        <footer className="border-t border-emerald-950/10 bg-white py-12 text-xs text-emerald-950/70 shadow-inner">
          <div className="max-w-6xl mx-auto px-4 space-y-10">
            {/* カテゴリ別ナビ（SEO内部リンク強化） */}
            <div className="space-y-3 pb-6 border-b border-emerald-950/5">
              <h3 className="font-bold text-emerald-950 text-sm font-journal-serif flex items-center gap-1.5"><span></span><span>旅のテーマ・カテゴリから探す</span></h3>
              <div className="flex flex-wrap gap-2">
                {[
                  { label: "🌡️ 温泉旅行", href: "/?category=onsen" },
                  { label: "👑 高級宿・リゾート", href: "/?category=luxury" },
                  { label: "🍜 グルメ・美食", href: "/?category=gourmet" },
                  { label: "🏔️ アクティビティ・自然", href: "/?category=activity" },
                  { label: "👨‍👩‍👧 ファミリー・女子旅", href: "/?category=family" },
                  { label: "✨ 特集・まとめ", href: "/features/" },
                  { label: "🎁 お得キャンペーン", href: "/campaigns/" },
                ].map(item => (
                  <Link
                    key={item.href}
                    href={item.href}
                    className="text-[11px] font-bold px-3 py-1.5 rounded-full bg-teal-50 border border-teal-800/10 text-teal-900/80 hover:bg-teal-100 hover:text-teal-800 transition"
                  >
                    {item.label}
                  </Link>
                ))}
              </div>
            </div>

            {/* 47都道府県リンクグリッド */}

            <div className="space-y-4 pt-4 border-b border-emerald-950/5 pb-8">
              <div className="flex items-center justify-between">
                <h3 className="font-bold text-emerald-950 text-sm font-journal-serif flex items-center gap-1.5"><span>全国47都道府県の見所ガイド＆宿特集から探す</span></h3>
                <Link href="/prefectures/" className="text-[11px] font-bold text-teal-800 hover:underline">
                  一覧ページを見る →
                </Link>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-[11px]">
                {Object.entries(REGIONS_MAP).map(([regionName, prefNames]) => (
                  <div key={regionName} className="space-y-1.5">
                    <span className="font-bold text-amber-700 block text-[10px] uppercase tracking-wider">
                      【{regionName}】
                    </span>
                    <div className="flex flex-wrap gap-x-2 gap-y-1">
                      {prefNames.map((pName) => {
                        const pInfo = PREFECTURES_DATA.find((p) => p.name === pName);
                        if (!pInfo) return null;
                        return (
                          <Link
                            key={pInfo.slug}
                            href={`/prefectures/${pInfo.slug}/`}
                            className="hover:text-teal-800 hover:underline text-emerald-950/80 font-medium"
                          >
                            {pInfo.name}
                          </Link>
                        );
                      })}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* フッターボトム */}
            <div className="flex flex-col md:flex-row items-center justify-between gap-6">
              <div className="space-y-2 text-center md:text-left">
                <p className="font-bold text-emerald-950 text-sm font-journal-serif">日本全国・旅宿クラウド ｜ 楽天トラベル厳選宿・観光マガジン</p>
                <p className="text-[10px] max-w-lg leading-relaxed text-emerald-950/50">
                  当サイトでご紹介する宿泊施設情報、クチコミ、写真、プラン詳細等は楽天トラベル公式データより取得しています。宿泊状況やプラン内容については必ず遷移先の楽天トラベル詳細ページにて最終情報をご確認ください。
                </p>
              </div>
              <div className="flex flex-wrap justify-center gap-4 text-[11px] font-bold text-teal-900/80">
                <Link href="/" className="hover:text-teal-800">ホーム</Link>
                <span>•</span>
                <Link href="/about/" className="hover:text-teal-800 text-teal-800">運営者情報・編集方針</Link>
                <span>•</span>
                <Link href="/privacy/" className="hover:text-teal-800">プライバシーポリシー</Link>
                <span>•</span>
                <Link href="/contact/" className="hover:text-teal-800">お問い合わせ</Link>
                <span>•</span>
                <Link href="/prefectures/" className="hover:text-teal-800">都道府県一覧</Link>
                <span>•</span>
                <Link href="/features/" className="hover:text-teal-800 text-teal-800">特集一覧</Link>
                <span>•</span>
                <Link href="/campaigns/" className="hover:text-teal-800 text-amber-700">お得キャンペーン</Link>
                <span>•</span>
                <Link href="/sitemap/" className="hover:text-teal-800">サイトマップ</Link>
                <span>•</span>
                <a href="https://hb.afl.rakuten.co.jp/hgc/54d2a438.4bc4abc2.54d2a439.aa1be583/?pc=https%3A%2F%2Fsearch.travel.rakuten.co.jp%2Fds%2Fundated%2Fsearch%3Ff_query%3D%25E4%25BA%25BA%25E6%25B0%2597%25E6%25B8%25A9%25E6%25B3%2589%25E5%25AE%25BF" target="_blank" rel="sponsored noopener noreferrer" className="hover:text-teal-800">楽天トラベル公式</a>
              </div>
            </div>
          </div>
        </footer>
      </body>
    </html>
  );
}
