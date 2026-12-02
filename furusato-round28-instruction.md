# 第28弾（記事15件）＋/furusato/ 外科的軽量化の指示書

## 作業A：第28弾（待ち行列の次の15件）

対象は以下の15件です（待ち行列の実在行から選定済み。数字だけのスラッグは実在が不確実なため今回も対象外）。絶対条件は従来通りです。

1. autumn-tohoku-yonezawagyu-sukiyaki-guide（山形県米沢市）
2. fukui-famous-echizen-crab-sauce-sake-hotels-guide（福井県）
3. autumn-kyushu-beppu-seafood-guide（大分県別府市）
4. nasu-famous-things-gourmet-hotels-guide（栃木県那須町）
5. autumn-kanto-gunma-ikaho-momiji-guide（群馬県伊香保温泉）
6. noboribetsu-famous-things-gourmet-hotels-guide（北海道登別市）
7. autumn-kanto-hakone-matsutake-gourmet-guide（神奈川県箱根町）
8. mud-onsen-doroyu-pack-japan-guide（テーマ型・泥温泉）
9. shinkansen-station-free-shuttle-bus-hotels-guide（テーマ型）
10. tochigi-famous-nikko-strawberry-sake-hotels-guide（栃木県日光市）
11. ibusuki-onsen-sand-bath-kaimondake-guide（鹿児島県指宿市）
12. munakata-fukutsu-hikari-no-michi-hotels-guide（福岡県宗像市・福津市）
13. autumn-hokuriku-crab-gourmet-guide（北陸・テーマ型）
14. autumn-tohoku-salmon-gourmet-guide（東北・テーマ型）
15. glamping-guide（テーマ型）

### 絶対条件（従来通り）
- 楽天APIを都度直接叩いて最新データを取得すること。取得証跡は scratch_r28_rakuten_evidence.json に保存し、報告に含めること
- 対象ページの地域内の施設だけを載せること。地域外の施設は住所を確認して除外すること
- テンプレートの一律流し込みは禁止。記事ごとに固有名詞の複合の節を作ること
- APIで取得できない項目は書かないこと
- 既存本文は保持し、追加のみ。タイトルとURL（スラッグ）は変更しないこと
- 対象が存在しない場合や実施できない場合は、黙って飛ばさず報告に必ず明記すること
- ローカルビルドまでで止めること（この作業分はプッシュ・デプロイしない）

## 作業B：/furusato/ の外科的軽量化

実測した内訳を先に共有します。

- /furusato/ は全体約887KB（バイト数）。内訳は scriptペイロード442KB・139ブロック、HTML側も約335KB equivalent です
- 通常の記事ページは全体192〜232KB・script 102〜127KB・52〜57ブロックです。つまりハブだけが通常の約3倍のコンポーネントをサーバー描画し、そのpropsが全てシリアライズされて重くなっています
- script内に施設データや価格データは埋め込まれていません。データ量ではなく「描画している項目数」が原因です
- 前回 /furusato/list/ を作った際は、ハブ側の描画量が減らなかったため痩せませんでした

今回のやり方を指定します。

- **ハブ本体（/furusato/）にサーバー描画する項目を大幅に絞ること**。ふるさと納税の記事・自治体などのリストは上位の一部だけを描画し、残りは既存の /furusato/list/ へのリンクで誘導する形にすること
- 目標は /furusato/ を500KB以下（バイト数）にすること
- 達成できない場合は、どのコンポーネントが何KB占めているかの内訳を報告すること（「できませんでした」だけの報告は不可）

## 報告
作業Aは記事ごとに「追加文字数・比較表の有無・採用施設名」、作業Bは実施内容と /furusato/ の最終サイズ（未達なら内訳）を報告してください。
