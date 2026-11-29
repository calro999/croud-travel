# 旅宿クラウド ふるさと納税 第2回全件監査・改稿前後比較レポート

実施日: 2026-11-30 / 対象: 改稿後のふるさと納税関連 全609件（旧608件＋新規1件）を再取得し、第1回監査（audit_all.csv）と全件比較
データ: audit_v2.csv（609行） / 比較元: audit_all.csv（608行）
方法: ブラウザUA付きで取得（並列4）。title・meta・表の数・FAQ有無は厳密比較。文字数はHTMLからタグ除去した概算で、抽出法の微差により±1%程度の誤差があり得る。楽天リンクはHTML内文字列の確認のみ（リンク先は開いていない）。Yahoo短縮リンクは開いていない。

## 総括

**「表・meta・FAQ」の機械的整備はほぼ完遂。一方「タイトル変更」と「冬への季節差し替え」はほぼ未実施。**

| 指標 | 改稿前 | 改稿後 | 判定 |
|---|---|---|---|
| 対象件数 | 608件 | 609件（新規ガイド1件追加） | ― |
| HTTP 200 | 608件 | 609件全て200 | ✅ |
| 表（table）が無い記事 | 371件 | **2件**（369件が0→1以上に改善） | ✅ ほぼ完遂 |
| FAQが無い記事 | 46件 | **0件**（46件全て解消） | ✅ 完遂 |
| meta 160字超 | 260件 | **1件** | ✅ ほぼ完遂 |
| metaに「クーポン還元」 | 61件※ | **0件** | ✅ 完遂 |
| titleが変更された記事 | ― | **2件のみ** | ❌ ほぼ未実施 |
| titleに紅葉系ワード（紅葉・もみじ・錦秋等） | 207件 | **207件（不変）** | ❌ 未実施 |
| ハブ /furusato/ から辿れる記事（ユニーク） | 45件 | **45件（不変）** | ❌ 未実施 |
| simulator 文字数 | 2,101字 | 4,267字（目標6,000字級に未達） | △ 部分 |
| coupon-table 文字数 | 4,038字 | 5,712字・表1→2 | ○ 改善 |

※第1回サマリーでは63件と集計したが、audit_all.csv のmeta本文で再集計すると61件。以降は61件を基準とする。

全体の文字数増分: 合計 +141,072字（中央値 +210字/件）。文字数が減った記事は0件。title・文字数・表が全て同一の「完全未変更」は15件（後述）。

## title変更（2件のみ・全件）

- https://croud-travel.pages.dev/furusato/simulator/
  - 旧: ふるさと納税 控除上限シミュレーター＆残り枠ぴったり提案ツール ｜ 旅宿クラウド
  - 新: 【年収別早見表】ふるさと納税控除上限額シミュレーター＆残り枠使い切り計算 ｜ 旅宿クラウド
- https://croud-travel.pages.dev/furusato-tax-korankei-autumn-leaves-stay/
  - 旧: 東海随一の紅葉名所「香嵐渓」4,000本のもみじライトアップ＆医者がすすめる天然ラドン猿投温泉の旅｜ふるさと納税で泊まれる名宿ガイド ｜ 旅宿クラウド
  - 新: 東海随一の冬の観光名所「香嵐渓」4,000本のもみじライトアップ＆医者がすすめる天然ラドン猿投温泉の旅｜ふるさと納税で泊まれる名宿ガイド ｜ 旅宿クラウド

指示書では「タイトルは魅力優先で全面変更可」「タイトル整形ルール（締切・年版・金額・有効期限等）」「強化クエリTop15対応記事のタイトル整形」を求めたが、実行はこの2件のみ。特にTop15の受けページである /posts/rakuten-furusato-travel/（3位「楽天トラベルクーポン」）は完全未変更（15件リスト参照）。

## 表の追加（0→1以上: 369件）

残り2件はいずれも年末系の特集記事で、皮肉にも季節の主役ページが未対応:

- https://croud-travel.pages.dev/features/furusato-tax-december-yearend-rush-luxury-stay/（文字数 5962字）
- https://croud-travel.pages.dev/posts/furusato-tax-yearend-rush-rakuten-travel-coupon-guide/（文字数 9961字）

追加された表の品質は現物確認済み（抜き取り5件）。優先記事には自治体名（例: 群馬県草津町／神奈川県箱根町）・寄付金額（1万〜10万円）・クーポン額面（最大30%分）・実質自己負担・有効期限（最大3年間）・あとから適用可否を備えた、指示どおりのクーポン比較表が入っている。一部（黒川・蔵王など増分+200字前後の記事）は自治体名列のない簡略版。

表が増えた369件の一覧は audit_v2.csv と audit_all.csv の table_count 列の差分で全件抽出可能（0→1以上が369件、減少した記事は0件）。

## simulator / coupon-table（A-1・A-2）

- **simulator** https://croud-travel.pages.dev/furusato/simulator/ : 2,101字 → **4,267字**（+2,166字、全記事で最大の増分）。表0→1で「給与年収×家族構成」の控除上限早見表（300万〜の年収帯別）が実際に表として入った。H2構成: 入力フォーム／【年収別・家族構成別】早見表／算出手順と残り枠の使い切り方／FAQ。titleも「【年収別早見表】ふるさと納税控除上限額シミュレーター＆残り枠使い切り計算」に変更され、metaは119字。**ただし目標の6,000字級には未達**で、使い方手順や計算前提の解説はまだ薄い。判定: 部分完了。
- **coupon-table** https://croud-travel.pages.dev/furusato/coupon-table/ : 4,038字 → **5,712字**（+1,674字）、表1→2。H2に「方式・有効期限別の違い徹底比較」「自治体選び3大判断軸」「年末駆け込み＆ワンストップ申請FAQ」が追加され、指示の要素（有効期限の違い・判断軸・FAQ拡充）は入った。meta 126字。判定: ほぼ完了（20自治体表が楽天API最新データに更新されたかはHTMLからは判定不可）。

## 新規記事（A-4）: 駆け込み完全ガイド

- https://croud-travel.pages.dev/furusato-tax-december-yearend-rush-guide/ : **2,762字**・表1・FAQあり・meta 117字・楽天リンク6本
- H2構成: 【支払方法別】決済締切時間の一覧比較表／大晦日31日夜の3大失敗パターン／駆け込み後の年間手続きスケジュール／残り枠消化に楽天トラベルクーポンが最強の理由
- 指示の必須要素（締切表・失敗パターン・1/10必着と3/15までのスケジュール）は揃っているが、**ハブとして受けるには2,762字は薄い**（simulatorの目標6,000字級の半分以下）。ワンストップのオンライン申請の手順など実務の厚みが不足。
- 内部リンクの受けは良好: 他の247ページからこのガイドへのリンクを確認（関連リンク枠経由とみられる）。全記事へのCTA設置（指示は全記事）には届いていない可能性がある。

## ハブ /furusato/ と導線（A-5）

- ハブ本文から辿れるふるさと記事ユニーク数: **45件のまま不変**（本文8,438字→8,552字と微増のみ）。カテゴリ一覧の拡充は未実施で、残り564件は依然ハブから辿れない。
- 最強記事 /posts/furusato-tax-luxury-ryokan-ranking-japan-hotels-guide/ は16,603字→17,810字（+1,207字）に増補されたが、下位の地名記事へのリンクはユニーク9件（第1回報告の約11件から増えていない）。12選の各宿から地名記事へのリンク追加は未実施とみられる。
- simulator へは全608ページからリンクあり（グローバル導線経由）。

## 季節差し替え（B-1）の実績

- slugに autumn を含む記事: 211件（不変）。titleに紅葉系ワードが残る記事: **207件 → 207件で全く減っていない**。
- title変更2件のうち季節に関するものは香嵐渓の1件（「紅葉名所」→「冬の観光名所」、ただし「もみじライトアップ」は残存）のみ。
- 優先30件については、30件全てで title据え置き・H2への冬ワード（雪見・カニ・樹氷・冬・初詣・年末・スキー・雪）追加なし。**冬差し替えは未実施と判定する。**

## priority30 判定表

判定基準: 完了=表追加＋meta短縮＋冬差し替えの全て実施 / 部分完了=一部実施 / 未着手=いずれも未実施。30件全てで「表追加○・meta短縮○・冬差し替え×」のため **完了0件・部分完了30件・未着手0件**。

| # | URL | 表 | 文字数 旧→新 | meta 旧→新 | 冬差替 | 判定 |
|---|---|---|---|---|---|---|
| 1 | https://croud-travel.pages.dev/furusato-tax-miyajima-momijidani-autumn-leaves-stay/ | 0→1 | 5103→5748 | 145→106 | × | 部分完了 |
| 2 | https://croud-travel.pages.dev/furusato-tax-atami-baien-autumn-leaves-stay/ | 0→1 | 5136→5790 | 181→103 | × | 部分完了 |
| 3 | https://croud-travel.pages.dev/furusato-tax-kinosaki-autumn-leaves-stay/ | 0→1 | 5224→5867 | 148→107 | × | 部分完了 |
| 4 | https://croud-travel.pages.dev/furusato-tax-ikaho-kajikabashi-autumn-leaves-stay/ | 0→1 | 5267→5912 | 176→111 | × | 部分完了 |
| 5 | https://croud-travel.pages.dev/furusato-tax-arima-zuihoji-autumn-leaves-stay/ | 0→1 | 5291→5936 | 164→108 | × | 部分完了 |
| 6 | https://croud-travel.pages.dev/furusato-tax-shuzenji-autumn-leaves-bamboo-stay/ | 0→1 | 5354→6002 | 146→108 | × | 部分完了 |
| 7 | https://croud-travel.pages.dev/furusato-tax-jozankei-hoheikyo-autumn-leaves-stay/ | 0→1 | 5391→6039 | 181→109 | × | 部分完了 |
| 8 | https://croud-travel.pages.dev/furusato-tax-hakone-gora-autumn-leaves-stay/ | 0→1 | 5392→6042 | 170→112 | × | 部分完了 |
| 9 | https://croud-travel.pages.dev/furusato-tax-arashiyama-togetsukyo-autumn-leaves-stay/ | 0→1 | 5423→6070 | 153→106 | × | 部分完了 |
| 10 | https://croud-travel.pages.dev/furusato-tax-karuizawa-kumobaike-autumn-leaves-stay/ | 0→1 | 5460→6106 | 191→110 | × | 部分完了 |
| 11 | https://croud-travel.pages.dev/furusato-tax-gero-gassho-autumn-leaves-stay/ | 0→1 | 5468→6110 | 184→109 | × | 部分完了 |
| 12 | https://croud-travel.pages.dev/furusato-tax-nasu-chause-autumn-leaves-stay/ | 0→1 | 5494→6144 | 182→111 | × | 部分完了 |
| 13 | https://croud-travel.pages.dev/furusato-tax-kurokawa-autumn-leaves-stay/ | 0→1 | 5549→5784 | 152→112 | × | 部分完了 |
| 14 | https://croud-travel.pages.dev/furusato-tax-miyajima-autumn-leaves-stay/ | 0→1 | 5665→5875 | 170→109 | × | 部分完了 |
| 15 | https://croud-travel.pages.dev/furusato-tax-unzen-autumn-leaves-stay/ | 0→1 | 5792→6027 | 143→104 | × | 部分完了 |
| 16 | https://croud-travel.pages.dev/furusato-tax-beppu-kannawa-autumn-leaves-stay/ | 0→1 | 5823→6067 | 183→112 | × | 部分完了 |
| 17 | https://croud-travel.pages.dev/furusato-tax-kusatsu-onsen-yubatake-walk-luxury-stay/ | 0→1 | 5841→6476 | 170→110 | × | 部分完了 |
| 18 | https://croud-travel.pages.dev/furusato-tax-hakone-onsen-open-air-bath-stay/ | 0→1 | 5846→6491 | 168→111 | × | 部分完了 |
| 19 | https://croud-travel.pages.dev/furusato-tax-dogo-onsen-honkan-walk-luxury-stay/ | 0→1 | 5956→6583 | 176→113 | × | 部分完了 |
| 20 | https://croud-travel.pages.dev/furusato-tax-atami-ocean-view-fireworks-hotel-stay/ | 0→1 | 5956→6589 | 162→108 | × | 部分完了 |
| 21 | https://croud-travel.pages.dev/furusato-tax-yufuin-onsen-kinrinko-luxury-stay/ | 0→1 | 5976→6621 | 183→110 | × | 部分完了 |
| 22 | https://croud-travel.pages.dev/furusato-tax-kyoto-onsen-ryokan-machiya-stay/ | 0→1 | 6003→6651 | 187→107 | × | 部分完了 |
| 23 | https://croud-travel.pages.dev/furusato-tax-okinawa-beach-resort-luxury-stay/ | 0→1 | 6007→6654 | 175→109 | × | 部分完了 |
| 24 | https://croud-travel.pages.dev/furusato-tax-kinosaki-onsen-sotoyu-meguri-ryokan-stay/ | 0→1 | 6069→6706 | 173→110 | × | 部分完了 |
| 25 | https://croud-travel.pages.dev/furusato-tax-kurokawa-onsen-yumeguri-luxury-stay/ | 0→1 | 6129→6773 | 166→111 | × | 部分完了 |
| 26 | https://croud-travel.pages.dev/furusato-tax-beppu-onsen-jigoku-meguri-stay/ | 0→1 | 6135→6774 | 178→112 | × | 部分完了 |
| 27 | https://croud-travel.pages.dev/furusato-tax-ginzan-onsen-taisho-romantic-stay/ | 0→1 | 6271→6899 | 155→113 | × | 部分完了 |
| 28 | https://croud-travel.pages.dev/furusato-tax-zao-echoline-autumn-leaves-stay/ | 0→1 | 6290→6491 | 96→113 | × | 部分完了 |
| 29 | https://croud-travel.pages.dev/furusato-tax-noboribetsu-jigokudani-onsen-luxury-stay/ | 0→1 | 6682→7320 | 175→112 | × | 部分完了 |
| 30 | https://croud-travel.pages.dev/furusato-tax-gero-onsen-bihada-luxury-stay/ | 0→1 | 6816→7459 | 175→109 | × | 部分完了 |

補足: 筆頭の草津は5,841字→6,476字で、指示した8,000字級には未達。増分が+201〜244字の5件（#13黒川・#14宮島・#15雲仙・#16別府鉄輪・#28蔵王）は簡略版の表で、他25件（+627〜654字）は自治体名入りの完全版。

## 完全未変更の15件

- https://croud-travel.pages.dev/features/furusato-tax-december-yearend-rush-luxury-stay/
- https://croud-travel.pages.dev/furusato-tax-award-winning-breakfast-gourmet-hotel-stay/
- https://croud-travel.pages.dev/furusato-tax-brand-jidori-mizutaki-gourmet-stay/
- https://croud-travel.pages.dev/furusato-tax-chichibu-nagatoro-line-kudari-stay/
- https://croud-travel.pages.dev/furusato-tax-historical-kaido-post-town-ryokan-stay/
- https://croud-travel.pages.dev/furusato-tax-kiso-valley-magome-tsumago-stay/
- https://croud-travel.pages.dev/furusato-tax-oceanfront-wave-sound-healing-stay/
- https://croud-travel.pages.dev/furusato-tax-sea-of-clouds-sky-terrace-hotel-stay/
- https://croud-travel.pages.dev/furusato-tax-secluded-canyon-isolated-onsen-stay/
- https://croud-travel.pages.dev/furusato-tax-tangible-cultural-property-architectural-ryokan-stay/
- https://croud-travel.pages.dev/furusato-tax-three-great-gardens-heritage-stay/
- https://croud-travel.pages.dev/furusato-tax-tottori-dune-sand-museum-stay/
- https://croud-travel.pages.dev/furusato-tax-travel-beginners-complete-guide/
- https://croud-travel.pages.dev/posts/furusato-tax-yearend-rush-rakuten-travel-coupon-guide/
- https://croud-travel.pages.dev/posts/rakuten-furusato-travel/

この中には B-5 対象の /posts/rakuten-furusato-travel/ と /posts/furusato-tax-yearend-rush-rakuten-travel-coupon-guide/、表なし2件のうち1件 /features/furusato-tax-december-yearend-rush-luxury-stay/ が含まれる。

## フェーズB相当の残件数（見積もり）

| 項目 | 残件数 | 根拠 |
|---|---|---|
| B-1 紅葉記事の冬差し替え | **約207〜211件** | titleに紅葉ワードが残る207件。実施形跡は1件のみ |
| B-2 表の追加 | **2件** | 表なし2件（上記） |
| B-3 meta短縮 | **1件** | 160字超は /features/furusato-tax-december-yearend-rush-luxury-stay/（173字）のみ |
| B-3 FAQ追加 | **0件** | 完遂 |
| B-4 カニバリ整理 | **未実施（全群）** | 赤目ペアは2本とも存続・title据え置きで統合なし。代表記事へのリンク集中もハブ数字が不変なことから未確認・未実施とみられる |
| B-5 年明け原稿準備 | **サイト上は未確認** | 対象2ページとも完全未変更。原稿準備は非公開作業のため本番からは判定不可 |
| A-5 ハブ露出拡充 | **564件分が未露出** | ハブのユニークリンク45件で不変 |
| タイトル整形（Top15対応含む） | **ほぼ全件** | 変更2件のみ |
| フェーズC 新規テーマ5件 | **5件全て未作成** | サイトマップ増分は新規ガイド1件のみ |
| simulator 6,000字級への増補 | **残り約1,700字分** | 現在4,267字 |

## 残課題 Top5

1. **冬への季節差し替えが手つかず（最重要）**: 紅葉訴求のtitleが207件残ったまま12月の本番を迎える。表の整備で「中身」は良くなったが、検索結果の顔（title）が秋のままでは12月の検索需要（雪見・カニ・年末駆け込み）に刺さらない。優先30件だけでも title後半と冒頭・H2の冬化を至急行うべき。
2. **タイトル整形が2件のみ**: 締切・年版・金額・有効期限といったクリックを取る要素の投入、Top15クエリ対応記事の整形がほぼ未実行。特に /posts/rakuten-furusato-travel/ は完全未変更。
3. **ハブの露出が45件で止まっている**: 564件がハブから辿れないまま。カテゴリ一覧の拡充（A-5）は未実施。
4. **入口ページの厚み不足**: simulator は4,267字で目標未達、新規の駆け込みガイドは2,762字とハブの器に対して薄い。12月の入口2ページの増補が残っている。
5. **年末特集2ページが未対応のまま年を越すリスク**: 表なし・完全未変更の /features/furusato-tax-december-yearend-rush-luxury-stay/ と /posts/furusato-tax-yearend-rush-rakuten-travel-coupon-guide/ は、表追加もされず、1月1日に期限切れ訴求になる。B-5の年明け差し替え段取りの報告もまだ必要。

## 参考: meta変更の代表例（旧→新、先頭5件）

- https://croud-travel.pages.dev/furusato-tax-kirishima-shrine-autumn-leaves-stay/
  - 旧(170字): 11月中旬〜11月下旬に国宝の本殿と朱塗りの鳥居が深紅に彩られる天孫降臨の聖地「霧島神宮」。霧島連山の雄大な紅葉パノラマと、硫黄泉など多彩な源泉が湧く「霧島温泉郷 霧島ホテル」「霧…
  - 新(130字): 11月中旬〜11月下旬に国宝の本殿と朱塗りの鳥居が深紅に彩られる天孫降臨の聖地「霧島神宮」。霧島連山の雄大な紅葉パノラマと、硫黄泉など多彩な源泉が湧く「霧島温泉郷 霧島ホテル」「霧…
- https://croud-travel.pages.dev/furusato-tax-arashiyama-togetsukyo-autumn-leaves-stay/
  - 旧(153字): 11月中旬〜12月上旬に京都屈指の観光名所が燃え盛る紅葉に染まる「京都・嵐山」。渡月橋や天龍寺曹源池庭園の深紅絵巻、嵯峨野トロッコ列車と保津川下りの大渓谷紅葉、桂川沿いに湧く名湯「…
  - 新(106字): 冬の澄んだ空気に包まれる京都嵐山！雪化粧の渡月橋、静寂の竹林の小径、名湯・嵐山温泉と京会席。京都市のふるさと納税で寄付額の最大30%分の宿泊クーポンを獲得。最長3年有効・実質2,0…
- https://croud-travel.pages.dev/furusato-tax-sotoyu-meguri-historic-onsen-town-stay/
  - 旧(212字): 街全体が一つの大きな温泉宿！色浴衣に着替え下駄を鳴らして外湯を巡る至極の温泉情緒を厳選。七田外湯めぐりと文豪志賀直哉ゆかりの国登録有形文化財「城崎温泉 登録有形文化財の宿 三木屋」…
  - 新(128字): 街全体が一つの大きな温泉宿！色浴衣に着替え下駄を鳴らして外湯を巡る至極の温泉情緒を厳選。七田外湯めぐりと文豪志賀直哉ゆかりの国登録有形文化財「城崎温泉 登録有形文化財の宿 三木屋」…
- https://croud-travel.pages.dev/furusato-tax-three-great-giant-sacred-trees-stay/
  - 旧(180字): 幹周り数十メートル！千年の時を生きる命の巨木！鹿児島姶良「蒲生の大楠」日本最大の巨樹とフォンタナの丘かもう、徳島神山「阿川の大杉」四国の名木と神山温泉ホテル四季の里、青森深浦「北金…
  - 新(126字): 幹周り数十メートル！千年の時を生きる命の巨木！鹿児島姶良「蒲生の大楠」日本最大の巨樹とフォンタナの丘かもう、徳島神山「阿川の大杉」四国の名木と神山温泉ホテル四季の里、青森深浦「北金…
- https://croud-travel.pages.dev/furusato-tax-starry-sky-astronomy-night-view-stay/
  - 旧(220字): 降るような星々の輝きと宇宙の神秘に包まれる！環境省認定「日本一の星空」として名高い長野県阿智村・昼神温泉「信州公共の宿 鶴巻荘」、国立天文台野辺山宇宙電波観測所を擁する日本三選星名…
  - 新(104字): 降るような星々の輝きと宇宙の神秘に包まれる！環境省認定「日本一の星空」として名高い長野県阿智村・昼神温泉「信州公共の宿 鶴巻荘」、国立天文台野辺山宇宙電波観測所を擁する日本三選星名…

metaが変更された記事は計273件（160字超の260件の短縮＋「クーポン還元」表記統一など）。
