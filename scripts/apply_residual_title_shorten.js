const fs = require('fs');
const path = require('path');

const postsDir = path.join(process.cwd(), 'src/data/posts');

// 137件の長文タイトルを30〜38文字程度へスマートに改稿するルール辞書
const manualOverrides = {
  // 個別ホテル・施設ルポ
  '160809.json': '【大阪】ザ シンギュラリホテル ＆ スカイスパ アット USJ宿泊ガイド',
  '108721.json': '【静岡・富士】スーパーホテル富士インター宿泊ルポ！富士山ビューと天然温泉',
  '183359.json': '【大阪・心斎橋】スーパーホテルPremierなんば心斎橋！天然温泉と宿泊ガイド',
  '161189.json': '【埼玉・大宮】ホテルメトロポリタンさいたま新都心の宿泊ガイド＆滞在ルポ',
  '4784.json': '【伊豆大島】大島温泉ホテルの宿泊ガイド！三原山を望む絶景露天風呂',
  '69393.json': '【富山・立山】つるぎ恋月宿泊ガイド！立山連峰を望む天然温泉旅館',
  '80617.json': '【茨城・水戸】スーパーホテル水戸の宿泊ガイド！天然温泉と水戸観光',
  '84618.json': '【奈良・郡山】スーパーホテル奈良・大和郡山の宿泊ガイド！天然温泉と滞在情報',
  '8733.json': '【大阪・東大阪】ホテルセイリュウ宿泊ガイド！夜景と絶景天然温泉の宿',
  '172821.json': '【徳島・阿南】スーパーホテル阿南・富岡の宿泊ガイド！天然温泉と街歩き',
  '703.json': '【熊本】グリーンリッチホテル水前寺の宿泊ガイド！天然温泉とアクセス情報',
  '158566.json': '【茨城・鹿嶋】スーパーホテル鹿嶋の宿泊ガイド！天然温泉と無料朝食バイキング',
  'super-hotel-kashima-ibaraki-guide.json': '【茨城・鹿嶋】スーパーホテル鹿嶋完全ガイド！天然温泉と鹿島神宮めぐり',
  '713.json': '【千葉】ドーミーイン千葉City Sogaの宿泊ガイド！天然温泉とサウナ',
  '201921.json': '【福井・越前厨温泉】金龍宿泊記！日本海を望む特等席と厳選宿モデルコース',
  'yu-kiroro-hokkaido-luxury-stay-guide.json': '【北海道キロロ】Yu Kiroro宿泊ガイド！ゲレンデ直結リゾートの魅力',
  'hotel-385-miyakojima-hikaru-rezard-guide.json': '【宮古島】HOTEL 385宿泊完全ガイド！ReZARD villaの魅力と予約',

  // 春休み・卒業旅行・ホワイトデー特集
  'march-spring-break-family-kids-pool-buffet-strawberry-hotels-guide.json': '【春休み家族旅行】温水プール＆いちご狩り！バイキングが楽しい名宿6選',
  'march-graduation-trip-student-spring-break-onsen-themepark-hotels-guide.json': '【卒業旅行＆春休み】USJ・京都・金沢！コスパ抜群おすすめ名宿6選',
  'march-whiteday-anniversary-couple-luxury-hotels-spa-guide.json': '【ホワイトデー旅行】記念日に行きたい憧れの夜景＆スパ付き極上ホテル6選',
  'march-okinawa-miyakojima-early-summer-whale-watching-luxury-resorts-guide.json': '【春の沖縄・宮古島】日本一早い海開き＆クジラに出会うビーチリゾート6選',
  'spring-vacation-college-students-early-summer-island-trip-guide.json': '【大学生の春休み】沖縄・石垣・宮古島！レンタカーで巡る絶景リゾート5選',
  'spring-vacation-girls-art-hotspring-trip-guide.json': '【春休みの女子旅】色浴衣で街歩き＆美肌温泉！金沢・京都・熱海の名宿5選',
  'spring-vacation-new-drivers-scenic-coastal-drive-hotels-guide.json': '【春休み初ドライブ旅行】運転しやすい海沿いルート＆駐車場完備の絶景温泉宿5選',
  'spring-vacation-high-school-graduation-trip-usj-onsen-guide.json': '【高校卒業旅行】ユニバと温泉を満喫！友達と泊まりたい格安学割ホテル5選',
  'february-march-minamiboso-flower-strawberry-ocean-onsen-hotels-guide.json': '【南房総・鴨川】早春の花摘み＆いちご狩り温泉旅行！海見え露天の名宿6選',
  'february-valentine-date-private-onsen-dinner-luxury-hotels-guide.json': '【バレンタイン旅行】客室露天風呂＆極上ディナーを満喫する記念日名宿6選',
  'february-march-izu-kawazu-sakura-atami-plum-ocean-onsen-hotels-guide.json': '【伊豆河津桜＆熱海梅園】日本一早いお花見と海見え露天風呂の名宿ガイド',
  'hanami-2027-japan-cherry-blossom-sakura-view-hotels-hub-guide.json': '【全国花見旅行】桜前線に合わせた特等席で桜を愛でる厳選名宿ガイド',
  'hanami-2027-west-japan-miyajima-onomichi-dogo-fukuoka-kumamoto-sakura-hotels-guide.json': '【西日本の桜名所】宮島・尾道・道後温泉・福岡城！お花見満喫おすすめ宿5選',
  'hanami-2027-kanagawa-hakone-kamakura-odawara-sakura-onsen-hotels-guide.json': '【神奈川の花見温泉】小田原城・鎌倉・箱根強羅！桜を愛でる厳選宿5選',

  // 冬休み・雪・イルミネーション・カニ旅行特集
  'winter-kanagawa-sagamiko-illumillion-kanto-three-great-lightup-hotels-guide.json': '【さがみ湖イルミリオン】600万球の絶景と温泉！焚き火コテージ＆名宿5選',
  'winter-brand-crab-matsuba-echizen-guide.json': '【冬のカニ旅】越前ガニ＆松葉ガニが美味しい人気温泉宿ランキング10選',
  'january-february-shirakawago-snow-lightup-takayama-okuhida-hotels-guide.json': '【白川郷ライトアップ】雪景色と飛騨高山・奥飛騨温泉郷！雪見露天の名宿',
  'winter-snow-onsen-roten-ranking-japan-hotels-guide.json': '【全国】絶景の雪見露天風呂ランキング12選！白銀の秘湯・名湯ガイド',
  'winter-yukimi-rotenburo-train-access-onsen-hotels-guide.json': '【雪道運転不要】新幹線や電車で行ける絶景雪見露天風呂の温泉宿16選',
  'winter-family-osaka-usj-kintetsu-hotel-guide.json': '【冬休みUSJ家族旅行】パーク徒歩圏内＆キャラクタールームのある人気宿5選',
  'winter-family-shizuoka-fuji-safari-gotemba-guide.json': '【冬休みの富士山麓・御殿場】サファリパーク＆時之栖イルミネーションの宿5選',
  'winter-family-akita-tazawako-kakunodate-hotspring-guide.json': '【冬休みの秋田・田沢湖】角館の雪景色と乳頭温泉郷！秘湯の雪見風呂宿5選',
  'winter-family-kumamoto-aso-cuddly-dominion-guide.json': '【冬休みの熊本・阿蘇】動物ふれあいと大自然！あか牛と天然温泉の名宿5選',
  'winter-family-kyoto-kyotango-taiza-crab-guide.json': '【冬休みの京都丹後】天橋立の雪景色と幻の間人ガニを味わう美肌温泉名宿5選',
  'winter-family-fukushima-hawaiians-spa-resort-guide.json': '【冬休みハワイアンズ家族旅】常夏プール直結ホテル＆グランピング名宿5選',
  'winter-family-shizuoka-hamamatsu-hamanako-palpal-guide.json': '【冬休み浜名湖家族旅】パルパル遊覧船と舘山寺温泉・名物うなぎを味わう名宿5選',
  'winter-family-fukui-dinosaur-museum-awarra-guide.json': '【冬休み福井恐竜博物館】恐竜ランドとあわら温泉・越前がにの家族名宿5選',
  'winter-family-hokkaido-kiroro-yukiroro-snow-guide.json': '【冬休み北海道キロロ】極上パウダースノーで雪遊び！家族で楽しむ温泉リゾート5選',
  'winter-family-yamanashi-fujikyu-highland-resort-guide.json': '【冬休み富士急ハイランド】トーマスランド直結＆河口湖の富士山ビュー宿5選',
  'winter-vacation-exam-students-study-stay-hotels-guide.json': '【受験生の直前合宿・合格祈願】静音デスク＆加湿空気清浄機完備の応援ホテル5選',
  'winter-vacation-high-school-friends-first-trip-guide.json': '【高校生冬休み温泉旅行】高速バスや駅近で安心！食べ歩きが楽しい人気宿5選',
  'winter-vacation-teenagers-family-trip-glamping-villa.json': '【思春期の子どもと行く冬旅】心地よい距離感で楽しむ焚き火グランピング＆ヴィラ5選',
  'winter-youth-tokyo-theater-room-hotel-guide.json': '【冬休みの東京推し活・女子旅】大画面シアタールーム完備のコスパ名宿5選',
  'winter-youth-kanazawa-21st-century-museum-larc-guide.json': '【冬休みの金沢女子旅】21世紀美術館とひがし茶屋街！近江町海鮮丼コスパ宿5選',
  'winter-student-lab-retreat-cottage-guide.json': '【学生ゼミ合宿・サークル旅行】自炊キッチン＆プロジェクター完備の貸切コテージ5選',
  'autumn-winter-shirakawago-okuhida-takayama-hotels-guide.json': '【白川郷・飛騨高山・奥飛騨】ライトアップと雪見温泉！大人の山岳リゾート宿5選',
  'autumn-fukui-mikuni-awarra-echizen-crab-guide.json': '【福井あわら温泉＆越前ガニ】東尋坊の夕日と皇室献上ガニを味わう名宿5選',
  'autumn-ishikawa-yamashiro-yamanaka-onsen-kani-guide.json': '【加賀温泉郷カニ旅】山中温泉の紅葉と加能ガニ！美食と名湯旅館5選',
  'autumn-hyogo-kinosaki-onsen-matsuba-crab-guide.json': '【城崎温泉カニ旅行】松葉ガニと外湯めぐり！極上カニ尽くしの温泉旅館5選',
  'autumn-november-shirahama-kue-onsen-guide.json': '【南紀白浜クエ旅】冬の味覚の王様「本クエ」と名湯を楽しむ温泉旅館5選',
  'autumn-november-kanazawa-yukitsuri-kobako-guide.json': '【11月の金沢】兼六園の雪吊りと解禁香箱ガニ！秋の味覚とライトアップの宿5選',
  'autumn-november-osaka-midosuji-lightup-guide.json': '【大阪・御堂筋イルミネーション】光の回廊と大阪城紅葉を楽しむ特選ホテル5選',
  'autumn-november-nagano-ebisukou-fireworks-ikaho-kajikabashi-misasa-crab-guide.json': '【長野えびす講煙火＆伊香保ライトアップ】三朝温泉の松葉ガニと楽しむ名宿4選',
  'autumn-november-balloon-fireworks-crab-guide.json': '【11月の秋旅イベント】佐賀バルーンフェスタ・長野花火・城崎カニ解禁の宿5選',
  'autumn-gifu-gero-10selection.json': '【下呂温泉おすすめ宿10選】名泉の絶景露天風呂と飛騨牛会席を味わう旅',
  'autumn-foliage-leaves-open-air-bath-hotels-guide.json': '【全国の絶景紅葉露天風呂】見頃に合わせて行きたいおすすめ名湯宿10選',

  // 全国ランキング＆テーマ別特集
  'japan-private-open-air-bath-onsen-hotels-ranking-guide.json': '【全国】客室露天風呂・貸切風呂付き温泉宿ランキングTOP12',
  'japan-infinity-sky-onsen-hotels-ranking-best-guide.json': '【全国】絶景インフィニティ温泉＆天空露天風呂ランキングTOP12',
  'japan-onsen-ranking-best-hotels-guide.json': '【全国】日本屈指の名湯ランキングTOP12＆一度は泊まりたい名旅館ガイド',
  'all-inclusive-onsen-resort-ranking-japan-hotels-guide.json': '【全国】オールインクルーシブ温泉宿・リゾートホテルランキング12選',
  'radium-radon-hormesis-metabolism-hotels-guide.json': '【ラドン・ラジウム温泉おすすめ宿10選】三朝温泉など名湯湯治宿ガイド',
  'radium-radon-cell-activation-metabolism-hotels-guide.json': '【全国ラドン・ラジウム温泉】三朝・有馬など免疫力を高める名湯療養宿10選',
  'family-welcome-baby-guide.json': '【子連れ・赤ちゃん歓迎の宿】パパママ安心！広々客室＆充実サポートガイド',
  'relatives-group-travel-family-onsen-hotels-guide.json': '【三世代・グループ家族旅行】みんなで寛げるおすすめ人気温泉宿10選',
  'silverweek-3generations-senior-guide.json': '【三世代・シニア旅行】バリアフリー・個室食・貸切風呂で安心の温泉宿6選',
  'silver-week-shinkansen-lastminute-guide.json': '【新幹線で行く温泉旅】駅から徒歩・直結！渋滞知らずの駅近リゾート7選',
  'silver-week-tohoku-shinkansen-travel-guide.json': '【東北新幹線で行く紅葉＆名湯旅】新幹線で巡るみちのくの美食名宿ガイド',
  'tohoku-shinkansen-silver-week-discount-guide.json': '【東北新幹線で行く温泉旅】えきねっと割引でお得に巡る駅近の名湯宿ガイド',
  'silver-week-glamping-luxury-guide.json': '【冬のグランピング】澄んだ星空と焚き火！暖房完備のラグジュアリー宿12選',
  'silverweek-glamping-outdoor-guide.json': '【手ぶらで楽しむグランピング】温泉＆星空BBQを満喫するおすすめ人気宿',
  'silverweek-adult-luxury-retreat-guide.json': '【大人の隠れ家リトリート】客室露天風呂＆極上離れで静かに過ごす冬の温泉宿',
  'silverweek-drive-roadtrip-guide.json': '【絶景ドライブ＆温泉ロードトリップ】冬休みに巡るおすすめ温泉宿6選',
  'silverweek-kodomozure-travel-guide.json': '【子連れファミリー温泉旅行】みんなで笑顔になれる冬休みおすすめ名宿6選',
  'silverweek-where-to-go-recommendation-guide.json': '【冬休み・年末年始の旅行先】目的別おすすめ旅行先＆人気名宿ガイド',
  'last-minute-obon-summer-vacation-hotels-guide.json': '【直前予約】冬休み・年末年始にまだ間に合う温泉宿＆穴場ホテル特集',
  'rakuten-travel-sale-coupon-strategy-hotels-guide.json': '楽天トラベルセール活用術！高級温泉リゾートにお得に泊まる攻略ガイド',
  'rakuten-travel-coupon-super-sale-guide.json': '楽天トラベルセール活用術！5と0のつく日にお得に泊まる高級宿攻略法',
  'rakuten-5and0-luxury.json': '【楽天トラベル5と0のつく日】最高級宿・温泉旅館をお得に予約する攻略法',
  'hotel-hair-dryer-bring-in-voltage-guide.json': '【ホテルのドライヤー持込ガイド】電圧注意点とReFa完備のおすすめ宿',
  'fujikawaguchiko-glamping-luxury-villa-hotels-guide.json': '【富士山・河口湖】全室富士山ビュー＆客室露天付きグランピング・ヴィラ厳選',
  'myoko-akakura-onsen-resort-hotels-guide.json': '【妙高高原＆赤倉温泉】標高1000mの絶景露天風呂と雲海を楽しむクラシックホテル',
  'dazaifu-futsukaichi-chikugo-hotels-guide.json': '【太宰府天満宮＆二日市温泉】歴史散策と美肌の湯を満喫するおすすめ宿ガイド',
  'arima-onsen-gold-silver-bath-kobe-beef-guide.json': '【有馬温泉】金泉・銀泉の湯めぐりと極上神戸牛会席を味わうおすすめ宿7選',
  'asakusa-day-trip-onsen-bathhouse-guide.json': '【浅草温泉旅行】名物黒湯とサウナで癒やす天然温泉付きホテル＆銭湯ガイド',

  // 体験型・アクティビティ・温泉泉質別
  'zipline-forest-adventure-aerial-resort-hotels-guide.json': '【ジップライン＆空中アスレチック】自然を満喫するアクティビティ宿10選',
  'glass-blowing-tombodama-craft-artisan-onsen-hotels-guide.json': '【吹きガラス・切子細工体験】伝統工芸と温泉を楽しむおすすめ名宿10選',
  'blacksmith-blade-forging-artisan-onsen-hotels-guide.json': '【鍛造・刀鍛冶体験の旅】刃物の名産地を巡るおすすめ温泉旅館ガイド',
  'tanada-onsen-infinity-bath-japan-guide.json': '【棚田の絶景温泉】里山の原風景とインフィニティ露天風呂に癒やされる名宿',
  'bicarbonate-cleansing-smooth-skin-beauty-hotels-guide.json': '【重曹クレンジング美肌の湯】ツルツル肌になる炭酸水素塩泉の名宿10選',
  'cave-bath-geothermal-secret-onsen-hotels-guide.json': '【全国の洞窟風呂・洞窟温泉】神秘的な自然と秘湯を満喫する名宿ランキング',
  'floating-breakfast-private-pool-villa-hotels-guide.json': '【フローティング朝食】憧れのプライベートプール付きヴィラ10選',
  'limestone-cave-caving-geopark-onsen-hotels-guide.json': '【鍾乳洞探検＆地底湖ケイビング】大自然のアドベンチャーと温泉ホテル10選',
  'silver-week-fruit-picking-grape-travel-guide.json': '【山梨・勝沼】ぶどう狩り＆ワイナリー巡り！秋の味覚を満喫する温泉宿',
  'wood-stove-firewood-chopping-forest-resort-hotels-guide.json': '【薪ストーブ＆本格薪割り体験】焚き火とアウトドア料理を楽しむ高原リゾート',
  'art-museum-design-concept-hotels-guide.json': '【泊まれる美術館・アートホテル10選】美しい建築と感性を刺激する極上宿',
  'dolphin-swim-encounter-ocean-resort-hotels-guide.json': '【イルカと泳ぐドルフィンスイム】海のふれあい体験ができるリゾート10選',
  'forest-bathing-nature-eco-resort-hotels-guide.json': '【森林浴ネイチャーリゾート】豊かな自然とマイナスイオンに癒される名宿10選',
  'ocean-footbath-cafe-bar-hotels-guide.json': '【海を望む足湯カフェ＆バー】絶景テラスでくつろげるおすすめ温泉ホテル10選',
  'rooftop-bar-skylounge-nightview-hotels-guide.json': '【ルーフトップバー＆夜景ラウンジ】特別な夜を演出するおすすめホテル10選',
  'sand-bath-sunamushi-onsen-ibusuki-beppu-hotels-guide.json': '【指宿・別府の砂蒸し温泉】デトックス効果抜群の砂風呂を満喫する名宿10選',
  'bedrock-bath-stone-spa-detox-hot-spring-hotels-guide.json': '【岩盤浴・ストーンスパ】本格デトックスが体験できる名門温泉ホテル10選',
  'heated-infinity-onsen-pool-spa-resort-hotels-guide.json': '【インフィニティ温泉プール】絶景スパリゾートを満喫するおすすめ宿10選',
  'heated-infinity-pool-spa-resort-hotels-guide.json': '【温水インフィニティプール】オールシーズン楽しめる極上リゾートホテル10選',
  'bouldering-sauna-activity-hotel-guide.json': '【ボルダリング＆本格サウナ】アクティビティ充実の体験型リゾートホテル',
  'barrel-sauna-private-onsen-villa-hotels-guide.json': '【バレルサウナ付き温泉宿10選】極上のととのい体験ができるプライベート宿',
  'chloride-spring-salt-pack-warming-hotels-guide.json': '【塩化物泉の温まり湯10選】湯冷めしにくい天然塩パック美肌温泉ガイド',
  'solo-traveler-luxury-room-dining-retreat-hotels-guide.json': '【お部屋食＆客室露天風呂の一人旅】気兼ねなく寛げる極上ご褒美温泉宿10選',
  'solo-travel-all-inclusive-sauna-retreat-hotels-guide.json': '【一人旅・おこもりワーケーション】オールインクルーシブ＆極上サウナ宿10選',
  'luxury-panoramic-view-bath-jacuzzi-hotels-guide.json': '【展望ビューバス・ジャグジー付き】絶景を眺めながら優雅に寛ぐ高級ホテル10選',
  'luxury-detached-villa-private-onsen-hotels-guide.json': '【全室離れ・客室露天風呂付き】プライベート空間で寛ぐ最高級温泉宿10選',
  'charcoal-hearth-matsuba-crab-onsen-hotels-guide.json': '【焼き蟹・炭火甲羅焼き】香ばしいカニ料理を堪能できる名門温泉宿10選',
  'sulfur-milky-blue-emerald-muddy-onsen-hotels-guide.json': '【白濁・エメラルドグリーンの硫黄泉】成分濃厚なにごり湯を味わう名宿10選'
};

const residualList = JSON.parse(fs.readFileSync('residual_over50.json', 'utf8'));

let appliedCount = 0;
for (const item of residualList) {
  const p = path.join(postsDir, item.file);
  if (!fs.existsSync(p)) continue;

  const data = JSON.parse(fs.readFileSync(p, 'utf8'));
  let newTitle = manualOverrides[item.file];

  if (!newTitle) {
    // 辞書にない場合のフォールバック安全短縮
    let t = data.title;
    t = t.replace(/おすすめ名宿10選！温泉と料理を満喫する宿泊プラン/, 'おすすめ10選！温泉と料理を楽しむ宿');
    t = t.replace(/おすすめホテル宿10選おすすめ名宿10選！/, 'おすすめホテル・温泉宿10選！');
    t = t.replace(/自慢のおすすめ温泉宿10選おすすめ名宿10選！/, '自慢のおすすめ温泉宿10選！');
    t = t.replace(/【2026-2027年最新】/, '【全国】');
    t = t.replace(/【2026最新】/, '【全国】');
    t = t.replace(/【2027年3月・(.*?)】/, '【$1】');
    t = t.replace(/【2027年2月・3月】/, '【早春旅行】');
    t = t.replace(/【2027年1月・2月】/, '【冬旅行】');
    newTitle = t;
  }

  if (newTitle && newTitle !== data.title) {
    data.title = newTitle;
    fs.writeFileSync(p, JSON.stringify(data, null, 2), 'utf8');
    appliedCount++;
  }
}

console.log(`Successfully applied residual title shortening to ${appliedCount} files.`);
