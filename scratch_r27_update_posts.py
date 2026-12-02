import json
import re

with open("scratch_r27_rakuten_evidence.json", "r", encoding="utf-8") as f:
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
<div class="r27-api-table" style="margin: 24px 0; overflow-x: auto; border: 1px solid #cbd5e1; border-radius: 12px; background: #fff;">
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
    "autumn-tokai-shizuhama-maguro-guide": {
        "h2_1": "焼津温泉・静岡駅周辺ホテルの最新料金比較",
        "p_1": "静岡県焼津・静岡エリアで駿河湾の本マグロや南マグロを味わうなら、黒潮温泉が湧く「焼津温泉」の宿や、新幹線直結で焼津さかなセンターへも動きやすい「静岡駅周辺ホテル」が便利です。",
        "table_title": "静岡県（焼津・静岡駅）の宿泊施設比較",
        "h2_2": "JR焼津駅からの焼津さかなセンターアクセス",
        "p_2": "JR東海道線「焼津駅」から焼津さかなセンターまでは路線バスで約10分です。市場の多くは17時頃に閉まるため、チェックイン前や翌日の午前中に訪れるのがおすすめです。"
    },
    "chiba-famous-boso-seafood-sake-hotels-guide": {
        "h2_1": "鴨川館・鴨川グランドホテルの最新料金比較",
        "p_1": "千葉県南房総で伊勢海老・鮑・地酒を堪能するなら、温泉ぷーろが人気の「鴨川館」と、全室オーシャンビューの「鴨川グランドホテル」が二大リゾートとして定番です。",
        "table_title": "南房総・鴨川温泉の代表宿比較",
        "h2_2": "JR安房鴨川駅からの送迎とアクアライン渋滞",
        "p_2": "週末のアクアラインは混雑しやすいため、東京駅からのJR特急わかしお（安房鴨川駅下車）や高速バスを利用すると時間が読みやすく、駅からの無料送迎も利用できます。"
    },
    "ligare-kasugano-nara-park-todaiji-guide": {
        "h2_1": "奈良ホテル・リブマックス奈良駅前の最新比較",
        "p_1": "奈良県奈良市で奈良公園・東大寺を散策するなら、明治42年創業のクラシックホテル「奈良ホテル」と、JR奈良駅至近で機能的に泊まれる「ホテルリブマックス奈良駅前」を比較して選べます。",
        "table_title": "奈良市内の宿泊施設最新比較",
        "h2_2": "近鉄奈良駅・JR奈良駅からの早朝参拝ルート",
        "p_2": "東大寺や春日大社は日中大変混雑するため、近鉄奈良駅または奈良公園周辺に宿泊して朝の7時〜8時台に散策を始めると、静かな境内で鹿と触れ合いながら参拝できます。"
    },
    "tsuwano-iwamiginzan-historic-inn-hotels-guide": {
        "h2_1": "津和野温泉・玉造温泉 皆美の最新料金比較",
        "p_1": "島根県で山陰の小京都・津和野や石見銀山の歴史散策を楽しむなら、津和野エリアの温泉宿や、県内屈指の名湯「玉造温泉 佳翠苑 皆美」などを組み合わせた周遊旅が人気です。",
        "table_title": "島根県（津和野・玉造温泉）の施設比較",
        "h2_2": "JR山口線 津和野駅からのSLやまぐち号と移動",
        "p_2": "津和野は島根県西端に位置するため、新山口駅からJR山口線（特急スーパーおき等）で向かうのが便利です。駅周辺は徒歩で回れるコンパクトな城下町です。"
    },
    "mie-famous-matsusaka-beef-ise-sake-hotels-guide": {
        "h2_1": "伊勢外宮参道 伊勢神泉・鳥羽国際ホテル比較",
        "p_1": "三重県で松阪牛と伊勢志摩の海鮮・地酒を味わうなら、JR・近鉄伊勢市駅目の前の「伊勢外宮参道 伊勢神泉」と、鳥羽湾を一望する「鳥羽国際ホテル」が代表格です。",
        "table_title": "三重県（伊勢・鳥羽）の代表宿比較",
        "h2_2": "伊勢市駅からの外宮・内宮参拝順序のコツ",
        "p_2": "伊勢神宮は外宮から内宮の順に参拝するのが習わしです。伊勢神泉に宿泊すれば早朝に徒歩で外宮を参拝し、そのままバスで内宮・おかげ横丁へ向かえます。"
    },
    "saga-famous-sagagyu-squid-sake-hotels-guide": {
        "h2_1": "嬉野温泉 大正屋・唐津温泉エリアの最新比較",
        "p_1": "佐賀県で佐賀牛と「呼子のイカ」の活き造り、銘酒を堪能するなら、日本三大美肌の湯「嬉野温泉 大正屋」と、呼子に近く玄界灘を望む「唐津温泉」の宿が定番です。",
        "table_title": "佐賀県（嬉野・唐津）の宿泊施設比較",
        "h2_2": "西九州新幹線 嬉野温泉駅・JR唐津駅からの移動",
        "p_2": "呼子のイカは悪天候で入荷しない日もあるため、宿泊プランで確約されているか事前確認が安心です。嬉野温泉へは西九州新幹線で博多から約60分で到着します。"
    },
    "autumn-kansai-shirahama-kue-guide": {
        "h2_1": "白浜温泉 むさし・南紀白浜マリオットの比較",
        "p_1": "和歌山県南紀白浜で幻の高級魚「クエ」の鍋料理を味わうなら、白良浜目の前の老舗「紀州・白浜温泉 むさし」と、太平洋を望む「南紀白浜マリオットホテル」が人気です。",
        "table_title": "南紀白浜温泉の代表宿比較",
        "h2_2": "JR白浜駅からの特急くろしおとクエプラン予約",
        "p_2": "新大阪駅からJR特急くろしおで白浜駅まで約2時間20分です。天然クエ料理は仕入れの都合で直前予約が難しいため、早めのプラン確保がおすすめです。"
    },
    "hakodate-famous-things-gourmet-hotels-guide": {
        "h2_1": "ラビスタ函館ベイ・函館国際ホテルの最新比較",
        "p_1": "北海道函館市で「日本一の朝食」とも評される海鮮丼や函館塩ラーメン、100万ドルの夜景を楽しむなら、「ラビスタ函館ベイ」と「函館国際ホテル」が二大定番です。",
        "table_title": "函館ベイエリアの代表ホテル比較",
        "h2_2": "JR函館駅からの函館山ロープウェイと冬防寒",
        "p_2": "函館山山頂は風が非常に強く体感温度が下がるため、秋〜冬は防寒具が必須です。金森赤レンガ倉庫や函館朝市へはベイエリアのホテルから徒歩で巡れます。"
    },
    "autumn-kyushu-yufuin-bungogyu-hanare-guide": {
        "h2_1": "ゆふいん花由と由布院温泉エリアの最新比較",
        "p_1": "大分県由布院で豊後牛と離れ客室のプライベート空間を満喫するなら、由布岳を望む「ゆふいん花由」をはじめとする由布院温泉の宿が憧れの滞在先です。",
        "table_title": "由布院温泉エリアの宿泊施設比較",
        "h2_2": "JR由布院駅からの特急ゆふいんの森予約注意",
        "p_2": "博多駅から直通するJR特急「ゆふいんの森」は全席指定で人気が高いため、1ヶ月前の発売と同時に押さえるか、高速バス「ゆふいん号」の併用を検討しましょう。"
    },
    "candeo-hotels-omiya-sky-spa-guide": {
        "h2_1": "パレスホテル大宮と大宮駅周辺ホテルの比較",
        "p_1": "埼玉県さいたま市の大宮駅周辺でスカイスパや上質な滞在を楽しむなら、JR大宮駅西口直結で利便性抜群の「パレスホテル大宮」をはじめとする駅近ホテルが拠点に最適です。",
        "table_title": "大宮駅周辺の宿泊施設最新データ",
        "h2_2": "JR大宮駅からのさいたまスーパーアリーナ移動",
        "p_2": "大宮駅は東北・上越・北陸新幹線のハブ駅であり、さいたま新都心駅（スーパーアリーナ）へもJRでわずか1駅（約2分）のため、イベント遠征の拠点としても非常に便利です。"
    },
    "zao-ginzan-akyu-matsushima-naruko-tohoku-onsen-guide": {
        "h2_1": "秋保温泉 佐勘・銀山温泉エリアの最新比較",
        "p_1": "東北を代表する名湯を巡るなら、仙台から近い「秋保温泉 伝承千年の宿 佐勘（宮城県）」と、大正ロマンの木造旅館が並ぶ「銀山温泉（山形県）」の比較が定番です。",
        "table_title": "東北（宮城・山形）の名湯宿比較",
        "h2_2": "JR仙台駅・大石田駅からの冬期バス移動",
        "p_2": "仙台駅から秋保温泉へは路線バスや無料送迎で約30〜50分、山形新幹線の大石田駅から銀山温泉へは路線バスで約40分です。冬場は公共交通機関の利用が安全です。"
    },
    "ishikawa-famous-nodoguro-notogyu-sake-hotels-guide": {
        "h2_1": "金沢東急ホテル・山代温泉エリアの最新比較",
        "p_1": "石川県でのどぐろや能登牛、加賀の地酒を味わうなら、香林坊の中心にある「金沢東急ホテル」と、開湯1300年の名湯「加賀温泉郷 山代温泉」の宿が人気です。",
        "table_title": "石川県（金沢・山代温泉）の宿泊施設比較",
        "h2_2": "北陸新幹線 金沢駅・加賀温泉駅の使い分け",
        "p_2": "金沢市内の近江町市場や兼六園を巡るなら金沢駅、温泉とカニ・のどぐろ会席をゆっくり楽しむなら加賀温泉駅を利用すると移動の無駄がありません。"
    },
    "autumn-hokuriku-kanazawa-sweet-shrimp-guide": {
        "h2_1": "金沢東急ホテル・ホテル日航金沢の最新比較",
        "p_1": "石川県金沢市で甘エビや香箱ガニなど北陸の秋の幸を満喫するなら、兼六園・片町に近い「金沢東急ホテル」と、JR金沢駅東口直結の「ホテル日航金沢」が定番です。",
        "table_title": "金沢市内の代表ホテル比較",
        "h2_2": "JR金沢駅からの近江町市場・周遊バス利用",
        "p_2": "金沢駅からは城下まち金沢周遊バスが約15分間隔で運行しており、近江町市場・ひがし茶屋街・兼六園を効率よく巡れます。"
    },
    "okayama-famous-peach-muscat-sake-hotels-guide": {
        "h2_1": "倉敷アイビースクエア・グランヴィア岡山比較",
        "p_1": "岡山県で白桃・シャインマスカット・地酒を楽しむなら、倉敷美観地区内の「倉敷アイビースクエア」と、JR岡山駅直結の「ホテルグランヴィア岡山」が拠点に最適です。",
        "table_title": "岡山県（倉敷・岡山駅）の代表ホテル比較",
        "h2_2": "JR岡山駅・倉敷駅からの美観地区徒歩移動",
        "p_2": "JR岡山駅から倉敷駅へは山陽本線で約17分、倉敷駅南口から美観地区までは徒歩約15分です。岡山駅直結のホテルに荷物を預けて身軽に観光できます。"
    },
    "kumamoto-famous-basashi-akaushi-sake-hotels-guide": {
        "h2_1": "熊本ホテルキャッスル・黒川温泉の最新比較",
        "p_1": "熊本県で馬刺しやあか牛、球磨焼酎を堪能するなら、熊本城目の前の「熊本ホテルキャッスル」と、入湯手形で湯めぐりができる「黒川温泉」の宿が人気です。",
        "table_title": "熊本県（熊本市・黒川温泉）の施設比較",
        "h2_2": "熊本駅からの路面電車と黒川温泉バス移動",
        "p_2": "熊本市内の下通・上通アーケードへは熊本駅から市電で約15分です。黒川温泉へは熊本駅・阿蘇くまもと空港から九州横断バス（予約制）が運行しています。"
    }
}

report = []
for slug, cfg in configs.items():
    fpath = f"src/data/posts/{slug}.json"
    with open(fpath, "r", encoding="utf-8") as f:
        data = json.load(f)
    if "r27-proper-noun-section" in data.get("review", ""):
        print(f"Skipping {slug}")
        continue
    hotels = get_unique_hotels(slug)
    table_html = make_table(hotels, cfg["table_title"])
    added_html = f"""
<div class="r27-proper-noun-section" style="margin-top: 36px; padding-top: 24px; border-top: 2px solid #e2e8f0;">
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
    report.append((slug, cfg["h2_1"], cfg["h2_2"], plain_len, [h["hotelName"] for h in hotels]))
    print(f"Updated {slug}: +{plain_len} chars, {len(hotels)} hotels")

with open("scratch_r27_posts_report.json", "w", encoding="utf-8") as f:
    json.dump(report, f, ensure_ascii=False, indent=2)
