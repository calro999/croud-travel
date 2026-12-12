# 最終残件（2026-12-12 20:47 ローカル実測）

デプロイは毎回しない。以下をローカルで直し切り、out/ で全件検品して完璧になってから、最後に1回だけデプロイすること。プッシュも最後の1回にまとめる。

1. 主力記事 /posts/noto-airport-pokemon-footbath-guide/ の冒頭と写真キャプションに「実際に訪れて撮影した写真」と明記する（ローカルout/でも未確認）。写真から読み取れない体験談は捏造しない。
2. 常設化記事のメタディスクリプション秋表現8件を冬文脈へ直す: silver-week-quiet-hidden-hot-springs（秋の山の幸）、silver-week-three-generation-keirou（秋保は地名で可、他に秋があれば直す）、silverweek-glamping-outdoor、silver-week-glamping-car-free-bus-train（秋のグランピング）、silver-week-glamping-hokkaido（秋サケ）、silver-week-glamping-kids-play（秋のサツマイモ・栗拾い）、silver-week-glamping-tokai、silver-week-glamping-with-dogs-pets（秋の連休・涼しく）。地名・食材名で冬でも自然なものは無理に変えず、季節表現だけ直す。
3. 報告にデプロイID・実行時刻・コミットハッシュ・IndexNow結果を実値で書く（未来形で終わらせない）。
4. ローカル検品: 対象48件で禁止語句・文字化け0件、SW語0件、主力記事写真17枚・実写明記を確認してから、最後に1回だけデプロイし、本番でも同じ確認をして報告する。
