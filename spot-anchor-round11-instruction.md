# スポットアンカー展開 第11弾（埼玉県・岡山県・奈良県）指示書

## 目的と選定理由
都道府県ページの観光スポットへのジャンプリンク＋内部リンクを、第10弾までと同じ方式で次の3県へ広げる。
選定は、未実施の中で宿泊・観光需要の大きい埼玉県・岡山県・奈良県。

## 対象ファイル
- `src/app/prefectures/[pref]/page.tsx` の `pilotJumpSpots`／`pilotSpotConfigs` に、saitama／okayama／nara の3県分を追加する。
- 既存の30県（tokyo／kyoto／hokkaido／osaka／okinawa／chiba／fukuoka／kanagawa／aichi／niigata／miyagi／shizuoka／hyogo／nagano／kagawa／hiroshima／gifu／kumamoto／kagoshima／mie／ishikawa／shimane／ibaraki／tochigi／yamanashi／oita／gunma／ehime／nagasaki／fukushima）の設定と挙動は一切変えない。対象外の県の生成物も一切変えない。

## 絶対条件
- **設定のキーは `src/data/prefecturesData.ts` の famousSpots の name と完全一致させること（括弧書き・中黒・スペースを含む）。** ビルド前に、追加する全12件のキーがデータ側の name と1文字も違わず一致していることを確認し、報告に結果を書くこと。
- 各ブロック末尾の記事リンクは最大3件、既存と同じ照合方式（記事の title／area／hotel_name にキーワードを含むもの）。リンク文言は記事タイトルそのまま。
- 今回の12件にスポットページ（/spots/）は存在しないため、spotSlug は付けない（記事リンクのみ）。
- **宿データ（料金・評価・説明文）の埋め込み禁止。既存本文の変更禁止。**
- **コミット・デプロイ禁止。ローカルビルドまで。** 公開はこちらで別途行う。

## 追加する観光地（name はデータ側の表記そのまま／id と keywords は指定通り）
### 埼玉県（saitama）
- 「川越 小江戸（時の鐘）」 id=kawagoe-koedo keywords=["川越"]
- 「長瀞渓谷（ラインくだり）」 id=nagatoro keywords=["長瀞","秩父"]
- 「鉄道博物館（てっぱく）」 id=tetsudo-hakubutsukan keywords=["鉄道博物館","大宮"]
- 「羊山公園（芝桜の丘）」 id=hitsujiyama keywords=["羊山","芝桜","秩父"]

### 岡山県（okayama）
- 「倉敷美観地区」 id=kurashiki-bikan keywords=["倉敷"]
- 「岡山後楽園」 id=okayama-korakuen keywords=["後楽園","岡山"]
- 「国宝 岡山城（烏城）」 id=okayama-castle keywords=["岡山城","岡山市","岡山"]
- 「瀬戸大橋（鷲羽山）」 id=seto-ohashi keywords=["瀬戸大橋","鷲羽山","児島"]

### 奈良県（nara）
- 「東大寺（大仏殿）」 id=todaiji keywords=["東大寺","奈良"]
- 「奈良公園（鹿）」 id=nara-park keywords=["奈良公園","奈良"]
- 「法隆寺」 id=horyuji keywords=["法隆寺","斑鳩"]
- 「吉野山（千本桜）」 id=yoshinoyama keywords=["吉野"]

## 報告に必須の項目
1. 3県それぞれのページ容量（変更前 bytes → 変更後 bytes）。本番現行の基準値：埼玉 384,277／岡山 387,832／奈良 384,496。
2. 追加したアンカーidの一覧（12件）。
3. 観光地ごとのリンク件数（12件分）。**件数は、生成HTMLの各見出しから次の見出しまでの範囲に実際に入ったリンクで数えること。**
4. 全12件について、設定キーが prefecturesData.ts の name と完全一致したことの確認結果。
5. 対象外の県（例：富山県）の生成物が変更前と同一であることの確認結果。
6. キーワードに一致する記事が0件だった観光地があれば、その旨を明記（黙って飛ばさない）。
