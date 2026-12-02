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

const AREA_LINKS = [
  { region: "北海道・東北", prefs: [{ slug: "hokkaido", name: "北海道" }, { slug: "miyagi", name: "宮城" }, { slug: "yamagata", name: "山形" }] },
  { region: "関東", prefs: [{ slug: "tokyo", name: "東京" }, { slug: "kanagawa", name: "神奈川" }, { slug: "gunma", name: "群馬" }, { slug: "tochigi", name: "栃木" }] },
  { region: "中部・北陸", prefs: [{ slug: "nagano", name: "長野" }, { slug: "shizuoka", name: "静岡" }, { slug: "ishikawa", name: "石川" }] },
  { region: "関西", prefs: [{ slug: "kyoto", name: "京都" }, { slug: "osaka", name: "大阪" }, { slug: "hyogo", name: "兵庫" }, { slug: "wakayama", name: "和歌山" }] },
  { region: "中国・四国", prefs: [{ slug: "hiroshima", name: "広島" }, { slug: "tottori", name: "鳥取" }, { slug: "ehime", name: "愛媛" }, { slug: "kochi", name: "高知" }] },
  { region: "九州・沖縄", prefs: [{ slug: "fukuoka", name: "福岡" }, { slug: "oita", name: "大分" }, { slug: "kumamoto", name: "熊本" }, { slug: "okinawa", name: "沖縄" }] },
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
            🗺️ エリアから探す
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
            {AREA_LINKS.map((group) => (
              <div key={group.region} className="space-y-1">
                <div className="text-[11px] font-bold text-stone-500">{group.region}</div>
                <div className="flex flex-wrap gap-1.5">
                  {group.prefs.map((p) => (
                    <Link key={p.slug} href={`/prefectures/${p.slug}/`} className="text-xs font-medium text-teal-800 hover:underline bg-teal-50/70 px-2 py-0.5 rounded">
                      {p.name}
                    </Link>
                  ))}
                </div>
              </div>
            ))}
          </div>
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

        <div className="bg-white border border-emerald-900/10 rounded-2xl p-4 shadow-sm space-y-2.5">
          <div className="text-xs font-black text-emerald-950 border-b border-emerald-900/10 pb-2">
            🗺️ エリアから探す
          </div>
          <div className="space-y-2">
            {AREA_LINKS.map((group) => (
              <div key={group.region} className="space-y-1">
                <div className="text-[10px] font-bold text-stone-500">{group.region}</div>
                <div className="flex flex-wrap gap-1">
                  {group.prefs.map((p) => (
                    <Link key={p.slug} href={`/prefectures/${p.slug}/`} className="text-[11px] font-medium text-teal-800 hover:underline bg-teal-50/70 px-1.5 py-0.5 rounded">
                      {p.name}
                    </Link>
                  ))}
                </div>
              </div>
            ))}
          </div>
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
