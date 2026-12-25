# Hoofprints of Great Horses

[![CI](https://github.com/etihw-fff/hoofprints-of-great-horses-public/actions/workflows/ci.yml/badge.svg)](https://github.com/etihw-fff/hoofprints-of-great-horses-public/actions/workflows/ci.yml)

偉大な競走馬たちが残した軌跡を、映像とインタラクティブな表現で辿るビジュアルアーカイブです。

## Webサイト

https://kudomashiro.me/hoofprints-of-great-horses/

## 主な機能

- 円形に配置されたカテゴリー選択インターフェース
- カテゴリー選択時の画面遷移アニメーション
- スクロール・ドラッグによる作品選択
- 慣性を伴う円形ナビゲーション
- メイン映像・ループ映像・終了画像の切り替え
- 映像再生に連動したトランジション
- デスクトップ・モバイルそれぞれに対応した操作設計

## 技術構成

| 分類                     | 技術                                                |
| ------------------------ | --------------------------------------------------- |
| Framework                | Next.js / App Router                                |
| UI                       | React                                               |
| Language                 | TypeScript                                          |
| Styling                  | Tailwind CSS / SCSS                                 |
| Animation                | GSAP / InertiaPlugin / @gsap/react                  |
| Text Animation           | shuffle-text                                        |
| Component Development    | Storybook / Vite                                    |
| Unit & Component Testing | Jest / React Testing Library                        |
| E2E Testing              | Playwright                                          |
| CI                       | GitHub Actions                                      |
| Code Quality             | ESLint / Stylelint / Prettier / Husky / lint-staged |

## 実装上の工夫

### 円形ナビゲーション

画面サイズ、半径、角度、作品数から各要素の座標と回転角度を計算し、円形のナビゲーションを構築しています。

### 慣性移動

デスクトップではスクロール入力による角速度をフレーム単位で減衰させ、モバイルでは描画中の角速度を利用してドラッグ終了後の慣性移動を実現しています。

### 映像再生と状態管理

ライティング、メイン映像、ループ映像、終了演出を段階的に管理し、GSAPのタイムラインと映像の再生状態を連携させています。

### コンポーネント設計

カテゴリー選択と作品閲覧を機能単位で分離しています。アニメーション、状態管理、座標計算をカスタムフックやユーティリティに切り出しています。

### 静的サイト生成

Next.jsのStatic ExportとgenerateStaticParamsを利用し、カテゴリーごとのページをビルド時に生成しています。

## ディレクトリ構成

```text
src/
├── app/                       # ページ・レイアウト
├── assets/                    # 画像・フォント
├── components/                # 共通UI
├── data/                      # カテゴリー・プレイリスト
├── features/
│   ├── category-navigation/   # カテゴリー選択
│   └── work-viewer/           # 作品閲覧・映像再生・操作制御
├── lib/                       # サイト設定
└── types/                     # 共通型定義

e2e/                           # E2Eテスト
.storybook/                    # Storybook設定
.github/workflows/             # CI設定
```

## セットアップ

### 動作環境

- Node.js >= 24.20.0 < 25
- npm >= 11.19.0 < 12

### インストール

```bash
npm ci
```

### 開発サーバー

```bash
npm run dev
```

http://localhost:3000/hoofprints-of-great-horses/ で確認できます。

### フォント

SatoshiはFontshareのCDNから読み込んでいます。
フォントファイル自体はリポジトリに含めていません。

- [Satoshi](https://www.fontshare.com/fonts/satoshi)
- [ITF Free Font License](https://www.fontshare.com/licenses/fs-1-1)

### メディア素材について

作品の再生に使用する動画・終了画像は `public/items/` に配置する構成ですが、これらの素材はGit管理対象に含まれていません。

参照するファイルパスは `src/data/playlist.ts` で定義しています。

リポジトリ単体でもビルドやUIの動作検証は可能ですが、作品の映像再生には別途メディア素材が必要です。

### 本番ビルド

```bash
npm run build
```

静的ファイルは `out/` に出力されます。

## Storybook

```bash
npm run storybook
```

http://localhost:6006 でコンポーネントを確認できます。

## テスト・品質管理

```bash
npm run check
npm run test:coverage
npm run build-storybook
npx playwright install chromium
npm run test:e2e
```

ユニットテスト・コンポーネントテストでは、円形配置の座標計算、状態管理、画面遷移、ナビゲーション、フォールバック表示などを検証しています。

E2Eテストでは、デスクトップ・モバイルの操作、スクロール・ドラッグによる回転、メニューの開閉、ページ遷移、404ページなどを検証しています。

GitHub Actionsでは、依存関係の監査、静的解析、型検査、テスト、Next.js・Storybookのビルドを自動実行しています。
