# .me search

個人サイトやポートフォリオなどを、スクリーンショット・タイトル・URL とあわせて一覧表示するギャラリーサイトのソースです。

## 公開 URL

- 本番: [https://me.atohs.me](https://me.atohs.me)

`main` ブランチへの push をきっかけに [GitHub Actions](.github/workflows/deploy-pages.yml) がビルドし、GitHub Pages へデプロイします。カスタムドメインは `public/CNAME`（`me.atohs.me`）で指定しています。

## 主な機能

- 掲載サイトをカード形式で一覧表示（各カードから元サイトへリンク）
- プレビュー表示の切り替え: PC 横レイアウト / スマホ縦レイアウト
- プレビュー媒体の切り替え: 静止画（WebP）/ スクロールなどの GIF（用意がある場合）
- 一覧の並び替え: ランダム、掲載日（`addedAt`）、ドメイン取得日（`domainSince`）。ランダム以外は昇順・降順を切り替え可能
- サイト全体のライト / ダークテーマ（表示設定はブラウザの `localStorage` に保存）
- ビルド時に各掲載 URL の HTML から `<title>` を取得してカード見出しに利用（取得できない場合は `sites.json` の `title` または URL 表示にフォールバック）
- カードにドメイン取得日のラベル（`since YYYY-MM-DD`、データがある場合）
- ダークモード用のプレビュー画像がある掲載サイトでは、テーマに応じて切り替え
- [About](https://me.atohs.me/about/) / [プライバシーポリシー](https://me.atohs.me/privacy/) ページ

## 使い方（閲覧者向け）

1. [https://me.atohs.me](https://me.atohs.me) を開く
2. ヘッダーのボタンで表示レイアウト・静止画/GIF・並び順・テーマを調整する
3. 気になるカードをクリックして各サイトを別タブで開く

掲載の問い合わせや取り下げは、サイト内 About ページから案内している [お問い合わせフォーム](https://docs.google.com/forms/d/e/1FAIpQLSfhnBJnf5_RxUvJbT2kNzY8RsiKdR6hxISK885unzBqXmIXvg/viewform) を利用してください。

## ローカルでの動かし方

### 必要環境

- [Node.js](https://nodejs.org/) **22.23.4 以上**（`package.json` の `engines` を参照）

### インストールと開発サーバー

```sh
npm ci
npm run dev
```

ビルド成果物の確認:

```sh
npm run build
npm run preview
```

### 掲載サイトの追加・更新（メンテナ向け）

1. `src/data/sites.json` にエントリを追加または編集する（最低限 `url` と `shot`。任意で `addedAt`、`title`、`tags`、`lang`、`domainSince` など）
2. プレビュー画像を生成する（ローカルに **Google Chrome** が必要。Playwright が `channel: 'chrome'` で起動します）:

```sh
npm run shoot
# 特定の shot 名だけ更新する例:
npm run shoot chromatica
```

3. 必要に応じて補助スクリプトを実行する:
   - `npm run titles` — 各 URL の `<title>` を取得して `sites.json` を更新
   - `npm run domains` — RDAP 等からドメイン取得日を取得して `sites.json` を更新（一部 TLD は対象外）

生成物は `src/assets/shots/` に `<shot>.webp` / `<shot>-mobile.webp` および GIF（`<shot>.gif` / `<shot>-mobile.gif` など）として保存されます。

### 本番ビルド時の環境変数（参考）

GitHub Actions のビルドでは次を設定しています（ローカルの `npm run build` では未設定のため、分析タグは本番のみ有効）:

| 変数名 | 用途 |
| --- | --- |
| `ASTRO_SITE` | サイトの絶対 URL（例: `https://me.atohs.me`） |
| `ASTRO_BASE` | ベースパス（本番は `/`） |
| `PUBLIC_GTM_CONTAINER_ID` | Google Tag Manager |
| `PUBLIC_GA_MEASUREMENT_ID` | Google Analytics 4 |
| `PUBLIC_CLARITY_PROJECT_ID` | Microsoft Clarity（リポジトリ Secrets、任意） |

GitHub Pages を初めて有効にする場合は、リポジトリの **Settings → Pages → Build and deployment** で **GitHub Actions** を選択してください。

## 使っている技術

- [Astro](https://astro.build/) 7
- TypeScript
- スクリーンショット取得: [Playwright](https://playwright.dev/)（`playwright-core`）、[sharp](https://sharp.pixelplumbing.com/)、[gifenc](https://www.npmjs.com/package/gifenc)
- ホスティング: GitHub Pages（Workflow: `.github/workflows/deploy-pages.yml`）

## 作者

伊藤祥太（あとーす）

- Web: [https://atohs.me](https://atohs.me)
- X: [@atohsaaa](https://x.com/atohsaaa)