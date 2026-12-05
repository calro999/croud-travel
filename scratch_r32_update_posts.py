import json
import html as html_lib

with open('scratch_r32_rakuten_evidence.json', 'r', encoding='utf-8') as f:
    evidence = json.load(f)

META = {
    'sado-island-gold-mine-world-heritage-hotels-guide': {
        'h2_1': '佐渡金山周辺・佐渡島内の最新ホテル比較',
        'h2_2': '両津港・小木港からの佐渡汽船と島内移動',
        'body_1': '新潟県佐渡市は、世界遺産「佐渡島の金山」の見学とともに、佐渡沖の寒ブリや南蛮エビなどの海鮮グルメを満喫できます。楽天トラベルAPIで取得した新潟県内の対象施設の最新料金と評価を比較しました。',
        'body_2': '新潟港から佐渡汽船ジェットフォイルで両津港まで約67分です。相川地区の佐渡金山までは両津港から車で約50分かかるため、レンタカーや定期観光バスの事前予約が便利です。'
    },
    'unazuki-kurobe-gorge-trolley-ryokan-guide': {
        'h2_1': '宇奈月温泉・黒部峡谷トロッコ周辺宿比較',
        'h2_2': '富山地方鉄道 宇奈月温泉駅からのトロッコ導線',
        'body_1': '富山県黒部市の宇奈月温泉は、黒部峡谷トロッコ電車の玄関口であり、透明度の高い美肌の湯と富山湾の幸が魅力です。楽天トラベルAPIで取得した富山県内の対象施設の最新料金と評価をまとめました。',
        'body_2': '北陸新幹線・黒部宇奈月温泉駅から富山地方鉄道（新黒部駅〜宇奈月温泉駅）で約25分。トロッコ電車の始発駅「宇奈月駅」までは温泉街から徒歩約5分とアクセス抜群です。'
    },
    'himi-onsen-tateyama-view-buri-guide': {
        'h2_1': '氷見温泉郷・ひみ寒ぶりと立山連峰宿比較',
        'h2_2': 'JR氷見駅・ひみ番屋街からの温泉街アクセス',
        'body_1': '富山県氷見市の氷見温泉郷は、冬の王様「ひみ寒ぶり」や富山湾越しの立山連峰の絶景を楽しめる名湯地です。楽天トラベルAPIで取得した富山県内の対象施設の最新料金と評価を比較しました。',
        'body_2': 'JR氷見線・氷見駅から海岸沿いの温泉宿や「ひみ番屋街」へは車・バスで約10〜15分です。早朝の氷見漁港のセリ見学や朝風呂からの立山連峰の眺望は宿泊者ならではの特権です。'
    },
    'iseshima-oceanview-hotel-guide': {
        'h2_1': '伊勢志摩・オーシャンビュー温泉宿の比較',
        'h2_2': '近鉄賢島駅・鳥羽駅からの英虞湾クルーズ',
        'body_1': '三重県の伊勢志摩エリアは、英虞湾や的矢湾を望むオーシャンビューの宿と、伊勢海老・松阪牛・的矢かきなどの豪華グルメが揃います。楽天トラベルAPIで取得した三重県内の対象施設の最新料金と評価をまとめました。',
        'body_2': '近鉄特急「しまかぜ」等で賢島駅・鳥羽駅へアクセスでき、多くのリゾートホテルが駅からの無料送迎バスを運行しています。伊勢神宮参拝と組み合わせた1泊2日が人気です。'
    },
    'takeo-onsen-romon-saga-beef-guide': {
        'h2_1': '武雄温泉・楼門周辺と佐賀牛を味わう宿比較',
        'h2_2': '西九州新幹線 武雄温泉駅からの楼門・図書館',
        'body_1': '佐賀県武雄市の武雄温泉は、朱塗りの楼門がシンボルの歴史ある温泉地で、A5ランクの佐賀牛料理も人気です。楽天トラベルAPIで取得した佐賀県内の対象施設の最新料金と評価を比較しました。',
        'body_2': '西九州新幹線・武雄温泉駅から温泉街のシンボル「武雄温泉楼門」までは徒歩約15分です。武雄市図書館や御船山楽園へも近く、徒歩とタクシーで効率よく巡れます。'
    },
    'pet-friendly-hotel-guide': {
        'h2_1': 'ペットと泊まれる温泉宿・最新料金比較',
        'h2_2': '愛犬同伴宿泊時のワクチン証明・設備確認',
        'body_1': '愛犬と一緒に客室で過ごし、温泉や食事も楽しめるペット同伴可の宿は年々充実しています。楽天トラベルAPIで取得した対象施設の最新料金と評価をまとめました。',
        'body_2': 'ペット同伴宿泊では狂犬病・混合ワクチン接種証明書の持参が必須となる施設がほとんどです。ドッグランの有無や食事会場への同伴可否も予約前に確認しておきましょう。'
    },
    'shimanami-kaido-imabari-onsen-hotels-guide': {
        'h2_1': 'しまなみ海道・今治エリアの最新ホテル比較',
        'h2_2': 'JR今治駅からのレンタサイクル・来島海峡',
        'body_1': '愛媛県今治市は、サイクリストの聖地「しまなみ海道」の四国側拠点であり、今治焼鳥や鯛めしなどのご当地グルメも豊富です。楽天トラベルAPIで取得した愛媛県内の対象施設の最新料金と評価を比較しました。',
        'body_2': 'JR今治駅周辺にはサイクリスト向けの設備を整えたホテルが多く、サンライズ糸山でのレンタサイクル貸出と組み合わせて来島海峡大橋の絶景サイクリングを楽しめます。'
    },
    'kamogawakan-boso-ocean-view-spa-guide': {
        'h2_1': '鴨川温泉・鴨川館の最新料金と基本情報',
        'h2_2': 'JR安房鴨川駅からの送迎と鴨川シーワールド',
        'body_1': '千葉県鴨川市の「鴨川館」は、屋上温泉ぷーろや自家源泉の潮騒の湯、房総の海の幸を楽しめる人気旅館です。楽天トラベルAPIで取得した千葉県内の対象施設の最新料金と評価をまとめました。',
        'body_2': 'JR外房線・安房鴨川駅から鴨川館までは無料送迎バスで約5分、鴨川シーワールドへは徒歩約3分の好立地です。家族旅行でも移動の負担なく滞在できます。'
    },
    'autumn-shikoku-ehime-mikan-gourmet-guide': {
        'h2_1': '愛媛・道後温泉と旬のみかんグルメ宿比較',
        'h2_2': '伊予鉄道 道後温泉駅からの商店街・蛇口みかん',
        'body_1': '愛媛県の秋から冬にかけては、温州みかんや紅まどんななど多彩な柑橘グルメと、日本三古湯・道後温泉の湯めぐりが楽しめます。楽天トラベルAPIで取得した愛媛県内の対象施設の最新料金と評価を比較しました。',
        'body_2': 'JR松山駅から伊予鉄道の路面電車で道後温泉駅まで約25分。道後ハイカラ通りにはみかんジュースの飲み比べ店が並び、道後温泉本館の入浴とあわせて気軽に楽しめます。'
    },
    'sado-island-gold-mine-sunset-hotels-guide': {
        'h2_1': '佐渡・日本海の夕日と温泉を楽しむ宿比較',
        'h2_2': '佐渡西海岸の夕日スポットと温泉宿の選び方',
        'body_1': '佐渡島の西海岸（相川・真野湾エリア）は、日本海に沈む雄大な夕日を望む温泉宿が点在しています。楽天トラベルAPIで取得した新潟県内の対象施設の最新料金と評価をまとめました。',
        'body_2': '佐渡金山や北沢浮遊選鉱場跡の見学後、夕方までに西海岸沿いの宿へチェックインすれば、客室や露天風呂から日本海のサンセットをゆっくり鑑賞できます。'
    },
    'hotel-greenhill-kagoshima-stay-guide': {
        'h2_1': '鹿児島・ホテルグリーンヒルの最新料金情報',
        'h2_2': '市比野温泉エリアへの車・バスアクセス',
        'body_1': '鹿児島県薩摩川内市の市比野温泉にある「ホテルグリーンヒル」は、美肌の湯として親しまれる天然温泉と自然豊かな環境が魅力です。楽天トラベルAPIで取得した鹿児島県内の対象施設の最新料金と評価をまとめました。',
        'body_2': '九州新幹線・川内駅から車で約25分、鹿児島空港からは車で約45分です。薩摩川内エリアの観光やゴルフ・合宿の拠点としても利用しやすい落ち着いた立地です。'
    },
    'ibusuki-royal-hotel-ocean-view-guide': {
        'h2_1': '指宿ロイヤルホテルの最新料金と基本情報',
        'h2_2': '錦江湾オーシャンビューと砂むし会館アクセス',
        'body_1': '鹿児島県指宿市の「指宿ロイヤルホテル」は、全室から錦江湾を望むオーシャンビューと露天風呂、薩摩の旬の会席料理が人気です。楽天トラベルAPIで取得した鹿児島県内の対象施設の最新料金と評価をまとめました。',
        'body_2': 'JR指宿駅から車で約5分。砂むし会館「砂楽」へのアクセスも良く、海を眺めながらゆったりとしたリゾート温泉ステイを満喫できます。'
    },
    'nanjo-sefa-utaki-hyakuna-garan-resort-hotels-guide': {
        'h2_1': '沖縄南城・百名伽藍周辺のリゾート宿比較',
        'h2_2': '那覇空港からの斎場御嶽・南城市ドライブ',
        'body_1': '沖縄県南城市は、世界遺産「斎場御嶽」や久高島を望む神聖な海景と、静かな隠れ家リゾートが魅力です。楽天トラベルAPIで取得した沖縄県内の対象施設の最新料金と評価を比較しました。',
        'body_2': '那覇空港から南城市エリアへは車で約40〜50分です。奥武島の天ぷらや知念岬公園の絶景を巡りながら、南部ならではの落ち着いたリゾート滞在を楽しめます。'
    },
    'autumn-hokkaido-shikotsuko-gourmet-guide': {
        'h2_1': '北海道・支笏湖温泉の紅葉とグルメ宿比較',
        'h2_2': '新千歳空港からの支笏湖温泉バスアクセス',
        'body_1': '北海道千歳市の支笏湖温泉は、日本屈指の透明度を誇る支笏湖の絶景と、名物のヒメマス（チップ）料理、とろみのある美人の湯が人気です。楽天トラベルAPIで取得した北海道内の対象施設の最新料金と評価をまとめました。',
        'body_2': '新千歳空港から北海道中央バスで支笏湖温泉まで約55分とアクセスが良く、道外からの旅行でも初日や最終日に組み込みやすい温泉地です。'
    },
    'itoshima-futamigaura-sunset-ocean-hotels-guide': {
        'h2_1': '福岡・糸島二見ヶ浦周辺の最新ホテル比較',
        'h2_2': 'JR筑前前原駅からの糸島サンセットロード',
        'body_1': '福岡県糸島市の桜井二見ヶ浦エリアは、海上の白い鳥居と夫婦岩、おしゃれな海辺カフェや糸島産牡蠣・鮮魚が人気です。楽天トラベルAPIで取得した福岡県内の対象施設の最新料金と評価を比較しました。',
        'body_2': '博多駅や福岡空港から地下鉄空港線・JR筑肥線直通で筑前前原駅まで約40分。駅からは昭和バスやレンタカーで二見ヶ浦方面へアクセスできます。'
    },
}

report = []
for slug, meta in META.items():
    path = f'src/data/posts/{slug}.json'
    with open(path, 'r', encoding='utf-8') as f:
        post = json.load(f)

    post.pop('content', None)
    content = post.get('review', '')
    marker = '<section id="r32-proper-noun-section"'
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
        addr = html_lib.escape(h.get('address') or ((h.get('address1') or '') + (h.get('address2') or '')))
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
        f'\n\n<section id="r32-proper-noun-section" style="margin-top:32px;padding-top:24px;border-top:2px solid #e7e5e4;">\n'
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

with open('scratch_r32_posts_report.json', 'w', encoding='utf-8') as f:
    json.dump(report, f, ensure_ascii=False, indent=2)
