# 旅宿クラウド 第21弾（「固有名詞の複合」追加の全記事展開・記事バッチ2）

記事の待ち行列（本文の薄い順）の次の15件です。条件は第16弾〜第20弾と完全に同一です。ローカルビルドまでで止め、プッシュ・デプロイ・IndexNowは行わないこと。途中報告は不要、全て終わってから項目別に一括報告すること。

## 絶対条件（従来と同一）
1. データは必ず楽天APIを都度直接叩いて最新取得すること。過去の取得データや記憶で書いてはいけない。
2. 取得証跡を報告に必須で付けること。ページごとに「APIを叩いた日時／取得した施設の一覧（楽天の施設IDと宿名）／取得した主要データ（最安料金・口コミ評価）」を一覧で出し、証跡JSONファイルも保存すること（ファイル名は scratch_r21_rakuten_evidence.json）。
3. APIで取得できなかった項目は書かない。推測や創作で埋めない。
4. テンプレの流し込み禁止。追加する節の文章はページごと・施設ごとに固有の内容にすること。
5. 既存本文の削除・書き換えはしない（追加のみ）。タイトルとURLは変更しない。
6. **その記事が扱う地域内の施設だけを載せること。** キーワード検索で地域外の施設が混ざって返ってきた場合は、住所を確認して除外すること。
7. 対象ページが存在しない場合や、宿ガイドではないページ（クーポン・サービスの解説など）の場合は、無理に宿データを足さず、理由を付けて報告すること。

## 対象ページ（15件、全て /posts/<slug>/）
1. autumn-chugoku-matsutake-shimane-guide
2. biwako-resort-hotel-guide
3. autumn-koshinetsu-apple-sweets-guide
4. autumn-hokuriku-sweet-shrimp-guide
5. autumn-kansai-tajima-beef-guide
6. autumn-kanto-chiba-kamogawa-seafood-guide
7. autumn-tohoku-iwate-salmon-gourmet-guide
8. family-welcome-baby-guide
9. kirishima-akamatsuso-onsen-minshuku-guide
10. autumn-tokai-iseebi-gourmet-guide
11. autumn-tohoku-maitake-beef-guide
12. autumn-kyushu-iseebi-gourmet-guide
13. tanada-onsen-infinity-bath-japan-guide
14. autumn-chugoku-crab-gourmet-guide
15. autumn-kansai-wakayama-mikan-kue-guide

## 追加する内容（従来と同一）
- その土地の主要な温泉地・駅・観光地の固有名詞を見出しに含む節を追加する。
- 楽天APIで取得した実データ（最安料金、口コミ評価と件数、アクセス、施設の特徴など、APIで確認できた項目のみ）で、代表施設の比較表または施設ごとの解説を書く。
- その土地ならではの具体的な困りごとへの回答の節を、裏付けが取れる範囲で追加する。

## 報告に含めること
- ページごとに: 追加した見出しの一覧、追加文字数、追加した比較表の有無、取得証跡。
- ベースライン維持の確認値が第15弾の合格値から崩れていないこと。
