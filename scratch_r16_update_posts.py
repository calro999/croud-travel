import json
import os

with open("scratch_r16_rakuten_evidence.json", "r", encoding="utf-8") as f:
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
<div class="r16-api-table" style="margin: 24px 0; overflow-x: auto; border: 1px solid #cbd5e1; border-radius: 12px; background: #fff;">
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
    "cave-bath-geothermal-secret-onsen-hotels-guide": {
        "h2_1": "南紀勝浦・ホテル浦島の洞窟風呂と楽天最新料金",
        "p_1": "紀伊勝浦駅から桟橋へ向かい専用船で渡る「南紀勝浦温泉 ホテル浦島」は、天然の海蝕洞に湧く大洞窟風呂「忘帰洞」で知られる名湯です。洞窟風呂を巡る旅では、同じ洞窟・地熱系の秘湯である「わいた温泉郷 湯けむり茶屋」や「洞窟風呂の宿 百薬の湯 湯らり」など、泉質や地形の異なる施設を比較して選ぶのがおすすめです。",
        "table_title": "洞窟風呂・地熱系秘湯の施設比較",
        "h2_2": "紀伊勝浦駅・車なしアクセスと館内移動の注意点",
        "p_2": "車を使わずにJR紀伊勝浦駅からホテル浦島へ向かう場合、駅から観光桟橋まで徒歩約6〜7分歩き、そこから専用船（亀丸など）で宿へ渡ります。館内は広大で複数の館が連なっているため、入浴したい洞窟風呂の場所をフロントの館内案内図で最初に確認しておくと、湯冷めせずスムーズに湯めぐりができます。"
    },
    "ibusuki-vs-kirishima-kagoshima-onsen-guide": {
        "h2_1": "指宿白水館と霧島観光ホテルの料金・口コミ比較",
        "p_1": "鹿児島を代表する二大温泉地を比較する際、海沿いの砂むし温泉が魅力の「指宿白水館（JR指宿駅）」と、霧島連山の標高に位置し硫黄泉が楽しめる「霧島観光ホテル（JR霧島神宮駅）」では、料金帯と宿泊体験が大きく異なります。最新の楽天トラベル実測データをもとに、両施設の基準値を整理しました。",
        "table_title": "指宿温泉・霧島温泉の代表宿比較",
        "h2_2": "JR指宿駅・霧島神宮駅からの車なし移動ガイド",
        "p_2": "鹿児島空港や鹿児島中央駅から車なしで向かう場合、指宿方面はJR指宿枕崎線の観光特急「指宿のたまて箱」が便利です。一方、霧島温泉郷へはJR霧島神宮駅または鹿児島空港から路線バスが運行しています。霧島エリアは坂道や施設間の距離があるため、バス停から宿までの送迎有無を予約時に確認しておくと安心です。"
    },
    "kochi-city-hirome-kochi-castle-hotels-guide": {
        "h2_1": "高知城・ひろめ市場周辺の城西館と駅前ホテル比較",
        "p_1": "ひろめ市場でのカツオのたたき食べ歩きや高知城の観光を拠点にするなら、坂本龍馬ゆかりの老舗旅館「城西館」と、JR高知駅や繁華街へのアクセスに優れる「リッチモンドホテル高知」の比較が定番です。温泉大浴場や郷土料理を重視するか、帯屋町・ひろめ市場への徒歩圏内を重視するかで最適な宿が変わります。",
        "table_title": "高知城・ひろめ市場周辺の主要宿比較",
        "h2_2": "JR高知駅からの路面電車移動と夜間チェックイン",
        "p_2": "JR高知駅からひろめ市場や城西館方面へは、とさでん交通の路面電車が約10分おきに運行しており、車がなくても移動に困りません。ひろめ市場は夕方から夜にかけて混雑し席の確保が難しくなるため、帯屋町エリアのホテルに荷物を預けて17時前後に早めに入場するか、遅い到着の場合は最終チェックイン時刻を事前に確認しておきましょう。"
    },
    "yu-kiroro-hokkaido-luxury-stay-guide": {
        "h2_1": "キロロ・Yu Kiroroと周辺リゾートの最新料金比較",
        "p_1": "北海道赤井川村のキロロリゾートに位置する「Yu Kiroro（ユーキロロ）」は、スキーイン・スキーアウトが可能なラグジュアリーコンドミニアムです。小樽築港駅や余市駅からのアクセス圏内にあり、隣接する「キロロ トリビュートポートフォリオホテル 北海道」等と合わせて、滞在スタイルに応じた部屋タイプを比較できます。",
        "table_title": "キロロエリアの宿泊施設データ比較",
        "h2_2": "新千歳空港・小樽築港駅からの冬道と送迎対策",
        "p_2": "冬季のキロロ周辺は豪雪地帯となるため、レンタカーの運転に不安がある場合は新千歳空港やJR小樽築港駅からのリゾートライナー（予約制バス）の利用が確実です。コンドミニアム滞在で自炊や長期滞在を予定している場合は、現地に大型スーパーがないため、小樽市内や札幌市内で食材を調達してからチェックインすることをおすすめします。"
    },
    "otaru-furukawa-canal-view-retro-guide": {
        "h2_1": "小樽運河の宿 おたる ふる川とノルド小樽の比較",
        "p_1": "小樽運河の目の前に佇む「運河の宿 おたる ふる川」は、明治・大正期の商家を思わせるレトロな空間と天然温泉が魅力です。同じく運河沿いに位置する「ホテルノルド小樽」と比較すると、和の情緒と温泉・朝食を重視するならふる川、洋風の運河ビューとバーや立地の利便性を重視するならノルド小樽が選ばれています。",
        "table_title": "小樽運河沿いの人気宿比較",
        "h2_2": "JR小樽駅からの徒歩ルートと冬場の路面対策",
        "p_2": "JR小樽駅から小樽運河までは中央通りを下って徒歩約8〜10分です。ただし、12月〜3月の冬場は歩道が圧雪やアイスバーンになりやすく、キャリーケースを引いての移動は負担がかかります。滑りにくい冬靴を準備するか、悪天候時は駅前のタクシー乗り場からワンメーターで宿へ向かうのが安全です。"
    },
    "takachiho-gorge-amanoiwayato-hotels-guide": {
        "h2_1": "高千穂峡・ソレスト高千穂と離れの宿 神隠れの比較",
        "p_1": "高千穂峡の貸しボートや天岩戸神社への参拝を計画する際、高千穂バスセンターから徒歩圏内で機能的な「ソレスト高千穂ホテル」と、全室離れでプライベート感を重視した「高千穂 離れの宿 神隠れ」が有力な選択肢になります。夜神楽（よかぐら）鑑賞の有無や夕食スタイルに合わせて比較しましょう。",
        "table_title": "高千穂エリアの主要宿比較",
        "h2_2": "高千穂峡のボート予約と車なしバス移動の注意点",
        "p_2": "高千穂には鉄道が通っていないため、車がない場合は熊本駅・延岡駅・宮崎空港方面からの高速バスや路線バスで「高千穂バスセンター」へ向かいます。また、高千穂峡の貸しボートは事前予約制（Web予約）となっており、当日現地に行っても乗れないケースが多いため、宿泊予約と同時にボートの空き状況も確認しておくことが重要です。"
    },
    "yunoko-onsen-matsubaraso-kumamoto-guide": {
        "h2_1": "湯の児温泉 松原荘と不知火海沿い宿の最新比較",
        "p_1": "熊本県水俣市の不知火海（八代海）を望む湯の児温泉では、家庭的なおもてなしと海の幸が評判の「湯の児温泉 松原荘」をはじめ、温泉街に点在する海辺の宿が人気です。穏やかな内海に沈む夕日を眺めながら、太刀魚などの地元魚介と弱アルカリ性の湯をゆっくり楽しめます。",
        "table_title": "湯の児温泉エリアの宿泊施設比較",
        "h2_2": "新水俣駅からのアクセスと一人旅・湯治滞在のコツ",
        "p_2": "九州新幹線「新水俣駅」または肥薩おれんじ鉄道「水俣駅」から湯の児温泉までは車で約10〜15分です。路線バスの本数が限られる時間帯もあるため、電車到着時刻に合わせた送迎の可否やタクシー利用を事前に想定しておくとスムーズです。周辺は静かな海辺の温泉街のため、夜は宿での食事を予約しておくのが安心です。"
    }
}

# slug mapping for yu-kihiru -> yu-kiroro
file_map = {
    "yu-kiroro-hokkaido-luxury-stay-guide": "yu-kiroro-hokkaido-luxury-stay-guide",
    "ibusuki-vs-kirishima-kagoshima-onsen-guide": "ibusuki-vs-kirishima-kagoshima-onsen-guide",
    "takachiho-gorge-amanoiwayato-hotels-guide": "takachiho-gorge-amanoiwayato-hotels-guide",
    "yunoko-onsen-matsubaraso-kumamoto-guide": "yunoko-onsen-matsubaraso-kumamoto-guide",
    "cave-bath-geothermal-secret-onsen-hotels-guide": "cave-bath-geothermal-secret-onsen-hotels-guide",
    "kochi-city-hirome-kochi-castle-hotels-guide": "kochi-city-hirome-kochi-castle-hotels-guide",
    "otaru-furukawa-canal-view-retro-guide": "otaru-furukawa-canal-view-retro-guide"
}

report = []
for ev_key, cfg in configs.items():
    fname = file_map.get(ev_key, ev_key)
    fpath = f"src/data/posts/{fname}.json"
    with open(fpath, "r", encoding="utf-8") as f:
        data = json.load(f)
    
    # 既に追記済みならスキップ（二重追記防止）
    if "r16-proper-noun-section" in data.get("review", ""):
        print(f"Skipping {fname} (already updated)")
        continue
        
    hotels = get_unique_hotels(ev_key)
    table_html = make_table(hotels, cfg["table_title"])
    
    added_html = f"""
<div class="r16-proper-noun-section" style="margin-top: 36px; padding-top: 24px; border-top: 2px solid #e2e8f0;">
  <h2>{cfg['h2_1']}</h2>
  <p>{cfg['p_1']}</p>
  {table_html}
  <h2>{cfg['h2_2']}</h2>
  <p>{cfg['p_2']}</p>
</div>"""
    
    data["review"] = data.get("review", "") + added_html
    with open(fpath, "w", encoding="utf-8") as f:
        json.dump(data, f, ensure_ascii=False, indent=2)
    
    import re
    plain_len = len(re.sub(r"<[^>]+>", "", added_html).strip())
    report.append((fname, cfg["h2_1"], cfg["h2_2"], plain_len, len(hotels)))
    print(f"Updated {fname}: +{plain_len} chars, {len(hotels)} hotels")

with open("scratch_r16_posts_report.json", "w", encoding="utf-8") as f:
    json.dump(report, f, ensure_ascii=False, indent=2)
