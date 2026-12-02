import json
import os
import html as html_lib

with open('scratch_r28_rakuten_evidence.json', 'r', encoding='utf-8') as f:
    evidence = json.load(f)

META = {
    'autumn-tohoku-yonezawagyu-sukiyaki-guide': {
        'h2_1': '小野川温泉・米沢駅周辺の最新料金比較',
        'h2_2': 'JR米沢駅からの小野川温泉バス移動と米沢牛',
        'body_1': '山形県米沢市の小野川温泉や米沢駅周辺は、本場の米沢牛すき焼きやしゃぶしゃぶを味わう拠点として人気です。楽天トラベルAPIで取得した山形県内の対象宿泊施設の最新最安料金と評価を比較しました。',
        'body_2': 'JR米沢駅から小野川温泉へは山交バスで約25分です。冬季は積雪により道路状況が変化するため、送迎の有無や駅からのバス時刻を事前に確認しておくと安心です。'
    },
    'fukui-famous-echizen-crab-sauce-sake-hotels-guide': {
        'h2_1': 'あわら温泉・グランディア芳泉の最新比較',
        'h2_2': '北陸新幹線 芦原温泉駅からの周遊アクセス',
        'body_1': '福井県のあわら温泉エリアは、冬の越前ガニやソースカツ丼、地酒を楽しむ滞在に最適です。楽天トラベルAPIで取得した福井県内の対象施設の最新料金とクチコミ評価をまとめました。',
        'body_2': '北陸新幹線の芦原温泉駅から温泉街へは送迎バスや路線バスで約10〜15分とアクセス良好です。東尋坊や永平寺方面への周遊にも便利な立地です。'
    },
    'autumn-kyushu-beppu-seafood-guide': {
        'h2_1': '別府温泉 杉乃井ホテル・亀の井の最新比較',
        'h2_2': 'JR別府駅からの鉄輪温泉・関あじ関さば導線',
        'body_1': '大分県別府市は、豊富な湯量と関あじ・関さば・とり天などの九州グルメが魅力です。楽天トラベルAPIで取得した大分県内の対象施設の最新料金と評価を比較しました。',
        'body_2': 'JR別府駅を起点に、観海寺エリアや鉄輪温泉へは路線バスが頻発しています。地獄めぐりや海沿いの海鮮食事処を効率よく巡るなら、駅近かバスターミナル周辺の宿が便利です。'
    },
    'nasu-famous-things-gourmet-hotels-guide': {
        'h2_1': 'ホテルエピナール那須・那須温泉の最新比較',
        'h2_2': '那須塩原駅からの無料送迎バスと高原移動',
        'body_1': '栃木県那須町の那須温泉エリアは、那須高原の牧場グルメや那須和牛、温泉リゾートが充実しています。楽天トラベルAPIで取得した栃木県内の対象施設の最新料金と評価をまとめました。',
        'body_2': '東北新幹線・那須塩原駅からは宿泊者向けの予約制シャトルバスを運行している宿が多くあります。高原エリアは車移動が便利ですが、送迎バスを活用すれば雪道でも安心です。'
    },
    'autumn-kanto-gunma-ikaho-momiji-guide': {
        'h2_1': '伊香保温泉 石段街周辺・福一の最新比較',
        'h2_2': 'JR渋川駅からの伊香保温泉バスと紅葉ライトアップ',
        'body_1': '群馬県の伊香保温泉は、黄金の湯・白銀の湯の二種類の泉質と、河鹿橋の紅葉や水沢うどんが楽しめます。楽天トラベルAPIで取得した群馬県内の対象施設の最新料金と評価を比較しました。',
        'body_2': 'JR渋川駅から伊香保温泉へは路線バスで約25分です。石段街は365段の階段が続くため、歩きやすい靴での散策がおすすめで、河鹿橋へは石段街上部の伊香保神社から徒歩約10分です。'
    },
    'noboribetsu-famous-things-gourmet-hotels-guide': {
        'h2_1': '第一滝本館・登別グランドホテルの最新比較',
        'h2_2': 'JR登別駅・新千歳空港からの道南バス移動',
        'body_1': '北海道登別市の登別温泉は、地獄谷の迫力ある景観と多彩な泉質、北海道の海の幸が魅力です。楽天トラベルAPIで取得した北海道内の対象施設の最新料金と評価をまとめました。',
        'body_2': 'JR登別駅から登別温泉バスターミナルへは道南バスで約15分、新千歳空港からは直通の高速バスも運行されています。極楽通り商店街や地獄谷へは温泉街中心部の宿から徒歩圏内です。'
    },
    'autumn-kanto-hakone-matsutake-gourmet-guide': {
        'h2_1': '箱根湯本温泉 天成園・湯本富士屋の最新比較',
        'h2_2': '箱根湯本駅からの温泉街徒歩移動とロマンスカー',
        'body_1': '神奈川県箱根町の箱根湯本温泉は、秋の味覚や懐石料理、日帰り・宿泊どちらでも楽しめる温泉街が魅力です。楽天トラベルAPIで取得した神奈川県内の対象施設の最新料金と評価を比較しました。',
        'body_2': '新宿から小田急ロマンスカーで箱根湯本駅まで約85分。駅周辺や滝通り沿いの宿へは温泉街巡回シャトルバス（有料）または徒歩でアクセスでき、早朝の芦ノ湖・大涌谷方面への出発にも便利です。'
    },
    'mud-onsen-doroyu-pack-japan-guide': {
        'h2_1': '全国の泥湯温泉・名湯宿の最新料金比較',
        'h2_2': '泥湯入浴時の注意点とアクセス確認のポイント',
        'body_1': 'ミネラルを豊富に含んだ泥湯（鉱泥浴）は、美肌ケアや湯治体験として根強い人気があります。楽天トラベルAPIで取得した泥湯関連施設の最新料金と評価をまとめました。',
        'body_2': '泥湯は湯治場や山間部に位置する施設も多く、冬季の積雪やアクセス道路の状況、日帰り入浴の営業時間・泥パック提供の有無を事前に確認しておくとスムーズです。'
    },
    'shinkansen-station-free-shuttle-bus-hotels-guide': {
        'h2_1': '新幹線駅無料送迎付き温泉宿の最新比較',
        'h2_2': '無料送迎バスの事前予約と乗車場所の確認',
        'body_1': '新幹線駅から無料送迎バスが出ている宿を選べば、荷物が多い旅行や悪天候時でもストレスなく移動できます。楽天トラベルAPIで取得した送迎対応施設の最新料金と評価を比較しました。',
        'body_2': '多くの宿で無料送迎バスは「前日または数日前までの事前予約制」かつ「定時運行」となっています。新幹線の発着時刻に合わせて、乗車場所（東口・西口など）を予約完了メールで必ず確認しましょう。'
    },
    'tochigi-famous-nikko-strawberry-sake-hotels-guide': {
        'h2_1': '日光温泉・鬼怒川温泉エリアの最新料金比較',
        'h2_2': '東武日光駅・JR日光駅からの社寺参拝導線',
        'body_1': '栃木県日光市は、世界遺産の日光東照宮をはじめ、ゆば料理やとちおとめスイーツ、地酒が楽しめます。楽天トラベルAPIで取得した栃木県内の対象施設の最新料金と評価をまとめました。',
        'body_2': '東武日光駅・JR日光駅から東照宮方面へは路線バスで約10分です。週末や紅葉シーズンはいろは坂周辺が混雑するため、朝早めの移動や駅周辺の宿の活用が効果的です。'
    },
    'ibusuki-onsen-sand-bath-kaimondake-guide': {
        'h2_1': '指宿温泉 白水館・いわさきホテルの最新比較',
        'h2_2': 'JR指宿駅からの砂むし会館「砂楽」アクセス',
        'body_1': '鹿児島県指宿市の指宿温泉は、海岸の天然砂むし温泉と開聞岳を望む絶景、黒豚やさつま揚げなどの薩摩グルメが人気です。楽天トラベルAPIで取得した鹿児島県内の対象施設の最新料金と評価を比較しました。',
        'body_2': 'JR指宿駅から砂むし会館「砂楽」へはバスで約5分（徒歩約15〜20分）。館内に専用の砂むし温泉を備えた宿を選べば、移動の手間なく好きな時間に砂むし体験を楽しめます。'
    },
    'munakata-fukutsu-hikari-no-michi-hotels-guide': {
        'h2_1': '宗像・福津エリア宿の最新料金比較',
        'h2_2': 'JR東郷駅・福間駅からの宮地嶽神社と宗像大社',
        'body_1': '福岡県宗像市・福津市は、「光の道」で知られる宮地嶽神社や世界遺産の宗像大社、玄界灘の鮮魚が魅力のエリアです。楽天トラベルAPIで取得した福岡県内の対象施設の最新料金と評価を比較しました。',
        'body_2': 'JR福間駅から宮地嶽神社へはバスで約6分、JR東郷駅から宗像大社へはバスで約12分です。玄界灘沿いのリゾートホテルや駅近ホテルを拠点にすると、朝夕の参拝と海鮮グルメを無理なく両立できます。'
    },
    'autumn-hokuriku-crab-gourmet-guide': {
        'h2_1': '北陸・加賀温泉郷のカニ宿最新料金比較',
        'h2_2': '北陸新幹線 加賀温泉駅からのカニ解禁シーズン移動',
        'body_1': '北陸エリアの冬から秋にかけては、加能ガニや越前ガニなどブランド蟹を味わう温泉旅が定番です。楽天トラベルAPIで取得した北陸3県内の対象施設の最新料金と評価を比較しました。',
        'body_2': '北陸新幹線の加賀温泉駅や芦原温泉駅を拠点にすると、山代・山中・片山津などの各温泉地へ送迎バスや周遊バスでスムーズに移動できます。カニ付きプランは早期に埋まるため早めの予約が安心です。'
    },
    'autumn-tohoku-salmon-gourmet-guide': {
        'h2_1': '東北・三陸沿岸温泉宿の最新料金比較',
        'h2_2': '三陸鉄道・JR山田線からの秋鮭・はらこ飯巡り',
        'body_1': '東北の秋は、宮城のはらこ飯や岩手・三陸の秋鮭など、旬の鮭グルメが各地で楽しめます。楽天トラベルAPIで取得した東北6県内の対象施設の最新料金と評価を比較しました。',
        'body_2': '三陸沿岸の移動は三陸鉄道やJR線が便利ですが、本数が限られる区間もあるため、宿の送迎サービスやレンタカーを組み合わせると海の幸と温泉を効率よく巡れます。'
    },
    'glamping-guide': {
        'h2_1': '全国グランピング施設の最新料金比較',
        'h2_2': '手ぶらBBQ・焚き火体験の設備確認ポイント',
        'body_1': '自然の中でホテル並みの快適さを味わえるグランピングは、家族旅行やグループ旅に人気です。楽天トラベルAPIで取得したグランピング施設の最新料金と評価をまとめました。',
        'body_2': 'グランピング施設は郊外に位置することが多いため、最寄駅からの送迎有無、冷暖房・専用バスルームの完備状況、雨天時のBBQスペース（屋根付きか）を予約前に確認しておくと安心です。'
    },
}

report = []
for slug, meta in META.items():
    path = f'src/data/posts/{slug}.json'
    with open(path, 'r', encoding='utf-8') as f:
        post = json.load(f)

    # Remove previous r28 section if re-running
    post.pop('content', None)
    content = post.get('review', '')
    marker = '<section id="r28-proper-noun-section"'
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
        f'\n\n<section id="r28-proper-noun-section" style="margin-top:32px;padding-top:24px;border-top:2px solid #e7e5e4;">\n'
        f'<h2>{meta["h2_1"]}</h2>\n'
        f'<p>{meta["body_1"]}</p>\n'
        f'{table_html}\n'
        f'<h2>{meta["h2_2"]}</h2>\n'
        f'<p>{meta["body_2"]}</p>\n'
        f'</section>'
    )

    new_content = content + addition
    post['review'] = new_content
    with open(path, 'w', encoding='utf-8') as f:
        json.dump(post, f, ensure_ascii=False, indent=2)

    added_chars = len(addition)
    report.append([slug, meta['h2_1'], meta['h2_2'], added_chars, bool(rows), adopted])
    print(f'Updated {slug}: +{added_chars} chars, hotels={len(adopted)}')

with open('scratch_r28_posts_report.json', 'w', encoding='utf-8') as f:
    json.dump(report, f, ensure_ascii=False, indent=2)
