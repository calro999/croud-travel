import Link from "next/link";

interface QuestBannerProps {
  href?: string;
  title?: string;
  description?: string;
  ctaLabel?: string;
}

export default function QuestBanner({
  href = "/quest/",
  title = "旅宿クエストで次の旅先を決める",
  description = "5つの質問に答えるだけで、3,300本以上の宿泊ガイドと全国47都道府県の宿データからあなたにぴったりの旅先を提案します。",
  ctaLabel = "⚔️ 冒険を始める",
}: QuestBannerProps) {
  return (
    <section className="my-6 rounded-3xl overflow-hidden border-2 border-amber-400/70 bg-gradient-to-r from-slate-900 via-emerald-950 to-slate-900 text-white p-5 md:p-6 shadow-md">
      <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
        <div className="flex items-center gap-4">
          <img
            src="/quest-assets/char-normal.webp"
            alt="旅宿クエスト案内役"
            loading="lazy"
            className="w-16 h-16 md:w-20 md:h-20 rounded-2xl object-cover border border-amber-300/50 shrink-0"
          />
          <div className="space-y-1">
            <div className="flex items-center gap-2">
              <img
                src="/quest-assets/emblem.webp"
                alt="旅宿クエスト紋章"
                loading="lazy"
                className="w-5 h-5 object-contain"
              />
              <span className="text-[11px] font-black text-amber-300 tracking-wider">
                INTERACTIVE TRAVEL QUEST
              </span>
            </div>
            <h3 className="text-base md:text-lg font-black text-white">{title}</h3>
            <p className="text-xs text-slate-200 leading-relaxed max-w-xl">{description}</p>
          </div>
        </div>
        <Link
          href={href}
          className="px-5 py-3 rounded-2xl bg-amber-400 hover:bg-amber-300 text-slate-950 font-black text-xs md:text-sm shrink-0 transition shadow-sm"
        >
          {ctaLabel} →
        </Link>
      </div>
    </section>
  );
}
