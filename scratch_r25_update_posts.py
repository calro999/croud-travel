import json
import re

with open("scratch_r25_rakuten_evidence.json", "r", encoding="utf-8") as f:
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
<div class="r25-api-table" style="margin: 24px 0; overflow-x: auto; border: 1px solid #cbd5e1; border-radius: 12px; background: #fff;">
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
    "kusatsu-famous-things-gourmet-hotels-guide": {
        "h2_1": "草津温泉 望雲・ぬ志勇旅館の最新料金比較",
        "p_1": "群馬県草津温泉で湯畑の散策や温泉まんじゅう・舞茸天ぷらなどのご当地グルメを楽しむなら、2つの源泉を引く老舗「草津温泉 望雲」と湯畑目の前の「ぬ志勇旅館」が人気です。",
        "table_title": "草津温泉エリアの代表旅館比較",
        "h2_2": "草津温泉バスターミナルからの徒歩移動と冬対策",
        "p_2": "バスタ新宿からの高速バスやJR長野原草津口駅からのJRバスで草津温泉バスターミナルへ到着すれば、湯畑周辺までは徒歩約5分です。冬場は石畳が凍結しやすいため滑りにくい靴で訪れましょう。"
    },
    "japan-souvenir-ranking-best-hotels-guide": {
        "h2_1": "札幌グランドホテル・登別 第一滝本館の比較",
        "p_1": "北海道でお土産ショップやセレクトショップが充実した宿を選ぶなら、JR札幌駅地下歩行空間直結の「札幌グランドホテル」と、5つの泉質と大型売店を備える「登別温泉 第一滝本館」が定番です。",
        "table_title": "北海道の定番ホテル・温泉宿比較",
        "h2_2": "新千歳空港でのお土産購入とホテル配送活用",
        "p_2": "北海道旅行では海産物やスイーツなどお土産がかさばりやすいため、ホテルの売店で自宅へ宅配便発送するか、新千歳空港の保安検査前エリアでまとめて購入するのがスマートです。"
    },
    "solo-business-sudomari-breakfast-hotels-guide": {
        "h2_1": "甲府駅周辺・石和温泉の素泊まり快適宿比較",
        "p_1": "山梨県で一人旅やビジネス出張の素泊まり・朝食付き拠点を探すなら、JR甲府駅周辺の機能的なホテルと、温泉大浴場を楽しめる石和温泉の宿を比較して選ぶのがおすすめです。",
        "table_title": "甲府・石和温泉エリアの宿泊施設比較",
        "h2_2": "JR甲府駅・石和温泉駅からの夜間チェックイン",
        "p_2": "特急あずさで甲府駅・石和温泉駅へ遅く到着する場合は、駅周辺の飲食店のラストオーダー時間と宿の最終チェックイン時刻を事前に確認しておくと安心です。"
    },
    "autumn-hokkaido-crab-gourmet-guide": {
        "h2_1": "定山渓万世閣ホテルミリオーネと周辺宿の比較",
        "p_1": "北海道札幌の奥座敷・定山渓温泉でカニ食べ放題や季節のバイキングを堪能するなら、自家源泉と充実のビュッフェが人気の「定山渓万世閣ホテルミリオーネ」をはじめとする定山渓の宿が定番です。",
        "table_title": "定山渓温泉エリアの宿泊施設比較",
        "h2_2": "JR札幌駅からの定山渓直通バスと冬期路面",
        "p_2": "JR札幌駅バスターミナルから定山渓温泉まではじょうてつバス「かっぱライナー号」（予約制）で約60分です。宿の無料送迎バスと合わせて利用すれば冬道運転の心配がありません。"
    },
    "hirosaki-park-hotel-aomori-stay-guide": {
        "h2_1": "弘前パークホテルと弘前駅周辺ホテルの比較",
        "p_1": "青森県弘前市で弘前城の散策や津軽グルメを満喫するなら、繁華街の土手町に位置し展望レストランも備える「弘前パークホテル」と、JR弘前駅周辺のビジネスホテルを比較して選べます。",
        "table_title": "弘前市内の宿泊施設最新比較",
        "h2_2": "JR弘前駅からの土手町循環バスと冬の防寒",
        "p_2": "JR弘前駅から弘前パークホテルや弘前公園方面へは「土手町循環100円バス」が約10分間隔で運行しており便利です。冬場は積雪があるため防水・防滑の冬靴を準備しましょう。"
    },
    "kagawa-famous-sanuki-udon-olive-sake-hotels-guide": {
        "h2_1": "高松国際ホテル・小豆島温泉の最新料金比較",
        "p_1": "香川県で本場の讃岐うどん巡りや小豆島オリーブ・地酒を楽しむなら、高松市内の老舗「高松国際ホテル」と、瀬戸内海の絶景を望む「小豆島温泉」の宿が人気です。",
        "table_title": "香川県（高松・小豆島）の宿泊施設比較",
        "h2_2": "高松港からの小豆島フェリーとうどん店巡り",
        "p_2": "讃岐うどんの名店は早朝から昼過ぎに閉まる店が多いため、高松市内に前泊して午前中にうどん店を巡り、午後のフェリーで小豆島へ渡る行程が効率的です。"
    },
    "gero-famous-things-gourmet-hotels-guide": {
        "h2_1": "下呂温泉 水明館と飛騨川沿い名宿の最新比較",
        "p_1": "日本三名泉のひとつ岐阜県・下呂温泉で飛騨牛グルメと美肌の湯を味わうなら、JR下呂駅から徒歩約3分で3つの大浴場を備える「下呂温泉 水明館」をはじめとする名宿が定番です。",
        "table_title": "下呂温泉エリアの宿泊施設比較",
        "h2_2": "JR高山本線 特急ひだの指定席と温泉街散策",
        "p_2": "名古屋駅から下呂駅まではJR特急「ひだ」で約1時間40分です。下呂温泉街は飛騨川沿いにコンパクトにまとまっているため、駅から徒歩や宿の送迎で車なしでも十分に散策できます。"
    },
    "tottori-famous-crab-sand-dunes-sake-hotels-guide": {
        "h2_1": "皆生温泉 華水亭・三朝温泉 斉木別館の比較",
        "p_1": "鳥取県で松葉ガニや鳥取砂丘・地酒を堪能するなら、日本海を望む米子市の「皆生温泉 華水亭」と、世界屈指のラドン泉を誇る「三朝温泉 斉木別館」が代表格です。",
        "table_title": "鳥取県（皆生・三朝温泉）の名宿比較",
        "h2_2": "JR米子駅・倉吉駅からの特急と冬期雪道対策",
        "p_2": "冬季のカニシーズンは山陰地方も降雪があるため、JR山陰本線の特急（スーパーまつかぜ等）や飛行機＋宿の送迎バスを組み合わせると安全に温泉旅を楽しめます。"
    },
    "chichibu-onsen-ryokan-guide": {
        "h2_1": "秩父七湯 新木鉱泉旅館と秩父温泉宿の比較",
        "p_1": "埼玉県秩父エリアで美肌の湯と郷土料理を楽しむなら、秩父七湯のひとつで貸切風呂も人気の「新木鉱泉旅館」をはじめとする秩父温泉の宿が都心からの週末旅行に最適です。",
        "table_title": "秩父温泉エリアの宿泊施設比較",
        "h2_2": "西武秩父駅からの特急ラビューと送迎利用",
        "p_2": "池袋駅から西武鉄道の特急ラビューを使えば西武秩父駅まで最短約77分で到着します。駅からの送迎の有無や路線バス時刻を事前に確認しておくとスムーズです。"
    },
    "gifu-famous-hidagyu-takayama-sake-hotels-guide": {
        "h2_1": "高山グリーンホテル・飛騨高山温泉の最新比較",
        "p_1": "岐阜県高山市で飛騨牛の握りや地酒、古い町並み散策を満喫するなら、JR高山駅から徒歩約6分で広大な庭園大浴場を備える「高山グリーンホテル」をはじめとする飛騨高山温泉の宿が人気です。",
        "table_title": "飛騨高山温泉エリアの宿泊施設比較",
        "h2_2": "JR高山駅からの古い町並み徒歩移動と朝市",
        "p_2": "高山駅から宮川朝市や古い町並み（さんまち通り）までは徒歩約10〜15分です。朝市は7時〜12時頃の開催のため、駅近の温泉ホテルに宿泊して朝一で訪れるのがおすすめです。"
    },
    "shirakawago-takayama-famous-things-hotels-guide": {
        "h2_1": "飛騨高山温泉・高山グリーンホテルの拠点比較",
        "p_1": "世界遺産・白川郷の合掌造り集落と飛騨高山をセットで巡るなら、濃飛バスの発着点である高山駅周辺の「高山グリーンホテル」など飛騨高山温泉の宿を拠点にするのが最も便利です。",
        "table_title": "飛騨高山エリアの拠点ホテル比較",
        "h2_2": "高山濃飛バスセンターからの白川郷予約制バス",
        "p_2": "高山駅から白川郷までは高速バスで約50分ですが、多くの便が事前予約制となっています。特に紅葉や雪景色のシーズンは早期に満席になるため宿と同時に予約しましょう。"
    },
    "ehime-famous-mikan-taimeshi-sake-hotels-guide": {
        "h2_1": "道後温泉 ふなや・道後プリンスホテルの比較",
        "p_1": "愛媛県で宇和島鯛めしやみかんスイーツ、地酒を味わうなら、道後温泉本館近くの老舗「道後温泉 ふなや」と、多彩な湯船が楽しい「道後プリンスホテル」が定番の宿泊先です。",
        "table_title": "道後温泉エリアの代表宿比較",
        "h2_2": "JR松山駅・松山空港からの路面電車アクセス",
        "p_2": "松山空港やJR松山駅から道後温泉までは伊予鉄道の路面電車やリムジンバスで約25〜40分です。道後商店街（ハイカラ通り）は夜まで賑わっており、湯上がり散策も楽しめます。"
    },
    "obon-solo-travel-guide": {
        "h2_1": "有馬温泉 兵衛向陽閣・城崎温泉 西村屋の比較",
        "p_1": "兵庫県で一人旅・おひとり様でも贅沢に過ごせる名湯宿を探すなら、有馬温泉の老舗「兵衛向陽閣」と、城崎温泉の「西村屋ホテル招月庭」など、一人泊プランや充実した大浴場を持つ宿が安心です。",
        "table_title": "兵庫県（有馬・城崎）の名宿最新比較",
        "h2_2": "一人旅の部屋食・レストラン食プラン選び",
        "p_2": "大型連休の一人旅は直前になると一人泊プランが減少するため、早めの予約が鍵です。夕食は周囲が気にならない個室食やビュッフェ形式を選ぶと気兼ねなく楽しめます。"
    },
    "ikaho-famous-things-gourmet-hotels-guide": {
        "h2_1": "伊香保温泉 森秋旅館・ホテル木暮の最新比較",
        "p_1": "群馬県伊香保温泉で名物の水沢うどんや湯の花まんじゅう、365段の石段街を満喫するなら、黄金の湯を引く老舗「森秋旅館」と、26種類の湯めぐりができる「ホテル木暮」が人気です。",
        "table_title": "伊香保温泉エリアの代表旅館比較",
        "h2_2": "JR渋川駅からの路線バスと石段街の歩き方",
        "p_2": "JR渋川駅から伊香保温泉までは関越交通バスで約25分です。石段街は勾配が急なため、大きな荷物は宿に預けてから歩きやすい靴で散策しましょう。"
    },
    "dazaifu-futsukaichi-chikugo-hotels-guide": {
        "h2_1": "二日市温泉 大丸別荘・原鶴温泉 泰泉閣の比較",
        "p_1": "福岡県筑紫野・筑後エリアで太宰府天満宮参拝と温泉を両立するなら、歴史ある「二日市温泉 大丸別荘」と、筑後川沿いの美肌の湯「原鶴温泉 泰泉閣」がおすすめです。",
        "table_title": "福岡（二日市・原鶴温泉）の名宿比較",
        "h2_2": "西鉄太宰府駅・JR二日市駅からの移動ガイド",
        "p_2": "太宰府天満宮から二日市温泉へは西鉄電車または車で約10〜15分と非常に近く、参拝後の宿泊に最適です。原鶴温泉へは博多バスターミナルからの高速バスも便利です。"
    }
}

report = []
for slug, cfg in configs.items():
    fpath = f"src/data/posts/{slug}.json"
    with open(fpath, "r", encoding="utf-8") as f:
        data = json.load(f)
    if "r25-proper-noun-section" in data.get("review", ""):
        print(f"Skipping {slug}")
        continue
    hotels = get_unique_hotels(slug)
    table_html = make_table(hotels, cfg["table_title"])
    added_html = f"""
<div class="r25-proper-noun-section" style="margin-top: 36px; padding-top: 24px; border-top: 2px solid #e2e8f0;">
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

with open("scratch_r25_posts_report.json", "w", encoding="utf-8") as f:
    json.dump(report, f, ensure_ascii=False, indent=2)
