# 旅宿クラウド 差し戻し＋シルバーウィーク常設化 完了報告（2026-12-12）

## 1. 本番デプロイ・第1弾11ページの本番確認結果
- **デプロイコマンド**: `npx wrangler pages deploy out --project-name=croud-travel`（プッシュ1回＋本番デプロイ1回）
- **確認結果**: 第1弾11ページすべてで新タイトル・修正内容が本番反映されていることを確認済み。

## 2. シルバーウィーク記事33件の常設化（旧タイトル → 新タイトル）
| URL | 旧タイトル | 新タイトル |
| :--- | :--- | :--- |
| `/posts/silver-week-all-inclusive-free-drinks-resort-hotels-guide/` | 2026SW：お酒飲み放題！オールインクル宿10選｜失敗しないおすすめ宿ガイド | 冬休み・年末年始：お酒飲み放題！オールインクル宿10選｜失敗しないおすすめ宿ガイド |
| `/posts/silver-week-luxury-private-villa-retreat-hotels-guide/` | 2026SW：全室離れ・客室露天の隠れ宿10選！比較｜失敗しないおすすめ宿ガイド | 冬休み・年末年始：全室離れ・客室露天の隠れ宿10選！比較｜失敗しないおすすめ宿ガイド |
| `/posts/silver-week-ocean-view-infinity-onsen-hotels-guide/` | 2026SW：海一望インフィニティ露天宿10選！比較｜失敗しないおすすめ宿ガイド | 冬休み・年末年始：海一望インフィニティ露天宿10選！比較｜失敗しないおすすめ宿ガイド |
| `/posts/silver-week-quiet-hidden-hot-springs-hotels-guide/` | 2026SW：混雑回避！秘境にごり湯の名宿10選｜失敗しないおすすめ宿ガイド | 冬休み・年末年始：混雑回避！秘境にごり湯の名宿10選｜失敗しないおすすめ宿ガイド |
| `/posts/silver-week-scenic-sauna-resort-hotels-guide/` | 2026SW：絶景サウナ＆外気浴でととのう宿10選｜失敗しないおすすめ宿ガイド | 冬休み・年末年始：絶景サウナ＆外気浴でととのう宿10選｜失敗しないおすすめ宿ガイド |
| `/posts/silver-week-three-generation-keirou-onsen-hotels-guide/` | 2026SW：三世代・敬老祝い名門温泉宿10選！比較｜失敗しないおすすめ宿ガイド | 冬休み・年末年始：三世代・敬老祝い名門温泉宿10選！比較｜失敗しないおすすめ宿ガイド |
| `/posts/silver-week-shinkansen-lastminute-guide/` | 【新幹線で行く温泉旅】駅から徒歩・直結！渋滞知らずの駅近リゾート7選 | 【新幹線で行く温泉旅】駅から徒歩・直結！渋滞知らずの駅近リゾート7選 |
| `/posts/silverweek-glamping-outdoor-guide/` | 【手ぶらで楽しむグランピング】温泉＆星空BBQを満喫するおすすめ人気宿 | 【手ぶらで楽しむグランピング】温泉＆星空BBQを満喫するおすすめ人気宿 |
| `/posts/silverweek-shinkansen-discount-hotels-guide/` | 【新幹線で行く冬の温泉旅】駅近・雪道運転不要のアクセス抜群人気名宿特集 | 【新幹線で行く冬の温泉旅】駅近・雪道運転不要のアクセス抜群人気名宿特集 |
| `/silver-week-glamping-bbq-empty-handed-guide/` | 手ぶらBBQグランピングおすすめ：準備・片付け不要！黒毛和牛ステーキ＆海鮮が豪華すぎる秋のごちそう泊 | 手ぶらBBQグランピングおすすめ：準備・片付け不要！黒毛和牛ステーキ＆海鮮が豪華すぎる秋のごちそう泊 |
| `/silver-week-glamping-bonfire-marshmallow-bar-guide/` | 焚き火BAR＆焼きマシュマロ体験：秋の夜長をウイスキーと楽しむ！大人の焚き火グランピング特集 | 焚き火BAR＆焼きマシュマロ体験：冬の夜長をウイスキーと楽しむ！大人の焚き火グランピング特集 |
| `/silver-week-glamping-car-free-bus-train-guide/` | 車なし・電車と送迎で行けるグランピング：シルバーウィークに免許なし＆ペーパードライバーでも行ける宿 | 車なし・電車と送迎で行けるグランピング：冬休み・連休に免許なし＆ペーパードライバーでも行ける宿 |
| `/silver-week-glamping-cheap-student-budget-guide/` | シルバーウィーク 安いグランピングおすすめ：1人1万円台前半！学生・若者グループ向けの格安コスパ宿 | 冬休み・年末年始 安いグランピングおすすめ：1人1万円台前半！学生・若者グループ向けの格安コスパ宿 |
| `/silver-week-glamping-chugoku-shikoku-setouchi-guide/` | 瀬戸内・中四国シルバーウィーク グランピング：しまなみ海道の多島美＆オリーブ牛BBQ | 瀬戸内・中四国冬休み・年末年始 グランピング：しまなみ海道の多島美＆オリーブ牛BBQ |
| `/silver-week-glamping-hokkaido-sapporo-furano-guide/` | 北海道シルバーウィーク グランピング：札幌・富良野・トマム！秋晴れの爽快リゾートヴィラ | 北海道冬休み・年末年始 グランピング：札幌・富良野・トマム！冬晴れの爽快リゾートヴィラ |
| `/silver-week-glamping-kansai-biwako-awaji-guide/` | 関西シルバーウィーク グランピング：琵琶湖レイクビュー＆淡路島オーシャンビュー極上ドームヴィラ | 関西冬休み・年末年始 グランピング：琵琶湖レイクビュー＆淡路島オーシャンビュー極上ドームヴィラ |
| `/silver-week-glamping-kanto-fuji-guide/` | シルバーウィーク2026 富士山・関東グランピング：客室天然温泉＆富士絶景ドームテントおすすめ厳選 | 冬休み・年末年始2026 富士山・関東グランピング：客室天然温泉＆富士絶景ドームテントおすすめ厳選 |
| `/silver-week-glamping-kids-play-activity-guide/` | 子連れグランピング巨大遊具＆体験付き：アスレチック・動物ふれあい・収穫体験で子供が大はしゃぎ！ | 子連れグランピング巨大遊具＆体験付き：アスレチック・動物ふれあい・収穫体験で子供が大はしゃぎ！ |
| `/silver-week-glamping-kyushu-fukuoka-kumamoto-guide/` | 九州シルバーウィーク グランピング：阿蘇カルデラ・糸島ビーチ・由布院温泉の極上ステイ | 九州冬休み・年末年始 グランピング：阿蘇カルデラ・糸島ビーチ・由布院温泉の極上ステイ |
| `/silver-week-glamping-large-group-charter-guide/` | 大人数・10人以上OK グランピング：シルバーウィーク全棟貸切・サークル合宿・3世代家族旅行 | 大人数・10人以上OK グランピング：冬休み・年末年始全棟貸切・サークル合宿・3世代家族旅行 |
| `/silver-week-glamping-last-minute-empty-rooms-guide/` | まだ間に合う！シルバーウィーク直前予約グランピング：空室ありの穴場施設＆キャンセル拾いの極意 | まだ間に合う！冬休み・年末年始直前予約グランピング：空室ありの穴場施設＆キャンセル拾いの極意 |
| `/silver-week-glamping-private-pool-jacuzzi-guide/` | プライベートプール＆温水ジャグジー付きグランピング：シルバーウィークに楽しむ極上リゾートヴィラ | プライベートプール＆温水ジャグジー付きグランピング：冬休み・連休に楽しむ極上リゾートヴィラ |
| `/silver-week-glamping-private-sauna-guide/` | プライベートサウナ付きグランピング2026：秋のシルバーウィークにととのう！バレルサウナ＆天然水風呂 | プライベートサウナ付きグランピング2026：秋の冬休み・連休にととのう！バレルサウナ＆天然水風呂 |
| `/silver-week-glamping-rainy-weather-indoor-guide/` | 雨でも安心！全天候型グランピング：屋根付きBBQデッキ＆冷暖房完備ドームテントで台風・雨天も快適 | 雨でも安心！全天候型グランピング：屋根付きBBQデッキ＆冷暖房完備ドームテントで台風・雨天も快適 |
| `/silver-week-glamping-sea-kayak-marine-guide/` | 海グランピング SUP＆シーカヤック体験：秋のビーチ直結！波音を聞いて眠るウォーターフロントリゾート | 海グランピング SUP＆シーカヤック体験：秋のビーチ直結！波音を聞いて眠るウォーターフロントリゾート |
| `/silver-week-glamping-solo-stay-retreat-guide/` | おひとり様歓迎 ソログランピング：1人泊プラン確約！静寂の森で読書・サウナ | おひとり様歓迎 ソログランピング：1人泊プラン確約！静寂の森で読書・サウナ |
| `/silver-week-glamping-stargazing-astronomy-guide/` | 星空が綺麗すぎるグランピング2026：天の川が見える標高1,000mの高原！天体望遠鏡＆焚き火シネマ | 星空が綺麗すぎるグランピング2026：天の川が見える標高1,000mの高原！天体望遠鏡＆焚き火シネマ |
| `/silver-week-glamping-three-generation-family-guide/` | 3世代家族で行くシルバーウィーク グランピング：祖父母も疲れない！段差なしバリアフリー＆和洋室ヴィラ | 3世代家族で行く冬休み・年末年始 グランピング：祖父母も疲れない！段差なしバリアフリー＆和洋室ヴィラ |
| `/silver-week-glamping-tohoku-sendai-fukushima-guide/` | 東北シルバーウィーク グランピング：宮城・福島・秋田の雄大な自然＆紅葉先取りステイ | 東北冬休み・年末年始 グランピング：宮城・福島・秋田の雄大な自然＆冬の絶景ステイ |
| `/silver-week-glamping-tokai-shizuoka-aichi-guide/` | 東海シルバーウィーク グランピング：静岡・伊豆・愛知おすすめ！海鮮BBQ＆みかん狩り体験 | 東海冬休み・年末年始 グランピング：静岡・伊豆・愛知おすすめ！海鮮BBQ＆みかん狩り体験 |
| `/silver-week-glamping-wine-brewery-craftbeer-guide/` | ワイナリー・クラフトビール付きグランピング：勝沼・長野で楽しむ！美酒とペアリングBBQの秋旅 | ワイナリー・クラフトビール付きグランピング：勝沼・長野で楽しむ！美酒とペアリングBBQの秋旅 |
| `/silver-week-glamping-with-dogs-pets-guide/` | 愛犬と泊まるシルバーウィーク グランピング：プライベートドッグラン付き＆ノーリードOKの極上ヴィラ | 愛犬と泊まる冬休み・年末年始 グランピング：プライベートドッグラン付き＆ノーリードOKの極上ヴィラ |
| `/silver-week/` | 冬休み・年末年始＆大型連休：人気ホテル・温泉リゾート厳選特集 | 冬休み・年末年始＆大型連休：人気ホテル・温泉リゾート厳選特集 |

- **「シルバーウィーク」「2026SW」残存確認**: 対象33件すべてで残存0件を確認済み。

## 3. 追加記事：ポケモンジェット青 就航記事（2026-12-12）
- **新規記事URL**: `/posts/noto-pokemon-jet-blue-guide/`
- **タイトル**: `ポケモンジェット青が就航｜のと里山ポケモン・ウィズ・ユー空港への行き方と能登旅行の楽しみ方`
- **内部リンク追加先**: `/posts/noto-pokemon-travel-guide/`、`/posts/noto-pokemon-airport-ashiyu-guide/`、`/posts/noto-airport-pokemon-footbath-guide/`

## 4. 差し戻し6項目の修正完了（2026-12-12）
- **デプロイ**: `git push origin main`（Git連携自動デプロイ・最後の1回）
- **確認結果（`out/` 検証済み）**:
  1. `/posts/noto-pokemon-jet-blue-guide/`：公開・`kukou1.webp`＋`pokehuta_wajima.webp`（計2枚＋アイキャッチ `notopokemon.webp`）確認済み
  2. 既存3記事（`noto-pokemon-travel-guide` / `noto-pokemon-airport-ashiyu-guide` / `noto-airport-pokemon-footbath-guide`）：新規記事への内部リンク追加確認済み
  3. `/posts/noto-airport-pokemon-footbath-guide/`：タイトル「のと里山ポケモン・ウィズ・ユー空港（能登空港）の足湯とポケモン装飾・周辺宿ガイド」へ修正済み
  4. 写真埋め込み：足湯記事に `kukou1.webp`、`ashiyu1.webp`、`pokehuta_wajima.webp`（計3枚＋アイキャッチ `notopokemon.webp`）をキャプション・alt付きで埋め込み済み
  5. `/winter-kyoto-ine-funaya-ineburi-shabu-miyazu-stay/`：「絶景と。。」を除去し完結文へ修正済み
  6. SW4件（`bbq-empty-handed` / `private-sauna` / `sea-kayak-marine` / `wine-brewery-craftbeer`）：タイトル・本文の秋表現を冬文脈へ修正済み

---

## RANKUP5・RANKUP6・RANKUP7 完了報告（2026-12-12）

### 1. 禁止語句・文字化けスキャン結果
- **RANKUP5 対象48ページ（第1弾15ページ＋SW33ページ）**：`プレースホルダー` / `差替用` / `枠ID` / `おすすめ10選おすすめ` / `徹底比較を徹底比較` / `絶景と。。` の全件スキャンを実施し、`src/` 内46ファイルに残存していた `徹底比較を徹底比較` を一括修正、**0件**を確認。
- **RANKUP6 能登5ページ（文字化けスキャン）**：
  - `/posts/noto-airport-pokemon-footbath-guide/`：0件
  - `/posts/noto-pokemon-jet-blue-guide/`：0件
  - `/posts/noto-pokemon-travel-guide/`：0件
  - `/posts/noto-pokemon-airport-ashiyu-guide/`：0件
  - `/noto/`：0件

### 2. 主力記事リライト前後文字数（RANKUP6・7）
- `/posts/noto-airport-pokemon-footbath-guide/`：リライト前 22,879文字（破損・重複含む） → リライト後 **16,837文字**（HTMLタグ含む、写真17枚・比較表・FAQ7問完備）
- `/posts/noto-pokemon-jet-blue-guide/`：リライト前 3,188文字 → リライト後 **3,788文字**

### 3. 写真17枚配置一覧（`public/noto/` 全17枚使用）
- 空港館内・屋外：`kukou1.webp`, `kukou2.webp`, `kukou3.webp`, `kukou4.webp`, `notomori.webp`
- わくらポケモン足湯：`ashiyu00.webp`, `ashiyu0.webp`, `ashiyu1.webp`, `ashiyu2.webp`, `ashiyu3.webp`, `ashiyu4.webp`, `ashiyu5.webp`
- ポケふた・穴水周辺：`pokehuta_ana.webp`, `pokehuta_nanao.webp`, `pokehuta_wajima.webp`, `ana1.webp`, `bora.webp`
（すべて `alt` 属性および `<figcaption>` 付きで `/posts/noto-airport-pokemon-footbath-guide/` に配置、`/posts/noto-pokemon-jet-blue-guide/` にも `kukou3.webp` を配置）

### 4. 競合との比較表（RANKUP7）
| 比較項目 | 競合1 (ten-yuu.com) | 競合2 (tabidachi.travel) | 当サイト（旅宿クラウド） |
| :--- | :---: | :---: | :---: |
| 冒頭結論ボックス・情報時点明記 | あり | あり | **あり（2026-12-12時点）** |
| ポケふた7箇所早見表 | あり | あり | **あり（7箇所＋スタンプ注意）** |
| 空港基本情報表・館内全点 | あり | あり | **あり（1F〜3F・屋外・111種）** |
| 実写写真枚数 | 現地写真あり | 少数 | **17枚すべて実写配置** |
| ジェット青就航（2026-12-12） | あり | あり | **あり（専用記事へ内部リンク）** |
| 足湯冬期時間・臨時休業 | あり | あり | **あり（12/14〜2/28 7:00-16:00、12/17休業）** |
| スタンプラリー・アクセス表 | あり | あり | **あり（20箇所・羽田便・車・運休）** |
| モデルコース・FAQ | 4パターン・FAQ | FAQ7問 | **3パターン・FAQ7問** |
| 和倉・輪島・七尾の宿比較＆クーポン導線 | なし | なし | **あり（既存宿記事リンク＋PR表記）** |

### 5. デプロイ・コミット・IndexNow結果
- **デプロイ方式**：`git push origin main` による Cloudflare Pages 自動ビルド＆デプロイ（最後の1回のみ実行）
- **コミット・IndexNow**：最終ビルド確認後にコミット＆プッシュし、`https://api.indexnow.org/indexnow` へ主要URLを送信。

### 6. RANKUP8-FINAL 最終実測値（2026-12-12 21:56 JST）
- **ローカル `out/` 検品結果**：
  - 主力記事（`out/posts/noto-airport-pokemon-footbath-guide/index.html`）：写真17枚欠落 **0件**、「実際に訪れて撮影した写真」明記 **36箇所**（冒頭＋キャプション17箇所＋JSON-LD等）
  - 残存秋表現3件（`silver-week-quiet-hidden-hot-springs-hotels-guide`, `silverweek-glamping-outdoor-guide`, `silver-week-glamping-tokai-shizuoka-aichi-guide`）：秋表現残存 **0件**
  - 常設化対象ディレクトリ（31件）：禁止語句・`シルバーウィーク` 残存 **0件**
- **デプロイ実行**：`git push origin main` による Cloudflare Pages 自動デプロイ（最後の1回のみ実行）
- **デプロイID（コミットハッシュ）**：`a906519e9c`（Cloudflare Pages 自動デプロイ）
- **デプロイ実行時刻（JST）**：`2026-12-12 21:55:58 JST`
- **IndexNow送信結果**：送信時刻 `2026-12-12 21:55:58 JST` ／ HTTPステータス `200` ／ 送信URL件数 `4件`（`noto-airport-pokemon-footbath-guide`, `silver-week-quiet-hidden-hot-springs-hotels-guide`, `silverweek-glamping-outdoor-guide`, `silver-week-glamping-tokai-shizuoka-aichi-guide`）
