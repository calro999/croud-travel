# 旅宿クラウド 第7弾指示書（深掘り総点検の追加修正・第6弾と同じローカルサイクルで実施）

前提: 第6弾（J-1〜J-5）の作業を終えたら、続けて本指示を実施すること。進め方は第6弾と完全に同じ。

## 進め方（厳守）
1. 修正とローカルビルドまでで止めること。プッシュ・本番デプロイ・IndexNow送信は絶対に行わない（全項目の検証合格後、Claudeから別途指示する）。
2. 修正が終わったら、その時点で項目別の完了報告をこの会話に投稿すること。報告にはローカル生成物の出力先パスを必ず含めること。
3. 報告がない項目は未完了として扱う。未実施・部分完了はその旨を明記すること（「全項目完了」と実態が食い違う報告はこれまで何度も検出されている）。
4. 楽天関連データが必要な箇所では、必ず楽天APIを都度直接叩いて最新データを取得すること。テンプレの一律挿入、憶測でのリンク・数値の作成、実在しない情報の記載は禁止。
5. スラッグ（URL）の変更は禁止。

## K-1記事単位の広告表記（PR表記）の統一実装
- 深掘り点検の実測: 「広告」という語を含むページは全5,470件中4件のみで、開示は /about/ と /privacy/ に集約されている。楽天アフィリエイトリンクを含む全ページに、記事単位の広告表記がない状態は景品表示法（ステマ規制）上のリスク。
- 対応: アフィリエイトリンクを含む全ページのテンプレートに、記事冒頭付近（タイトル直下など読者の目に入る位置）へ広告表記を可視表示すること。文面の基準: 「※本記事にはプロモーション（広告）が含まれています。」（同等の明確な文面でも可。リンク直前だけの小さい注記ではなく、記事単位の表記とすること）
- 報告: 対象ページ数、実装したテンプレート箇所、生成HTMLで確認できるサンプルページ3件のパス。

## K-2 真の404リンク先6件の解消（第5弾の _redirects が効いていなかった件）
- 実測で今も404のリンク先（リンク元）:
1. /features/christmas-date-travel-japan ← クリスマスデート地方別6記事から
2. /posts/autumn-leaves/ ← /campaigns/autumn-gourmet-travel/ 等から
3. /furusato-tax-niseko-powder-snow-luxury-resort-stay/ ← /furusato-tax-jozankei-hoheikyo-autumn-leaves-stay/ から
4-6. 冬イルミ系3件（相模湖イルミリオン／東京ドームシティ／表参道）← /winter-travel-special/ から
- 第5弾で「public/_redirects に301を追加して処理した」とされた 1 と 2 は、本番で今も404。まず _redirects が効かなかった原因（書式・配置・デプロイ対象のいずれか）を特定して報告すること。
- 解消方法はリンク側の張り替え（実在する適切なURLへ）を基本とすること。リダイレクトで処理する場合は、ローカル生成物内の _redirects の内容と配置を証跡として報告に含め、Museが検証できるようにすること。
- 報告: 6件それぞれの対応方法と、リンク元の修正箇所一覧。

## K-3 canonical自己譲渡22件の解消
- 対象は以下の22ページ（canonicalが同エリアの兄弟記事を指している）。全件を自己参照canonicalに戻し、あわせて各ペアで内容の差別化（タイトル・導入文・見出しの角度を変え、同一エリアでも切り口が重ならないようにする）を行うこと。URL変更と301は使わない。
1. furusato-tax-aizu-urabandai-goshikinuma-autumn-stay →（現canonical先）highland-resort-french-auberge-stay
2. furusato-tax-arashiyama-togetsukyo-autumn-leaves-stay → kyoto-arashiyama-autumn-leaves-illumination-stay
3. furusato-tax-arima-zuihoji-autumn-leaves-stay → minoh-falls-arima-autumn-leaves-stay
4. furusato-tax-chogankyo-nagato-autumn-leaves-stay → nagato-yumoto-autumn-leaves-stay
5. furusato-tax-dogo-onsen-honkan-heritage-stay → dogo-onsen-historic-bath-stay
6. furusato-tax-famous-spring-waters-healing-stay → three-great-submerged-karst-springs-stay
7. furusato-tax-hiraizumi-chusonji-genbikei-autumn-stay → iwate-hanamaki-tsunagi-autumn-stay
8. furusato-tax-hiraizumi-chusonji-hanamaki-autumn-stay → iwate-hanamaki-tsunagi-autumn-stay
9. furusato-tax-ibusuki-sand-bath-autumn-stay → kaimondake-art-forest-autumn-stay
10. furusato-tax-iya-valley-autumn-leaves-stay → iya-oboke-gorge-autumn-leaves-stay
11. furusato-tax-kamikochi-shirahone-autumn-stay → kamikochi-karamatsu-shirahone-onsen-stay
12. furusato-tax-lake-biwa-metasequoia-autumn-leaves-stay → shiga-biwako-otsu-ogoto-autumn-stay
13. furusato-tax-nabari-kaochidani-autumn-stay → akame-48waterfalls-autumn-leaves-stay
14. furusato-tax-noboribetsu-onsen-buffet-gourmet-stay → noboribetsu-onsen-jigokudani-resort-stay
15. furusato-tax-shirahama-onsen-ocean-adventure-stay → shirahama-ocean-resort-luxury-stay
16. furusato-tax-shirahone-kamikochi-autumn-leaves-stay → kamikochi-karamatsu-shirahone-onsen-stay
17. furusato-tax-shosenkyo-kofu-autumn-leaves-stay → shosenkyo-yumura-autumn-leaves-stay
18. furusato-tax-shuzenji-autumn-leaves-bamboo-stay → shuzenji-atami-late-autumn-leaves-stay
19. furusato-tax-takachiho-manainotaki-autumn-leaves-stay → takachiho-autumn-leaves-gorge-stay
20. furusato-tax-unzen-jigoku-autumn-leaves-stay → unzen-autumn-leaves-stay
21. furusato-tax-unzen-onsen-jigoku-sulfur-stay → nagasaki-unzen-obama-autumn-stay
22. furusato-tax-urabandai-goshikinuma-autumn-leaves-stay → highland-resort-french-auberge-stay
- なお対象には秋タイトルのページが多く含まれる。第6弾J-2の冬化対象と重なるページは、冬化と差別化を同時に行うこと。
- 報告: 22件の一覧（ページ／canonical変更前後／差別化の内容）。

## K-4 岐阜ペアの実質重複の解消
- /posts/january-gifu-hidatakayama-10selection/ と /posts/january-gifu-takayama-10selection/ は本文ブロック23個中22個が共通し、meta説明文も完全一致する実質的な重複記事。
- 対応: 片方を切り口の異なる記事に書き換えて差別化すること（例: 一方は「飛騨高山の宿」、他方は「高山市街のモデルコース・グルメ＋宿」など）。実在データに基づく内容に限り、憶測の施設情報・数値は入れない。meta説明文も個別化する。
- 統合（片方を301）の方が妥当と判断する場合は、その案を報告に明記すること（ただし実施はしない。差別化を基本とする）。
- 報告: 書き換えた側の変更概要と、統一基準（生成HTMLからscript・style・タグを除去し空白を詰めた本文テキスト）での前後の文字数、共通ブロック数の変化。

## K-5 リダイレクト先URLへの内部リンク6,534本の正規化
- 実測: リダイレクト（301/308）される旧URLへの内部リンクが6,534本・990ページに残存している。
- 対応: 生成元のデータ側で、リンク先をリダイレクト後の最終URLへ置換すること（出力HTMLだけの後処理ではなく、再生成しても戻らない形にすること）。
- 報告: 置換件数、置換後もリダイレクト先を指す内部リンクが残っていないことの確認方法と結果。

## K-6 FAQ構造化データの適正化
- 実測: FAQPageのJSON-LDが5,011件（91.6%）に実装されている一方、可視のFAQ見出しがないページが1,960件、JSON-LDの質問文が本文に存在しないページが610件ある。
- 対応: 可視FAQがないページからはFAQPageのJSON-LDを除去すること。可視FAQがあるページは、第6弾J-5と同基準で、JSON-LDの質問文・回答文を可視FAQと一字一句同じに統一すること（可視側を正とする）。第6弾の対象と重なる範囲は統合してよい。
- 報告: 除去件数、一致化した件数、残る不一致の有無。

## K-7 地酒ページ47件（/prefectures/<県>/sakes/）の固有化
- 実測: 47件すべて約3,000字で、35件が寸分違わず2,970字。テンプレ量産クラスタになっている。
- 対応: 各ページにその県固有の内容を追加・差し替えし、内容と文字数が自然にバラけるようにすること。銘柄・酒蔵・数値などの具体情報は、根拠（楽天API・公式情報等の実データ）がある範囲でのみ記載し、根拠が取れない項目は書かないこと。憶測の銘柄名・評価の記載は禁止。
- 報告: 47件の前後の文字数一覧と、各ページで追加した固有内容の概要、具体情報の根拠の取り方。

## K-8 更新日の可視表示（テンプレート）
- 実測: 可視の「更新日」表示があるページは833件（15.2%）のみ。
- 対応: 記事テンプレートに最終更新日の可視表示を追加し、全記事ページで表示されるようにすること（表示する日付は実際のデータ上の更新日と一致させる。表示だけ新しく見せる改変は禁止）。
- 報告: 実装箇所と対象ページ数。

## K-9サイトマップ外の生存ページ154件の棚卸し
- サイトマップに載っていないのに200で生存しているページが154件ある（ルート直下の autumn-* 系25件、/posts/ 33件、その他95件、/about/ 1件。旧スラッグ族が現行記事と並存）。
- 本弾では実施せず、154件の一覧と、各ページへの推奨対応（サイトマップへ追加／現行記事へ統合し301／削除／現状維持）とその理由を報告すること。

## 完了報告の形式（第6弾と同じ）
- ローカル生成物の出力先パス
- 項目別（K-1〜K-9）の実施内容と証跡（対象一覧・前後の数値・件数）
- 未実施・部分完了の明記
- プッシュ・デプロイ・IndexNowは行わないこと（Claudeの検証と社長の確認が済むまでデプロイしない）
