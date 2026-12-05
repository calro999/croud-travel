# スポットアンカー展開 第2弾（大阪府・沖縄県・千葉県）指示書

## 目的
先行3県（東京・京都・北海道）で公開済みの「都道府県ページの有名観光スポットへのジャンプリンク＋内部リンク」を、次の3県へ広げる。実装方式は第1弾と完全に同じにする。

## 対象ファイル
- `src/app/prefectures/[pref]/page.tsx` の `pilotJumpSpots`（目次ジャンプ）と `pilotSpotConfigs`（見出しid＋関連記事リンク）に、osaka／okinawa／chiba の3県分を追加する。
- 既存の tokyo／kyoto／hokkaido の設定と挙動は一切変えない。対象外の44県の生成物も一切変えない。

## 絶対条件（第1弾の事故の教訓）
- **設定のキーは `src/data/prefecturesData.ts` の famousSpots の name と完全一致させること（括弧書き・中黒・スペースを含む）。** 第1弾ではデータ名「天橋立（日本三景）」に対してキー「天橋立」としたため、天橋立だけアンカーとリンクが丸ごと欠落した。ビルド前に、追加する全13件のキーがデータ側の name と1文字も違わず一致していることを確認し、報告に一致確認の結果を書くこと。
- 各ブロック末尾のリンクは最大3件、既存と同じ照合方式（記事の title／area／hotel_name にキーワードを含むもの）。リンク文言は記事タイトルそのまま。
- **宿データ（料金・評価・説明文）の埋め込み禁止。既存本文の変更禁止。** 増えるのはアンカーid・目次リンク・記事リンクだけ。
- **コミット・デプロイ禁止。ローカルビルドまで。** 公開は別途こちらで行う。
- 対象スポットにスポットページ（/spots/）は存在しないため、spotSlug は付けない（記事リンクのみ）。

## 追加する観光地（name はデータ側の表記そのまま／id と keywords は指定通り）
### 大阪府（osaka）
- 「大阪城公園（大阪城天守閣）」 id=osaka-castle keywords=["大阪城"]
- 「道頓堀・グリコサイン」 id=dotonbori-glico keywords=["道頓堀","難波","心斎橋"]
- 「ユニバーサル・スタジオ・ジャパン（USJ）」 id=universal-studios-japan keywords=["USJ","ユニバーサル","此花"]
- 「通天閣・新世界」 id=tsutenkaku-shinsekai keywords=["通天閣","新世界","天王寺"]

### 沖縄県（okinawa）
- 「沖縄美ら海水族館」 id=churaumi-aquarium keywords=["美ら海","本部町","海洋博"]
- 「首里城公園」 id=shurijo-castle keywords=["首里","那覇"]
- 「古宇利島（古宇利大橋）」 id=kouri-island keywords=["古宇利","今帰仁"]
- 「万座毛（まんざも）」 id=manzamo keywords=["万座毛","恩納"]
- 「石垣島・川平湾」 id=kabira-bay keywords=["川平湾","石垣"]

### 千葉県（chiba）
- 「東京ディズニーリゾート」 id=tokyo-disney-resort keywords=["ディズニー","舞浜","浦安"]
- 「鴨川シーワールド」 id=kamogawa-seaworld keywords=["鴨川シー","鴨川"]
- 「成田山新勝寺」 id=naritasan-shinshoji keywords=["成田山","成田"]
- 「鋸山（日本寺・地獄のぞき）」 id=nokogiriyama keywords=["鋸山","富津","金谷"]

## 報告に必須の項目
1. 3県それぞれのページ容量（変更前 bytes → 変更後 bytes）。本番現行の基準値：大阪 411,822／沖縄 377,290／千葉 381,399。
2. 追加したアンカーidの一覧（13件）。
3. 観光地ごとのリンク件数（13件分）。
4. 全13件について、設定キーが prefecturesData.ts の name と完全一致したことの確認結果。
5. 対象外の県（例：石川県）の生成物が変更前と同一であることの確認結果。
6. キーワードに一致する記事が0件だった観光地があれば、その旨を明記（黙って飛ばさない）。
