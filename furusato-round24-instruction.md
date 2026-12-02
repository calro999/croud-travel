# 第24弾（記事バッチ5・15件）指示書

既存記事に「固有名詞の複合」の節を追加する作業です。以下の絶対条件を守ってください。

## 絶対条件
- **楽天APIを都度直接叩いて**最新データを取得すること。取得した証跡（取得日時・施設一覧・料金・評価・住所）は `scratch_r24_rakuten_evidence.json` に保存し、報告にも含めること。
- **対象ページの地域内の施設だけ**を載せること。地域外の施設が混ざって返ってきた場合は、住所を確認して除外すること。
- APIで取得できない項目は書かないこと。推測や創作は禁止。
- テンプレ文の一律流し込みは禁止。各記事の内容に即した見出しと文章にすること。
- 既存本文は削除せず、追加のみ。タイトルとURL（スラッグ）は変更しないこと。
- テーマ型の記事は、記事本文が扱っているエリアに合わせて施設を選ぶこと。
- ローカルビルドまでで止め、プッシュ・デプロイは行わないこと。完了後は対象ごとに「追加見出し・追加文字数・比較表の施設数と施設名」を項目別に報告すること。

## 対象15件（全て /posts/<slug>/）
1. aso-uchinomaki-onsen-caldera-view-hotels-guide（熊本県・阿蘇内牧温泉）
2. nagoya-station-walking-distance-business-guide（愛知県・名古屋駅周辺）
3. hotel-open-air-bath-ocean-view-guide（テーマ型：露天風呂・オーシャンビュー。本文のエリアに合わせる）
4. autumn-kanto-takao-japanese-chestnut-guide（東京都・高尾）
5. autumn-kansai-kyoto-ginkgo-temple-guide（京都府）
6. autumn-chubu-irago-cabbage-guide（愛知県・伊良湖）
7. autumn-hokuriku-wajima-squid-guide（石川県・輪島）
8. autumn-tohoku-sendai-oyster-seafood-guide（宮城県・仙台）
9. autumn-kyushu-aso-akagyu-beef-guide（熊本県・阿蘇）
10. autumn-chugoku-hiroshima-lemon-sweets-guide（広島県）
11. autumn-kyushu-miyazaki-chicken-nanban-guide（宮崎県）
12. autumn-shikoku-kochikatsuo-tataki-guide（高知県）
13. autumn-chugoku-yonago-kaike-crab-guide（鳥取県・米子皆生）
14. autumn-hokuriku-fukui-crab-kani-guide（福井県）
15. autumn-tohoku-yamagata-shonai-pear-guide（山形県・庄内）

※待ち行列の途中にあった rakuten-travel-5-0-day-coupon-strategy-guide と noto-offers-coupon は、クーポン・サービス解説ページのため対象外（宿データを無理に足さない）。
