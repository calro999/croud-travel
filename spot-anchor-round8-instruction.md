# スポットアンカー展開 第8弾（島根県・茨城県・栃木県）指示書

## 目的と選定理由
都道府県ページの観光スポットへのジャンプリンク＋内部リンクを、第7弾までと同じ方式で次の3県へ広げる。
選定は、スポットページのある島根県・茨城県に、観光需要の大きい栃木県を加えた。
**注意：島根県だけは観光スポットが5件ある（他県は4件）。5件すべてを対象にすること。**

## 対象ファイル
- `src/app/prefectures/[pref]/page.tsx` の `pilotJumpSpots`／`pilotSpotConfigs` に、shimane／ibaraki／tochigi の3県分を追加する。
- 既存の21県（tokyo／kyoto／hokkaido／osaka／okinawa／chiba／fukuoka／kanagawa／aichi／niigata／miyagi／shizuoka／hyogo／nagano／kagawa／hiroshima／gifu／kumamoto／kagoshima／mie／ishikawa）の設定と挙動は一切変えない。対象外の県の生成物も一切変えない。

## 絶対条件
- **設定のキーは `src/data/prefecturesData.ts` の famousSpots の name と完全一致させること（括弧書き・中黒・スペースを含む）。** ビルド前に、追加する全13件のキーがデータ側の name と1文字も違わず一致していることを確認し、報告に結果を書くこと。
- 各ブロック末尾の記事リンクは最大3件、既存と同じ照合方式（記事の title／area／hotel_name にキーワードを含むもの）。リンク文言は記事タイトルそのまま。
- **spotSlug を付けるのは島根県の出雲大社だけ**（spotSlug="izumo-taisha"）。島根には稲佐の浜のスポットページもあるが、観光スポット一覧（famousSpots）に稲佐の浜の項目は無いので、付けない。茨城の鹿島神宮も同様に、famousSpotsに項目が無いので対象外。
- **宿データ（料金・評価・説明文）の埋め込み禁止。既存本文の変更禁止。**
- **コミット・デプロイ禁止。ローカルビルドまで。** 公開はこちらで別途行う。

## 追加する観光地（name はデータ側の表記そのまま／id と keywords は指定通り）
### 島根県（shimane）— 5件
- 「出雲大社（いづもたいしゃ）」 id=izumo-taisha keywords=["出雲"] spotSlug="izumo-taisha"
- 「国宝 松江城」 id=matsue-castle keywords=["松江"]
- 「足立美術館」 id=adachi-museum keywords=["足立美術館","安来"]
- 「石見銀山遺跡（大森の町並み）」 id=iwami-ginzan keywords=["石見銀山","大田","大森"]
- 「玉造温泉」 id=tamatsukuri-onsen keywords=["玉造"]

### 茨城県（ibaraki）— 4件
- 「国営ひたち海浜公園」 id=hitachi-seaside keywords=["ひたち","ひたちなか"]
- 「水戸偕楽園」 id=kairakuen keywords=["偕楽園","水戸"]
- 「袋田の滝」 id=fukuroda-falls keywords=["袋田","大子"]
- 「筑波山」 id=tsukuba-san keywords=["筑波","つくば"]

### 栃木県（tochigi）— 4件
- 「日光東照宮」 id=nikko-toshogu keywords=["日光"]
- 「華厳の滝」 id=kegon-falls keywords=["華厳","中禅寺湖","日光"]
- 「あしかがフラワーパーク」 id=ashikaga-flower keywords=["あしかが","足利"]
- 「那須高原」 id=nasu-kogen keywords=["那須"]

## 報告に必須の項目
1. 3県それぞれのページ容量（変更前 bytes → 変更後 bytes）。本番現行の基準値：島根 378,679／茨城 372,385／栃木 371,138。
2. 追加したアンカーidの一覧（13件）。
3. 観光地ごとのリンク件数（13件分）。**件数は、生成HTMLの各見出しから次の見出しまでの範囲に実際に入ったリンクで数えること。出雲大社は、スポットページへのリンク（/spots/…）と記事リンク（/posts/…）を分けて数えること。**
4. 全13件について、設定キーが prefecturesData.ts の name と完全一致したことの確認結果。
5. 対象外の県（例：富山県）の生成物が変更前と同一であることの確認結果。
6. キーワードに一致する記事が0件だった観光地があれば、その旨を明記（黙って飛ばさない）。
