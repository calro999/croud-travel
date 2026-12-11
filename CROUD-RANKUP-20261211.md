# 旅宿クラウド アクセス上位への案件差し込み＋順位底上げ 2026-12-11

## 根拠データ（GSC過去28日 2026-11-12〜12-09、合計クリック8・表示307・平均順位47.1）
上位ページ（クリック/表示/順位）:
- /furusato/simulator/ 0/24/12.7（表示1位）
- /autumn-leaves/ 0/15/90.7
- /posts/newyear-onsen-reservation-crowd-avoidance-guide/ 0/10/68.5
- /tokyo-kusatsu-onsen-highway-bus-guide/ 0/9/63.4
- /posts/cave-bath-geothermal-secret-onsen-hotels-guide/ 0/7/64.7
- /posts/japan-onsen-ranking-best-hotels-guide/ 0/6/66.0
- /noto-offers-coupon/ 0/5/4.4、/rakuten-travel-sale-coupon/ 0/4/1.0
順位8〜30位・表示10以上のクエリは無し。底上げは上位ページの内部リンクと案件導線強化で行う。

## 作業1: じゃらんnet差し込み（PR表記付き）
じゃらんnet（旅宿クラウド用コード）: https://px.a8.net/svt/ejp?a8mat=4BIO5B+CONU42+14CS+64JTE
条件: PR表記はファーストビュー内、rel="nofollow sponsored noopener"。宿・ホテル予約への誘導文脈で置くこと（アプリ訴求はNG）。
対象（既にじゃらんリンクが入っている記事は重複追加しない）:
- posts/newyear-onsen-reservation-crowd-avoidance-guide
- posts/cave-bath-geothermal-secret-onsen-hotels-guide
- posts/japan-onsen-ranking-best-hotels-guide
- tokyo-kusatsu-onsen-highway-bus-guide（ページ形式に合わせて）
各記事の末尾近くにブロック＋じゃらんリンク1箇所。既存のPR表記がある記事はそれを活かす。

## 作業2: 内部リンク強化（底上げ）
- ふるさと納税関連記事・温泉記事から /furusato/simulator/ へ内部リンクを3件以上追加（表示1位・12.7位の底上げ）。シミュレーターのタイトルは絶対に変更しない。
- 温泉・宿関連記事から /rakuten-travel-sale-coupon/ と /noto-offers-coupon/ へ内部リンクを追加（順位1.0位・4.4位の受け皿強化）。
- /autumn-leaves/ へ関連記事（紅葉・秋旅）から内部リンクを2件以上追加。

## 作業3: FAQ加筆
- posts/japan-onsen-ranking-best-hotels-guide にFAQ 3問（温泉地の選び方・予約時期・混雑回避）を追加。既にFAQがあれば不足分のみ。
- 実在しない宿・料金・クーポン条件を書かない。楽天APIが必要な箇所は必ず楽天APIを都度直接叩いて実データを使う。

## 共通ルール
- 読者に見える文面にプレースホルダー・差替用・広告枠ID・枠ID等のメタ情報を絶対に入れない。
- 既存記事の本文・見出し順序を壊さない。追加は末尾ブロックと内部リンクのみ。
- コミット→プッシュ→IndexNow送信（キー croudtravelindexnow2026、変更URLのみ）まで1セット。未コミットを残さない。
- 完了報告: 変更ファイル一覧、じゃらん差し込み記事数、内部リンク追加件数、コミットハッシュ、IndexNow結果。
