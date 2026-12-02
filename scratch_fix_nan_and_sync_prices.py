import glob, re, json, os

# 1. 全コンポーネントの ¥{Number(...).toLocaleString()}〜 を安全な表現に置換
target_files = [
    "src/app/components/QuickConclusionBox.tsx",
    "src/app/components/AreaTopicClusterCard.tsx",
    "src/app/components/HubRelatedPosts.tsx",
    "src/app/components/HotelBlogReviewSection.tsx",
    "src/app/components/PostListClient.tsx",
    "src/app/posts/[id]/page.tsx",
    "src/app/prefectures/[pref]/page.tsx",
    "src/app/prefectures/[pref]/[city]/page.tsx",
]

for fp in target_files:
    if not os.path.exists(fp):
        continue
    with open(fp, "r", encoding="utf-8") as f:
        c = f.read()
    orig = c
    # Replace Number(x).toLocaleString() patterns safely
    c = re.sub(
        r'¥\{Number\(([^)]+)\)\.toLocaleString\(\)\}〜',
        r'{Number.isFinite(Number(\1)) && Number(\1) > 0 ? `¥${Number(\1).toLocaleString()}〜` : "料金は要確認"}',
        c
    )
    c = re.sub(
        r'`¥\$\{Number\(([^)]+)\)\.toLocaleString\(\)\}〜`',
        r'(Number.isFinite(Number(\1)) && Number(\1) > 0 ? `¥${Number(\1).toLocaleString()}〜` : "料金は要確認")',
        c
    )
    if c != orig:
        with open(fp, "w", encoding="utf-8") as f:
            f.write(c)
        print("Fixed NaN guard in:", fp)

# 2. 楽天API証跡から、記事JSONの主施設と一致するものの price / rating を最新値に同期
ev_files = glob.glob("scratch_r*_rakuten_evidence.json")
latest_hotels = {}
for ef in sorted(ev_files):
    try:
        with open(ef, "r", encoding="utf-8") as f:
            data = json.load(f)
        if isinstance(data, dict):
            for k, reqs in data.items():
                if isinstance(reqs, list):
                    for r in reqs:
                        for h in r.get("hotels", []):
                            latest_hotels[h["hotelName"]] = h
        elif isinstance(data, list):
            for r in data:
                for h in r.get("hotels", []):
                    latest_hotels[h["hotelName"]] = h
    except Exception:
        pass

synced = 0
for pf in glob.glob("src/data/posts/*.json"):
    with open(pf, "r", encoding="utf-8") as f:
        d = json.load(f)
    hname = d.get("hotel_name", "")
    if hname in latest_hotels:
        lh = latest_hotels[hname]
        changed = False
        if lh.get("hotelMinCharge") and d.get("price") != lh["hotelMinCharge"]:
            d["price"] = lh["hotelMinCharge"]
            changed = True
        if lh.get("reviewAverage") and d.get("rating") != lh["reviewAverage"]:
            d["rating"] = lh["reviewAverage"]
            changed = True
        if changed:
            with open(pf, "w", encoding="utf-8") as f:
                json.dump(d, f, ensure_ascii=False, indent=2)
            synced += 1

print(f"Synced {synced} post JSONs with latest Rakuten API price/rating.")
