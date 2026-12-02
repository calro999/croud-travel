# 第24弾（残り14件）指示書

第24弾は阿蘇内牧（aso-uchinomaki-onsen-caldera-view-hotels-guide）のみ実施済み・検証合格です。残り14件を以下で実施してください。前回指定したリストに実在しないスラッグが混ざっていたため、今回は待ち行列（scratch_brushup_queue.txt）の実在行から選び直しました。

## 対象14件（全て /posts/<slug>/）
1. heated-infinity-onsen-pool-spa-resort-hotels-guide（テーマ型：記事本文のエリアに合わせる）
2. hakuba-stellabella-alps-resort-guide（長野県・白馬）
3. autumn-hokkaido-otaru-herring-guide（北海道・小樽）
4. larc-link-location-travel-guide（記事の主題に合わせる。宿の記事でなければ理由を付けてスキップ）
5. autumn-koshinetsu-matsutake-shinsu-guide（長野県・信州）
6. shikotsuko-onsen-lake-view-bihada-guide（北海道・支笏湖）
7. kiyosato-yatsugatake-highland-starry-onsen-guide（山梨県・清里／八ヶ岳）
8. nishizawa-gorge-enzan-onsen-hotels-guide（山梨県・塩山／西沢渓谷）
9. family-ryokan-packing-essential-checklist-guide（持ち物チェックリスト系。宿データが合わなければ理由を付けてスキップ）
10. otaru-famous-things-gourmet-hotels-guide（北海道・小樽）
11. miyajima-famous-things-gourmet-hotels-guide（広島県・宮島）
12. hotel-free-parking-high-roof-drive-guide（テーマ型：記事本文のエリアに合わせる）
13. autumn-hokuriku-wajima-nodoguro-guide（石川県・輪島）
14. tohoku-shinkansen-silverweek-onsen-hotels-guide（テーマ型：東北新幹線沿線）

## 絶対条件（従来通り）
- 必ず楽天APIを都度直接叩いて最新データを取得すること。取得証跡（取得日時・キーワード・施設一覧）は scratch_r24_rakuten_evidence.json に追記する形で保存すること（阿蘇内牧の既存エントリは消さない）。
- 対象ページの地域内の施設だけを載せること。地域外の施設が返ってきた場合は住所を確認して除外すること。
- APIで取得できない項目（料金・評価など）は書かないこと。テンプレ文の一律挿入は禁止。
- 既存本文は追加のみ。タイトルとURL（スラッグ）は変更しないこと。
- **対象ページが存在しない場合や、対象外と判断してスキップする場合は、黙って飛ばさず、報告に必ずその旨と理由を明記すること。**
- ローカルビルドまでで止め、プッシュ・デプロイは行わないこと。
