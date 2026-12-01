import json, re

with open("scratch_r17_rakuten_evidence.json", "r", encoding="utf-8") as f:
    ev = json.load(f)

def get_hotels(key):
    seen = set()
    res = []
    for req in ev.get(key, []):
        for h in req.get("hotels", []):
            if h["hotelNo"] not in seen:
                seen.add(h["hotelNo"])
                res.append({
                    "hotelNo": h["hotelNo"],
                    "hotelName": h["hotelName"],
                    "hotelMinCharge": h.get("hotelMinCharge"),
                    "reviewAverage": h.get("reviewAverage"),
                    "reviewCount": h.get("reviewCount"),
                    "nearestStation": h.get("nearestStation", ""),
                    "url": h.get("hotelInformationUrl", "")
                })
    return res

new_prefs = {
    "yamaguchi": {
        "h2_1": "湯田温泉 西の雅常盤・長門湯本温泉の最新比較",
        "intro": "山口県の温泉旅では、JR新山口駅から近く女将劇場でも知られる「湯田温泉 西の雅常盤」と、音信川沿いのそぞろ歩きが人気の「長門湯本温泉」が二大拠点です。アクセス利便性と温泉街の風情を実測データで比較しました。",
        "h2_2": "新山口駅からの車なし移動と萩・長門のバス便",
        "qa": "山口県は観光スポット（角島大橋・元乃隅神社・秋吉台・萩）が広範囲に点在しています。車なしで効率よく巡る場合は、新山口駅または湯田温泉を拠点に、防長バスやJR山陰本線・美祢線の接続時刻を事前に確認し、長門湯本温泉で1泊するルートが無理なく楽しめます。",
        "hotels": get_hotels("prefectures-yamaguchi")
    },
    "tottori": {
        "h2_1": "皆生温泉 華水亭・三朝温泉 斉木別館の比較",
        "intro": "鳥取県の代表的な温泉地として、日本海を望む米子市の「皆生温泉 華水亭」と、世界屈指のラドン泉を誇る「三朝温泉 斉木別館」があります。海沿いのリゾート感と山あいの名湯湯治の料金帯・評価を比較できます。",
        "h2_2": "米子駅・倉吉駅からの鳥取砂丘アクセス注意点",
        "qa": "鳥取砂丘（鳥取駅周辺）と皆生温泉（米子駅）・三朝温泉（倉吉駅）は東西に約50〜90km離れています。JR山陰本線の特急（スーパーまつかぜ等）は1〜2時間に1本程度のため、乗り遅れると待ち時間が長くなります。鉄道の時刻表に合わせて宿の送迎を予約しておくことが重要です。",
        "hotels": get_hotels("prefectures-tottori")
    },
    "wakayama": {
        "h2_1": "南紀白浜・勝浦温泉の代表宿と最新料金データ",
        "intro": "和歌山県の海沿い温泉リゾートでは、パンダで知られる白浜エリアや、マグロと大洞窟風呂が名物の「南紀勝浦温泉（紀伊勝浦駅）」が高い人気を集めています。楽天トラベルの最新実測データから勝浦エリアの代表宿を整理しました。",
        "h2_2": "JR白浜駅・紀伊勝浦駅への特急くろしお利用のコツ",
        "qa": "新大阪・天王寺方面からJR特急くろしおで南紀エリアへ向かう場合、白浜駅まで約2時間20分、紀伊勝浦駅までは約3時間40分かかります。車内販売がない区間もあるため、乗車前に飲み物や軽食を用意し、海側の座席（A席側）を指定すると車窓の太平洋を満喫できます。",
        "hotels": get_hotels("prefectures-wakayama")
    },
    "kagoshima": {
        "h2_1": "城山ホテル鹿児島・霧島観光ホテルの最新比較",
        "intro": "鹿児島県では、桜島を一望する高台に建つ「城山ホテル鹿児島（鹿児島中央駅）」と、霧島連山の自然の中で硫黄泉が楽しめる「霧島観光ホテル（霧島神宮駅）」が代表格です。市街地グルメ拠点と温泉リゾート拠点の比較に最適です。",
        "h2_2": "鹿児島中央駅・鹿児島空港からの離島・温泉移動",
        "qa": "桜島へは鹿児島本港から桜島フェリーが24時間運航（約15分）しており、車なしでも気軽に渡れます。一方、霧島温泉郷や指宿方面はバス・JRの本数が限られるため、空港連絡バスと宿の送迎時間を確認してからスケジュールを組むと安心です。",
        "hotels": get_hotels("prefectures-kagoshima")
    }
}

with open("src/data/prefectureProperNounGuides.ts", "r", encoding="utf-8") as f:
    content = f.read()

# Extract existing JSON object
m = re.search(r"export const PREFECTURE_PROPER_NOUN_GUIDES: Record<string, PrefProperNounGuide> = (\{.*\});", content, re.DOTALL)
existing = json.loads(m.group(1))
existing.update(new_prefs)

new_ts = content[:m.start(1)] + json.dumps(existing, ensure_ascii=False, indent=2) + ";\n"
with open("src/data/prefectureProperNounGuides.ts", "w", encoding="utf-8") as f:
    f.write(new_ts)

print("Updated src/data/prefectureProperNounGuides.ts with 4 new prefectures. Total:", list(existing.keys()))
