import json
import re

with open("scratch_r20_rakuten_evidence.json", "r", encoding="utf-8") as f:
    ev = json.load(f)

def make_table(hotels, title):
    rows = ""
    for h in hotels:
        price_str = f"¥{h['hotelMinCharge']:,}〜" if h.get("hotelMinCharge") else "プラン参照"
        rating_str = f"★{h['reviewAverage']} ({h['reviewCount']}件)" if h.get("reviewAverage") else "評価集計中"
        station_str = h.get("nearestStation") or "公式サイト確認"
        url = h.get("hotelInformationUrl") or "#"
        rows += f"""
        <tr style="border-bottom: 1px solid #e2e8f0;">
          <td style="padding: 10px 12px; font-weight: 700; color: #0f172a;"><a href="{url}" target="_blank" rel="sponsored noopener noreferrer" style="color: #0f766e; text-decoration: underline;">{h['hotelName']}</a></td>
          <td style="padding: 10px 12px; font-weight: 700; color: #b45309; white-space: nowrap;">{price_str}</td>
          <td style="padding: 10px 12px; color: #334155; white-space: nowrap;">{rating_str}</td>
          <td style="padding: 10px 12px; color: #475569;">{station_str}</td>
        </tr>"""
    return f"""
<div class="r20-api-table" style="margin: 24px 0; overflow-x: auto; border: 1px solid #cbd5e1; border-radius: 12px; background: #fff;">
  <div style="padding: 12px 16px; background: #f1f5f9; font-weight: 800; color: #0f172a; font-size: 15px; border-bottom: 1px solid #cbd5e1;">{title}（楽天トラベル最新実測データ）</div>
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

def get_unique_hotels(page_key):
    seen = set()
    res = []
    for req in ev.get(page_key, []):
        for h in req.get("hotels", []):
            if h["hotelNo"] not in seen:
                seen.add(h["hotelNo"])
                res.append(h)
    return res

configs = {
    "5506": {
        "h2_1": "神戸北野ホテルとホテルオークラ神戸の比較",
        "p_1": "異国情緒あふれる北野異人館街に佇み「世界一の朝食」で知られるオーベルジュ「神戸北野ホテル」と、メリケンパークのシンボルとして神戸港の夜景を望む「ホテルオークラ神戸」を比較しました。食の感動を重視するか、ベイエリアの開放感を重視するかで選ばれています。",
        "table_title": "神戸エリアの代表ホテル最新比較",
        "h2_2": "JR三ノ宮駅・新神戸駅からの坂道とアクセス対策",
        "p_2": "神戸北野ホテルがある北野エリアは、JR三ノ宮駅・阪急神戸三宮駅から北へ徒歩約15分ほどの上り坂が続きます。キャリーケースを持っての移動や雨天時は、三宮駅または新幹線の新神戸駅からタクシー（ワンメーター圏内）を利用すると快適に到着できます。"
    },
    "autumn-kyushu-brand-beef-guide": {
        "h2_1": "嬉野温泉 大正屋・黒川温泉のブランド牛宿比較",
        "p_1": "九州のブランド和牛（佐賀牛・豊後牛・あか牛）と名湯を同時に味わう旅では、とろける湯豆腐と佐賀牛会席が人気の「嬉野温泉 大正屋（佐賀県）」や、里山の湯めぐりと地産地消会席が魅力の「黒川温泉（熊本県）」が定番です。",
        "table_title": "九州エリアの美食・温泉宿最新比較",
        "h2_2": "九州内エリア別の車なし移動と温泉街の夕食時間",
        "p_2": "嬉野温泉へは西九州新幹線「嬉野温泉駅」からアクセスでき、黒川温泉へは博多・熊本からの高速バス「九州横断バス」が便利です。温泉街の飲食店は夕方以降閉まる店が多いため、ブランド牛付きの2食付きプランを予約しておくのが鉄則です。"
    },
    "arima-onsen-luxury-guide": {
        "h2_1": "有馬グランドホテル・兵衛向陽閣の最新料金比較",
        "p_1": "日本三古湯・有馬温泉でワンランク上の滞在を叶えるなら、高台から六甲の山並みを望む展望大浴苑が名物の「有馬グランドホテル」と、3つの大浴場で湯めぐりができる老舗「兵衛向陽閣」が二大巨頭です。最新料金と口コミ評価を比較しました。",
        "table_title": "有馬温泉の高級旅館最新比較",
        "h2_2": "神戸電鉄 有馬温泉駅からの送迎と坂道対策",
        "p_2": "有馬温泉街は全体的に高低差が大きく急な坂道が多いため、神戸電鉄「有馬温泉駅」または高速バス停に到着したら、ホテルの無料送迎バス（駅到着時の電話連絡等）を利用するのが最も楽です。金泉はタオルが茶褐色に染まるため宿の貸出タオルを使いましょう。"
    },
    "tour-ishikawa-2": {
        "h2_1": "加賀温泉郷 山代温泉・片山津温泉の最新比較",
        "p_1": "石川県の加賀温泉郷を巡るなら、総湯・古総湯を中心に九谷焼の文化が息づく「山代温泉」と、柴山潟の湖畔に開け白山連峰を望む「片山津温泉」の比較がおすすめです。それぞれの代表宿の料金と評価をまとめました。",
        "table_title": "加賀温泉郷（山代・片山津）の宿泊施設比較",
        "h2_2": "北陸新幹線 加賀温泉駅からの周遊バス・送迎利用",
        "p_2": "北陸新幹線「加賀温泉駅」が開業したことで、東京・金沢方面からの移動が大幅に短縮されました。各温泉地へは加賀周遊バス「キャン・バス」や宿泊施設の無料送迎バス（要事前予約）が運行しているため、車なしでも快適に巡れます。"
    },
    "autumn-kanto-chichibu-soba-guide": {
        "h2_1": "秩父七湯 新木鉱泉旅館と秩父温泉宿の比較",
        "p_1": "埼玉県秩父エリアで手打ちそばと名湯を味わうなら、美肌の湯として知られる秩父七湯のひとつ「新木鉱泉旅館」をはじめ、荒川沿いや温泉街に点在する秩父温泉の宿が人気です。最新の楽天トラベル実測データを比較しました。",
        "table_title": "秩父温泉エリアの宿泊施設比較",
        "h2_2": "西武秩父駅からのそば店巡りと送迎利用のコツ",
        "p_2": "西武鉄道の特急ラビューで西武秩父駅へ到着したら、まずは駅周辺のそば店で名物のくるみ汁そばを味わい、その後宿の送迎または路線バスで温泉へ向かうのが効率的です。人気そば店は昼過ぎに売り切れることもあるため早めの来店がおすすめです。"
    }
}

report = []
for slug, cfg in configs.items():
    fpath = f"src/data/posts/{slug}.json"
    with open(fpath, "r", encoding="utf-8") as f:
        data = json.load(f)
    if "r20-proper-noun-section" in data.get("review", ""):
        print(f"Skipping {slug}")
        continue
    hotels = get_unique_hotels(slug)
    table_html = make_table(hotels, cfg["table_title"])
    added_html = f"""
<div class="r20-proper-noun-section" style="margin-top: 36px; padding-top: 24px; border-top: 2px solid #e2e8f0;">
  <h2>{cfg['h2_1']}</h2>
  <p>{cfg['p_1']}</p>
  {table_html}
  <h2>{cfg['h2_2']}</h2>
  <p>{cfg['p_2']}</p>
</div>"""
    data["review"] = data.get("review", "") + added_html
    with open(fpath, "w", encoding="utf-8") as f:
        json.dump(data, f, ensure_ascii=False, indent=2)
    plain_len = len(re.sub(r"<[^>]+>", "", added_html).strip())
    report.append((slug, cfg["h2_1"], cfg["h2_2"], plain_len, len(hotels)))
    print(f"Updated {slug}: +{plain_len} chars, {len(hotels)} hotels")

with open("scratch_r20_posts_report.json", "w", encoding="utf-8") as f:
    json.dump(report, f, ensure_ascii=False, indent=2)
