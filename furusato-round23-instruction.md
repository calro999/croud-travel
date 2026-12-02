# 第23弾：記事バッチ4・15件への「固有名詞の複合」節の追加

対象は以下の15件（全て /posts/<slug>/）。第22弾と全く同じ進め方・同じ絶対条件で実施すること。

## 対象（15件）
1. autumn-kansai-shiga-lake-biwa-matsutake-guide（滋賀県）
2. autumn-kyushu-unzen-maple-beef-guide（長崎県）
3. yunoko-matsubaraso-ocean-sunset-guide（熊本県）
4. hotel-private-open-air-bath-24hours-guide（テーマ型：記事本文が扱っているエリアに合わせて施設を選ぶこと）
5. noto-airport-pokemon-footbath-guide（石川県）
6. hotel-smart-tv-youtube-netflix-guide（テーマ型：同上）
7. hotel-non-smoking-clean-room-guide（テーマ型：同上）
8. sudomari-room-drinking-local-gourmet-guide（テーマ型：同上）
9. okinawa-luxury-resorts-guide（沖縄県）
10. nachikatsuura-urashima-bokido-cave-bath-guide（和歌山県）
11. yu-kiroro-luxury-condo-hokkaido-stay-guide（北海道）
12. yugawara-onsen-bungo-retreat-luxury-guide（神奈川県）
13. hotel-humidifier-air-cleaner-dry-guide（テーマ型：同上）
14. kyoto-ryokan-guide（京都府）
15. kaike-onsen-ocean-front-crab-daisen-guide（鳥取県）

## 絶対条件（第22弾と同一）
1. **必ず楽天APIを都度直接叩いて**最新データを取得すること。取得した証跡（取得日時・API種別・キーワード・施設一覧）は scratch_r23_rakuten_evidence.json に保存し、報告にも含めること。
2. **対象ページの地域内の施設だけを載せること。地域外の施設が混ざって返ってきた場合は、住所を確認して除外すること。** テーマ型の記事は、本文が扱っているエリアに合わせて施設を選ぶこと。
3. APIで取得できない項目（料金・評価など）は書かない。憶測で補わない。
4. テンプレートの流し込みは禁止。各ページの文脈に沿った固有名詞の複合（施設名・エリア名・名物等）の節にすること。
5. 既存本文は削除・改変せず、追加のみ。タイトルとURL（スラッグ）は変更しない。
6. 比較表を必ず入れること（複数施設が取得できた場合）。
7. ローカルビルドまでで止めること。プッシュ・デプロイ・IndexNowは行わない。
8. 完了後は対象ごとに「追加見出し／追加文字数／比較表の有無と施設数」を報告すること。
