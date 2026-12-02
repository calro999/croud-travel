"use client";

import Link from "next/link";

interface DynamicSidebarProps {
  side: "left" | "right" | "mobile-stack";
}

const MENU_ITEMS = [
  { href: "/ranking/", label: "🏆 総合ランキング" },
  { href: "/features/", label: "✨ 特集・まとめ" },
  { href: "/posts/winter-newyear-countdown-anaba-onsen-hotels-guide/", label: "❄️ 冬旅・年末年始" },
  { href: "/furusato/", label: "🎁 ふるさと納税" },
  { href: "/prefectures/", label: "🗾 47都道府県ガイド" },
  { href: "/campaigns/", label: "🏷️ セール・クーポン" },
  { href: "/posts/hakone-onsen-rotenburo-room-guide/", label: "♨️ 露天風呂付き客室" },
  { href: "/posts/kyoto-ryokan-guide/", label: "⛩️ 京都の高級旅館" },
];

const POPULAR_POSTS = [
  { href: "/posts/39515/", title: "大仁ホテル（伊豆）宿泊ガイド" },
  { href: "/posts/cave-bath-geothermal-secret-onsen-hotels-guide/", title: "洞窟風呂・地熱系秘湯ガイド" },
  { href: "/posts/kusatsu-onsen-rotenburo-guide/", title: "草津温泉・湯畑露天の宿" },
  { href: "/posts/arima-onsen-luxury-guide/", title: "有馬温泉の高級旅館比較" },
  { href: "/posts/okinawa-luxury-resorts-guide/", title: "沖縄高級リゾートホテル特集" },
];

const LATEST_POSTS = [
  { href: "/posts/autumn-tohoku-iwate-salmon-gourmet-guide/", title: "岩手・宮古の秋鮭グルメ＆宿" },
  { href: "/posts/biwako-resort-hotel-guide/", title: "琵琶湖リゾートホテル比較" },
  { href: "/posts/daisen-resort-hotel-guide/", title: "鳥取大山・皆生温泉ガイド" },
  { href: "/posts/disney-hotels-api-guide/", title: "舞浜オフィシャルホテル比較" },
];

export default function DynamicSidebar({ side }: DynamicSidebarProps) {
  if (side === "mobile-stack") {
    return (
      <section
        aria-label="サイドバーコンテンツ"
        className="2xl:hidden w-full max-w-6xl mx-auto px-4 pb-10 space-y-4"
      >
        <div className="bg-white border border-emerald-900/10 rounded-2xl p-4 shadow-sm space-y-2.5">
          <div className="text-xs font-black text-emerald-950 border-b border-emerald-900/10 pb-2">
            メニュー・カテゴリ
          </div>
          <nav className="grid grid-cols-2 sm:grid-cols-4 gap-1.5">
            {MENU_ITEMS.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="text-xs font-bold text-stone-700 hover:text-teal-800 hover:bg-teal-50/70 px-2 py-1.5 rounded-lg transition"
              >
                {item.label}
              </Link>
            ))}
          </nav>
        </div>

        <div className="bg-white border border-emerald-900/10 rounded-2xl p-4 shadow-sm space-y-2.5">
          <div className="text-xs font-black text-emerald-950 border-b border-emerald-900/10 pb-2">
            🔥 人気記事
          </div>
          <ul className="space-y-2">
            {POPULAR_POSTS.map((post) => (
              <li key={post.href}>
                <Link
                  href={post.href}
                  className="block text-xs font-medium text-stone-700 hover:text-teal-800 leading-snug hover:underline"
                >
                  {post.title}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div className="bg-white border border-emerald-900/10 rounded-2xl p-4 shadow-sm space-y-2.5">
          <div className="text-xs font-black text-emerald-950 border-b border-emerald-900/10 pb-2">
            🆕 最新記事
          </div>
          <ul className="space-y-2">
            {LATEST_POSTS.map((post) => (
              <li key={post.href}>
                <Link
                  href={post.href}
                  className="block text-xs font-medium text-stone-700 hover:text-teal-800 leading-snug hover:underline"
                >
                  {post.title}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>
    );
  }

  if (side === "left") {
    return (
      <aside
        aria-label="カテゴリメニュー"
        className="hidden 2xl:flex flex-col fixed left-4 top-24 w-[220px] z-20 space-y-4"
      >
        <div className="bg-white border border-emerald-900/10 rounded-2xl p-4 shadow-sm space-y-2.5">
          <div className="text-xs font-black text-emerald-950 border-b border-emerald-900/10 pb-2">
            メニュー・カテゴリ
          </div>
          <nav className="flex flex-col space-y-1.5">
            {MENU_ITEMS.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="text-xs font-bold text-stone-700 hover:text-teal-800 hover:bg-teal-50/70 px-2 py-1.5 rounded-lg transition"
              >
                {item.label}
              </Link>
            ))}
          </nav>
        </div>
      </aside>
    );
  }

  return (
    <aside
      aria-label="人気・最新記事"
      className="hidden 2xl:flex flex-col fixed right-4 top-24 w-[230px] z-20 space-y-4"
    >
      <div className="bg-white border border-emerald-900/10 rounded-2xl p-4 shadow-sm space-y-2.5">
        <div className="text-xs font-black text-emerald-950 border-b border-emerald-900/10 pb-2">
          🔥 人気記事
        </div>
        <ul className="space-y-2">
          {POPULAR_POSTS.map((post) => (
            <li key={post.href}>
              <Link
                href={post.href}
                className="block text-xs font-medium text-stone-700 hover:text-teal-800 leading-snug hover:underline"
              >
                {post.title}
              </Link>
            </li>
          ))}
        </ul>
      </div>

      <div className="bg-white border border-emerald-900/10 rounded-2xl p-4 shadow-sm space-y-2.5">
        <div className="text-xs font-black text-emerald-950 border-b border-emerald-900/10 pb-2">
          🆕 最新記事
        </div>
        <ul className="space-y-2">
          {LATEST_POSTS.map((post) => (
            <li key={post.href}>
              <Link
                href={post.href}
                className="block text-xs font-medium text-stone-700 hover:text-teal-800 leading-snug hover:underline"
              >
                {post.title}
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </aside>
  );
}
