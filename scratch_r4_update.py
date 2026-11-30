import re

# Data and content for the 7 pages:
# 1. 諏訪
# 2. 小布施・須坂
# 3. 岡山・倉敷・津山
# 4. 鳥羽・伊勢志摩
# 5. 鶴岡・あつみ
# 6. 吉野山
# 7. 金沢・兼六園

pages_data = {
    'furusato-tax-nagano-suwa-kirigamine-autumn-stay': {
        'h1_old': '【12/31締切】長野・諏訪湖の秋風情＆霧ヶ峰高原！上諏訪温泉の自家源泉と信州諏訪美酒・信州牛会席｜ふるさと納税で泊まれる名宿ガイド',
        'h1_new': '【12/31締切】長野・諏訪湖の冬風情＆霧ヶ峰高原！上諏訪温泉の自家源泉と信州諏訪美酒・信州牛会席｜ふるさと納税で泊まれる名宿ガイド',
        'intro_h2_old': '秋の長野・諏訪＆霧ヶ峰高原を旅する魅力と贅沢なふるさと納税活用法',
        'intro_h2_new': '冬の長野・諏訪湖＆霧ヶ峰高原を旅する魅力と贅沢なふるさと納税活用法',
        'winter_h2': '【冬の諏訪・霧ヶ峰】御神渡りの神秘と霧氷スノーパノラマ・諏訪五蔵の寒仕込み新酒',
        'winter_content': '''
        {/* 冬の諏訪・霧ヶ峰の魅力特設セクション */}
        <section className="bg-white p-6 md:p-8 rounded-xl shadow-sm border border-stone-200 space-y-4">
          <h2 className="text-xl md:text-2xl font-bold text-stone-900 border-l-4 border-teal-600 pl-3">
            【冬の諏訪・霧ヶ峰】御神渡りの神秘と霧氷スノーパノラマ・諏訪五蔵の寒仕込み新酒
          </h2>
          <p className="text-stone-700 leading-relaxed">
            冬の諏訪地方は、日本屈指の透明度を誇る冬晴れの大気と、湖面が凍結する厳冬ならではの幻想的な景観が最大の魅力です。真冬の諏訪湖では、全面結氷した氷が轟音とともに山脈のようにせり上がる国の無形民俗文化財級の自然現象「御神渡り（おみわたり）」が観測される季節。湖畔にはわかさぎ釣りのドーム船が並び、釣りたての天ぷらを味わう冬の伝統が根付いています。
          </p>
          <p className="text-stone-700 leading-relaxed">
            標高約1,600m〜1,900mに広がる霧ヶ峰高原や車山高原では、樹木が純白の氷をまとう「霧氷（むひょう）」やダイヤモンドダストが輝き、八ヶ岳や富士山、北アルプスを一望する白銀のスノーシューハイクが人気を博します。散策後は、毎分豊富な湯量を誇る上諏訪温泉の高温な自家源泉で体の芯まで温まり、諏訪五蔵（真澄・麗人・横笛・本金・舞姫）が冬に仕込む芳醇な寒仕込み搾りたて新酒と、熱々の信州牛すき焼き鍋に舌鼓を打つ極上の冬旅が堪能できます。
          </p>
        </section>
''',
        'source': '諏訪観光協会（公式）、諏訪五蔵酒蔵めぐり公式案内、諏訪湖わかさぎ釣り公式情報'
    },
    'furusato-tax-obuse-kurinoki-suzaka-autumn-stay': {
        'h1_old': '【12/31締切】小布施・栗の小径の新栗グルメと須坂温泉！北信濃の秋果実（ぶどう・りんご）・信州牛を味わう極上温泉旅｜ふるさと納税で泊まれる名宿ガイド',
        'h1_new': '【12/31締切】小布施・栗の小径の冬の味覚＆新栗グルメと須坂温泉！北信濃の冬果実・信州牛を味わう極上温泉旅｜ふるさと納税で泊まれる名宿ガイド',
        'intro_h2_old': '10月・11月に訪れるべき理由：秋の小布施・須坂・北信濃の魅力',
        'intro_h2_new': '冬の小布施・須坂・北信濃を訪れるべき理由：静寂の蔵の町と冬の味覚・雪見温泉',
        'winter_h2': '【冬の小布施・須坂】白銀に映える栗の小径と温かい栗菓子・須坂温泉の雪見風呂',
        'winter_content': '''
        {/* 冬の小布施・須坂の魅力特設セクション */}
        <section className="bg-white p-6 md:p-8 rounded-xl shadow-sm border border-stone-200 space-y-4">
          <h2 className="text-xl md:text-2xl font-bold text-stone-900 border-l-4 border-teal-600 pl-3">
            【冬の小布施・須坂】白銀に映える栗の小径と温かい栗菓子・須坂温泉の雪見風呂
          </h2>
          <p className="text-stone-700 leading-relaxed">
            北信濃に位置する小布施町と須坂市は、冬を迎えると観光地の喧騒が去り、歴史ある瓦屋根や白壁の土蔵が雪化粧に包まれる風情あふれる静寂の季節を迎えます。小布施の代名詞である「栗の小径」は、栗の木レンガの上に柔らかな雪が積もり、葛飾北斎が晩年愛した町並みの陰影が一段と際立ちます。冬の小布施では、老舗栗菓子店（小布施堂・桜井甘精堂・竹風堂）で味わう温かい栗あんしるこや栗かのこ、ほくほくの栗おこわが冷えた体を優しく包み込みます。
          </p>
          <p className="text-stone-700 leading-relaxed">
            隣接する須坂市では、蜜がたっぷり詰まった冬の信州りんご「サンふじ」の収穫期を迎え、地元ワイナリーや造り酒屋の寒造りが本格化。観光の締めくくりには、雄大な北信五岳の雪景色を望む「須坂温泉」の天然温泉で湯浴みを満喫。澄み渡る冬空の下、露天風呂から雪を眺め、信州プレミアム牛の鉄板焼きや信州そばに舌鼓を打つ極上のひとときが待っています。
          </p>
        </section>
''',
        'source': '小布施町観光情報、須坂市観光協会（公式）、信州須坂・小布施栗菓子老舗公式案内'
    },
    'furusato-tax-okayama-kurashiki-tsuyama-autumn-stay': {
        'h1_old': '【12/31締切】岡山・倉敷美観地区＆津山城！白壁の秋情景と美作三湯・千屋牛＆瀬戸内鰆｜ふるさと納税で泊まれる名宿ガイド',
        'h1_new': '【12/31締切】岡山・倉敷美観地区＆津山城・冬情景！白壁の冬情景と美作三湯・千屋牛＆瀬戸内寒鰆｜ふるさと納税で泊まれる名宿ガイド',
        'intro_h2_old': '秋の岡山・倉敷＆津山を旅する魅力と贅沢なふるさと納税活用法',
        'intro_h2_new': '冬の岡山・倉敷＆津山を旅する魅力と贅沢なふるさと納税活用法',
        'winter_h2': '【冬の岡山・美作】倉敷美観地区の冬の白壁ライトアップと津山城の雪景色・美作三湯の雪見露天',
        'winter_content': '''
        {/* 冬の岡山・倉敷・津山の魅力特設セクション */}
        <section className="bg-white p-6 md:p-8 rounded-xl shadow-sm border border-stone-200 space-y-4">
          <h2 className="text-xl md:text-2xl font-bold text-stone-900 border-l-4 border-teal-600 pl-3">
            【冬の岡山・美作】倉敷美観地区の冬の白壁ライトアップと津山城の雪景色・美作三湯の雪見露天
          </h2>
          <p className="text-stone-700 leading-relaxed">
            晴れの国・岡山が誇る「倉敷美観地区」は、冬になると澄み切った夜空の下で倉敷川沿いの白壁土蔵群や柳並木が優美な景観照明で照らし出され、昼夜を問わず風情豊かな散策が楽しめます。北部の城下町「津山」では、日本三大平山城の一つである津山城（鶴山公園）の堅牢な石垣が薄雪をまとい、春の桜や秋の紅葉とは一味異なる重厚な冬の歴史情緒を漂わせます。
          </p>
          <p className="text-stone-700 leading-relaxed">
            さらに冬の醍醐味は、名湯が揃う「美作三湯（湯郷温泉・奥津温泉・湯原温泉）」。清流の露天風呂「砂湯」や足踏み洗濯で名高い奥津渓の雪景色を望みながらの湯浴みは格別です。冬の岡山グルメとしては、脂が乗りきった瀬戸内の「寒鰆（寒サワラ）」や寄島の冬牡蠣、そして日本最古の蔓牛の血統を引く最高級和牛「千屋牛（ちやぎゅう）」のしゃぶしゃぶやすき焼きが、旅人に至福の味わいを届けます。
          </p>
        </section>
''',
        'source': '岡山観光Web（公式・岡山県観光連盟）、倉敷観光WEB、津山市観光協会公式'
    },
    'furusato-tax-toba-ise-shima-iseebi-autumn-stay': {
        'h1_old': '【12/31締切】鳥羽・伊勢志摩の秋味覚「伊勢海老漁解禁」＆リアス海岸美・絶景オーシャンビュー温泉｜ふるさと納税で泊まれる名宿ガイド',
        'h1_new': '【12/31締切】鳥羽・伊勢志摩の冬味覚「伊勢海老漁解禁」＆リアス海岸美・絶景オーシャンビュー温泉｜ふるさと納税で泊まれる名宿ガイド',
        'intro_h2_old': '秋の三重・鳥羽＆伊勢志摩を旅する魅力と贅沢なふるさと納税活用法',
        'intro_h2_new': '冬の三重・鳥羽＆伊勢志摩を旅する魅力と贅沢なふるさと納税活用法',
        'winter_h2': '【冬の鳥羽・伊勢志摩】寒イセエビ・答志島トロさわら・的矢かき＆リアス式海岸の冬絶景',
        'winter_content': '''
        {/* 冬の鳥羽・伊勢志摩の魅力特設セクション */}
        <section className="bg-white p-6 md:p-8 rounded-xl shadow-sm border border-stone-200 space-y-4">
          <h2 className="text-xl md:text-2xl font-bold text-stone-900 border-l-4 border-teal-600 pl-3">
            【冬の鳥羽・伊勢志摩】寒イセエビ・答志島トロさわら・的矢かき＆リアス式海岸の冬絶景
          </h2>
          <p className="text-stone-700 leading-relaxed">
            10月の解禁から冬本番にかけて、鳥羽・伊勢志摩の海は年間で最も海の幸が豊かになる美食の黄金期を迎えます。冷たい荒波で身が引き締まり、濃厚な甘みと旨味を蓄えた本場「伊勢海老」は、刺身・鬼殻焼き・具足煮と冬の会席の主役として輝きます。さらに冬限定の極上ブランドとして知られる答志島の「トロさわら」や、鳥羽浦村・志摩的矢湾で水揚げされるクリーミーな「的矢かき」の焼き牡蠣・生牡蠣が旬の絶頂を誇ります。
          </p>
          <p className="text-stone-700 leading-relaxed">
            冬の伊勢志摩は太平洋側の温暖で澄んだ気候に恵まれ、英虞湾や鳥羽湾のリアス海岸を見渡す横山展望台からは、空気が澄んでいる日には遠く伊勢湾越しに雪化粧の富士山が望めることもあります。鳥羽温泉郷や賢島のリゾートホテルでは、海を間近に望むインフィニティ露天風呂で温まりながら、極上の松阪牛と獲れたての伊勢海老を一度に味わう贅沢な冬の記念日旅が叶います。
          </p>
        </section>
''',
        'source': '伊勢志摩観光ナビ（伊勢志摩観光コンベンション機構）、鳥羽市観光協会公式、鳥羽の浦村牡蠣公式'
    },
    'furusato-tax-tsuruoka-atsumi-autumn-stay': {
        'h1_old': '【12/31締切】あつみ温泉の湯けむりと温海川の鮭遡上！出羽の秋味覚（庄内柿・山形牛・日本海地魚）と老舗温泉街の冬旅｜ふるさと納税で泊まれる名宿ガイド',
        'h1_new': '【12/31締切】あつみ温泉の湯けむりと温海川の冬味覚＆鮭遡上！出羽の冬味覚（寒鱈汁・山形牛・日本海地魚）と老舗温泉街の冬旅｜ふるさと納税で泊まれる名宿ガイド',
        'intro_h2_old': '10月・11月に訪れるべき理由：冬の鶴岡・あつみ温泉・温海川の魅力',
        'intro_h2_new': '冬の鶴岡・あつみ温泉・温海川を訪れるべき理由：開湯千年の雪見風呂と庄内名物「寒鱈汁」',
        'winter_h2': '【冬の鶴岡・あつみ温泉】温海川沿いの雪見温泉郷と冬の日本海名物「寒鱈汁（どんがら汁）」',
        'winter_content': '''
        {/* 冬の鶴岡・あつみ温泉の魅力特設セクション */}
        <section className="bg-white p-6 md:p-8 rounded-xl shadow-sm border border-stone-200 space-y-4">
          <h2 className="text-xl md:text-2xl font-bold text-stone-900 border-l-4 border-teal-600 pl-3">
            【冬の鶴岡・あつみ温泉】温海川沿いの雪見温泉郷と冬の日本海名物「寒鱈汁（どんがら汁）」
          </h2>
          <p className="text-stone-700 leading-relaxed">
            日本海と出羽の山々に抱かれた鶴岡市あつみ温泉は、弘法大師の開湯伝説が伝わる千年の古湯。冬になると温海川の清流沿いに佇む木造旅館や足湯に雪が降り積もり、東北屈指の情緒ある雪見温泉郷へと姿を変えます。川沿いの共同浴場や老舗旅館の露天風呂からは、立ちのぼる湯けむりと白銀の雪景色の対比が広がり、深々と降る雪の中でじっくりと名湯を堪能できます。
          </p>
          <p className="text-stone-700 leading-relaxed">
            冬の庄内地方における最大の味覚の風物詩が、日本海の荒波で揉まれた真鱈を骨・内臓・白子（アブラ・白子）まで余すところなく味噌仕立てで煮込む名物郷土料理「寒鱈汁（どんがら汁）」。鶴岡・酒田の冬を象徴するソウルフードであり、濃厚な旨味とコラーゲンが体の芯から温めてくれます。名門「萬国屋」や「たちばなや」で味わう極上の山形牛すき焼き、寒鱈、地酒の寒造りは、冬の山形旅の最高の思い出となります。
          </p>
        </section>
''',
        'source': '鶴岡市観光連盟公式（つるおか観光ナビ）、あつみ温泉観光協会公式、庄内観光コンソーシアム'
    },
    'furusato-tax-yoshinoyama-autumn-leaves-stay': {
        'h1_old': '【12/31締切】世界遺産・吉野山の秋色グラデーション（下千本〜奥千本）と千年の歴史漂う隠れ宿＆大和牛会席｜ふるさと納税で泊まれる名宿ガイド',
        'h1_new': '【12/31締切】世界遺産・吉野山の冬雪景グラデーション（下千本〜奥千本）と千年の歴史漂う隠れ宿＆大和牛会席｜ふるさと納税で泊まれる名宿ガイド',
        'intro_h2_old': 'はじめに：秋の吉野・吉野山・洞川が魅せる極上の錦秋美と温泉旅',
        'intro_h2_new': 'はじめに：冬の吉野・吉野山・洞川が魅せる神秘の雪景色と名湯・滋味あふれる鍋旅',
        'winter_h2': '【冬の吉野・大和】雪化粧の金峯山寺蔵王堂と静寂の古刹・冬の吉野葛鍋とぼたん鍋',
        'winter_content': '''
        {/* 冬の吉野山の魅力特設セクション */}
        <section className="bg-white p-6 md:p-8 rounded-xl shadow-sm border border-stone-200 space-y-4">
          <h2 className="text-xl md:text-2xl font-bold text-stone-900 border-l-4 border-teal-600 pl-3">
            【冬の吉野・大和】雪化粧の金峯山寺蔵王堂と静寂の古刹・冬の吉野葛鍋とぼたん鍋
          </h2>
          <p className="text-stone-700 leading-relaxed">
            世界遺産「紀伊山地の霊場と参詣道」の中核である吉野山は、春の千本桜や秋の紅葉が有名ですが、冬を迎えると行楽客の足が落ち着き、千年の修験道の霊場にふさわしい深い静寂と幽玄な美しさに包まれます。国宝・金峯山寺蔵王堂の大屋根や吉水神社、下千本から奥千本へと続く尾根筋が雪化粧をまとう白銀の景色は、水墨画のような荘厳な気品を放ちます。
          </p>
          <p className="text-stone-700 leading-relaxed">
            冬の吉野旅を温めるのが、奈良・吉野が誇る本吉野葛を使ったとろとろの「葛鍋（くずなべ）」や、滋養たっぷりの「猪肉ぼたん鍋」。大和牛の上質な赤身やすき焼きとともに、吉野杉の酒樽で仕込まれた銘酒を味わえば、旅情は最高潮に達します。吉野温泉元湯や奥吉野・天川村洞川温泉の雪見風呂に身を沈め、歴史のぬくもりと名湯に癒やされる冬のおこもり旅は、大人の休日に最適です。
          </p>
        </section>
''',
        'source': '吉野山観光協会公式、金峯山寺公式案内、奈良県観光公式サイトなら旅ネット'
    },
    'furusato-tax-kanazawa-kenrokuen-kaga-autumn-stay': {
        'h1_old': '【12/31締切】金沢・兼六園の雪吊り冬景色と名湯と奥座敷・湯涌温泉！加能ガニ解禁＆加賀百万石の秋会席｜ふるさと納税で泊まれる名宿ガイド',
        'h1_new': '【12/31締切】金沢・兼六園の雪吊り冬景色と名湯と奥座敷・湯涌温泉！加能ガニ解禁＆加賀百万石の冬会席｜ふるさと納税で泊まれる名宿ガイド',
        'intro_h2_old': '秋の石川・金沢＆湯涌温泉を旅する魅力と贅沢なふるさと納税活用法',
        'intro_h2_new': '冬の石川・金沢＆湯涌温泉を旅する魅力と贅沢なふるさと納税活用法',
        'winter_h2': '【冬の金沢・加賀】兼六園の雪吊りライトアップと冬の王様「加能ガニ・香箱ガニ」・湯涌温泉の雪見風呂',
        'winter_content': '''
        {/* 冬の金沢・兼六園・湯涌温泉の魅力特設セクション */}
        <section className="bg-white p-6 md:p-8 rounded-xl shadow-sm border border-stone-200 space-y-4">
          <h2 className="text-xl md:text-2xl font-bold text-stone-900 border-l-4 border-teal-600 pl-3">
            【冬の金沢・加賀】兼六園の雪吊りライトアップと冬の王様「加能ガニ・香箱ガニ」・湯涌温泉の雪見風呂
          </h2>
          <p className="text-stone-700 leading-relaxed">
            冬の金沢は、加賀百万石の風雅な伝統文化と日本海の極上グルメが最も華やかに交差する特別な季節です。国の特別名勝・兼六園では、11月1日から名木「唐崎松」を皮切りに施される伝統の「雪吊り（ゆきつり）」が完成し、円錐形の縄の幾何学模様が雪景色や夜間ライトアップに幻想的に浮かび上がります。金沢城公園や長町武家屋敷跡のこも掛けなど、雪国の知恵と美が城下町全体を包みます。
          </p>
          <p className="text-stone-700 leading-relaxed">
            そして冬の北陸最大のハイライトが、11月6日に解禁されるズワイガニの王様「加能ガニ（青タグ）」と、内子と外子が濃厚な雌ガニ「香箱ガニ（こうばこがに）」。近江町市場には獲れたての寒ブリや甘エビ、加賀野菜が並び、熱々の「金沢おでん」や治部煮（じぶに）が旅情をそそります。竹久夢二ゆかりの金沢の奥座敷「湯涌温泉」の雪見露天風呂で温まり、冬のカニ懐石に舌鼓を打つ極上の冬旅が満喫できます。
          </p>
        </section>
''',
        'source': '金沢市観光公式サイト（金沢旅物語）、兼六園公式、石川県漁連（加能ガニ・香箱ガニ公式情報）'
    }
}

for slug, data in pages_data.items():
    p = f'src/app/{slug}/page.tsx'
    with open(p, 'r', encoding='utf-8') as f:
        c = f.read()

    # 1. Update H1
    if data['h1_old'] in c:
        c = c.replace(data['h1_old'], data['h1_new'])
        print(f'Updated H1 for {slug}')
    else:
        print(f'H1 already or not matching for {slug}')

    # 2. Update intro H2
    if data['intro_h2_old'] in c:
        c = c.replace(data['intro_h2_old'], data['intro_h2_new'])
        print(f'Updated Intro H2 for {slug}')

    # 3. Insert winter section
    # Insert right before the first major model course or after the intro section
    # Let's find </section> after intro, or before <HubRelatedPosts or before FAQ
    # We can insert after the introduction section:
    # Pattern: find the intro section closing tag `</section>`
    # Specifically, look for the section containing intro_h2_new
    idx = c.find(data['intro_h2_new'])
    if idx != -1:
        # find the closing </section> of this intro block
        close_idx = c.find('</section>', idx)
        if close_idx != -1:
            end_pos = close_idx + len('</section>')
            # check if winter section already added
            if data['winter_h2'] not in c:
                c = c[:end_pos] + '\n' + data['winter_content'] + c[end_pos:]
                print(f'Inserted winter section for {slug}')
            else:
                print(f'Winter section already exists for {slug}')

    # 4. Polish description if it contains '10月・11月の...秋特集'
    c = re.sub(r'description:\s*[\'\"]10月・11月の([^\'\"]*?)特集！([^\'\"]*?)[\'\"]', r"description: '冬の\1！冬の風情と旬の味覚、名湯をふるさと納税トラベルクーポンでお得に楽しむ旅行ガイド。'", c)

    with open(p, 'w', encoding='utf-8') as f:
        f.write(c)

print('All 7 pages updated for R-4!')
