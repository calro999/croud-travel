# スポットアンカー展開 第7弾（鹿児島県・三重県・石川県）指示書

## 目的と選定理由
都道府県ページの観光スポットへのジャンプリンク＋内部リンクを、第6弾までと同じ方式で次の3県へ広げる。
選定は、宿泊者数が未実施の中で多い鹿児島県・三重県に、スポットページが3件ある石川県を加えた。石川は今回、記事リンクに加えてスポットページへのリンクも付く。

## 対象ファイル
- `src/app/prefectures/[pref]/page.tsx` の `pilotJumpSpots`／`pilotSpotConfigs` に、kagoshima／mie／ishikawa の3県分を追加する。
- 既存の18県（tokyo／kyoto／hokkaido／osaka／okinawa／chiba／fukuoka／kanagawa／aichi／niigata／miyagi／shizuoka／hyogo／nagano／kagawa／hiroshima／gifu／kumamoto）の設定と挙動は一切変えない。対象外の県の生成物も一切変えない。

## 絶対条件
- **設定のキーは `src/data/prefecturesData.ts` の famousSpots の name と完全一致させること（括弧書き・中黒・スペースを含む）。** ビルド前に、追加する全12件のキーがデータ側の name と1文字も違わず一致していることを確認し、報告に結果を書くこと。
- 各ブロック末尾の記事リンクは最大3件、既存と同じ照合方式（記事の title／area／hotel_name にキーワードを含むもの）。リンク文言は記事タイトルそのまま。
- **石川県の3件には spotSlug を指定する**（既存の愛知・名古屋城と同じ扱い。スポットページへのリンクが記事リンクとは別に付く）。
- **宿データ（料金・評価・説明文）の埋め込み禁止。既存本文の変更禁止。**
- **コミット・デプロイ禁止。ローカルビルドまで。** 公開はこちらで別途行う。

## 追加する観光地（name はデータ側の表記そのまま／id と keywords は指定通り）
### 鹿児島県（kagoshima）
- 「桜島（有村溶岩展望所）」 id=sakurajima keywords=["桜島","鹿児島市"]
- 「指宿温泉（砂むし温泉）」 id=ibusuki-onsen keywords=["指宿"]
- 「屋久島（縄文杉）」 id=yakushima keywords=["屋久島","縄文杉"]
- 「仙厳園（磯庭園）」 id=sengan-en keywords=["仙厳園","磯庭園","鹿児島市"]

### 三重県（mie）
- 「伊勢神宮（内宮・外宮）」 id=ise-jingu keywords=["伊勢","お伊勢"]
- 「ナガシマスパーランド」 id=nagashima-spa keywords=["ナガシマ","長島","桑名"]
- 「おかげ横丁・おはらい町」 id=okage-yokocho keywords=["おかげ横丁","おはらい町","伊勢"]
- 「熊野古道（伊勢路）」 id=kumano-kodo keywords=["熊野古道","熊野","尾鷲"]

### 石川県（ishikawa）
- 「兼六園」 id=kenrokuen keywords=["兼六園","金沢"] spotSlug="kenrokuen"
- 「金沢21世紀美術館」 id=kanazawa-21st keywords=["21世紀美術館","金沢"] spotSlug="kanazawa-21st-century-museum"
- 「ひがし茶屋街」 id=higashi-chaya keywords=["ひがし茶屋","茶屋街","金沢"] spotSlug="higashi-chaya"
- 「白米千枚田（しろよねせんまいだ）」 id=shirayone-senmaida keywords=["千枚田","輪島"]（spotSlugなし）

## 報告に必須の項目
1. 3県それぞれのページ容量（変更前 bytes → 変更後 bytes）。本番現行の基準値：鹿児島 387,965／三重 368,813／石川 361,260。
2. 追加したアンカーidの一覧（12件）。
3. 観光地ごとのリンク件数（12件分）。**件数は、生成HTMLの各見出しから次の見出しまでの範囲に実際に入ったリンクで数えること。石川の3件は、スポットページへのリンク（/spots/…）と記事リンク（/posts/…）を分けて数えること。**
4. 全12件について、設定キーが prefecturesData.ts の name と完全一致したことの確認結果。
5. 対象外の県（例：富山県）の生成物が変更前と同一であることの確認結果。
6. キーワードに一致する記事が0件だった観光地があれば、その旨を明記（黙って飛ばさない）。
