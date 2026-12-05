# スポットアンカー展開 第4弾（新潟県・宮城県・静岡県）指示書

## 目的と選定理由（Search Console実績の反映）
都道府県ページの観光スポットへのジャンプリンク＋内部リンクを、第3弾までと同じ方式で次の3県へ広げる。
今回の3県は、宿泊者数の順位ではなく **Search Consoleで実際に検索実績が出ている県** を優先して選んだ。
- 新潟県：越後湯沢の記事がサイト全体でクリック上位（14クリック・表示157回・CTR 8.9%）で、関連クエリの流入も確認できている。
- 宮城県：仙台・東北の記事がクリック実績あり（表示45回・6.7%）。
- 静岡県：熱川の記事が直近28日で新規にクリックを獲得している。

## 対象ファイル
- `src/app/prefectures/[pref]/page.tsx` の `pilotJumpSpots`／`pilotSpotConfigs` に、niigata／miyagi／shizuoka の3県分を追加する。
- 既存の9県（tokyo／kyoto／hokkaido／osaka／okinawa／chiba／fukuoka／kanagawa／aichi）の設定と挙動は一切変えない。対象外の県の生成物も一切変えない。

## 絶対条件
- **設定のキーは `src/data/prefecturesData.ts` の famousSpots の name と完全一致させること（括弧書き・中黒・スペースを含む）。** ビルド前に、追加する全12件のキーがデータ側の name と1文字も違わず一致していることを確認し、報告に結果を書くこと。
- 各ブロック末尾のリンクは最大3件、既存と同じ照合方式（記事の title／area／hotel_name にキーワードを含むもの）。リンク文言は記事タイトルそのまま。
- **宿データ（料金・評価・説明文）の埋め込み禁止。既存本文の変更禁止。**
- **コミット・デプロイ禁止。ローカルビルドまで。** 公開はこちらで別途行う。
- 今回の12件にスポットページ（/spots/）は存在しないため、spotSlug は付けない（記事リンクのみ）。

## 追加する観光地（name はデータ側の表記そのまま／id と keywords は指定通り）
### 新潟県（niigata）
- 「清津峡渓谷トンネル（Tunnel of Light）」 id=kiyotsukyo keywords=["清津峡","十日町","津南"]
- 「佐渡金山」 id=sado-kinzan keywords=["佐渡"]
- 「苗場山・越後湯沢温泉」 id=naeba-yuzawa keywords=["越後湯沢","湯沢","苗場"]
- 「萬代橋（ばんだいばし）」 id=bandai-bashi keywords=["新潟市","万代","萬代","古町"]

### 宮城県（miyagi）
- 「松島（日本三景）」 id=matsushima keywords=["松島"]
- 「仙台城跡（青葉城）」 id=sendai-castle keywords=["仙台城","青葉城","仙台"]
- 「蔵王の御釜」 id=zao-okama keywords=["蔵王","御釜","遠刈田"]
- 「瑞鳳殿」 id=zuihoden keywords=["瑞鳳殿","仙台"]

### 静岡県（shizuoka）
- 「三島スカイウォーク」 id=mishima-skywalk keywords=["三島","スカイウォーク"]
- 「熱海温泉・サンビーチ」 id=atami-onsen keywords=["熱海"]
- 「伊豆シャボテン動物公園」 id=izu-shaboten keywords=["シャボテン","伊豆高原","伊東"]
- 「白糸の滝」 id=shiraito-falls keywords=["白糸","富士宮"]

## 報告に必須の項目
1. 3県それぞれのページ容量（変更前 bytes → 変更後 bytes）。本番現行の基準値：新潟 375,347／宮城 374,072／静岡 358,010。
2. 追加したアンカーidの一覧（12件）。
3. 観光地ごとのリンク件数（12件分）。**件数は、生成HTMLの各見出しから次の見出しまでの範囲に実際に入ったリンクで数えること。**
4. 全12件について、設定キーが prefecturesData.ts の name と完全一致したことの確認結果。
5. 対象外の県（例：石川県）の生成物が変更前と同一であることの確認結果。
6. キーワードに一致する記事が0件だった観光地があれば、その旨を明記（黙って飛ばさない）。
