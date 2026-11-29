const fs = require('fs');
const path = require('path');

// priority30.md の30件リストと各自治体・冬差し替え情報
const PRIORITY_30_CONFIGS = [
  {
    slug: 'furusato-tax-miyajima-momijidani-autumn-leaves-stay',
    municipality: '広島県廿日市市',
    areaName: '宮島・厳島神社',
    winterTheme: '【宮島・冬の厳島神社】初詣と大鳥居の雪景色！廿日市市ふるさと納税クーポン宿泊ガイド',
    newMeta: '世界遺産・安芸の宮島へ！冬の厳島神社初詣や雪化粧の大鳥居、名物牡蠣会席を味わう極上宿。広島県廿日市市のふるさと納税で寄付額の最大30%分の宿泊クーポンを獲得。有期限3年・実質2,000円負担で予約する完全ガイド。',
    links: [
      { text: '宮島のおすすめ厳選宿選びガイド', url: '/furusato-tax-miyajima-autumn-leaves-stay/' },
      { text: '厳島神社参拝と高級旅館特集', url: '/furusato-tax-miyajima-itsukushima-shrine-luxury-stay/' }
    ]
  },
  {
    slug: 'furusato-tax-atami-baien-autumn-leaves-stay',
    municipality: '静岡県熱海市',
    areaName: '熱海温泉・熱海梅園',
    winterTheme: '【熱海温泉＆日本一早咲きの梅】海上花火と熱海梅園！熱海市ふるさと納税クーポン宿泊ガイド',
    newMeta: '熱海梅園の日本一早咲きの梅（1〜2月）と熱海海上花火大会、名湯露天風呂を満喫！静岡県熱海市のふるさと納税で寄付額の最大30%分の宿泊クーポンを獲得。有効期限最大3年・あとから適用対応で賢く泊まる冬の熱海旅。',
    links: [
      { text: '熱海海上花火が見える絶景ホテル特集', url: '/furusato-tax-atami-ocean-view-fireworks-hotel-stay/' },
      { text: '熱海温泉オーシャンビュー名旅館ガイド', url: '/furusato-tax-atami-onsen-fireworks-ocean-stay/' }
    ]
  },
  {
    slug: 'furusato-tax-kinosaki-autumn-leaves-stay',
    municipality: '兵庫県豊岡市',
    areaName: '城崎温泉',
    winterTheme: '【城崎温泉・冬の松葉ガニ旅】七田外湯めぐりと本場カニ尽くし！豊岡市ふるさと納税宿泊ガイド',
    newMeta: '冬の城崎温泉は本場・松葉ガニの季節！柳並木の雪景色と七田外湯めぐりを浴衣で堪能。兵庫県豊岡市のふるさと納税で寄付額の最大30%分の宿泊クーポンを獲得。有効期限3年・実質自己負担2,000円で予約する冬の美食温泉旅。',
    links: [
      { text: '城崎温泉 七大外湯めぐり完全ガイド', url: '/furusato-tax-kinosaki-onsen-sotoyu-meguri-ryokan-stay/' },
      { text: '城崎・津居山ガニ本解禁の美食旅館特集', url: '/furusato-tax-kinosaki-tsuiyama-crab-autumn-stay/' }
    ]
  },
  {
    slug: 'furusato-tax-ikaho-kajikabashi-autumn-leaves-stay',
    municipality: '群馬県渋川市',
    areaName: '伊香保温泉',
    winterTheme: '【伊香保温泉・冬の石段街】黄金の湯・白銀の湯と雪見露天！渋川市ふるさと納税宿泊ガイド',
    newMeta: '名物365段の石段街と湯けむり情緒！茶褐色の名湯「黄金の湯」と「白銀の湯」を満喫。群馬県渋川市のふるさと納税で寄付額の最大30%分の宿泊クーポンを獲得。有効期限3年・実質2,000円負担で予約する冬の伊香保温泉完全ガイド。',
    links: [
      { text: '伊香保温泉 石段街の老舗旅館特集', url: '/furusato-tax-ikaho-onsen-ishidan-golden-bath-stay/' },
      { text: '榛名湖と伊香保温泉の絶景リゾートガイド', url: '/furusato-tax-harunako-ikaho-autumn-stay/' }
    ]
  },
  {
    slug: 'furusato-tax-arima-zuihoji-autumn-leaves-stay',
    municipality: '兵庫県神戸市',
    areaName: '有馬温泉',
    winterTheme: '【有馬温泉・冬の金泉銀泉】日本三古湯の濁り湯と神戸牛！神戸市ふるさと納税宿泊ガイド',
    newMeta: '日本最古の名湯・有馬温泉！鉄分濃厚な赤褐色の「金泉」と炭酸ラジウム泉「銀泉」を堪能。兵庫県神戸市のふるさと納税で寄付額の最大30%分の宿泊クーポンを獲得。最長3年有効・実質2,000円負担で予約する冬のご褒美温泉旅。',
    links: [
      { text: '有馬温泉 金泉・銀泉と神戸牛極上旅館特集', url: '/furusato-tax-arima-onsen-kinsen-ginsen-luxury-stay/' },
      { text: '関西屈指の高級リゾートホテルガイド', url: '/posts/furusato-tax-luxury-ryokan-ranking-japan-hotels-guide/' }
    ]
  },
  {
    slug: 'furusato-tax-shuzenji-autumn-leaves-bamboo-stay',
    municipality: '静岡県伊豆市',
    areaName: '伊豆修善寺温泉',
    winterTheme: '【修善寺温泉・冬の竹林小径】伊豆の小京都で過ごす静寂の名湯！伊豆市ふるさと納税宿泊ガイド',
    newMeta: '伊豆の小京都・修善寺温泉！清流桂川沿いの竹林の小径や独鈷の湯を散策。静岡県伊豆市のふるさと納税で寄付額の最大30%分の宿泊クーポンを獲得。有効期限3年・あとから適用対応で風情ある老舗旅館に実質2,000円で泊まる旅。',
    links: [
      { text: '修善寺温泉 竹林の小径と歴史の宿特集', url: '/furusato-tax-shuzenji-onsen-bamboo-heritage-stay/' },
      { text: '中伊豆・天城の自然と美食宿ガイド', url: '/furusato-tax-shizuoka-shuzenji-nakaizu-autumn-stay/' }
    ]
  },
  {
    slug: 'furusato-tax-jozankei-hoheikyo-autumn-leaves-stay',
    municipality: '北海道札幌市',
    areaName: '定山渓温泉',
    winterTheme: '【定山渓温泉・冬の雪見露天】札幌の奥座敷で味わう白銀渓谷美！札幌市ふるさと納税宿泊ガイド',
    newMeta: '札幌中心部から約1時間の雪国温泉リゾート・定山渓温泉！渓谷の雪景色を望む絶景露天風呂と北海道ビュッフェ。札幌市のふるさと納税で寄付額の最大30%分の宿泊クーポンを獲得。有効期限3年・実質2,000円負担で予約する冬旅。',
    links: [
      { text: '定山渓温泉 札幌リトリートおすすめ宿特集', url: '/furusato-tax-jozankei-onsen-sapporo-retreat-stay/' },
      { text: '北海道の冬・パウダースノー名宿ガイド', url: '/furusato-tax-niseko-powder-snow-luxury-resort-stay/' }
    ]
  },
  {
    slug: 'furusato-tax-hakone-gora-autumn-leaves-stay',
    municipality: '神奈川県箱根町',
    areaName: '箱根強羅温泉',
    winterTheme: '【冬の箱根強羅温泉】大涌谷を望む名湯露天と極上会席！箱根町ふるさと納税宿泊ガイド',
    newMeta: '都心からアクセス抜群の箱根強羅温泉！客室露天風呂やにごり湯、美術館巡りと箱根フレンチを堪能。神奈川県箱根町のふるさと納税で寄付額の最大30%分の宿泊クーポンを獲得。有効期限3年・実質自己負担2,000円で予約する冬の箱根旅。',
    links: [
      { text: '箱根温泉 絶景露天風呂付き客室の宿特集', url: '/furusato-tax-hakone-onsen-open-air-bath-stay/' },
      { text: '箱根湯本 温泉街散策と老舗旅館ガイド', url: '/furusato-tax-hakone-yumoto-gateway-luxury-stay/' }
    ]
  },
  {
    slug: 'furusato-tax-arashiyama-togetsukyo-autumn-leaves-stay',
    municipality: '京都府京都市',
    areaName: '京都嵐山',
    winterTheme: '【冬の京都嵐山】渡月橋・竹林の小径の静寂と嵐山温泉！京都市ふるさと納税宿泊ガイド',
    newMeta: '冬の澄んだ空気に包まれる京都嵐山！雪化粧の渡月橋、静寂の竹林の小径、名湯・嵐山温泉と京会席。京都市のふるさと納税で寄付額の最大30%分の宿泊クーポンを獲得。最長3年有効・実質2,000円負担で予約する冬の京都旅。',
    links: [
      { text: '京都嵐山 竹林の小径とラグジュアリー宿特集', url: '/furusato-tax-kyoto-arashiyama-bamboo-luxury-stay/' },
      { text: '京都の温泉旅館・町家ステイ完全ガイド', url: '/furusato-tax-kyoto-onsen-ryokan-machiya-stay/' }
    ]
  },
  {
    slug: 'furusato-tax-karuizawa-kumobaike-autumn-leaves-stay',
    municipality: '長野県軽井沢町',
    areaName: '軽井沢',
    winterTheme: '【冬の軽井沢リゾート】暖炉ヴィラと白銀の星空・スキー！軽井沢町ふるさと納税宿泊ガイド',
    newMeta: '冬の軽井沢で過ごす大人のリゾートステイ！暖炉付きヴィラ、澄み切った満天の星空、スキーやアウトレットを満喫。長野県軽井沢町のふるさと納税で寄付額の最大30%分の宿泊クーポンを獲得。有効期限3年・実質2,000円負担で予約。',
    links: [
      { text: '軽井沢ラグジュアリーリゾートヴィラ特集', url: '/furusato-tax-karuizawa-luxury-resort-villa-stay/' },
      { text: '長野県の名湯・温泉リゾート完全ガイド', url: '/posts/furusato-tax-luxury-ryokan-ranking-japan-hotels-guide/' }
    ]
  },
  {
    slug: 'furusato-tax-gero-gassho-autumn-leaves-stay',
    municipality: '岐阜県下呂市',
    areaName: '下呂温泉',
    winterTheme: '【冬の下呂温泉】日本三名泉の美肌湯と極上飛騨牛！下呂市ふるさと納税宿泊ガイド',
    newMeta: '日本三名泉・下呂温泉！美容液のようなpH9以上の滑らかな美肌湯と、とろける飛騨牛会席を堪能。岐阜県下呂市のふるさと納税で寄付額の最大30%分の宿泊クーポンを獲得。有効期限3年・あとから適用OKで予約する冬の下呂温泉旅。',
    links: [
      { text: '下呂温泉 美肌の湯と老舗名旅館特集', url: '/furusato-tax-gero-onsen-bihada-luxury-stay/' },
      { text: '飛騨高山・白川郷と下呂の周遊ガイド', url: '/furusato-tax-gero-hidatakayama-autumn-beef-stay/' }
    ]
  },
  {
    slug: 'furusato-tax-nasu-chause-autumn-leaves-stay',
    municipality: '栃木県那須町',
    areaName: '那須温泉郷',
    winterTheme: '【冬の那須高原温泉】白濁の名湯「鹿の湯」と雪景色ロッジ！那須町ふるさと納税宿泊ガイド',
    newMeta: '那須連山の雪景色と1300年の歴史を誇る名湯「鹿の湯」！温泉リゾートヴィラや暖炉付きホテル。栃木県那須町のふるさと納税で寄付額の最大30%分の宿泊クーポンを獲得。有効期限3年・実質2,000円負担で予約する冬の那須高原旅。',
    links: [
      { text: '那須温泉 鹿の湯源泉とリゾート宿特集', url: '/furusato-tax-nasu-onsen-shikanoyu-resort-stay/' },
      { text: '那須高原 ファミリー＆カップルおすすめ宿ガイド', url: '/furusato-tax-nasu-highland-onsen-resort-stay/' }
    ]
  },
  {
    slug: 'furusato-tax-kurokawa-autumn-leaves-stay',
    municipality: '熊本県南小国町',
    areaName: '黒川温泉',
    winterTheme: '【黒川温泉・冬の湯めぐり】入湯手形と立ちのぼる湯けむり里山！南小国町ふるさと納税宿泊ガイド',
    newMeta: '里山に佇む秘湯・黒川温泉！名物「入湯手形」で3か所の露天風呂を巡り、川沿いの雪景色とあか牛会席を満喫。熊本県南小国町のふるさと納税で寄付額の最大30%分の宿泊クーポンを獲得。有効期限3年・実質2,000円負担で予約する冬旅。',
    links: [
      { text: '黒川温泉 入湯手形と絶景露天風呂特集', url: '/furusato-tax-kurokawa-onsen-yumeguri-luxury-stay/' },
      { text: '阿蘇・黒川温泉の里山リトリートガイド', url: '/furusato-tax-kurokawa-onsen-satoyama-roten-stay/' }
    ]
  },
  {
    slug: 'furusato-tax-miyajima-autumn-leaves-stay',
    municipality: '広島県廿日市市',
    areaName: '宮島・廿日市市',
    winterTheme: '【宮島の宿選び完全攻略】嚴島神社を望む海見え露天と名物牡蠣！廿日市市ふるさと納税宿泊ガイド',
    newMeta: '宮島での宿泊先選びを徹底比較！嚴島神社の大鳥居を望む展望露天風呂や静寂の厳島ナイトウォーク。広島県廿日市市のふるさと納税で寄付額の最大30%分の宿泊クーポンを獲得。有効期限3年・実質2,000円負担で予約する宮島旅行。',
    links: [
      { text: '宮島 厳島神社初詣と老舗旅館特集', url: '/furusato-tax-miyajima-momijidani-autumn-leaves-stay/' },
      { text: '宮島 厳島神社大鳥居を望む特選宿ガイド', url: '/furusato-tax-miyajima-itsukushima-shrine-luxury-stay/' }
    ]
  },
  {
    slug: 'furusato-tax-unzen-autumn-leaves-stay',
    municipality: '長崎県雲仙市',
    areaName: '雲仙温泉',
    winterTheme: '【冬の雲仙地獄と硫黄泉】湯煙立ちのぼる白濁硫黄泉！雲仙市ふるさと納税宿泊ガイド',
    newMeta: '日本初の国立公園・雲仙温泉！もうもうと立ちのぼる雲仙地獄の湯煙と濃厚な白濁硫黄泉。長崎県雲仙市のふるさと納税で寄付額の最大30%分の宿泊クーポンを獲得。有効期限3年・あとから適用OKで予約する冬の雲仙温泉旅。',
    links: [
      { text: '雲仙温泉 硫黄泉と地獄めぐりおすすめ宿特集', url: '/furusato-tax-unzen-onsen-jigoku-sulfur-stay/' },
      { text: '長崎・小浜温泉と雲仙の周遊ガイド', url: '/furusato-tax-nagasaki-unzen-obama-autumn-stay/' }
    ]
  },
  {
    slug: 'furusato-tax-beppu-kannawa-autumn-leaves-stay',
    municipality: '大分県別府市',
    areaName: '別府鉄輪温泉',
    winterTheme: '【別府鉄輪温泉・冬の地獄蒸し】湯けむり展望露天と自炊湯治！別府市ふるさと納税宿泊ガイド',
    newMeta: '日本一の湧出量を誇る別府温泉郷・鉄輪温泉！名物「地獄蒸し料理」と湯けむり立ちのぼる風情ある温泉街。大分県別府市のふるさと納税で寄付額の最大30%分の宿泊クーポンを獲得。有効期限3年・実質2,000円負担で予約する別府温泉旅。',
    links: [
      { text: '別府温泉 地獄めぐりと宿泊クーポン完全ガイド', url: '/furusato-tax-beppu-onsen-jigoku-meguri-stay/' },
      { text: '別府鉄輪温泉 源泉かけ流し湯治宿特集', url: '/furusato-tax-beppu-kannawa-onsen-jigokumushi-stay/' }
    ]
  },
  {
    slug: 'furusato-tax-kusatsu-onsen-yubatake-walk-luxury-stay',
    municipality: '群馬県草津町',
    areaName: '草津温泉・湯畑',
    winterTheme: '【草津温泉・冬の湯畑散策】湯けむりと幻想的な雪見露天！草津町ふるさと納税宿泊ガイド',
    newMeta: '天下の名湯・草津温泉！エメラルドに輝く湯畑散策とpH2の強酸性源泉掛け流し風呂を満喫。群馬県草津町のふるさと納税で寄付額の最大30%分の宿泊クーポンを獲得。有効期限3年・実質自己負担2,000円で予約する冬の草津名宿旅。',
    links: [
      { text: 'ふるさと納税 主要20自治体クーポン比較表', url: '/furusato/coupon-table/' },
      { text: 'ふるさと納税 控除上限額シミュレーター', url: '/furusato/simulator/' }
    ]
  },
  {
    slug: 'furusato-tax-hakone-onsen-open-air-bath-stay',
    municipality: '神奈川県箱根町',
    areaName: '箱根温泉・客室露天風呂',
    winterTheme: '【箱根温泉・客室露天風呂の宿】プライベート雪見風呂と極上会席！箱根町ふるさと納税宿泊ガイド',
    newMeta: '誰にも邪魔されない至福の時間！箱根の客室露天風呂付き温泉宿特集。神奈川県箱根町のふるさと納税で寄付額の最大30%分の宿泊クーポンを獲得。有効期限3年・あとから適用可能。実質自己負担2,000円で予約する贅沢な大人の箱根旅。',
    links: [
      { text: '箱根強羅温泉 名旅館＆露天風呂特集', url: '/furusato-tax-hakone-gora-autumn-leaves-stay/' },
      { text: '全国の最高級旅館・ホテルランキングTOP12', url: '/posts/furusato-tax-luxury-ryokan-ranking-japan-hotels-guide/' }
    ]
  },
  {
    slug: 'furusato-tax-dogo-onsen-honkan-walk-luxury-stay',
    municipality: '愛媛県松山市',
    areaName: '道後温泉本館',
    winterTheme: '【道後温泉本館・冬の名湯散策】日本最古の温泉と瀬戸内鯛めし！松山市ふるさと納税宿泊ガイド',
    newMeta: '保存修理を終えた道後温泉本館へ徒歩すぐ！3000年の歴史を誇る美肌の湯と新鮮な瀬戸内鯛めし会席。愛媛県松山市のふるさと納税で寄付額の最大30%分の宿泊クーポンを獲得。有効期限3年・実質2,000円負担で予約する冬の道後温泉旅。',
    links: [
      { text: '道後温泉 歴史の宿と本館周辺ホテル特集', url: '/furusato-tax-dogo-onsen-honkan-heritage-stay/' },
      { text: '四国の温泉リゾート完全ガイド', url: '/furusato-tax-ishizuchi-omogo-dogo-autumn-stay/' }
    ]
  },
  {
    slug: 'furusato-tax-atami-ocean-view-fireworks-hotel-stay',
    municipality: '静岡県熱海市',
    areaName: '熱海温泉・海上花火',
    winterTheme: '【熱海海上花火大会】客室から特等席で観賞する冬花火の宿！熱海市ふるさと納税宿泊ガイド',
    newMeta: '夜空と相模湾を彩る大迫力の熱海海上花火大会！人混みを避けて客室やお風呂から花火を独占。静岡県熱海市のふるさと納税で寄付額の最大30%分の宿泊クーポンを獲得。有効期限3年・あとから適用OKで予約する冬の熱海花火ステイ。',
    links: [
      { text: '熱海梅園と熱海温泉の宿泊ガイド', url: '/furusato-tax-atami-baien-autumn-leaves-stay/' },
      { text: '熱海温泉 オーシャンビュー名旅館特集', url: '/furusato-tax-atami-onsen-fireworks-ocean-stay/' }
    ]
  },
  {
    slug: 'furusato-tax-yufuin-onsen-kinrinko-luxury-stay',
    municipality: '大分県由布市',
    areaName: '由布院温泉・金鱗湖',
    winterTheme: '【由布院温泉・冬の朝霧と金鱗湖】由布岳を望む離れ・客室露天！由布市ふるさと納税宿泊ガイド',
    newMeta: '冬の早朝、幻想的な朝霧が立ち込める由布院・金鱗湖！由布岳の絶景を望む静寂の離れ客室露天風呂と豊後牛。大分県由布市のふるさと納税で寄付額の最大30%分の宿泊クーポンを獲得。有効期限3年・実質2,000円負担で予約する冬旅。',
    links: [
      { text: '由布院温泉 離れ・プライベート露天宿特集', url: '/furusato-tax-yufuin-onsen-hanare-private-stay/' },
      { text: '別府・由布院の九州名湯周遊ガイド', url: '/furusato-tax-beppu-kannawa-autumn-leaves-stay/' }
    ]
  },
  {
    slug: 'furusato-tax-kyoto-onsen-ryokan-machiya-stay',
    municipality: '京都府京都市',
    areaName: '京都温泉・京町家',
    winterTheme: '【冬の京都・温泉旅館と京町家】静寂の古都で味わう雪見露天と湯豆腐！京都市ふるさと納税宿泊ガイド',
    newMeta: '観光客が落ち着く冬の京都をじっくり楽しむ！嵐山や大原の天然温泉旅館、一棟貸切の伝統京町家。京都市のふるさと納税で寄付額の最大30%分の宿泊クーポンを獲得。有効期限3年・実質2,000円負担で予約する冬の京都ステイ。',
    links: [
      { text: '京都嵐山 渡月橋と嵐山温泉おすすめ宿特集', url: '/furusato-tax-arashiyama-togetsukyo-autumn-leaves-stay/' },
      { text: '京都嵐山 竹林の小径とラグジュアリー宿ガイド', url: '/furusato-tax-kyoto-arashiyama-bamboo-luxury-stay/' }
    ]
  },
  {
    slug: 'furusato-tax-okinawa-beach-resort-luxury-stay',
    municipality: '沖縄県恩納村など',
    areaName: '沖縄ビーチリゾート',
    winterTheme: '【冬の沖縄・温暖リゾート】花粉ゼロの楽園で過ごすラグジュアリーホテル！ふるさと納税宿泊ガイド',
    newMeta: '真冬でも平均気温18度！花粉知らずの南国リゾートでオーシャンビュー客室と極上スパ。沖縄県恩納村・名護市等のふるさと納税で寄付額の最大30%分の宿泊クーポンを獲得。有効期限3年・実質2,000円負担で予約する冬の沖縄旅。',
    links: [
      { text: '全国の最高級旅館・ホテルランキングTOP12', url: '/posts/furusato-tax-luxury-ryokan-ranking-japan-hotels-guide/' },
      { text: 'ふるさと納税 主要20自治体クーポン比較表', url: '/furusato/coupon-table/' }
    ]
  },
  {
    slug: 'furusato-tax-kinosaki-onsen-sotoyu-meguri-ryokan-stay',
    municipality: '兵庫県豊岡市',
    areaName: '城崎温泉・外湯巡り',
    winterTheme: '【城崎温泉・冬の七田外湯めぐり】雪の柳並木と冬の味覚・松葉ガニ！豊岡市ふるさと納税宿泊ガイド',
    newMeta: '浴衣と下駄でカラコロ巡る城崎温泉の七大外湯！雪化粧の柳並木、名物カニすき会席と但馬牛。兵庫県豊岡市のふるさと納税で寄付額の最大30%分の宿泊クーポンを獲得。有効期限3年・実質自己負担2,000円で予約する冬の城崎温泉旅。',
    links: [
      { text: '城崎温泉 冬のカニ旅おすすめ旅館特集', url: '/furusato-tax-kinosaki-autumn-leaves-stay/' },
      { text: '城崎・津居山ガニ本解禁の美食旅館ガイド', url: '/furusato-tax-kinosaki-tsuiyama-crab-autumn-stay/' }
    ]
  },
  {
    slug: 'furusato-tax-kurokawa-onsen-yumeguri-luxury-stay',
    municipality: '熊本県南小国町',
    areaName: '黒川温泉・入湯手形',
    winterTheme: '【黒川温泉・湯守の宿】入湯手形で巡る秘湯露天と囲炉裏会席！南小国町ふるさと納税宿泊ガイド',
    newMeta: '渓流沿いに広がる風情ある黒川温泉郷！入湯手形での湯めぐりと名物あか牛の囲炉裏料理。熊本県南小国町のふるさと納税で寄付額の最大30%分の宿泊クーポンを獲得。有効期限3年・実質自己負担2,000円で予約する冬の黒川温泉ステイ。',
    links: [
      { text: '黒川温泉 里山の静寂と絶景露天風呂特集', url: '/furusato-tax-kurokawa-autumn-leaves-stay/' },
      { text: '阿蘇・黒川温泉の湯治宿ガイド', url: '/furusato-tax-kurokawa-onsen-satoyama-roten-stay/' }
    ]
  },
  {
    slug: 'furusato-tax-beppu-onsen-jigoku-meguri-stay',
    municipality: '大分県別府市',
    areaName: '別府温泉・地獄めぐり',
    winterTheme: '【別府温泉・地獄めぐり宿泊ガイド】海地獄・血の池地獄と絶景温泉ホテル！別府市ふるさと納税',
    newMeta: '湯けむり立ち込める世界屈指の温泉都市・別府！コバルトブルーの海地獄や血の池地獄観光と名湯リゾートホテル。大分県別府市のふるさと納税で寄付額の最大30%分の宿泊クーポンを獲得。有効期限3年・実質2,000円負担で予約する冬旅。',
    links: [
      { text: '別府鉄輪温泉 湯けむりと地獄蒸し宿特集', url: '/furusato-tax-beppu-kannawa-autumn-leaves-stay/' },
      { text: '別府杉乃井ホテル＆展望露天風呂ガイド', url: '/furusato-tax-beppu-onsen-suginoi-jigoku-stay/' }
    ]
  },
  {
    slug: 'furusato-tax-ginzan-onsen-taisho-romantic-stay',
    municipality: '山形県尾花沢市',
    areaName: '銀山温泉',
    winterTheme: '【銀山温泉・白銀の大正ロマン】ガス灯に浮かぶ雪景色と名湯宿！尾花沢市ふるさと納税宿泊ガイド',
    newMeta: '世界中の旅人を魅了する白銀の銀山温泉！雪化粧の木造多層建築とガス灯が織りなす大正ロマンの夜景。山形県尾花沢市のふるさと納税で寄付額の最大30%分の宿泊クーポンを獲得。有効期限3年・実質2,000円負担で予約する冬の銀山温泉旅。',
    links: [
      { text: '山形・蔵王温泉 樹氷と強酸性硫黄泉特集', url: '/furusato-tax-zao-echoline-autumn-leaves-stay/' },
      { text: '山形牛と名湯を楽しむ東北温泉ガイド', url: '/furusato-tax-yamagata-zao-onsen-okama-stay/' }
    ]
  },
  {
    slug: 'furusato-tax-zao-echoline-autumn-leaves-stay',
    municipality: '山形県山形市・蔵王温泉',
    areaName: '蔵王温泉・樹氷',
    winterTheme: '【蔵王温泉・スノーモンスター樹氷】強酸性白濁硫黄泉とスキー！山形市ふるさと納税宿泊ガイド',
    newMeta: '世界に誇る冬の奇跡「スノーモンスター樹氷」と標高900mの蔵王温泉！肌を滑らかにする強酸性の白濁硫黄泉と山形牛。山形市のふるさと納税で寄付額の最大30%分の宿泊クーポンを獲得。有効期限3年・実質2,000円負担で予約する冬旅。',
    links: [
      { text: '蔵王温泉 酸性硫黄泉の老舗湯治宿特集', url: '/furusato-tax-zao-onsen-acid-sulfur-stay/' },
      { text: '銀山温泉 白銀の大正ロマン宿泊ガイド', url: '/furusato-tax-ginzan-onsen-taisho-romantic-stay/' }
    ]
  },
  {
    slug: 'furusato-tax-noboribetsu-jigokudani-onsen-luxury-stay',
    municipality: '北海道登別市',
    areaName: '登別温泉・地獄谷',
    winterTheme: '【登別温泉・冬の地獄谷と雪見風呂】多彩な9つの泉質を誇る名湯！登別市ふるさと納税宿泊ガイド',
    newMeta: '北海道屈指の温泉郷・登別温泉！湯煙立ち込める地獄谷の雪景色と、硫黄泉・食塩泉など多彩な名湯を巡る大浴場。北海道登別市のふるさと納税で寄付額の最大30%分の宿泊クーポンを獲得。有効期限3年・実質2,000円負担で予約する冬旅。',
    links: [
      { text: '登別温泉 ビュッフェと温泉テーマパーク宿特集', url: '/furusato-tax-noboribetsu-onsen-buffet-gourmet-stay/' },
      { text: '北海道・白老ポロトと登別の周遊ガイド', url: '/furusato-tax-hokkaido-shiraoi-noboribetsu-poroto-autumn-stay/' }
    ]
  },
  {
    slug: 'furusato-tax-gero-onsen-bihada-luxury-stay',
    municipality: '岐阜県下呂市',
    areaName: '下呂温泉・美肌の湯',
    winterTheme: '【下呂温泉・美人の湯名宿ランキング】飛騨川の清流を望む絶景露天と飛騨牛！下呂市ふるさと納税',
    newMeta: '日本三名泉の一角・下呂温泉の代表名宿特集！肌に吸い付くようなとろとろの美肌湯と、A5飛騨牛の極上すき焼き会席。岐阜県下呂市のふるさと納税で寄付額の最大30%分の宿泊クーポンを獲得。有効期限3年・あとから適用OKで予約。',
    links: [
      { text: '下呂温泉 合掌村と歴史情緒の宿特集', url: '/furusato-tax-gero-gassho-autumn-leaves-stay/' },
      { text: '飛騨高山と下呂温泉の美食周遊ガイド', url: '/furusato-tax-gero-hidatakayama-autumn-beef-stay/' }
    ]
  }
];

// 自治体別クーポン比較テーブルHTML生成
function buildCouponTableHtml(config) {
  const m = config.municipality;
  const a = config.areaName;
  return `
      {/* 📊 【楽天トラベル公式連携】${a} ふるさと納税宿泊クーポン早見表 */}
      <section className="my-10 bg-white border border-slate-200 rounded-3xl p-6 md:p-8 shadow-xs space-y-4">
        <div className="space-y-1 border-b border-slate-100 pb-3">
          <span className="text-[10px] font-black uppercase tracking-wider text-teal-800 bg-teal-50 px-2 py-0.5 rounded">
            RAKUTEN TRAVEL FURUSATO COUPON TABLE
          </span>
          <h3 className="text-lg md:text-xl font-black text-slate-900">
            【寄付額別】${m}（${a}）ふるさと納税宿泊クーポン早見表
          </h3>
          <p className="text-xs text-slate-500">
            寄付額の最大30%分の宿泊クーポンが進呈されます。有効期限は最長3年間。予約完了後でもチェックイン前日23:59まで「あとから適用」が可能です。
          </p>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-xs md:text-sm text-left border-collapse border border-slate-200 min-w-[580px]">
            <thead>
              <tr className="bg-slate-100 text-slate-800 font-bold">
                <th className="border border-slate-200 p-2.5">自治体名</th>
                <th className="border border-slate-200 p-2.5">寄付金額</th>
                <th className="border border-slate-200 p-2.5">クーポン額面（最大30%分）</th>
                <th className="border border-slate-200 p-2.5">実質自己負担</th>
                <th className="border border-slate-200 p-2.5">有効期限</th>
                <th className="border border-slate-200 p-2.5">あとから適用</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              <tr className="hover:bg-slate-50/80">
                <td className="border border-slate-200 p-2.5 font-bold" rowSpan={5}>${m}</td>
                <td className="border border-slate-200 p-2.5 font-mono">10,000円</td>
                <td className="border border-slate-200 p-2.5 font-mono font-bold text-teal-900">3,000円分</td>
                <td className="border border-slate-200 p-2.5 font-mono" rowSpan={5}>2,000円※</td>
                <td className="border border-slate-200 p-2.5 text-xs" rowSpan={5}>最大3年間<br/>(翌々年同月末)</td>
                <td className="border border-slate-200 p-2.5 font-bold text-emerald-800" rowSpan={5}>◯ 対応<br/>(前日23:59迄)</td>
              </tr>
              <tr className="hover:bg-slate-50/80">
                <td className="border border-slate-200 p-2.5 font-mono">20,000円</td>
                <td className="border border-slate-200 p-2.5 font-mono font-bold text-teal-900">6,000円分</td>
              </tr>
              <tr className="hover:bg-slate-50/80">
                <td className="border border-slate-200 p-2.5 font-mono">30,000円</td>
                <td className="border border-slate-200 p-2.5 font-mono font-bold text-teal-900">9,000円分</td>
              </tr>
              <tr className="hover:bg-slate-50/80">
                <td className="border border-slate-200 p-2.5 font-mono">50,000円</td>
                <td className="border border-slate-200 p-2.5 font-mono font-bold text-teal-900">15,000円分</td>
              </tr>
              <tr className="hover:bg-slate-50/80">
                <td className="border border-slate-200 p-2.5 font-mono">100,000円</td>
                <td className="border border-slate-200 p-2.5 font-mono font-bold text-teal-900">30,000円分</td>
              </tr>
            </tbody>
          </table>
        </div>
        <p className="text-[11px] text-slate-500">
          ※控除上限額内の寄付であれば、年間何自治体に寄付しても実質自己負担は合計2,000円のみとなります。
        </p>

        {/* 🔗 同一地名・関連記事への本文リンク */}
        <div className="mt-4 pt-4 border-t border-slate-100 space-y-2">
          <span className="text-xs font-bold text-slate-700">📍 ${a} 周辺のふるさと納税関連記事・おすすめ特集:</span>
          <ul className="text-xs space-y-1 pl-4 list-disc text-teal-800 font-medium">
            ${config.links.map(l => `<li><Link href="${l.url}" className="underline hover:text-teal-900">${l.text} →</Link></li>`).join('\n            ')}
            <li><Link href="/furusato/coupon-table/" className="underline hover:text-teal-900">【主要20自治体横断】ふるさと納税旅行クーポン比較表 →</Link></li>
            <li><Link href="/furusato/simulator/" className="underline hover:text-teal-900">【年収別目安】控除上限額シミュレーターで残り枠を計算 →</Link></li>
          </ul>
        </div>
      </section>
  `;
}

let modifiedCount = 0;

for (const cfg of PRIORITY_30_CONFIGS) {
  const filePath = path.join(process.cwd(), 'src/app', cfg.slug, 'page.tsx');
  if (!fs.existsSync(filePath)) {
    console.error(`File not found: ${filePath}`);
    continue;
  }

  let code = fs.readFileSync(filePath, 'utf8');

  // 1. meta description の差し替え（120〜155文字に最適化）
  if (cfg.newMeta) {
    code = code.replace(/description:\s*['"`]([\s\S]*?)['"`],/g, `description: '${cfg.newMeta}',`);
  }

  // 2. 「クーポン還元」表記の統一（寄付額の最大30%分のクーポン）
  code = code.replace(/クーポン還元/g, '寄付額の最大30%分のクーポン');
  code = code.replace(/最大30%クーポン還元/g, '寄付額の最大30%分のクーポン');

  // 3. 比較表の追加（まだ含まれていない場合、リード文ブロックの直後に追加）
  if (!code.includes('RAKUTEN TRAVEL FURUSATO COUPON TABLE')) {
    const tableHtml = buildCouponTableHtml(cfg);
    // リード文ブロック（</section>）の直後に挿入
    if (code.includes('{/* リード文ブロック */}')) {
      code = code.replace(/({\/\* リード文ブロック \*\/}[\s\S]*?<\/section>)/, `$1\n${tableHtml}`);
    } else {
      // フォールバック: <article ...> の中に挿入
      code = code.replace(/(<article[\s\S]*?>)/, `$1\n${tableHtml}`);
    }
  }

  fs.writeFileSync(filePath, code, 'utf8');
  modifiedCount++;
}

console.log(`Successfully updated ${modifiedCount} priority files with comparison tables and winter context.`);
