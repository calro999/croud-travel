import json
import re

with open("scratch_r21_rakuten_evidence.json", "r", encoding="utf-8") as f:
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
<div class="r21-api-table" style="margin: 24px 0; overflow-x: auto; border: 1px solid #cbd5e1; border-radius: 12px; background: #fff;">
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
    "autumn-chugoku-matsutake-shimane-guide": {
        "h2_1": "玉造温泉 佳翠苑皆美・松江しんじ湖温泉の比較",
        "p_1": "島根県で秋の松茸やのどぐろなど山海の味覚を堪能するなら、美肌の湯として名高い「玉造温泉 佳翠苑 皆美」と、宍道湖の夕日を望む「松江しんじ湖温泉」の宿が定番です。最新の楽天トラベル実測データから料金と評価を比較しました。",
        "table_title": "島根県（玉造温泉・松江）の宿泊施設比較",
        "h2_2": "JR玉造温泉駅・松江駅からの出雲大社アクセス",
        "p_2": "車なしで出雲大社と玉造温泉・松江を巡る場合、松江しんじ湖温泉駅からは一畑電車（ばたでん）で宍道湖畔を走って出雲大社前駅へ向かうルートが風情があり便利です。玉造温泉へはJR玉造温泉駅から宿の送迎またはタクシーを利用しましょう。"
    },
    "biwako-resort-hotel-guide": {
        "h2_1": "グランドメルキュール琵琶湖・琵琶湖ホテルの比較",
        "p_1": "滋賀県の琵琶湖畔でリゾートステイを楽しむなら、長浜城や黒壁スクエアに近い「グランドメルキュール琵琶湖リゾート＆スパ」と、大津港の目の前で京都からも至近の「琵琶湖ホテル」が人気です。それぞれの立地と料金帯を比較しました。",
        "table_title": "琵琶湖畔リゾートの代表ホテル比較",
        "h2_2": "JR長浜駅・大津駅からの湖畔アクセスと移動",
        "p_2": "グランドメルキュール琵琶湖へはJR長浜駅から徒歩約10分（送迎あり）、琵琶湖ホテルへはJR大津駅から無料シャトルバスまたは京阪びわ湖浜大津駅から徒歩約5分でアクセスでき、車がなくても快適に滞在できます。"
    },
    "autumn-koshinetsu-apple-sweets-guide": {
        "h2_1": "湯田中温泉 あぶらや燈千と周辺温泉宿の比較",
        "p_1": "長野県北部の信州りんごスイーツや小布施の栗グルメと合わせて楽しみたいのが、志賀高原の麓に湧く湯田中渋温泉郷です。ルーフトップバーや展望露天風呂が人気の「あぶらや燈千」をはじめ、湯田中温泉の代表宿を比較しました。",
        "table_title": "湯田中温泉エリアの宿泊施設比較",
        "h2_2": "長野電鉄 湯田中駅からの徒歩移動と冬期積雪",
        "p_2": "JR長野駅から長野電鉄の特急スノーモンキーやゆけむりに乗れば、終点の湯田中駅まで約45分で到着します。あぶらや燈千など湯田中駅周辺の宿は駅から徒歩圏内または送迎があり、冬場の雪道運転を避けて安心です。"
    },
    "autumn-hokuriku-sweet-shrimp-guide": {
        "h2_1": "宇奈月温泉 延対寺荘と黒部峡谷周辺宿の比較",
        "p_1": "富山湾の甘エビや白エビなど北陸の海の幸と名湯を味わうなら、黒部川の清流沿いに建つ「宇奈月温泉の老舗旅館 延対寺荘」をはじめとする宇奈月温泉街の宿がおすすめです。最新料金と口コミ評価をまとめました。",
        "table_title": "宇奈月温泉エリアの宿泊施設比較",
        "h2_2": "北陸新幹線 黒部宇奈月温泉駅からの乗り換え注意",
        "p_2": "北陸新幹線「黒部宇奈月温泉駅」で下車したら、隣接する富山地方鉄道「新黒部駅」から宇奈月温泉駅へ向かいます（約25分）。新幹線の到着時刻と地鉄の接続を確認しておくと待ち時間なくスムーズにチェックインできます。"
    },
    "autumn-kansai-tajima-beef-guide": {
        "h2_1": "城崎温泉 西村屋本館・ホテル招月庭の最新比較",
        "p_1": "兵庫県北部で本場の但馬牛と外湯めぐりを楽しむなら、創業160年の歴史を誇る「城崎温泉 西村屋本館」と、広大な森林庭園に囲まれた姉妹館「西村屋ホテル招月庭」が憧れの宿として選ばれています。",
        "table_title": "城崎温泉・西村屋グループの最新比較",
        "h2_2": "JR城崎温泉駅からの外湯めぐりと夕食時間",
        "p_2": "城崎温泉街はJR城崎温泉駅から徒歩圏内に7つの外湯が点在しています。但馬牛の会席料理をゆっくり味わうためにも、夕食開始時刻（17:30〜18:30頃）に間に合うよう15時〜16時台にチェックインし、食前・食後に外湯を巡るのが快適です。"
    },
    "autumn-kanto-chiba-kamogawa-seafood-guide": {
        "h2_1": "鴨川館・鴨川グランドホテルの最新料金比較",
        "p_1": "千葉県南房総で伊勢海老や鮑などの地魚グルメと温泉を満喫するなら、和の趣と温泉ぷーろ（屋上温泉）が人気の「鴨川館」と、全室オーシャンビューの「鴨川グランドホテル」が二大リゾートとして定番です。",
        "table_title": "鴨川温泉エリアの代表宿比較",
        "h2_2": "JR安房鴨川駅からの送迎とアクアライン渋滞回避",
        "p_2": "週末の東京湾アクアラインは混雑しやすいため、東京駅からのJR特急わかしお（安房鴨川駅下車）または高速バス「アクシー号」の利用が時間を読みやすく便利です。安房鴨川駅から鴨川館方面へは宿の無料送迎（要事前予約）が利用できます。"
    },
    "autumn-tohoku-iwate-salmon-gourmet-guide": {
        "h2_1": "浄土ヶ浜パークホテルの最新料金と口コミ評価",
        "p_1": "岩手県三陸海岸の景勝地・浄土ヶ浜の高台に建つ「浄土ヶ浜パークホテル」は、三陸の秋鮭やいくら、海鮮バイキングなどのご当地グルメと太平洋の絶景を同時に楽しめる拠点として高い評価を得ています。",
        "table_title": "宮古・浄土ヶ浜エリアの最新実測データ",
        "h2_2": "JR宮古駅からのバス・送迎と三陸海岸アクセス",
        "p_2": "JR盛岡駅から宮古駅へはJR山田線または106急行バスで約2時間〜2時間20分かかります。浄土ヶ浜パークホテルへは宮古駅から路線バスまたはホテルの無料送迎バス（要予約）が運行しているため、到着時刻に合わせて手配しておきましょう。"
    },
    "family-welcome-baby-guide": {
        "h2_1": "熱海温泉・伊豆稲取温泉の子連れ歓迎宿比較",
        "p_1": "静岡県伊豆エリアは都心からアクセスしやすく、赤ちゃん・子連れ歓迎（ウェルカムベビー）の宿が充実しています。新幹線で近い「熱海温泉」と、金目鯛グルメや動物公園に近い「伊豆稲取温泉」の施設を比較しました。",
        "table_title": "伊豆（熱海・稲取）の子連れ向け宿泊施設比較",
        "h2_2": "JR熱海駅・伊豆稲取駅からのベビーカー移動のコツ",
        "p_2": "熱海市内は坂道が多いため、赤ちゃん連れの場合は熱海駅からの送迎バスがある宿を選ぶのが鉄則です。伊豆稲取温泉へはJR特急踊り子で直通でき、駅からの送迎を利用すれば荷物の多い家族旅行でも負担が少なく移動できます。"
    },
    "kirishima-akamatsuso-onsen-minshuku-guide": {
        "h2_1": "霧島温泉 天テラス・霧島観光ホテルの最新比較",
        "p_1": "鹿児島県霧島温泉郷で夫婦やカップルの静かな滞在を楽しむなら、全室露天風呂付きの隠れ家「霧島温泉 夫婦露天風呂の宿 天テラス」や、霧島連山を望む老舗「霧島観光ホテル」が人気です。最新料金を比較しました。",
        "table_title": "霧島温泉郷の宿泊施設最新比較",
        "h2_2": "鹿児島空港・JR霧島神宮駅からのバス・送迎注意",
        "p_2": "霧島温泉郷は標高が高く施設同士が離れているため、車なしの場合は鹿児島空港からの路線バス（丸尾温泉下車）またはJR霧島神宮駅からのバス・タクシー利用となります。山間部のため夜間の移動は避け、明るいうちのチェックインがおすすめです。"
    },
    "autumn-tokai-iseebi-gourmet-guide": {
        "h2_1": "鳥羽国際ホテル・志摩観光ホテルの最新比較",
        "p_1": "三重県伊勢志摩で解禁されたばかりの伊勢海老グルメを味わうなら、鳥羽湾を望む「鳥羽国際ホテル」と、英虞湾の絶景と伝統の海の幸フレンチを誇る「志摩観光ホテル」が最高峰の選択肢です。",
        "table_title": "伊勢志摩エリアの代表リゾートホテル比較",
        "h2_2": "近鉄鳥羽駅・賢島駅からのシャトルバス利用",
        "p_2": "鳥羽国際ホテルへは近鉄・JR鳥羽駅から、志摩観光ホテルへは近鉄賢島駅からそれぞれ無料シャトルバスが運行しています。伊勢神宮参拝と組み合わせる場合は、近鉄特急の時刻に合わせて送迎時間をチェックしておきましょう。"
    },
    "autumn-tohoku-maitake-beef-guide": {
        "h2_1": "蔵王温泉 深山荘高見屋と周辺名宿の最新比較",
        "p_1": "山形県の強酸性硫黄泉と山形牛・舞茸グルメを楽しむなら、開湯1900年の蔵王温泉で創業300年を誇る「深山荘 高見屋」をはじめとする蔵王温泉街の老舗旅館が人気です。最新料金と評価を整理しました。",
        "table_title": "蔵王温泉エリアの宿泊施設比較",
        "h2_2": "JR山形駅からの蔵王温泉バスと冬期雪道対策",
        "p_2": "蔵王温泉へはJR山形駅東口から山交バスで約40分で到着します。秋の紅葉シーズン後半から冬にかけては急激に冷え込み降雪もあるため、公共交通機関を利用すると雪道運転の心配なく温泉を満喫できます。"
    },
    "autumn-kyushu-iseebi-gourmet-guide": {
        "h2_1": "宮崎観光ホテル・青島温泉の最新料金・評価比較",
        "p_1": "宮崎県で秋の伊勢海老解禁グルメと南国温泉を堪能するなら、大淀川沿いで天然温泉「たまゆらの湯」を備える「宮崎観光ホテル」と、鬼の洗濯板や青島神社にほど近い「青島温泉」の宿が定番です。",
        "table_title": "宮崎市・青島温泉エリアの宿泊施設比較",
        "h2_2": "宮崎空港・JR宮崎駅からの日南海岸移動ガイド",
        "p_2": "宮崎観光ホテルへはJR宮崎駅から車で約5分・宮崎空港からバスで約15分と市街地アクセスに優れています。青島温泉や日南海岸方面へ足を延ばす場合は、JR日南線（観光特急海幸山幸）や路線バスを利用すると海岸線の車窓を楽しめます。"
    },
    "tanada-onsen-infinity-bath-japan-guide": {
        "h2_1": "道後温泉 ふなや・奥道後 壱湯の守の最新比較",
        "p_1": "愛媛県松山市の奥座敷で絶景露天風呂や名湯を楽しむなら、道後温泉本館にほど近い老舗「道後温泉 ふなや」と、石手川渓谷沿いに西日本最大級の露天風呂を備える「奥道後 壱湯の守」が代表格です。",
        "table_title": "愛媛県（道後・奥道後）の温泉宿比較",
        "h2_2": "松山駅からの路面電車・奥道後へのバス移動",
        "p_2": "道後温泉街へはJR松山駅・松山市駅から伊予鉄道の路面電車でアクセスできます。一方、奥道後 壱湯の守へは道後温泉駅または松山市駅から路線バスで約15〜20分かかるため、無料送迎やバス時刻を事前確認しておきましょう。"
    },
    "autumn-chugoku-crab-gourmet-guide": {
        "h2_1": "皆生温泉 湯喜望 白扇・華水亭の最新料金比較",
        "p_1": "鳥取県・山陰の冬の味覚「松葉ガニ」を味わうなら、日本海を望む米子市の皆生温泉で海絶景の「皆生温泉 湯喜望 白扇」や、自家源泉と庭園露天風呂が魅力の「皆生温泉 華水亭」が人気です。",
        "table_title": "皆生温泉エリアの松葉ガニ・名宿比較",
        "h2_2": "JR米子駅・米子鬼太郎空港からのバス・送迎利用",
        "p_2": "皆生温泉へはJR米子駅から路線バスで約20分、米子鬼太郎空港からは車で約20分です。11月〜3月のカニシーズンは山陰地方も降雪があるため、電車・飛行機＋送迎やタクシーの組み合わせが安心です。"
    },
    "autumn-kansai-wakayama-mikan-kue-guide": {
        "h2_1": "白浜温泉 むさし・南紀白浜マリオットの比較",
        "p_1": "和歌山県南紀白浜で高級魚「クエ」の鍋料理とみかん・温泉を満喫するなら、白良浜目の前の老舗和風旅館「紀州・白浜温泉 むさし」と、高台から太平洋を一望する「南紀白浜マリオットホテル」が人気です。",
        "table_title": "南紀白浜温泉の代表宿泊施設比較",
        "h2_2": "JR白浜駅からの明光バスと特急くろしお予約",
        "p_2": "新大阪・天王寺駅からJR特急くろしおで白浜駅まで約2時間20分、白浜駅からは明光バスまたは宿泊者向けシャトルバスで白良浜方面へ向かえます。クエ料理付きプランは食材手配の関係で直前予約が難しいため早めの予約がおすすめです。"
    }
}

report = []
for slug, cfg in configs.items():
    fpath = f"src/data/posts/{slug}.json"
    with open(fpath, "r", encoding="utf-8") as f:
        data = json.load(f)
    if "r21-proper-noun-section" in data.get("review", ""):
        print(f"Skipping {slug}")
        continue
    hotels = get_unique_hotels(slug)
    table_html = make_table(hotels, cfg["table_title"])
    added_html = f"""
<div class="r21-proper-noun-section" style="margin-top: 36px; padding-top: 24px; border-top: 2px solid #e2e8f0;">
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

with open("scratch_r21_posts_report.json", "w", encoding="utf-8") as f:
    json.dump(report, f, ensure_ascii=False, indent=2)
