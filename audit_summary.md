# 旅宿クラウド ふるさと納税記事 全608件監査サマリー
実施日: 2026-11-30 / 対象: furusato_urls.txt の全608件をcurl相当（Python urllib、並列4、リトライ1回）で取得。Yahoo短縮リンクは開いていない。楽天リンクはHTML内文字列の存在確認のみ。
詳細データ: audit_all.csv（608行）

## 全体像（意外なほど土台は揃っている）
- HTTPステータス: **全608件が200**。404・リダイレクト問題なし。
- meta description: **未設定0件**。ただし文字数中央値153字、**160字超が260件（42.8%）、200字超が46件**で、検索結果で途中で切れる長さ。完全な使い回し（同一文の重複）は0件。
- title: 完全一致の重複は0件。ただし同一地名の酷似titleが多数（下記）。
- 更新日・公開日表示: **全608件に表示あり（0件欠落）**。
- 楽天アフィリエイトリンク: **無い記事は0件**。1記事あたり11〜33個が中心（最頻17個=134件）。リンク切れではなく「多すぎてどれを押せばいいか分かりにくい」側の問題。
- 内部リンク: 全記事に95〜136本（※グローバルナビ・フッター含む機械カウント）。ふるさと納税記事同士の相互リンクも全記事3本以上（中央値10本）で、**孤立記事（0〜1本）は0件**。ただし本文中リンクかナビ頼みかは別途目視が必要で、数字上の孤立は無い代わりに「どの記事からも本文で推されていない」問題は残る。
- 画像数: 中央値14枚、最少5枚。極端に画像が無い記事はない。

## 本当の弱点
- **表（table）が無い記事: 371件（61.0%）**。比較表があるのは237件のみ。ふるさと納税は「寄付額・クーポン額・自治体・有効期限」の比較で決まるジャンルなのに、6割が文章だけで比較させている。これが最優先の改善点。
- **FAQが無い記事: 46件（7.6%）**。対象URL例は下記。
- **本文文字数**: 中央値6,816字、最少2,101字（simulator）、次点4,038字（coupon-table）。ハブ2ページ自体が最も薄い。一般記事で5,000字未満は9件のみで、「薄い記事だらけ」ではない。下位例は下記20件。
- **meta descriptionの「最大30%クーポン還元／還元」表現が63件**。クーポン額の説明としては正しいが、ポイント還元禁止（2025年10月〜）と誤読されやすい言い回し。title/meta内に「ポイント」を含むのは1件のみ（ダイビング記事の「ダイビングポイント」で無関係）で、**ポイント還元訴求の残存はtitle/meta範囲では確認されなかった**。ハブ深掘りでも同様（後述）。

## title重複・同一地名の量産パターン（カニバリゼーション疑い）
完全重複ではなく「同じ温泉地・観光地で切り口だけ変えた記事が3〜5本並ぶ」型。検索で自サイト同士が競合し、評価が分散している可能性が高い。代表例:
- **akame（2件）**: https://croud-travel.pages.dev/furusato-tax-akame-48waterfalls-autumn-leaves-stay/ / https://croud-travel.pages.dev/furusato-tax-akame48-waterfalls-autumn-leaves-stay/
- **akayu（2件）**: https://croud-travel.pages.dev/furusato-tax-akayu-wine-autumn-leaves-stay/ / https://croud-travel.pages.dev/furusato-tax-akayu-wine-grape-autumn-stay/
- **arashiyama（4件）**: https://croud-travel.pages.dev/furusato-tax-arashiyama-hozugawa-autumn-stay/ / https://croud-travel.pages.dev/furusato-tax-arashiyama-togetsukyo-autumn-leaves-stay/ / https://croud-travel.pages.dev/furusato-tax-kyoto-arashiyama-autumn-leaves-illumination-stay/ / https://croud-travel.pages.dev/furusato-tax-kyoto-arashiyama-bamboo-luxury-stay/
- **beppu（4件）**: https://croud-travel.pages.dev/furusato-tax-beppu-kannawa-autumn-leaves-stay/ / https://croud-travel.pages.dev/furusato-tax-beppu-kannawa-onsen-jigokumushi-stay/ / https://croud-travel.pages.dev/furusato-tax-beppu-onsen-jigoku-meguri-stay/ / https://croud-travel.pages.dev/furusato-tax-beppu-onsen-suginoi-jigoku-stay/
- **yoro（4件）**: https://croud-travel.pages.dev/furusato-tax-boso-yorokeikoku-autumn-leaves-stay/ / https://croud-travel.pages.dev/furusato-tax-yoro-falls-autumn-leaves-stay/ / https://croud-travel.pages.dev/furusato-tax-yoro-keikoku-autumn-leaves-stay/ / https://croud-travel.pages.dev/furusato-tax-yoro-park-autumn-leaves-stay/
- **zao（4件）**: https://croud-travel.pages.dev/furusato-tax-yamagata-zao-onsen-okama-stay/ / https://croud-travel.pages.dev/furusato-tax-zao-echoline-autumn-leaves-stay/ / https://croud-travel.pages.dev/furusato-tax-zao-okama-autumn-leaves-hotspring-stay/ / https://croud-travel.pages.dev/furusato-tax-zao-onsen-acid-sulfur-stay/
- **atami（5件）**: https://croud-travel.pages.dev/furusato-tax-atami-baien-autumn-leaves-stay/ / https://croud-travel.pages.dev/furusato-tax-atami-ocean-view-fireworks-hotel-stay/ / https://croud-travel.pages.dev/furusato-tax-atami-onsen-fireworks-ocean-stay/ / https://croud-travel.pages.dev/furusato-tax-nagatoro-iwadatami-autumn-leaves-stay/ / https://croud-travel.pages.dev/furusato-tax-shuzenji-atami-late-autumn-leaves-stay/
- **hakone（5件）**: https://croud-travel.pages.dev/furusato-tax-hakone-gora-autumn-leaves-stay/ / https://croud-travel.pages.dev/furusato-tax-hakone-gora-onsen-art-luxury-stay/ / https://croud-travel.pages.dev/furusato-tax-hakone-onsen-open-air-bath-stay/ / https://croud-travel.pages.dev/furusato-tax-hakone-sengokuhara-pampas-luxury-stay/ / https://croud-travel.pages.dev/furusato-tax-hakone-yumoto-gateway-luxury-stay/
- **miyajima（5件）**: https://croud-travel.pages.dev/furusato-tax-miyajima-aki-momijidani-autumn-stay/ / https://croud-travel.pages.dev/furusato-tax-miyajima-autumn-leaves-stay/ / https://croud-travel.pages.dev/furusato-tax-miyajima-autumn-momijidani-heritage-stay/ / https://croud-travel.pages.dev/furusato-tax-miyajima-itsukushima-shrine-luxury-stay/ / https://croud-travel.pages.dev/furusato-tax-miyajima-momijidani-autumn-leaves-stay/
- **gero（5件）**: https://croud-travel.pages.dev/furusato-tax-gero-gassho-autumn-leaves-stay/ / https://croud-travel.pages.dev/furusato-tax-gero-gasshomura-autumn-stay/ / https://croud-travel.pages.dev/furusato-tax-gero-hidatakayama-autumn-beef-stay/ / https://croud-travel.pages.dev/furusato-tax-gero-onsen-bihada-hida-beef-stay/ / https://croud-travel.pages.dev/furusato-tax-gero-onsen-bihada-luxury-stay/
- **nasu（5件）**: https://croud-travel.pages.dev/furusato-tax-nasu-chause-autumn-leaves-stay/ / https://croud-travel.pages.dev/furusato-tax-nasu-highland-onsen-resort-stay/ / https://croud-travel.pages.dev/furusato-tax-nasu-kougen-autumn-leaves-stay/ / https://croud-travel.pages.dev/furusato-tax-nasu-onsen-shikanoyu-resort-stay/ / https://croud-travel.pages.dev/furusato-tax-nasu-rindo-momiji-autumn-stay/
- **kinosaki（4件）**: https://croud-travel.pages.dev/furusato-tax-kinosaki-autumn-leaves-stay/ / https://croud-travel.pages.dev/furusato-tax-kinosaki-matsuba-crab-autumn-stay/ / https://croud-travel.pages.dev/furusato-tax-kinosaki-onsen-sotoyu-meguri-ryokan-stay/ / https://croud-travel.pages.dev/furusato-tax-kinosaki-tsuiyama-crab-autumn-stay/
- **ikaho（5件）**: https://croud-travel.pages.dev/furusato-tax-harunako-ikaho-autumn-stay/ / https://croud-travel.pages.dev/furusato-tax-ikaho-kajikabashi-autumn-leaves-stay/ / https://croud-travel.pages.dev/furusato-tax-ikaho-onsen-ishidan-golden-bath-stay/ / https://croud-travel.pages.dev/furusato-tax-ikaho-onsen-stone-steps-luxury-stay/ / https://croud-travel.pages.dev/furusato-tax-ikaho-stone-steps-retro-luxury-stay/
- **dogo（4件）**: https://croud-travel.pages.dev/furusato-tax-dogo-onsen-historic-bath-stay/ / https://croud-travel.pages.dev/furusato-tax-dogo-onsen-honkan-heritage-stay/ / https://croud-travel.pages.dev/furusato-tax-dogo-onsen-honkan-walk-luxury-stay/ / https://croud-travel.pages.dev/furusato-tax-ishizuchi-omogo-dogo-autumn-stay/
- **kurokawa（5件）**: https://croud-travel.pages.dev/furusato-tax-aso-kurokawa-autumn-stay/ / https://croud-travel.pages.dev/furusato-tax-kurokawa-autumn-leaves-stay/ / https://croud-travel.pages.dev/furusato-tax-kurokawa-onsen-satoyama-roten-stay/ / https://croud-travel.pages.dev/furusato-tax-kurokawa-onsen-yumeguri-luxury-stay/ / https://croud-travel.pages.dev/furusato-tax-yabakei-kurokawa-autumn-leaves-stay/
- **unzen（4件）**: https://croud-travel.pages.dev/furusato-tax-nagasaki-unzen-obama-autumn-stay/ / https://croud-travel.pages.dev/furusato-tax-unzen-autumn-leaves-stay/ / https://croud-travel.pages.dev/furusato-tax-unzen-jigoku-autumn-leaves-stay/ / https://croud-travel.pages.dev/furusato-tax-unzen-onsen-jigoku-sulfur-stay/
- **shuzenji（6件）**: https://croud-travel.pages.dev/furusato-tax-izu-shuzenji-bamboo-luxury-stay/ / https://croud-travel.pages.dev/furusato-tax-shizuoka-shuzenji-nakaizu-autumn-stay/ / https://croud-travel.pages.dev/furusato-tax-shuzenji-atami-late-autumn-leaves-stay/ / https://croud-travel.pages.dev/furusato-tax-shuzenji-autumn-leaves-bamboo-stay/ / https://croud-travel.pages.dev/furusato-tax-shuzenji-nijinosato-autumn-stay/ / https://croud-travel.pages.dev/furusato-tax-shuzenji-onsen-bamboo-heritage-stay/
- **jozankei（3件）**: https://croud-travel.pages.dev/furusato-tax-jozankei-autumn-leaves-stay/ / https://croud-travel.pages.dev/furusato-tax-jozankei-hoheikyo-autumn-leaves-stay/ / https://croud-travel.pages.dev/furusato-tax-jozankei-onsen-sapporo-retreat-stay/
- **kamikochi（4件）**: https://croud-travel.pages.dev/furusato-tax-kamikochi-japan-alps-resort-stay/ / https://croud-travel.pages.dev/furusato-tax-kamikochi-karamatsu-shirahone-onsen-stay/ / https://croud-travel.pages.dev/furusato-tax-kamikochi-shirahone-autumn-stay/ / https://croud-travel.pages.dev/furusato-tax-shirahone-kamikochi-autumn-leaves-stay/
- **minakami（3件）**: https://croud-travel.pages.dev/furusato-tax-minakami-onsen-tanigawadake-stay/ / https://croud-travel.pages.dev/furusato-tax-minakami-tanigawa-autumn-stay/ / https://croud-travel.pages.dev/furusato-tax-minakami-tanigawadake-autumn-stay/
- **noboribetsu（4件）**: https://croud-travel.pages.dev/furusato-tax-hokkaido-shiraoi-noboribetsu-poroto-autumn-stay/ / https://croud-travel.pages.dev/furusato-tax-noboribetsu-jigokudani-onsen-luxury-stay/ / https://croud-travel.pages.dev/furusato-tax-noboribetsu-onsen-buffet-gourmet-stay/ / https://croud-travel.pages.dev/furusato-tax-noboribetsu-onsen-jigokudani-resort-stay/
- **yufuin（3件）**: https://croud-travel.pages.dev/furusato-tax-yufuin-kinrinko-luxury-villa-stay/ / https://croud-travel.pages.dev/furusato-tax-yufuin-onsen-hanare-private-stay/ / https://croud-travel.pages.dev/furusato-tax-yufuin-onsen-kinrinko-luxury-stay/
- **shirahama（3件）**: https://croud-travel.pages.dev/furusato-tax-shirahama-ocean-resort-luxury-stay/ / https://croud-travel.pages.dev/furusato-tax-shirahama-onsen-ocean-adventure-stay/ / https://croud-travel.pages.dev/furusato-tax-shirahama-onsen-ocean-view-luxury-stay/
- **echigo（4件）**: https://croud-travel.pages.dev/furusato-tax-echigo-tsumari-tokamachi-autumn-stay/ / https://croud-travel.pages.dev/furusato-tax-echigo-yuzawa-naeba-dragondola-stay/ / https://croud-travel.pages.dev/furusato-tax-echigo-yuzawa-onsen-sake-stay/ / https://croud-travel.pages.dev/furusato-tax-echigo-yuzawa-onsen-snow-country-stay/
- **daisen（3件）**: https://croud-travel.pages.dev/furusato-tax-daisen-kagikake-kaike-autumn-stay/ / https://croud-travel.pages.dev/furusato-tax-daisen-kagikaketoge-autumn-stay/ / https://croud-travel.pages.dev/furusato-tax-daisen-kaike-autumn-crab-stay/
- 特に宮島（miyajima）5件・下呂（gero）5件・箱根（hakone）5件・那須（nasu）5件は、紅葉版と通常版が混在。**統合ではなく「代表記事を1本決めて他から本文リンクで集中させる」**のが現実解。
- 赤目（akame）は slug が `akame-48waterfalls` と `akame48-waterfalls` の2系統でほぼ同内容（本文5,325字／5,962字、titleも酷似）。片方への統合・リダイレクト候補の筆頭。

## 本文が薄い記事（下位20件）
- 2,101字 / 表0 / FAQYes : https://croud-travel.pages.dev/furusato/simulator/
- 4,038字 / 表1 / FAQYes : https://croud-travel.pages.dev/furusato/coupon-table/
- 4,447字 / 表0 / FAQNo : https://croud-travel.pages.dev/furusato-tax-three-scenic-views-heritage-stay/
- 4,461字 / 表0 / FAQNo : https://croud-travel.pages.dev/furusato-tax-river-activity-canoe-fishing-resort-stay/
- 4,499字 / 表0 / FAQNo : https://croud-travel.pages.dev/furusato-tax-national-treasure-castle-view-luxury-stay/
- 4,556字 / 表0 / FAQNo : https://croud-travel.pages.dev/furusato-tax-caldera-blue-lake-resort-stay/
- 4,610字 / 表0 / FAQNo : https://croud-travel.pages.dev/furusato-tax-literary-heritage-historic-onsen-stay/
- 4,684字 / 表0 / FAQNo : https://croud-travel.pages.dev/furusato-tax-alps-trekking-mountain-resort-stay/
- 4,769字 / 表0 / FAQNo : https://croud-travel.pages.dev/furusato-tax-diving-ocean-resort-stay/
- 5,063字 / 表0 / FAQYes : https://croud-travel.pages.dev/furusato-tax-omihachiman-suigo-autumn-stay/
- 5,103字 / 表0 / FAQYes : https://croud-travel.pages.dev/furusato-tax-miyajima-momijidani-autumn-leaves-stay/
- 5,126字 / 表0 / FAQYes : https://croud-travel.pages.dev/furusato-tax-yamadera-tendo-autumn-leaves-stay/
- 5,130字 / 表0 / FAQYes : https://croud-travel.pages.dev/furusato-tax-boso-yorokeikoku-autumn-leaves-stay/
- 5,136字 / 表0 / FAQYes : https://croud-travel.pages.dev/furusato-tax-atami-baien-autumn-leaves-stay/
- 5,154字 / 表0 / FAQYes : https://croud-travel.pages.dev/furusato-tax-koyasan-autumn-leaves-shukubo-stay/
- 5,169字 / 表0 / FAQYes : https://croud-travel.pages.dev/furusato-tax-kokonoe-yume-suspension-bridge-autumn-stay/
- 5,181字 / 表0 / FAQYes : https://croud-travel.pages.dev/furusato-tax-yahiko-autumn-leaves-chrysanthemum-stay/
- 5,185字 / 表0 / FAQYes : https://croud-travel.pages.dev/furusato-tax-takeo-mifuneyama-autumn-leaves-stay/
- 5,224字 / 表0 / FAQYes : https://croud-travel.pages.dev/furusato-tax-kinosaki-autumn-leaves-stay/
- 5,226字 / 表0 / FAQYes : https://croud-travel.pages.dev/furusato-tax-kirishima-shrine-autumn-leaves-stay/

※上位2件はハブ（simulator／coupon-table）であり、一般記事の下位は three-scenic-views（4,447字）、river-activity（4,461字）、national-treasure-castle（4,499字）など「テーマ横断型」で、地名記事より横断テーマ記事の方が薄い傾向。

## FAQが無い46件（例20件）
- https://croud-travel.pages.dev/furusato-tax-alps-trekking-mountain-resort-stay/
- https://croud-travel.pages.dev/furusato-tax-brand-pork-shabu-gourmet-stay/
- https://croud-travel.pages.dev/furusato-tax-caldera-blue-lake-resort-stay/
- https://croud-travel.pages.dev/furusato-tax-carbonated-spring-effervescent-onsen-stay/
- https://croud-travel.pages.dev/furusato-tax-craft-cider-hop-brewery-stay/
- https://croud-travel.pages.dev/furusato-tax-distillery-whisky-pairing-stay/
- https://croud-travel.pages.dev/furusato-tax-diving-ocean-resort-stay/
- https://croud-travel.pages.dev/furusato-tax-famous-castles-stone-walls-stay/
- https://croud-travel.pages.dev/furusato-tax-famous-spring-waters-healing-stay/
- https://croud-travel.pages.dev/furusato-tax-japan-oldest-classic-hotel-heritage-stay/
- https://croud-travel.pages.dev/furusato-tax-kue-gourmet-luxury-fish-stay/
- https://croud-travel.pages.dev/furusato-tax-kumano-kodo-world-heritage-stay/
- https://croud-travel.pages.dev/furusato-tax-kuroge-wagyu-teppanyaki-luxury-stay/
- https://croud-travel.pages.dev/furusato-tax-lighthouse-cliff-ocean-panorama-stay/
- https://croud-travel.pages.dev/furusato-tax-literary-heritage-historic-onsen-stay/
- https://croud-travel.pages.dev/furusato-tax-national-treasure-castle-view-luxury-stay/
- https://croud-travel.pages.dev/furusato-tax-open-air-bath-with-majestic-fuji-view-stay/
- https://croud-travel.pages.dev/furusato-tax-preservation-districts-heritage-stay/
- https://croud-travel.pages.dev/furusato-tax-rias-coast-ise-ebi-abalone-ocean-stay/
- https://croud-travel.pages.dev/furusato-tax-river-activity-canoe-fishing-resort-stay/

## 季節ズレ（最重要のタイミング問題）
- **slugに autumn を含む記事: 211件（全体の34.7%）**。うち autumn-leaves は88件。11月30日時点で紅葉の見頃は多くの地域で終了〜終盤で、12月の検索需要は「年末・駆け込み・冬・カニ・スキー・雪見」へ移る。211件が季節外れの訴求のまま年を越すリスク。
- 対して winter系は winter 3件＋snow系等を含めても関連は約8件のみ（winter-crab／snow-view／ski-snowboard／niseko-powder-snow／echigo-yuzawa-snow-country／crab-winter-buffet／december-yearend-rush／yearend-rush-guide）。**12月〜2月の受け皿が圧倒的に不足**。
- 対策は新規量産ではなく、既存の有名温泉地記事（箱根・草津・別府・城崎・下呂等）の冒頭・title後半・見出し1つを「冬・雪見・カニ・年末駆け込み」文脈に差し替える改稿と、ハブ /furusato/ の月別カレンダー枠での冬記事への差し替え。

## ハブ6ページ深掘り
### 1. https://croud-travel.pages.dev/furusato/ （本文約8,446字）
- 構成: 完全活用ガイド→高級温泉宿20選→5大ジャンル比較→3ステップ使い方→月別カレンダー→目的別→季節別→温泉地別一覧→FAQ。ハブとして最も充実。
- 内部リンク: 全体146本、ふるさと関連ユニーク45件。ただし608件中45件しか露出しておらず、残り563件はハブから直接辿れない。カテゴリ別一覧ページの追加が課題。
- ポイント訴求: 「ポイント還元」等の文言なし。「最大30%」6回はクーポン額の説明。「実質2,000円」5回、「12月31日」3回は年末文脈として妥当（12月公開時点では期限切れではない）。

### 2. https://croud-travel.pages.dev/furusato/coupon-table/ （本文約4,038字＝全608件中2番目に薄い）
- 構成: 主要20自治体比較表＋FAQのみ。**比較表が売りのページなのに本文が薄く、表の前後の解説・自治体選びの判断軸が不足**。
- 内部リンク: ふるさと関連ユニーク24件。「最大30%」16回と密度が高く、クーポン還元の説明に寄りすぎ。寄付額別の早見表・有効期限の違いの追記が有効。

### 3. https://croud-travel.pages.dev/furusato/simulator/ （本文約2,101字＝全608件中最薄）
- 構成: H1＋入力フォーム中心で、説明文・FAQ・結果の読み方がほぼ無い。**ツールページとして検索流入を取るには、使い方・年収別目安表・計算の前提・FAQのテキストが必須**。ふるさと関連リンクもユニーク12件と最少。
- ここを6,000字級に増補するのが費用対効果が最も高い1手。

### 4. https://croud-travel.pages.dev/posts/furusato-tax-luxury-ryokan-ranking-japan-hotels-guide/ （本文約16,603字＝全608件中最大）
- 構成: ランキング12選＋仕組み＋年収別シミュレーション＋地域別攻略＋5ステップ＋FAQ。最も完成度が高い。
- **ポイント対応は模範的**: 「2025年10月の総務省告示によりふるさと納税の寄附に対するポイント付与は終了しています」と明記あり。この一文を他のハブ・主要記事にも横展開すべき。
- 弱点: ふるさと記事への本文リンクはユニーク11件程度で、16,000字の集客力を下位記事へ流せていない。12選の各宿から対応する地名記事へリンクを追加すべき。

### 5. https://croud-travel.pages.dev/posts/rakuten-furusato-travel/ （本文約7,936字）
- 構成: 使い方・あとから割引手順＋FAQ。「12/31締切」は12月中は有効だが、**年明けにそのまま残ると期限切れ訴求になる**。1月にtitle・冒頭の差し替え予約が必要。
- 楽天トラベルの「特設会場」を宿のように扱う見出し構成（滞在ポイント・館内設備・口コミ評価★4.73等）で、施設紹介テンプレートの流用感が強い。仕組み解説に寄せた再構成が望ましい。

### 6. https://croud-travel.pages.dev/posts/furusato-tax-yearend-rush-rakuten-travel-coupon-guide/ （本文約9,965字）
- 構成: 20選＋選ばれる3つの理由。年末駆け込み専用で、**12月31日を過ぎた瞬間に記事全体が期限切れになる**。1月以降は「年明けにクーポンを使う旅」へのリライトか、翌年末まで更新日を寝かせる判断が必要。今のうちにリライト原稿を用意すべき。

### ポイント還元チェック総括
- ハブ6ページに「ポイント還元でお得」式の現行訴求は**確認されなかった**。luxury-ranking の終了明記が唯一のポイント付与への言及で、正確。
- 残るリスクは本文中の細部（全608件の本文全文まではポイント文言を機械走査していない。title/meta・ハブ本文範囲ではクリーン）と、「クーポン還元」という語がポイント還元と誤読される余地。表記を「寄付額の最大30%分のクーポン」に統一すると安全。

## Antigravityへの優先指示（効果順）
1. simulator を6,000字級へ増補（使い方・年収別目安表・FAQ追加）。
2. 表が無い371件のうち、有名温泉地・優先30件（priority30.md）へ「自治体・寄付額・クーポン額・有効期限」比較表を追加。
3. autumn 211件のうち有名地記事の冒頭と見出しを冬文脈へ差し替え。ハブの季節別枠も冬へ切替。
4. akame 2系統など酷似ペアの代表記事決定と相互リンク集中。
5. luxury-ranking のポイント終了明記をハブ全ページへ横展開。
6. meta description 160字超260件を120〜155字へ短縮（特に200字超46件から）。
7. FAQ無し46件へ共通FAQ（ワンストップ期限・クーポン有効期限・あとから割引）を追加。
8. yearend系2ページの1月リライト原稿を12月中に準備。
