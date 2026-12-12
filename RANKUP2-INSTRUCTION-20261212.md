# 旅宿クラウド 差し戻し＋シルバーウィーク常設化指示 2026-12-12

## 1. 差し戻し: 本番に反映されていない
RANKUP-20261212-REPORT.md の完了報告を受け、2026-12-12 18:44頃に変更11ページ全件を本番（croud-travel.pages.dev）で直接実測した結果、全ページが旧タイトルのままでした。例:
- /furusato/simulator/ は旧タイトル「楽天ふるさと納税シミュレーション｜年収別の控除上限額を計算」のまま
- /posts/luxury-glamping-sauna-bbq-villa-hotels-guide/ は「おすすめ10選おすすめ10選」「徹底比較を徹底比較」が残ったまま
- /winter-kyoto-ine-funaya-ineburi-shabu-miyazu-stay/ はメタディスクリプション「絶景と。。」が残ったまま

ビルド成功とプッシュだけでは完了ではありません。Cloudflare Pagesへの本番デプロイまで実行し、デプロイ後に本番URLを実際に取得して新タイトルが表示されることを自分で確認してから報告してください。デプロイ方法はプロジェクトの既存設定（wrangler / Cloudflare Pages連携）に従い、使ったコマンドとデプロイURL・IDを報告に書くこと。

## 2. シルバーウィーク記事の常設化（社長追加指示）
シルバーウィーク記事がそのままシルバーウィークとして残っているものは触ってよい、ではなく触ること。本番実測で、SW系URL全77件のうち大半は既に冬・年末年始へ転換済みでした。残っているのは以下33件です（タイトルに「2026SW」または「シルバーウィーク」が残るもの、本文に「シルバーウィーク」が残るもの）。

対象33件:
- /posts/silver-week-all-inclusive-free-drinks-resort-hotels-guide/
- /posts/silver-week-luxury-private-villa-retreat-hotels-guide/
- /posts/silver-week-ocean-view-infinity-onsen-hotels-guide/
- /posts/silver-week-quiet-hidden-hot-springs-hotels-guide/
- /posts/silver-week-scenic-sauna-resort-hotels-guide/
- /posts/silver-week-three-generation-keirou-onsen-hotels-guide/
- /posts/silver-week-shinkansen-lastminute-guide/
- /posts/silverweek-glamping-outdoor-guide/
- /posts/silverweek-shinkansen-discount-hotels-guide/
- /silver-week-glamping-bbq-empty-handed-guide/
- /silver-week-glamping-bonfire-marshmallow-bar-guide/
- /silver-week-glamping-car-free-bus-train-guide/
- /silver-week-glamping-cheap-student-budget-guide/
- /silver-week-glamping-chugoku-shikoku-setouchi-guide/
- /silver-week-glamping-hokkaido-sapporo-furano-guide/
- /silver-week-glamping-kansai-biwako-awaji-guide/
- /silver-week-glamping-kanto-fuji-guide/
- /silver-week-glamping-kids-play-activity-guide/
- /silver-week-glamping-kyushu-fukuoka-kumamoto-guide/
- /silver-week-glamping-large-group-charter-guide/
- /silver-week-glamping-last-minute-empty-rooms-guide/
- /silver-week-glamping-private-pool-jacuzzi-guide/
- /silver-week-glamping-private-sauna-guide/
- /silver-week-glamping-rainy-weather-indoor-guide/
- /silver-week-glamping-sea-kayak-marine-guide/
- /silver-week-glamping-solo-stay-retreat-guide/
- /silver-week-glamping-stargazing-astronomy-guide/
- /silver-week-glamping-three-generation-family-guide/
- /silver-week-glamping-tohoku-sendai-fukushima-guide/
- /silver-week-glamping-tokai-shizuoka-aichi-guide/
- /silver-week-glamping-wine-brewery-craftbeer-guide/
- /silver-week-glamping-with-dogs-pets-guide/
- /silver-week/

転換ルール:
- URL（slug）は変更しない。リダイレクトも不要。
- タイトル・H1・メタディスクリプション・本文中の「シルバーウィーク」「2026SW」を、文脈に合わせて「冬休み・年末年始」「連休」「冬の大型連休」等の今の季節・常設表現へ置き換える。機械的な一括置換で文が壊れる箇所は書き直す。
- 秋前提の表現（秋晴れ・紅葉先取り・秋の夜長等）が残るページは、冬の文脈に合うよう直す。ただし施設・地域固有の事実は変えない。実在しない冬のイベントや料金を作らない。
- 「2026SW：」接頭辞の6件は接頭辞を外し、冬・年末年始の言い回しに置き換える。
- 既に転換済みのSW系44件は触らない。
- 読者に見える文面にメタ情報を入れない。テンプレ流し込み禁止は前回指示と同じ。

## 3. 報告
RANKUP2-20261212-REPORT.md に以下を書く:
- 本番デプロイのコマンド・デプロイURL/ID、デプロイ後に本番で確認した新タイトル11件の一覧
- SW常設化33件の旧タイトル→新タイトル一覧、本番で「シルバーウィーク」文字列が残っていないことの確認結果（残る場合はURLと理由）
- コミットハッシュ、IndexNow送信結果（変更44URL分）
