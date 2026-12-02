import json
import re

with open("scratch_r22_rakuten_evidence.json", "r", encoding="utf-8") as f:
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
<div class="r22-api-table" style="margin: 24px 0; overflow-x: auto; border: 1px solid #cbd5e1; border-radius: 12px; background: #fff;">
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
    "resort-oita-yufuin-bungogyu-asagiri-guide": {
        "h2_1": "ゆふいん花由と由布院温泉エリアの最新料金比較",
        "p_1": "大分県由布院の朝霧と由布岳を一望する高台に建つ「ゆふいん花由」は、豊後牛会席と離れ客室で人気の名宿です。由布院温泉エリアの他施設と比較しながら、最新の料金目安と口コミ評価を整理しました。",
        "table_title": "由布院温泉エリアの宿泊施設比較",
        "h2_2": "JR由布院駅からの送迎と朝霧観賞の時間帯",
        "p_2": "ゆふいん花由など高台の宿へはJR由布院駅からタクシーまたは送迎で約10分かかります。由布院盆地の名物である朝霧は、秋から冬にかけての早朝（6:30〜8:00頃）に発生しやすいため、露天風呂付き客室や展望テラスから眺めるのがおすすめです。"
    },
    "autumn-hokuriku-toyama-himi-buri-guide": {
        "h2_1": "氷見温泉 うみあかりと富山湾沿い宿の最新比較",
        "p_1": "富山県氷見市で冬の王者「ひみ寒ぶり」と立山連峰の絶景を楽しむなら、オーシャンビューの「氷見温泉郷 くつろぎの宿 うみあかり」が定番です。最新の楽天トラベル実測データをもとに比較しました。",
        "table_title": "氷見温泉エリアの宿泊施設比較",
        "h2_2": "JR氷見駅・高岡駅からの寒ぶりシーズンの移動",
        "p_2": "JR氷見線の終点「氷見駅」からうみあかり方面へは宿の送迎または路線バスで約10〜15分です。11月下旬〜2月の寒ぶりシーズンは週末の予約が集中するため、列車と送迎の手配を早めに済ませておきましょう。"
    },
    "silverweek-sameday-lastminute-vacancy-guide": {
        "h2_1": "軽井沢プリンス・上諏訪温泉の直前空室比較",
        "p_1": "長野県内で大型連休や直前予約の穴場を探す際、客室数が多く直前でも空室が出やすい「軽井沢プリンスホテル」と、諏訪湖畔に複数の温泉旅館が集まる「上諏訪温泉」の最新料金を比較しました。",
        "table_title": "長野県（軽井沢・上諏訪）の宿泊施設比較",
        "h2_2": "当日・直前予約時のチェックイン時刻と食事対策",
        "p_2": "当日・前日の直前予約では「素泊まり」や「朝食付き」プランのみ残っているケースが多いため、軽井沢駅前のアウトレット内飲食店や上諏訪駅周辺の居酒屋・そば店の営業時間を事前に確認しておくと安心です。"
    },
    "daisen-resort-hotel-guide": {
        "h2_1": "メルキュール鳥取大山と皆生温泉の最新料金比較",
        "p_1": "鳥取県の大山麓に位置しオールインクルーシブで人気の「メルキュール鳥取大山リゾート＆スパ」と、日本海沿いの名湯「皆生温泉」の宿を比較しました。高原リゾートと海辺の温泉街の料金差を確認できます。",
        "table_title": "鳥取県（大山・皆生温泉）の宿泊施設比較",
        "h2_2": "JR米子駅からのシャトルバスと冬期雪道対策",
        "p_2": "メルキュール鳥取大山へはJR米子駅から無料シャトルバス（事前予約制）が運行しています。大山エリアは標高が高く冬季は積雪するため、スタッドレスタイヤがない場合は米子駅からの送迎バス利用が安全です。"
    },
    "theme-all-inclusive-drink-unlimited-onsen-guide": {
        "h2_1": "TAOYA志摩・鳥羽国際ホテルの最新料金比較",
        "p_1": "三重県鳥羽エリアで絶景とグルメを楽しむなら、オールインクルーシブでアルコールや夜食まで無料となる「TAOYA志摩」と、伊勢志摩の迎賓館として知られる「鳥羽国際ホテル」が代表格です。",
        "table_title": "三重県鳥羽エリアの代表リゾート比較",
        "h2_2": "近鉄鳥羽駅からの送迎バスとラウンジ活用術",
        "p_2": "TAOYA志摩・鳥羽国際ホテルともに近鉄・JR鳥羽駅から無料送迎バスが運行しています。オールインクルーシブを最大限に満喫するなら、15時のチェックイン開始に合わせて到着し、海を望むラウンジでゆったり過ごすのがおすすめです。"
    },
    "autumn-kyushu-amakuza-kurumaebi-guide": {
        "h2_1": "松島温泉 ホテル竜宮と天草エリア宿の比較",
        "p_1": "熊本県天草諸島で車海老や海鮮グルメと温泉を味わうなら、全室オーシャンビューの「松島温泉 海のやすらぎ ホテル竜宮」をはじめとする天草・松島温泉の宿が人気です。最新料金と評価をまとめました。",
        "table_title": "熊本県天草・松島温泉エリアの施設比較",
        "h2_2": "熊本駅からの快速あまくさ号と天草五橋ドライブ",
        "p_2": "熊本駅前や熊本桜町バスターミナルからは、松島（前島）まで直通の快速バス「あまくさ号」が運行しており、車なしでも約1時間40分でアクセス可能です。夕方以降は橋周辺の飲食店が限られるため宿での2食付きプランが安心です。"
    },
    "hakone-onsen-rotenburo-room-guide": {
        "h2_1": "箱根小涌園 天悠・箱根湯本 天成園の比較",
        "p_1": "神奈川県箱根エリアで露天風呂付き客室や大露天風呂を満喫するなら、全室温泉露天風呂付きの「箱根小涌園 天悠」と、駅近で天空大露天風呂が人気の「箱根湯本温泉 天成園」が定番です。",
        "table_title": "箱根温泉エリアの代表宿比較",
        "h2_2": "箱根登山鉄道・強羅駅からの送迎と週末渋滞",
        "p_2": "週末の箱根はマイカーで大変混雑するため、小田急ロマンスカーで箱根湯本駅へ入り、箱根登山鉄道や路線バス、強羅駅からのシャトルバス（天悠）を利用するのが時間を読みやすく快適です。"
    },
    "biwako-matsunoura-bettei-pet-luxury-guide": {
        "h2_1": "びわ湖松の浦別邸とおごと温泉エリアの比較",
        "p_1": "滋賀県琵琶湖西岸で愛犬と泊まれるスモールラグジュアリー「びわ湖松の浦別邸」と、近隣のおごと温泉エリアの代表宿を比較しました。湖畔の静かな隠れ家ステイの料金目安を確認できます。",
        "table_title": "琵琶湖西岸・おごと温泉エリアの比較",
        "h2_2": "JR湖西線 志賀駅・おごと温泉駅からのアクセス",
        "p_2": "びわ湖松の浦別邸の最寄り駅はJR湖西線「志賀駅」または「比良駅」です。ペット同伴で電車移動する場合はキャリーバッグ等の規定を確認し、駅からのタクシーや事前相談での送迎手配をしておくと安心です。"
    },
    "kusatsu-onsen-rotenburo-guide": {
        "h2_1": "草津温泉 ぬ志勇旅館・望雲の最新料金比較",
        "p_1": "群馬県草津温泉で湯畑の絶景や名湯の露天風呂を楽しむなら、湯畑目の前の「湯畑展望露天の宿 ぬ志勇旅館」と、2つの源泉を引く老舗「草津温泉 望雲」が人気です。最新データを比較しました。",
        "table_title": "草津温泉エリアの代表旅館比較",
        "h2_2": "草津温泉バスターミナルからの徒歩移動と冬対策",
        "p_2": "バスタ新宿からの高速バスやJR長野原草津口駅からのJRバスで「草津温泉バスターミナル」に到着すれば、湯畑周辺までは徒歩約5分です。冬場は石畳が凍結しやすいため滑りにくい靴で訪れましょう。"
    },
    "autumn-kyushu-kagoshima-kurobuta-guide": {
        "h2_1": "指宿白水館・城山ホテル鹿児島の最新比較",
        "p_1": "鹿児島県で黒豚しゃぶしゃぶと名湯を堪能するなら、砂むし温泉と薩摩伝承館を誇る「指宿白水館」と、桜島を望む高台で温泉とグルメが充実した「城山ホテル鹿児島」が二大名宿です。",
        "table_title": "鹿児島県（指宿・鹿児島市）の代表宿比較",
        "h2_2": "JR鹿児島中央駅からの指宿移動と空港バス",
        "p_2": "城山ホテル鹿児島へはJR鹿児島中央駅から無料シャトルバスが運行しており、天文館での黒豚グルメ巡りにも便利です。指宿白水館へは観光特急「指宿のたまて箱」でJR指宿駅へ向かうと移動自体も楽しめます。"
    },
    "ryokan-room-dining-private-meal-guide": {
        "h2_1": "有馬温泉 兵衛向陽閣・城崎温泉 西村屋の比較",
        "p_1": "兵庫県で部屋食や個室食事処でゆったりと旬の会席を味わうなら、有馬温泉の老舗「兵衛向陽閣」と、城崎温泉の最高峰「西村屋本館・ホテル招月庭」が定番です。最新料金を比較しました。",
        "table_title": "兵庫県（有馬・城崎）の名宿比較",
        "h2_2": "部屋食プラン予約時のチェックイン最終時刻注意",
        "p_2": "旅館の部屋食や個室食は配膳の都合上、夕食の最終スタート時間が18:30〜19:00頃に設定されていることが一般的です。交通遅延等で遅れそうな場合は必ず事前に宿へ連絡しましょう。"
    },
    "autumn-hokuriku-wajima-noto-beef-guide": {
        "h2_1": "和倉温泉 花ごよみと周辺温泉宿の最新比較",
        "p_1": "石川県能登半島の海の玄関口・和倉温泉では、七尾湾を望む「和倉温泉 花ごよみ」をはじめとする温泉宿が復興とともに宿泊客を迎えています。最新の営業・料金状況を比較しました。",
        "table_title": "和倉温泉エリアの宿泊施設最新データ",
        "h2_2": "JR七尾線 和倉温泉駅からのアクセス確認",
        "p_2": "金沢駅からJR七尾線特急（能登かがり火・花嫁のれん）で和倉温泉駅へ向かう際は、最新の運行ダイヤと宿の送迎有無を事前に公式サイト・楽天トラベルで確認してから出発することをおすすめします。"
    },
    "spring-vacation-family-pool-onsen-guide": {
        "h2_1": "龍宮城スパ ホテル三日月・鴨川館の比較",
        "p_1": "千葉県で屋内温水プールと温泉を家族で思い切り楽しむなら、全天候型スパが名物の「龍宮城スパ・ホテル三日月 富士見亭」と、温泉ぷーろを備えた「鴨川館」がファミリー層に人気です。",
        "table_title": "千葉県（木更津・鴨川）の家族向け宿比較",
        "h2_2": "JR木更津駅からの無料送迎とチェックイン前プール",
        "p_2": "龍宮城スパ・ホテル三日月ではJR木更津駅から無料送迎バスが運行しています。チェックイン前でもスパ・プール施設を利用できるプランが多いため、水着を手荷物に分けておくと朝から一日中遊べます。"
    },
    "ikaho-onsen-stone-steps-golden-bath-guide": {
        "h2_1": "伊香保温泉 森秋旅館・ホテル木暮の最新比較",
        "p_1": "群馬県伊香保温泉のシンボル・365段の石段街と茶褐色の「黄金の湯」を堪能するなら、石段街にほど近い老舗「森秋旅館」と、圧倒的な湯量と庭園露天風呂を誇る「ホテル木暮」が人気です。",
        "table_title": "伊香保温泉エリアの代表旅館比較",
        "h2_2": "JR渋川駅からの路線バスと石段街の歩き方",
        "p_2": "JR上越線「渋川駅」から伊香保温泉までは関越交通バスで約25分です。石段街は勾配が急なため、大きな荷物はバス停や宿の送迎で先に預けてから、歩きやすいスニーカーで散策するのがおすすめです。"
    },
    "disney-hotels-api-guide": {
        "h2_1": "東京ベイ舞浜ホテル・シェラトンの最新比較",
        "p_1": "千葉県浦安市の東京ディズニーリゾート周辺でオフィシャルホテルを選ぶなら、360度アトリウムと洗い場付きバスルームが人気の「東京ベイ舞浜ホテル」と、多彩な客室と大浴場を備える「シェラトン・グランデ・トーキョーベイ」が定番です。",
        "table_title": "舞浜エリア オフィシャルホテル比較",
        "h2_2": "JR舞浜駅からのリゾートラインと荷物預け",
        "p_2": "JR京葉線「舞浜駅」に到着したら、駅前の東京ディズニーリゾート・ウェルカムセンターで荷物を預けると、そのままホテルへ配送してもらえます（対象ホテル・時間条件あり）。手ぶらでパークへ向かえるため非常に便利です。"
    }
}

report = []
for slug, cfg in configs.items():
    fpath = f"src/data/posts/{slug}.json"
    with open(fpath, "r", encoding="utf-8") as f:
        data = json.load(f)
    if "r22-proper-noun-section" in data.get("review", ""):
        print(f"Skipping {slug}")
        continue
    hotels = get_unique_hotels(slug)
    table_html = make_table(hotels, cfg["table_title"])
    added_html = f"""
<div class="r22-proper-noun-section" style="margin-top: 36px; padding-top: 24px; border-top: 2px solid #e2e8f0;">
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

with open("scratch_r22_posts_report.json", "w", encoding="utf-8") as f:
    json.dump(report, f, ensure_ascii=False, indent=2)
