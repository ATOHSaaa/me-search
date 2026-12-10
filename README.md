# .me search

**.me search — personal site gallery**（[GitHub リポジトリ説明](https://github.com/ATOHSaaa/me-search)）

個人サイトやポートフォリオサイトなどを、スクリーンショット・タイトル・URL とあわせて一覧表示するギャラリーサイトのソースです（サイトの説明文は `src/components/SiteOg.astro` と同一の趣旨）。

## 公開 URL（稼働確認済み）

| URL | 結果 |
| --- | --- |
| [https://me.atohs.me/](https://me.atohs.me/) | **HTTP 200**（本番。GitHub Pages + カスタムドメイン `me.atohs.me`） |
| [https://atohsaaa.github.io/me-search/](https://atohsaaa.github.io/me-search/) | **301** → `me.atohs.me` へリダイレクト（別 URL としての閲覧は想定しない） |

- デプロイ: `main` への push で [GitHub Actions](.github/workflows/deploy-pages.yml) がビルドし GitHub Pages（`build_type: workflow`）へ公開
- カスタムドメイン: `public/CNAME` → `me.atohs.me`
- Cloudflare Workers（`*.workers.dev`）等のホストはリポジトリ内に設定なし

## 主な機能

- 掲載サイトをカード形式で一覧表示（各カードから元サイトへリンク）
- プレビュー表示の切り替え: PC 横レイアウト / スマホ縦レイアウト
- プレビュー媒体の切り替え: 静止画（WebP）/ スクロールなどの GIF（用意がある場合）。初回訪問時の既定は **GIF**
- 一覧の並び替え: **ランダム**（初回訪問時の既定）、掲載日（`addedAt`）、ドメイン取得日（`domainSince`）。ランダム以外は昇順・降順を切り替え可能
- サイト全体のライト / ダークテーマ（ヘッダーおよび `localStorage` で設定を保持）
- ビルド時に各掲載 URL の HTML から `<title>` を取得してカード見出しに利用（取得できない場合は `sites.json` の `title` または URL 表示にフォールバック）
- カードにドメイン取得日のラベル（`since YYYY-MM-DD`、データがある場合）
- ダークモード用プレビュー画像がある掲載サイトでは、ギャラリー側のテーマに応じて画像を切り替え
- [About](https://me.atohs.me/about/) / [プライバシーポリシー](https://me.atohs.me/privacy/) ページ

**タグについて:** `sites.json` の `tags` は掲載メタデータとして HTML の `data-tags` と `#me-search-tag-catalog` に出力されますが、**閲覧者向けのタグ絞り込み UI は現時点ではありません**（本番 HTML・クライアント script を確認済み）。

## 使い方（閲覧者向け）

1. [https://me.atohs.me](https://me.atohs.me) を開く
2. ヘッダーのボタンでレイアウト（PC 横 / スマホ）・静止画 / GIF・並び順・ライト / ダークテーマを調整する
3. 気になるカードをクリックして各サイトを別タブで開く

掲載の問い合わせや取り下げは、About ページから案内している [お問い合わせフォーム](https://docs.google.com/forms/d/e/1FAIpQLSfhnBJnf5_RxUvJbT2kNzY8RsiKdR6hxISK885unzBqXmIXvg/viewform) を利用してください。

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
   - `npm run domains` — RDAP 等からドメイン取得日を取得して `sites.json` を更新（一部ホスト・TLD は対象外）

生成物は `src/assets/shots/` に `<shot>.webp` / `<shot>-mobile.webp` および GIF（`<shot>.gif` / `<shot>-mobile.gif`、ダーク用 `-dark` 付きなど）として保存されます。

### 本番ビルド時の環境変数（参考）

GitHub Actions のビルドでは次を設定しています（ローカルの `npm run build` では未設定のため、分析タグは本番ビルド時のみ有効）:

| 変数名 | 用途 |
| --- | --- |
| `ASTRO_SITE` | サイトの絶対 URL（`https://me.atohs.me`） |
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