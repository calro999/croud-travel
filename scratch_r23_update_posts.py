import json
import re

with open("scratch_r23_rakuten_evidence.json", "r", encoding="utf-8") as f:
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
<div class="r23-api-table" style="margin: 24px 0; overflow-x: auto; border: 1px solid #cbd5e1; border-radius: 12px; background: #fff;">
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
    "autumn-kansai-shiga-lake-biwa-matsutake-guide": {
        "h2_1": "おごと温泉 びわ湖花街道と周辺名宿の比較",
        "p_1": "滋賀県琵琶湖畔で秋の松茸や近江牛グルメと名湯を味わうなら、大正ロマンの雰囲気と美肌の湯が人気の「おごと温泉 びわ湖花街道」をはじめとするおごと温泉の宿が定番です。最新の料金と評価を比較しました。",
        "table_title": "おごと温泉エリアの宿泊施設比較",
        "h2_2": "JRおごと温泉駅からの無料送迎と京都方面アクセス",
        "p_2": "JR京都駅からJR湖西線で約20分の「おごと温泉駅」へ到着すれば、多くの旅館が無料送迎（要事前連絡）に対応しています。車なしでも京都観光と組み合わせて気軽に温泉と松茸会席を楽しめます。"
    },
    "autumn-kyushu-unzen-maple-beef-guide": {
        "h2_1": "雲仙温泉 九州ホテルと雲仙エリア宿の最新比較",
        "p_1": "長崎県島原半島の雲仙温泉で紅葉と長崎和牛を堪能するなら、雲仙地獄を望む老舗「雲仙温泉 九州ホテル」をはじめとする雲仙温泉街の宿が人気です。最新の楽天トラベル実測データをまとめました。",
        "table_title": "雲仙温泉エリアの宿泊施設比較",
        "h2_2": "JR諫早駅・長崎駅からの雲仙バス移動と防寒",
        "p_2": "雲仙温泉は標高約700mの高原に位置するため、秋から冬にかけては長崎市街地より気温が4〜5度低くなります。JR諫早駅や長崎駅前から直通路線バスが出ているため、暖かい服装で向かいましょう。"
    },
    "yunoko-matsubaraso-ocean-sunset-guide": {
        "h2_1": "湯の児温泉 松原荘と不知火海沿い宿の比較",
        "p_1": "熊本県水俣市の湯の児温泉で不知火海（八代海）に沈む夕日と海の幸を味わうなら、家庭的なおもてなしが魅力の「湯の児温泉 松原荘」をはじめとする海辺の宿が選ばれています。",
        "table_title": "湯の児温泉エリアの宿泊施設比較",
        "h2_2": "九州新幹線 新水俣駅からの送迎・タクシー利用",
        "p_2": "九州新幹線「新水俣駅」から湯の児温泉までは車で約10〜15分です。路線バスの本数が限られる時間帯もあるため、電車到着時刻に合わせた送迎の可否を事前に確認しておくとスムーズです。"
    },
    "hotel-private-open-air-bath-24hours-guide": {
        "h2_1": "箱根小涌園 天悠・秩父温泉の客室露天宿比較",
        "p_1": "24時間いつでも好きな時に客室露天風呂へ入れるおこもりステイでは、全室温泉露天風呂付きの「箱根小涌園 天悠（神奈川県）」や、秩父温泉エリア（埼玉県）の露天付き客室が人気です。",
        "table_title": "客室露天風呂付き人気宿の最新比較",
        "h2_2": "24時間入浴可能な温泉と循環・掛け流しの確認",
        "p_2": "客室露天風呂で深夜や早朝も入浴したい場合は、源泉掛け流しか24時間加温循環に対応しているかを予約プラン詳細で確認しておくと、湯温を気にせず好きなタイミングで湯浴みを楽しめます。"
    },
    "noto-airport-pokemon-footbath-guide": {
        "h2_1": "和倉温泉・輪島エリアの復興応援宿泊施設比較",
        "p_1": "石川県能登半島エリア（のと里山空港周辺・和倉温泉・輪島）では、地域の復興とともに営業を再開している温泉宿・ホテルが宿泊客を迎えています。最新の営業・料金状況を整理しました。",
        "table_title": "能登・和倉温泉エリアの宿泊施設最新データ",
        "h2_2": "のと里山空港・JR七尾線利用時の最新交通確認",
        "p_2": "羽田空港からの能登便（のと里山空港）やJR七尾線を利用して訪れる際は、道路状況や路線バス・送迎の運行ダイヤが変更されている場合があるため、予約前に宿の最新お知らせを確認してください。"
    },
    "hotel-smart-tv-youtube-netflix-guide": {
        "h2_1": "博多駅周辺・グランドハイアット福岡の最新比較",
        "p_1": "福岡県博多エリアで客室のスマートテレビや大画面モニターで動画配信を楽しみながら快適に滞在するなら、キャナルシティ博多直結の「グランドハイアット福岡」や博多駅周辺の最新ホテルが人気です。",
        "table_title": "博多・福岡エリアの代表ホテル比較",
        "h2_2": "スマートTVで動画配信サービスを見る際の注意点",
        "p_2": "客室テレビでNetflixやPrime Video等を視聴する場合、ホテル側の共有アカウントではなく自身のアカウントでのログインが必要となるケースが一般的です。チェックアウト時のログアウト忘れにも注意しましょう。"
    },
    "hotel-non-smoking-clean-room-guide": {
        "h2_1": "河口湖温泉・甲府エリアの禁煙クリーン宿比較",
        "p_1": "山梨県内でタバコの匂いが一切しない完全禁煙ルームや空気清浄機完備の清潔な宿を選ぶなら、富士河口湖温泉郷のリゾート宿や甲府駅周辺の禁煙ホテルが安心です。最新料金を比較しました。",
        "table_title": "山梨県（河口湖・甲府）の宿泊施設比較",
        "h2_2": "完全禁煙ルームと「消臭対応」の明確な違い",
        "p_2": "予約時に「禁煙ルーム」が空いていない場合でも、喫煙室の「消臭対応」ではわずかに匂いが残ることがあります。匂いに敏感な方は必ず最初から「全館禁煙」または「禁煙室確約」のプランを選びましょう。"
    },
    "sudomari-room-drinking-local-gourmet-guide": {
        "h2_1": "甲府駅周辺・石和温泉の素泊まり拠点比較",
        "p_1": "山梨県で地元のほうとうや甲州ワインを買い込んで部屋飲み・素泊まりを楽しむなら、駅ビルや商業施設が近い「甲府駅周辺ホテル」や、温泉も楽しめる「石和温泉」の素泊まりプランが便利です。",
        "table_title": "甲府・石和温泉エリアの宿泊施設比較",
        "h2_2": "部屋飲み派のための冷蔵庫・電子レンジ確認",
        "p_2": "甲府駅や石和温泉駅周辺で地酒や惣菜を購入して部屋飲みする場合、客室の冷蔵庫の容量（冷凍室の有無）や館内の電子レンジ・製氷機の有無を楽天トラベルの設備欄でチェックしておくと快適です。"
    },
    "okinawa-luxury-resorts-guide": {
        "h2_1": "ハレクラニ沖縄・オリエンタルホテル沖縄比較",
        "p_1": "沖縄県恩納村・名護エリアの最高級ビーチリゾートを比較するなら、全室オーシャンビューで名高い「ハレクラニ沖縄」と、やんばるの森と東シナ海を一望する「オリエンタルホテル 沖縄リゾート＆スパ」が定番です。",
        "table_title": "沖縄本島北部の高級リゾートホテル比較",
        "h2_2": "那覇空港からのリムジンバスとクラブラウンジ活用",
        "p_2": "那覇空港から恩納村・名護エリアへは車で約70〜90分かかります。空港リムジンバスを使えば運転の負担なくホテル玄関まで直行でき、クラブラウンジ付き客室なら到着後すぐにドリンクを楽しめます。"
    },
    "nachikatsuura-urashima-bokido-cave-bath-guide": {
        "h2_1": "南紀勝浦温泉 ホテル浦島と周辺宿の最新比較",
        "p_1": "和歌山県南紀勝浦温泉のシンボルである天然洞窟風呂「忘帰洞」を擁する「ホテル浦島」をはじめ、マグロの街・勝浦温泉エリアの宿泊施設について最新料金と口コミ評価を比較しました。",
        "table_title": "南紀勝浦温泉エリアの宿泊施設比較",
        "h2_2": "JR紀伊勝浦駅からの専用船乗船と館内移動",
        "p_2": "ホテル浦島へはJR紀伊勝浦駅から徒歩約6〜7分の観光桟橋から専用船（亀丸等）で渡ります。館内は複数の館に分かれて広大なため、チェックイン時に各洞窟風呂への最短ルートを案内図で確認しておきましょう。"
    },
    "yu-kiroro-luxury-condo-hokkaido-stay-guide": {
        "h2_1": "Yu Kiroroとキロロ周辺リゾートの最新料金比較",
        "p_1": "北海道赤井川村のパウダースノーを目の前で楽しめる「Yu Kiroro（ユーキロロ）」は、キッチン付きのラグジュアリーコンドミニアムです。周辺のキロロリゾート宿泊施設と料金・評価を比較しました。",
        "table_title": "キロロエリアの宿泊施設データ比較",
        "h2_2": "新千歳空港・小樽駅からの冬道と食材調達",
        "p_2": "冬季のキロロ周辺は豪雪地帯となるため、新千歳空港やJR小樽築港駅からのリゾートバス利用が安全です。コンドミニアムで自炊する場合は、現地に大型スーパーがないため小樽市内で食材を調達してから向かいましょう。"
    },
    "yugawara-onsen-bungo-retreat-luxury-guide": {
        "h2_1": "湯河原温泉 伊藤屋と文豪ゆかりの宿比較",
        "p_1": "神奈川県湯河原温泉で島崎藤村ゆかりの老舗「伊藤屋」をはじめ、万葉集にも詠まれた名湯と静かな山あいの風情を味わえる湯河原温泉の宿泊施設について最新料金を比較しました。",
        "table_title": "湯河原温泉エリアの宿泊施設比較",
        "h2_2": "JR東海道線 湯河原駅からのバス・徒歩移動",
        "p_2": "東京駅からJR特急踊り子または東海道線で「湯河原駅」へ到着したら、温泉場方面の路線バスで約10〜15分です。温泉街は川沿いに緩やかな坂道が続くため、荷物が多い場合はタクシー利用も便利です。"
    },
    "hotel-humidifier-air-cleaner-dry-guide": {
        "h2_1": "富士河口湖温泉・甲府の加湿空気清浄機完備宿",
        "p_1": "山梨県など内陸部で秋冬の乾燥対策を万全にして快眠するなら、全室に加湿空気清浄機を備えた富士河口湖温泉のリゾートや甲府駅周辺の快適ホテルが安心です。最新データを比較しました。",
        "table_title": "山梨県（河口湖・甲府）の快適快眠ホテル比較",
        "h2_2": "冬場の乾燥対策と加湿器の事前確認ポイント",
        "p_2": "ホテルによっては加湿空気清浄機が「全室常設」ではなく「フロントでの貸出（台数限定）」の場合もあります。乾燥が気になる季節は、予約時の備考欄で加湿器の確約を確認しておくと安心です。"
    },
    "kyoto-ryokan-guide": {
        "h2_1": "嵐山温泉 花伝抄・京都センチュリーホテル比較",
        "p_1": "京都府で和の風情と温泉を味わうなら阪急嵐山駅前の「嵐山温泉 花伝抄」、JR京都駅直結の利便性と洗練された客室を重視するなら「京都センチュリーホテル」が人気です。最新料金を比較しました。",
        "table_title": "京都エリアの人気旅館・ホテル比較",
        "h2_2": "京都駅からの手ぶら観光（キャリーサービス）活用",
        "p_2": "京都市内のバス・電車は観光シーズンに大変混雑するため、大きな荷物を持っての移動は避けたいところです。JR京都駅構内のキャリーサービスやホテルの荷物預かりを活用して身軽に観光しましょう。"
    },
    "kaike-onsen-ocean-front-crab-daisen-guide": {
        "h2_1": "皆生シーサイドホテル・皆生温泉 華水亭の比較",
        "p_1": "鳥取県米子市の皆生温泉で日本海を望む露天風呂と冬の松葉ガニを堪能するなら、全室オーシャンビューの「皆生シーサイドホテル 海の四季」と、自家源泉が自慢の「皆生温泉 華水亭」が人気です。",
        "table_title": "皆生温泉エリアの海辺の名宿比較",
        "h2_2": "JR米子駅・米子空港からの皆生温泉アクセス",
        "p_2": "皆生温泉へはJR米子駅から路線バスで約20分、米子鬼太郎空港からは車で約20分です。冬季は山陰地方も降雪があるため、カニ旅行の際は公共交通機関＋宿の送迎やタクシーの組み合わせが安心です。"
    }
}

report = []
for slug, cfg in configs.items():
    fpath = f"src/data/posts/{slug}.json"
    with open(fpath, "r", encoding="utf-8") as f:
        data = json.load(f)
    if "r23-proper-noun-section" in data.get("review", ""):
        print(f"Skipping {slug}")
        continue
    hotels = get_unique_hotels(slug)
    table_html = make_table(hotels, cfg["table_title"])
    added_html = f"""
<div class="r23-proper-noun-section" style="margin-top: 36px; padding-top: 24px; border-top: 2px solid #e2e8f0;">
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

with open("scratch_r23_posts_report.json", "w", encoding="utf-8") as f:
    json.dump(report, f, ensure_ascii=False, indent=2)
