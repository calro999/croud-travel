# 第30弾（記事15件）の指示書

対象は以下の15件です（待ち行列の実在行から選定済み）。数字だけのスラッグと tour-ishikawa-3（ツアー商品ページとみられるため）は対象外です。

1. winter-yukimi-onsen-illumination-guide（テーマ型・雪見温泉）
2. tohoku-shinkansen-silver-week-discount-guide（テーマ型）
3. okinawa-famous-agu-goya-awamori-hotels-guide（沖縄県）
4. miyagi-famous-gyutan-matsushima-sake-hotels-guide（宮城県）
5. kurokawa-onsen-ryokan-guide（熊本県・黒川温泉）
6. yufuin-yunotsubo-street-walking-gourmet-guide（大分県・由布院）
7. asamushi-tatsumikan-guide（青森県・浅虫温泉）
8. obon-lastminute-couples-family-guide（テーマ型）
9. aichi-famous-hitsumabushi-miso-sake-hotels-guide（愛知県）
10. historic-mikiya-hyakuhachiji-ryokan-guide（単館ガイド）
11. newyear-onsen-reservation-crowd-avoidance-guide（テーマ型）
12. kirishima-onsen-doroyu-sulfur-springs-guide（鹿児島県・霧島）
13. autumn-november-matsushima-entuuin-kaki-guide（宮城県・松島）
14. tsukahara-onsen-yufuin-yakuto-guide（大分県・塚原温泉）
15. autumn-kyushu-kagoshima-kirishima-beef-guide（鹿児島県）

## 絶対条件（従来通り＋1点追加）
- 楽天APIを都度直接叩いて最新データを取得すること。取得証跡は scratch_r30_rakuten_evidence.json に保存し、報告に含めること
- **証跡には施設の住所を必ず記録すること**（前回・前々回とも住所が空で、地域外チェックができませんでした。取得レスポンスの住所フィールドをそのまま保存してください）
- 対象ページの地域内の施設だけを載せること。地域外の施設は住所を確認して除外すること
- テンプレートの一律流し込みは禁止。記事ごとに固有名詞の複合の節を作ること
- APIで取得できない項目は書かないこと
- 既存本文は保持し、追加のみ。タイトルとURL（スラッグ）は変更しないこと
- 対象が存在しない場合や実施できない場合は、黙って飛ばさず報告に必ず明記すること
- 完了条件：生成物の本文に証跡の施設名が含まれていることと、本文文字数が本番より増えていることを、自分で確認してから報告すること
- ローカルビルドまでで止めること（この作業分はプッシュ・デプロイしない）

## 報告
記事ごとに「追加文字数・比較表の有無・採用施設名」を報告してください。
