import json, re

with open("scratch_r21b_rakuten_evidence.json", "r", encoding="utf-8") as f:
    reqs = json.load(f)

seen = set()
hotels = []
for r in reqs:
    for h in r.get("hotels", []):
        if h["hotelNo"] not in seen:
            seen.add(h["hotelNo"])
            hotels.append(h)
        if len(hotels) >= 5:
            break
    if len(hotels) >= 5:
        break

rows = ""
for h in hotels:
    price_str = f"¥{h['hotelMinCharge']:,}〜" if h.get("hotelMinCharge") else "プラン参照"
    rating_str = f"★{h['reviewAverage']} ({h['reviewCount']}件)" if h.get("reviewAverage") else "評価集計中"
    station_str = h.get("nearestStation") or "宮古駅周辺"
    url = h.get("hotelInformationUrl") or "#"
    rows += f"""
    <tr style="border-bottom: 1px solid #e2e8f0;">
      <td style="padding: 10px 12px; font-weight: 700; color: #0f172a;"><a href="{url}" target="_blank" rel="sponsored noopener noreferrer" style="color: #0f766e; text-decoration: underline;">{h['hotelName']}</a></td>
      <td style="padding: 10px 12px; font-weight: 700; color: #b45309; white-space: nowrap;">{price_str}</td>
      <td style="padding: 10px 12px; color: #334155; white-space: nowrap;">{rating_str}</td>
      <td style="padding: 10px 12px; color: #475569;">{station_str}</td>
    </tr>"""

table_html = f"""
<div class="r21b-api-table" style="margin: 24px 0; overflow-x: auto; border: 1px solid #cbd5e1; border-radius: 12px; background: #fff;">
  <div style="padding: 12px 16px; background: #f1f5f9; font-weight: 800; color: #0f172a; font-size: 15px; border-bottom: 1px solid #cbd5e1;">宮古市・浄土ヶ浜周辺の宿泊施設比較（楽天トラベル最新実測データ）</div>
  <table style="width: 100%; border-collapse: collapse; font-size: 13px; text-align: left;">
    <thead>
      <tr style="background: #f8fafc; border-bottom: 2px solid #cbd5e1; color: #334155;">
        <th style="padding: 10px 12px;">宿泊施設名</th>
        <th style="padding: 10px 12px;">最安料金目安</th>
        <th style="padding: 10px 12px;">口コミ評価・件数</th>
        <th style="padding: 10px 12px;">最寄り駅</th>
      </tr>
    </thead>
    <tbody>{rows}
    </tbody>
  </table>
</div>"""

added_html = f"""
<div class="r21b-proper-noun-section" style="margin-top: 36px; padding-top: 24px; border-top: 2px solid #e2e8f0;">
  <h2>宮古駅前ホテルと浄土ヶ浜リゾート宿の比較</h2>
  <p>岩手県宮古市で秋鮭・いくらグルメと三陸観光を楽しむ場合、浄土ヶ浜の絶景と海鮮バイキングを満喫できる「浄土ヶ浜パークホテル」などのリゾート型と、JR宮古駅周辺で飲食店街（宮古市魚菜市場など）へのアクセスに優れたビジネス・シティホテル型の2パターンから選べます。</p>
  {table_html}
  <h2>宮古市魚菜市場での朝食・海鮮丼と宿の選び方</h2>
  <p>宮古駅周辺のホテルに素泊まり・朝食なしで宿泊する場合は、早朝から営業している「宮古市魚菜市場」で旬の秋鮭や海鮮丼を味わうプランが人気です。一方、浄土ヶ浜周辺に宿泊して夕食・朝食ともに宿でゆっくり味わう場合は、2食付きプランを予約しておくと移動の手間がありません。</p>
</div>"""

fpath = "src/data/posts/autumn-tohoku-iwate-salmon-gourmet-guide.json"
with open(fpath, "r", encoding="utf-8") as f:
    data = json.load(f)

if "r21b-proper-noun-section" not in data.get("review", ""):
    data["review"] = data.get("review", "") + added_html
    with open(fpath, "w", encoding="utf-8") as f:
        json.dump(data, f, ensure_ascii=False, indent=2)

plain_len = len(re.sub(r"<[^>]+>", "", added_html).strip())
print(f"Updated iwate-salmon: +{plain_len} chars, {len(hotels)} hotels:", [h["hotelName"] for h in hotels])
