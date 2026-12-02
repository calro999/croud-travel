# 第31弾（記事15件）の指示書

対象は以下の15件です（待ち行列の実在行から選定済み）。数字だけのスラッグ、tochigi（都道府県ページ）、rakuten-travel-sale-coupons-hacks-guide と rakuten-travel-coupon-super-sale-guide（クーポン解説ページで宿ガイドではないため）は対象外です。

1. osaka-famous-takoyaki-kushikatsu-hotels-guide（大阪府）
2. autumn-koshinetsu-nagano-karuizawa-autumn-guide（長野県）
3. setouchiso-sakaide-seto-bridge-udon-guide（香川県・坂出）
4. theme-kominka-hidden-luxury-onsen-guide（テーマ型）
5. iwate-sake-famous-breweries-guide（岩手県）
6. yamanashi-katsunuma-grape-isawa-onsen-hotels-guide（山梨県）
7. tokyo-famous-monjayaki-edomae-sake-hotels-guide（東京都）
8. atsumi-bankokuya-guide（山形県・あつみ温泉の単館ガイド）
9. echigoyuzawa-famous-things-gourmet-hotels-guide（新潟県・越後湯沢）
10. misasa-onsen-radium-healing-crab-guide（鳥取県・三朝温泉）
11. yamaguchi-famous-fugu-kawara-sake-hotels-guide（山口県）
12. girls-trip-guide（テーマ型・女子旅）
13. ibusuki-famous-things-gourmet-hotels-guide（鹿児島県・指宿）
14. okinawa-sheraton-halekulani-southern-village-guide（沖縄県）
15. hirugami-onsen-achi-starry-sky-bihada-guide（長野県・昼神温泉）

## 絶対条件（従来通り）
- 楽天APIを都度直接叩いて最新データを取得すること。取得証跡は scratch_r31_rakuten_evidence.json に保存し、報告に含めること。証跡には施設番号（hotelNo）と住所を必ず記録すること
- 対象ページの地域内の施設だけを載せること。地域外の施設は住所を確認して除外すること
- テンプレートの一律流し込みは禁止。記事ごとに固有名詞の複合の節を作ること
- APIで取得できない項目は書かないこと
- 既存本文は保持し、追加のみ。タイトルとURL（スラッグ）は変更しないこと
- 対象が存在しない場合や実施できない場合は、黙って飛ばさず報告に必ず明記すること
- 完了条件：生成物の本文に証跡の施設名が含まれていることと、本文文字数が本番より増えていることを、自分で確認してから報告すること
- ローカルビルドまでで止めること（この作業分はプッシュ・デプロイしない）

## 報告
記事ごとに「追加文字数・比較表の有無・採用施設名」を報告してください。
