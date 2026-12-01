import json
import re

with open("scratch_r17_rakuten_evidence.json", "r", encoding="utf-8") as f:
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
<div class="r17-api-table" style="margin: 24px 0; overflow-x: auto; border: 1px solid #cbd5e1; border-radius: 12px; background: #fff;">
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
    "39515": {
        "h2_1": "大仁ホテルと修善寺温泉エリアの最新料金比較",
        "p_1": "伊豆半島の中央・伊豆の国市に位置する「大仁温泉 大仁ホテル」は、客室や露天風呂から富士山を望む眺望と、伊東園ホテルズならではのバイキング・飲み放題プランで人気です。近隣の修善寺温泉エリアの宿と比較すると、料金帯の手頃さと駅からのアクセスバランスが際立っています。",
        "table_title": "大仁温泉・修善寺温泉の宿泊施設比較",
        "h2_2": "伊豆箱根鉄道・大仁駅からの送迎と車なし移動",
        "p_2": "JR三島駅から伊豆箱根鉄道駿豆線に乗り換え、大仁駅で下車して向かう場合、大仁ホテルは高台に位置するため徒歩だと上り坂になります。駅からの無料送迎バス（事前予約制または定時運行）のダイヤを確認しておくか、タクシーを併用すると荷物があっても負担なく到着できます。"
    },
    "famous-spots-and-souvenirs-japan-prefecture-guide": {
        "h2_1": "草津温泉ホテル櫻井・道後温泉の代表宿比較",
        "p_1": "日本全国の主要温泉地・観光名所を巡る際、湯畑から徒歩圏内で毎晩の湯もみショーも楽しめる「草津温泉 ホテル櫻井（群馬県）」や、日本三古湯のひとつ道後温泉本館周辺の旅館（愛媛県）は、地域を代表する拠点宿として高い人気を誇ります。",
        "table_title": "全国主要温泉地の代表宿泊施設比較",
        "h2_2": "人気温泉地の週末混雑と事前予約のチェックポイント",
        "p_2": "草津温泉や道後温泉などの全国的知名度を誇る名湯は、週末や連休の直前になると希望の部屋タイプから満室になります。特に車なしで利用する場合は、高速バス（バスタ新宿発着など）や新幹線＋特急の座席と宿の送迎時間を同時に押さえておくと安心です。"
    },
    "198012": {
        "h2_1": "ホテルリブマックス奈良駅前と周辺ホテル比較",
        "p_1": "JR奈良駅・近鉄奈良駅周辺でコストパフォーマンス重視の拠点を探すなら「ホテルリブマックス奈良駅前」が有力です。奈良公園や東大寺方面へのバス発着点である奈良駅周辺の他ホテルと比較しても、駅至近の立地とビジネス・一人旅向けの機能的な料金設定が魅力です。",
        "table_title": "奈良駅周辺の宿泊施設データ比較",
        "h2_2": "JR奈良駅・近鉄奈良駅からの夜間チェックイン対策",
        "p_2": "京都や大阪での観光・用事を済ませてから奈良入りする場合、21時以降の遅いチェックインになることもあります。JR奈良駅周辺は深夜営業の飲食店が限られるため、夕食は駅構内の商業施設や京都・大阪側で済ませてからチェックインし、最終受付時刻に間に合うよう手配しましょう。"
    },
    "radium-radon-hormesis-metabolism-hotels-guide": {
        "h2_1": "三朝温泉 依山楼岩崎と玉川温泉の最新比較",
        "p_1": "世界屈指のラドン含有量を誇る鳥取県「三朝温泉 依山楼岩崎」と、秋田県の強酸性・北投石で知られる「玉川温泉」は、日本を代表する湯治・ラジウム泉の名所です。本格湯治向けの自炊・長期滞在スタイルか、庭園露天風呂と会席料理を味わう温泉旅館スタイルかで選び方が変わります。",
        "table_title": "ラドン・ラジウム温泉の代表宿比較",
        "h2_2": "湯治目的の連泊・車なしアクセス時の注意点",
        "p_2": "三朝温泉へはJR倉吉駅から路線バスまたは宿の送迎で約20分、玉川温泉へはJR田沢湖駅から路線バスで約70〜80分かかります。特に玉川温泉周辺は冬季（11月下旬〜4月中旬）に道路が冬期閉鎖されるため、冬場は新玉川温泉の営業状況とバス時刻を必ず事前確認してください。"
    },
    "saitama-famous-things-gourmet-spots-guide": {
        "h2_1": "秩父温泉・大宮エリアの代表宿と最新料金比較",
        "p_1": "埼玉県内の観光では、長瀞のライン下りや秩父夜祭・三峯神社参拝の拠点となる「秩父温泉エリア」と、新幹線・鉄道のハブとして便利な「大宮エリア（パレスホテル大宮など）」が二大拠点です。目的や移動手段に合わせて最適な宿泊エリアを選べます。",
        "table_title": "埼玉県（秩父・大宮）の代表施設比較",
        "h2_2": "西武秩父駅・JR大宮駅からの日帰りvs宿泊判断",
        "p_2": "池袋駅から西武鉄道の特急ラビューを使えば西武秩父駅まで最短約77分で到着するため日帰りも可能ですが、三峯神社への路線バスは本数が限られ渋滞の影響も受けやすいため、ゆっくり参拝するなら秩父市内の温泉宿に1泊する方が時間を有効に使えます。"
    },
    "50242": {
        "h2_1": "あわら温泉 ゆ楽とグランディア芳泉の比較",
        "p_1": "福井県の奥座敷・あわら温泉で、自家源泉の貸切風呂やアットホームなおもてなしが人気の「あわらの隠れ宿 ゆ楽 YURAKU」と、北陸最大級の庭園と日本海グルメが自慢の「グランディア芳泉」を比較しました。静かな隠れ家ステイか大型旅館の充実設備かで選べます。",
        "table_title": "あわら温泉の人気旅館データ比較",
        "h2_2": "北陸新幹線 芦原温泉駅からの送迎と冬場の蟹シーズン",
        "p_2": "2024年の北陸新幹線敦賀延伸により、JR芦原温泉駅からあわら温泉街へは車・バスで約10〜15分とアクセスが飛躍的に向上しました。11月〜3月の越前がに解禁シーズンは特に予約が集中するため、駅の送迎バスの予約と合わせて早めの手配が必要です。"
    },
    "nagano-hotels-selection-guide": {
        "h2_1": "渋温泉 金具屋と白馬東急ホテルの最新料金比較",
        "p_1": "長野県の厳選宿の中でも、ジブリ映画の世界観を思わせる木造建築と九湯めぐりが魅力の「渋温泉 歴史の宿 金具屋」と、北アルプスの麓でリゾートステイが叶う「白馬東急ホテル」は対照的な魅力を持ちます。温泉街の情緒とマウンテンリゾートの違いを比較しました。",
        "table_title": "長野県の代表温泉宿・リゾート比較",
        "h2_2": "長野駅からの長野電鉄・高速バス利用の注意点",
        "p_2": "渋温泉へはJR長野駅から長野電鉄特急で湯田中駅へ向かい、そこからバスまたは宿の送迎を利用します。白馬エリアへは長野駅東口からの特急バスが便利です。いずれも冬季は積雪によりダイヤが乱れることがあるため、乗り継ぎには余裕を持たせた行程を組みましょう。"
    },
    "kochi-sansuien-castle-history-tataki-guide": {
        "h2_1": "高知・三翠園の天然温泉と楽天最新料金データ",
        "p_1": "高知城やひろめ市場にほど近い「土佐御苑・三翠園（さんすいえん）」は、旧土佐藩主・山内家ゆかりの地に建つ老舗温泉旅館です。高知市内中心部にありながら敷地内に天然温泉の大浴場・露天風呂を備えており、観光と温泉の両立を叶える数少ない宿として支持されています。",
        "table_title": "高知市中心部・三翠園の最新実測データ",
        "h2_2": "県庁前電停からの徒歩アクセスとひろめ市場の混雑",
        "p_2": "JR高知駅からは路面電車（とさでん交通）で「県庁前」電停下車、徒歩約3分で三翠園に到着します。ひろめ市場までは徒歩約7〜8分と散歩圏内ですが、週末の夜は非常に混雑するため、宿で郷土料理（皿鉢料理やカツオのたたき）の夕食プランを予約しておくと確実に名物を味わえます。"
    },
    "17769": {
        "h2_1": "宮島コーラルホテルと厳島神社周辺宿の比較",
        "p_1": "世界遺産・厳島神社へのフェリー乗り場（宮島口桟橋）の目の前に位置する「宮島コーラルホテル」は、宮島島内の高級旅館に比べてリーズナブルに宿泊でき、朝一番のフェリーで混雑前の厳島神社へ渡れる抜群の立地が魅力です。",
        "table_title": "宮島口・厳島神社周辺の宿泊施設比較",
        "h2_2": "JR宮島口駅からのフェリー乗船と満潮・干潮時間の確認",
        "p_2": "JR宮島口駅からフェリー乗り場までは徒歩約3〜5分、宮島コーラルホテルもすぐ隣です。大鳥居のそばまで歩いて行ける「干潮」と、社殿が海に浮かぶ「満潮」は1日2回約6時間おきに入れ替わるため、チェックイン時に翌朝の潮見表を確認してフェリーに乗るのがおすすめです。"
    }
}

report = []
for slug, cfg in configs.items():
    fpath = f"src/data/posts/{slug}.json"
    with open(fpath, "r", encoding="utf-8") as f:
        data = json.load(f)
    if "r17-proper-noun-section" in data.get("review", ""):
        print(f"Skipping {slug}")
        continue
    hotels = get_unique_hotels(slug)
    table_html = make_table(hotels, cfg["table_title"])
    added_html = f"""
<div class="r17-proper-noun-section" style="margin-top: 36px; padding-top: 24px; border-top: 2px solid #e2e8f0;">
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

with open("scratch_r17_posts_report.json", "w", encoding="utf-8") as f:
    json.dump(report, f, ensure_ascii=False, indent=2)
