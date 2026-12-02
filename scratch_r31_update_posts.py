import json
import html as html_lib

with open('scratch_r31_rakuten_evidence.json', 'r', encoding='utf-8') as f:
    evidence = json.load(f)

META = {
    'osaka-famous-takoyaki-kushikatsu-hotels-guide': {
        'h2_1': '難波・道頓堀周辺の大阪グルメ満喫ホテル比較',
        'h2_2': '新大阪駅・関西空港からのミナミ移動ルート',
        'body_1': '大阪府の難波・新世界エリアは、本場のたこ焼きや串カツ、お好み焼きの食べ歩きに最適な拠点です。楽天トラベルAPIで取得した大阪府内の対象施設の最新料金と評価を比較しました。',
        'body_2': '新大阪駅からはOsaka Metro御堂筋線でなんば駅まで約15分、関西国際空港からは南海ラピートで難波駅まで約35分です。道頓堀や通天閣周辺を夜まで楽しむなら難波・心斎橋エリアの宿が便利です。'
    },
    'autumn-koshinetsu-nagano-karuizawa-autumn-guide': {
        'h2_1': '軽井沢・雲場池紅葉周辺の最新ホテル比較',
        'h2_2': '北陸新幹線 軽井沢駅からのレンタサイクル移動',
        'body_1': '長野県軽井沢町は、雲場池や旧軽井沢銀座の紅葉とともに信州そばや高原グルメを楽しめる人気リゾートです。楽天トラベルAPIで取得した長野県内の対象施設の最新料金と評価をまとめました。',
        'body_2': '北陸新幹線・軽井沢駅から雲場池までは徒歩約15分（レンタサイクルで約5分）です。秋の朝は冷え込むため、防寒対策をして早朝の静かな紅葉散策を楽しむのがおすすめです。'
    },
    'setouchiso-sakaide-seto-bridge-udon-guide': {
        'h2_1': '坂出・瀬戸大橋周辺の最新ホテル比較',
        'h2_2': 'JR坂出駅からの讃岐うどん巡りと瀬戸大橋',
        'body_1': '香川県坂出市は、瀬戸大橋の四国側の玄関口として知られ、本場の讃岐うどん名店巡りや瀬戸内海の絶景を楽しめます。楽天トラベルAPIで取得した香川県内の対象施設の最新料金と評価を比較しました。',
        'body_2': 'JR坂出駅は快速マリンライナーの停車駅で、高松駅・岡山駅のどちらからもアクセス良好です。坂出駅周辺の宿を拠点にすると、早朝のうどん店巡りや瀬戸大橋記念公園の観光がスムーズです。'
    },
    'theme-kominka-hidden-luxury-onsen-guide': {
        'h2_1': '古民家・隠れ家高級温泉宿の最新料金比較',
        'h2_2': '古民家リノベーション宿の設備・防寒確認',
        'body_1': '歴史ある古民家を再生した隠れ家温泉宿は、重厚な梁や囲炉裏の趣とプライベートな湯浴みを両立できます。楽天トラベルAPIで取得した対象施設の最新料金と評価をまとめました。',
        'body_2': '古民家宿は山間部や歴史地区に位置することが多く、冬場は足元が冷えやすいため、床暖房や客室露天風呂の有無、最寄駅からの送迎条件を予約前に確認しておくと安心です。'
    },
    'iwate-sake-famous-breweries-guide': {
        'h2_1': '盛岡・岩手銘酒と温泉を楽しむ宿の最新比較',
        'h2_2': 'JR盛岡駅からの酒蔵見学・三大麺巡り',
        'body_1': '岩手県は南部杜氏の里として知られ、盛岡冷麺やじゃじゃ麺、わんこそばとともに銘酒を味わえます。楽天トラベルAPIで取得した岩手県内の対象施設の最新料金と評価を比較しました。',
        'body_2': '東北新幹線・盛岡駅周辺には温泉大浴場付きのホテルやつなぎ温泉へのバス便が揃っており、昼は市内の酒蔵や老舗麺処を巡り、夜は地酒と温泉で寛ぐ滞在に最適です。'
    },
    'yamanashi-katsunuma-grape-isawa-onsen-hotels-guide': {
        'h2_1': '石和温泉・勝沼ワイナリー周辺の最新宿比較',
        'h2_2': 'JR石和温泉駅・勝沼ぶどう郷駅からの周遊',
        'body_1': '山梨県の石和温泉と勝沼エリアは、甲州ワインのワイナリー巡りと美肌の湯を同時に楽しめる人気エリアです。楽天トラベルAPIで取得した山梨県内の対象施設の最新料金と評価をまとめました。',
        'body_2': 'JR中央線特急で新宿から石和温泉駅まで約90分。隣の勝沼ぶどう郷駅からワイナリーを巡った後、石和温泉の宿でほうとうや甲州牛と温泉を満喫するルートが定番です。'
    },
    'tokyo-famous-monjayaki-edomae-sake-hotels-guide': {
        'h2_1': '浅草・月島・都内下町グルメ拠点ホテル比較',
        'h2_2': '月島もんじゃストリートと浅草・東京駅導線',
        'body_1': '東京都の下町エリアは、月島のもんじゃ焼きや江戸前寿司、東京の地酒を気軽に楽しめるグルメ天国です。楽天トラベルAPIで取得した東京都内の対象施設の最新料金と評価を比較しました。',
        'body_2': '東京メトロ有楽町線・都営大江戸線の月島駅や、浅草・神田周辺のホテルを拠点にすると、夜遅くまで下町グルメを味わった後も電車で数分〜徒歩圏内で戻れて便利です。'
    },
    'atsumi-bankokuya-guide': {
        'h2_1': 'あつみ温泉 萬国屋の最新料金と基本情報',
        'h2_2': 'JRあつみ温泉駅からの送迎と朝市散策',
        'body_1': '山形県鶴岡市のあつみ温泉にある「萬国屋」は、創業300年以上の歴史を持つ名旅館として知られています。楽天トラベルAPIで取得した山形県内の対象施設の最新料金と評価をまとめました。',
        'body_2': 'JR羽越本線あつみ温泉駅から宿までは送迎バスで約5分です。温泉街を流れる温海川沿いの散策や、早朝のあつみ温泉朝市も徒歩で気軽に楽しめます。'
    },
    'echigoyuzawa-famous-things-gourmet-hotels-guide': {
        'h2_1': '越後湯沢温泉・新潟銘酒と温泉宿の最新比較',
        'h2_2': '上越新幹線 越後湯沢駅からのぽんしゅ館導線',
        'body_1': '新潟県湯沢町の越後湯沢温泉は、魚沼産コシヒカリやへぎそば、新潟清酒「ぽんしゅ館」の利き酒が楽しめる人気温泉地です。楽天トラベルAPIで取得した新潟県内の対象施設の最新料金と評価を比較しました。',
        'body_2': '上越新幹線で東京から越後湯沢駅まで最速約70分。駅構内にぽんしゅ館や飲食店が集中しているため、駅徒歩圏または送迎付きの温泉宿を選ぶと雪の日でも快適です。'
    },
    'misasa-onsen-radium-healing-crab-guide': {
        'h2_1': '三朝温泉・ラジウム泉と松葉ガニ宿の比較',
        'h2_2': 'JR倉吉駅からの三朝温泉バスと河原風呂',
        'body_1': '鳥取県の三朝温泉は、世界有数の高濃度ラジウム泉と冬の松葉ガニ料理で知られる名湯です。楽天トラベルAPIで取得した鳥取県内の対象施設の最新料金と評価をまとめました。',
        'body_2': 'JR山陰本線・倉吉駅から三朝温泉へは路線バスで約20分です。三徳川沿いの温泉街には無料の足湯や名物の河原風呂があり、浴衣での湯めぐり散策が楽しめます。'
    },
    'yamaguchi-famous-fugu-kawara-sake-hotels-guide': {
        'h2_1': '下関・湯田温泉のふぐと瓦そば満喫宿比較',
        'h2_2': '新山口駅・下関駅からの唐戸市場と湯田温泉',
        'body_1': '山口県は、本場のとらふぐ料理や瓦そば、獺祭などの銘酒と、美肌の湯・湯田温泉が魅力です。楽天トラベルAPIで取得した山口県内の対象施設の最新料金と評価を比較しました。',
        'body_2': '山陽新幹線・新山口駅から湯田温泉駅へはJR山口線で約20分です。下関の唐戸市場でふぐや寿司を楽しんだ後、湯田温泉の宿でゆっくり温まる周遊ルートが人気です。'
    },
    'girls-trip-guide': {
        'h2_1': '女子旅におすすめの温泉・リゾート宿比較',
        'h2_2': '女子旅で重視したいアメニティ・貸切風呂確認',
        'body_1': '美肌温泉や映えるスイーツ、おしゃれな浴衣レンタルなどが揃う宿は女子旅に人気です。楽天トラベルAPIで取得した対象施設の最新料金と評価を比較しました。',
        'body_2': '女子旅では選べる色浴衣やブランドアメニティ、岩盤浴・貸切風呂の有無、駅からの送迎サービスを事前に確認しておくと、荷物を減らして快適に過ごせます。'
    },
    'ibusuki-famous-things-gourmet-hotels-guide': {
        'h2_1': '指宿温泉・砂むし温泉と鹿児島グルメ宿比較',
        'h2_2': 'JR指宿駅からの砂むし会館と知覧・開聞岳',
        'body_1': '鹿児島県指宿市は、天然の砂むし温泉とともに黒豚・かつおのたたき・さつまいもスイーツなどご当地グルメが豊富です。楽天トラベルAPIで取得した鹿児島県内の対象施設の最新料金と評価をまとめました。',
        'body_2': 'JR指宿枕崎線で鹿児島中央駅から指宿駅まで特急「指宿のたまて箱」で約50分。海沿いの温泉宿を拠点に、砂むし体験と開聞岳ドライブを組み合わせるのが定番です。'
    },
    'okinawa-sheraton-halekulani-southern-village-guide': {
        'h2_1': '沖縄恩納村・ラグジュアリーリゾート宿比較',
        'h2_2': '那覇空港からのリムジンバスと恩納村滞在',
        'body_1': '沖縄本島西海岸の恩納村エリアは、エメラルドグリーンの海を望むラグジュアリーリゾートが集まる人気エリアです。楽天トラベルAPIで取得した沖縄県内の対象施設の最新料金と評価を比較しました。',
        'body_2': '那覇空港から恩納村の各リゾートへは空港リムジンバスで約70〜90分です。レンタカーなしでもホテル内のプライベートビーチやプール、スパで充実したリゾートステイが楽しめます。'
    },
    'hirugami-onsen-achi-starry-sky-bihada-guide': {
        'h2_1': '昼神温泉・阿智村星空と美肌の湯宿比較',
        'h2_2': 'ヘブンスそのはらナイトツアーと温泉街移動',
        'body_1': '長野県阿智村の昼神温泉は、「日本一の星空」とトロリとした肌触りの美肌の湯が魅力です。楽天トラベルAPIで取得した長野県内の対象施設の最新料金と評価をまとめました。',
        'body_2': '昼神温泉から富士見台高原ロープウェイ「ヘブンスそのはら」へは車で約15分です。星空ナイトツアーのチケット付き宿泊プランを選ぶと送迎やゴンドラ乗車がスムーズです。'
    },
}

report = []
for slug, meta in META.items():
    path = f'src/data/posts/{slug}.json'
    with open(path, 'r', encoding='utf-8') as f:
        post = json.load(f)

    post.pop('content', None)
    content = post.get('review', '')
    marker = '<section id="r31-proper-noun-section"'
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
        f'\n\n<section id="r31-proper-noun-section" style="margin-top:32px;padding-top:24px;border-top:2px solid #e7e5e4;">\n'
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

with open('scratch_r31_posts_report.json', 'w', encoding='utf-8') as f:
    json.dump(report, f, ensure_ascii=False, indent=2)
