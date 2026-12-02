# 第28弾の再実施＋第29弾（記事15件）の指示書

## 作業A：第28弾の再実施（記事への反映）

実測で判明した事実です。

- 楽天APIの取得と証跡（scratch_r28_rakuten_evidence.json）の保存は行われていました。施設データも本物です。
- しかし、**記事への節の追加が生成物に反映されていません**。対象15件すべて、生成物の本文文字数が本番と完全一致（純増0）で、証跡の施設名も本文に入っていません。

再実施してください。証跡はこのサイクルで取得した新鮮なものなので、APIの再取得は不要です。保存済みの証跡を使ってください。

完了条件（この2点を自分で確認してから報告すること。確認できない場合は未完了として報告すること）：
1. 生成物 out/posts/<対象スラッグ>/index.html の本文に、証跡の施設名が含まれていること
2. 本文文字数が現在の本番より増えていること

そのほかの絶対条件は従来通りです（地域内の施設のみ、テンプレート流し込み禁止、既存本文は保持して追加のみ、タイトルとURLは変更しない）。ローカルビルドまでで止めること。

## 作業B：第29弾（待ち行列の次の15件）

対象は以下の15件です（待ち行列の実在行から選定済み）。rakuten-furusato-travel は宿ガイドではないため今回も対象外です。

1. summer-vacation-autumn-holidays-lastminute-hotels-guide（テーマ型）
2. silverweek-shinkansen-discount-hotels-guide（テーマ型）
3. wakayama-famous-kue-maguro-sake-hotels-guide（和歌山県）
4. autumn-tokai-hida-beef-matsutake-guide（岐阜県・飛騨）
5. ibaraki-famous-natta-angko-sake-hotels-guide（茨城県）
6. tokushima-famous-naruto-sudachi-sake-hotels-guide（徳島県）
7. theme-glamping-bonfire-dome-tent-guide（テーマ型）
8. okunikko-yumoto-onsen-sulfur-springs-guide（栃木県奥日光）
9. autumn-kanto-matsutake-gourmet-guide（関東・テーマ型）
10. kagoshima-famous-kurobuta-shochu-hotels-guide（鹿児島県）
11. hokkaido-summer-resorts-guide（北海道・テーマ型）
12. hotel-wifi-speed-remote-work-guide（テーマ型）
13. nara-specialty-gourmet-hotels-guide（奈良県）
14. furano-biei-famous-things-hotels-guide（北海道富良野・美瑛）
15. hanamaki-onsen-rose-bath-kenji-guide（岩手県花巻温泉）

### 絶対条件（従来通り）
- 楽天APIを都度直接叩いて最新データを取得すること。取得証跡は scratch_r29_rakuten_evidence.json に保存し、報告に含めること。証跡には施設の住所も記録すること
- 対象ページの地域内の施設だけを載せること。地域外の施設は住所を確認して除外すること
- テンプレートの一律流し込みは禁止。記事ごとに固有名詞の複合の節を作ること
- APIで取得できない項目は書かないこと
- 既存本文は保持し、追加のみ。タイトルとURL（スラッグ）は変更しないこと
- 対象が存在しない場合や実施できない場合は、黙って飛ばさず報告に必ず明記すること
- ローカルビルドまでで止めること（この作業分はプッシュ・デプロイしない）

## 報告
作業Aは記事ごとに「追加文字数・生成物で確認した施設名」、作業Bは記事ごとに「追加文字数・比較表の有無・採用施設名」を報告してください。
