# スポットアンカー展開 第6弾（広島県・岐阜県・熊本県）指示書

## 目的と選定理由
都道府県ページの観光スポットへのジャンプリンク＋内部リンクを、第5弾までと同じ方式で次の3県へ広げる。
選定は、宿泊者数が未実施の中で多い広島県・岐阜県に、Search Consoleで「阿蘇プラザホテル 朝食」のクエリ実績（1クリック・表示28回）がある熊本県を加えた。

## 対象ファイル
- `src/app/prefectures/[pref]/page.tsx` の `pilotJumpSpots`／`pilotSpotConfigs` に、hiroshima／gifu／kumamoto の3県分を追加する。
- 既存の15県（tokyo／kyoto／hokkaido／osaka／okinawa／chiba／fukuoka／kanagawa／aichi／niigata／miyagi／shizuoka／hyogo／nagano／kagawa）の設定と挙動は一切変えない。対象外の県の生成物も一切変えない。

## 絶対条件
- **設定のキーは `src/data/prefecturesData.ts` の famousSpots の name と完全一致させること（括弧書き・中黒・スペースを含む）。** ビルド前に、追加する全12件のキーがデータ側の name と1文字も違わず一致していることを確認し、報告に結果を書くこと。
- 各ブロック末尾のリンクは最大3件、既存と同じ照合方式（記事の title／area／hotel_name にキーワードを含むもの）。リンク文言は記事タイトルそのまま。
- **宿データ（料金・評価・説明文）の埋め込み禁止。既存本文の変更禁止。**
- **コミット・デプロイ禁止。ローカルビルドまで。** 公開はこちらで別途行う。
- 今回の12件にスポットページ（/spots/）は存在しないため、spotSlug は付けない（記事リンクのみ）。

## 追加する観光地（name はデータ側の表記そのまま／id と keywords は指定通り）
### 広島県（hiroshima）
- 「厳島神社（宮島）」 id=itsukushima keywords=["宮島","厳島"]
- 「原爆ドーム・平和記念公園」 id=genbaku-dome keywords=["原爆ドーム","平和記念","広島市"]
- 「尾道（千光寺公園）」 id=onomichi keywords=["尾道"]
- 「呉・大和ミュージアム」 id=kure-yamato keywords=["呉","大和ミュージアム"]

### 岐阜県（gifu）
- 「白川郷 合掌造り集落」 id=shirakawago keywords=["白川郷","白川村"]
- 「飛騨高山（古い町並み）」 id=hida-takayama keywords=["高山","飛騨"]
- 「岐阜城・長良川鵜飼」 id=gifu-castle keywords=["岐阜城","岐阜市","長良川"]
- 「下呂温泉」 id=gero-onsen keywords=["下呂"]

### 熊本県（kumamoto）
- 「日本三名城 熊本城」 id=kumamoto-castle keywords=["熊本城","熊本市"]
- 「阿蘇山（草千里ヶ浜・中岳火口）」 id=aso keywords=["阿蘇"]
- 「黒川温泉」 id=kurokawa-onsen keywords=["黒川"]
- 「天草五橋（あまくさごきょう）」 id=amakusa-gokyo keywords=["天草"]

## 報告に必須の項目
1. 3県それぞれのページ容量（変更前 bytes → 変更後 bytes）。本番現行の基準値：広島 390,597／岐阜 377,316／熊本 376,634。
2. 追加したアンカーidの一覧（12件）。
3. 観光地ごとのリンク件数（12件分）。**件数は、生成HTMLの各見出しから次の見出しまでの範囲に実際に入ったリンクで数えること。**
4. 全12件について、設定キーが prefecturesData.ts の name と完全一致したことの確認結果。
5. 対象外の県（例：石川県）の生成物が変更前と同一であることの確認結果。
6. キーワードに一致する記事が0件だった観光地があれば、その旨を明記（黙って飛ばさない）。
