# このリポジトリで作業するときの決まり

- **日本語と英語は必ずセットで更新する。** 日本語の文言（`src/data/site.ts`、`src/data/room.ts`、`src/data/lab.ts`、`src/data/reading.ts`、`src/i18n.ts` の `ja`、`src/views/` の中の文言）を足したり変えたりしたら、同じ変更を英語版（`src/data/site.en.ts`、`src/data/room.en.ts`、`src/data/lab.en.ts`、`reading.ts` の `readingEn`・`notesEn`、`i18n.ts` の `en`）にも入れる。英語は直訳ではなく、自然な英語で。
- note の新しい記事が出たら、`src/data/reading.ts` の `notesEn` に英語のテーマ（と出典）を足す。年譜（`issues` の `entries`）に書き足したときも、英語版の同じ場所に足す。
- 写真のロールに `roll.json` の `note` を書いたら、`noteEn` も書く。
- 公開する個人情報は LinkedIn に載せている範囲まで。住所や家の近くの景色は載せない。
- コミットのたびに `npm run build` が通ることを確かめる。
