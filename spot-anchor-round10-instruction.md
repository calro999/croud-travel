# スポットアンカー展開 第10弾（愛媛県・長崎県・福島県）指示書

## 目的と選定理由
都道府県ページの観光スポットへのジャンプリンク＋内部リンクを、第9弾までと同じ方式で次の3県へ広げる。
選定は、道後温泉・長崎観光・会津と、観光需要の強い愛媛県・長崎県・福島県。

## 対象ファイル
- `src/app/prefectures/[pref]/page.tsx` の `pilotJumpSpots`／`pilotSpotConfigs` に、ehime／nagasaki／fukushima の3県分を追加する。
- 既存の27県（tokyo／kyoto／hokkaido／osaka／okinawa／chiba／fukuoka／kanagawa／aichi／niigata／miyagi／shizuoka／hyogo／nagano／kagawa／hiroshima／gifu／kumamoto／kagoshima／mie／ishikawa／shimane／ibaraki／tochigi／yamanashi／oita／gunma）の設定と挙動は一切変えない。対象外の県の生成物も一切変えない。

## 絶対条件
- **設定のキーは `src/data/prefecturesData.ts` の famousSpots の name と完全一致させること（括弧書き・中黒・スペースを含む）。** ビルド前に、追加する全12件のキーがデータ側の name と1文字も違わず一致していることを確認し、報告に結果を書くこと。
- 各ブロック末尾の記事リンクは最大3件、既存と同じ照合方式（記事の title／area／hotel_name にキーワードを含むもの）。リンク文言は記事タイトルそのまま。
- 今回の12件にスポットページ（/spots/）は存在しないため、spotSlug は付けない（記事リンクのみ）。
- **宿データ（料金・評価・説明文）の埋め込み禁止。既存本文の変更禁止。**
- **コミット・デプロイ禁止。ローカルビルドまで。** 公開はこちらで別途行う。

## 追加する観光地（name はデータ側の表記そのまま／id と keywords は指定通り）
### 愛媛県（ehime）
- 「道後温泉本館」 id=dogo-onsen keywords=["道後"]
- 「松山城」 id=matsuyama-castle keywords=["松山"]
- 「しまなみ海道（来島海峡大橋）」 id=shimanami-kaido keywords=["しまなみ","今治"]
- 「佐田岬（さだみさき）」 id=sadamisaki keywords=["佐田岬","伊方"]

### 長崎県（nagasaki）
- 「ハウステンボス」 id=huis-ten-bosch keywords=["ハウステンボス","佐世保"]
- 「長崎原爆資料館・平和公園」 id=nagasaki-genbaku keywords=["原爆","平和公園","長崎市"]
- 「グラバー園・大浦天主堂」 id=glover-garden keywords=["グラバー","大浦天主堂","長崎市"]
- 「軍艦島（端島）」 id=gunkanjima keywords=["軍艦島","端島"]

### 福島県（fukushima）
- 「大内宿」 id=ouchijuku keywords=["大内宿","下郷"]
- 「鶴ヶ城（会津若松城）」 id=tsurugajo keywords=["鶴ヶ城","会津"]
- 「五色沼湖沼群（裏磐梯）」 id=goshikinuma keywords=["五色沼","裏磐梯","磐梯"]
- 「猪苗代湖」 id=inawashiro-ko keywords=["猪苗代"]

## 報告に必須の項目
1. 3県それぞれのページ容量（変更前 bytes → 変更後 bytes）。本番現行の基準値：愛媛 378,115／長崎 379,737／福島 374,703。
2. 追加したアンカーidの一覧（12件）。
3. 観光地ごとのリンク件数（12件分）。**件数は、生成HTMLの各見出しから次の見出しまでの範囲に実際に入ったリンクで数えること。**
4. 全12件について、設定キーが prefecturesData.ts の name と完全一致したことの確認結果。
5. 対象外の県（例：富山県）の生成物が変更前と同一であることの確認結果。
6. キーワードに一致する記事が0件だった観光地があれば、その旨を明記（黙って飛ばさない）。
