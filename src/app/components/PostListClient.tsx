"use client";

import { useState, useEffect, Suspense } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { REGIONS_MAP } from "@/data/prefecturesData";

interface Post {
  id: string;
  title: string;
  hotel_name: string;
  description?: string;
  review?: string;
  image: string;
  other_images: string[];
  affiliate_url: string;
  prefecture: string;
  area: string;
  categories: string[];
  price: string | number;
  rating: string | number;
  date: string;
}

const AREAS = ["すべて", "北海道", "東北", "関東", "甲信越・北陸", "東海", "近畿", "中国", "四国", "九州・沖縄"];
const CATEGORIES = ["すべて", "温泉旅行", "高級宿・リゾート", "グルメ・美食", "アクティビティ・自然", "ファミリー・女子旅"];
const PREFECTURES = [
  "すべて", "北海道", "青森県", "岩手県", "宮城県", "秋田県", "山形県", "福島県",
  "茨城県", "栃木県", "群馬県", "埼玉県", "千葉県", "東京都", "神奈川県",
  "新潟県", "富山県", "石川県", "福井県", "山梨県", "長野県", "岐阜県", "静岡県",
  "愛知県", "三重県", "滋賀県", "京都府", "大阪府", "兵庫県", "奈良県", "和歌山県",
  "鳥取県", "島根県", "岡山県", "広島県", "山口県", "徳島県", "香川県", "愛媛県",
  "高知県", "福岡県", "佐賀県", "長崎県", "熊本県", "大分県", "宮崎県", "鹿児島県", "沖縄県"
];

function PostListInner({ initialPosts }: { initialPosts: Post[] }) {
  const searchParams = useSearchParams();
  const [searchQuery, setSearchQuery] = useState<string>("");
  const [selectedArea, setSelectedArea] = useState<string>("すべて");
  const [selectedCategory, setSelectedCategory] = useState<string>("すべて");
  const [selectedPref, setSelectedPref] = useState<string>("すべて");
  const [isFilterOpen, setIsFilterOpen] = useState<boolean>(false);

  useEffect(() => {
    const cat = searchParams.get("category");
    if (cat) {
      const catMap: Record<string, string> = {
        "onsen": "温泉旅行",
        "luxury": "高級宿・リゾート",
        "gourmet": "グルメ・美食",
        "activity": "アクティビティ・自然",
        "family": "ファミリー・女子旅",
      };
      if (catMap[cat]) {
        setSelectedCategory(catMap[cat]);
        setIsFilterOpen(true);
      }
    }
  }, [searchParams]);

  const [allPosts, setAllPosts] = useState<Post[]>(initialPosts);
  const [fullLoaded, setFullLoaded] = useState<boolean>(false);
  const [loading, setLoading] = useState<boolean>(false);
  const [visibleCount, setVisibleCount] = useState<number>(initialPosts.length);

  const loadAll = () => {
    if (fullLoaded || loading) return;
    setLoading(true);
    fetch("/data/posts-list.json")
      .then((r) => r.json())
      .then((data: Post[]) => {
        setAllPosts(data.map((p) => ({ ...p, other_images: [], affiliate_url: "" })));
        setFullLoaded(true);
      })
      .catch(() => {})
      .finally(() => setLoading(false));
  };

  const hasActiveFilters = searchQuery || selectedArea !== "すべて" || selectedCategory !== "すべて" || selectedPref !== "すべて";

  // 絞り込み条件が入ったら全件を読み込む
  useEffect(() => {
    if (hasActiveFilters) loadAll();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [hasActiveFilters]);

  const filteredPosts = allPosts.filter((post) => {
    const matchesSearch =
      post.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      post.hotel_name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      (post.description || "").toLowerCase().includes(searchQuery.toLowerCase()) ||
      (post.area || "").toLowerCase().includes(searchQuery.toLowerCase());
    const matchesArea = selectedArea === "すべて" || post.area === selectedArea;
    const matchesCategory = selectedCategory === "すべて" || post.categories?.includes(selectedCategory);
    const matchesPref = selectedPref === "すべて" || post.prefecture === selectedPref;
    return matchesSearch && matchesArea && matchesCategory && matchesPref;
  });

  const displayedPosts = hasActiveFilters ? filteredPosts : filteredPosts.slice(0, visibleCount);
  const canShowMore = !hasActiveFilters && (visibleCount < filteredPosts.length || !fullLoaded);

  return (
    <>
      {/* 検索・絞り込みコントロールパネル */}
      <section className="bg-white border border-emerald-900/5 rounded-2xl p-5 md:p-6 shadow-sm space-y-5">
        <div className="flex items-center justify-between md:hidden">
          <span className="text-xs font-bold text-emerald-950/80 flex items-center gap-1">🔍 旅を探す</span>
          <button
            onClick={() => setIsFilterOpen(!isFilterOpen)}
            className="text-xs font-bold text-teal-800 bg-teal-50 px-4 py-2 rounded-xl border border-teal-800/10 cursor-pointer"
          >
            {isFilterOpen ? "閉じる" : "フィルターを表示"}
          </button>
        </div>

        <div className={`grid grid-cols-1 md:grid-cols-4 gap-4 ${isFilterOpen ? "block" : "hidden md:grid"}`}>
          <div className="space-y-1.5">
            <label className="text-[10px] font-extrabold text-teal-900/60 uppercase tracking-wider block">キーワード検索</label>
            <input
              type="text"
              placeholder="宿名・エリア・温泉など..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full text-xs bg-emerald-50/30 border border-emerald-950/10 rounded-xl px-4 py-3 text-emerald-950 placeholder-emerald-950/30 focus:outline-none focus:border-teal-700 transition"
            />
          </div>

          <div className="space-y-1.5">
            <label className="text-[10px] font-extrabold text-teal-900/60 uppercase tracking-wider block">地方・エリア</label>
            <select
              value={selectedArea}
              onChange={(e) => { setSelectedArea(e.target.value); setSelectedPref("すべて"); }}
              className="w-full text-xs bg-emerald-50/30 border border-emerald-950/10 rounded-xl px-4 py-3 text-emerald-950 focus:outline-none focus:border-teal-700 transition cursor-pointer"
            >
              {AREAS.map((a) => <option key={a} value={a}>{a}</option>)}
            </select>
          </div>

          <div className="space-y-1.5">
            <label className="text-[10px] font-extrabold text-teal-900/60 uppercase tracking-wider block">都道府県</label>
            <select
              value={selectedPref}
              onChange={(e) => setSelectedPref(e.target.value)}
              className="w-full text-xs bg-emerald-50/30 border border-emerald-950/10 rounded-xl px-4 py-3 text-emerald-950 focus:outline-none focus:border-teal-700 transition cursor-pointer"
            >
              <option value="すべて">すべて</option>
              {(selectedArea !== "すべて" && REGIONS_MAP[selectedArea]
                ? REGIONS_MAP[selectedArea]
                : PREFECTURES.filter(p => p !== "すべて")
              ).map((p) => (
                <option key={p} value={p}>{p}</option>
              ))}
            </select>
          </div>

          <div className="space-y-1.5">
            <label className="text-[10px] font-extrabold text-teal-900/60 uppercase tracking-wider block">旅のテーマ</label>
            <select
              value={selectedCategory}
              onChange={(e) => setSelectedCategory(e.target.value)}
              className="w-full text-xs bg-emerald-50/30 border border-emerald-950/10 rounded-xl px-4 py-3 text-emerald-950 focus:outline-none focus:border-teal-700 transition cursor-pointer"
            >
              {CATEGORIES.map((c) => <option key={c} value={c}>{c}</option>)}
            </select>
          </div>
        </div>

        {hasActiveFilters && (
          <div className="flex items-center justify-between text-xs pt-4 border-t border-emerald-950/5">
            <span className="text-emerald-950/60 font-medium">
              該当の旅行特集: <strong className="text-teal-800 font-bold">{filteredPosts.length}</strong> 件
            </span>
            <button
              onClick={() => { setSearchQuery(""); setSelectedArea("すべて"); setSelectedCategory("すべて"); setSelectedPref("すべて"); }}
              className="text-teal-800 font-bold hover:text-teal-700 cursor-pointer"
            >
              条件をリセット ×
            </button>
          </div>
        )}
      </section>

      {/* 特集カードグリッド */}
      {filteredPosts.length === 0 ? (
        <div className="text-center py-24 border border-dashed border-emerald-950/10 rounded-2xl bg-white shadow-sm">
          <p className="text-emerald-950/40 text-xs font-semibold">ご指定のエリア・テーマにマッチする特集記事は現在準備中です。</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {displayedPosts.map((post) => (
            <article
              key={post.id}
              className="flex flex-col rounded-2xl overflow-hidden bg-white border border-emerald-950/5 card-hover-effect shadow-sm"
            >
              <div className="aspect-[16/10] relative overflow-hidden bg-emerald-50 flex items-center justify-center border-b border-emerald-950/5">
                {post.image ? (
                  <img
                    src={post.image}
                    alt={post.hotel_name}
                    className="w-full h-full object-cover transition-transform duration-700 ease-out hover:scale-105"
                    loading="lazy"
                  />
                ) : (
                  <span className="text-emerald-950/30 text-xs font-semibold">No Image</span>
                )}
                <div className="absolute top-4 left-4 flex gap-1.5">
                  <span className="text-[9px] font-extrabold bg-teal-800 text-white px-3 py-1 rounded-full shadow-sm">{post.area}</span>
                  <span className="text-[9px] font-extrabold bg-amber-600 text-white px-3 py-1 rounded-full shadow-sm">{post.prefecture}</span>
                </div>
                {post.price && (
                  <span className="absolute bottom-4 right-4 text-[10px] font-black bg-slate-900/90 text-amber-300 px-3 py-1 rounded-lg">
                    目安: {Number.isFinite(Number(post.price)) && Number(post.price) > 0 ? (Number.isFinite(Number(post.price)) && Number(post.price) > 0 ? `¥${Number(post.price).toLocaleString()}〜` : "料金は要確認") : "料金は要確認"}
                  </span>
                )}
              </div>

              <div className="p-6 flex-grow flex flex-col justify-between space-y-4">
                <div className="space-y-3">
                  <div className="flex items-center justify-between text-[9px] font-bold text-emerald-950/40">
                    <span>{post.date}</span>
                    {post.rating && <span className="text-amber-600 font-extrabold flex items-center gap-0.5">⭐ {post.rating}</span>}
                  </div>
                  <h2 className="text-base md:text-lg font-black font-journal-serif leading-snug text-emerald-950 hover:text-teal-800 transition">{post.hotel_name}</h2>
                  <p className="text-xs text-emerald-950/60 leading-relaxed font-medium">
                    {post.description || post.title}
                  </p>
                </div>

                <div className="pt-4 flex flex-col gap-2.5 border-t border-emerald-950/5">
                  <div className="flex flex-wrap gap-1">
                    {post.categories?.map((cat) => (
                      <span key={cat} className="text-[9px] font-bold text-teal-800 bg-teal-50 border border-teal-800/10 px-2.5 py-0.5 rounded-full">
                        #{cat}
                      </span>
                    ))}
                  </div>
                  <div className="grid grid-cols-2 gap-2 pt-1">
                    <Link
                      href={`/posts/${post.id}/`}
                      className="text-center text-xs font-bold text-teal-900 bg-teal-50 hover:bg-teal-100 border border-teal-900/20 py-2.5 rounded-xl transition duration-200"
                    >
                      宿詳細・ルポ
                    </Link>
                    {post.affiliate_url ? (
                      <a
                        href={post.affiliate_url}
                        target="_blank"
                        rel="sponsored noopener noreferrer"
                        className="text-center text-xs font-black text-white bg-gradient-to-r from-red-600 via-rose-600 to-amber-600 hover:from-red-500 hover:to-amber-500 py-2.5 rounded-xl shadow-md transition duration-200 flex items-center justify-center gap-1 border border-white/20"
                      >
                        <span>空室確認</span>
                        <span className="text-[11px]">≫</span>
                      </a>
                    ) : (
                      <Link
                        href={`/posts/${post.id}/#section-booking`}
                        className="text-center text-xs font-black text-white bg-gradient-to-r from-red-600 via-rose-600 to-amber-600 hover:from-red-500 hover:to-amber-500 py-2.5 rounded-xl shadow-md transition duration-200 flex items-center justify-center gap-1 border border-white/20"
                      >
                        <span>プラン確認</span>
                        <span className="text-[11px]">≫</span>
                      </Link>
                    )}
                  </div>
                </div>
              </div>
            </article>
          ))}
        </div>
      )}

      {canShowMore && (
        <div className="text-center pt-10">
          <button
            onClick={() => {
              loadAll();
              setVisibleCount((c) => c + 60);
            }}
            disabled={loading}
            className="text-xs font-extrabold text-white bg-gradient-to-r from-teal-800 to-emerald-900 px-10 py-3.5 rounded-xl shadow cursor-pointer disabled:opacity-60"
          >
            {loading ? "読み込み中..." : "もっと見る"}
          </button>
        </div>
      )}
    </>
  );
}

export default function PostListClient({ initialPosts }: { initialPosts: Post[] }) {
  return (
    <Suspense fallback={<div className="py-10 text-center text-teal-900/60 font-bold text-sm">読み込み中...</div>}>
      <PostListInner initialPosts={initialPosts} />
    </Suspense>
  );
}
