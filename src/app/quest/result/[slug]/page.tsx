import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import combinations from "@/data/quest-combinations.json";
import questResultGuides from "@/data/questResultGuides.json";

interface Combination {
  slug: string;
  course: string;
  courseLabel: string;
  prefSlug: string;
  prefName: string;
  region: string;
  count: number;
  articles: {
    t: string;
    u: string;
    p: string;
    pn: string;
    r: string;
    th: string[];
    d: string;
  }[];
  hotels: {
    name: string;
    price: string;
    url: string;
  }[];
}

const ALL_COMBS = combinations as Combination[];

interface QuestResultGuide {
  lead: string;
  sections: { h: string; p: string[] }[];
  course: string[];
  tips: string[];
}

const GUIDES = questResultGuides as Record<string, QuestResultGuide>;

export function generateStaticParams() {
  return ALL_COMBS.map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const comb = ALL_COMBS.find((c) => c.slug === slug);
  if (!comb) return {};

  const title = `${comb.prefName}×${comb.courseLabel}のおすすめ宿・旅ガイド${comb.count}選｜旅宿クエスト`;
  const description = `${comb.prefName}で「${comb.courseLabel}」を楽しむための厳選宿泊ガイド${comb.count}記事とおすすめ宿をまとめました。`;
  const ogImage = `https://croud-travel.pages.dev/quest-ogp/${comb.slug}.png`;

  return {
    title,
    description,
    alternates: {
      canonical: `https://croud-travel.pages.dev/quest/result/${comb.slug}/`,
    },
    openGraph: {
      title,
      description,
      images: [{ url: ogImage, width: 1200, height: 630 }],
    },
  };
}

export default async function QuestResultPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const comb = ALL_COMBS.find((c) => c.slug === slug);
  if (!comb) notFound();
  const guide = GUIDES[slug];

  return (
    <main className="max-w-5xl mx-auto px-4 sm:px-6 py-8 space-y-8">
      <nav aria-label="パンくずリスト" className="text-xs text-slate-500 flex items-center gap-2">
        <Link href="/" className="hover:underline text-teal-800 font-bold">
          トップ
        </Link>
        <span>/</span>
        <Link href="/quest/" className="hover:underline text-teal-800 font-bold">
          旅宿クエスト
        </Link>
        <span>/</span>
        <span className="font-bold text-slate-700">
          {comb.prefName} × {comb.courseLabel}
        </span>
      </nav>

      <header className="bg-slate-900 text-white rounded-3xl p-6 md:p-8 space-y-3 border-2 border-amber-400/60">
        <span className="inline-block px-3 py-1 rounded-full bg-amber-400/20 text-amber-300 text-xs font-black">
          QUEST RESULT｜{comb.region}
        </span>
        <h1 className="text-2xl md:text-3xl font-black font-journal-serif">
          {comb.prefName} × {comb.courseLabel} の厳選ガイド（{comb.count}件）
        </h1>
        <p className="text-xs md:text-sm text-slate-200 leading-relaxed">
          「{comb.courseLabel}」をテーマに{comb.prefName}へ旅する方に向けて、条件に合う宿泊ガイド記事とおすすめ宿をまとめました。
        </p>
      </header>

      {comb.course === "furusato" && (
        <div className="p-5 rounded-2xl bg-emerald-50 border border-emerald-200 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="text-xs md:text-sm font-bold text-emerald-950">
            🎁 宿泊クーポンで実質お得に！控除上限額を計算してから宿を選びましょう（PR）
          </p>
          <Link
            href="/furusato/simulator/"
            className="px-4 py-2.5 rounded-xl bg-emerald-700 hover:bg-emerald-800 text-white text-xs font-black shrink-0"
          >
            控除シミュレーターへ →
          </Link>
        </div>
      )}

      {guide && (
        <section className="space-y-6 rounded-3xl bg-white border border-slate-200 p-6 md:p-8">
          <p className="text-sm md:text-base text-slate-800 leading-relaxed">{guide.lead}</p>
          {guide.sections.map((sec) => (
            <div key={sec.h} className="space-y-2">
              <h2 className="text-lg font-black text-emerald-950">{sec.h}</h2>
              {sec.p.map((para, i) => (
                <p key={i} className="text-sm text-slate-700 leading-relaxed">
                  {para}
                </p>
              ))}
            </div>
          ))}
        </section>
      )}

      <section className="space-y-4">
        <h2 className="text-xl font-black text-emerald-950 border-b border-slate-200 pb-2">
          📜 該当する宿泊ガイド記事
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {comb.articles.map((art) => (
            <Link
              key={art.u}
              href={art.u}
              className="p-4 rounded-2xl bg-white border border-slate-200 hover:border-teal-500 shadow-xs transition space-y-1.5 block"
            >
              <span className="text-[11px] font-bold text-teal-700">{art.pn}</span>
              <h3 className="text-sm font-black text-slate-900">{art.t}</h3>
              <p className="text-xs text-slate-600 line-clamp-2">{art.d}</p>
            </Link>
          ))}
        </div>
      </section>

      {comb.hotels.length > 0 && (
        <section className="space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-200 pb-2">
            <h2 className="text-xl font-black text-emerald-950">
              🏨 {comb.prefName}の近い宿（PR）
            </h2>
            <span className="text-xs text-slate-500">※価格は目安・最新は楽天トラベルでご確認ください</span>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {comb.hotels.map((h) => (
              <a
                key={h.name}
                href={h.url}
                target="_blank"
                rel="sponsored noopener noreferrer"
                className="p-4 rounded-2xl bg-white border border-slate-200 hover:border-amber-400 shadow-xs transition space-y-1.5 block"
              >
                <h3 className="text-sm font-black text-slate-900">{h.name} ↗（PR）</h3>
                <p className="text-xs font-bold text-emerald-700">目安：{h.price}</p>
              </a>
            ))}
          </div>
        </section>
      )}

      {guide && (
        <section className="space-y-4 rounded-3xl bg-emerald-50 border border-emerald-200 p-6 md:p-8">
          <h2 className="text-xl font-black text-emerald-950">
            🚗 車での回り方とモデルコース
          </h2>
          <ol className="space-y-2">
            {guide.course.map((step, i) => (
              <li key={i} className="text-sm text-slate-800 leading-relaxed">
                {step}
              </li>
            ))}
          </ol>
          <h3 className="text-base font-black text-emerald-950 pt-2">
            {comb.course === "furusato"
              ? "ふるさと納税旅を快適にするコツ"
              : "一人旅を快適にするコツ"}
          </h3>
          <ul className="space-y-1.5">
            {guide.tips.map((tip, i) => (
              <li key={i} className="text-sm text-slate-700 leading-relaxed">
                ・{tip}
              </li>
            ))}
          </ul>
        </section>
      )}

      <div className="pt-4 text-center">
        <Link
          href="/quest/"
          className="inline-block px-6 py-3 rounded-2xl bg-amber-400 hover:bg-amber-300 text-slate-950 font-black text-sm"
        >
          ⚔️ 旅宿クエストで別の条件を試す
        </Link>
      </div>
    </main>
  );
}
