# 第32弾（記事15件）の指示書

対象は以下の15件です（待ち行列の実在行から選定済み）。数字だけのスラッグ、miyagi（都道府県ページ）、rakuten-travel-coupon-super-sale-guide と rakuten-travel-sale-coupon-strategy-hotels-guide（クーポン解説ページ）、usj-studio-pass-eticket（チケット解説ページ）は対象外です。

1. sado-island-gold-mine-world-heritage-hotels-guide（新潟県・佐渡）
2. unazuki-kurobe-gorge-trolley-ryokan-guide（富山県・宇奈月温泉）
3. himi-onsen-tateyama-view-buri-guide（富山県・氷見温泉）
4. iseshima-oceanview-hotel-guide（三重県・伊勢志摩）
5. takeo-onsen-romon-saga-beef-guide（佐賀県・武雄温泉）
6. pet-friendly-hotel-guide（テーマ型・ペット可）
7. shimanami-kaido-imabari-onsen-hotels-guide（愛媛県・今治）
8. kamogawakan-boso-ocean-view-spa-guide（千葉県・鴨川館の単館ガイド）
9. autumn-shikoku-ehime-mikan-gourmet-guide（愛媛県）
10. sado-island-gold-mine-sunset-hotels-guide（新潟県・佐渡）
11. hotel-greenhill-kagoshima-stay-guide（鹿児島県・単館ガイド）
12. ibusuki-royal-hotel-ocean-view-guide（鹿児島県・指宿の単館ガイド）
13. nanjo-sefa-utaki-hyakuna-garan-resort-hotels-guide（沖縄県・南城）
14. autumn-hokkaido-shikotsuko-gourmet-guide（北海道・支笏湖）
15. itoshima-futamigaura-sunset-ocean-hotels-guide（福岡県・糸島）

## 絶対条件（従来通り）
- 楽天APIを都度直接叩いて最新データを取得すること。取得証跡は scratch_r32_rakuten_evidence.json に保存し、報告に含めること。証跡には施設番号（hotelNo）と住所を必ず記録すること（住所は前回も空でした。取得スクリプトは address を参照しているのに保存されていません。保存するオブジェクトに住所を含めてください）
- 対象ページの地域内の施設だけを載せること。地域外の施設は住所を確認して除外すること
- テンプレートの一律流し込みは禁止。記事ごとに固有名詞の複合の節を作ること
- APIで取得できない項目は書かないこと
- 既存本文は保持し、追加のみ。タイトルとURL（スラッグ）は変更しないこと
- 対象が存在しない場合や実施できない場合は、黙って飛ばさず報告に必ず明記すること
- 完了条件：生成物の本文に証跡の施設名が含まれていることと、本文文字数が本番より増えていることを、自分で確認してから報告すること
- ローカルビルドまでで止めること（この作業分はプッシュ・デプロイしない）

## 報告
記事ごとに「追加文字数・比較表の有無・採用施設名」を報告してください。
