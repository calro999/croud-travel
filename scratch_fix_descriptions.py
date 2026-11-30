# 1. Update src/app/prefectures/[pref]/page.tsx
# Shorten the description template:
p_pref = 'src/app/prefectures/[pref]/page.tsx'
with open(p_pref, 'r', encoding='utf-8') as f:
    c_pref = f.read()

# Old:
# description: `「${prefInfo.name}で有名なものは何？」「絶対外せない観光スポットや名物グルメ・日持ちするお土産・人気温泉宿は？」${spotHook}などの王道名所から、${gourmetHook}、定番お土産（${souvenirHook}）、銘醸地酒、楽天トラベル高評価の温泉旅館・ホテルまで徹底網羅。2026年秋冬（10月〜1月）の紅葉・冬味覚・年末年始旅行にも最適！`,

# We can shorten it to ~125-135 chars while keeping all key hooks:
old_template = 'description: `「${prefInfo.name}で有名なものは何？」「絶対外せない観光スポットや名物グルメ・日持ちするお土産・人気温泉宿は？」${spotHook}などの王道名所から、${gourmetHook}、定番お土産（${souvenirHook}）、銘醸地酒、楽天トラベル高評価の温泉旅館・ホテルまで徹底網羅。2026年秋冬（10月〜1月）の紅葉・冬味覚・年末年始旅行にも最適！`,'
new_template = 'description: `「${prefInfo.name}で有名なものは何？」${spotHook}などの王道名所や名物グルメ（${gourmetHook}）、定番お土産（${souvenirHook}）、楽天高評価の温泉旅館・ホテルまで網羅！2026年秋冬の紅葉・冬味覚・年末年始旅行ガイド。`,'

if old_template in c_pref:
    c_pref = c_pref.replace(old_template, new_template)
    with open(p_pref, 'w', encoding='utf-8') as f:
        f.write(c_pref)
    print('Updated prefectures description template!')
else:
    print('WARNING: old_template not found in prefectures')

# 2. Update the 9 static winter pages
# Target under 150 chars each:
short_descs = {
    'winter-kagoshima-kirishima-myoken-luxury-gajin-ishiharaso-kurobuta-stay': '雄大な霧島連山の麓、妙見温泉と霧島温泉郷。茅葺き古民家で囲炉裏料理と自家源泉が名高い「雅叙苑」や、極上自噴炭酸泉とモダン懐石の「妙見石原荘」。南国の初冬の澄んだ大気と極上の湯浴み、鹿児島黒牛・黒豚の贅沢を味わう記念日ステイ厳選5選。',
    'winter-hokkaido-niseko-luxury-resort-parkhyatt-setsuniseko-yotei-stay': '世界屈指の粉雪が降り積もる冬の北海道ニセコ。雪化粧の羊蹄山を真正面に望む「雪ニセコ」や世界的ラグジュアリーホテル「パーク ハイアット ニセコ HANAZONO」など、源泉掛け流し温泉や極上の黒毛和牛・タラバガニを堪能する最高峰ウィンターステイ厳選5選。',
    'winter-tottori-misasa-kaike-luxury-matsubagani-ryokan-ohashi-yugetsu-stay': '世界屈指のラドン泉「三朝温泉」と白砂青松の「皆生温泉」。自噴する巌窟の湯と国登録有形文化財の数寄屋建築を誇る「旅館 大橋」、全室露天風呂付き「皆生 游月」。極上ブランド「鳥取松葉ガニ」や鳥取和牛を堪能する癒やしと美食の冬旅厳選5選。',
    'winter-shizuoka-izu-shuzenji-luxury-asaba-sora-onsen-stay': '伊豆最古の温泉地・修善寺。晩秋の紅葉から初冬・厳冬の澄み渡る竹林の小径と桂川のせせらぎ。本格料亭旅館「柳生の庄」や日本庭園と展望露天風呂を誇る「宙 SORA 渡月荘金龍」など、滋味あふれる天城軍鶏や極上伊勢海老を味わう大人の贅沢ステイ厳選5選。',
    'winter-yamanashi-kawaguchiko-luxury-fufu-konansou-fuji-stay': '空気が澄み渡り雪化粧の富士山が鮮やかに映える初冬の河口湖。全室自家源泉露天風呂・暖炉を備えた最高峰「ふふ 河口湖」や富士と湖を望む「うぶや」など、客室から冠雪富士を望み極上甲州牛を味わう贅沢リトリート厳選5選。',
    'winter-fukushima-aizu-ashinomaki-higashiyama-luxury-ookawaso-mukaitaki-snow-stay': '一面の銀世界に包まれる奥会津。渓谷美と浮き舞台が名高い「会津芦ノ牧温泉 大川荘」や文化財建築と雪見風呂を誇る「会津東山温泉 向瀧」。雪景色を眺める名湯と極上の会津馬刺し・福島牛、仕込み地酒に酔いしれる会津の名宿厳選5選。',
    'winter-hyogo-kinosaki-luxury-nishimuraya-mikiya-tsuiyamagani-stay': '11月に松葉ガニ漁解禁！青タグ津居山ガニの聖地・城崎温泉。創業160年の歴史と格調高い純日本建築を誇る名門「西村屋本館」や文化財「三木屋」。雪舞う柳並木と情緒ある外湯めぐり、極上の活蟹刺しや甲羅焼きを堪能する冬の決定版5選。',
    'winter-kyoto-tango-taizagani-luxury-sumihei-amadori-matsuba-stay': '幻の蟹・間人ガニの聖地、京都丹後。創業明治元年の名門「間人温泉 炭平」をはじめ、極上の活蟹刺し・甲羅焼き・蟹すきを求めて全国から食通が集う最高峰グルメ旅館厳選5選。冬のオーシャンビュー客室と絶品蟹づくしを堪能。',
    'winter-kumamoto-kurokawa-luxury-takefue-hoshinoya-akaushi-stay': '幽玄な渓谷に湯煙が立ちのぼる黒川温泉郷と瀬の本高原。「黒川温泉 山みず木別邸 深山山荘」や野趣あふれる名湯の「山あいの宿 山みず木」など、冬枯れの美しい自然景観と極上の阿蘇あか牛会席を五感で味わう至高の贅沢ステイ厳選5選。'
}

for slug, desc in short_descs.items():
    p = f'src/app/{slug}/page.tsx'
    with open(p, 'r', encoding='utf-8') as f:
        c = f.read()
    import re
    # replace description: "..."
    c_new = re.sub(r'description:\s*["\'][^"\']+["\']', f'description: "{desc}"', c, count=1)
    if c != c_new:
        with open(p, 'w', encoding='utf-8') as f:
            f.write(c_new)
        print(f'Updated desc ({len(desc)} chars): {slug}')
    else:
        print(f'WARNING: could not update desc for {slug}')
