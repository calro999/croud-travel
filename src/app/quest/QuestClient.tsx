"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import { BUDGETS, COURSES, CourseKey, REGIONS } from "./questConfig";

interface QuestArticle {
  t: string;
  u: string;
  p: string;
  pn: string;
  r: string;
  th: string[];
  d: string;
}

interface QuestHotel {
  name: string;
  price: string;
  url: string;
}

interface GachaItem {
  t: string;
  u: string;
}

export default function QuestClient() {
  const [step, setStep] = useState<0 | 1 | 2 | 3 | 4 | 5 | 6>(0); // 0: intro, 1..5: Q1..Q5, 6: result
  const [course, setCourse] = useState<CourseKey | null>(null);
  const [theme, setTheme] = useState<string | null>(null);
  const [region, setRegion] = useState<string | null>(null);
  const [prefSlug, setPrefSlug] = useState<string | null>(null);
  const [budgetGold, setBudgetGold] = useState<number>(50000);
  const [displayGold, setDisplayGold] = useState<number>(0);

  const [articles, setArticles] = useState<QuestArticle[]>([]);
  const [hotelsMap, setHotelsMap] = useState<Record<string, QuestHotel[]>>({});
  const [loadingCourse, setLoadingCourse] = useState(false);

  // Typewriter
  const [typedText, setTypedText] = useState("");
  const [charPose, setCharPose] = useState<"normal" | "joy" | "think" | "celebrate">("normal");

  // Gacha
  const [gachaList, setGachaList] = useState<GachaItem[] | null>(null);
  const [gachaSpinning, setGachaSpinning] = useState(false);
  const [gachaResult, setGachaResult] = useState<GachaItem | null>(null);

  // Canvas
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [cardReady, setCardReady] = useState(false);

  const selectedCourseObj = useMemo(() => COURSES.find((c) => c.key === course) || null, [course]);
  const selectedThemeObj = useMemo(
    () => selectedCourseObj?.themes.find((t) => t.key === theme) || null,
    [selectedCourseObj, theme]
  );

  const serifText = useMemo(() => {
    if (step === 0) return "ようこそ旅人よ！5つの質問に答えて、あなたにぴったりの宿と旅の物語を見つけよう。";
    if (step === 1) return "まずは旅の目的（コース）を選ぶのじゃ！どれに惹かれるかな？";
    if (step === 2) return "いい選択じゃ！次は、その旅で一番大切にしたいテーマを教えてくれ。";
    if (step === 3) return "どの地方へ旅立とうか？迷ったら「おまかせ」でも大丈夫じゃよ。";
    if (step === 4) return "具体的な都道府県を決めるのじゃ。気になる地はあるかな？";
    if (step === 5) return "最後に、今回の冒険の予算（ゴールド）を教えておくれ！";
    return `見事じゃ！「${selectedThemeObj?.title || "旅の達人"}」の称号を授けよう！`;
  }, [step, selectedThemeObj]);

  useEffect(() => {
    let idx = 0;
    setTypedText("");
    const timer = setInterval(() => {
      idx += 1;
      setTypedText(serifText.slice(0, idx));
      if (idx >= serifText.length) clearInterval(timer);
    }, 22);
    return () => clearInterval(timer);
  }, [serifText]);

  // Gold count-up animation
  useEffect(() => {
    if (step !== 6) return;
    let current = 0;
    const target = budgetGold;
    const stepVal = Math.max(1000, Math.ceil(target / 20));
    const timer = setInterval(() => {
      current += stepVal;
      if (current >= target) {
        setDisplayGold(target);
        clearInterval(timer);
      } else {
        setDisplayGold(current);
      }
    }, 25);
    return () => clearInterval(timer);
  }, [step, budgetGold]);

  const handleSelectCourse = async (cKey: CourseKey) => {
    setCourse(cKey);
    setCharPose("joy");
    setLoadingCourse(true);
    try {
      const res = await fetch(`/quest-data/articles-${cKey}.json`);
      if (res.ok) {
        const data: QuestArticle[] = await res.json();
        setArticles(data);
      }
    } finally {
      setLoadingCourse(false);
    }
    setStep(2);
  };

  const handleSelectTheme = (tKey: string) => {
    setTheme(tKey);
    setCharPose("think");
    setStep(3);
  };

  const handleSelectRegion = (rName: string) => {
    setRegion(rName);
    if (rName === "おまかせ") {
      setPrefSlug("all");
      setStep(5);
    } else {
      setStep(4);
    }
  };

  const handleSelectPref = (pSlug: string) => {
    setPrefSlug(pSlug);
    setStep(5);
  };

  const handleSelectBudget = async (gold: number) => {
    setBudgetGold(gold);
    setCharPose("celebrate");
    if (Object.keys(hotelsMap).length === 0) {
      try {
        const res = await fetch("/quest-data/hotels-by-pref.json");
        if (res.ok) {
          setHotelsMap(await res.json());
        }
      } catch {
        // ignore
      }
    }
    setStep(6);
  };

  // Matching with fallback (no dead-end)
  const matchedResults = useMemo(() => {
    if (articles.length === 0) return { items: [], resolvedPref: "tokyo", resolvedPrefName: "全国", displayArea: "全国" };
    const pool = articles;
    const targetPref = prefSlug && prefSlug !== "all" ? prefSlug : null;

    // 1. Exact: course + theme + pref
    let exact = pool.filter(
      (a) => (!theme || a.th.includes(theme)) && (!targetPref || a.p === targetPref)
    );
    let scope: "pref" | "region" | "all" = targetPref ? "pref" : region && region !== "おまかせ" ? "region" : "all";

    // 2. Fallback: drop theme, keep pref
    if (exact.length === 0 && targetPref) {
      exact = pool.filter((a) => a.p === targetPref);
      scope = "pref";
    }
    // 3. Fallback: expand to region
    if (exact.length === 0 && region && region !== "おまかせ") {
      exact = pool.filter((a) => a.r === region);
      scope = "region";
    }
    // 4. Fallback: all in course
    if (exact.length === 0) {
      exact = pool;
      scope = "all";
    }

    const firstValidPref = exact.find((a) => a.p !== "all");
    const resolvedPref = (scope === "pref" && targetPref) ? targetPref : (firstValidPref?.p || "tokyo");
    const resolvedPrefName =
      REGIONS.flatMap((r) => r.prefs).find((p) => p.slug === resolvedPref)?.name ||
      firstValidPref?.pn ||
      "全国";
    const displayArea =
      scope === "pref"
        ? resolvedPrefName
        : scope === "region" && region && region !== "おまかせ"
        ? `${region}エリア（${resolvedPrefName}ほか）`
        : `全国（${resolvedPrefName}ほか）`;

    return { items: exact, resolvedPref, resolvedPrefName, displayArea };
  }, [articles, theme, prefSlug, region]);

  const topArticles = matchedResults.items.slice(0, 3);
  const nearbyHotels = (hotelsMap[matchedResults.resolvedPref] || []).slice(0, 3);
  const resultPageHref =
    course && matchedResults.resolvedPref
      ? `/quest/result/${course}-${matchedResults.resolvedPref}/`
      : "/quest/";

  // Canvas Result Card Generation
  useEffect(() => {
    if (step !== 6 || !canvasRef.current || !selectedCourseObj) return;
    const canvas = canvasRef.current;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const bgImg = new Image();
    bgImg.crossOrigin = "anonymous";
    bgImg.src = selectedCourseObj.bg;
    bgImg.onload = () => {
      ctx.drawImage(bgImg, 0, 0, 1200, 630);
      ctx.fillStyle = "rgba(15, 23, 42, 0.62)";
      ctx.fillRect(0, 0, 1200, 630);

      ctx.strokeStyle = "#fbbf24";
      ctx.lineWidth = 6;
      ctx.strokeRect(32, 32, 1136, 566);

      ctx.fillStyle = "#fde68a";
      ctx.font = "bold 28px sans-serif";
      ctx.fillText("旅宿クエスト 冒険の記録", 72, 96);

      ctx.fillStyle = "#ffffff";
      ctx.font = "bold 54px sans-serif";
      ctx.fillText(`称号：${selectedThemeObj?.title || "旅の達人"}`, 72, 180);

      ctx.fillStyle = "#a7f3d0";
      ctx.font = "bold 34px sans-serif";
      ctx.fillText(`${matchedResults.resolvedPrefName} × ${selectedCourseObj.label}`, 72, 245);

      ctx.fillStyle = "#e2e8f0";
      ctx.font = "24px sans-serif";
      const artTitle = topArticles[0]?.t || "おすすめ宿泊ガイド";
      ctx.fillText(`おすすめ記事: ${artTitle.slice(0, 36)}`, 72, 330);

      const hotelName = nearbyHotels[0]?.name || "厳選温泉宿・ホテル";
      ctx.fillText(`注目宿: ${hotelName.slice(0, 36)}`, 72, 385);

      ctx.fillStyle = "#fbbf24";
      ctx.font = "bold 24px sans-serif";
      ctx.fillText("旅宿クラウド | https://croud-travel.pages.dev/quest/", 72, 540);
      setCardReady(true);
    };
  }, [step, selectedCourseObj, selectedThemeObj, matchedResults.resolvedPrefName, topArticles, nearbyHotels]);

  const handleDownloadCard = () => {
    if (!canvasRef.current) return;
    const link = document.createElement("a");
    link.download = `tabiyado-quest-${course || "result"}.png`;
    link.href = canvasRef.current.toDataURL("image/png");
    link.click();
  };

  const handleShare = async () => {
    const url = `https://croud-travel.pages.dev${resultPageHref}`;
    const text = `旅宿クエストで「${selectedThemeObj?.title || "旅の達人"}」の称号を獲得！おすすめエリア：${matchedResults.resolvedPrefName}`;
    if (navigator.share) {
      try {
        await navigator.share({ title: "旅宿クエスト", text, url });
        return;
      } catch {
        // fallback
      }
    }
    window.open(
      `https://twitter.com/intent/tweet?text=${encodeURIComponent(text)}&url=${encodeURIComponent(url)}`,
      "_blank",
      "noopener,noreferrer"
    );
  };

  const handleGacha = async () => {
    setGachaSpinning(true);
    let list = gachaList;
    if (!list) {
      const res = await fetch("/quest-data/gacha-index.json");
      list = await res.json();
      setGachaList(list);
    }
    setTimeout(() => {
      if (list && list.length > 0) {
        const pick = list[Math.floor(Math.random() * list.length)];
        setGachaResult(pick);
      }
      setGachaSpinning(false);
    }, 650);
  };

  const resetQuest = () => {
    setStep(1);
    setCourse(null);
    setTheme(null);
    setRegion(null);
    setPrefSlug(null);
    setCharPose("normal");
    setCardReady(false);
  };

  return (
    <div className="space-y-8">
      <style>{`
        @keyframes slideUpFade {
          from { opacity: 0; transform: translateY(16px); }
          to { opacity: 1; transform: translateY(0); }
        }
        @keyframes stampPop {
          0% { opacity: 0; transform: scale(1.8) rotate(-8deg); }
          100% { opacity: 1; transform: scale(1) rotate(-3deg); }
        }
        @keyframes gachaShake {
          0%, 100% { transform: rotate(0deg); }
          25% { transform: rotate(-10deg) scale(1.05); }
          75% { transform: rotate(10deg) scale(1.05); }
        }
        .quest-window { animation: slideUpFade 0.35s ease-out; }
        .quest-stamp { animation: stampPop 0.4s cubic-bezier(0.22, 1, 0.36, 1) forwards; }
        .quest-btn:hover { box-shadow: 0 0 18px rgba(251, 191, 36, 0.45); transform: translateY(-2px); }
        .gacha-spin { animation: gachaShake 0.3s infinite; }
      `}</style>

      {/* メインクエストステージ */}
      <div
        className="relative rounded-3xl overflow-hidden border-2 border-amber-400/70 shadow-xl bg-slate-900 text-white min-h-[460px] p-5 md:p-8 flex flex-col justify-between"
        style={
          step > 0 && selectedCourseObj
            ? {
                backgroundImage: `linear-gradient(rgba(15,23,42,0.72), rgba(15,23,42,0.88)), url(${selectedCourseObj.bg})`,
                backgroundSize: "cover",
                backgroundPosition: "center",
              }
            : {
                backgroundImage: "linear-gradient(135deg, #0f172a 0%, #064e3b 55%, #1e293b 100%)",
              }
        }
      >
        {/* ヘッダーステータス */}
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/15 pb-3">
          <div className="flex items-center gap-2">
            <span className="px-2.5 py-1 rounded-full bg-amber-500/20 border border-amber-300/40 text-amber-200 text-xs font-black">
              {step === 0 ? "PROLOGUE" : step === 6 ? "QUEST CLEAR" : `QUEST ${step} / 5`}
            </span>
            {selectedCourseObj && (
              <span className="text-xs font-bold text-emerald-200">{selectedCourseObj.label}</span>
            )}
          </div>
          {step >= 5 && (
            <div className="px-3 py-1 rounded-xl bg-amber-950/70 border border-amber-400/50 text-amber-300 text-xs font-black">
              💰 所持ゴールド: {step === 6 ? displayGold.toLocaleString() : budgetGold.toLocaleString()} G
            </div>
          )}
        </div>

        {/* ダイアログ風案内役ウィンドウ */}
        <div className="my-4 flex flex-col sm:flex-row items-center gap-4 bg-slate-950/80 border border-amber-300/40 rounded-2xl p-4">
          <img
            src={`/quest-assets/char-${charPose}.webp`}
            alt="旅宿クエスト案内役"
            className="w-20 h-20 rounded-xl object-cover border border-amber-300/50 shrink-0"
          />
          <div className="space-y-1 flex-1">
            <p className="text-[11px] font-black text-amber-300">案内人・宿仙人</p>
            <p className="text-sm md:text-base font-bold leading-relaxed text-white min-h-[3rem]">
              {typedText}
            </p>
          </div>
        </div>

        {/* ステップ別UI */}
        <div className="quest-window">
          {step === 0 && (
            <div className="text-center py-4 space-y-4">
              <p className="text-xs md:text-sm text-slate-200 max-w-xl mx-auto">
                3,300本以上の宿泊ガイドと全国47都道府県の宿データから、今の気分にぴったりの旅先を導き出します。
              </p>
              <button
                onClick={() => setStep(1)}
                className="quest-btn px-8 py-3.5 rounded-2xl bg-amber-400 hover:bg-amber-300 text-slate-950 font-black text-base transition"
              >
                ⚔️ 冒険を始める（Q1へ）
              </button>
            </div>
          )}

          {step === 1 && (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
              {COURSES.map((c) => (
                <button
                  key={c.key}
                  onClick={() => handleSelectCourse(c.key)}
                  className="quest-btn text-left p-4 rounded-2xl bg-white/10 hover:bg-white/20 border border-white/20 transition space-y-1"
                >
                  <div className="font-black text-sm text-amber-200">{c.label}</div>
                  <div className="text-xs text-slate-200">{c.desc}</div>
                </button>
              ))}
            </div>
          )}

          {step === 2 && selectedCourseObj && (
            <div className="space-y-3">
              {loadingCourse && <p className="text-xs text-amber-200">記事データを読み込み中...</p>}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {selectedCourseObj.themes.map((t) => (
                  <button
                    key={t.key}
                    onClick={() => handleSelectTheme(t.key)}
                    className="quest-btn text-left p-4 rounded-2xl bg-white/10 hover:bg-white/20 border border-white/20 transition space-y-1"
                  >
                    <div className="font-black text-sm text-emerald-200">{t.label}</div>
                    <div className="text-xs text-slate-200">{t.desc}</div>
                  </button>
                ))}
              </div>
            </div>
          )}

          {step === 3 && (
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5">
              {REGIONS.map((r) => (
                <button
                  key={r.name}
                  onClick={() => handleSelectRegion(r.name)}
                  className="quest-btn p-3.5 rounded-xl bg-white/10 hover:bg-white/20 border border-white/20 font-bold text-sm text-white transition"
                >
                  {r.name}
                </button>
              ))}
              <button
                onClick={() => handleSelectRegion("おまかせ")}
                className="quest-btn p-3.5 rounded-xl bg-amber-500/20 hover:bg-amber-500/30 border border-amber-300/40 font-black text-sm text-amber-200 transition"
              >
                🎲 おまかせ（全国）
              </button>
            </div>
          )}

          {step === 4 && (
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
              {(REGIONS.find((r) => r.name === region)?.prefs || []).map((p) => (
                <button
                  key={p.slug}
                  onClick={() => handleSelectPref(p.slug)}
                  className="quest-btn p-3 rounded-xl bg-white/10 hover:bg-white/20 border border-white/20 font-bold text-sm text-white transition"
                >
                  {p.name}
                </button>
              ))}
              <button
                onClick={() => handleSelectPref("all")}
                className="quest-btn p-3 rounded-xl bg-amber-500/20 hover:bg-amber-500/30 border border-amber-300/40 font-black text-sm text-amber-200 transition"
              >
                🎲 おまかせ
              </button>
            </div>
          )}

          {step === 5 && (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {BUDGETS.map((b) => (
                <button
                  key={b.key}
                  onClick={() => handleSelectBudget(b.gold)}
                  className="quest-btn text-left p-4 rounded-2xl bg-white/10 hover:bg-white/20 border border-white/20 transition space-y-1"
                >
                  <div className="font-black text-sm text-amber-300">{b.label}</div>
                  <div className="text-xs text-slate-200">{b.desc}</div>
                </button>
              ))}
            </div>
          )}

          {step === 6 && (
            <div className="space-y-6">
              {/* 称号スタンプ */}
              <div className="flex flex-col sm:flex-row items-center gap-4 bg-white/10 border border-amber-300/40 rounded-2xl p-4">
                <img
                  src="/quest-assets/emblem.webp"
                  alt="冒険の紋章"
                  loading="lazy"
                  className="w-16 h-16 object-contain quest-stamp"
                />
                <div className="space-y-1 text-center sm:text-left">
                  <span className="text-[11px] font-bold text-amber-300">獲得称号</span>
                  <h2 className="text-xl md:text-2xl font-black text-white">
                    「{selectedThemeObj?.title || "旅の達人"}」
                  </h2>
                  <p className="text-xs text-emerald-200">
                    おすすめエリア：{matchedResults.displayArea}（{selectedCourseObj?.label}）
                  </p>
                </div>
              </div>

              {/* ふるさと納税コース限定CTA */}
              {course === "furusato" && (
                <div className="p-4 rounded-2xl bg-emerald-900/70 border border-emerald-400/50 flex flex-col sm:flex-row items-center justify-between gap-3">
                  <p className="text-xs md:text-sm font-bold text-emerald-100">
                    🎁 宿泊クーポンで実質お得に！まずは控除上限額をチェックしましょう（PR）
                  </p>
                  <Link
                    href="/furusato/simulator/"
                    className="px-4 py-2 rounded-xl bg-amber-400 hover:bg-amber-300 text-slate-950 font-black text-xs shrink-0"
                  >
                    控除シミュレーターへ →
                  </Link>
                </div>
              )}

              {/* おすすめ記事 上位3件 */}
              <div className="space-y-2.5">
                <div className="flex items-center justify-between">
                  <h3 className="text-sm font-black text-amber-200">📜 あなたにおすすめの旅ガイド（上位3件）</h3>
                  <Link href={resultPageHref} className="text-xs text-emerald-300 underline font-bold">
                    もっと見る（結果ページへ） →
                  </Link>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                  {topArticles.map((art) => (
                    <Link
                      key={art.u}
                      href={art.u}
                      className="p-3.5 rounded-xl bg-slate-950/70 hover:bg-slate-900 border border-white/15 transition space-y-1.5 block"
                    >
                      <span className="text-[10px] font-bold text-amber-300">{art.pn}</span>
                      <div className="text-xs font-bold text-white line-clamp-2">{art.t}</div>
                      <p className="text-[11px] text-slate-300 line-clamp-2">{art.d}</p>
                    </Link>
                  ))}
                </div>
              </div>

              {/* 近い宿3件 */}
              {nearbyHotels.length > 0 && (
                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <h3 className="text-sm font-black text-amber-200">
                      🏨 {matchedResults.resolvedPrefName}の近い宿（PR）
                    </h3>
                    <span className="text-[10px] text-slate-300">※価格は目安・最新は楽天で確認</span>
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                    {nearbyHotels.map((h) => (
                      <a
                        key={h.name}
                        href={h.url}
                        target="_blank"
                        rel="sponsored noopener noreferrer"
                        className="p-3.5 rounded-xl bg-white text-slate-900 hover:bg-amber-50 transition space-y-1 block"
                      >
                        <div className="text-xs font-black line-clamp-2">{h.name} ↗（PR）</div>
                        <div className="text-xs font-bold text-emerald-700">目安：{h.price}</div>
                      </a>
                    ))}
                  </div>
                </div>
              )}

              {/* 結果カードCanvas & シェア */}
              <div className="space-y-3 pt-2 border-t border-white/15">
                <canvas
                  ref={canvasRef}
                  width={1200}
                  height={630}
                  className="w-full max-w-xl rounded-xl border border-amber-300/40 mx-auto block"
                />
                <div className="flex flex-wrap items-center justify-center gap-3">
                  {cardReady && (
                    <button
                      onClick={handleDownloadCard}
                      className="px-4 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-black"
                    >
                      💾 結果カードをPNG保存
                    </button>
                  )}
                  <button
                    onClick={handleShare}
                    className="px-4 py-2 rounded-xl bg-sky-600 hover:bg-sky-500 text-white text-xs font-black"
                  >
                    📤 結果をシェアする
                  </button>
                  <button
                    onClick={resetQuest}
                    className="px-4 py-2 rounded-xl bg-white/15 hover:bg-white/25 text-white text-xs font-black"
                  >
                    🔄 もう一度冒険する
                  </button>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* ガチャ機能 */}
      <div className="bg-white border border-slate-200 rounded-3xl p-6 text-center space-y-4 shadow-xs">
        <h2 className="text-lg font-black text-emerald-950">🎲 ランダムな旅を楽しむ（旅宿ガチャ）</h2>
        <p className="text-xs text-slate-600">
          3,300本以上の全記事から、運命の1記事をランダムで引き当てます。
        </p>
        <div className="flex justify-center">
          <button
            onClick={handleGacha}
            disabled={gachaSpinning}
            className={`px-6 py-3 rounded-2xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-black text-sm shadow-sm transition ${
              gachaSpinning ? "gacha-spin" : ""
            }`}
          >
            {gachaSpinning ? "🔮 抽選中..." : gachaResult ? "🔄 もう一度ガチャを引く" : "🎁 ガチャを引く！"}
          </button>
        </div>
        {gachaResult && !gachaSpinning && (
          <div className="quest-window max-w-lg mx-auto p-4 rounded-2xl bg-emerald-50 border border-emerald-200 space-y-2">
            <span className="text-[11px] font-black text-emerald-700">✨ 運命の旅先が見つかりました！</span>
            <Link href={gachaResult.u} className="block text-sm font-black text-emerald-950 underline">
              {gachaResult.t} →
            </Link>
          </div>
        )}
      </div>
    </div>
  );
}
