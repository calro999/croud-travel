# 第26弾（記事15件）＋/furusato/ 軽量化の再実施の指示書

## 作業A：第26弾（待ち行列の次の15件）

対象は以下の15件です（待ち行列 scratch_brushup_queue.txt の実在行から選定済み）。絶対条件は第25弾と同じです。

1. solo-travel-luxury-guide（テーマ型）
2. yame-hoshinomura-starry-sky-tea-hotels-guide（福岡県八女市・星野村）
3. hyogo-souvenirs-sake-ranking-guide（兵庫県・テーマ型）
4. kochi-famous-katsuo-tosa-sake-hotels-guide（高知県）
5. toyama-famous-shiroebi-masuzushi-sake-hotels-guide（富山県）
6. gero-ogawaya-tatami-bath-spa-guide（岐阜県下呂・小川屋）
7. arai-ryokan-shuzenji-cultural-heritage-guide（静岡県修善寺・新井旅館）
8. ginzan-onsen-taisho-roman-snow-view-guide（山形県銀山温泉）
9. pool-resort-hotel-guide（テーマ型）
10. yunoko-onsen-sunset-ocean-view-tachiuo-hotels-guide（熊本県水俣市・湯の児温泉）
11. hyogo-famous-kobe-beef-nada-sake-hotels-guide（兵庫県）
12. relatives-group-travel-family-onsen-hotels-guide（テーマ型）
13. free-shuttle-bus-access-no-car-onsen-hotels-guide（テーマ型）
14. hotel-late-checkout-relax-guide（テーマ型）
15. fukuoka-famous-tonkotsu-motsunabe-sake-hotels-guide（福岡県）

### 絶対条件（従来通り）
- 楽天APIを都度直接叩いて最新データを取得すること。取得証跡は scratch_r26_rakuten_evidence.json に保存し、報告に含めること
- 対象ページの地域内の施設だけを載せること。地域外の施設は住所を確認して除外すること
- テンプレートの一律流し込みは禁止。記事ごとに固有名詞の複合の節を作ること
- APIで取得できない項目は書かないこと
- 既存本文は保持し、追加のみ。タイトルとURL（スラッグ）は変更しないこと
- 対象が存在しない場合や実施できない場合は、黙って飛ばさず報告に必ず明記すること
- ローカルビルドまでで止めること（この作業分はプッシュ・デプロイしない）

## 作業B：/furusato/ 軽量化の再実施

/furusato/ は現在893KBで、500KB以下の目標に2回未達です。今回は、都道府県ページで成功した方式をそのまま適用してください。

- 掲載リストに上限を設けて厳選し、残りは「ふるさと納税の宿一覧」のような別ページへ分離すること
- 目標は /furusato/ 本体を500KB以下にすること。達成できない場合は、理由と到達値を報告すること

## 報告
作業Aは記事ごとに「追加文字数・比較表の有無・採用施設名」、作業Bは実施内容と /furusato/ の最終サイズを報告してください。
