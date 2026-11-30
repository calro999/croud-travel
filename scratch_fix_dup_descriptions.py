import json, os

# Target posts to differentiate:
# 1. posts/12599 vs posts/yunoyama-jyotei-guide
# 2. posts/31708 vs posts/hakone-kajikaso-guide
# 3. posts/akan-hanayuka-part30-guide vs posts/akan-hanayuka-guide
# 4. posts/32383 vs posts/asamushi-sakura-kanko-hotel-guide
# 5. posts/30888 vs posts/hakone-nanpuso-guide
# 6. posts/bandaiatami-moritaya-review-guide vs posts/bandaiatami-moritaya-guide

custom_descs = {
    '12599': '三重県湯の山温泉の老舗「旅館寿亭」宿泊レポート。貸切風呂の風情や庭園美、御在所岳ロープウェイ観光の拠点としての利便性と旬の会席料理を詳しく解説します。',
    '31708': '箱根湯本駅から徒歩圏内の好立地「ホテル河鹿荘」。清流・早川を望む展望露天風呂や多彩な会席料理、箱根観光の拠点に最適な名宿の魅力を宿泊目線で徹底紹介。',
    'akan-hanayuka-part30-guide': '阿寒湖畔の「THE FOREST 阿寒 TSURUGA RESORT（旧花ゆう香）」滞在ガイド。阿寒の大自然を望む客室、鶴雅グループの極上ビュッフェと温泉スパの魅力をレビュー。',
    '32383': '青森の奥座敷・浅虫温泉「浅虫さくら観光ホテル」。陸奥湾を一望する全室オーシャンビューと波打ち際の絶景露天風呂、旬の津軽郷土料理のポイントを解説します。',
    '30888': '箱根湯本の須雲川沿いに佇む「ホテル南風荘」。露天風呂付き客室や充実の館内施設、女性旅やファミリーにも大人気のおもてなしとバイキング・会席プランの魅力を紹介。',
    'bandaiatami-moritaya-review-guide': '福島・磐梯熱海温泉「守田屋」の詳細クチコミレビュー。全室離れ風の隠れ家空間と自家源泉掛け流しの名湯、地産地消のこだわり美食懐石の宿泊体験記。'
}

for post_id, new_desc in custom_descs.items():
    p = f'src/data/posts/{post_id}.json'
    if os.path.exists(p):
        with open(p, 'r', encoding='utf-8') as f:
            data = json.load(f)
        data['description'] = new_desc
        with open(p, 'w', encoding='utf-8') as f:
            json.dump(data, f, ensure_ascii=False, indent=2)
        print(f'Updated description in {p}')
    else:
        print(f'File not found: {p}')

print('Done updating duplicate descriptions.')
