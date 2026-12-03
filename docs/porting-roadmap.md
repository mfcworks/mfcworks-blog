# Lightbi (Hugo) → Nuxt / Nuxt Content 移植ロードマップ

作成: 2026-12-03

## 進捗（2026-12-03 完了）

全22ステップ完了。フェーズ0〜2: Steps 1–14（0def0d0–2ebb652）、
フェーズ3: Steps 15–19（a93b821–7944dc4）、
フェーズ4: Steps 20–22（1401b2d / d889ee8 / cfe2a01）。
最終確認: `npm run build:search`（generate + Pagefind）成功、
全ルート200、RSS（/index.xml、記事13件）と sitemap（30 URL）を生成、
20言語のロケールルートとUI文字列を確認済み。
移植元: `lightbi/` フォルダ = 本家 `binokochumolvarghese/lightbi-hugo` の main ブランチ
最新版コピー（コミット `eb06426`, 2026-08-27, テーマ **Version 3**）

## 前提

- 既存の書きかけ移植ファイルは **Version 2 ベース** のため、原則として流用しない。
  - `app/app.config.ts`: V2 の `hugo.toml` 転記。V3 の新規パラメータ
    （`profileWelcomeHeading` / `profileWelcomeSubHeading` / `profileExploreText`）が無く、
    廃止された `lunrSearch` が残っている → Step 3 で作り直す
  - `app/components/navigation.vue`: V2 の `nav.html`（122行）転記。V3 の `nav.html` は
    89行に再構成され、検索が Pagefind モーダル方式に変わっている → Step 8 で作り直す
  - `app/components/Alert.vue` / `Counter.vue`: Nuxt Content スターターのサンプル。
    Lightbi と無関係 → 破棄
  - `app/pages/index.vue` / `[...slug].vue`: スターターのサンプル → 作り直す
- 流用できる土台: Nuxt 4.7.1 / @nuxt/content 3.17.0 / better-sqlite3 13.2.0
  （最新化済み、Node 26 でビルド成功確認済み）
- `lightbi/` フォルダ自体は移植の参照元としてのみ使い、Nuxt のビルドには含めない。

## Lightbi V3 の構成（移植対象の棚卸し）

| 領域 | 内容 |
|---|---|
| レイアウト | `baseof` / `index`（home）/ `list` / `single` / `terms` / `404` / `about` / `notes` / `collections` / `for` の 10 種 |
| partials | 31 ファイル。head, header, nav, footer(+custom), post_meta(+notes), preview カード 7 種, homeLayout 2 種（profile/blog）, seo 一式 9 ファイル, share-links, get_image, translation_link 等 |
| ショートコード | 13 種（gallery, img_gallery, carousel, mermaid, gist, columns 系, details, info_cards, bs 系） |
| CSS | `main.scss` 1,588 行 + `custom.scss` 410 行 + fonts / syntax / highlight / codeblock |
| JS・vendor | dark-mode.js, highlight.min.js, jQuery slim / Bootstrap 一式, Bootstrap Icons, GLightbox, Pagefind（検索インデックスは生成物） |
| フォント | Geist / Geist Mono / Libre Baskerville（V3 で Inter / Open Sans から変更） |
| 設定 | `exampleSite/hugo.toml`: Params（表示系フラグ多数）, Author（SNS 約20種）, menu.main, pagination（pagerSize 9）, sitemap |
| データ | `data/lightbi/social.toml`（ソーシャルアイコン定義 161 行） |
| コンテンツ種別 | post（記事）, notes, about, collections, for（献呈ページ）。タグは taxonomy |
| 記事 frontmatter | title / date / lastmod / description / tags / image / video / subtitle / bigimg / draft / toc / comments（Hugo は大文字小文字を区別しないため表記ゆれあり） |
| 多言語 | i18n 20 言語（en, ja, de, fr, zh-CN 他） |
| その他機能 | ダークモード, RSS, sitemap, Google Analytics, Disqus（遅延読込）, 関連記事, 前後記事ナビ, 読了時間・単語数表示 |

## 実行ステップ（全 22 ステップ）

各ステップは「ビルド成功＋対象ページの表示確認」で完了とする単位。

### フェーズ 0: 方針と設計（2）

1. **WIP の棚卸しと破棄** — 上記前提の通り、V2 ベースの移植ファイルを破棄し、
   スターター初期状態から再出発する。残すのは依存関係と `content.config.ts` の土台のみ
2. **コンテンツ設計** — コレクション定義（posts / notes / pages）と frontmatter の
   zod スキーマ確定（表記ゆれを小文字に正規化）、URL 設計
   （`/posts/...`, `/notes/...`, `/tags/...`, `/about`, `/collections`, `/for`）、
   画像の配置規約（`public/img/...`）を決める

### フェーズ 1: 基盤（4）

3. **設定の移植** — V3 の `hugo.toml` を基に `app.config.ts` を再作成。
   Params / Author / menu / pagination に加え、`social.toml` のアイコン定義も取り込む
4. **静的資産の配置** — フォント（Geist, Libre Baskerville）、favicon 一式、
   Bootstrap / Bootstrap Icons / GLightbox の vendor 資産、テーマ画像を `public/` へ配置
5. **スタイルの移植** — SCSS 5 ファイル（main 1,588 行が中心）を Nuxt で
   コンパイル可能にする（sass 導入、Bootstrap の includePaths 解決、CSS 変数と
   ダークモード用 `[data-theme]` の確認）
6. **共通レイアウト** — `baseof.html` 相当を `layouts/default.vue` 化
   （head / nav / header / footer の枠組み）。`app.vue` を差し替える

### フェーズ 2: 主要ページ（8）

7. **head / SEO** — タイトル・description の生成規則（ページ種別ごと）、
   OGP / Twitter カード、JSON-LD 構造化データ（website / organization /
   article / breadcrumb / post）
8. **ナビゲーション** — V3 の `nav.html` を再移植。メニュー＋子メニューの
   ドロップダウン、現在地の active 判定、ダークモード切替ボタンの置き場、
   検索モーダルの起動ボタンまで（言語切替は Step 21 で有効化）
9. **header / footer** — header（パンくず、タイトル、post_meta: 日付・読了時間・
   タグ等）と footer（ソーシャルアイコン、著作権、クレジット表示）
10. **ホーム（profile 版）** — `homeLayout/profile.html`。V3 の新規パラメータ
    （welcome 見出し・サブ見出し・explore テキスト）、プロフィール写真、SNS リンク
11. **ホーム（blog 版）と一覧** — `homeLayout/blog.html` と `list.html`。
    `homepageLayout` での切替、ページネーション（9 件/ページ）
12. **プレビューカード群** — カード振り分け（`post_preview_card`）＋
    画像位置 3 種（top / middle / bottom）＋ 画像なし / リスト / notes 用の計 7 種。
    `previewCardImagePlacement` パラメータ対応
13. **記事詳細** — `single.html`。本文、画像・動画ヘッダー、**TOC サイドバー
    （V3 新規）**、タグピル、share-links、前後記事ナビ、関連記事（タグ一致・
    上限 3 件）、Disqus 枠
14. **残りのページ群** — notes 一覧、about、collections、for（献呈ページ）、
    タグ一覧（`terms.html` のアコーディオン）、タグ別一覧、404

### フェーズ 3: 機能（5）

15. **ダークモード** — `dark-mode.js` を composable / plugin 化。
    localStorage 保存、OS 設定追従、他タブ同期
16. **検索** — V3 の Pagefind 方式を Nuxt で実現する
    （`nuxt generate` 後に Pagefind インデックスを生成するビルド手順＋
    検索モーダル UI）。旧 Lunr は使わない
17. **ショートコード: 画像系** — gallery / img_gallery / carousel を
    MDC コンポーネント化し、GLightbox と連携
18. **ショートコード: レイアウト系** — columns / column / bs_row / bs_img_card /
    details / info_cards（＋ div 開閉系の代替表現）
19. **ショートコード: 埋め込み系** — mermaid / gist。
    あわせてコードハイライト方針（テーマ同梱 HLJS か、Nuxt Content 標準の
    Shiki か）を決めて統一する

### フェーズ 4: 移行と仕上げ（3）

20. **サンプルコンテンツ移行** — exampleSite の記事 13 件・notes・about を
    Step 2 のスキーマに正規化して `content/` へ移し、全ページの動作サンプルにする
21. **多言語（i18n）** — 20 言語の yaml を @nuxtjs/i18n へ移行し、
    nav の言語切替を有効化する ※規模が大きいため後回し可
22. **最終検証と仕上げ** — GA / RSS / sitemap の有効化、全ルートの
    `generate` 成功、Hugo デモサイトとの見た目比較、404 を含む表示確認

## 備考

- Step 21（多言語）を除いた **21 ステップが単一言語での完全移植**、
  全 22 ステップで本家 V3 と機能的に等価になる想定。
- 順序の依存が強いのは 2 → 3〜6 → 7〜14 で、15〜19 は 14 以降なら並行可能。
