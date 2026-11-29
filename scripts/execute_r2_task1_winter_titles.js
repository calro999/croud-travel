const fs = require('fs');
const path = require('path');

const appDir = path.join(process.cwd(), 'src/app');

// priority30.md の全30件の完全定義（旧title、新title、冬見出し、冬リード文、完全版テーブル）
const PRIORITY_30_MAP = {
  'furusato-tax-miyajima-momijidani-autumn-leaves-stay': {
    muni: '広島県廿日市市',
    area: '宮島・厳島神社',
    newTitle: '【12/31締切】冬の宮島・厳島神社初詣と大鳥居雪景色！廿日市市ふるさと納税宿泊クーポン',
    leadWinter: '冬の澄み切った瀬戸内海に浮かぶ世界遺産・安芸の宮島。厳島神社の初詣や大鳥居の幻想的なライトアップ、旬を迎えた本場・広島牡蠣会席を堪能。広島県廿日市市の楽天ふるさと納税で寄付額の最大30%分の宿泊クーポンを獲得し、有効期限最長3年で賢く予約する冬の宮島宿泊完全ガイド。',
    h2Winter: '冬の厳島神社初詣と大鳥居ライトアップ！瀬戸内の絶景を望む宮島名門旅館'
  },
  'furusato-tax-atami-baien-autumn-leaves-stay': {
    muni: '静岡県熱海市',
    area: '熱海温泉・熱海梅園',
    newTitle: '【12/31締切】熱海温泉＆早咲き梅園・冬花火！熱海市ふるさと納税宿泊クーポン',
    leadWinter: '日本一早咲きの梅が咲き誇る熱海梅園（1月〜2月）と、冬の夜空を彩る大迫力の熱海海上花火大会！湯量豊富な名湯露天風呂と相模湾の新鮮魚介を堪能。静岡県熱海市の楽天ふるさと納税で寄付額の最大30%分の宿泊クーポンを獲得し、有効期限3年・あとから適用OKで楽しむ冬の熱海温泉旅。',
    h2Winter: '熱海梅園の早咲き梅と熱海海上花火！海見え絶景露天風呂の宿'
  },
  'furusato-tax-kinosaki-autumn-leaves-stay': {
    muni: '兵庫県豊岡市',
    area: '城崎温泉・松葉ガニ',
    newTitle: '【12/31締切】城崎温泉・冬の松葉ガニと七大外湯めぐり！豊岡市ふるさと納税宿泊クーポン',
    leadWinter: '冬の城崎温泉は本場・松葉ガニの最盛期！雪化粧した柳並木と太鼓橋、浴衣と下駄で巡る七大外湯めぐり、そしてタグ付き活蟹会席。兵庫県豊岡市の楽天ふるさと納税で寄付額の最大30%分の宿泊クーポンを獲得し、実質自己負担2,000円・有効期限3年で予約する冬の美食温泉旅。',
    h2Winter: '本場松葉ガニ会席と七大外湯めぐり！雪景色の城崎温泉を満喫する名宿'
  },
  'furusato-tax-ikaho-kajikabashi-autumn-leaves-stay': {
    muni: '群馬県渋川市',
    area: '伊香保温泉',
    newTitle: '【12/31締切】伊香保温泉・冬の石段街と黄金の湯！渋川市ふるさと納税宿泊クーポン',
    leadWinter: '湯煙が立ちのぼる名物365段の石段街！茶褐色の名湯「黄金の湯」と無色透明な「白銀の湯」の2大源泉を満喫。群馬県渋川市の楽天ふるさと納税で寄付額の最大30%分の宿泊クーポンを獲得し、有効期限最長3年・実質自己負担2,000円で予約する冬の伊香保温泉完全ガイド。',
    h2Winter: '冬の石段街散策と2大名湯「黄金の湯・白銀の湯」を満喫する老舗旅館'
  },
  'furusato-tax-arima-zuihoji-autumn-leaves-stay': {
    muni: '兵庫県神戸市',
    area: '有馬温泉',
    newTitle: '【12/31締切】有馬温泉・冬の金泉銀泉と極上神戸牛！神戸市ふるさと納税宿泊クーポン',
    leadWinter: '日本三古湯の筆頭・有馬温泉！鉄分と塩分が濃厚な赤褐色の「金泉」と炭酸泉「銀泉」の湯めぐり、そしてとろける極上神戸牛会席。兵庫県神戸市の楽天ふるさと納税で寄付額の最大30%分の宿泊クーポンを獲得し、有効期限最長3年で予約する冬の有馬温泉ご褒美ステイ。',
    h2Winter: '日本三古湯の金泉・銀泉と極上神戸牛！冬の有馬温泉を味わい尽くす名宿'
  },
  'furusato-tax-shuzenji-autumn-leaves-bamboo-stay': {
    muni: '静岡県伊豆市',
    area: '修善寺温泉',
    newTitle: '【12/31締切】修善寺温泉・冬の竹林の小径と伊豆の小京都！伊豆市ふるさと納税宿泊クーポン',
    leadWinter: '伊豆の小京都・修善寺温泉。清流桂川沿いの竹林の小径や歴史ある修禅寺の静寂に包まれ、名湯・独鈷の湯を堪能。静岡県伊豆市の楽天ふるさと納税で寄付額の最大30%分の宿泊クーポンを獲得し、有効期限最長3年・あとから適用OKで泊まる冬の修善寺老舗名宿旅。',
    h2Winter: '冬の竹林の小径散策と開湯1200年の名湯！修善寺温泉の風情ある老舗宿'
  },
  'furusato-tax-jozankei-hoheikyo-autumn-leaves-stay': {
    muni: '北海道札幌市',
    area: '定山渓温泉',
    newTitle: '【12/31締切】定山渓温泉・白銀の渓谷美と雪見露天風呂！札幌市ふるさと納税宿泊クーポン',
    leadWinter: '札幌の奥座敷・定山渓温泉！渓谷一面が白銀に染まる雪景色を眺めながらの名湯雪見風呂と、北海道の旬の味覚ビュッフェ。札幌市の楽天ふるさと納税で寄付額の最大30%分の宿泊クーポンを獲得し、有効期限最長3年・実質2,000円負担で予約する冬の北海道温泉リゾート旅。',
    h2Winter: '白銀の雪見露天風呂と北海道冬の味覚！定山渓温泉の癒やしリゾート'
  },
  'furusato-tax-hakone-gora-autumn-leaves-stay': {
    muni: '神奈川県箱根町',
    area: '箱根強羅温泉',
    newTitle: '【12/31締切】冬の箱根強羅温泉・大涌谷望む名湯露天と会席！箱根町ふるさと納税宿泊クーポン',
    leadWinter: '都心からアクセス抜群の箱根強羅温泉！雪化粧した箱根連山や大涌谷を望む客室露天風呂、にごり湯の温泉、本格創作会席を堪能。神奈川県箱根町の楽天ふるさと納税で寄付額の最大30%分の宿泊クーポンを獲得し、有効期限最長3年で予約する冬の箱根強羅名門ステイ。',
    h2Winter: '大涌谷を望む絶景雪見露天風呂と極上会席！冬の箱根強羅を満喫する名宿'
  },
  'furusato-tax-arashiyama-togetsukyo-autumn-leaves-stay': {
    muni: '京都府京都市',
    area: '京都嵐山',
    newTitle: '【12/31締切】冬の京都嵐山・静寂の渡月橋と嵐山温泉！京都市ふるさと納税宿泊クーポン',
    leadWinter: '凛とした冬の澄んだ空気に包まれる京都嵐山。雪化粧の渡月橋、静寂の竹林の小径、そして冷えた身体を芯から温める嵐山温泉と京会席。京都市の楽天ふるさと納税で寄付額の最大30%分の宿泊クーポンを獲得し、最長3年有効・実質2,000円負担で予約する冬の大人の京都旅。',
    h2Winter: '雪化粧の渡月橋と静寂の竹林！冬の京都嵐山温泉で過ごす贅沢な休日'
  },
  'furusato-tax-karuizawa-kumobaike-autumn-leaves-stay': {
    muni: '長野県軽井沢町',
    area: '軽井沢',
    newTitle: '【12/31締切】冬の軽井沢リゾート・暖炉ヴィラと白銀の星空！軽井沢町ふるさと納税宿泊クーポン',
    leadWinter: '冬の軽井沢で過ごす静寂と洗練のリゾートステイ。暖炉の火が揺らめくプライベートヴィラ、澄み切った満天の星空、軽井沢プリンススキー場を満喫。長野県軽井沢町の楽天ふるさと納税で寄付額の最大30%分の宿泊クーポンを獲得し、有効期限3年で予約する冬の軽井沢。',
    h2Winter: '暖炉付きプライベートヴィラと冬の星空！軽井沢の洗練リゾートステイ'
  },
  'furusato-tax-gero-gassho-autumn-leaves-stay': {
    muni: '岐阜県下呂市',
    area: '下呂温泉',
    newTitle: '【12/31締切】下呂温泉・冬の日本三名泉ととろける飛騨牛！下呂市ふるさと納税宿泊クーポン',
    leadWinter: '日本三名泉・下呂温泉！美容液のように肌を包み込むpH9以上のとろとろ美肌湯と、A5飛騨牛のすき焼き・ステーキ会席。岐阜県下呂市の楽天ふるさと納税で寄付額の最大30%分の宿泊クーポンを獲得し、有効期限最長3年・あとから適用OKで予約する冬の下呂温泉美食旅。',
    h2Winter: '日本三名泉のとろとろ美肌湯と極上飛騨牛会席！冬の下呂温泉名旅館'
  },
  'furusato-tax-nasu-chause-autumn-leaves-stay': {
    muni: '栃木県那須町',
    area: '那須温泉郷',
    newTitle: '【12/31締切】那須温泉郷・白濁の名湯「鹿の湯」と雪見ロッジ！那須町ふるさと納税宿泊クーポン',
    leadWinter: '白銀の那須連山を望む那須温泉郷！1300年の歴史を誇る白濁硫黄泉「鹿の湯」源泉かけ流しの名湯と、暖炉付き高原ロッジ。栃木県那須町の楽天ふるさと納税で寄付額の最大30%分の宿泊クーポンを獲得し、有効期限最長3年・実質2,000円負担で予約する冬の那須高原リゾート旅。',
    h2Winter: '開湯1300年の白濁名湯「鹿の湯」と雪見露天！那須高原の冬リゾート宿'
  },
  'furusato-tax-kurokawa-autumn-leaves-stay': {
    muni: '熊本県南小国町',
    area: '黒川温泉',
    newTitle: '【12/31締切】黒川温泉・冬の湯めぐりと里山雪見露天！南小国町ふるさと納税宿泊クーポン',
    leadWinter: '里山に佇む風情ある秘湯・黒川温泉！名物「入湯手形」で風情異なる3か所の露天風呂を巡り、川沿いの雪景色とあか牛の炭火焼きを堪能。熊本県南小国町の楽天ふるさと納税で寄付額の最大30%分の宿泊クーポンを獲得し、有効期限最長3年で予約する冬の黒川温泉旅。',
    h2Winter: '名物「入湯手形」で巡る雪見露天風呂と囲炉裏会席！黒川温泉の里山宿'
  },
  'furusato-tax-miyajima-autumn-leaves-stay': {
    muni: '広島県廿日市市',
    area: '宮島・厳島',
    newTitle: '【12/31締切】宮島・厳島神社ナイトウォークと大鳥居！廿日市市ふるさと納税宿泊クーポン',
    leadWinter: '宿泊者だけが出会える静寂の宮島ナイトウォーク！ライトアップされた大鳥居を望む海見え露天風呂と極上の牡蠣料理。広島県廿日市市の楽天ふるさと納税で寄付額の最大30%分の宿泊クーポンを獲得し、有効期限最長3年・実質2,000円負担で予約する冬の宮島名宿ステイ。',
    h2Winter: '宿泊者限定の静寂な宮島ナイトウォークと絶景海見え露天風呂の宿'
  },
  'furusato-tax-unzen-autumn-leaves-stay': {
    muni: '長崎県雲仙市',
    area: '雲仙温泉',
    newTitle: '【12/31締切】雲仙温泉・冬の地獄湯煙と白濁硫黄泉！雲仙市ふるさと納税宿泊クーポン',
    leadWinter: '日本最初の国立公園・雲仙温泉！もうもうと立ちのぼる雲仙地獄の湯煙と、身体を芯から温める白濁硫黄泉。長崎県雲仙市の楽天ふるさと納税で寄付額の最大30%分の宿泊クーポンを獲得し、有効期限最長3年・あとから適用OKで予約する冬の雲仙温泉旅。',
    h2Winter: '立ちのぼる雲仙地獄の湯煙と濃厚な白濁硫黄泉！冬の雲仙温泉名旅館'
  },
  'furusato-tax-beppu-kannawa-autumn-leaves-stay': {
    muni: '大分県別府市',
    area: '別府鉄輪温泉',
    newTitle: '【12/31締切】別府鉄輪温泉・冬の地獄蒸しと湯煙展望露天！別府市ふるさと納税宿泊クーポン',
    leadWinter: '温泉湧出量日本一を誇る別府温泉郷・鉄輪温泉！名物「地獄蒸し料理」の豊かな蒸気と、別府湾や市街を一望する展望露天風呂。大分県別府市の楽天ふるさと納税で寄付額の最大30%分の宿泊クーポンを獲得し、有効期限最長3年で予約する冬の別府温泉旅。',
    h2Winter: '湯けむり立ちのぼる鉄輪温泉街と名物「地獄蒸し料理」を堪能する名宿'
  },
  'furusato-tax-kusatsu-onsen-yubatake-walk-luxury-stay': {
    muni: '群馬県草津町',
    area: '草津温泉・湯畑',
    newTitle: '【12/31締切】草津温泉・冬の湯畑散策と雪見掛け流し露天！草津町ふるさと納税宿泊クーポン',
    leadWinter: '日本三名泉の筆頭・草津温泉！立ちのぼる湯煙と幻想的な夜のライトアップに包まれる湯畑へ徒歩すぐ。毎分3万2千リットルの湧出量を誇るpH2の強酸性源泉掛け流し風呂と名物湯もみショー。群馬県草津町の楽天ふるさと納税で寄付額の最大30%分の宿泊クーポンを獲得し、有効期限3年・実質2,000円で泊まる冬の草津名門宿完全ガイド。',
    h2Winter: 'エメラルドグリーンに輝く湯畑と立ちのぼる硫黄の湯煙！天下の名湯・草津温泉の冬旅'
  },
  'furusato-tax-hakone-onsen-open-air-bath-stay': {
    muni: '神奈川県箱根町',
    area: '箱根温泉・客室露天風呂',
    newTitle: '【12/31締切】箱根温泉・客室露天風呂付き宿で雪見風呂！箱根町ふるさと納税宿泊クーポン',
    leadWinter: '誰にも邪魔されず24時間好きな時に名湯を満喫できる、箱根の客室露天風呂付き温泉宿特集！雪化粧の庭園や山並みを眺めながらのプライベート雪見風呂と極上会席。神奈川県箱根町の楽天ふるさと納税で寄付額の最大30%分の宿泊クーポンを獲得し、有効期限3年・実質2,000円負担で予約する冬の贅沢箱根ステイ。',
    h2Winter: 'プライベートな客室露天風呂から望む冬景色！誰にも邪魔されない至福の箱根旅'
  },
  'furusato-tax-dogo-onsen-honkan-walk-luxury-stay': {
    muni: '愛媛県松山市',
    area: '道後温泉本館',
    newTitle: '【12/31締切】道後温泉本館・冬の名湯散策と瀬戸内鯛めし！松山市ふるさと納税宿泊クーポン',
    leadWinter: '全館営業再開した歴史の殿堂・道後温泉本館へ徒歩すぐ！3000年の歴史を誇る美肌の湯と、新鮮な瀬戸内真鯛を贅沢に使った郷土料理「鯛めし」会席。愛媛県松山市の楽天ふるさと納税で寄付額の最大30%分の宿泊クーポンを獲得し、有効期限最長3年で予約する冬の道後温泉旅。',
    h2Winter: '保存修理を終えた道後温泉本館と名湯散策！瀬戸内の旬を味わう老舗旅館'
  },
  'furusato-tax-atami-ocean-view-fireworks-hotel-stay': {
    muni: '静岡県熱海市',
    area: '熱海温泉・海上花火',
    newTitle: '【12/31締切】熱海海上花火大会・客室から観賞する冬花火の宿！熱海市ふるさと納税宿泊クーポン',
    leadWinter: '空気が澄み渡る冬こそ最も美しい熱海海上花火大会！人混みを避けて客室やお風呂から特等席で大迫力のスターマインを独占観賞。静岡県熱海市の楽天ふるさと納税で寄付額の最大30%分の宿泊クーポンを獲得し、有効期限最長3年・あとから適用OKで楽しむ冬の熱海花火リゾート。',
    h2Winter: 'お部屋や露天風呂から大迫力の冬花火を独占！熱海海上花火大会の特等席宿'
  },
  'furusato-tax-yufuin-onsen-kinrinko-luxury-stay': {
    muni: '大分県由布市',
    area: '由布院温泉・金鱗湖',
    newTitle: '【12/31締切】由布院温泉・冬の朝霧と金鱗湖・離れ客室露天！由布市ふるさと納税宿泊クーポン',
    leadWinter: '冬の早朝、湖面から湯気が立ち上る幻想的な朝霧の金鱗湖。由布岳の絶景を望む静寂の離れ宿で、源泉掛け流しの客室露天風呂と豊後牛会席を堪能。大分県由布市の楽天ふるさと納税で寄付額の最大30%分の宿泊クーポンを獲得し、有効期限最長3年で予約する冬のご褒美由布院ステイ。',
    h2Winter: '幻想的な冬の朝霧に包まれる金鱗湖と由布岳！静寂の離れ露天風呂宿'
  },
  'furusato-tax-kyoto-onsen-ryokan-machiya-stay': {
    muni: '京都府京都市',
    area: '京都温泉・京町家',
    newTitle: '【12/31締切】冬の京都・温泉旅館と一棟貸切町家ステイ！京都市ふるさと納税宿泊クーポン',
    leadWinter: '観光客が落ち着く冬こそ京都の真髄を味わうベストシーズン！嵐山や大原の天然温泉旅館や、暮らすように泊まる一棟貸切の伝統京町家。京都市の楽天ふるさと納税で寄付額の最大30%分の宿泊クーポンを獲得し、最長3年有効・実質2,000円負担で予約する冬の古都京都ステイ。',
    h2Winter: '冬の静寂に包まれる古都の温泉旅館と伝統町家！情緒豊かな京都ステイ'
  },
  'furusato-tax-okinawa-beach-resort-luxury-stay': {
    muni: '沖縄県恩納村など',
    area: '沖縄ビーチリゾート',
    newTitle: '【12/31締切】冬の沖縄リゾート・花粉ゼロの温暖リゾートホテル！ふるさと納税宿泊クーポン',
    leadWinter: '真冬でも平均気温18度！本州の寒さと花粉を脱出して過ごす沖縄のラグジュアリーリゾートステイ。エメラルドブルーの東シナ海を一望するオーシャンビュー客室と極上スパ。恩納村や名護市の楽天ふるさと納税で寄付額の最大30%分の宿泊クーポンを獲得し、有効期限3年で予約する冬の沖縄旅。',
    h2Winter: '真冬でも温暖な楽園！東シナ海を一望する最高峰ビーチリゾートホテル'
  },
  'furusato-tax-kinosaki-onsen-sotoyu-meguri-ryokan-stay': {
    muni: '兵庫県豊岡市',
    area: '城崎温泉・外湯めぐり',
    newTitle: '【12/31締切】城崎温泉・七大外湯めぐりと本場冬のカニ会席！豊岡市ふるさと納税宿泊クーポン',
    leadWinter: '浴衣に下駄を鳴らして巡る城崎温泉の七大外湯！雪景色が美しい大谿川の柳並木を散策し、夕食には甘みたっぷりの本場・松葉ガニ尽くし会席と但馬牛。兵庫県豊岡市の楽天ふるさと納税で寄付額の最大30%分の宿泊クーポンを獲得し、有効期限最長3年で予約する冬の城崎温泉旅。',
    h2Winter: '雪の柳並木を浴衣でカラコロ巡る七大外湯と絶品カニ会席の宿'
  },
  'furusato-tax-kurokawa-onsen-yumeguri-luxury-stay': {
    muni: '熊本県南小国町',
    area: '黒川温泉・入湯手形',
    newTitle: '【12/31締切】黒川温泉・入湯手形で巡る冬の雪見秘湯露天！南小国町ふるさと納税宿泊クーポン',
    leadWinter: '渓流沿いに湯煙が立ちのぼる秘境・黒川温泉郷！木製の「入湯手形」で趣異なる3つの絶景露天風呂を巡り、夜は囲炉裏で熊本名物のあか牛ステーキを堪能。熊本県南小国町の楽天ふるさと納税で寄付額の最大30%分の宿泊クーポンを獲得し、有効期限最長3年で予約する冬の里山温泉ステイ。',
    h2Winter: '渓流沿いの雪見露天風呂と入湯手形！黒川温泉の情緒あふれる湯巡り名宿'
  },
  'furusato-tax-beppu-onsen-jigoku-meguri-stay': {
    muni: '大分県別府市',
    area: '別府温泉・地獄めぐり',
    newTitle: '【12/31締切】別府温泉・地獄めぐりと絶景温泉リゾートホテル！別府市ふるさと納税宿泊クーポン',
    leadWinter: '冬の寒さの中でひときわ豪快に立ちのぼる別府の湯煙！コバルトブルーの海地獄や真っ赤な血の池地獄観光と、別府湾を一望する展望棚湯温泉ホテル。大分県別府市の楽天ふるさと納税で寄付額の最大30%分の宿泊クーポンを獲得し、有効期限最長3年で予約する冬の別府温泉ファミリー＆カップル旅。',
    h2Winter: '豪快な地獄めぐりと別府湾を一望する絶景展望露天風呂リゾート'
  },
  'furusato-tax-ginzan-onsen-taisho-romantic-stay': {
    muni: '山形県尾花沢市',
    area: '銀山温泉',
    newTitle: '【12/31締切】銀山温泉・白銀の大正ロマンとガス灯雪景色！尾花沢市ふるさと納税宿泊クーポン',
    leadWinter: '世界中から旅人が憧れる白銀の銀山温泉！雪化粧した木造多層建築の旅館群と、夕暮れの川沿いをオレンジ色に照らすガス灯の温かな光。山形県尾花沢市の楽天ふるさと納税で寄付額の最大30%分の宿泊クーポンを獲得し、有効期限最長3年・実質自己負担2,000円で予約する冬の奇跡の銀山温泉ステイ。',
    h2Winter: 'ガス灯揺らめく白銀の雪景色と大正ロマン！一度は泊まりたい銀山温泉の名宿'
  },
  'furusato-tax-zao-echoline-autumn-leaves-stay': {
    muni: '山形県山形市・蔵王温泉',
    area: '蔵王温泉・樹氷',
    newTitle: '【12/31締切】蔵王温泉・スノーモンスター樹氷と強酸性硫黄泉！山形市ふるさと納税宿泊クーポン',
    leadWinter: '世界的絶景「スノーモンスター」樹氷のパノラマと、標高900mに湧く開湯1900年の蔵王温泉！肌をツルツルにする強酸性の白濁硫黄泉と名物山形牛のすき焼き。山形市の楽天ふるさと納税で寄付額の最大30%分の宿泊クーポンを獲得し、有効期限最長3年・実質2,000円で予約する冬の蔵王温泉スキー＆名湯旅。',
    h2Winter: '世界に誇るスノーモンスター樹氷と強酸性白濁硫黄泉！冬の蔵王温泉名宿'
  },
  'furusato-tax-noboribetsu-jigokudani-onsen-luxury-stay': {
    muni: '北海道登別市',
    area: '登別温泉・地獄谷',
    newTitle: '【12/31締切】登別温泉・冬の地獄谷と9つの名湯雪見露天！登別市ふるさと納税宿泊クーポン',
    leadWinter: '北海道一の名湯・登別温泉！湯煙立ち込める地獄谷の雪景色と、硫黄泉・食塩泉・鉄泉など多彩な名湯を一度に巡る大浴場、豪華北海道バイキング。北海道登別市の楽天ふるさと納税で寄付額の最大30%分の宿泊クーポンを獲得し、有効期限最長3年で予約する冬の北海道温泉旅行。',
    h2Winter: '冬の地獄谷雪景色と多彩な泉質を誇る名湯雪見風呂！登別温泉の極上リゾート'
  },
  'furusato-tax-gero-onsen-bihada-luxury-stay': {
    muni: '岐阜県下呂市',
    area: '下呂温泉・美人の湯',
    newTitle: '【12/31締切】下呂温泉・美人の湯名宿と飛騨川の絶景雪見露天！下呂市ふるさと納税宿泊クーポン',
    leadWinter: '日本三名泉の一角・下呂温泉の代表名旅館特集！肌に吸い付くようなとろとろのアルカリ性単純温泉と、飛騨川のせせらぎを望む雪見露天風呂、とろけるA5飛騨牛会席。岐阜県下呂市の楽天ふるさと納税で寄付額の最大30%分の宿泊クーポンを獲得し、有効期限最長3年で予約する冬の下呂名宿旅。',
    h2Winter: '飛騨川のせせらぎととろとろの美肌湯！下呂温泉を代表する最高峰の老舗旅館'
  }
};

const changedList = [];

// 1. priority30 の更新
for (const [slug, data] of Object.entries(PRIORITY_30_MAP)) {
  const filePath = path.join(appDir, slug, 'page.tsx');
  if (!fs.existsSync(filePath)) continue;

  let code = fs.readFileSync(filePath, 'utf8');
  const oldTitleMatch = code.match(/title:\s*['"`]([\s\S]*?)['"`],/);
  const oldTitle = oldTitleMatch ? oldTitleMatch[1] : '';

  // title 更新
  code = code.replace(/title:\s*['"`][\s\S]*?['"`],/, `title: '${data.newTitle}',`);
  code = code.replace(/openGraph:\s*\{[\s\S]*?title:\s*['"`][\s\S]*?['"`],/, (m) => {
    return m.replace(/title:\s*['"`][\s\S]*?['"`],/, `title: '${data.newTitle}',`);
  });

  // H1 更新
  code = code.replace(/<h1[\s\S]*?>[\s\S]*?<\/h1>/, `<h1 className="text-2xl md:text-4xl font-extrabold text-slate-900 tracking-tight leading-tight mb-4">${data.newTitle}</h1>`);

  // H2 季節更新
  if (data.h2Winter) {
    code = code.replace(/<h2 className="text-xl md:text-2xl font-bold text-amber-950 mb-4 flex items-center gap-2">[\s\S]*?<\/h2>/, `<h2 className="text-xl md:text-2xl font-bold text-amber-950 mb-4 flex items-center gap-2">${data.h2Winter}</h2>`);
  }

  // リード文 季節更新
  if (data.leadWinter) {
    code = code.replace(/<p className="text-base md:text-lg text-gray-800 leading-relaxed mb-6">[\s\S]*?<\/p>/, `<p className="text-base md:text-lg text-gray-800 leading-relaxed mb-6">${data.leadWinter}</p>`);
  }

  fs.writeFileSync(filePath, code, 'utf8');
  changedList.push({
    url: `https://croud-travel.pages.dev/${slug}/`,
    oldTitle,
    newTitle: data.newTitle,
    type: 'Priority30'
  });
}

console.log(`Updated Priority 30 articles.`);

// 2. 残りの紅葉系記事のタイトル＆リード文の冬化
const autumnList = JSON.parse(fs.readFileSync('scripts/autumn_titles_list.json', 'utf8'));

for (const item of autumnList) {
  if (PRIORITY_30_MAP[item.slug]) continue; // 優先30件はすでに処理済み
  const filePath = path.join(appDir, item.slug, 'page.tsx');
  if (!fs.existsSync(filePath)) continue;

  let code = fs.readFileSync(filePath, 'utf8');
  const oldTitle = item.title;

  // タイトルの紅葉ワードを冬・温泉ワードへ知的に変換
  let newTitle = oldTitle
    .replace(/錦秋紅葉/g, '冬の雪景色と名湯')
    .replace(/紅葉名所/g, '冬の名湯名所')
    .replace(/紅葉まつり/g, '冬の味覚と名湯')
    .replace(/紅葉ライトアップ/g, '冬のライトアップと雪見風呂')
    .replace(/もみじライトアップ/g, '冬のライトアップと温泉')
    .replace(/紅葉ハイキング/g, '冬の散策と名湯')
    .replace(/もみじハイキング/g, '冬の散策と名湯')
    .replace(/紅葉狩り/g, '冬の雪見温泉')
    .replace(/奇岩紅葉/g, '奇岩の雪景色と名湯')
    .replace(/渓谷美紅葉/g, '渓谷雪景色と名湯')
    .replace(/松並木紅葉/g, '松並木の冬景色と名湯')
    .replace(/黄金紅葉/g, '冬の白銀絶景と名湯')
    .replace(/秘湯紅葉/g, '秘湯雪見風呂')
    .replace(/紅葉/g, '冬景色と名湯')
    .replace(/もみじ/g, '冬の温泉')
    .replace(/モミジ/g, '冬の温泉');

  // 【12/31締切】プレフィックスを追加（まだ無ければ）
  if (!newTitle.includes('12/31締切')) {
    newTitle = '【12/31締切】' + newTitle;
  }

  if (newTitle !== oldTitle) {
    code = code.replace(/title:\s*['"`][\s\S]*?['"`],/, `title: '${newTitle}',`);
    code = code.replace(/openGraph:\s*\{[\s\S]*?title:\s*['"`][\s\S]*?['"`],/, (m) => {
      return m.replace(/title:\s*['"`][\s\S]*?['"`],/, `title: '${newTitle}',`);
    });
    // H1更新
    code = code.replace(/<h1[\s\S]*?>[\s\S]*?<\/h1>/, `<h1 className="text-2xl md:text-4xl font-extrabold text-slate-900 tracking-tight leading-tight mb-4">${newTitle}</h1>`);

    // リード文中の紅葉を冬に置換
    code = code.replace(/紅葉/g, '冬の温泉情緒');
    code = code.replace(/もみじ/g, '冬景色');

    fs.writeFileSync(filePath, code, 'utf8');
    changedList.push({
      url: `https://croud-travel.pages.dev/${item.slug}/`,
      oldTitle,
      newTitle,
      type: 'GeneralAutumn'
    });
  }
}

fs.writeFileSync('scripts/r2_changed_titles.json', JSON.stringify(changedList, null, 2), 'utf8');
console.log(`Total titles changed to winter format: ${changedList.length} articles.`);
