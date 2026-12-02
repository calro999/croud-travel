# 第27弾（記事15件）＋第25・26弾の本番反映リカバリの指示書

## 作業A：第25弾＋第26弾の本番反映（最優先）

実測で判明した事実です。

- 第25弾のコミット 0468b1f7cc は origin/main にプッシュ済みです（ローカルとリモートは一致）。
- しかし本番（croud-travel.pages.dev）の第25弾対象15ページは、今も第25弾の追加分が入っていない旧版のままです。
- つまり、ビルドまたはデプロイが失敗している可能性が高いです。「HTTP 200が返る」ことは旧ビルドが動いているだけなので、反映の証拠にはなりません。

対応してください。

1. Cloudflare Pages（またはGitHub Actions）の最新ビルド／デプロイの状態を確認し、失敗していればログで原因を特定して修正すること
2. 第26弾の変更もコミットし、第25弾＋第26弾を本番へ反映すること
3. 反映の確認は、対象ページの本番の本文文字数がローカルの検証値と一致することで行うこと（例：第25弾 kusatsu 6718字、第26弾 fukuoka-tonkotsu 6899字）
4. 反映後に IndexNow へ全URLを送信すること
5. ビルド失敗の原因と修正内容を報告に必ず含めること

## 作業B：第27弾（待ち行列の次の15件、ローカルまで）

対象は以下の15件です（待ち行列の実在行から選定済み）。絶対条件は従来通りです。

1. autumn-tokai-shizuhama-maguro-guide（静岡県）
2. chiba-famous-boso-seafood-sake-hotels-guide（千葉県）
3. ligare-kasugano-nara-park-todaiji-guide（奈良県奈良市）
4. tsuwano-iwamiginzan-historic-inn-hotels-guide（島根県）
5. mie-famous-matsusaka-beef-ise-sake-hotels-guide（三重県）
6. saga-famous-sagagyu-squid-sake-hotels-guide（佐賀県）
7. autumn-kansai-shirahama-kue-guide（和歌山県）
8. hakodate-famous-things-gourmet-hotels-guide（北海道）
9. autumn-kyushu-yufuin-bungogyu-hanare-guide（大分県）
10. candeo-hotels-omiya-sky-spa-guide（埼玉県）
11. zao-ginzan-akyu-matsushima-naruko-tohoku-onsen-guide（宮城県・山形県）
12. ishikawa-famous-nodoguro-notogyu-sake-hotels-guide（石川県）
13. autumn-hokuriku-kanazawa-sweet-shrimp-guide（石川県）
14. okayama-famous-peach-muscat-sake-hotels-guide（岡山県）
15. kumamoto-famous-basashi-akaushi-sake-hotels-guide（熊本県）

### 絶対条件（従来通り）
- 楽天APIを都度直接叩いて最新データを取得すること。取得証跡は scratch_r27_rakuten_evidence.json に保存し、報告に含めること
- 対象ページの地域内の施設だけを載せること。地域外の施設は住所を確認して除外すること
- テンプレートの一律流し込みは禁止。記事ごとに固有名詞の複合の節を作ること
- APIで取得できない項目は書かないこと
- 既存本文は保持し、追加のみ。タイトルとURL（スラッグ）は変更しないこと
- 対象が存在しない場合や実施できない場合は、黙って飛ばさず報告に必ず明記すること
- ローカルビルドまでで止めること（この作業分はプッシュ・デプロイしない）

## 報告
作業Aは「ビルド失敗の原因・修正内容・本番反映の確認結果（対象ページの本番文字数）」、作業Bは記事ごとに「追加文字数・比較表の有無・採用施設名」を報告してください。
