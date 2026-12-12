# 旅宿クラウド 検品差し戻し 2026-12-12 19:17 本番実測

第1弾11ページとシルバーウィーク33件は本番反映を確認した。ただし以下が未反映・欠陥。すべて直してから、デプロイは最後に1回だけ。ローカルビルド成果物で全件確認してからデプロイし、デプロイ後に本番URLを実際に取得して確認してから報告すること。報告は RANKUP2-20261212-REPORT.md に追記。

## 未反映（本番実測で確認）
1. 新規記事 /posts/noto-pokemon-jet-blue-guide/ が本番404。RANKUP3-INSTRUCTION-20261212.md の通りに公開すること。
2. 既存3記事（noto-pokemon-travel-guide／noto-pokemon-airport-ashiyu-guide／noto-airport-pokemon-footbath-guide）に新規記事への内部リンクが無い。追加すること。
3. 足湯記事 /posts/noto-airport-pokemon-footbath-guide/ のタイトル脱字「能登空港：と里山空港の足湯…」が未修正。正式名「のと里山ポケモン・ウィズ・ユー空港」を含むタイトルに直すこと。
4. 写真が未復活。public/noto/ の kukou1-4.webp、ashiyu0/00/1-5.webp、pokehuta_ana/nanao/wajima.webp、notopokemon.webp を、新規ポケモンジェット記事と足湯記事に文脈に合わせてキャプション・alt付きで埋め込むこと。写真の中身を確認してから貼ること。

## 欠陥（本番実測で確認）
5. 伊根記事 /winter-kyoto-ine-funaya-ineburi-shabu-miyazu-stay/ のメタディスクリプションに「絶景と。。」が残っている。文が完結する説明文に書き直すこと。
6. シルバーウィーク常設化33件のうち、タイトルに秋表現が残る4件を冬文脈に直すこと:
   - /silver-week-glamping-bbq-empty-handed-guide/「秋のごちそう泊」
   - /silver-week-glamping-private-sauna-guide/「秋の冬休み・連休」
   - /silver-week-glamping-sea-kayak-marine-guide/「秋のビーチ直結」
   - /silver-week-glamping-wine-brewery-craftbeer-guide/「BBQの秋旅」
   本文の秋前提表現も同様に確認して直すこと（秋田など地名は対象外）。

## 報告に書くこと
- デプロイコマンドと実行時刻
- 上記6項目それぞれの本番確認結果（URLと新タイトル／写真の埋め込み枚数）
- IndexNow送信結果（対象URL分）
