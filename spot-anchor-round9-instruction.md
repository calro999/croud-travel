# スポットアンカー展開 第9弾（山梨県・大分県・群馬県）指示書

## 目的と選定理由
都道府県ページの観光スポットへのジャンプリンク＋内部リンクを、第8弾までと同じ方式で次の3県へ広げる。
選定は、富士山・温泉という強い観光需要を持つ山梨県・大分県・群馬県。

## 対象ファイル
- `src/app/prefectures/[pref]/page.tsx` の `pilotJumpSpots`／`pilotSpotConfigs` に、yamanashi／oita／gunma の3県分を追加する。
- 既存の24県（tokyo／kyoto／hokkaido／osaka／okinawa／chiba／fukuoka／kanagawa／aichi／niigata／miyagi／shizuoka／hyogo／nagano／kagawa／hiroshima／gifu／kumamoto／kagoshima／mie／ishikawa／shimane／ibaraki／tochigi）の設定と挙動は一切変えない。対象外の県の生成物も一切変えない。

## 絶対条件
- **設定のキーは `src/data/prefecturesData.ts` の famousSpots の name と完全一致させること（括弧書き・中黒・スペース・引用符を含む）。** 大分の「九重“夢”大吊橋」は鍵括弧が全角の “ ” である点に特に注意。ビルド前に、追加する全12件のキーがデータ側の name と1文字も違わず一致していることを確認し、報告に結果を書くこと。
- 各ブロック末尾の記事リンクは最大3件、既存と同じ照合方式（記事の title／area／hotel_name にキーワードを含むもの）。リンク文言は記事タイトルそのまま。
- 今回の12件にスポットページ（/spots/）は存在しないため、spotSlug は付けない（記事リンクのみ）。
- **宿データ（料金・評価・説明文）の埋め込み禁止。既存本文の変更禁止。**
- **コミット・デプロイ禁止。ローカルビルドまで。** 公開はこちらで別途行う。

## 追加する観光地（name はデータ側の表記そのまま／id と keywords は指定通り）
### 山梨県（yamanashi）
- 「富士山（吉田ルート/五合目）」 id=fujisan keywords=["富士山","富士吉田"]
- 「新倉山浅間公園（忠霊塔）」 id=arakurayama keywords=["新倉山","忠霊塔","富士吉田"]
- 「富士五湖（河口湖）」 id=fujigoko keywords=["河口湖","富士五湖","山中湖"]
- 「勝沼ぶどうの丘」 id=katsunuma-budo keywords=["勝沼","甲州","ワイン"]

### 大分県（oita）
- 「別府地獄めぐり」 id=beppu-jigoku keywords=["別府"]
- 「由布院（金鱗湖・辻馬車）」 id=yufuin keywords=["由布院","湯布院"]
- 「九重“夢”大吊橋」 id=kokonoe-yume keywords=["九重","大吊橋"]
- 「宇佐神宮」 id=usa-jingu keywords=["宇佐"]

### 群馬県（gunma）
- 「草津温泉（湯畑）」 id=kusatsu-onsen keywords=["草津"]
- 「伊香保温泉（石段街）」 id=ikaho-onsen keywords=["伊香保"]
- 「富岡製糸場」 id=tomioka-seishijo keywords=["富岡"]
- 「吹割の滝（ふきわれのたき）」 id=fukiware-falls keywords=["吹割","沼田","片品"]

## 報告に必須の項目
1. 3県それぞれのページ容量（変更前 bytes → 変更後 bytes）。本番現行の基準値：山梨 361,269／大分 366,498／群馬 349,062。
2. 追加したアンカーidの一覧（12件）。
3. 観光地ごとのリンク件数（12件分）。**件数は、生成HTMLの各見出しから次の見出しまでの範囲に実際に入ったリンクで数えること。**
4. 全12件について、設定キーが prefecturesData.ts の name と完全一致したことの確認結果。
5. 対象外の県（例：富山県）の生成物が変更前と同一であることの確認結果。
6. キーワードに一致する記事が0件だった観光地があれば、その旨を明記（黙って飛ばさない）。
