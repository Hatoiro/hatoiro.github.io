# hatoiro.github.io

石黒晴翔 / Haruto Ishiguro の個人サイト。Astro でつくり、GitHub Pages で公開している。

## ページ（サイトは「部屋」の集まり）

| URL | 部屋 |
|---|---|
| `/` | ハブ。各年を雑誌の「号」に見立てた表紙と、各部屋の入口 |
| `/studyroom/` | noisy studyroom — ポッドキャストの全エピソード（YouTube から自動） |
| `/darkroom/` | Darkroom — 写真のコンタクトシート。タップで全画面 |
| `/#map` | Map room — 旅の一覧（各旅のページへ） |
| `/darkroom/<フォルダ名>/` | 旅（ロール）ごとのページ。写真と、その旅の学び（`site.ts` の `journeys`） |
| `/#archive` | Archive room — 年譜 |
| `/#lab` | Lab room — 作品と、制作中・実験中のもの |
| `/room/` | My room — 晴翔の部屋（3D。使えない端末では 2D） |
| `/front-room/` | Front room — プロフィール（LinkedIn と同じ範囲） |

`/photos/`・`/podcast/`・`/about/` は、それぞれ `/darkroom/`・`/studyroom/`・`/front-room/` に自動で転送される。

## 更新のしかた

- **文章・年譜・SNS・作品**: `src/data/site.ts` を書き換える。空欄の項目はページに出ない。
- **写真**: `photos/<年-月-名前>/` に入れるだけ（`photos/README.md`）。サイト用の画像からは位置情報などのメタデータが自動で消える。
- **作品の画像**（パンフレットのページなど）: `works/<名前>/` に入れて、`site.ts` の `works` で `images` に名前を書く（`works/README.md`）。
- **作品の動画**: `site.ts` の `works` で `youtube` に URL を貼る。
- **ポッドキャスト**: 何もしなくていい。毎朝と push のたびに YouTube の新着を取り込む。
- **公開準備中の表示**: `site.ts` の `draft` を `false` にすると検索エンジンに載るようになる。

push すると GitHub Actions が自動でビルドして公開する。

## 手元で動かす

```sh
npm install
npm run dev        # http://localhost:4321
npm run episodes   # ポッドキャストの新着を取り込む
npm run build
```

## 書体と色

- 書体: Murecho（Google Fonts）のみ。太さ 200 / 400 / 700 / 900
- 色: 生成り `#F3EFE6`、墨 `#111010`、暗室の赤 `#B5341C`（暗い背景では `#FF6A4D`）

## 英語版（/en/）

- 英語のページは `/en/` の下（`/en/`、`/en/darkroom/` など）。右上の地球のアイコンで、今見ているページの日本語版⇄英語版を切り替える。
- 文章：日本語は `src/data/site.ts`、英語は `src/data/site.en.ts`（同じ形）。部屋のパネルは `src/data/room.ts` / `room.en.ts`。
- ボタンや案内などの短い文言は `src/i18n.ts` の `ui`。
- ページの作りは `src/views/`（日本語・英語で共通）。`src/pages/` と `src/pages/en/` は、それを呼び出すだけ。
- 日本語版を書き換えたら、英語版も合わせて直す。ポッドキャストのエピソード名・写真のタイトルは日本語のまま。note の記事は `src/data/reading.ts` の `notesEn` に英語のテーマを書くと、英語版で英語になる（書かなければ日本語のまま）。
- 写真のロールの説明は、`roll.json` に `"noteEn": "..."`（ラベルなら `"labelEn"`）を書くと英語版で使われる。

