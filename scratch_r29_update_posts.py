import json
import html as html_lib

with open('scratch_r29_rakuten_evidence.json', 'r', encoding='utf-8') as f:
    evidence = json.load(f)

META = {
    'summer-vacation-autumn-holidays-lastminute-hotels-guide': {
        'h2_1': '連休・直前予約で狙い目の温泉リゾート比較',
        'h2_2': '直前割・キャンセル待ちを活かす予約のコツ',
        'body_1': '夏休みや秋の連休直前でも、キャンセル枠や直前プランを活用すれば人気温泉リゾートをお得に予約できます。楽天トラベルAPIで取得した対象施設の最新最安料金と評価を比較しました。',
        'body_2': '直前予約では宿泊日の2〜3日前にキャンセル料発生前の空き枠が出やすいため、駅近や送迎付きなどアクセスしやすい宿を候補に入れておくとスムーズです。'
    },
    'silverweek-shinkansen-discount-hotels-guide': {
        'h2_1': '新幹線駅近・連休向けおすすめホテル比較',
        'h2_2': '新幹線パック・早割と駅徒歩圏ホテルの選び方',
        'body_1': 'シルバーウィークなどの連休は、新幹線駅近くのホテルを拠点にすることで移動時間を短縮し、観光やグルメに時間を充てられます。楽天トラベルAPIで取得した駅近施設の最新料金と評価をまとめました。',
        'body_2': '連休期間中は新幹線と宿泊のセットプランや事前決済割引がお得になりやすいため、改札からの徒歩分数や荷物預かりサービスの有無もあわせて確認しておきましょう。'
    },
    'wakayama-famous-kue-maguro-sake-hotels-guide': {
        'h2_1': '白浜温泉・紀州クエと生マグロ宿の最新比較',
        'h2_2': 'JR白浜駅・南紀白浜空港からの温泉街アクセス',
        'body_1': '和歌山県の白浜温泉エリアは、幻の高級魚クエや勝浦の生マグロ、熊野の地酒を堪能できる食の宝庫です。楽天トラベルAPIで取得した和歌山県内の対象施設の最新料金と評価を比較しました。',
        'body_2': 'JR白浜駅から白浜温泉街へは明光バスで約15分、南紀白浜空港からは約10分とアクセスが良く、とれとれ市場や千畳敷・三段壁への周遊にも便利です。'
    },
    'autumn-tokai-hida-beef-matsutake-guide': {
        'h2_1': '飛騨高山温泉・飛騨牛と秋の味覚宿の比較',
        'h2_2': 'JR高山駅からの古い町並み・朝市徒歩ルート',
        'body_1': '岐阜県飛騨エリアは、A5ランクの飛騨牛や秋の松茸料理、風情ある温泉宿が揃っています。楽天トラベルAPIで取得した岐阜県内の対象施設の最新料金と評価をまとめました。',
        'body_2': 'JR高山駅から古い町並み（さんまち通り）や宮川朝市へは徒歩約10〜15分です。白川郷方面への濃飛バスも高山駅隣接のバスターミナルから発着しています。'
    },
    'ibaraki-famous-natta-angko-sake-hotels-guide': {
        'h2_1': '大洗温泉・茨城あんこう鍋と地酒宿の比較',
        'h2_2': 'JR水戸駅・大洗鹿島線からの海岸エリア移動',
        'body_1': '茨城県の大洗・水戸エリアは、冬の味覚あんこう鍋や常陸秋そば、納豆グルメ、茨城の地酒が楽しめます。楽天トラベルAPIで取得した茨城県内の対象施設の最新料金と評価を比較しました。',
        'body_2': 'JR水戸駅から鹿島臨海鉄道大洗鹿島線で大洗駅まで約15分です。大洗磯前神社やアクアワールド大洗、那珂湊おさかな市場を巡るなら海岸沿いの宿が便利です。'
    },
    'tokushima-famous-naruto-sudachi-sake-hotels-guide': {
        'h2_1': '鳴門温泉・阿波尾鶏と鳴門鯛の宿最新比較',
        'h2_2': '鳴門駅・高速鳴門バス停からの渦潮アクセス',
        'body_1': '徳島県の鳴門エリアは、鳴門の渦潮の絶景とともに鳴門鯛、すだち、阿波尾鶏などのご当地グルメが魅力です。楽天トラベルAPIで取得した徳島県内の対象施設の最新料金と評価をまとめました。',
        'body_2': 'JR鳴門駅や高速鳴門バス停から大塚国際美術館・渦の道方面へは路線バスで約15〜20分です。関西方面からは明石海峡大橋経由の高速バスも本数が多く便利です。'
    },
    'theme-glamping-bonfire-dome-tent-guide': {
        'h2_1': '焚き火・ドームテント付きグランピング比較',
        'h2_2': 'ドームテント宿泊時の冷暖房・焚き火設備確認',
        'body_1': '冷暖房完備のドームテントと夜の焚き火体験がセットになったグランピングは、季節を問わず快適にアウトドアを楽しめます。楽天トラベルAPIで取得した対象施設の最新料金と評価を比較しました。',
        'body_2': 'ドームテントは断熱性が高いものの、秋冬は焚き火スペースの風よけや防寒着、専用トイレ・シャワールームが各棟に付いているかを予約前に確認しておくと安心です。'
    },
    'okunikko-yumoto-onsen-sulfur-springs-guide': {
        'h2_1': '奥日光湯元温泉・白濁硫黄泉の宿最新比較',
        'h2_2': '東武日光駅からの湯元温泉行きバスと標高対策',
        'body_1': '栃木県の奥日光湯元温泉は、標高約1,480mに位置する白濁の硫黄泉が自慢の名湯です。楽天トラベルAPIで取得した栃木県内の対象施設の最新料金と評価をまとめました。',
        'body_2': '東武日光駅・JR日光駅から東武バス「湯元温泉」行きで約80分です。平地より気温が約8〜10度低いため、秋以降は防寒着の準備と、冬季のスタッドレスタイヤ装備が必須です。'
    },
    'autumn-kanto-matsutake-gourmet-guide': {
        'h2_1': '関東・松茸会席と秋の味覚温泉宿の最新比較',
        'h2_2': '都心から2時間圏内の秋グルメ温泉宿の選び方',
        'body_1': '関東近郊の温泉地では、秋限定の松茸土瓶蒸しや松茸ご飯を味わえる会席プランが人気です。楽天トラベルAPIで取得した関東圏内の対象施設の最新料金と評価を比較しました。',
        'body_2': '箱根・伊豆・群馬・栃木方面は新宿や東京駅から特急列車や新幹線で1〜2時間圏内です。松茸プランは提供期間が限られるため、プラン名と食事内容を事前に確認して予約しましょう。'
    },
    'kagoshima-famous-kurobuta-shochu-hotels-guide': {
        'h2_1': '鹿児島温泉・黒豚と本格焼酎を楽しむ宿比較',
        'h2_2': '鹿児島中央駅からの市電移動と天文館アクセス',
        'body_1': '鹿児島県は、黒豚しゃぶしゃぶや鹿児島ラーメン、豊富な本格芋焼酎と天然温泉が揃う南九州の拠点です。楽天トラベルAPIで取得した鹿児島県内の対象施設の最新料金と評価をまとめました。',
        'body_2': '九州新幹線・鹿児島中央駅から繁華街の天文館へは市電で約10分です。桜島フェリー乗り場や城山展望台へのアクセスも良く、温泉大浴場付きの駅近・天文館周辺ホテルが便利です。'
    },
    'hokkaido-summer-resorts-guide': {
        'h2_1': '北海道リゾート・富良野トマム周辺宿比較',
        'h2_2': '新千歳空港・旭川空港からのリゾート周遊ルート',
        'body_1': '北海道の高原・自然リゾートは、爽やかな気候の中で雲海テラスや花畑、北海道グルメを満喫できます。楽天トラベルAPIで取得した北海道内の対象施設の最新料金と評価を比較しました。',
        'body_2': '新千歳空港からトマムへはJR特急で約90分、旭川空港から富良野・美瑛エリアへはバスや車で約1時間です。広大なエリアのため、連泊して周辺スポットを巡るプランがおすすめです。'
    },
    'hotel-wifi-speed-remote-work-guide': {
        'h2_1': '高速Wi-Fi・ワーケーション対応ホテルの比較',
        'h2_2': 'リモートワーク向け客室デスクと電源設備の確認',
        'body_1': '仕事と休暇を両立するワーケーションでは、安定した高速Wi-Fiと作業しやすいデスク環境が重要です。楽天トラベルAPIで取得したワーケーション対応施設の最新料金と評価を比較しました。',
        'body_2': 'オンライン会議が多い場合は、客室内の有線LANポートの有無やコワーキングラウンジの営業時間、チェックアウト後のラウンジ利用可否を事前に確認しておくと安心です。'
    },
    'nara-specialty-gourmet-hotels-guide': {
        'h2_1': '奈良温泉・大和牛と柿の葉寿司の宿最新比較',
        'h2_2': '近鉄奈良駅・JR奈良駅からのならまち散策導線',
        'body_1': '奈良県は、大和牛や三輪そうめん、柿の葉寿司などの伝統グルメと、世界遺産周辺の落ち着いた宿が魅力です。楽天トラベルAPIで取得した奈良県内の対象施設の最新料金と評価をまとめました。',
        'body_2': '近鉄奈良駅から興福寺・奈良公園・ならまちエリアへは徒歩5〜15分圏内です。早朝の静かな東大寺や春日大社を散策するなら、駅周辺または公園近くの宿が便利です。'
    },
    'furano-biei-famous-things-hotels-guide': {
        'h2_1': '富良野・美瑛エリア人気ホテルの最新料金比較',
        'h2_2': 'JR富良野駅・美瑛駅からのパッチワークの路移動',
        'body_1': '北海道の富良野・美瑛エリアは、ラベンダー畑や青い池の絶景、富良野メロンやカレーなどのご当地グルメが人気です。楽天トラベルAPIで取得した北海道内の対象施設の最新料金と評価を比較しました。',
        'body_2': 'JR富良野線（富良野駅・美瑛駅）や観光周遊バスでも巡れますが、青い池や白ひげの滝、丘陵地帯を効率よく回るならレンタカーや宿の送迎プランの活用が便利です。'
    },
    'hanamaki-onsen-rose-bath-kenji-guide': {
        'h2_1': '花巻温泉・バラ風呂と宮沢賢治ゆかりの宿比較',
        'h2_2': 'JR新花巻駅からの無料シャトルバスと童話村',
        'body_1': '岩手県の花巻温泉郷は、名物のバラ風呂や豊かな自然、宮沢賢治記念館・童話村などの文化スポットが魅力です。楽天トラベルAPIで取得した岩手県内の対象施設の最新料金と評価をまとめました。',
        'body_2': '東北新幹線・新花巻駅から花巻温泉までは宿泊者向けの無料送迎バスで約20分です。花巻温泉郷内の連絡通路で複数館の湯めぐりを楽しめる宿もあり、ゆったり滞在できます。'
    },
}

report = []
for slug, meta in META.items():
    path = f'src/data/posts/{slug}.json'
    with open(path, 'r', encoding='utf-8') as f:
        post = json.load(f)

    post.pop('content', None)
    content = post.get('review', '')
    marker = '<section id="r29-proper-noun-section"'
    if marker in content:
        content = content[:content.index(marker)].rstrip()

    hotels = evidence.get(slug, {}).get('hotels', [])
    rows = []
    adopted = []
    for h in hotels:
        name = html_lib.escape(h['hotelName'])
        adopted.append(h['hotelName'])
        charge = f"¥{int(h['hotelMinCharge']):,}〜" if h.get('hotelMinCharge') else '要確認'
        rev = f"★{h['reviewAverage']}" if h.get('reviewAverage') else '—'
        addr = html_lib.escape((h.get('address1') or '') + (h.get('address2') or ''))
        url = html_lib.escape(h.get('hotelInformationUrl') or '#')
        rows.append(
            f'<tr>'
            f'<td style="padding:10px;border-bottom:1px solid #e7e5e4;font-weight:700;"><a href="{url}" target="_blank" rel="noopener noreferrer nofollow" style="color:#0f766e;text-decoration:underline;">{name}</a></td>'
            f'<td style="padding:10px;border-bottom:1px solid #e7e5e4;white-space:nowrap;">{charge}</td>'
            f'<td style="padding:10px;border-bottom:1px solid #e7e5e4;white-space:nowrap;">{rev}</td>'
            f'<td style="padding:10px;border-bottom:1px solid #e7e5e4;font-size:13px;color:#57534e;">{addr}</td>'
            f'</tr>'
        )

    table_html = (
        '<div style="overflow-x:auto;margin:16px 0;">'
        '<table style="width:100%;border-collapse:collapse;font-size:14px;background:#fff;border:1px solid #e7e5e4;border-radius:8px;">'
        '<thead><tr style="background:#f5f5f4;text-align:left;">'
        '<th style="padding:10px;border-bottom:2px solid #d6d3d1;">施設名</th>'
        '<th style="padding:10px;border-bottom:2px solid #d6d3d1;">最安目安</th>'
        '<th style="padding:10px;border-bottom:2px solid #d6d3d1;">評価</th>'
        '<th style="padding:10px;border-bottom:2px solid #d6d3d1;">所在地</th>'
        '</tr></thead>'
        f'<tbody>{"".join(rows)}</tbody>'
        '</table></div>'
    ) if rows else ''

    addition = (
        f'\n\n<section id="r29-proper-noun-section" style="margin-top:32px;padding-top:24px;border-top:2px solid #e7e5e4;">\n'
        f'<h2>{meta["h2_1"]}</h2>\n'
        f'<p>{meta["body_1"]}</p>\n'
        f'{table_html}\n'
        f'<h2>{meta["h2_2"]}</h2>\n'
        f'<p>{meta["body_2"]}</p>\n'
        f'</section>'
    )

    post['review'] = content + addition
    with open(path, 'w', encoding='utf-8') as f:
        json.dump(post, f, ensure_ascii=False, indent=2)

    added_chars = len(addition)
    report.append([slug, added_chars, bool(rows), adopted])
    print(f'Updated {slug}: +{added_chars} chars, hotels={len(adopted)}')

with open('scratch_r29_posts_report.json', 'w', encoding='utf-8') as f:
    json.dump(report, f, ensure_ascii=False, indent=2)
