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
  }
};
