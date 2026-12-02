export interface PrefProperNounHotel {
  hotelNo: number;
  hotelName: string;
  hotelMinCharge: number | null;
  reviewAverage: number | null;
  reviewCount: number | null;
  nearestStation: string;
  url: string;
}

export interface PrefProperNounGuide {
  h2_1: string;
  intro: string;
  h2_2: string;
  qa: string;
  hotels: PrefProperNounHotel[];
}

export const PREFECTURE_PROPER_NOUN_GUIDES: Record<string, PrefProperNounGuide> = {
  "shiga": {
    "h2_1": "おごと温泉・彦根城周辺の代表宿と最新料金比較",
    "intro": "滋賀県での宿泊拠点は、比叡山や琵琶湖西岸の観光に便利な「おごと温泉（JRおごと温泉駅）」と、国宝・彦根城や長浜の黒壁スクエア観光に最適な「彦根・長浜エリア（JR彦根駅）」に大別されます。楽天トラベルの最新実測データをもとに、代表的な宿泊施設の料金と評価を整理しました。",
    "h2_2": "JRおごと温泉駅・彦根駅からの車なし周遊のコツ",
    "qa": "琵琶湖周辺は面積が広いため、車なしで観光する場合はJR琵琶湖線（彦根・長浜方面）とJR湖西線（おごと温泉・白髭神社方面）の乗り換えを京都駅・山科駅基準で組むのが効率的です。おごと温泉の旅館ではJRおごと温泉駅からの無料送迎を行っている宿が多いため、到着時刻に合わせて事前連絡しておくと移動がスムーズです。",
    "hotels": [
      {
        "hotelNo": 8798,
        "hotelName": "おごと温泉　びわ湖花街道",
        "hotelMinCharge": 21780,
        "reviewAverage": 4.59,
        "reviewCount": 723,
        "nearestStation": "雄琴",
        "url": "https://hb.afl.rakuten.co.jp/hgc/54d2a438.4bc4abc2.54d2a439.aa1be583/?pc=https%3A%2F%2Fimg.travel.rakuten.co.jp%2Fimage%2Ftr%2Fapi%2Fkw%2FJBe8h%2F%3Ff_no%3D8798"
      },
      {
        "hotelNo": 145042,
        "hotelName": "彦根キャッスル　リゾート＆スパ",
        "hotelMinCharge": 9750,
        "reviewAverage": 4.53,
        "reviewCount": 1500,
        "nearestStation": "彦根",
        "url": "https://hb.afl.rakuten.co.jp/hgc/54d2a438.4bc4abc2.54d2a439.aa1be583/?pc=https%3A%2F%2Fimg.travel.rakuten.co.jp%2Fimage%2Ftr%2Fapi%2Fkw%2FJBe8h%2F%3Ff_no%3D145042"
      },
      {
        "hotelNo": 197102,
        "hotelName": "ＨＡＴＡＧＯ　ＨＩＫＯＮＥ",
        "hotelMinCharge": 3400,
        "reviewAverage": 4.34,
        "reviewCount": 47,
        "nearestStation": "彦根",
        "url": "https://hb.afl.rakuten.co.jp/hgc/54d2a438.4bc4abc2.54d2a439.aa1be583/?pc=https%3A%2F%2Fimg.travel.rakuten.co.jp%2Fimage%2Ftr%2Fapi%2Fkw%2FJBe8h%2F%3Ff_no%3D197102"
      },
      {
        "hotelNo": 196787,
        "hotelName": "ＨＡＴＡＧＯ　ＨＩＫＯＮＥ別邸",
        "hotelMinCharge": 5100,
        "reviewAverage": 4.49,
        "reviewCount": 68,
        "nearestStation": "彦根",
        "url": "https://hb.afl.rakuten.co.jp/hgc/54d2a438.4bc4abc2.54d2a439.aa1be583/?pc=https%3A%2F%2Fimg.travel.rakuten.co.jp%2Fimage%2Ftr%2Fapi%2Fkw%2FJBe8h%2F%3Ff_no%3D196787"
      }
    ]
  },
  "tochigi": {
    "h2_1": "鬼怒川温泉あさや・日光金谷ホテルの最新比較",
    "intro": "栃木県の温泉・リゾート滞在では、東武鬼怒川温泉駅圏内で充実したビュッフェと空中庭園露天風呂が人気の「鬼怒川温泉 あさや」と、JR日光駅・東武日光駅からアクセスでき歴史的建築を誇る「日光金谷ホテル」が定番です。目的に合わせて料金帯と口コミ評価を比較できます。",
    "h2_2": "東武日光・鬼怒川温泉駅からの渋滞回避と移動対策",
    "qa": "紅葉シーズンや連休中のいろは坂・日光宇都宮道路は激しい渋滞が発生するため、浅草・新宿方面から東武特急スペーシアXやリバティで「東武日光駅」「鬼怒川温泉駅」へ入り、現地では路線バスやホテル送迎を利用するルートが最も時間を読みやすく安心です。",
    "hotels": [
      {
        "hotelNo": 8643,
        "hotelName": "鬼怒川温泉　あさや",
        "hotelMinCharge": 23100,
        "reviewAverage": 4.62,
        "reviewCount": 5904,
        "nearestStation": "鬼怒川温泉",
        "url": "https://hb.afl.rakuten.co.jp/hgc/54d2a438.4bc4abc2.54d2a439.aa1be583/?pc=https%3A%2F%2Fimg.travel.rakuten.co.jp%2Fimage%2Ftr%2Fapi%2Fkw%2FJBe8h%2F%3Ff_no%3D8643"
      },
      {
        "hotelNo": 28760,
        "hotelName": "日光金谷ホテル",
        "hotelMinCharge": 9800,
        "reviewAverage": 4.45,
        "reviewCount": 937,
        "nearestStation": "東武日光",
        "url": "https://hb.afl.rakuten.co.jp/hgc/54d2a438.4bc4abc2.54d2a439.aa1be583/?pc=https%3A%2F%2Fimg.travel.rakuten.co.jp%2Fimage%2Ftr%2Fapi%2Fkw%2FJBe8h%2F%3Ff_no%3D28760"
      }
    ]
  },
  "nagano": {
    "h2_1": "軽井沢プリンス・上諏訪温泉紅やの最新料金比較",
    "intro": "長野県はエリアが広大なため、北陸新幹線で東京から約1時間の「軽井沢（軽井沢駅）」と、中央線特急あずさでアクセスできる「諏訪湖・上諏訪温泉（上諏訪駅）」では旅のスタイルが異なります。代表的な施設の実測データをもとに比較しました。",
    "h2_2": "軽井沢駅・上諏訪駅の冬期積雪と車なしアクセス",
    "qa": "冬季の長野県は軽井沢や諏訪エリアでも朝晩の路面凍結や積雪が発生します。スタッドレスタイヤの準備がない場合は、JR軽井沢駅南口直結の施設や、JR上諏訪駅から徒歩圏内の温泉宿を選ぶことで、雪道の運転リスクを避けながら温泉とグルメを満喫できます。",
    "hotels": [
      {
        "hotelNo": 29249,
        "hotelName": "軽井沢プリンスホテル　ウエスト",
        "hotelMinCharge": 6755,
        "reviewAverage": 4.4,
        "reviewCount": 3043,
        "nearestStation": "軽井沢",
        "url": "https://hb.afl.rakuten.co.jp/hgc/54d2a438.4bc4abc2.54d2a439.aa1be583/?pc=https%3A%2F%2Fimg.travel.rakuten.co.jp%2Fimage%2Ftr%2Fapi%2Fkw%2FJBe8h%2F%3Ff_no%3D29249"
      },
      {
        "hotelNo": 181343,
        "hotelName": "軽井沢プリンスホテル　イースト",
        "hotelMinCharge": 14294,
        "reviewAverage": 4.4,
        "reviewCount": 247,
        "nearestStation": "軽井沢",
        "url": "https://hb.afl.rakuten.co.jp/hgc/54d2a438.4bc4abc2.54d2a439.aa1be583/?pc=https%3A%2F%2Fimg.travel.rakuten.co.jp%2Fimage%2Ftr%2Fapi%2Fkw%2FJBe8h%2F%3Ff_no%3D181343"
      },
      {
        "hotelNo": 147593,
        "hotelName": "ザ・プリンス　ヴィラ軽井沢",
        "hotelMinCharge": 24147,
        "reviewAverage": 4,
        "reviewCount": 10,
        "nearestStation": "軽井沢",
        "url": "https://hb.afl.rakuten.co.jp/hgc/54d2a438.4bc4abc2.54d2a439.aa1be583/?pc=https%3A%2F%2Fimg.travel.rakuten.co.jp%2Fimage%2Ftr%2Fapi%2Fkw%2FJBe8h%2F%3Ff_no%3D147593"
      },
      {
        "hotelNo": 2880,
        "hotelName": "上諏訪温泉　ホテル紅や",
        "hotelMinCharge": 9400,
        "reviewAverage": 4.34,
        "reviewCount": 2108,
        "nearestStation": "上諏訪",
        "url": "https://hb.afl.rakuten.co.jp/hgc/54d2a438.4bc4abc2.54d2a439.aa1be583/?pc=https%3A%2F%2Fimg.travel.rakuten.co.jp%2Fimage%2Ftr%2Fapi%2Fkw%2FJBe8h%2F%3Ff_no%3D2880"
      }
    ]
  },
  "yamaguchi": {
    "h2_1": "湯田温泉 西の雅常盤・長門湯本温泉の最新比較",
    "intro": "山口県の温泉旅では、JR新山口駅から近く女将劇場でも知られる「湯田温泉 西の雅常盤」と、音信川沿いのそぞろ歩きが人気の「長門湯本温泉」が二大拠点です。アクセス利便性と温泉街の風情を実測データで比較しました。",
    "h2_2": "新山口駅からの車なし移動と萩・長門のバス便",
    "qa": "山口県は観光スポット（角島大橋・元乃隅神社・秋吉台・萩）が広範囲に点在しています。車なしで効率よく巡る場合は、新山口駅または湯田温泉を拠点に、防長バスやJR山陰本線・美祢線の接続時刻を事前に確認し、長門湯本温泉で1泊するルートが無理なく楽しめます。",
    "hotels": [
      {
        "hotelNo": 15771,
        "hotelName": "湯田温泉　西の雅　常盤",
        "hotelMinCharge": 7370,
        "reviewAverage": 3.93,
        "reviewCount": 3719,
        "nearestStation": "湯田温泉",
        "url": "https://hb.afl.rakuten.co.jp/hgc/54d2a438.4bc4abc2.54d2a439.aa1be583/?pc=https%3A%2F%2Fimg.travel.rakuten.co.jp%2Fimage%2Ftr%2Fapi%2Fkw%2FJBe8h%2F%3Ff_no%3D15771"
      },
      {
        "hotelNo": 5670,
        "hotelName": "長門湯本温泉　山村別館",
        "hotelMinCharge": 9700,
        "reviewAverage": 4.22,
        "reviewCount": 1061,
        "nearestStation": "長門湯本",
        "url": "https://hb.afl.rakuten.co.jp/hgc/54d2a438.4bc4abc2.54d2a439.aa1be583/?pc=https%3A%2F%2Fimg.travel.rakuten.co.jp%2Fimage%2Ftr%2Fapi%2Fkw%2FJBe8h%2F%3Ff_no%3D5670"
      },
      {
        "hotelNo": 14980,
        "hotelName": "長門湯本温泉　楊貴妃浪漫の宿　玉仙閣",
        "hotelMinCharge": 11000,
        "reviewAverage": 4.38,
        "reviewCount": 816,
        "nearestStation": "長門湯本",
        "url": "https://hb.afl.rakuten.co.jp/hgc/54d2a438.4bc4abc2.54d2a439.aa1be583/?pc=https%3A%2F%2Fimg.travel.rakuten.co.jp%2Fimage%2Ftr%2Fapi%2Fkw%2FJBe8h%2F%3Ff_no%3D14980"
      }
    ]
  },
  "tottori": {
    "h2_1": "皆生温泉 華水亭・三朝温泉 斉木別館の比較",
    "intro": "鳥取県の代表的な温泉地として、日本海を望む米子市の「皆生温泉 華水亭」と、世界屈指のラドン泉を誇る「三朝温泉 斉木別館」があります。海沿いのリゾート感と山あいの名湯湯治の料金帯・評価を比較できます。",
    "h2_2": "米子駅・倉吉駅からの鳥取砂丘アクセス注意点",
    "qa": "鳥取砂丘（鳥取駅周辺）と皆生温泉（米子駅）・三朝温泉（倉吉駅）は東西に約50〜90km離れています。JR山陰本線の特急（スーパーまつかぜ等）は1〜2時間に1本程度のため、乗り遅れると待ち時間が長くなります。鉄道の時刻表に合わせて宿の送迎を予約しておくことが重要です。",
    "hotels": [
      {
        "hotelNo": 2038,
        "hotelName": "皆生温泉　華水亭",
        "hotelMinCharge": 11000,
        "reviewAverage": 4.57,
        "reviewCount": 1004,
        "nearestStation": "米子",
        "url": "https://hb.afl.rakuten.co.jp/hgc/54d2a438.4bc4abc2.54d2a439.aa1be583/?pc=https%3A%2F%2Fimg.travel.rakuten.co.jp%2Fimage%2Ftr%2Fapi%2Fkw%2FJBe8h%2F%3Ff_no%3D2038"
      },
      {
        "hotelNo": 4871,
        "hotelName": "大江戸温泉物語Ｐｒｅｍｉｕｍ　斉木別館",
        "hotelMinCharge": 11700,
        "reviewAverage": 4.03,
        "reviewCount": 1448,
        "nearestStation": "倉吉",
        "url": "https://hb.afl.rakuten.co.jp/hgc/54d2a438.4bc4abc2.54d2a439.aa1be583/?pc=https%3A%2F%2Fimg.travel.rakuten.co.jp%2Fimage%2Ftr%2Fapi%2Fkw%2FJBe8h%2F%3Ff_no%3D4871"
      }
    ]
  },
  "wakayama": {
    "h2_1": "南紀白浜・勝浦温泉の代表宿と最新料金データ",
    "intro": "和歌山県の海沿い温泉リゾートでは、パンダで知られる白浜エリアや、マグロと大洞窟風呂が名物の「南紀勝浦温泉（紀伊勝浦駅）」が高い人気を集めています。楽天トラベルの最新実測データから勝浦エリアの代表宿を整理しました。",
    "h2_2": "JR白浜駅・紀伊勝浦駅への特急くろしお利用のコツ",
    "qa": "新大阪・天王寺方面からJR特急くろしおで南紀エリアへ向かう場合、白浜駅まで約2時間20分、紀伊勝浦駅までは約3時間40分かかります。車内販売がない区間もあるため、乗車前に飲み物や軽食を用意し、海側の座席（A席側）を指定すると車窓の太平洋を満喫できます。",
    "hotels": [
      {
        "hotelNo": 68247,
        "hotelName": "南紀勝浦温泉　くつろぎの宿　料理旅館　万清楼",
        "hotelMinCharge": 11550,
        "reviewAverage": 4.39,
        "reviewCount": 841,
        "nearestStation": "紀伊勝浦",
        "url": "https://hb.afl.rakuten.co.jp/hgc/54d2a438.4bc4abc2.54d2a439.aa1be583/?pc=https%3A%2F%2Fimg.travel.rakuten.co.jp%2Fimage%2Ftr%2Fapi%2Fkw%2FJBe8h%2F%3Ff_no%3D68247"
      },
      {
        "hotelNo": 75227,
        "hotelName": "勝浦温泉　休暇村　南紀勝浦",
        "hotelMinCharge": 11000,
        "reviewAverage": 4.38,
        "reviewCount": 659,
        "nearestStation": "宇久井",
        "url": "https://hb.afl.rakuten.co.jp/hgc/54d2a438.4bc4abc2.54d2a439.aa1be583/?pc=https%3A%2F%2Fimg.travel.rakuten.co.jp%2Fimage%2Ftr%2Fapi%2Fkw%2FJBe8h%2F%3Ff_no%3D75227"
      }
    ]
  },
  "kagoshima": {
    "h2_1": "城山ホテル鹿児島・霧島観光ホテルの最新比較",
    "intro": "鹿児島県では、桜島を一望する高台に建つ「城山ホテル鹿児島（鹿児島中央駅）」と、霧島連山の自然の中で硫黄泉が楽しめる「霧島観光ホテル（霧島神宮駅）」が代表格です。市街地グルメ拠点と温泉リゾート拠点の比較に最適です。",
    "h2_2": "鹿児島中央駅・鹿児島空港からの離島・温泉移動",
    "qa": "桜島へは鹿児島本港から桜島フェリーが24時間運航（約15分）しており、車なしでも気軽に渡れます。一方、霧島温泉郷や指宿方面はバス・JRの本数が限られるため、空港連絡バスと宿の送迎時間を確認してからスケジュールを組むと安心です。",
    "hotels": [
      {
        "hotelNo": 5305,
        "hotelName": "ＳＨＩＲＯＹＡＭＡ　ＨＯＴＥＬ　ｋａｇｏｓｈｉｍａ（城山ホテル鹿児島）",
        "hotelMinCharge": 13750,
        "reviewAverage": 4.64,
        "reviewCount": 4039,
        "nearestStation": "鹿児島中央",
        "url": "https://hb.afl.rakuten.co.jp/hgc/54d2a438.4bc4abc2.54d2a439.aa1be583/?pc=https%3A%2F%2Fimg.travel.rakuten.co.jp%2Fimage%2Ftr%2Fapi%2Fkw%2FJBe8h%2F%3Ff_no%3D5305"
      },
      {
        "hotelNo": 16708,
        "hotelName": "霧島の森に佇むオーベルジュ　ＡＵＢＥＧＩＯ霧島観光ホテル",
        "hotelMinCharge": 8800,
        "reviewAverage": 4.41,
        "reviewCount": 2895,
        "nearestStation": "霧島神宮",
        "url": "https://hb.afl.rakuten.co.jp/hgc/54d2a438.4bc4abc2.54d2a439.aa1be583/?pc=https%3A%2F%2Fimg.travel.rakuten.co.jp%2Fimage%2Ftr%2Fapi%2Fkw%2FJBe8h%2F%3Ff_no%3D16708"
      },
      {
        "hotelNo": 149083,
        "hotelName": "愛犬と泊まれる宿　Ｄ＋ＫＩＲＩＳＨＩＭＡ",
        "hotelMinCharge": 23670,
        "reviewAverage": 4.72,
        "reviewCount": 284,
        "nearestStation": "霧島神宮",
        "url": "https://hb.afl.rakuten.co.jp/hgc/54d2a438.4bc4abc2.54d2a439.aa1be583/?pc=https%3A%2F%2Fimg.travel.rakuten.co.jp%2Fimage%2Ftr%2Fapi%2Fkw%2FJBe8h%2F%3Ff_no%3D149083"
      }
    ]
  },
  "aichi": {
    "h2_1": "名古屋マリオット・南知多温泉の最新料金比較",
    "intro": "愛知県では、JR名古屋駅直結でビジネス・観光の拠点に最適な「名古屋マリオットアソシアホテル」と、伊勢湾を望む海の幸と湯が魅力の「南知多温泉郷」で滞在スタイルが大きく異なります。両エリアの代表施設を最新データで比較しました。",
    "h2_2": "名古屋駅直結と知多半島・車なし移動のポイント",
    "qa": "名古屋市内や犬山・ジブリパーク方面は鉄道でスムーズに移動できますが、南知多温泉郷や伊良湖岬方面へ車なしで向かう場合は名鉄河和線・内海駅から路線バスまたは宿の送迎利用が必要です。到着時刻に合わせた送迎予約を事前に済ませておくと安心です。",
    "hotels": [
      {
        "hotelNo": 12543,
        "hotelName": "名古屋マリオットアソシアホテル",
        "hotelMinCharge": 16500,
        "reviewAverage": 4.62,
        "reviewCount": 5048,
        "nearestStation": "名古屋",
        "url": "https://hb.afl.rakuten.co.jp/hgc/54d2a438.4bc4abc2.54d2a439.aa1be583/?pc=https%3A%2F%2Fimg.travel.rakuten.co.jp%2Fimage%2Ftr%2Fapi%2Fkw%2FJBe8h%2F%3Ff_no%3D12543"
      },
      {
        "hotelNo": 28124,
        "hotelName": "南知多温泉郷　源氏香",
        "hotelMinCharge": 7065,
        "reviewAverage": 4.39,
        "reviewCount": 719,
        "nearestStation": "内海（愛知）",
        "url": "https://hb.afl.rakuten.co.jp/hgc/54d2a438.4bc4abc2.54d2a439.aa1be583/?pc=https%3A%2F%2Fimg.travel.rakuten.co.jp%2Fimage%2Ftr%2Fapi%2Fkw%2FJBe8h%2F%3Ff_no%3D28124"
      },
      {
        "hotelNo": 80680,
        "hotelName": "南知多温泉郷　知多の魚と温泉宿　佐宗",
        "hotelMinCharge": 14600,
        "reviewAverage": 4.37,
        "reviewCount": 249,
        "nearestStation": "内海（愛知）",
        "url": "https://hb.afl.rakuten.co.jp/hgc/54d2a438.4bc4abc2.54d2a439.aa1be583/?pc=https%3A%2F%2Fimg.travel.rakuten.co.jp%2Fimage%2Ftr%2Fapi%2Fkw%2FJBe8h%2F%3Ff_no%3D80680"
      }
    ]
  },
  "akita": {
    "h2_1": "乳頭温泉郷・秋田キャッスルホテルの最新比較",
    "intro": "秋田県の宿泊は、ブナ林に囲まれた秘湯「乳頭温泉郷」と、JR秋田駅周辺で郷土料理や竿燈まつり観光に便利な「秋田キャッスルホテル」に大別されます。秘湯の湯治体験と市街地ステイの料金帯を比較しました。",
    "h2_2": "田沢湖駅からの乳頭温泉バス移動と冬期積雪対策",
    "qa": "乳頭温泉郷へは秋田新幹線「田沢湖駅」から羽後交通バスで約45〜50分かかります。12月〜3月は豪雪地帯となるため、レンタカーの運転に不慣れな場合は公共交通機関と宿の送迎を組み合わせるのが安全です。",
    "hotels": [
      {
        "hotelNo": 72803,
        "hotelName": "休暇村　乳頭温泉郷",
        "hotelMinCharge": 15500,
        "reviewAverage": 4.53,
        "reviewCount": 575,
        "nearestStation": "田沢湖",
        "url": "https://hb.afl.rakuten.co.jp/hgc/54d2a438.4bc4abc2.54d2a439.aa1be583/?pc=https%3A%2F%2Fimg.travel.rakuten.co.jp%2Fimage%2Ftr%2Fapi%2Fkw%2FJBe8h%2F%3Ff_no%3D72803"
      },
      {
        "hotelNo": 59623,
        "hotelName": "乳頭温泉郷　大釜温泉",
        "hotelMinCharge": null,
        "reviewAverage": 3.83,
        "reviewCount": 407,
        "nearestStation": "田沢湖",
        "url": "https://hb.afl.rakuten.co.jp/hgc/54d2a438.4bc4abc2.54d2a439.aa1be583/?pc=https%3A%2F%2Fimg.travel.rakuten.co.jp%2Fimage%2Ftr%2Fapi%2Fkw%2FJBe8h%2F%3Ff_no%3D59623"
      },
      {
        "hotelNo": 588,
        "hotelName": "秋田キャッスルホテル",
        "hotelMinCharge": 6250,
        "reviewAverage": 4.42,
        "reviewCount": 1608,
        "nearestStation": "秋田",
        "url": "https://hb.afl.rakuten.co.jp/hgc/54d2a438.4bc4abc2.54d2a439.aa1be583/?pc=https%3A%2F%2Fimg.travel.rakuten.co.jp%2Fimage%2Ftr%2Fapi%2Fkw%2FJBe8h%2F%3Ff_no%3D588"
      }
    ]
  },
  "aomori": {
    "h2_1": "酸ヶ湯温泉・星野リゾート青森屋の最新比較",
    "intro": "青森県では、八甲田山の総ヒバ造り大浴場「ヒバ千人風呂」で名高い「酸ヶ湯温泉」と、青森ねぶたや郷土芸能を体験できる三沢市の「星野リゾート 青森屋」が人気を二分します。それぞれの最新料金と評価を整理しました。",
    "h2_2": "JR青森駅・三沢駅からの冬期バス・送迎の注意点",
    "qa": "冬季の八甲田山周辺（酸ヶ湯温泉）は全国有数の豪雪地帯となり、一般車両の通行が厳しくなります。JR青森駅からの路線バス（JRバス東北）や宿泊者専用送迎バスの運行状況を事前に確認して計画を立てましょう。",
    "hotels": [
      {
        "hotelNo": 41009,
        "hotelName": "酸ヶ湯温泉旅館",
        "hotelMinCharge": 12100,
        "reviewAverage": 4.41,
        "reviewCount": 1634,
        "nearestStation": "青森",
        "url": "https://hb.afl.rakuten.co.jp/hgc/54d2a438.4bc4abc2.54d2a439.aa1be583/?pc=https%3A%2F%2Fimg.travel.rakuten.co.jp%2Fimage%2Ftr%2Fapi%2Fkw%2FJBe8h%2F%3Ff_no%3D41009"
      },
      {
        "hotelNo": 40565,
        "hotelName": "酸ヶ湯温泉　八甲田ホテル",
        "hotelMinCharge": 39600,
        "reviewAverage": 4.54,
        "reviewCount": 423,
        "nearestStation": "青森",
        "url": "https://hb.afl.rakuten.co.jp/hgc/54d2a438.4bc4abc2.54d2a439.aa1be583/?pc=https%3A%2F%2Fimg.travel.rakuten.co.jp%2Fimage%2Ftr%2Fapi%2Fkw%2FJBe8h%2F%3Ff_no%3D40565"
      },
      {
        "hotelNo": 40425,
        "hotelName": "青森屋　ｂｙ　星野リゾート",
        "hotelMinCharge": 15000,
        "reviewAverage": 4.44,
        "reviewCount": 2611,
        "nearestStation": "三沢（青森）",
        "url": "https://hb.afl.rakuten.co.jp/hgc/54d2a438.4bc4abc2.54d2a439.aa1be583/?pc=https%3A%2F%2Fimg.travel.rakuten.co.jp%2Fimage%2Ftr%2Fapi%2Fkw%2FJBe8h%2F%3Ff_no%3D40425"
      }
    ]
  },
  "chiba": {
    "h2_1": "鴨川館・東京ベイ舞浜ホテルの最新料金比較",
    "intro": "千葉県は、太平洋の絶景と温泉・伊勢海老グルメを楽しめる南房総の「鴨川温泉（鴨川館）」と、東京ディズニーリゾート周辺の「舞浜・新浦安エリア（東京ベイ舞浜ホテル）」で目的が明確に分かれます。",
    "h2_2": "JR安房鴨川駅・舞浜駅からのアクセスと渋滞対策",
    "qa": "週末や連休の東京湾アクアライン・房総方面は激しい渋滞が発生しやすいため、東京駅からのJR特急わかしお（安房鴨川駅下車）や高速バスを利用すると到着時刻が読みやすく、鴨川館など多くの宿で駅からの無料送迎も利用できます。",
    "hotels": [
      {
        "hotelNo": 51733,
        "hotelName": "鴨川館",
        "hotelMinCharge": 12650,
        "reviewAverage": 4.59,
        "reviewCount": 1542,
        "nearestStation": "安房鴨川",
        "url": "https://hb.afl.rakuten.co.jp/hgc/54d2a438.4bc4abc2.54d2a439.aa1be583/?pc=https%3A%2F%2Fimg.travel.rakuten.co.jp%2Fimage%2Ftr%2Fapi%2Fkw%2FJBe8h%2F%3Ff_no%3D51733"
      },
      {
        "hotelNo": 181114,
        "hotelName": "ＬＡ　ＳＨＯＲＯ　－ラ・松廬－",
        "hotelMinCharge": 33550,
        "reviewAverage": null,
        "reviewCount": null,
        "nearestStation": "安房鴨川",
        "url": "https://hb.afl.rakuten.co.jp/hgc/54d2a438.4bc4abc2.54d2a439.aa1be583/?pc=https%3A%2F%2Fimg.travel.rakuten.co.jp%2Fimage%2Ftr%2Fapi%2Fkw%2FJBe8h%2F%3Ff_no%3D181114"
      },
      {
        "hotelNo": 27929,
        "hotelName": "東京ベイ舞浜ホテル　ファーストリゾート",
        "hotelMinCharge": 6912,
        "reviewAverage": 4.32,
        "reviewCount": 14854,
        "nearestStation": "舞浜",
        "url": "https://hb.afl.rakuten.co.jp/hgc/54d2a438.4bc4abc2.54d2a439.aa1be583/?pc=https%3A%2F%2Fimg.travel.rakuten.co.jp%2Fimage%2Ftr%2Fapi%2Fkw%2FJBe8h%2F%3Ff_no%3D27929"
      }
    ]
  },
  "ehime": {
    "h2_1": "道後温泉 ふなや・道後プリンスホテルの比較",
    "intro": "日本三古湯のひとつ愛媛県・道後温泉では、老舗の風情と日本庭園が魅力の「道後温泉 ふなや」と、多彩なお風呂と館内イベントで家族連れにも人気の「道後プリンスホテル」が定番の選択肢です。",
    "h2_2": "JR松山駅・松山空港からの路面電車と徒歩移動",
    "qa": "松山空港やJR松山駅から道後温泉へは、伊予鉄道の路面電車や空港リムジンバスが約25〜40分で結んでおり、車がなくても移動に困りません。道後温泉本館は入浴整理券や時間帯による混雑があるため、宿のチェックイン前後に時間を調整するのがおすすめです。",
    "hotels": [
      {
        "hotelNo": 11332,
        "hotelName": "道後温泉　ふなや",
        "hotelMinCharge": 19800,
        "reviewAverage": 4.74,
        "reviewCount": 2093,
        "nearestStation": "松山市",
        "url": "https://hb.afl.rakuten.co.jp/hgc/54d2a438.4bc4abc2.54d2a439.aa1be583/?pc=https%3A%2F%2Fimg.travel.rakuten.co.jp%2Fimage%2Ftr%2Fapi%2Fkw%2FJBe8h%2F%3Ff_no%3D11332"
      },
      {
        "hotelNo": 8384,
        "hotelName": "道後プリンスホテル～旬華趣湯　あったらいいな、が湧く湯宿～",
        "hotelMinCharge": 7700,
        "reviewAverage": 4.5,
        "reviewCount": 2341,
        "nearestStation": "松山（愛媛）",
        "url": "https://hb.afl.rakuten.co.jp/hgc/54d2a438.4bc4abc2.54d2a439.aa1be583/?pc=https%3A%2F%2Fimg.travel.rakuten.co.jp%2Fimage%2Ftr%2Fapi%2Fkw%2FJBe8h%2F%3Ff_no%3D8384"
      }
    ]
  },
  "fukui": {
    "h2_1": "あわら温泉 グランディア芳泉・清風荘の比較",
    "intro": "福井県の北陸有数の温泉地・あわら温泉では、離れや個室露天風呂を備えた「グランディア芳泉」と、北陸最大級の庭園露天風呂を誇る「あわら温泉 清風荘」が代表格です。最新の実測データを比較しました。",
    "h2_2": "北陸新幹線 芦原温泉駅からの送迎と蟹シーズンの予約",
    "qa": "北陸新幹線の芦原温泉駅開業により関西・関東双方からのアクセスが向上しました。11月〜3月の越前がにシーズンは週末を中心に満室になりやすいため、新幹線と宿の送迎予約を早めに確保することが重要です。",
    "hotels": [
      {
        "hotelNo": 16207,
        "hotelName": "あわら温泉　グランディア芳泉",
        "hotelMinCharge": 22000,
        "reviewAverage": 4.63,
        "reviewCount": 2647,
        "nearestStation": "芦原温泉",
        "url": "https://hb.afl.rakuten.co.jp/hgc/54d2a438.4bc4abc2.54d2a439.aa1be583/?pc=https%3A%2F%2Fimg.travel.rakuten.co.jp%2Fimage%2Ftr%2Fapi%2Fkw%2FJBe8h%2F%3Ff_no%3D16207"
      },
      {
        "hotelNo": 193414,
        "hotelName": "恐竜古民家ホテルだいな荘",
        "hotelMinCharge": null,
        "reviewAverage": 4.5,
        "reviewCount": 17,
        "nearestStation": "三国神社",
        "url": "https://hb.afl.rakuten.co.jp/hgc/54d2a438.4bc4abc2.54d2a439.aa1be583/?pc=https%3A%2F%2Fimg.travel.rakuten.co.jp%2Fimage%2Ftr%2Fapi%2Fkw%2FJBe8h%2F%3Ff_no%3D193414"
      },
      {
        "hotelNo": 19549,
        "hotelName": "北陸　福井　あわら温泉　清風荘（北陸最大級の庭園露天風呂の宿　清風荘）",
        "hotelMinCharge": 26565,
        "reviewAverage": 4.6,
        "reviewCount": 4120,
        "nearestStation": "芦原温泉",
        "url": "https://hb.afl.rakuten.co.jp/hgc/54d2a438.4bc4abc2.54d2a439.aa1be583/?pc=https%3A%2F%2Fimg.travel.rakuten.co.jp%2Fimage%2Ftr%2Fapi%2Fkw%2FJBe8h%2F%3Ff_no%3D19549"
      }
    ]
  },
  "fukuoka": {
    "h2_1": "グランドハイアット福岡・原鶴温泉泰泉閣の比較",
    "intro": "福岡県では、キャナルシティ博多直結のラグジュアリーホテル「グランドハイアット福岡」と、筑後川沿いに湧くW美肌の湯「原鶴温泉 泰泉閣」で都会ステイと温泉旅館ステイを選べます。",
    "h2_2": "博多駅・福岡空港からの都市移動と朝倉・原鶴アクセス",
    "qa": "福岡空港から博多駅・天神エリアへは地下鉄で5〜11分と抜群の近さです。一方、原鶴温泉へ車なしで向かう場合は博多バスターミナルからの高速バス（杷木下車）またはJR久大本線・筑後吉井駅からのタクシー・送迎を利用します。",
    "hotels": [
      {
        "hotelNo": 572,
        "hotelName": "グランドハイアット福岡",
        "hotelMinCharge": 31625,
        "reviewAverage": 4.44,
        "reviewCount": 969,
        "nearestStation": "中洲川端",
        "url": "https://hb.afl.rakuten.co.jp/hgc/54d2a438.4bc4abc2.54d2a439.aa1be583/?pc=https%3A%2F%2Fimg.travel.rakuten.co.jp%2Fimage%2Ftr%2Fapi%2Fkw%2FJBe8h%2F%3Ff_no%3D572"
      },
      {
        "hotelNo": 37876,
        "hotelName": "原鶴温泉　泰泉閣",
        "hotelMinCharge": 8800,
        "reviewAverage": 4.18,
        "reviewCount": 1170,
        "nearestStation": "うきは",
        "url": "https://hb.afl.rakuten.co.jp/hgc/54d2a438.4bc4abc2.54d2a439.aa1be583/?pc=https%3A%2F%2Fimg.travel.rakuten.co.jp%2Fimage%2Ftr%2Fapi%2Fkw%2FJBe8h%2F%3Ff_no%3D37876"
      }
    ]
  },
  "fukushima": {
    "h2_1": "磐梯熱海温泉・会津東山温泉 御宿東鳳の比較",
    "intro": "福島県の温泉旅では、郡山駅からJR磐越西線でアクセスしやすい「磐梯熱海温泉」と、会津若松の奥座敷で棚田状の展望露天風呂が名物の「会津東山温泉 御宿東鳳」が人気です。",
    "h2_2": "JR郡山駅・会津若松駅からの車なし移動の注意点",
    "qa": "磐梯熱海駅は温泉街の目の前にあり徒歩移動が可能ですが、会津東山温泉へはJR会津若松駅から周遊バス「あかべぇ」や路線バスで約15分かかります。冬季は会津エリアの積雪が多いため、防寒靴を準備して向かいましょう。",
    "hotels": [
      {
        "hotelNo": 27936,
        "hotelName": "磐梯熱海温泉　四季彩　一力",
        "hotelMinCharge": 12100,
        "reviewAverage": 4.34,
        "reviewCount": 1096,
        "nearestStation": "磐梯熱海",
        "url": "https://hb.afl.rakuten.co.jp/hgc/54d2a438.4bc4abc2.54d2a439.aa1be583/?pc=https%3A%2F%2Fimg.travel.rakuten.co.jp%2Fimage%2Ftr%2Fapi%2Fkw%2FJBe8h%2F%3Ff_no%3D27936"
      },
      {
        "hotelNo": 72849,
        "hotelName": "磐梯熱海温泉　万葉の宿　八景園",
        "hotelMinCharge": 6600,
        "reviewAverage": 3.85,
        "reviewCount": 383,
        "nearestStation": "磐梯熱海",
        "url": "https://hb.afl.rakuten.co.jp/hgc/54d2a438.4bc4abc2.54d2a439.aa1be583/?pc=https%3A%2F%2Fimg.travel.rakuten.co.jp%2Fimage%2Ftr%2Fapi%2Fkw%2FJBe8h%2F%3Ff_no%3D72849"
      },
      {
        "hotelNo": 16298,
        "hotelName": "会津・東山温泉　御宿　東鳳（オリックスホテルズ＆リゾーツ）",
        "hotelMinCharge": 7056,
        "reviewAverage": 4.33,
        "reviewCount": 6945,
        "nearestStation": "会津若松",
        "url": "https://hb.afl.rakuten.co.jp/hgc/54d2a438.4bc4abc2.54d2a439.aa1be583/?pc=https%3A%2F%2Fimg.travel.rakuten.co.jp%2Fimage%2Ftr%2Fapi%2Fkw%2FJBe8h%2F%3Ff_no%3D16298"
      }
    ]
  },
  "gifu": {
    "h2_1": "下呂温泉 水明館・飛騨高山温泉の最新料金比較",
    "intro": "岐阜県を代表する二大観光地では、日本三名泉の下呂温泉で3つの大浴場を楽しめる老舗「下呂温泉 水明館」と、古い町並みや飛騨牛グルメの拠点となる「飛騨高山温泉」の宿が人気を集めています。",
    "h2_2": "JR高山本線 特急ひだ利用時の本数と予約のコツ",
    "qa": "名古屋駅・富山駅方面から下呂駅・高山駅へはJR特急「ひだ」が直通していますが、本数が1〜2時間に1本程度です。指定席が混雑する連休は早めの確保が必要で、下呂温泉水明館のように駅から徒歩圏内の宿を選ぶと現地移動が楽になります。",
    "hotels": [
      {
        "hotelNo": 8886,
        "hotelName": "下呂温泉　水明館",
        "hotelMinCharge": 8250,
        "reviewAverage": 4.37,
        "reviewCount": 6641,
        "nearestStation": "下呂",
        "url": "https://hb.afl.rakuten.co.jp/hgc/54d2a438.4bc4abc2.54d2a439.aa1be583/?pc=https%3A%2F%2Fimg.travel.rakuten.co.jp%2Fimage%2Ftr%2Fapi%2Fkw%2FJBe8h%2F%3Ff_no%3D8886"
      },
      {
        "hotelNo": 8626,
        "hotelName": "飛騨高山温泉　高山グリーンホテル（京王グループホテルズ）",
        "hotelMinCharge": 6644,
        "reviewAverage": 4.57,
        "reviewCount": 4844,
        "nearestStation": "高山",
        "url": "https://hb.afl.rakuten.co.jp/hgc/54d2a438.4bc4abc2.54d2a439.aa1be583/?pc=https%3A%2F%2Fimg.travel.rakuten.co.jp%2Fimage%2Ftr%2Fapi%2Fkw%2FJBe8h%2F%3Ff_no%3D8626"
      },
      {
        "hotelNo": 4992,
        "hotelName": "飛騨高山温泉　飛騨の里　旅館　むら山",
        "hotelMinCharge": 11550,
        "reviewAverage": 4.6,
        "reviewCount": 299,
        "nearestStation": "高山",
        "url": "https://hb.afl.rakuten.co.jp/hgc/54d2a438.4bc4abc2.54d2a439.aa1be583/?pc=https%3A%2F%2Fimg.travel.rakuten.co.jp%2Fimage%2Ftr%2Fapi%2Fkw%2FJBe8h%2F%3Ff_no%3D4992"
      }
    ]
  },
  "gunma": {
    "h2_1": "草津温泉 望雲・伊香保温泉 ホテル木暮の比較",
    "intro": "群馬県の二大名湯では、湯畑や西の河原公園に近く2つの源泉を引く「草津温泉 望雲」と、石段街エリアで圧倒的な湯量と庭園露天風呂を誇る「伊香保温泉 ホテル木暮」が代表格です。",
    "h2_2": "バスタ新宿・高崎駅からの高速バスと冬期路面対策",
    "qa": "草津温泉は標高約1,200mに位置するため、11月下旬〜4月初旬は雪や路面凍結に注意が必要です。運転に不安がある場合はバスタ新宿からの直通高速バスやJR吾妻線（長野原草津口駅＋JRバス）の利用が最も安全です。",
    "hotels": [
      {
        "hotelNo": 4904,
        "hotelName": "草津温泉　望雲",
        "hotelMinCharge": 17600,
        "reviewAverage": 4.64,
        "reviewCount": 1415,
        "nearestStation": "長野原草津口",
        "url": "https://hb.afl.rakuten.co.jp/hgc/54d2a438.4bc4abc2.54d2a439.aa1be583/?pc=https%3A%2F%2Fimg.travel.rakuten.co.jp%2Fimage%2Ftr%2Fapi%2Fkw%2FJBe8h%2F%3Ff_no%3D4904"
      },
      {
        "hotelNo": 6266,
        "hotelName": "伊香保温泉　ホテル木暮",
        "hotelMinCharge": 19800,
        "reviewAverage": 4.73,
        "reviewCount": 2091,
        "nearestStation": "渋川",
        "url": "https://hb.afl.rakuten.co.jp/hgc/54d2a438.4bc4abc2.54d2a439.aa1be583/?pc=https%3A%2F%2Fimg.travel.rakuten.co.jp%2Fimage%2Ftr%2Fapi%2Fkw%2FJBe8h%2F%3Ff_no%3D6266"
      }
    ]
  },
  "hiroshima": {
    "h2_1": "宮島 錦水館・リーガロイヤルホテル広島の比較",
    "intro": "広島県では、世界遺産・厳島神社まで徒歩圏内で島内ステイが叶う「宮島 錦水館」と、原爆ドームや平和記念公園に近く市街地観光に便利な「リーガロイヤルホテル広島」が目的別に選ばれています。",
    "h2_2": "宮島口フェリー最終便と広島市内路面電車の注意点",
    "qa": "宮島島内の宿（錦水館など）に宿泊する場合、宮島口桟橋からのフェリー乗船が必須となります。夜間は本数が減るため最終便時刻を確認し、広島市内から向かう場合はJR山陽本線（約25分）と広電路面電車（約60分）の所要時間の違いを把握しておきましょう。",
    "hotels": [
      {
        "hotelNo": 6271,
        "hotelName": "宮島潮湯温泉　錦水館",
        "hotelMinCharge": 26400,
        "reviewAverage": 4.69,
        "reviewCount": 1067,
        "nearestStation": "宮島口",
        "url": "https://hb.afl.rakuten.co.jp/hgc/54d2a438.4bc4abc2.54d2a439.aa1be583/?pc=https%3A%2F%2Fimg.travel.rakuten.co.jp%2Fimage%2Ftr%2Fapi%2Fkw%2FJBe8h%2F%3Ff_no%3D6271"
      },
      {
        "hotelNo": 161276,
        "hotelName": "ホテル宮島別荘",
        "hotelMinCharge": 22000,
        "reviewAverage": 4.58,
        "reviewCount": 525,
        "nearestStation": "宮島口",
        "url": "https://hb.afl.rakuten.co.jp/hgc/54d2a438.4bc4abc2.54d2a439.aa1be583/?pc=https%3A%2F%2Fimg.travel.rakuten.co.jp%2Fimage%2Ftr%2Fapi%2Fkw%2FJBe8h%2F%3Ff_no%3D161276"
      },
      {
        "hotelNo": 109,
        "hotelName": "リーガロイヤルホテル広島",
        "hotelMinCharge": 6750,
        "reviewAverage": 4.35,
        "reviewCount": 7655,
        "nearestStation": "広島",
        "url": "https://hb.afl.rakuten.co.jp/hgc/54d2a438.4bc4abc2.54d2a439.aa1be583/?pc=https%3A%2F%2Fimg.travel.rakuten.co.jp%2Fimage%2Ftr%2Fapi%2Fkw%2FJBe8h%2F%3Ff_no%3D109"
      }
    ]
  },
  "hokkaido": {
    "h2_1": "札幌グランドホテル・登別温泉 第一滝本館の比較",
    "intro": "広大な北海道の定番拠点として、JR札幌駅地下歩行空間直結の「札幌グランドホテル」と、地獄谷を望み5つの泉質を一度に楽しめる「登別温泉 第一滝本館」の最新実測データを比較しました。",
    "h2_2": "新千歳空港からのJR・高速バス移動と冬靴対策",
    "qa": "新千歳空港から札幌駅へはJR快速エアポートで約37分、登別温泉へは直通高速バスまたはJR特急＋路線バスで約1時間15分です。11月〜3月は歩道が圧雪・凍結するため、空港到着後すぐに滑り止め付きの冬靴や着脱式スパイクを用意するのが安心です。",
    "hotels": [
      {
        "hotelNo": 762,
        "hotelName": "札幌グランドホテル",
        "hotelMinCharge": 6120,
        "reviewAverage": 4.45,
        "reviewCount": 6927,
        "nearestStation": "札幌",
        "url": "https://hb.afl.rakuten.co.jp/hgc/54d2a438.4bc4abc2.54d2a439.aa1be583/?pc=https%3A%2F%2Fimg.travel.rakuten.co.jp%2Fimage%2Ftr%2Fapi%2Fkw%2FJBe8h%2F%3Ff_no%3D762"
      },
      {
        "hotelNo": 30109,
        "hotelName": "登別温泉　第一滝本館",
        "hotelMinCharge": 15200,
        "reviewAverage": 4.57,
        "reviewCount": 4239,
        "nearestStation": "登別",
        "url": "https://hb.afl.rakuten.co.jp/hgc/54d2a438.4bc4abc2.54d2a439.aa1be583/?pc=https%3A%2F%2Fimg.travel.rakuten.co.jp%2Fimage%2Ftr%2Fapi%2Fkw%2FJBe8h%2F%3Ff_no%3D30109"
      },
      {
        "hotelNo": 79364,
        "hotelName": "ａｄｅｘ　ｉｎｎ（旧滝本イン）",
        "hotelMinCharge": 11560,
        "reviewAverage": 4.38,
        "reviewCount": 836,
        "nearestStation": "登別",
        "url": "https://hb.afl.rakuten.co.jp/hgc/54d2a438.4bc4abc2.54d2a439.aa1be583/?pc=https%3A%2F%2Fimg.travel.rakuten.co.jp%2Fimage%2Ftr%2Fapi%2Fkw%2FJBe8h%2F%3Ff_no%3D79364"
      }
    ]
  },
  "hyogo": {
    "h2_1": "有馬温泉 兵衛向陽閣・城崎温泉 西村屋の比較",
    "intro": "兵庫県が誇る二大名湯では、金泉の大浴場と創業700年の歴史を持つ「有馬温泉 兵衛向陽閣」と、外湯めぐりと松葉ガニで知られる「城崎温泉 西村屋ホテル招月庭」が関西圏の定番です。",
    "h2_2": "神戸三宮・大阪からの電車アクセスと外湯めぐり",
    "qa": "有馬温泉へは三宮や大阪から高速バスまたは神戸電鉄で約30〜60分と日帰り圏内です。一方、城崎温泉へは京都・大阪からJR特急で約2時間40分かかります。城崎温泉街では宿で浴衣と外湯フリーパス（ゆめぱ）を受け取って巡るのが基本スタイルです。",
    "hotels": [
      {
        "hotelNo": 8636,
        "hotelName": "有馬温泉　兵衛向陽閣",
        "hotelMinCharge": 17600,
        "reviewAverage": 4.59,
        "reviewCount": 2714,
        "nearestStation": "有馬温泉",
        "url": "https://hb.afl.rakuten.co.jp/hgc/54d2a438.4bc4abc2.54d2a439.aa1be583/?pc=https%3A%2F%2Fimg.travel.rakuten.co.jp%2Fimage%2Ftr%2Fapi%2Fkw%2FJBe8h%2F%3Ff_no%3D8636"
      },
      {
        "hotelNo": 14007,
        "hotelName": "城崎温泉　西村屋ホテル招月庭",
        "hotelMinCharge": 41800,
        "reviewAverage": 4.74,
        "reviewCount": 1200,
        "nearestStation": "城崎",
        "url": "https://hb.afl.rakuten.co.jp/hgc/54d2a438.4bc4abc2.54d2a439.aa1be583/?pc=https%3A%2F%2Fimg.travel.rakuten.co.jp%2Fimage%2Ftr%2Fapi%2Fkw%2FJBe8h%2F%3Ff_no%3D14007"
      },
      {
        "hotelNo": 75399,
        "hotelName": "城崎温泉　西村屋本館",
        "hotelMinCharge": null,
        "reviewAverage": 5,
        "reviewCount": 338,
        "nearestStation": "",
        "url": "https://hb.afl.rakuten.co.jp/hgc/54d2a438.4bc4abc2.54d2a439.aa1be583/?pc=https%3A%2F%2Fimg.travel.rakuten.co.jp%2Fimage%2Ftr%2Fapi%2Fkw%2FJBe8h%2F%3Ff_no%3D75399"
      }
    ]
  },
  "ibaraki": {
    "h2_1": "大洗ホテル・袋田温泉 思い出浪漫館の最新比較",
    "intro": "茨城県では、太平洋のオーシャンビューとあんこう鍋・磯料理が人気の「大洗ホテル」と、日本三名瀑・袋田の滝の近くに佇む「袋田温泉 思い出浪漫館」が海と山の代表的な宿泊先です。",
    "h2_2": "JR水戸駅からの鹿島臨海鉄道・水郡線の本数注意",
    "qa": "大洗へは水戸駅から鹿島臨海鉄道大洗鹿島線で約15分、袋田の滝へはJR水郡線で約70分かかります。特に水郡線は1〜2時間に1本程度のローカル線となるため、帰りの列車時刻を基準に滞在スケジュールを組むと安心です。",
    "hotels": [
      {
        "hotelNo": 178205,
        "hotelName": "大洗ホテルＡＮＮＥＸ魚来庵",
        "hotelMinCharge": 8800,
        "reviewAverage": 4.28,
        "reviewCount": 159,
        "nearestStation": "大洗",
        "url": "https://hb.afl.rakuten.co.jp/hgc/54d2a438.4bc4abc2.54d2a439.aa1be583/?pc=https%3A%2F%2Fimg.travel.rakuten.co.jp%2Fimage%2Ftr%2Fapi%2Fkw%2FJBe8h%2F%3Ff_no%3D178205"
      },
      {
        "hotelNo": 5950,
        "hotelName": "大洗ホテル",
        "hotelMinCharge": 22000,
        "reviewAverage": 4.57,
        "reviewCount": 2982,
        "nearestStation": "大洗",
        "url": "https://hb.afl.rakuten.co.jp/hgc/54d2a438.4bc4abc2.54d2a439.aa1be583/?pc=https%3A%2F%2Fimg.travel.rakuten.co.jp%2Fimage%2Ftr%2Fapi%2Fkw%2FJBe8h%2F%3Ff_no%3D5950"
      },
      {
        "hotelNo": 37878,
        "hotelName": "袋田温泉　思い出浪漫館",
        "hotelMinCharge": 10000,
        "reviewAverage": 4.49,
        "reviewCount": 2156,
        "nearestStation": "袋田",
        "url": "https://hb.afl.rakuten.co.jp/hgc/54d2a438.4bc4abc2.54d2a439.aa1be583/?pc=https%3A%2F%2Fimg.travel.rakuten.co.jp%2Fimage%2Ftr%2Fapi%2Fkw%2FJBe8h%2F%3Ff_no%3D37878"
      }
    ]
  },
  "ishikawa": {
    "h2_1": "加賀山代温泉・金沢東急ホテルの最新料金比較",
    "intro": "石川県では、開湯1300年の歴史を持ち九谷焼と名湯が楽しめる「加賀温泉郷 山代温泉」の宿と、兼六園や長町武家屋敷跡への徒歩観光に便利な「金沢東急ホテル」で街歩きと温泉旅を選べます。",
    "h2_2": "北陸新幹線 金沢駅・加賀温泉駅からの周遊移動",
    "qa": "北陸新幹線の加賀温泉駅が開業したことで、山代・山中・片山津温泉へのアクセスが大幅に短縮されました。金沢市内は北鉄バス・城下まち金沢周遊バスが充実しており、車なしでも主要観光地を効率よく回れます。",
    "hotels": [
      {
        "hotelNo": 1739,
        "hotelName": "山代温泉　彩華の宿　多々見",
        "hotelMinCharge": 11000,
        "reviewAverage": 4,
        "reviewCount": 686,
        "nearestStation": "加賀温泉",
        "url": "https://hb.afl.rakuten.co.jp/hgc/54d2a438.4bc4abc2.54d2a439.aa1be583/?pc=https%3A%2F%2Fimg.travel.rakuten.co.jp%2Fimage%2Ftr%2Fapi%2Fkw%2FJBe8h%2F%3Ff_no%3D1739"
      },
      {
        "hotelNo": 18656,
        "hotelName": "山代温泉‐サンシティーホテル山代",
        "hotelMinCharge": 4000,
        "reviewAverage": 4.15,
        "reviewCount": 275,
        "nearestStation": "加賀温泉",
        "url": "https://hb.afl.rakuten.co.jp/hgc/54d2a438.4bc4abc2.54d2a439.aa1be583/?pc=https%3A%2F%2Fimg.travel.rakuten.co.jp%2Fimage%2Ftr%2Fapi%2Fkw%2FJBe8h%2F%3Ff_no%3D18656"
      },
      {
        "hotelNo": 1426,
        "hotelName": "金沢東急ホテル",
        "hotelMinCharge": 5700,
        "reviewAverage": 4.51,
        "reviewCount": 2411,
        "nearestStation": "金沢",
        "url": "https://hb.afl.rakuten.co.jp/hgc/54d2a438.4bc4abc2.54d2a439.aa1be583/?pc=https%3A%2F%2Fimg.travel.rakuten.co.jp%2Fimage%2Ftr%2Fapi%2Fkw%2FJBe8h%2F%3Ff_no%3D1426"
      }
    ]
  },
  "iwate": {
    "h2_1": "花巻温泉 佳松園・盛岡グランドホテルの比較",
    "intro": "岩手県では、南部赤松林に囲まれた数寄屋造りの名宿「花巻温泉 佳松園」と、盛岡市街地を見渡す高台に建つ老舗「盛岡グランドホテル」が代表格です。温泉旅館ステイと盛岡グルメ拠点の料金・評価を比較しました。",
    "h2_2": "新花巻駅・盛岡駅からの無料送迎と冬季移動",
    "qa": "東北新幹線「新花巻駅」から花巻温泉郷へは無料送迎バスや路線バスが運行しています。盛岡市内から小岩井農場や八幡平方面へ足を延ばす場合は、冬期の積雪・凍結に備えて駅発着の定期観光バスや路線バスを利用すると安心です。",
    "hotels": [
      {
        "hotelNo": 13482,
        "hotelName": "花巻温泉　佳松園",
        "hotelMinCharge": 18700,
        "reviewAverage": 4.68,
        "reviewCount": 1152,
        "nearestStation": "新花巻",
        "url": "https://hb.afl.rakuten.co.jp/hgc/54d2a438.4bc4abc2.54d2a439.aa1be583/?pc=https%3A%2F%2Fimg.travel.rakuten.co.jp%2Fimage%2Ftr%2Fapi%2Fkw%2FJBe8h%2F%3Ff_no%3D13482"
      },
      {
        "hotelNo": 5767,
        "hotelName": "盛岡グランドホテルアネックス",
        "hotelMinCharge": 2768,
        "reviewAverage": 4.07,
        "reviewCount": 2673,
        "nearestStation": "盛岡",
        "url": "https://hb.afl.rakuten.co.jp/hgc/54d2a438.4bc4abc2.54d2a439.aa1be583/?pc=https%3A%2F%2Fimg.travel.rakuten.co.jp%2Fimage%2Ftr%2Fapi%2Fkw%2FJBe8h%2F%3Ff_no%3D5767"
      }
    ]
  },
  "kagawa": {
    "h2_1": "高松国際ホテルと琴平・高松エリアの拠点比較",
    "intro": "香川県では、栗林公園や高松港（直島・小豆島フェリー乗り場）へのアクセス拠点となる高松市内の「高松国際ホテル」や、こんぴらさん参拝の拠点となる琴平温泉エリアの宿が人気です。",
    "h2_2": "高松駅・高松港からの離島フェリーと讃岐うどん巡り",
    "qa": "直島や小豆島へ渡る場合は高松港からのフェリー時刻を軸に行程を組むのが基本です。讃岐うどんの名店は早朝から昼過ぎに閉まる店が多いため、高松市内のホテルに宿泊して朝一で巡るのが最も効率的です。",
    "hotels": [
      {
        "hotelNo": 13730,
        "hotelName": "高松国際ホテル",
        "hotelMinCharge": 2900,
        "reviewAverage": 4.37,
        "reviewCount": 3358,
        "nearestStation": "高松（香川）",
        "url": "https://hb.afl.rakuten.co.jp/hgc/54d2a438.4bc4abc2.54d2a439.aa1be583/?pc=https%3A%2F%2Fimg.travel.rakuten.co.jp%2Fimage%2Ftr%2Fapi%2Fkw%2FJBe8h%2F%3Ff_no%3D13730"
      }
    ]
  },
  "kanagawa": {
    "h2_1": "箱根湯本温泉 天成園と県内主要エリアの比較",
    "intro": "神奈川県を代表する温泉地・箱根湯本では、全長17mの天空大露天風呂が名物の「箱根湯本温泉 天成園」が高い人気を誇ります。都心からの日帰り・1泊2日旅行の拠点として最新料金と評価を整理しました。",
    "h2_2": "箱根湯本駅からの徒歩ルートと週末の道路渋滞対策",
    "qa": "週末の箱根エリアは国道1号線や箱根新道が激しく渋滞します。新宿駅から小田急ロマンスカーで箱根湯本駅へ入り、駅からは温泉街の散策を兼ねて徒歩または箱根登山鉄道・バスで移動するのが時間を読みやすく確実です。",
    "hotels": [
      {
        "hotelNo": 84721,
        "hotelName": "箱根湯本温泉　天成園",
        "hotelMinCharge": 10769,
        "reviewAverage": 4.28,
        "reviewCount": 4992,
        "nearestStation": "箱根湯本",
        "url": "https://hb.afl.rakuten.co.jp/hgc/54d2a438.4bc4abc2.54d2a439.aa1be583/?pc=https%3A%2F%2Fimg.travel.rakuten.co.jp%2Fimage%2Ftr%2Fapi%2Fkw%2FJBe8h%2F%3Ff_no%3D84721"
      }
    ]
  },
  "kochi": {
    "h2_1": "高知市・城西館と三翠園の最新料金・口コミ比較",
    "intro": "高知県では、坂本龍馬ゆかりの老舗「城西館」と、天然温泉を敷地内に備える「三翠園」が高知城・ひろめ市場周辺の二大名宿です。最新の楽天トラベル実測データをもとに比較しました。",
    "h2_2": "JR高知駅からの路面電車移動とひろめ市場の混雑",
    "qa": "JR高知駅から城西館・三翠園方面へはとさでん交通の路面電車で数分と便利です。ひろめ市場は週末の夕方に席が埋まりやすいため、宿の夕食プランでカツオのたたきや皿鉢料理を予約しておくか、早めの時間帯に訪れるのがおすすめです。",
    "hotels": [
      {
        "hotelNo": 8075,
        "hotelName": "城西館（じょうせいかん）",
        "hotelMinCharge": 10999,
        "reviewAverage": 4.64,
        "reviewCount": 3724,
        "nearestStation": "高知",
        "url": "https://hb.afl.rakuten.co.jp/hgc/54d2a438.4bc4abc2.54d2a439.aa1be583/?pc=https%3A%2F%2Fimg.travel.rakuten.co.jp%2Fimage%2Ftr%2Fapi%2Fkw%2FJBe8h%2F%3Ff_no%3D8075"
      },
      {
        "hotelNo": 17777,
        "hotelName": "高知城下の天然温泉　三翠園（さんすいえん）",
        "hotelMinCharge": 7700,
        "reviewAverage": 4.29,
        "reviewCount": 2655,
        "nearestStation": "高知",
        "url": "https://hb.afl.rakuten.co.jp/hgc/54d2a438.4bc4abc2.54d2a439.aa1be583/?pc=https%3A%2F%2Fimg.travel.rakuten.co.jp%2Fimage%2Ftr%2Fapi%2Fkw%2FJBe8h%2F%3Ff_no%3D17777"
      }
    ]
  },
  "kumamoto": {
    "h2_1": "黒川温泉・熊本ホテルキャッスルの最新料金比較",
    "intro": "熊本県では、入湯手形で湯めぐりが楽しめる阿蘇郡南小国町の「黒川温泉」と、熊本城の目の前に位置する伝統のシティホテル「熊本ホテルキャッスル」が目的別に選ばれています。",
    "h2_2": "熊本駅・阿蘇くまもと空港からの黒川温泉バス移動",
    "qa": "黒川温泉には鉄道が通っていないため、車なしの場合は熊本駅・熊本桜町バスターミナル・阿蘇くまもと空港から発着する九州横断バス（予約制）を利用します。山間部のため冬季は路面凍結に注意が必要です。",
    "hotels": [
      {
        "hotelNo": 31796,
        "hotelName": "黒川温泉　湯峡の響き　優彩",
        "hotelMinCharge": 22990,
        "reviewAverage": 4.29,
        "reviewCount": 2201,
        "nearestStation": "阿蘇",
        "url": "https://hb.afl.rakuten.co.jp/hgc/54d2a438.4bc4abc2.54d2a439.aa1be583/?pc=https%3A%2F%2Fimg.travel.rakuten.co.jp%2Fimage%2Ftr%2Fapi%2Fkw%2FJBe8h%2F%3Ff_no%3D31796"
      },
      {
        "hotelNo": 67258,
        "hotelName": "黒川温泉　旅館　美里",
        "hotelMinCharge": 14300,
        "reviewAverage": 4.63,
        "reviewCount": 463,
        "nearestStation": "阿蘇",
        "url": "https://hb.afl.rakuten.co.jp/hgc/54d2a438.4bc4abc2.54d2a439.aa1be583/?pc=https%3A%2F%2Fimg.travel.rakuten.co.jp%2Fimage%2Ftr%2Fapi%2Fkw%2FJBe8h%2F%3Ff_no%3D67258"
      },
      {
        "hotelNo": 4725,
        "hotelName": "黒川温泉　夢龍胆",
        "hotelMinCharge": 15400,
        "reviewAverage": 4.14,
        "reviewCount": 427,
        "nearestStation": "阿蘇",
        "url": "https://hb.afl.rakuten.co.jp/hgc/54d2a438.4bc4abc2.54d2a439.aa1be583/?pc=https%3A%2F%2Fimg.travel.rakuten.co.jp%2Fimage%2Ftr%2Fapi%2Fkw%2FJBe8h%2F%3Ff_no%3D4725"
      },
      {
        "hotelNo": 841,
        "hotelName": "熊本ホテルキャッスル",
        "hotelMinCharge": 4800,
        "reviewAverage": 4.42,
        "reviewCount": 1937,
        "nearestStation": "熊本",
        "url": "https://hb.afl.rakuten.co.jp/hgc/54d2a438.4bc4abc2.54d2a439.aa1be583/?pc=https%3A%2F%2Fimg.travel.rakuten.co.jp%2Fimage%2Ftr%2Fapi%2Fkw%2FJBe8h%2F%3Ff_no%3D841"
      }
    ]
  },
  "kyoto": {
    "h2_1": "嵐山温泉 花伝抄・京都センチュリーホテル比較",
    "intro": "京都府では、阪急嵐山駅目の前で5つの貸切風呂が人気の「嵐山温泉 花伝抄」と、JR京都駅中央口から徒歩すぐの「京都センチュリーホテル」が観光スタイルに応じて選ばれています。",
    "h2_2": "京都駅からの嵐山アクセスと朝観光のすすめ",
    "qa": "嵐山・渡月橋周辺や清水寺は日中に大変混雑するため、JR嵯峨野線で早朝に嵐山へ入るか、花伝抄など嵐山エリアに宿泊して朝の静かな竹林の小径を散策するルートが快適です。",
    "hotels": [
      {
        "hotelNo": 130702,
        "hotelName": "京都　嵐山温泉　花伝抄（共立リゾート）（２０２６年５月１日リニューアルオープン）",
        "hotelMinCharge": 31700,
        "reviewAverage": 4.46,
        "reviewCount": 2004,
        "nearestStation": "嵐山（阪急）",
        "url": "https://hb.afl.rakuten.co.jp/hgc/54d2a438.4bc4abc2.54d2a439.aa1be583/?pc=https%3A%2F%2Fimg.travel.rakuten.co.jp%2Fimage%2Ftr%2Fapi%2Fkw%2FJBe8h%2F%3Ff_no%3D130702"
      },
      {
        "hotelNo": 1369,
        "hotelName": "京都センチュリーホテル",
        "hotelMinCharge": 6750,
        "reviewAverage": 4.47,
        "reviewCount": 4857,
        "nearestStation": "京都",
        "url": "https://hb.afl.rakuten.co.jp/hgc/54d2a438.4bc4abc2.54d2a439.aa1be583/?pc=https%3A%2F%2Fimg.travel.rakuten.co.jp%2Fimage%2Ftr%2Fapi%2Fkw%2FJBe8h%2F%3Ff_no%3D1369"
      }
    ]
  },
  "mie": {
    "h2_1": "鳥羽国際ホテル・伊勢神泉の最新料金・評価比較",
    "intro": "三重県では、鳥羽湾を一望するリゾート「鳥羽国際ホテル」と、伊勢市駅目の前で天然温泉露天風呂付き客室を備える「伊勢外宮参道 伊勢神泉」が伊勢志摩観光の定番拠点です。",
    "h2_2": "近鉄伊勢市駅・鳥羽駅からの伊勢神宮参拝ルート",
    "qa": "伊勢神宮は外宮から内宮の順に参拝するのが習わしです。伊勢神泉に宿泊すれば早朝に徒歩で外宮へ参拝でき、そのまま路線バスで内宮・おかげ横丁へ向かうことで駐車場待ちの渋滞を避けられます。",
    "hotels": [
      {
        "hotelNo": 8529,
        "hotelName": "鳥羽国際ホテル",
        "hotelMinCharge": 12100,
        "reviewAverage": 4.45,
        "reviewCount": 1175,
        "nearestStation": "鳥羽",
        "url": "https://hb.afl.rakuten.co.jp/hgc/54d2a438.4bc4abc2.54d2a439.aa1be583/?pc=https%3A%2F%2Fimg.travel.rakuten.co.jp%2Fimage%2Ftr%2Fapi%2Fkw%2FJBe8h%2F%3Ff_no%3D8529"
      },
      {
        "hotelNo": 8528,
        "hotelName": "鳥羽国際ホテル　潮路亭",
        "hotelMinCharge": 12584,
        "reviewAverage": 4.54,
        "reviewCount": 1006,
        "nearestStation": "鳥羽",
        "url": "https://hb.afl.rakuten.co.jp/hgc/54d2a438.4bc4abc2.54d2a439.aa1be583/?pc=https%3A%2F%2Fimg.travel.rakuten.co.jp%2Fimage%2Ftr%2Fapi%2Fkw%2FJBe8h%2F%3Ff_no%3D8528"
      },
      {
        "hotelNo": 142619,
        "hotelName": "伊勢外宮参道　伊勢神泉",
        "hotelMinCharge": 22150,
        "reviewAverage": 4.55,
        "reviewCount": 1467,
        "nearestStation": "伊勢市",
        "url": "https://hb.afl.rakuten.co.jp/hgc/54d2a438.4bc4abc2.54d2a439.aa1be583/?pc=https%3A%2F%2Fimg.travel.rakuten.co.jp%2Fimage%2Ftr%2Fapi%2Fkw%2FJBe8h%2F%3Ff_no%3D142619"
      }
    ]
  },
  "miyagi": {
    "h2_1": "秋保温泉 佐勘・メトロポリタン仙台の最新比較",
    "intro": "宮城県では、伊達政宗公ゆかりの湯として知られる「秋保温泉 伝承千年の宿 佐勘」と、JR仙台駅直結の「ホテルメトロポリタン仙台」が温泉・市街地の代表的な宿泊先です。",
    "h2_2": "JR仙台駅からの秋保温泉バス移動と松島観光",
    "qa": "秋保温泉へはJR仙台駅西口バスプールから宮城交通バスまたは宿の無料送迎バス（要予約）で約30〜50分です。松島方面へはJR仙石線で松島海岸駅まで約40分と鉄道でスムーズにアクセスできます。",
    "hotels": [
      {
        "hotelNo": 63615,
        "hotelName": "伝承千年の宿　佐勘",
        "hotelMinCharge": 16720,
        "reviewAverage": 4.43,
        "reviewCount": 2238,
        "nearestStation": "仙台",
        "url": "https://hb.afl.rakuten.co.jp/hgc/54d2a438.4bc4abc2.54d2a439.aa1be583/?pc=https%3A%2F%2Fimg.travel.rakuten.co.jp%2Fimage%2Ftr%2Fapi%2Fkw%2FJBe8h%2F%3Ff_no%3D63615"
      },
      {
        "hotelNo": 187280,
        "hotelName": "夜を彩る大人の宿　秋保風雅",
        "hotelMinCharge": 9900,
        "reviewAverage": 4.36,
        "reviewCount": 846,
        "nearestStation": "仙台",
        "url": "https://hb.afl.rakuten.co.jp/hgc/54d2a438.4bc4abc2.54d2a439.aa1be583/?pc=https%3A%2F%2Fimg.travel.rakuten.co.jp%2Fimage%2Ftr%2Fapi%2Fkw%2FJBe8h%2F%3Ff_no%3D187280"
      },
      {
        "hotelNo": 389,
        "hotelName": "ホテルメトロポリタン仙台",
        "hotelMinCharge": 6500,
        "reviewAverage": 4.47,
        "reviewCount": 4295,
        "nearestStation": "仙台",
        "url": "https://hb.afl.rakuten.co.jp/hgc/54d2a438.4bc4abc2.54d2a439.aa1be583/?pc=https%3A%2F%2Fimg.travel.rakuten.co.jp%2Fimage%2Ftr%2Fapi%2Fkw%2FJBe8h%2F%3Ff_no%3D389"
      },
      {
        "hotelNo": 160731,
        "hotelName": "ホテルメトロポリタン仙台イースト",
        "hotelMinCharge": 9000,
        "reviewAverage": 4.49,
        "reviewCount": 1660,
        "nearestStation": "仙台",
        "url": "https://hb.afl.rakuten.co.jp/hgc/54d2a438.4bc4abc2.54d2a439.aa1be583/?pc=https%3A%2F%2Fimg.travel.rakuten.co.jp%2Fimage%2Ftr%2Fapi%2Fkw%2FJBe8h%2F%3Ff_no%3D160731"
      },
      {
        "hotelNo": 197693,
        "hotelName": "ホテルメトロポリタンベース仙台",
        "hotelMinCharge": 6750,
        "reviewAverage": 4.57,
        "reviewCount": 161,
        "nearestStation": "仙台",
        "url": "https://hb.afl.rakuten.co.jp/hgc/54d2a438.4bc4abc2.54d2a439.aa1be583/?pc=https%3A%2F%2Fimg.travel.rakuten.co.jp%2Fimage%2Ftr%2Fapi%2Fkw%2FJBe8h%2F%3Ff_no%3D197693"
      }
    ]
  },
  "miyazaki": {
    "h2_1": "ソレスト高千穂ホテルと宮崎県主要エリア比較",
    "intro": "宮崎県北部の神話の里・高千穂エリアでは、高千穂バスセンターから徒歩圏内の「ソレスト高千穂ホテル」が観光拠点として人気です。宮崎市内のリゾートエリアと合わせて移動計画を立てるのがポイントです。",
    "h2_2": "高千穂峡の貸しボート予約と車なしバス移動",
    "qa": "高千穂峡の貸しボートは事前Web予約制となっており、当日現地での乗船は困難な場合があります。また鉄道がないため、車なしの場合は熊本駅・延岡駅・宮崎空港方面からの高速・路線バス時刻を事前に確認しておきましょう。",
    "hotels": [
      {
        "hotelNo": 165619,
        "hotelName": "ソレスト高千穂ホテル",
        "hotelMinCharge": 12950,
        "reviewAverage": 4.07,
        "reviewCount": 333,
        "nearestStation": "延岡",
        "url": "https://hb.afl.rakuten.co.jp/hgc/54d2a438.4bc4abc2.54d2a439.aa1be583/?pc=https%3A%2F%2Fimg.travel.rakuten.co.jp%2Fimage%2Ftr%2Fapi%2Fkw%2FJBe8h%2F%3Ff_no%3D165619"
      }
    ]
  },
  "nagasaki": {
    "h2_1": "雲仙温泉 九州ホテル・ホテルニュー長崎の比較",
    "intro": "長崎県では、雲仙地獄の目の前に建つ「雲仙温泉 九州ホテル」と、JR長崎駅に隣接しグラバー園や出島観光に便利な「ホテルニュー長崎」が温泉と市街地それぞれの代表格です。",
    "h2_2": "西九州新幹線 長崎駅からの雲仙・市内移動",
    "qa": "長崎市内は路面電車が網羅されており車なしで快適に巡れます。雲仙温泉へはJR諫早駅から島鉄バスで約80分、または長崎駅前から直通路線バスが運行しているため、乗り継ぎ時刻を確認して向かいましょう。",
    "hotels": [
      {
        "hotelNo": 4915,
        "hotelName": "雲仙九州ホテル",
        "hotelMinCharge": 37400,
        "reviewAverage": 4.61,
        "reviewCount": 794,
        "nearestStation": "諫早",
        "url": "https://hb.afl.rakuten.co.jp/hgc/54d2a438.4bc4abc2.54d2a439.aa1be583/?pc=https%3A%2F%2Fimg.travel.rakuten.co.jp%2Fimage%2Ftr%2Fapi%2Fkw%2FJBe8h%2F%3Ff_no%3D4915"
      },
      {
        "hotelNo": 4629,
        "hotelName": "ホテルニュー長崎（ＨＯＴＥＬ　ＮＥＷ　ＮＡＧＡＳＡＫＩ）",
        "hotelMinCharge": 4880,
        "reviewAverage": 4.43,
        "reviewCount": 1231,
        "nearestStation": "長崎（長崎）",
        "url": "https://hb.afl.rakuten.co.jp/hgc/54d2a438.4bc4abc2.54d2a439.aa1be583/?pc=https%3A%2F%2Fimg.travel.rakuten.co.jp%2Fimage%2Ftr%2Fapi%2Fkw%2FJBe8h%2F%3Ff_no%3D4629"
      }
    ]
  },
  "nara": {
    "h2_1": "奈良ホテル・リブマックス奈良駅前の最新比較",
    "intro": "奈良県では、明治42年創業のクラシックホテル「奈良ホテル」と、JR奈良駅至近で機能的に泊まれる「ホテルリブマックス奈良駅前」が予算・目的に応じて選ばれています。",
    "h2_2": "JR奈良駅・近鉄奈良駅からの東大寺・春日大社移動",
    "qa": "奈良公園・東大寺・春日大社へは近鉄奈良駅の方が徒歩圏内で近く、JR奈良駅からは奈良交通バスまたは徒歩約15〜20分です。夜間は周辺飲食店の閉店が早いため、夕食場所を事前に決めておくと安心です。",
    "hotels": [
      {
        "hotelNo": 1148,
        "hotelName": "奈良ホテル",
        "hotelMinCharge": 17800,
        "reviewAverage": 4.68,
        "reviewCount": 1761,
        "nearestStation": "近鉄奈良",
        "url": "https://hb.afl.rakuten.co.jp/hgc/54d2a438.4bc4abc2.54d2a439.aa1be583/?pc=https%3A%2F%2Fimg.travel.rakuten.co.jp%2Fimage%2Ftr%2Fapi%2Fkw%2FJBe8h%2F%3Ff_no%3D1148"
      },
      {
        "hotelNo": 198012,
        "hotelName": "ホテルリブマックス奈良駅前",
        "hotelMinCharge": 3400,
        "reviewAverage": 3.5,
        "reviewCount": 12,
        "nearestStation": "近鉄奈良",
        "url": "https://hb.afl.rakuten.co.jp/hgc/54d2a438.4bc4abc2.54d2a439.aa1be583/?pc=https%3A%2F%2Fimg.travel.rakuten.co.jp%2Fimage%2Ftr%2Fapi%2Fkw%2FJBe8h%2F%3Ff_no%3D198012"
      }
    ]
  },
  "niigata": {
    "h2_1": "月岡温泉 華鳳・ホテルオークラ新潟の最新比較",
    "intro": "新潟県では、エメラルドグリーンの硫黄泉と広大な庭園が魅力の「月岡温泉 白玉の湯 華鳳」と、信濃川萬代橋のたもとに建つ「ホテルオークラ新潟」が代表施設です。",
    "h2_2": "JR新潟駅からの月岡温泉シャトルバスと冬期対策",
    "qa": "月岡温泉へはJR白新線・羽越本線の豊栄駅からシャトルバスで約20分です。冬季は積雪があるため、新幹線の到着時刻に合わせた送迎・シャトルバスの利用をおすすめします。",
    "hotels": [
      {
        "hotelNo": 136986,
        "hotelName": "月岡温泉　白玉の湯華鳳　別邸越の里",
        "hotelMinCharge": 44000,
        "reviewAverage": 4.7,
        "reviewCount": 226,
        "nearestStation": "豊栄",
        "url": "https://hb.afl.rakuten.co.jp/hgc/54d2a438.4bc4abc2.54d2a439.aa1be583/?pc=https%3A%2F%2Fimg.travel.rakuten.co.jp%2Fimage%2Ftr%2Fapi%2Fkw%2FJBe8h%2F%3Ff_no%3D136986"
      },
      {
        "hotelNo": 32388,
        "hotelName": "月岡温泉　白玉の湯　華鳳",
        "hotelMinCharge": 23100,
        "reviewAverage": 4.76,
        "reviewCount": 1813,
        "nearestStation": "豊栄",
        "url": "https://hb.afl.rakuten.co.jp/hgc/54d2a438.4bc4abc2.54d2a439.aa1be583/?pc=https%3A%2F%2Fimg.travel.rakuten.co.jp%2Fimage%2Ftr%2Fapi%2Fkw%2FJBe8h%2F%3Ff_no%3D32388"
      },
      {
        "hotelNo": 29709,
        "hotelName": "月岡温泉　白玉の湯　泉慶",
        "hotelMinCharge": 17600,
        "reviewAverage": 4.75,
        "reviewCount": 1904,
        "nearestStation": "月岡（新潟）",
        "url": "https://hb.afl.rakuten.co.jp/hgc/54d2a438.4bc4abc2.54d2a439.aa1be583/?pc=https%3A%2F%2Fimg.travel.rakuten.co.jp%2Fimage%2Ftr%2Fapi%2Fkw%2FJBe8h%2F%3Ff_no%3D29709"
      },
      {
        "hotelNo": 965,
        "hotelName": "ホテルオークラ新潟",
        "hotelMinCharge": 4200,
        "reviewAverage": 4.17,
        "reviewCount": 4235,
        "nearestStation": "新潟",
        "url": "https://hb.afl.rakuten.co.jp/hgc/54d2a438.4bc4abc2.54d2a439.aa1be583/?pc=https%3A%2F%2Fimg.travel.rakuten.co.jp%2Fimage%2Ftr%2Fapi%2Fkw%2FJBe8h%2F%3Ff_no%3D965"
      }
    ]
  },
  "oita": {
    "h2_1": "別府 杉乃井ホテル・由布院温泉の最新料金比較",
    "intro": "おんせん県・大分では、棚湯やアクアガーデンでファミリーにも人気の「別府温泉 杉乃井ホテル」と、金鱗湖や由布岳を望む「由布院温泉」の宿が二大温泉地として圧倒的な人気を誇ります。",
    "h2_2": "JR別府駅・由布院駅からのシャトルバスと特急予約",
    "qa": "博多駅から由布院・別府へはJR特急「ゆふいんの森」や「ソニック」が便利です。特に「ゆふいんの森」は全席指定で人気が高いため早めの予約が必須です。杉乃井ホテルへは別府駅西口から無料シャトルバスが運行しています。",
    "hotels": [
      {
        "hotelNo": 5547,
        "hotelName": "別府温泉　杉乃井ホテル（オリックスホテルズ＆リゾーツ）",
        "hotelMinCharge": 22000,
        "reviewAverage": 4.63,
        "reviewCount": 13453,
        "nearestStation": "別府（大分）",
        "url": "https://hb.afl.rakuten.co.jp/hgc/54d2a438.4bc4abc2.54d2a439.aa1be583/?pc=https%3A%2F%2Fimg.travel.rakuten.co.jp%2Fimage%2Ftr%2Fapi%2Fkw%2FJBe8h%2F%3Ff_no%3D5547"
      },
      {
        "hotelNo": 20591,
        "hotelName": "由布院温泉　由布院ことぶき　花の庄",
        "hotelMinCharge": 13530,
        "reviewAverage": 3.68,
        "reviewCount": 467,
        "nearestStation": "湯布院",
        "url": "https://hb.afl.rakuten.co.jp/hgc/54d2a438.4bc4abc2.54d2a439.aa1be583/?pc=https%3A%2F%2Fimg.travel.rakuten.co.jp%2Fimage%2Ftr%2Fapi%2Fkw%2FJBe8h%2F%3Ff_no%3D20591"
      },
      {
        "hotelNo": 195540,
        "hotelName": "Ｒａｋｕｔｅｎ　ＳＴＡＹ　ＶＩＬＬＡ　由布院温泉",
        "hotelMinCharge": 10944,
        "reviewAverage": 4.53,
        "reviewCount": 230,
        "nearestStation": "由布院",
        "url": "https://hb.afl.rakuten.co.jp/hgc/54d2a438.4bc4abc2.54d2a439.aa1be583/?pc=https%3A%2F%2Fimg.travel.rakuten.co.jp%2Fimage%2Ftr%2Fapi%2Fkw%2FJBe8h%2F%3Ff_no%3D195540"
      },
      {
        "hotelNo": 75289,
        "hotelName": "由布院温泉　東匠庵",
        "hotelMinCharge": 19360,
        "reviewAverage": 4.43,
        "reviewCount": 819,
        "nearestStation": "由布院",
        "url": "https://hb.afl.rakuten.co.jp/hgc/54d2a438.4bc4abc2.54d2a439.aa1be583/?pc=https%3A%2F%2Fimg.travel.rakuten.co.jp%2Fimage%2Ftr%2Fapi%2Fkw%2FJBe8h%2F%3Ff_no%3D75289"
      }
    ]
  },
  "okayama": {
    "h2_1": "倉敷アイビースクエア・湯郷温泉の最新料金比較",
    "intro": "岡山県では、倉敷美観地区の歴史的建造物を再生した「倉敷アイビースクエア」と、美作三湯のひとつ「湯郷温泉」の宿が、街歩きと温泉旅の代表的な拠点です。",
    "h2_2": "JR岡山駅・倉敷駅からの美観地区・湯郷温泉移動",
    "qa": "倉敷美観地区へはJR倉敷駅南口から徒歩約15分です。湯郷温泉へ車なしで向かう場合はJR岡山駅から宇野バスで約90分、またはJR林野駅からバス・タクシーを利用します。",
    "hotels": [
      {
        "hotelNo": 8957,
        "hotelName": "倉敷アイビースクエア",
        "hotelMinCharge": 5600,
        "reviewAverage": 4.56,
        "reviewCount": 2804,
        "nearestStation": "倉敷",
        "url": "https://hb.afl.rakuten.co.jp/hgc/54d2a438.4bc4abc2.54d2a439.aa1be583/?pc=https%3A%2F%2Fimg.travel.rakuten.co.jp%2Fimage%2Ftr%2Fapi%2Fkw%2FJBe8h%2F%3Ff_no%3D8957"
      },
      {
        "hotelNo": 50788,
        "hotelName": "吉井旅館",
        "hotelMinCharge": 15950,
        "reviewAverage": 4.5,
        "reviewCount": 49,
        "nearestStation": "倉敷",
        "url": "https://hb.afl.rakuten.co.jp/hgc/54d2a438.4bc4abc2.54d2a439.aa1be583/?pc=https%3A%2F%2Fimg.travel.rakuten.co.jp%2Fimage%2Ftr%2Fapi%2Fkw%2FJBe8h%2F%3Ff_no%3D50788"
      },
      {
        "hotelNo": 145007,
        "hotelName": "あぶと倉敷館",
        "hotelMinCharge": 11500,
        "reviewAverage": 4.67,
        "reviewCount": 55,
        "nearestStation": "倉敷",
        "url": "https://hb.afl.rakuten.co.jp/hgc/54d2a438.4bc4abc2.54d2a439.aa1be583/?pc=https%3A%2F%2Fimg.travel.rakuten.co.jp%2Fimage%2Ftr%2Fapi%2Fkw%2FJBe8h%2F%3Ff_no%3D145007"
      },
      {
        "hotelNo": 10949,
        "hotelName": "湯郷温泉　やさしさの宿　竹亭",
        "hotelMinCharge": 7150,
        "reviewAverage": 4.29,
        "reviewCount": 2022,
        "nearestStation": "岡山",
        "url": "https://hb.afl.rakuten.co.jp/hgc/54d2a438.4bc4abc2.54d2a439.aa1be583/?pc=https%3A%2F%2Fimg.travel.rakuten.co.jp%2Fimage%2Ftr%2Fapi%2Fkw%2FJBe8h%2F%3Ff_no%3D10949"
      },
      {
        "hotelNo": 67099,
        "hotelName": "湯郷温泉　ホテル湯の杜（旧：ホテル湯の杜美春閣）",
        "hotelMinCharge": 13500,
        "reviewAverage": 4.62,
        "reviewCount": 1424,
        "nearestStation": "林野",
        "url": "https://hb.afl.rakuten.co.jp/hgc/54d2a438.4bc4abc2.54d2a439.aa1be583/?pc=https%3A%2F%2Fimg.travel.rakuten.co.jp%2Fimage%2Ftr%2Fapi%2Fkw%2FJBe8h%2F%3Ff_no%3D67099"
      },
      {
        "hotelNo": 16611,
        "hotelName": "湯郷温泉　和モダンな宿　かつらぎ",
        "hotelMinCharge": 3500,
        "reviewAverage": 3.81,
        "reviewCount": 1101,
        "nearestStation": "林野",
        "url": "https://hb.afl.rakuten.co.jp/hgc/54d2a438.4bc4abc2.54d2a439.aa1be583/?pc=https%3A%2F%2Fimg.travel.rakuten.co.jp%2Fimage%2Ftr%2Fapi%2Fkw%2FJBe8h%2F%3Ff_no%3D16611"
      }
    ]
  },
  "okinawa": {
    "h2_1": "ハレクラニ沖縄・オリエンタルホテル沖縄の比較",
    "intro": "沖縄県恩納村・名護エリアでは、全室オーシャンビューの最高級リゾート「ハレクラニ沖縄」と、やんばるの森と東シナ海を望む「オリエンタルホテル 沖縄リゾート＆スパ」が注目されています。",
    "h2_2": "那覇空港からのリムジンバス移動とレンタカー対策",
    "qa": "恩納村・名護エリアへは那覇空港から沖縄自動車道経由で約70〜90分かかります。レンタカーが混雑する時期は、那覇空港から主要リゾートホテルへ直行する空港リムジンバスを事前予約しておくと快適に移動できます。",
    "hotels": [
      {
        "hotelNo": 172611,
        "hotelName": "ハレクラニ沖縄",
        "hotelMinCharge": 29095,
        "reviewAverage": 4.84,
        "reviewCount": 802,
        "nearestStation": "那覇空港",
        "url": "https://hb.afl.rakuten.co.jp/hgc/54d2a438.4bc4abc2.54d2a439.aa1be583/?pc=https%3A%2F%2Fimg.travel.rakuten.co.jp%2Fimage%2Ftr%2Fapi%2Fkw%2FJBe8h%2F%3Ff_no%3D172611"
      },
      {
        "hotelNo": 182630,
        "hotelName": "オリエンタルホテル　沖縄リゾート＆スパ",
        "hotelMinCharge": 9246,
        "reviewAverage": 4.51,
        "reviewCount": 951,
        "nearestStation": "那覇空港",
        "url": "https://hb.afl.rakuten.co.jp/hgc/54d2a438.4bc4abc2.54d2a439.aa1be583/?pc=https%3A%2F%2Fimg.travel.rakuten.co.jp%2Fimage%2Ftr%2Fapi%2Fkw%2FJBe8h%2F%3Ff_no%3D182630"
      }
    ]
  },
  "osaka": {
    "h2_1": "帝国ホテル大阪・リーガロイヤルホテル大阪の比較",
    "intro": "大阪府のラグジュアリーステイでは、大川沿いの桜ノ宮エリアに建つ「帝国ホテル 大阪」と、中之島エリアで伝統を誇る「リーガロイヤルホテル大阪」が代表格です。USJや梅田・難波へのアクセス拠点として料金・評価を比較しました。",
    "h2_2": "新大阪駅・梅田駅からのシャトルバスと市内移動",
    "qa": "帝国ホテル大阪へはJR大阪駅（桜橋口）から、リーガロイヤルホテル大阪へはJR大阪駅・京阪中之島駅からそれぞれ無料シャトルバスが運行しています。大きな荷物があっても乗り換えなしでホテル玄関まで移動できます。",
    "hotels": [
      {
        "hotelNo": 28654,
        "hotelName": "帝国ホテル大阪",
        "hotelMinCharge": 16900,
        "reviewAverage": 4.68,
        "reviewCount": 1354,
        "nearestStation": "桜ノ宮",
        "url": "https://hb.afl.rakuten.co.jp/hgc/54d2a438.4bc4abc2.54d2a439.aa1be583/?pc=https%3A%2F%2Fimg.travel.rakuten.co.jp%2Fimage%2Ftr%2Fapi%2Fkw%2FJBe8h%2F%3Ff_no%3D28654"
      },
      {
        "hotelNo": 16032,
        "hotelName": "大阪帝国ホテル",
        "hotelMinCharge": 4100,
        "reviewAverage": 4.25,
        "reviewCount": 2173,
        "nearestStation": "なんば",
        "url": "https://hb.afl.rakuten.co.jp/hgc/54d2a438.4bc4abc2.54d2a439.aa1be583/?pc=https%3A%2F%2Fimg.travel.rakuten.co.jp%2Fimage%2Ftr%2Fapi%2Fkw%2FJBe8h%2F%3Ff_no%3D16032"
      },
      {
        "hotelNo": 103,
        "hotelName": "リーガロイヤルホテル大阪　ヴィニェット　コレクション　ｂｙ　ＩＨＧ",
        "hotelMinCharge": 7900,
        "reviewAverage": 4.42,
        "reviewCount": 14185,
        "nearestStation": "大阪",
        "url": "https://hb.afl.rakuten.co.jp/hgc/54d2a438.4bc4abc2.54d2a439.aa1be583/?pc=https%3A%2F%2Fimg.travel.rakuten.co.jp%2Fimage%2Ftr%2Fapi%2Fkw%2FJBe8h%2F%3Ff_no%3D103"
      }
    ]
  },
  "saga": {
    "h2_1": "嬉野温泉 大正屋・武雄温泉の最新料金比較",
    "intro": "佐賀県が誇る二大美肌の湯では、日本三大美肌の湯として知られる「嬉野温泉 大正屋」と、1300年の歴史と楼門がシンボルの「武雄温泉」が人気です。西九州新幹線開業によりアクセスも向上しています。",
    "h2_2": "西九州新幹線 嬉野温泉駅・武雄温泉駅からの移動",
    "qa": "博多駅から特急リレーかもめ＋西九州新幹線を利用すれば武雄温泉駅・嬉野温泉駅まで約50〜60分で到着します。嬉野温泉の宿では駅からの送迎を行っている施設が多いため、乗車前に到着時刻を伝えておくとスムーズです。",
    "hotels": [
      {
        "hotelNo": 19923,
        "hotelName": "嬉野温泉　大正屋",
        "hotelMinCharge": 15125,
        "reviewAverage": 4.46,
        "reviewCount": 1309,
        "nearestStation": "武雄温泉",
        "url": "https://hb.afl.rakuten.co.jp/hgc/54d2a438.4bc4abc2.54d2a439.aa1be583/?pc=https%3A%2F%2Fimg.travel.rakuten.co.jp%2Fimage%2Ftr%2Fapi%2Fkw%2FJBe8h%2F%3Ff_no%3D19923"
      },
      {
        "hotelNo": 40293,
        "hotelName": "嬉野温泉　大正屋　椎葉山荘",
        "hotelMinCharge": 14850,
        "reviewAverage": 4.5,
        "reviewCount": 566,
        "nearestStation": "武雄温泉",
        "url": "https://hb.afl.rakuten.co.jp/hgc/54d2a438.4bc4abc2.54d2a439.aa1be583/?pc=https%3A%2F%2Fimg.travel.rakuten.co.jp%2Fimage%2Ftr%2Fapi%2Fkw%2FJBe8h%2F%3Ff_no%3D40293"
      },
      {
        "hotelNo": 5552,
        "hotelName": "武雄温泉　大正浪漫の宿　京都屋",
        "hotelMinCharge": 6080,
        "reviewAverage": 4.35,
        "reviewCount": 558,
        "nearestStation": "武雄温泉",
        "url": "https://hb.afl.rakuten.co.jp/hgc/54d2a438.4bc4abc2.54d2a439.aa1be583/?pc=https%3A%2F%2Fimg.travel.rakuten.co.jp%2Fimage%2Ftr%2Fapi%2Fkw%2FJBe8h%2F%3Ff_no%3D5552"
      },
      {
        "hotelNo": 9074,
        "hotelName": "セントラルホテル武雄温泉駅前",
        "hotelMinCharge": 5050,
        "reviewAverage": 4.15,
        "reviewCount": 2730,
        "nearestStation": "武雄温泉",
        "url": "https://hb.afl.rakuten.co.jp/hgc/54d2a438.4bc4abc2.54d2a439.aa1be583/?pc=https%3A%2F%2Fimg.travel.rakuten.co.jp%2Fimage%2Ftr%2Fapi%2Fkw%2FJBe8h%2F%3Ff_no%3D9074"
      },
      {
        "hotelNo": 19713,
        "hotelName": "武雄温泉　ホテル春慶屋",
        "hotelMinCharge": 10450,
        "reviewAverage": 4.55,
        "reviewCount": 427,
        "nearestStation": "武雄温泉",
        "url": "https://hb.afl.rakuten.co.jp/hgc/54d2a438.4bc4abc2.54d2a439.aa1be583/?pc=https%3A%2F%2Fimg.travel.rakuten.co.jp%2Fimage%2Ftr%2Fapi%2Fkw%2FJBe8h%2F%3Ff_no%3D19713"
      }
    ]
  },
  "saitama": {
    "h2_1": "秩父温泉・パレスホテル大宮の最新料金比較",
    "intro": "埼玉県では、荒川沿いの温泉や三峯神社参拝の拠点となる「秩父温泉エリア」と、新幹線・JR各線が乗り入れる「大宮エリア（パレスホテル大宮）」で目的に応じた宿泊先を選べます。",
    "h2_2": "西武秩父駅・JR大宮駅からの日帰り・宿泊判断",
    "qa": "池袋駅から西武鉄道の特急ラビューを使えば西武秩父駅まで最短約77分です。長瀞ライン下りや三峯神社（西武秩父駅からバス約75分）を両方巡る場合は、秩父市内の温泉宿に1泊するとゆとりある行程が組めます。",
    "hotels": [
      {
        "hotelNo": 9706,
        "hotelName": "秩父温泉郷　囲炉裏の宿　小鹿荘",
        "hotelMinCharge": 13900,
        "reviewAverage": 4.57,
        "reviewCount": 525,
        "nearestStation": "西武秩父",
        "url": "https://hb.afl.rakuten.co.jp/hgc/54d2a438.4bc4abc2.54d2a439.aa1be583/?pc=https%3A%2F%2Fimg.travel.rakuten.co.jp%2Fimage%2Ftr%2Fapi%2Fkw%2FJBe8h%2F%3Ff_no%3D9706"
      },
      {
        "hotelNo": 56841,
        "hotelName": "秩父湯元　武甲温泉　武甲の湯　別館",
        "hotelMinCharge": 4980,
        "reviewAverage": 3.19,
        "reviewCount": 335,
        "nearestStation": "横瀬",
        "url": "https://hb.afl.rakuten.co.jp/hgc/54d2a438.4bc4abc2.54d2a439.aa1be583/?pc=https%3A%2F%2Fimg.travel.rakuten.co.jp%2Fimage%2Ftr%2Fapi%2Fkw%2FJBe8h%2F%3Ff_no%3D56841"
      },
      {
        "hotelNo": 187585,
        "hotelName": "天然温泉「旅人の湯」ホテルルートインＧｒａｎｄ秩父",
        "hotelMinCharge": 8900,
        "reviewAverage": 4.54,
        "reviewCount": 678,
        "nearestStation": "秩父",
        "url": "https://hb.afl.rakuten.co.jp/hgc/54d2a438.4bc4abc2.54d2a439.aa1be583/?pc=https%3A%2F%2Fimg.travel.rakuten.co.jp%2Fimage%2Ftr%2Fapi%2Fkw%2FJBe8h%2F%3Ff_no%3D187585"
      },
      {
        "hotelNo": 13564,
        "hotelName": "パレスホテル大宮",
        "hotelMinCharge": 6320,
        "reviewAverage": 4.25,
        "reviewCount": 3163,
        "nearestStation": "大宮（埼玉）",
        "url": "https://hb.afl.rakuten.co.jp/hgc/54d2a438.4bc4abc2.54d2a439.aa1be583/?pc=https%3A%2F%2Fimg.travel.rakuten.co.jp%2Fimage%2Ftr%2Fapi%2Fkw%2FJBe8h%2F%3Ff_no%3D13564"
      }
    ]
  },
  "shimane": {
    "h2_1": "玉造温泉 佳翠苑皆美・松江しんじ湖温泉の比較",
    "intro": "島根県では、美肌の湯として全国的に有名な「玉造温泉 佳翠苑 皆美」と、宍道湖の夕日を望む「松江しんじ湖温泉」が代表格です。出雲大社や松江城観光の拠点として最新実測データを比較しました。",
    "h2_2": "JR松江駅・玉造温泉駅からの出雲大社アクセス",
    "qa": "松江しんじ湖温泉駅からは一畑電車（ばたでん）に乗って宍道湖沿いを走り、出雲大社前駅へ直通・乗り換えで向かえます。玉造温泉へはJR玉造温泉駅から宿の送迎またはタクシーで約10分です。",
    "hotels": [
      {
        "hotelNo": 7798,
        "hotelName": "玉造温泉　佳翠苑　皆美",
        "hotelMinCharge": 20900,
        "reviewAverage": 4.67,
        "reviewCount": 1561,
        "nearestStation": "玉造温泉",
        "url": "https://hb.afl.rakuten.co.jp/hgc/54d2a438.4bc4abc2.54d2a439.aa1be583/?pc=https%3A%2F%2Fimg.travel.rakuten.co.jp%2Fimage%2Ftr%2Fapi%2Fkw%2FJBe8h%2F%3Ff_no%3D7798"
      },
      {
        "hotelNo": 163067,
        "hotelName": "温泉ゲストハウス翠鳩の巣",
        "hotelMinCharge": 3850,
        "reviewAverage": 4.46,
        "reviewCount": 317,
        "nearestStation": "玉造温泉",
        "url": "https://hb.afl.rakuten.co.jp/hgc/54d2a438.4bc4abc2.54d2a439.aa1be583/?pc=https%3A%2F%2Fimg.travel.rakuten.co.jp%2Fimage%2Ftr%2Fapi%2Fkw%2FJBe8h%2F%3Ff_no%3D163067"
      },
      {
        "hotelNo": 5005,
        "hotelName": "松江しんじ湖温泉　ニューアーバンホテル本館・別館",
        "hotelMinCharge": 4000,
        "reviewAverage": 4.25,
        "reviewCount": 4666,
        "nearestStation": "松江",
        "url": "https://hb.afl.rakuten.co.jp/hgc/54d2a438.4bc4abc2.54d2a439.aa1be583/?pc=https%3A%2F%2Fimg.travel.rakuten.co.jp%2Fimage%2Ftr%2Fapi%2Fkw%2FJBe8h%2F%3Ff_no%3D5005"
      },
      {
        "hotelNo": 38817,
        "hotelName": "松江しんじ湖温泉　大橋館",
        "hotelMinCharge": 6600,
        "reviewAverage": 4.6,
        "reviewCount": 657,
        "nearestStation": "松江",
        "url": "https://hb.afl.rakuten.co.jp/hgc/54d2a438.4bc4abc2.54d2a439.aa1be583/?pc=https%3A%2F%2Fimg.travel.rakuten.co.jp%2Fimage%2Ftr%2Fapi%2Fkw%2FJBe8h%2F%3Ff_no%3D38817"
      },
      {
        "hotelNo": 28281,
        "hotelName": "松江しんじ湖温泉　松平閣",
        "hotelMinCharge": 15730,
        "reviewAverage": 4.48,
        "reviewCount": 529,
        "nearestStation": "松江",
        "url": "https://hb.afl.rakuten.co.jp/hgc/54d2a438.4bc4abc2.54d2a439.aa1be583/?pc=https%3A%2F%2Fimg.travel.rakuten.co.jp%2Fimage%2Ftr%2Fapi%2Fkw%2FJBe8h%2F%3Ff_no%3D28281"
      }
    ]
  },
  "shizuoka": {
    "h2_1": "熱海温泉・修善寺温泉の代表宿と最新料金比較",
    "intro": "静岡県伊豆エリアでは、新幹線で東京から約45分の「熱海温泉」と、竹林の小径や桂川の風情が魅力の「修善寺温泉」が定番です。海沿いのリゾート感と静かな温泉街の違いを比較しました。",
    "h2_2": "JR熱海駅・修善寺駅からの車なしアクセスと坂道注意",
    "qa": "熱海市内は海から山側に向かって急な坂道が多いため、徒歩移動の場合は熱海駅からの送迎バスや路線バスを積極的に利用しましょう。修善寺温泉へはJR三島駅から伊豆箱根鉄道駿豆線で約35分、修善寺駅からバスで約8分です。",
    "hotels": [
      {
        "hotelNo": 15680,
        "hotelName": "熱海温泉　ホテル　サンミ倶楽部",
        "hotelMinCharge": 6352,
        "reviewAverage": 3.93,
        "reviewCount": 1031,
        "nearestStation": "熱海",
        "url": "https://hb.afl.rakuten.co.jp/hgc/54d2a438.4bc4abc2.54d2a439.aa1be583/?pc=https%3A%2F%2Fimg.travel.rakuten.co.jp%2Fimage%2Ftr%2Fapi%2Fkw%2FJBe8h%2F%3Ff_no%3D15680"
      },
      {
        "hotelNo": 109030,
        "hotelName": "伊豆・修善寺温泉　ホテル滝亭",
        "hotelMinCharge": 4850,
        "reviewAverage": 3.66,
        "reviewCount": 511,
        "nearestStation": "修善寺",
        "url": "https://hb.afl.rakuten.co.jp/hgc/54d2a438.4bc4abc2.54d2a439.aa1be583/?pc=https%3A%2F%2Fimg.travel.rakuten.co.jp%2Fimage%2Ftr%2Fapi%2Fkw%2FJBe8h%2F%3Ff_no%3D109030"
      },
      {
        "hotelNo": 130639,
        "hotelName": "修善寺温泉　五葉館",
        "hotelMinCharge": 20740,
        "reviewAverage": 4.52,
        "reviewCount": 130,
        "nearestStation": "修善寺",
        "url": "https://hb.afl.rakuten.co.jp/hgc/54d2a438.4bc4abc2.54d2a439.aa1be583/?pc=https%3A%2F%2Fimg.travel.rakuten.co.jp%2Fimage%2Ftr%2Fapi%2Fkw%2FJBe8h%2F%3Ff_no%3D130639"
      },
      {
        "hotelNo": 29806,
        "hotelName": "修善寺温泉　瑞の里　〇久（まるきゅう）旅館",
        "hotelMinCharge": 20350,
        "reviewAverage": 4.44,
        "reviewCount": 684,
        "nearestStation": "修善寺",
        "url": "https://hb.afl.rakuten.co.jp/hgc/54d2a438.4bc4abc2.54d2a439.aa1be583/?pc=https%3A%2F%2Fimg.travel.rakuten.co.jp%2Fimage%2Ftr%2Fapi%2Fkw%2FJBe8h%2F%3Ff_no%3D29806"
      }
    ]
  },
  "tokushima": {
    "h2_1": "大歩危温泉・祖谷温泉の秘境宿と最新料金比較",
    "intro": "徳島県の秘境・祖谷渓（いやけい）と大歩危峡では、吉野川の渓谷美を望む「大歩危温泉」や、ケーブルカーで谷底の源泉へ降りる「祖谷温泉」が全国から温泉ファンを惹きつけています。",
    "h2_2": "JR大歩危駅からの路線バス・送迎と山道対策",
    "qa": "大歩危・祖谷エリアは山間部の狭隘な道が多いため、運転に不安がある場合はJR土讃線の特急「南風」で大歩危駅へ入り、宿の無料送迎（要事前予約）や四国交通の路線バスを利用してかずら橋・祖谷渓を巡るのが安全です。",
    "hotels": [
      {
        "hotelNo": 54677,
        "hotelName": "大歩危温泉　サンリバー大歩危",
        "hotelMinCharge": 5500,
        "reviewAverage": 4.13,
        "reviewCount": 1278,
        "nearestStation": "大歩危",
        "url": "https://hb.afl.rakuten.co.jp/hgc/54d2a438.4bc4abc2.54d2a439.aa1be583/?pc=https%3A%2F%2Fimg.travel.rakuten.co.jp%2Fimage%2Ftr%2Fapi%2Fkw%2FJBe8h%2F%3Ff_no%3D54677"
      },
      {
        "hotelNo": 53066,
        "hotelName": "峡谷の湯宿　大歩危峡まんなか",
        "hotelMinCharge": 7500,
        "reviewAverage": 4.6,
        "reviewCount": 1957,
        "nearestStation": "大歩危",
        "url": "https://hb.afl.rakuten.co.jp/hgc/54d2a438.4bc4abc2.54d2a439.aa1be583/?pc=https%3A%2F%2Fimg.travel.rakuten.co.jp%2Fimage%2Ftr%2Fapi%2Fkw%2FJBe8h%2F%3Ff_no%3D53066"
      },
      {
        "hotelNo": 182768,
        "hotelName": "スーパーホテル徳島・小松島天然温泉",
        "hotelMinCharge": 3550,
        "reviewAverage": 4.29,
        "reviewCount": 454,
        "nearestStation": "南小松島",
        "url": "https://hb.afl.rakuten.co.jp/hgc/54d2a438.4bc4abc2.54d2a439.aa1be583/?pc=https%3A%2F%2Fimg.travel.rakuten.co.jp%2Fimage%2Ftr%2Fapi%2Fkw%2FJBe8h%2F%3Ff_no%3D182768"
      },
      {
        "hotelNo": 13663,
        "hotelName": "和の宿　ホテル祖谷温泉",
        "hotelMinCharge": 20900,
        "reviewAverage": 4.67,
        "reviewCount": 572,
        "nearestStation": "阿波池田",
        "url": "https://hb.afl.rakuten.co.jp/hgc/54d2a438.4bc4abc2.54d2a439.aa1be583/?pc=https%3A%2F%2Fimg.travel.rakuten.co.jp%2Fimage%2Ftr%2Fapi%2Fkw%2FJBe8h%2F%3Ff_no%3D13663"
      },
      {
        "hotelNo": 20228,
        "hotelName": "新祖谷温泉　ホテルかずら橋",
        "hotelMinCharge": 19250,
        "reviewAverage": 4.69,
        "reviewCount": 1006,
        "nearestStation": "大歩危",
        "url": "https://hb.afl.rakuten.co.jp/hgc/54d2a438.4bc4abc2.54d2a439.aa1be583/?pc=https%3A%2F%2Fimg.travel.rakuten.co.jp%2Fimage%2Ftr%2Fapi%2Fkw%2FJBe8h%2F%3Ff_no%3D20228"
      },
      {
        "hotelNo": 52860,
        "hotelName": "祖谷渓温泉　ホテル秘境の湯",
        "hotelMinCharge": 6600,
        "reviewAverage": 4.11,
        "reviewCount": 574,
        "nearestStation": "大歩危",
        "url": "https://hb.afl.rakuten.co.jp/hgc/54d2a438.4bc4abc2.54d2a439.aa1be583/?pc=https%3A%2F%2Fimg.travel.rakuten.co.jp%2Fimage%2Ftr%2Fapi%2Fkw%2FJBe8h%2F%3Ff_no%3D52860"
      }
    ]
  },
  "tokyo": {
    "h2_1": "帝国ホテル東京・ホテル椿山荘東京の最新比較",
    "intro": "東京都心のラグジュアリーホテルでは、日比谷公園を望む日本の迎賓館「帝国ホテル 東京」と、広大な日本庭園と雲海演出で知られる「ホテル椿山荘東京」が伝統と格式を誇ります。",
    "h2_2": "東京駅・羽田空港からの都内移動と荷物預け",
    "qa": "都内観光ではJR山手線・東京メトロ各線が網羅されていますが、チェックイン前後に身軽に動くため駅ロッカーの空き待ちを避けたい場合は、ホテルのベルデスクでの荷物預かりサービスを活用するのが確実です。",
    "hotels": [
      {
        "hotelNo": 28576,
        "hotelName": "帝国ホテル東京",
        "hotelMinCharge": 30643,
        "reviewAverage": 4.71,
        "reviewCount": 2916,
        "nearestStation": "有楽町",
        "url": "https://hb.afl.rakuten.co.jp/hgc/54d2a438.4bc4abc2.54d2a439.aa1be583/?pc=https%3A%2F%2Fimg.travel.rakuten.co.jp%2Fimage%2Ftr%2Fapi%2Fkw%2FJBe8h%2F%3Ff_no%3D28576"
      },
      {
        "hotelNo": 28448,
        "hotelName": "ホテル椿山荘東京",
        "hotelMinCharge": 21379,
        "reviewAverage": 4.75,
        "reviewCount": 1371,
        "nearestStation": "江戸川橋",
        "url": "https://hb.afl.rakuten.co.jp/hgc/54d2a438.4bc4abc2.54d2a439.aa1be583/?pc=https%3A%2F%2Fimg.travel.rakuten.co.jp%2Fimage%2Ftr%2Fapi%2Fkw%2FJBe8h%2F%3Ff_no%3D28448"
      }
    ]
  },
  "toyama": {
    "h2_1": "宇奈月温泉 延楽・ANAクラウンプラザ富山の比較",
    "intro": "富山県では、黒部峡谷の玄関口で全室渓谷美を望む「宇奈月温泉 延楽」と、富山城址公園の目の前に建つ「ANAクラウンプラザホテル富山」が温泉と市街地それぞれの代表拠点です。",
    "h2_2": "北陸新幹線 富山駅・黒部宇奈月温泉駅からの移動",
    "qa": "黒部峡谷トロッコ電車を利用する場合は、北陸新幹線「黒部宇奈月温泉駅」で富山地方鉄道（新黒部駅）に乗り換えて宇奈月温泉駅へ向かいます。冬季はトロッコ電車が運休となるため、温泉と富山の寒ブリグルメを中心に計画しましょう。",
    "hotels": [
      {
        "hotelNo": 10719,
        "hotelName": "宇奈月温泉　延楽",
        "hotelMinCharge": 34100,
        "reviewAverage": 4.53,
        "reviewCount": 577,
        "nearestStation": "宇奈月温泉",
        "url": "https://hb.afl.rakuten.co.jp/hgc/54d2a438.4bc4abc2.54d2a439.aa1be583/?pc=https%3A%2F%2Fimg.travel.rakuten.co.jp%2Fimage%2Ftr%2Fapi%2Fkw%2FJBe8h%2F%3Ff_no%3D10719"
      },
      {
        "hotelNo": 5293,
        "hotelName": "ＡＮＡクラウンプラザホテル富山　ｂｙ　ＩＨＧ",
        "hotelMinCharge": 5417,
        "reviewAverage": 4.37,
        "reviewCount": 2354,
        "nearestStation": "富山",
        "url": "https://hb.afl.rakuten.co.jp/hgc/54d2a438.4bc4abc2.54d2a439.aa1be583/?pc=https%3A%2F%2Fimg.travel.rakuten.co.jp%2Fimage%2Ftr%2Fapi%2Fkw%2FJBe8h%2F%3Ff_no%3D5293"
      }
    ]
  },
  "yamagata": {
    "h2_1": "銀山温泉・蔵王温泉の最新料金・口コミ比較",
    "intro": "山形県の冬の風物詩として圧倒的人気を誇る「銀山温泉」の大正ロマン木造旅館群と、強酸性の硫黄泉・樹氷で知られる「蔵王温泉」の最新データを比較しました。",
    "h2_2": "JR大石田駅・山形駅からの冬期雪道と予約時期",
    "qa": "銀山温泉は客室数が少ないため数ヶ月前から満室になりやすく、JR大石田駅からの路線バス・送迎も事前確認が必須です。蔵王温泉へはJR山形駅から山交バスで約40分でアクセスでき、雪道運転のリスクを避けられます。",
    "hotels": [
      {
        "hotelNo": 137447,
        "hotelName": "銀山温泉　伝統の宿　古山閣",
        "hotelMinCharge": 23100,
        "reviewAverage": 4.54,
        "reviewCount": 330,
        "nearestStation": "大石田",
        "url": "https://hb.afl.rakuten.co.jp/hgc/54d2a438.4bc4abc2.54d2a439.aa1be583/?pc=https%3A%2F%2Fimg.travel.rakuten.co.jp%2Fimage%2Ftr%2Fapi%2Fkw%2FJBe8h%2F%3Ff_no%3D137447"
      },
      {
        "hotelNo": 111235,
        "hotelName": "銀山温泉　古勢起屋別館",
        "hotelMinCharge": 26180,
        "reviewAverage": 4.25,
        "reviewCount": 315,
        "nearestStation": "大石田",
        "url": "https://hb.afl.rakuten.co.jp/hgc/54d2a438.4bc4abc2.54d2a439.aa1be583/?pc=https%3A%2F%2Fimg.travel.rakuten.co.jp%2Fimage%2Ftr%2Fapi%2Fkw%2FJBe8h%2F%3Ff_no%3D111235"
      },
      {
        "hotelNo": 135388,
        "hotelName": "銀山温泉　滝と蕎麦の宿　瀧見舘",
        "hotelMinCharge": null,
        "reviewAverage": 4.67,
        "reviewCount": 116,
        "nearestStation": "大石田",
        "url": "https://hb.afl.rakuten.co.jp/hgc/54d2a438.4bc4abc2.54d2a439.aa1be583/?pc=https%3A%2F%2Fimg.travel.rakuten.co.jp%2Fimage%2Ftr%2Fapi%2Fkw%2FJBe8h%2F%3Ff_no%3D135388"
      },
      {
        "hotelNo": 40164,
        "hotelName": "蔵王温泉　ＫＫＲ蔵王　白銀荘（国家公務員共済組合連合会蔵王保養所）",
        "hotelMinCharge": 5350,
        "reviewAverage": 4.02,
        "reviewCount": 111,
        "nearestStation": "山形",
        "url": "https://hb.afl.rakuten.co.jp/hgc/54d2a438.4bc4abc2.54d2a439.aa1be583/?pc=https%3A%2F%2Fimg.travel.rakuten.co.jp%2Fimage%2Ftr%2Fapi%2Fkw%2FJBe8h%2F%3Ff_no%3D40164"
      },
      {
        "hotelNo": 12587,
        "hotelName": "蔵王温泉　蔵王・和歌（うた）の宿　わかまつや",
        "hotelMinCharge": 17050,
        "reviewAverage": 4.76,
        "reviewCount": 840,
        "nearestStation": "山形",
        "url": "https://hb.afl.rakuten.co.jp/hgc/54d2a438.4bc4abc2.54d2a439.aa1be583/?pc=https%3A%2F%2Fimg.travel.rakuten.co.jp%2Fimage%2Ftr%2Fapi%2Fkw%2FJBe8h%2F%3Ff_no%3D12587"
      },
      {
        "hotelNo": 8084,
        "hotelName": "蔵王温泉　最上高湯　善七乃湯（旧：蔵王温泉　大平ホテル）",
        "hotelMinCharge": 15500,
        "reviewAverage": 4.48,
        "reviewCount": 702,
        "nearestStation": "山形",
        "url": "https://hb.afl.rakuten.co.jp/hgc/54d2a438.4bc4abc2.54d2a439.aa1be583/?pc=https%3A%2F%2Fimg.travel.rakuten.co.jp%2Fimage%2Ftr%2Fapi%2Fkw%2FJBe8h%2F%3Ff_no%3D8084"
      }
    ]
  },
  "yamanashi": {
    "h2_1": "河口湖温泉・石和温泉の代表宿と最新料金比較",
    "intro": "山梨県では、富士山を正面に望む富士五湖エリアの「河口湖温泉」と、甲府盆地でワインやフルーツ狩りの拠点となる「石和温泉」が二大温泉地として人気です。",
    "h2_2": "新宿からの富士回遊・特急あずさ利用の注意点",
    "qa": "新宿駅から河口湖駅へ直通するJR特急「富士回遊」は全席指定で本数も限られるため、週末は早期に満席になります。高速バス（バスタ新宿発）も併用して予約を検討するとスムーズです。",
    "hotels": [
      {
        "hotelNo": 7298,
        "hotelName": "河口湖温泉　富士レークホテル",
        "hotelMinCharge": 17600,
        "reviewAverage": 4.56,
        "reviewCount": 1360,
        "nearestStation": "河口湖",
        "url": "https://hb.afl.rakuten.co.jp/hgc/54d2a438.4bc4abc2.54d2a439.aa1be583/?pc=https%3A%2F%2Fimg.travel.rakuten.co.jp%2Fimage%2Ftr%2Fapi%2Fkw%2FJBe8h%2F%3Ff_no%3D7298"
      },
      {
        "hotelNo": 41095,
        "hotelName": "富士河口湖温泉　河口湖パークホテル",
        "hotelMinCharge": 8000,
        "reviewAverage": 4.36,
        "reviewCount": 282,
        "nearestStation": "河口湖",
        "url": "https://hb.afl.rakuten.co.jp/hgc/54d2a438.4bc4abc2.54d2a439.aa1be583/?pc=https%3A%2F%2Fimg.travel.rakuten.co.jp%2Fimage%2Ftr%2Fapi%2Fkw%2FJBe8h%2F%3Ff_no%3D41095"
      },
      {
        "hotelNo": 16268,
        "hotelName": "富士河口湖温泉　湖風の宿　あさふじ",
        "hotelMinCharge": null,
        "reviewAverage": 5,
        "reviewCount": 448,
        "nearestStation": "河口湖",
        "url": "https://hb.afl.rakuten.co.jp/hgc/54d2a438.4bc4abc2.54d2a439.aa1be583/?pc=https%3A%2F%2Fimg.travel.rakuten.co.jp%2Fimage%2Ftr%2Fapi%2Fkw%2FJBe8h%2F%3Ff_no%3D16268"
      },
      {
        "hotelNo": 72719,
        "hotelName": "石和温泉　ホテル平安",
        "hotelMinCharge": 6600,
        "reviewAverage": 3.55,
        "reviewCount": 225,
        "nearestStation": "石和温泉",
        "url": "https://hb.afl.rakuten.co.jp/hgc/54d2a438.4bc4abc2.54d2a439.aa1be583/?pc=https%3A%2F%2Fimg.travel.rakuten.co.jp%2Fimage%2Ftr%2Fapi%2Fkw%2FJBe8h%2F%3Ff_no%3D72719"
      },
      {
        "hotelNo": 67842,
        "hotelName": "石和温泉郷　ホテル石風",
        "hotelMinCharge": 7000,
        "reviewAverage": 4.05,
        "reviewCount": 953,
        "nearestStation": "石和温泉",
        "url": "https://hb.afl.rakuten.co.jp/hgc/54d2a438.4bc4abc2.54d2a439.aa1be583/?pc=https%3A%2F%2Fimg.travel.rakuten.co.jp%2Fimage%2Ftr%2Fapi%2Fkw%2FJBe8h%2F%3Ff_no%3D67842"
      },
      {
        "hotelNo": 39460,
        "hotelName": "石和温泉　石和びゅーほてる",
        "hotelMinCharge": 6050,
        "reviewAverage": 4.01,
        "reviewCount": 1891,
        "nearestStation": "石和温泉",
        "url": "https://hb.afl.rakuten.co.jp/hgc/54d2a438.4bc4abc2.54d2a439.aa1be583/?pc=https%3A%2F%2Fimg.travel.rakuten.co.jp%2Fimage%2Ftr%2Fapi%2Fkw%2FJBe8h%2F%3Ff_no%3D39460"
      }
    ]
  }
};
