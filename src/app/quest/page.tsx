import type { Metadata } from "next";
import Link from "next/link";
import QuestClient from "./QuestClient";

export const metadata: Metadata = {
  title: "旅宿クエスト｜5つの質問であなたにぴったりの宿と旅先を発見｜旅宿クラウド",
  description:
    "コース・テーマ・エリア・予算の5つの質問に答えるだけで、3,300本以上の宿泊ガイドと全国47都道府県の宿データから最適な旅先を提案する体験型クエスト。",
  alternates: {
    canonical: "https://croud-travel.pages.dev/quest/",
  },
};

export default function QuestPage() {
  return (
    <main className="max-w-5xl mx-auto px-4 sm:px-6 py-8 space-y-6">
      <nav aria-label="パンくずリスト" className="text-xs text-slate-500 flex items-center gap-2">
        <Link href="/" className="hover:underline text-teal-800 font-bold">
          トップ
        </Link>
        <span>/</span>
        <span className="font-bold text-slate-700">旅宿クエスト</span>
      </nav>

      <header className="space-y-2">
        <span className="inline-block px-3 py-1 rounded-full bg-amber-100 text-amber-900 text-[11px] font-black">
          INTERACTIVE TRAVEL QUEST
        </span>
        <h1 className="text-2xl md:text-3xl font-black text-emerald-950 font-journal-serif">
          旅宿クエスト — 運命の宿と旅先を探す冒険
        </h1>
      </header>

      <QuestClient />
    </main>
  );
}
