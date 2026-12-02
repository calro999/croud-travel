# 第25弾（記事15件）＋大改修残件2点の指示書

## 作業A：第25弾（待ち行列の次の15件）

対象は以下の15件です（待ち行列 scratch_brushup_queue.txt の実在行から選定済み）。これまでと同じ進め方・絶対条件で実施してください。

1. kusatsu-famous-things-gourmet-hotels-guide（群馬県草津）
2. japan-souvenir-ranking-best-hotels-guide（テーマ型）
3. solo-business-sudomari-breakfast-hotels-guide（テーマ型）
4. autumn-hokkaido-crab-gourmet-guide（北海道）
5. hirosaki-park-hotel-aomori-stay-guide（青森県弘前市）
6. kagawa-famous-sanuki-udon-olive-sake-hotels-guide（香川県）
7. gero-famous-things-gourmet-hotels-guide（岐阜県下呂）
8. tottori-famous-crab-sand-dunes-sake-hotels-guide（鳥取県）
9. chichibu-onsen-ryokan-guide（埼玉県秩父）
10. gifu-famous-hidagyu-takayama-sake-hotels-guide（岐阜県高山市）
11. shirakawago-takayama-famous-things-hotels-guide（岐阜県白川郷・高山）
12. ehime-famous-mikan-taimeshi-sake-hotels-guide（愛媛県）
13. obon-solo-travel-guide（テーマ型）
14. ikaho-famous-things-gourmet-hotels-guide（群馬県伊香保）
15. dazaifu-futsukaichi-chikugo-hotels-guide（福岡県太宰府・筑後）

※ rakuten-travel-guide はサービス解説ページのため、定例ルールで対象外にしました。

### 絶対条件（従来通り）
- 楽天APIを都度直接叩いて最新データを取得すること。取得証跡（日時・キーワード・地域フィルタ・施設一覧）は scratch_r25_rakuten_evidence.json に保存し、報告に含めること
- 対象ページの地域内の施設だけを載せること。地域外の施設は住所を確認して除外すること
- テンプレートの一律流し込みは禁止。記事ごとに固有名詞の複合の節を作ること
- APIで取得できない項目は書かないこと
- 既存本文は保持し、追加のみ。タイトルとURL（スラッグ）は変更しないこと
- 対象が存在しない場合や、宿の話ではない等の理由で実施できない場合は、黙って飛ばさず報告に必ず明記すること
- ローカルビルドまでで止めること（この作業分はプッシュ・デプロイしない）

## 作業B：大改修の残件2点

1. ふるさと納税ハブ /furusato/（現在918KB）を、掲載リストの厳選・分割で500KB以下にすること
2. 本文リンク0件で残っている /super-panoramic-paragliding-sky-resort-stay/ へ、関連する都道府県ハブ・特集ページの本文からリンクを3件以上張ること

## 報告
作業A・作業Bそれぞれについて、実施内容と実測値を報告してください。作業Aは記事ごとに「追加文字数・比較表の有無・採用施設名」を明記してください。
