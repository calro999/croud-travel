import json, re

with open("scratch_r24_rakuten_evidence.json", "r", encoding="utf-8") as f:
    ev = json.load(f)

seen = set()
hotels = []
for r in ev["aso-uchinomaki-onsen-caldera-view-hotels-guide"]:
    for h in r.get("hotels", []):
        if h["hotelNo"] not in seen:
            seen.add(h["hotelNo"])
            hotels.append(h)

rows = ""
for h in hotels:
    price_str = f"¥{h['hotelMinCharge']:,}〜" if h.get("hotelMinCharge") else "プラン参照"
    rating_str = f"★{h['reviewAverage']} ({h['reviewCount']}件)" if h.get("reviewAverage") else "評価集計中"
    station_str = h.get("nearestStation") or "JR阿蘇駅・内牧駅"
    url = h.get("hotelInformationUrl") or "#"
    rows += f"""
    <tr style="border-bottom: 1px solid #e2e8f0;">
      <td style="padding: 10px 12px; font-weight: 700; color: #0f172a;"><a href="{url}" target="_blank" rel="sponsored noopener noreferrer" style="color: #0f766e; text-decoration: underline;">{h['hotelName']}</a></td>
      <td style="padding: 10px 12px; font-weight: 700; color: #b45309; white-space: nowrap;">{price_str}</td>
      <td style="padding: 10px 12px; color: #334155; white-space: nowrap;">{rating_str}</td>
      <td style="padding: 10px 12px; color: #475569;">{station_str}</td>
    </tr>"""

table_html = f"""
<div class="r24-api-table" style="margin: 24px 0; overflow-x: auto; border: 1px solid #cbd5e1; border-radius: 12px; background: #fff;">
  <div style="padding: 12px 16px; background: #f1f5f9; font-weight: 800; color: #0f172a; font-size: 15px; border-bottom: 1px solid #cbd5e1;">阿蘇内牧温泉エリアの宿泊施設比較（楽天トラベル最新実測データ）</div>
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
<div class="r24-proper-noun-section" style="margin-top: 36px; padding-top: 24px; border-top: 2px solid #e2e8f0;">
  <h2>阿蘇内牧温泉 阿蘇プラザホテルと周辺宿の比較</h2>
  <p>熊本県阿蘇市のカルデラ内に湧く「阿蘇内牧温泉」は、阿蘇五岳（涅槃像）を正面に望む絶景の湯処です。展望露天風呂が人気の「阿蘇プラザホテル」をはじめ、内牧温泉街に点在する名宿の最新料金と口コミ評価を比較しました。</p>
  {table_html}
  <h2>JR阿蘇駅・熊本空港からのアクセスと冬期対策</h2>
  <p>JR豊肥本線「阿蘇駅」から内牧温泉までは路線バスまたはタクシーで約10〜15分、阿蘇くまもと空港からは車で約45分です。冬場は阿蘇外輪山やミルクロード周辺で積雪・路面凍結が発生するため、公共交通機関＋宿の送迎利用が安心です。</p>
</div>"""

fpath = "src/data/posts/aso-uchinomaki-onsen-caldera-view-hotels-guide.json"
with open(fpath, "r", encoding="utf-8") as f:
    data = json.load(f)

if "r24-proper-noun-section" not in data.get("review", ""):
    data["review"] = data.get("review", "") + added_html
    with open(fpath, "w", encoding="utf-8") as f:
        json.dump(data, f, ensure_ascii=False, indent=2)

plain_len = len(re.sub(r"<[^>]+>", "", added_html).strip())
print(f"Updated aso-uchinomaki: +{plain_len} chars, {len(hotels)} hotels:", [h["hotelName"] for h in hotels])
