import json
import re

with open("scratch_r26_rakuten_evidence.json", "r", encoding="utf-8") as f:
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
<div class="r26-api-table" style="margin: 24px 0; overflow-x: auto; border: 1px solid #cbd5e1; border-radius: 12px; background: #fff;">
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
    "solo-travel-luxury-guide": {
        "h2_1": "月岡温泉 華鳳・越後湯沢温泉の一人旅比較",
        "p_1": "新潟県内で自分へのご褒美として贅沢な一人旅を楽しむなら、エメラルドグリーンの硫黄泉と広大な庭園が魅力の「月岡温泉 白玉の湯 華鳳」と、新幹線で好アクセスの「越後湯沢温泉」の宿が人気です。",
        "table_title": "新潟県（月岡・越後湯沢）の宿泊施設比較",
        "h2_2": "上越新幹線 越後湯沢駅・新潟駅からの冬期移動",
        "p_2": "越後湯沢温泉はJR越後湯沢駅から徒歩圏内に宿が集まっており、東京から新幹線で約75分で到着できます。月岡温泉へはJR新潟駅または豊栄駅からシャトルバスが運行しています。"
    },
    "yame-hoshinomura-starry-sky-tea-hotels-guide": {
        "h2_1": "八女・星野村と原鶴温泉 泰泉閣の最新比較",
        "p_1": "福岡県八女市星野村で満天の星空と八女茶・棚田の風景を楽しむなら、星野村の宿泊施設や、近隣の筑後川沿いに湧くW美肌の湯「原鶴温泉 泰泉閣」を拠点にするのがおすすめです。",
        "table_title": "八女・星野村・原鶴温泉エリアの施設比較",
        "h2_2": "JR久留米駅・羽犬塚駅からの車なしアクセス",
        "p_2": "八女市星野村は山間部に位置するため、車なしの場合はJR羽犬塚駅または西鉄久留米駅から堀川バスで向かいます。本数が限られるため事前に時刻表を確認しておきましょう。"
    },
    "hyogo-souvenirs-sake-ranking-guide": {
        "h2_1": "淡路島 海のホテル島花・有馬温泉 兵衛向陽閣",
        "p_1": "兵庫県で灘の銘酒や淡路島玉ねぎ・神戸スイーツなどのお土産と温泉を満喫するなら、洲本温泉の「海のホテル島花」と、有馬温泉の老舗「兵衛向陽閣」が代表格です。",
        "table_title": "兵庫県（淡路島・有馬温泉）の名宿比較",
        "h2_2": "三宮バスターミナルからの淡路島・有馬移動",
        "p_2": "神戸三宮からは淡路島（洲本高速バスセンター）行き、有馬温泉行きの高速バスがそれぞれ直通で運行しており、車がなくてもお土産を買い込んで快適に移動できます。"
    },
    "kochi-famous-katsuo-tosa-sake-hotels-guide": {
        "h2_1": "高知市・城西館と三翠園の最新料金・評価比較",
        "p_1": "高知県で本場のカツオのたたきと土佐の地酒を楽しむなら、高知城・ひろめ市場周辺で郷土料理と温泉を兼ね備えた「城西館」と「三翠園」が定番の宿泊先です。",
        "table_title": "高知市内の老舗旅館比較",
        "h2_2": "JR高知駅からの路面電車移動とひろめ市場",
        "p_2": "JR高知駅からはとさでん交通の路面電車で県庁前・上町一丁目方面へすぐアクセスできます。ひろめ市場は夕方以降混雑するため、宿の夕食プランと使い分けるのがおすすめです。"
    },
    "toyama-famous-shiroebi-masuzushi-sake-hotels-guide": {
        "h2_1": "宇奈月温泉 延楽・ANAクラウンプラザ富山の比較",
        "p_1": "富山県で白エビ・ます寿司・地酒を堪能するなら、黒部峡谷の玄関口「宇奈月温泉 延楽」と、富山駅からも近く路面電車で便利な「ANAクラウンプラザホテル富山」が人気です。",
        "table_title": "富山県（宇奈月・富山市）の代表宿比較",
        "h2_2": "北陸新幹線 富山駅からの路面電車・地鉄移動",
        "p_2": "富山市内の移動は駅高架下から発着する路面電車（市内電車）が便利です。宇奈月温泉へは北陸新幹線「黒部宇奈月温泉駅」から富山地方鉄道に乗り換えて約25分で到着します。"
    },
    "gero-ogawaya-tatami-bath-spa-guide": {
        "h2_1": "下呂温泉 小川屋・水明館の最新料金・口コミ比較",
        "p_1": "岐阜県下呂温泉で名物の100帖空間「畳風呂」と飛騨川沿いの露天風呂を楽しむなら「下呂温泉 小川屋」が定番です。同じくJR下呂駅近くの老舗「水明館」と料金・評価を比較しました。",
        "table_title": "下呂温泉エリアの代表旅館比較",
        "h2_2": "JR下呂駅からの徒歩ルートと温泉街散策",
        "p_2": "JR高山本線「下呂駅」から小川屋までは飛騨川を渡って徒歩約8〜10分（無料送迎あり）です。白鷺橋周辺には足湯や食べ歩きスポットが集まっており、浴衣での散策に最適です。"
    },
    "arai-ryokan-shuzenji-cultural-heritage-guide": {
        "h2_1": "修善寺温泉 新井旅館と周辺名宿の最新比較",
        "p_1": "静岡県伊豆・修善寺温泉で国の登録有形文化財に指定された木造建築と名湯「天平大浴堂」を味わうなら「新井旅館」が別格です。修善寺温泉エリアの他宿と料金を比較しました。",
        "table_title": "修善寺温泉エリアの宿泊施設比較",
        "h2_2": "伊豆箱根鉄道 修善寺駅からのバス・徒歩移動",
        "p_2": "JR三島駅から伊豆箱根鉄道駿豆線で約35分の「修善寺駅」へ到着したら、東海バスまたは伊豆箱根バスで「修善寺温泉」行きに乗り約8分で温泉街中心部に到着します。"
    },
    "ginzan-onsen-taisho-roman-snow-view-guide": {
        "h2_1": "銀山温泉 古勢起屋別館と銀山温泉宿の比較",
        "p_1": "山形県尾花沢市の銀山温泉でガス灯が灯る大正ロマンの雪景色を満喫するなら、「銀山温泉 古勢起屋別館」をはじめ銀山川沿いに建つ木造旅館が憧れの的となっています。",
        "table_title": "銀山温泉エリアの宿泊施設比較",
        "h2_2": "JR大石田駅からの冬期アクセスとマイカー規制",
        "p_2": "銀山温泉街は車両進入禁止（宿泊者も手前の駐車場利用）となっており、冬場は豪雪となります。山形新幹線「大石田駅」からの路線バスまたは宿の送迎バス利用が最も安全です。"
    },
    "pool-resort-hotel-guide": {
        "h2_1": "龍宮城スパ ホテル三日月・シェラトン舞浜比較",
        "p_1": "千葉県で屋内・屋外プールと温泉・リゾートステイを同時に楽しむなら、全天候型スパが充実した「龍宮城スパ・ホテル三日月」と、舞浜の「シェラトン・グランデ・トーキョーベイ」が人気です。",
        "table_title": "千葉県（木更津・舞浜）のプール付き宿比較",
        "h2_2": "チェックイン前後のプール利用と荷物預け",
        "p_2": "プール付きリゾートではチェックイン前からプールを利用できるプランも多いため、水着を別バッグに分けておき、フロントでメインの荷物を預けてすぐ遊べるよう準備すると便利です。"
    },
    "yunoko-onsen-sunset-ocean-view-tachiuo-hotels-guide": {
        "h2_1": "湯の児温泉 松原荘と不知火海沿い宿の最新比較",
        "p_1": "熊本県水俣市の湯の児温泉で不知火海に沈む夕日と名物「太刀魚」グルメを楽しむなら、「湯の児温泉 松原荘」をはじめ海沿いの温泉宿がおすすめです。最新データを比較しました。",
        "table_title": "湯の児温泉エリアの宿泊施設比較",
        "h2_2": "九州新幹線 新水俣駅からのアクセスと送迎",
        "p_2": "九州新幹線「新水俣駅」から湯の児温泉までは車で約10〜15分です。路線バスの本数が限られる時間帯もあるため、事前に宿へ送迎の相談をしておくと安心です。"
    },
    "hyogo-famous-kobe-beef-nada-sake-hotels-guide": {
        "h2_1": "神戸北野ホテル・ホテルオークラ神戸の比較",
        "p_1": "兵庫県で神戸ビーフと灘の銘酒を味わう拠点として、「世界一の朝食」で知られる「神戸北野ホテル」と、メリケンパークで神戸港の夜景を望む「ホテルオークラ神戸」を比較しました。",
        "table_title": "神戸市内の代表ホテル最新比較",
        "h2_2": "JR三ノ宮駅・元町駅からのシャトルバスと坂道",
        "p_2": "ホテルオークラ神戸へは三宮バスターミナルから無料シャトルバスが運行しています。北野エリアは上り坂のため、荷物が多い場合は三宮・新神戸駅からタクシー利用が快適です。"
    },
    "relatives-group-travel-family-onsen-hotels-guide": {
        "h2_1": "嵐山温泉 花伝抄・京都センチュリーホテル比較",
        "p_1": "京都府で三世代・親戚グループ旅行をするなら、5つの貸切風呂が無料で使える「嵐山温泉 花伝抄」と、京都駅直結で集合・解散に便利な「京都センチュリーホテル」が最適です。",
        "table_title": "京都府のグループ・家族向け宿比較",
        "h2_2": "京都駅集合時の荷物預けと和室・コネクティング",
        "p_2": "複数家族での旅行は現地集合になるケースが多いため、京都駅近くのホテルで荷物を預けてから観光し、食事は個室や半個室が確保できるプランを選ぶと気兼ねなく過ごせます。"
    },
    "free-shuttle-bus-access-no-car-onsen-hotels-guide": {
        "h2_1": "草津温泉 望雲・伊香保温泉 ホテル木暮の比較",
        "p_1": "群馬県で車なし・電車やバスで名湯へ行くなら、バスターミナルから近く送迎も相談できる「草津温泉 望雲」や、渋川駅・新宿からのアクセスに優れた伊香保温泉「ホテル木暮」が便利です。",
        "table_title": "群馬県（草津・伊香保）の名宿比較",
        "h2_2": "無料送迎バス利用時の事前予約と集合場所確認",
        "p_2": "温泉旅館の無料送迎バスは「前日までの完全予約制」や「駅到着時の電話連絡」が条件になっていることが多いため、予約完了メールで集合場所と条件を必ず確認しましょう。"
    },
    "hotel-late-checkout-relax-guide": {
        "h2_1": "京都センチュリーホテル・嵐山 花伝抄の比較",
        "p_1": "京都府で朝寝坊やゆったりした朝風呂を楽しむなら、JR京都駅至近の「京都センチュリーホテル」と、嵐山で朝風呂と朝食を満喫できる「嵐山温泉 花伝抄」のレイトチェックアウトプランが人気です。",
        "table_title": "京都エリアの快適ステイホテル比較",
        "h2_2": "12時レイトチェックアウト活用と昼食計画",
        "p_2": "12時チェックアウトのプランを選べば、朝食後に二度寝や朝風呂を楽しんでから荷造りができます。チェックアウト後すぐにランチへ向かえるよう駅周辺のお店を予約しておくと完璧です。"
    },
    "fukuoka-famous-tonkotsu-motsunabe-sake-hotels-guide": {
        "h2_1": "グランドハイアット福岡・博多駅周辺ホテル比較",
        "p_1": "福岡県博多・中洲エリアで豚骨ラーメン・もつ鍋・屋台グルメを巡るなら、キャナルシティ博多直結の「グランドハイアット福岡」や博多駅徒歩圏内のホテルが拠点に最適です。",
        "table_title": "福岡・博多エリアの代表ホテル比較",
        "h2_2": "福岡空港からの地下鉄5分アクセスと中洲屋台",
        "p_2": "福岡空港から博多駅までは地下鉄空港線でわずか5分、天神までも11分と日本屈指の近さです。中洲の屋台やもつ鍋店を巡った後も徒歩や地下鉄でスムーズにホテルへ戻れます。"
    }
}

report = []
for slug, cfg in configs.items():
    fpath = f"src/data/posts/{slug}.json"
    with open(fpath, "r", encoding="utf-8") as f:
        data = json.load(f)
    if "r26-proper-noun-section" in data.get("review", ""):
        print(f"Skipping {slug}")
        continue
    hotels = get_unique_hotels(slug)
    table_html = make_table(hotels, cfg["table_title"])
    added_html = f"""
<div class="r26-proper-noun-section" style="margin-top: 36px; padding-top: 24px; border-top: 2px solid #e2e8f0;">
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

with open("scratch_r26_posts_report.json", "w", encoding="utf-8") as f:
    json.dump(report, f, ensure_ascii=False, indent=2)
