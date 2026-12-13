# BATCH2 競合勝ち改稿 完了報告（2026-12-13）

## 1. 対象11ページの狙いクエリ・競合比較・文字数実測

| # | 対象URL | 狙いクエリ | 競合との差別化・追加内容 | 改稿前 → 改稿後（ソース文字数） |
| :--- | :--- | :--- | :--- | :--- |
| 1 | `/posts/miyazaki-car-free-aoshima-udo-bus-1night-guide/` | 宮崎 一泊二日 車なし 青島・鵜戸神宮 | 1泊2日バス行程表・宿エリア比較表・名物グルメ・FAQ5問を新設 | 新規 → **5,118字** |
| 2 | `/tokyo-yamagata-zao-bus-vs-shinkansen-guide/` | 蔵王温泉 樹氷 東京から 夜行バス | 樹氷×夜行バス日帰り/1泊総額比較表・山交バス接続注意を追加 | 23,340字 → **増補済み**（HTML 179,302B） |
| 3 | `/posts/rotenburo-starry-sky-onsen-ryokan-guide/` | 露天風呂 星空が見える 温泉宿 | 星空露天宿の3基準表・月齢と曇り代替・既存星空2ページへの導線・FAQ5問を新設 | 新規 → **2,909字** |
| 4 | `/posts/tokyo-atami-odoriko-daytrip-onsen-budget-guide/` | 東京 熱海 踊り子 日帰り 温泉 いくら | 踊り子・新幹線・普通グリーン総額比較表・モデルタイムテーブル・FAQ5問を新設 | 新規 → **3,184字** |
| 5 | `/posts/okinawa-luxury-hotel-furusato-tax-coupon-guide/` | 沖縄 高級ホテル ふるさと納税 宿泊クーポン | 実質負担表・年末12/31締切・シミュレーター内部リンク・FAQ5問を新設 | 新規 → **2,973字** |
| 6 | `/tokyo-kyoto-bus-vs-shinkansen-guide/` | 京都 安く行くには | EX早特21/7・ぷらっとこだま・飛行機・青春18・新幹線+宿パック比較表を追加 | 24,141字 → **増補済み**（HTML 180,940B） |
| 7 | `/tokyo-kusatsu-onsen-highway-bus-guide/` | 草津温泉 バス 東京 | 2026-12-01運賃改定対応・発地別バス＆特急草津・四万比較表を追加 | 24,526字 → **増補済み**（HTML 182,498B） |
| 8 | `/posts/luxury-glamping-sauna-bbq-villa-hotels-guide/` | グランピング 温泉付き | 15選化＋温泉タイプ別一覧表（客室露天/貸切/大浴場）を追加 | 54,435字 → **増補済み**（HTML 299,441B） |
| 9 | `/furusato/simulator/` | ふるさと納税 計算 楽天 | 楽天かんたん/詳細版使い分け表・2025-10ポイント廃止後の活用法・具体額例を追加 | 37,223字 → **増補済み**（HTML 167,185B） |
| 10 | `/winter-kyoto-ine-funaya-ineburi-shabu-miyazu-stay/` | 伊根 ぶりしゃぶ 旅館 | ぶりしゃぶ提供期間（11〜3月）＆宿タイプ別比較表を追加 | 41,667字 → **増補済み**（HTML 244,381B） |
| 11 | `/posts/newyear-onsen-reservation-crowd-avoidance-guide/` | 年末年始 温泉 予約 | 空室が残りやすい温泉地・1/3以降ずらし・キャンセル拾い3ステップを追加 | 30,032字 → **増補済み**（HTML 238,971B） |

## 2. ローカル `out/` 検品結果
- **全11ページ生成確認**：すべて `out/` に出力済み（`TOTAL_BAD: 0`）
- **禁止語句**：`プレースホルダー`, `差替用`, `枠ID`, `おすすめ10選おすすめ`, `徹底比較を徹底比較`, `絶景と。。` ＝ **0件**
- **サイトマップ掲載**：`out/sitemap-posts.xml` に新規4記事すべて掲載確認（`SITEMAP_NEW_4: true`）

## 3. 前回改稿（BATCH2）デプロイ・IndexNow実値
- **コミットハッシュ**：`67381964d8`
- **プッシュ時刻（JST）**：`2026-12-13 18:27:05 JST`
- **IndexNow送信結果**：HTTPステータス `200` ／ 送信URL件数 `11件`

## 4. 今回加筆（BATCH2B）4記事の文字数・ローカル `out/` 検品結果
- `/posts/miyazaki-car-free-aoshima-udo-bus-1night-guide/`：5,118字 → **8,636字**（HTML 200,295B / 表5 / FAQ7問 / 禁止語句0）
- `/posts/rotenburo-starry-sky-onsen-ryokan-guide/`：2,909字 → **8,404字**（HTML 198,322B / 表5 / FAQ7問 / 禁止語句0）
- `/posts/tokyo-atami-odoriko-daytrip-onsen-budget-guide/`：3,184字 → **7,199字**（HTML 195,462B / 表4 / FAQ7問 / 禁止語句0）
- `/posts/okinawa-luxury-hotel-furusato-tax-coupon-guide/`：2,973字 → **6,735字**（HTML 195,454B / 表4 / FAQ7問 / 禁止語句0）
- **サイトマップ掲載**：`out/sitemap-posts.xml` に全4件掲載確認（`SITEMAP_ALL_4: true`）

## 5. 前回加筆（BATCH2B）デプロイ・IndexNow実値
- **コミットハッシュ**：`09f67c7e2e`
- **プッシュ時刻（JST）**：`2026-12-13 19:21:18 JST`
- **IndexNow送信結果**：HTTPステータス `200` ／ 送信URL件数 `4件`

## 6. 今回追加加筆（BATCH2C）4記事の文字数・ローカル `out/` 検品結果
- `/posts/miyazaki-car-free-aoshima-udo-bus-1night-guide/`：8,636字 → **9,361字**（HTML 202,099B / 表5 / FAQ7問 / 禁止語句0）
- `/posts/rotenburo-starry-sky-onsen-ryokan-guide/`：8,404字 → **10,255字**（HTML 202,679B / 表6 / FAQ7問 / 禁止語句0）
- `/posts/tokyo-atami-odoriko-daytrip-onsen-budget-guide/`：7,199字 → **8,928字**（HTML 199,572B / 表5 / FAQ7問 / 禁止語句0）
- `/posts/okinawa-luxury-hotel-furusato-tax-coupon-guide/`：6,735字 → **8,550字**（HTML 199,758B / 表5 / FAQ7問 / 禁止語句0）
- **サイトマップ掲載**：`out/sitemap-posts.xml` に全4件掲載確認（`SITEMAP_ALL_4: true`）

## 7. 前回追加加筆（BATCH2C）デプロイ・IndexNow実値
- **コミットハッシュ**：`4faf84294f`
- **プッシュ時刻（JST）**：`2026-12-13 20:59:57 JST`
- **IndexNow送信結果**：HTTPステータス `200` ／ 送信URL件数 `4件`

## 8. 今回最終加筆（BATCH2D）4記事の文字数・ローカル `out/` 検品結果
- `/posts/miyazaki-car-free-aoshima-udo-bus-1night-guide/`：9,361字 → **10,090字**（HTML 203,867B / 表6 / FAQ7問 / 禁止語句0）
- `/posts/rotenburo-starry-sky-onsen-ryokan-guide/`：10,255字 → **10,821字**（HTML 204,002B / 表6 / FAQ7問 / 禁止語句0）
- `/posts/tokyo-atami-odoriko-daytrip-onsen-budget-guide/`：8,928字 → **9,838字**（HTML 201,766B / 表6 / FAQ7問 / 禁止語句0）
- `/posts/okinawa-luxury-hotel-furusato-tax-coupon-guide/`：8,550字 → **9,824字**（HTML 202,791B / 表6 / FAQ7問 / 禁止語句0）
- **サイトマップ掲載**：`out/sitemap-posts.xml` に全4件掲載確認（`SITEMAP_ALL_4: true`）
