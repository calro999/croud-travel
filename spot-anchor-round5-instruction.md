# スポットアンカー展開 第5弾（兵庫県・長野県・香川県）指示書

## 目的と選定理由
都道府県ページの観光スポットへのジャンプリンク＋内部リンクを、第4弾までと同じ方式で次の3県へ広げる。
選定は、宿泊者数が未実施の中で最も多い兵庫県・長野県に、Search Consoleで「高松国際ホテル 朝食」のクエリ実績（2クリック・表示19回・CTR 10.5%）がある香川県を加えた。

## 対象ファイル
- `src/app/prefectures/[pref]/page.tsx` の `pilotJumpSpots`／`pilotSpotConfigs` に、hyogo／nagano／kagawa の3県分を追加する。
- 既存の12県（tokyo／kyoto／hokkaido／osaka／okinawa／chiba／fukuoka／kanagawa／aichi／niigata／miyagi／shizuoka）の設定と挙動は一切変えない。対象外の県の生成物も一切変えない。

## 絶対条件
- **設定のキーは `src/data/prefecturesData.ts` の famousSpots の name と完全一致させること（括弧書き・中黒・スペースを含む）。** ビルド前に、追加する全12件のキーがデータ側の name と1文字も違わず一致していることを確認し、報告に結果を書くこと。
- 各ブロック末尾のリンクは最大3件、既存と同じ照合方式（記事の title／area／hotel_name にキーワードを含むもの）。リンク文言は記事タイトルそのまま。
- **宿データ（料金・評価・説明文）の埋め込み禁止。既存本文の変更禁止。**
- **コミット・デプロイ禁止。ローカルビルドまで。** 公開はこちらで別途行う。
- 今回の12件にスポットページ（/spots/）は存在しないため、spotSlug は付けない（記事リンクのみ）。

## 追加する観光地（name はデータ側の表記そのまま／id と keywords は指定通り）
### 兵庫県（hyogo）
- 「国宝 姫路城（白鷺城）」 id=himeji-castle keywords=["姫路"]
- 「神戸ポートタワー・ハーバーランド」 id=kobe-port-tower keywords=["神戸","ハーバーランド","三宮"]
- 「城崎温泉（外湯めぐり）」 id=kinosaki-onsen keywords=["城崎"]
- 「竹田城跡（天空の城）」 id=takeda-castle keywords=["竹田城","朝来"]

### 長野県（nagano）
- 「上高地（河童橋）」 id=kamikochi keywords=["上高地","河童橋"]
- 「国宝 松本城」 id=matsumoto-castle keywords=["松本"]
- 「善光寺」 id=zenkoji keywords=["善光寺","長野市","長野"]
- 「軽井沢プリンスショッピングプラザ」 id=karuizawa-psp keywords=["軽井沢"]

### 香川県（kagawa）
- 「栗林公園（りつりんこうえん）」 id=ritsurin-park keywords=["栗林","高松"]
- 「金刀比羅宮（こんぴらさん）」 id=kotohira-gu keywords=["こんぴら","琴平","金刀比羅"]
- 「小豆島（エンジェルロード・オリーブ公園）」 id=shodoshima keywords=["小豆島"]
- 「直島（現代アートの島）」 id=naoshima keywords=["直島"]

## 報告に必須の項目
1. 3県それぞれのページ容量（変更前 bytes → 変更後 bytes）。本番現行の基準値：兵庫 362,411／長野 343,464／香川 379,298。
2. 追加したアンカーidの一覧（12件）。
3. 観光地ごとのリンク件数（12件分）。**件数は、生成HTMLの各見出しから次の見出しまでの範囲に実際に入ったリンクで数えること。**
4. 全12件について、設定キーが prefecturesData.ts の name と完全一致したことの確認結果。
5. 対象外の県（例：石川県）の生成物が変更前と同一であることの確認結果。
6. キーワードに一致する記事が0件だった観光地があれば、その旨を明記（黙って飛ばさない）。
