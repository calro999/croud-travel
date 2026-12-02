import json
import re

with open("scratch_r24_rakuten_evidence.json", "r", encoding="utf-8") as f:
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
<div class="r24b-api-table" style="margin: 24px 0; overflow-x: auto; border: 1px solid #cbd5e1; border-radius: 12px; background: #fff;">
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
    "heated-infinity-onsen-pool-spa-resort-hotels-guide": {
        "h2_1": "軽井沢プリンス・白馬東急ホテルの最新料金比較",
        "p_1": "長野県の高原リゾートでスパ・温水施設と温泉を同時に満喫するなら、北陸新幹線で好アクセスの「軽井沢プリンスホテル」と、北アルプスを望む「白馬東急ホテル」が定番です。最新の実測データを比較しました。",
        "table_title": "長野県高原リゾートの代表施設比較",
        "h2_2": "軽井沢駅・白馬駅からのリゾート内移動のコツ",
        "p_2": "軽井沢プリンスホテルはJR軽井沢駅南口から無料ピックアップバスが巡回しており広大な敷地内も楽に移動できます。白馬方面へは長野駅からの特急バスが便利です。"
    },
    "hakuba-stellabella-alps-resort-guide": {
        "h2_1": "白馬五竜 ステラベラ・白馬東急ホテルの比較",
        "p_1": "長野県白馬村でアルプス連峰を望む滞在を楽しむなら、白馬五竜エリアのアットホームな「ホテル ステラベラ」と、老舗リゾート「白馬東急ホテル」を比較できます。用途や予算に応じた最新料金を整理しました。",
        "table_title": "白馬エリアの宿泊施設最新比較",
        "h2_2": "JR神城駅・白馬駅からの冬期積雪と送迎確認",
        "p_2": "白馬五竜エリアの最寄り駅はJR大糸線「神城駅」です。冬季は積雪が非常に多いため、長野駅からの特急バス（白馬五竜バス停下車）や宿の送迎サービスを事前予約しておくと安全です。"
    },
    "autumn-hokkaido-otaru-herring-guide": {
        "h2_1": "おたる ふる川・ホテルノルド小樽の最新比較",
        "p_1": "北海道小樽市でニシンや海鮮グルメと運河沿いのレトロな街並みを満喫するなら、「運河の宿 おたる ふる川」と「ホテルノルド小樽」が二大拠点です。最新料金と口コミ評価を比較しました。",
        "table_title": "小樽運河エリアの宿泊施設比較",
        "h2_2": "JR小樽駅からの徒歩移動と冬場の路面凍結注意",
        "p_2": "JR小樽駅から小樽運河までは徒歩約8〜10分の下り坂です。冬場は歩道が凍結するため、滑りにくい冬靴を準備するか、荷物が多い場合は駅前からタクシーを利用しましょう。"
    },
    "larc-link-location-travel-guide": {
        "h2_1": "山代温泉 雄山閣と加賀山代エリアの最新比較",
        "p_1": "石川県加賀市の山代温泉で名湯と北陸グルメを楽しむなら、総湯に近く大浴場・露天風呂が充実した「山代温泉 雄山閣」をはじめとする山代温泉の宿がおすすめです。最新実測データを比較しました。",
        "table_title": "山代温泉エリアの宿泊施設比較",
        "h2_2": "北陸新幹線 加賀温泉駅からの送迎・周遊バス",
        "p_2": "北陸新幹線「加賀温泉駅」から山代温泉までは車で約10〜15分です。駅からは宿泊施設の無料送迎バス（要予約）や加賀周遊バス「キャン・バス」が利用できます。"
    },
    "autumn-koshinetsu-matsutake-shinsu-guide": {
        "h2_1": "上諏訪温泉 しんゆ・紅やの最新料金・評価比較",
        "p_1": "長野県諏訪湖畔で秋の信州松茸や信州牛を味わうなら、全室禁煙で畳敷きの和モダン宿「上諏訪温泉 しんゆ（親湯）」と、湖畔に建つ展望温泉が自慢の「上諏訪温泉 紅や」が人気です。",
        "table_title": "上諏訪温泉エリアの代表宿比較",
        "h2_2": "JR上諏訪駅からの徒歩アクセスと諏訪大社参拝",
        "p_2": "JR中央本線「上諏訪駅」から諏訪湖畔の温泉街までは徒歩約8〜10分と近く、特急あずさで新宿から約2時間15分で到着します。諏訪大社四社めぐりは駅発着の観光バスやタクシーが便利です。"
    },
    "shikotsuko-onsen-lake-view-bihada-guide": {
        "h2_1": "支笏湖 翠山亭と支笏湖温泉エリアの最新比較",
        "p_1": "北海道千歳市の支笏湖畔で美肌の湯と湖畔の静寂を堪能するなら、「支笏湖第一寶亭留 翠山亭」をはじめとする支笏湖温泉の宿が人気です。最新料金と口コミ評価をまとめました。",
        "table_title": "支笏湖温泉エリアの宿泊施設比較",
        "h2_2": "新千歳空港からの支笏湖バス移動と冬期注意",
        "p_2": "新千歳空港から支笏湖温泉までは北海道中央バスで約55分（または宿の送迎バス）でアクセスできます。冬場は山道が凍結するため、空港からのバス移動が安心です。"
    },
    "kiyosato-yatsugatake-highland-starry-onsen-guide": {
        "h2_1": "オーベルジュ清里と清里高原ホテルの最新比較",
        "p_1": "山梨県北杜市の八ヶ岳・清里高原で満天の星空と高原フレンチを味わうなら、「オーベルジュ清里」をはじめとする清里エリアのホテルが人気です。最新実測データを比較しました。",
        "table_title": "清里・八ヶ岳エリアの宿泊施設比較",
        "h2_2": "JR小海線 清里駅からの移動と夜間の防寒対策",
        "p_2": "JR中央線「小淵沢駅」からJR小海線に乗り換えて「清里駅」へ向かいます。標高約1,200〜1,400mの高原のため、秋から冬にかけての星空観賞時は真冬並みの防寒着が必須です。"
    },
    "nishizawa-gorge-enzan-onsen-hotels-guide": {
        "h2_1": "塩山温泉・石和温泉のトレッキング拠点宿比較",
        "p_1": "山梨県甲州市の西沢渓谷トレッキングと合わせて温泉を楽しむなら、甲州市内の「塩山温泉」や、宿の選択肢が豊富な「石和温泉」を拠点にするのが便利です。最新料金を比較しました。",
        "table_title": "塩山・石和温泉エリアの宿泊施設比較",
        "h2_2": "JR塩山駅からの西沢渓谷バスとトレッキング装備",
        "p_2": "JR中央本線「塩山駅」南口から西沢渓谷入口までは山梨交通バスで約60分です。バスの本数が限られるため、帰りのバス時刻を確認した上で余裕を持って下山しましょう。"
    },
    "family-ryokan-packing-essential-checklist-guide": {
        "h2_1": "草津温泉 望雲・伊香保温泉 ホテル木暮の比較",
        "p_1": "群馬県の名湯で子連れファミリー旅行を快適に過ごすなら、設備が充実した「草津温泉 望雲」や、広大な大浴場と庭園露天風呂が人気の「伊香保温泉 ホテル木暮」が安心です。",
        "table_title": "群馬県（草津・伊香保）の子連れ向け名宿比較",
        "h2_2": "子連れ温泉旅行の持ち物と宿の貸出備品確認",
        "p_2": "おむつ用ゴミ箱やベビーバス、子供用浴衣などは多くの老舗旅館で無料貸出に対応しています。荷物を減らすためにも、予約前に宿の貸出備品リストを確認しておくと便利です。"
    },
    "otaru-famous-things-gourmet-hotels-guide": {
        "h2_1": "小樽駅周辺・おたる ふる川の最新料金比較",
        "p_1": "北海道小樽市で寿司やルタオなどのスイーツ、小樽運河の夜景を楽しむなら、運河目の前の「運河の宿 おたる ふる川」やJR小樽駅周辺のシティホテルが拠点に最適です。",
        "table_title": "小樽市内の人気宿泊施設比較",
        "h2_2": "新千歳空港からのJR快速エアポート直通アクセス",
        "p_2": "新千歳空港から小樽駅まではJR快速エアポートが直通（約75分）で運行しています。指定席「uシート」を利用すると荷物があっても確実に座って移動できます。"
    },
    "miyajima-famous-things-gourmet-hotels-guide": {
        "h2_1": "宮島 錦水館・宮島コーラルホテルの最新比較",
        "p_1": "広島県の世界遺産・厳島神社と牡蠣・あなごめしを堪能するなら、宮島島内の「宮島 錦水館」と、宮島口フェリー乗り場目の前の「宮島コーラルホテル」が目的別に選ばれています。",
        "table_title": "宮島・宮島口エリアの宿泊施設比較",
        "h2_2": "宮島口桟橋からのフェリー乗船と潮汐チェック",
        "p_2": "JR宮島口駅からフェリーで約10分で宮島へ渡れます。大鳥居の足元まで歩ける干潮時と、海に浮かぶ満潮時は約6時間ごとに入れ替わるため、潮見表を確認して参拝しましょう。"
    },
    "hotel-free-parking-high-roof-drive-guide": {
        "h2_1": "ハレクラニ沖縄・オリエンタルホテル沖縄比較",
        "p_1": "沖縄県でレンタカーを借りてドライブ観光を楽しむなら、広々とした駐車場と極上のリゾート体験を両立できる恩納村の「ハレクラニ沖縄」や名護市の「オリエンタルホテル 沖縄」が人気です。",
        "table_title": "沖縄本島北部のドライブ向けリゾート比較",
        "h2_2": "沖縄自動車道利用時の駐車場料金とハイルーフ対応",
        "p_2": "沖縄のリゾートホテルでは宿泊者向け駐車場が有料（1泊1,500円前後）の場合と無料の場合があります。ミニバンやSUVなどハイルーフ車の場合は平面駐車場の有無も確認しておきましょう。"
    },
    "autumn-hokuriku-wajima-nodoguro-guide": {
        "h2_1": "和倉温泉 お宿 すず花と和倉温泉宿の比較",
        "p_1": "石川県能登半島でのどぐろや日本海の幸を味わうなら、和倉温泉の「お宿 すず花」をはじめとする温泉宿の最新営業・料金状況を確認して計画を立てるのがおすすめです。",
        "table_title": "和倉温泉エリアの宿泊施設最新データ",
        "h2_2": "JR七尾線 和倉温泉駅からのアクセスと事前確認",
        "p_2": "金沢駅からJR七尾線特急で和倉温泉駅へ向かう際は、最新の運行状況と宿泊施設の送迎バス・受入状況を事前に公式サイト等で確認してから予約しましょう。"
    },
    "tohoku-shinkansen-silverweek-onsen-hotels-guide": {
        "h2_1": "秋保温泉 佐勘・花巻温泉 佳松園の最新比較",
        "p_1": "東北新幹線沿線で駅近・送迎付きの極上温泉宿を選ぶなら、仙台駅からアクセスできる「秋保温泉 伝承千年の宿 佐勘（宮城県）」と、新花巻駅から近い「花巻温泉 佳松園（岩手県）」が代表格です。",
        "table_title": "東北新幹線沿線の名湯宿比較",
        "h2_2": "仙台駅・新花巻駅からの無料送迎バス予約",
        "p_2": "秋保温泉・花巻温泉ともに新幹線主要駅から宿泊者向けの無料送迎バス（事前予約制）が運行しています。連休時は送迎バスの席も埋まりやすいため、宿の予約と同時に手配しましょう。"
    }
}

report = []
for slug, cfg in configs.items():
    fpath = f"src/data/posts/{slug}.json"
    with open(fpath, "r", encoding="utf-8") as f:
        data = json.load(f)
    if "r24b-proper-noun-section" in data.get("review", ""):
        print(f"Skipping {slug}")
        continue
    hotels = get_unique_hotels(slug)
    table_html = make_table(hotels, cfg["table_title"])
    added_html = f"""
<div class="r24b-proper-noun-section" style="margin-top: 36px; padding-top: 24px; border-top: 2px solid #e2e8f0;">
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

with open("scratch_r24b_posts_report.json", "w", encoding="utf-8") as f:
    json.dump(report, f, ensure_ascii=False, indent=2)
