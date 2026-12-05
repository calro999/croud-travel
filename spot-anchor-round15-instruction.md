# スポットアンカー展開 第15弾（山口県・徳島県・高知県）指示書

## 目的と選定理由
都道府県ページの観光スポットへのジャンプリンク＋内部リンクを、第14弾までと同じ方式で次の3県へ広げる。
選定は、未実施の中で中国地方の山口県と、四国の徳島県・高知県。

## 対象ファイル
- `src/app/prefectures/[pref]/page.tsx` の `pilotJumpSpots`／`pilotSpotConfigs` に、yamaguchi／tokushima／kochi の3県分を追加する。
- 既存の42県（第1〜14弾）の設定と挙動は一切変えない。対象外の県の生成物も一切変えない。

## 絶対条件
- **設定のキーは `src/data/prefecturesData.ts` の famousSpots の name と完全一致させること（括弧書き・中黒・スペースを含む）。** ビルド前に、追加する全12件のキーがデータ側の name と1文字も違わず一致していることを確認し、報告に結果を書くこと。
- 各ブロック末尾の記事リンクは最大3件、既存と同じ照合方式（記事の title／area／hotel_name にキーワードを含むもの）。リンク文言は記事タイトルそのまま。
- 今回の12件にスポットページ（/spots/）は存在しないため、spotSlug は付けない（記事リンクのみ）。
- **宿データ（料金・評価・説明文）の埋め込み禁止。既存本文の変更禁止。**

## 公開手順（作業に含む）
1. ローカルビルドで下記の検品項目を全て確認する。
2. 変更したファイル（今回は `src/app/prefectures/[pref]/page.tsx` のみのはず）だけを git add してコミットし、origin の main へプッシュする。コミットメッセージは `feat: spot anchors round 15 (Yamaguchi/Tokushima/Kochi)`。**指示書・scratch等の未追跡ファイルはコミットしないこと。** プッシュが競合で弾かれたら `git pull --rebase` してから再プッシュする。
3. デプロイ反映を待って（目安15分）、本番の3ページの容量が、変更後のローカル生成値と一致することを確認する。
4. IndexNow で次の3 URLを送信する。エンドポイントは Bing（https://www.bing.com/indexnow）と Yandex（https://yandex.com/indexnow）の両方。キーは `54d2a4384bc4abc254d2a439aa1be583`、keyLocation は `https://croud-travel.pages.dev/54d2a4384bc4abc254d2a439aa1be583.txt`、host は `croud-travel.pages.dev`。
   - https://croud-travel.pages.dev/prefectures/yamaguchi/
   - https://croud-travel.pages.dev/prefectures/tokushima/
   - https://croud-travel.pages.dev/prefectures/kochi/

## 追加する観光地（name はデータ側の表記そのまま／id と keywords は指定通り）
### 山口県（yamaguchi）
- 「角島大橋（つのしまおおはし）」 id=tsunoshima keywords=["角島","下関"]
- 「元乃隅神社（もとのすみじんじゃ）」 id=motonosumi keywords=["元乃隅","長門"]
- 「秋吉台・秋芳洞（あきよしだい・あきよしどう）」 id=akiyoshidai keywords=["秋吉台","秋芳洞","美祢"]
- 「錦帯橋（きんたいきょう）」 id=kintaikyo keywords=["錦帯橋","岩国"]

### 徳島県（tokushima）
- 「鳴門の渦潮（大鳴門橋）」 id=naruto-uzushio keywords=["鳴門","渦潮"]
- 「祖谷のかずら橋（秘境・祖谷）」 id=kazurabashi keywords=["かずら橋","祖谷"]
- 「大塚国際美術館」 id=otsuka-museum keywords=["大塚国際美術館","鳴門"]
- 「眉山（びざん）」 id=bizan keywords=["眉山","徳島市"]

### 高知県（kochi）
- 「桂浜（坂本龍馬像）」 id=katsurahama keywords=["桂浜","龍馬"]
- 「高知城」 id=kochi-castle keywords=["高知城","高知市"]
- 「四万十川（沈下橋）」 id=shimanto keywords=["四万十","沈下橋"]
- 「柏島（かしわじま）」 id=kashiwajima keywords=["柏島","大月"]

## 報告に必須の項目
1. 3県それぞれのページ容量（変更前 bytes → 変更後 bytes）。本番現行の基準値：山口 380,733／徳島 386,337／高知 377,478。
2. 追加したアンカーidの一覧（12件）。
3. 観光地ごとのリンク件数（12件分）。**件数は、生成HTMLの各見出しから次の見出しまでの範囲に実際に入ったリンクで数えること。**
4. 全12件について、設定キーが prefecturesData.ts の name と完全一致したことの確認結果。
5. 対象外の県（例：佐賀県）の生成物が変更前と同一であることの確認結果。
6. キーワードに一致する記事が0件だった観光地があれば、その旨を明記（黙って飛ばさない）。
7. コミットのハッシュ、プッシュ結果、本番3ページの容量一致の確認結果、IndexNow の応答コード（Bing／Yandex 両方）。
