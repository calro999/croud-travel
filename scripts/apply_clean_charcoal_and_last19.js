const fs = require('fs');
const path = require('path');

const postsDir = path.join(process.cwd(), 'src/data/posts');

// 19件の長文タイトル
const last19 = {
  'hanami-2027-tokyo-megurogawa-chidorigafuchi-sakura-view-hotels-guide.json': '【東京の花見ホテル】目黒川・千鳥ヶ淵！部屋や徒歩で桜を独占する名宿5選',
  'japan-nationwide-gotochi-special-feature-guide.json': '【日本全国】ご当地グルメ＆名湯特集！旬の味覚と人気温泉宿ランキング',
  'shirahone-onsen-milky-snow-roten-norikura-winter-guide.json': '【白骨温泉＆乗鞍高原】白銀の乳白色秘湯と野天風呂！信州美食の宿ガイド',
  'silverweek-themepark-resort-guide.json': '【冬のテーマパーク旅】ディズニー・USJ至近のオフィシャル＆温泉ホテル6選',
  'theme-glamping-bonfire-dome-tent-guide.json': '【伊豆高原】伊豆シャボテンヴィレッジ宿泊ガイド！大自然グランピング',
  'winter-family-hyogo-takarazuka-takeda-radon-guide.json': '【武田尾温泉＆宝塚】廃線ハイキングと天然ラドン温泉！ぼたん鍋の名宿5選',
  '184090.json': '【北海道・長沼】フェアフィールド・バイ・マリオット長沼マオイの丘公園ガイド',
  'chestnut-montblanc-autumn-sweets-hotels-guide.json': '【和栗モンブラン＆栗スイーツ旅】秋のご褒美スイーツと癒やしの温泉ステイ',
  'famous-spots-and-souvenirs-japan-prefecture-guide.json': '【47都道府県の名物・観光地一覧】ご当地グルメ・人気土産とおすすめ温泉宿',
  'ine-funaya-floating-water-villa-hotels-guide.json': '【伊根の舟屋＆水上ヴィラ10選】海に浮かぶ絶景宿で非日常ステイ',
  'maternity-prenatal-safe-onsen-hotels-guide.json': '【マタニティ旅行におすすめの温泉宿10選】妊婦さんも安心の癒やし旅',
  'projector-theater-room-hotels-guide.json': '【プロジェクター付きホテル10選】お部屋で映画鑑賞や推し活を満喫',
  'scenic-sightseeing-train-railway-onsen-hotels-guide.json': '【絶景観光列車で行く温泉宿10選】車窓の絶景と名湯を楽しむ鉄道旅',
  'silverweek-gourmet-travel-guide.json': '【冬の味覚グルメ旅行】料理自慢のおすすめ名宿6選！旬の味覚を味わう旅',
  'spring-vacation-elementary-nature-camp-onsen-guide.json': '【春休み小学生家族旅行】アスレチック＆温水プール完備の体験型温泉リゾート5選',
  'winter-family-nagano-karuizawa-prince-snow-guide.json': '【冬休みの軽井沢家族旅】ゲレンデ直結＆キッズスノーパーク満喫ホテル5選',
  'winter-vacation-college-students-retreat-work-cabin.json': '【大学生の冬休み合宿】自炊キッチン＆プロジェクター付き貸切コテージ5選',
  'winter-family-nara-park-todaiji-deer-guide.json': '【冬休みの古都奈良】奈良公園の鹿・東大寺と大和牛を味わう家族名宿5選',
  'usj-studio-pass-eticket.json': '【USJスタジオ・パス付き】オフィシャルホテル＆おすすめ宿完全ガイド'
};

const files = fs.readdirSync(postsDir).filter(f => f.endsWith('.json'));
let count = 0;

for (const file of files) {
  const p = path.join(postsDir, file);
  const data = JSON.parse(fs.readFileSync(p, 'utf8'));
  let t = data.title;
  let changed = false;

  if (last19[file]) {
    t = last19[file];
    changed = true;
  } else {
    // 重複定型句の置換: 「〜おすすめ温泉宿10選おすすめ名宿10選！温泉と料理を満喫する宿泊プラン」
    if (t.includes('おすすめ温泉宿10選おすすめ名宿10選！温泉と料理を満喫する宿泊プラン')) {
      t = t.replace('おすすめ温泉宿10選おすすめ名宿10選！温泉と料理を満喫する宿泊プラン', 'おすすめ温泉宿10選！極上グルメと温泉プラン');
      changed = true;
    } else if (t.includes('おすすめ名宿10選！温泉と料理を満喫する宿泊プラン')) {
      t = t.replace('おすすめ名宿10選！温泉と料理を満喫する宿泊プラン', 'おすすめ10選！温泉と美食プラン');
      changed = true;
    } else if (t.includes('の宿泊ガイド！温泉・食事・アクセスまとめ')) {
      t = t.replace('の宿泊ガイド！温泉・食事・アクセスまとめ', 'の宿泊ガイド＆滞在情報');
      changed = true;
    } else if (t.includes('の宿泊ガイド！温泉・食事・アクセス')) {
      t = t.replace('の宿泊ガイド！温泉・食事・アクセス', 'の宿泊ガイド＆滞在情報');
      changed = true;
    }
  }

  if (changed && t !== data.title) {
    data.title = t;
    fs.writeFileSync(p, JSON.stringify(data, null, 2), 'utf8');
    count++;
  }
}

console.log(`Updated ${count} files.`);
