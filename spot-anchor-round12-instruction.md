# スポットアンカー展開 第12弾（青森県・秋田県・富山県）指示書

## 目的と選定理由
都道府県ページの観光スポットへのジャンプリンク＋内部リンクを、第11弾までと同じ方式で次の3県へ広げる。
選定は、未実施の中で東北の主要観光県である青森県・秋田県と、立山黒部を擁する富山県。

## 対象ファイル
- `src/app/prefectures/[pref]/page.tsx` の `pilotJumpSpots`／`pilotSpotConfigs` に、aomori／akita／toyama の3県分を追加する。
- 既存の33県（tokyo／kyoto／hokkaido／osaka／okinawa／chiba／fukuoka／kanagawa／aichi／niigata／miyagi／shizuoka／hyogo／nagano／kagawa／hiroshima／gifu／kumamoto／kagoshima／mie／ishikawa／shimane／ibaraki／tochigi／yamanashi／oita／gunma／ehime／nagasaki／fukushima／saitama／okayama／nara）の設定と挙動は一切変えない。対象外の県の生成物も一切変えない。

## 絶対条件
- **設定のキーは `src/data/prefecturesData.ts` の famousSpots の name と完全一致させること（括弧書き・中黒・スペースを含む）。** ビルド前に、追加する全12件のキーがデータ側の name と1文字も違わず一致していることを確認し、報告に結果を書くこと。
- 各ブロック末尾の記事リンクは最大3件、既存と同じ照合方式（記事の title／area／hotel_name にキーワードを含むもの）。リンク文言は記事タイトルそのまま。
- 今回の12件にスポットページ（/spots/）は存在しないため、spotSlug は付けない（記事リンクのみ）。
- **宿データ（料金・評価・説明文）の埋め込み禁止。既存本文の変更禁止。**
- **コミット・デプロイ禁止。ローカルビルドまで。** 公開はこちらで別途行う。

## 追加する観光地（name はデータ側の表記そのまま／id と keywords は指定通り）
### 青森県（aomori）
- 「弘前公園（弘前城）」 id=hirosaki-park keywords=["弘前"]
- 「奥入瀬渓流」 id=oirase keywords=["奥入瀬","十和田"]
- 「ねぶたの家 ワ・ラッセ」 id=nebuta-warasse keywords=["ねぶた","青森"]
- 「仏ヶ浦（ほとけがうら）」 id=hotokegaura keywords=["仏ヶ浦","下北"]

### 秋田県（akita）
- 「乳頭温泉郷」 id=nyuto-onsen keywords=["乳頭"]
- 「角館の武家屋敷通り」 id=kakunodate keywords=["角館"]
- 「田沢湖」 id=tazawako keywords=["田沢湖"]
- 「男鹿半島・入道崎」 id=oga-nyudozaki keywords=["男鹿","入道崎"]

### 富山県（toyama）
- 「立山黒部アルペンルート（雪の大谷）」 id=tateyama-kurobe keywords=["立山","アルペンルート"]
- 「黒部ダム」 id=kurobe-dam keywords=["黒部ダム","黒部"]
- 「雨晴海岸（あまはらしかいがん）」 id=amaharashi keywords=["雨晴","氷見"]
- 「五箇山 合掌造り集落」 id=gokayama keywords=["五箇山","合掌"]

## 報告に必須の項目
1. 3県それぞれのページ容量（変更前 bytes → 変更後 bytes）。本番現行の基準値：青森 372,001／秋田 362,714／富山 371,582。
2. 追加したアンカーidの一覧（12件）。
3. 観光地ごとのリンク件数（12件分）。**件数は、生成HTMLの各見出しから次の見出しまでの範囲に実際に入ったリンクで数えること。**
4. 全12件について、設定キーが prefecturesData.ts の name と完全一致したことの確認結果。
5. 対象外の県（例：岩手県）の生成物が変更前と同一であることの確認結果。
6. キーワードに一致する記事が0件だった観光地があれば、その旨を明記（黙って飛ばさない）。
