# 旅宿クラウド 第22弾（「固有名詞の複合」追加の全記事展開・記事バッチ3）

記事の待ち行列（本文の薄い順）の次の15件です。条件は第16弾〜第21弾と完全に同一です。ローカルビルドまでで止め、プッシュ・デプロイ・IndexNowは行わないこと。途中報告は不要、全て終わってから項目別に一括報告すること。

## 絶対条件（従来と同一）
1. データは必ず楽天APIを都度直接叩いて最新取得すること。過去の取得データや記憶で書いてはいけない。
2. 取得証跡を報告に必須で付けること。ページごとに「APIを叩いた日時／取得した施設の一覧（楽天の施設IDと宿名）／取得した主要データ（最安料金・口コミ評価）」を一覧で出し、証跡JSONファイルも保存すること（ファイル名は scratch_r22_rakuten_evidence.json）。
3. APIで取得できなかった項目は書かない。推測や創作で埋めない。
4. テンプレの流し込み禁止。追加する節の文章はページごと・施設ごとに固有の内容にすること。
5. 既存本文の削除・書き換えはしない（追加のみ）。タイトルとURLは変更しない。
6. **その記事が扱う地域内の施設だけを載せること。** キーワード検索で地域外の施設が混ざって返ってきた場合は、住所を確認して除外すること。テーマ型の記事（オールインクルーシブ、部屋食、家族向けプール等）は、記事本文が扱っているエリアに合わせて施設を選ぶこと。
7. 対象ページが存在しない場合や、宿ガイドではないページ（クーポン・サービスの解説など）の場合は、無理に宿データを足さず、理由を付けて報告すること。

## 対象ページ（15件、全て /posts/<slug>/）
1. resort-oita-yufuin-bungogyu-asagiri-guide
2. autumn-hokuriku-toyama-himi-buri-guide
3. silverweek-sameday-lastminute-vacancy-guide
4. daisen-resort-hotel-guide
5. theme-all-inclusive-drink-unlimited-onsen-guide
6. autumn-kyushu-amakuza-kurumaebi-guide
7. hakone-onsen-rotenburo-room-guide
8. biwako-matsunoura-bettei-pet-luxury-guide
9. kusatsu-onsen-rotenburo-guide
10. autumn-kyushu-kagoshima-kurobuta-guide
11. ryokan-room-dining-private-meal-guide
12. autumn-hokuriku-wajima-noto-beef-guide
13. spring-vacation-family-pool-onsen-guide
14. ikaho-onsen-stone-steps-golden-bath-guide
15. disney-hotels-api-guide

（待ち行列の途中にあった rakuten-bonus-program、rakuten-cars-coupon、summer-sale-2026、rakuten-service-debut、rakuten-5and0-luxury は、楽天のサービス・キャンペーン解説ページのため対象外とした。）

## 追加する内容（従来と同一）
- その土地の主要な温泉地・駅・観光地の固有名詞を見出しに含む節を追加する。
- 楽天APIで取得した実データ（最安料金、口コミ評価と件数、アクセス、施設の特徴など、APIで確認できた項目のみ）で、代表施設の比較表または施設ごとの解説を書く。
- その土地ならではの具体的な困りごとへの回答の節を、裏付けが取れる範囲で追加する。

## 報告に含めること
- ページごとに: 追加した見出しの一覧、追加文字数、追加した比較表の有無、取得証跡。
- ベースライン維持の確認値が第15弾の合格値から崩れていないこと。
