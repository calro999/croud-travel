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
  }
};
