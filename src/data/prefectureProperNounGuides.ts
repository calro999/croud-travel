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
  }
};
