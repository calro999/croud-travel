import json
import html as html_lib

with open('scratch_r30_rakuten_evidence.json', 'r', encoding='utf-8') as f:
    evidence = json.load(f)

META = {
    'winter-yukimi-onsen-illumination-guide': {
        'h2_1': '雪見温泉・冬イルミネーション周辺の宿比較',
        'h2_2': '雪見露天風呂の防寒対策と冬期アクセス',
        'body_1': '冬の澄んだ空気の中で雪景色を眺めながら浸かる雪見温泉とイルミネーションは、冬旅ならではの醍醐味です。楽天トラベルAPIで取得した雪見温泉エリアの最新料金と評価を比較しました。',
        'body_2': '豪雪地帯の温泉宿へはJR駅からの送迎バス利用が安心です。夜のイルミネーション散策は氷点下になることも多いため、滑りにくい防寒靴とカイロを用意しておくと快適です。'
    },
    'tohoku-shinkansen-silver-week-discount-guide': {
        'h2_1': '東北新幹線沿線・仙台駅周辺のホテル比較',
        'h2_2': 'えきねっと早割と新幹線駅徒歩圏宿の選び方',
        'body_1': '東北新幹線を利用した連休旅では、仙台駅など主要新幹線駅の周辺ホテルを拠点にすると各地への移動がスムーズです。楽天トラベルAPIで取得した対象施設の最新料金と評価をまとめました。',
        'body_2': '連休の東北新幹線は指定席が早期に埋まりやすいため、えきねっとの事前割引と駅近ホテルの早割プランを組み合わせて確保しておくのがおすすめです。'
    },
    'okinawa-famous-agu-goya-awamori-hotels-guide': {
        'h2_1': '那覇・沖縄本島のアグー豚と泡盛を楽しむ宿比較',
        'h2_2': 'ゆいレール・国際通り周辺の沖縄グルメ導線',
        'body_1': '沖縄県は、あぐー豚しゃぶしゃぶやゴーヤーチャンプルー、古酒泡盛など地元グルメの宝庫です。楽天トラベルAPIで取得した沖縄県内の対象施設の最新料金と評価を比較しました。',
        'body_2': '那覇空港からゆいレールで県庁前駅や美栄橋駅周辺へ約15分。国際通りや牧志公設市場周辺のホテルを選べば、夜の沖縄料理店巡りも徒歩で気軽に楽しめます。'
    },
    'miyagi-famous-gyutan-matsushima-sake-hotels-guide': {
        'h2_1': '松島温泉・宮城の牛たんと地酒を楽しむ宿比較',
        'h2_2': 'JR仙石線 松島海岸駅からの湾内クルーズ導線',
        'body_1': '宮城県の松島エリアは、日本三景の絶景とともに仙台名物の牛たんや松島牡蠣、宮城の地酒を堪能できます。楽天トラベルAPIで取得した宮城県内の対象施設の最新料金と評価をまとめました。',
        'body_2': 'JR仙台駅から仙石線で松島海岸駅まで約40分。五大堂や瑞巌寺、松島湾観光桟橋は駅から歩いて回れるため、オーシャンビューの温泉宿と組み合わせた1泊2日が人気です。'
    },
    'kurokawa-onsen-ryokan-guide': {
        'h2_1': '黒川温泉の人気旅館・最新料金比較',
        'h2_2': '入湯手形での湯めぐりと九州横断バスアクセス',
        'body_1': '熊本県阿蘇郡の黒川温泉は、渓谷沿いに佇む情緒ある旅館街と「入湯手形」による露天風呂めぐりが魅力です。楽天トラベルAPIで取得した熊本県内の対象施設の最新料金と評価を比較しました。',
        'body_2': '福岡（博多・天神）や熊本市内からは高速バス・九州横断バスでアクセス可能です。温泉街は坂道が多いため、チェックイン時に旅館で入湯手形を購入して徒歩で巡るのが定番です。'
    },
    'yufuin-yunotsubo-street-walking-gourmet-guide': {
        'h2_1': '由布院温泉・湯の坪街道周辺の最新宿比較',
        'h2_2': 'JR由布院駅からの湯の坪街道・金鱗湖ルート',
        'body_1': '大分県の由布院温泉は、湯の坪街道の食べ歩きグルメと金鱗湖の朝霧、由布岳を望む温泉宿が人気です。楽天トラベルAPIで取得した大分県内の対象施設の最新料金と評価をまとめました。',
        'body_2': 'JR由布院駅から湯の坪街道を通って金鱗湖までは徒歩約20〜25分です。日中は観光客で賑わうため、金鱗湖周辺の朝霧を見るなら街道近くの宿での宿泊が便利です。'
    },
    'asamushi-tatsumikan-guide': {
        'h2_1': '浅虫温泉・青森陸奥湾エリアの最新宿比較',
        'h2_2': '青い森鉄道 浅虫温泉駅からの海辺温泉街アクセス',
        'body_1': '青森県の浅虫温泉は、陸奥湾に沈む夕日と青森の新鮮な海の幸を楽しめる「青森の奥座敷」です。楽天トラベルAPIで取得した青森県内の対象施設の最新料金と評価を比較しました。',
        'body_2': 'JR青森駅から青い森鉄道で浅虫温泉駅まで約20分。駅前に道の駅「ゆ〜さ浅虫」や足湯があり、温泉街の旅館へも徒歩圏内でアクセスできます。'
    },
    'obon-lastminute-couples-family-guide': {
        'h2_1': 'お盆・直前予約で選べるリゾート温泉宿比較',
        'h2_2': 'お盆期間の直前キャンセル枠・家族向け設備確認',
        'body_1': 'お盆や連休の直前でも、キャンセル拾いや直前プランを活用すればカップルや家族で楽しめる温泉リゾートが見つかります。楽天トラベルAPIで取得した対象施設の最新料金と評価をまとめました。',
        'body_2': 'お盆時期は高速道路の渋滞や駐車場の混雑が起きやすいため、電車＋送迎バスで移動できる宿や、館内で食事・アクティビティが完結するリゾート施設が安心です。'
    },
    'aichi-famous-hitsumabushi-miso-sake-hotels-guide': {
        'h2_1': '名古屋駅・愛知のひつまぶし満喫ホテル比較',
        'h2_2': 'JR名古屋駅・栄エリアからの名古屋めし巡り',
        'body_1': '愛知県名古屋市は、ひつまぶしや味噌カツ、手羽先などの名古屋めしと、出張・観光どちらにも使いやすいホテルが充実しています。楽天トラベルAPIで取得した愛知県内の対象施設の最新料金と評価を比較しました。',
        'body_2': '新幹線が発着する名古屋駅周辺や地下鉄東山線沿いの栄エリアに宿泊すれば、熱田神宮や大須商店街、名駅地下街の老舗うなぎ店へもスムーズに移動できます。'
    },
    'historic-mikiya-hyakuhachiji-ryokan-guide': {
        'h2_1': '城崎温泉・登録有形文化財 三木屋の最新情報',
        'h2_2': 'JR城崎温泉駅からの外湯めぐりと日本庭園',
        'body_1': '兵庫県豊岡市の城崎温泉にある「登録有形文化財の宿 三木屋」は、志賀直哉ゆかりの名旅館として知られています。楽天トラベルAPIで取得した兵庫県内の対象施設の最新料金と評価をまとめました。',
        'body_2': 'JR城崎温泉駅から木屋町小路を通って徒歩約15分。宿の日本庭園を眺めながら寛いだ後は、浴衣姿で7つの外湯めぐりを楽しめます。'
    },
    'newyear-onsen-reservation-crowd-avoidance-guide': {
        'h2_1': '年末年始の穴場温泉宿・最新料金比較',
        'h2_2': '年末年始の混雑回避と事前予約タイミング',
        'body_1': '年末年始を温泉でゆっくり過ごすなら、主要観光地から少し離れた穴場エリアや客室数の落ち着いた宿が狙い目です。楽天トラベルAPIで取得した対象施設の最新料金と評価を比較しました。',
        'body_2': '年末年始プランは夏〜秋に予約が集中しますが、12月上旬のキャンセル料発生直前に空きが出ることもあります。初詣スポットへのアクセスもあわせて確認しておきましょう。'
    },
    'kirishima-onsen-doroyu-sulfur-springs-guide': {
        'h2_1': '霧島温泉・硫黄泉と泥湯エリアの最新宿比較',
        'h2_2': '鹿児島空港・JR霧島神宮駅からの温泉郷移動',
        'body_1': '鹿児島県の霧島温泉郷は、濃厚な硫黄泉や泥湯、霧島連山の雄大な自然を満喫できる南九州の名湯地です。楽天トラベルAPIで取得した鹿児島県内の対象施設の最新料金と評価をまとめました。',
        'body_2': '鹿児島空港から霧島温泉郷までは路線バスで約30〜40分です。霧島神宮への参拝とあわせて、泉質の異なる温泉宿の湯めぐりを楽しめます。'
    },
    'autumn-november-matsushima-entuuin-kaki-guide': {
        'h2_1': '松島・円通院紅葉と牡蠣シーズン宿の比較',
        'h2_2': '11月の松島紅葉ライトアップと牡蠣小屋巡り',
        'body_1': '11月の松島は、円通院の幻想的な紅葉ライトアップと旬を迎える松島牡蠣の食べ比べが同時に楽しめるベストシーズンです。楽天トラベルAPIで取得した宮城県内の対象施設の最新料金と評価を比較しました。',
        'body_2': '円通院のライトアップは夕方から混雑するため、松島海岸駅周辺に宿泊して徒歩で向かうと帰りの電車待ちを気にせずゆっくり鑑賞できます。'
    },
    'tsukahara-onsen-yufuin-yakuto-guide': {
        'h2_1': '塚原温泉・由布院周辺の薬湯・名湯宿比較',
        'h2_2': '由布院駅からの塚原温泉 火口乃泉アクセス',
        'body_1': '大分県由布市の塚原温泉は、日本三大薬湯の一つに数えられる強酸性の名湯です。周辺の由布院温泉エリアの宿と組み合わせることで快適な温泉旅が楽しめます。楽天トラベルAPIで取得した大分県内の対象施設の最新料金と評価をまとめました。',
        'body_2': '塚原温泉 火口乃泉へはJR由布院駅から車で約20分です。山間部に位置するため、日帰りで薬湯を体験し、宿泊は設備の整った由布院温泉街の宿を選ぶプランも人気です。'
    },
    'autumn-kyushu-kagoshima-kirishima-beef-guide': {
        'h2_1': '鹿児島・霧島黒牛と温泉を味わう宿比較',
        'h2_2': '霧島温泉郷での鹿児島黒牛グルメと周遊ルート',
        'body_1': '鹿児島県霧島エリアでは、きめ細かな肉質が特徴の鹿児島黒牛や黒豚と、効能豊かな霧島温泉を同時に堪能できます。楽天トラベルAPIで取得した鹿児島県内の対象施設の最新料金と評価をまとめました。',
        'body_2': '霧島温泉市場周辺で温泉卵やご当地グルメを楽しみつつ、夜は宿の会席料理や鉄板焼きで霧島黒牛を味わう贅沢な滞在がおすすめです。'
    },
}

report = []
for slug, meta in META.items():
    path = f'src/data/posts/{slug}.json'
    with open(path, 'r', encoding='utf-8') as f:
        post = json.load(f)

    post.pop('content', None)
    content = post.get('review', '')
    marker = '<section id="r30-proper-noun-section"'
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
        f'\n\n<section id="r30-proper-noun-section" style="margin-top:32px;padding-top:24px;border-top:2px solid #e7e5e4;">\n'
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

with open('scratch_r30_posts_report.json', 'w', encoding='utf-8') as f:
    json.dump(report, f, ensure_ascii=False, indent=2)
