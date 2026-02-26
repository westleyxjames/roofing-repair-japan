# 柏ルーフテック - HTML/CSS/JS ウェブサイト

このプロジェクトは、React アプリケーションを vanilla HTML, CSS, JavaScript に完全変換したものです。

## ✅ 完成したファイル（全ページ完成！）

### コアファイル
- ✅ `/public/styles.css` - 全ページ共通CSSスタイル
- ✅ `/public/script.js` - JavaScriptインタラクティブ機能

### メインページ
- ✅ `/public/index.html` - ホームページ（完全なコンテンツ付き）
- ✅ `/public/services.html` - サービス一覧ページ（5つのサービス詳細）
- ✅ `/public/pricing.html` - 料金表ページ（6つの料金プラン）
- ✅ `/public/about.html` - 会社案内ページ
- ✅ `/public/contact.html` - お問い合わせページ（フォーム付き）
- ✅ `/public/faq.html` - よくある質問ページ（アコーディオン機能付き）

### 法的ページ
- ✅ `/public/tokushoho.html` - 特定商取引法に基づく表記
- ✅ `/public/privacy.html` - プライバシーポリシー
- ✅ `/public/terms.html` - 利用規約
- ✅ `/public/disclaimer.html` - 免責事項

## 主な機能

### CSS機能
- レスポンシブデザイン（モバイルファースト）
- ダークブルー（#1e3a8a）+ ホワイト + グレーの配色
- カードレイアウト
- グリッドシステム
- フォームスタイル
- アコーディオンスタイル
- ボタン、アラート、フッターなど完全なコンポーネントシステム

### JavaScript機能
- モバイルナビゲーショントグル
- アコーディオン（FAQ用）
- フォーム送信処理
- スムーズスクロール

## 使用方法

1. `/public/` フォルダ内のファイルをウェブサーバーに配置
2. ブラウザで `index.html` を開く
3. すべてのページが静的HTMLとして動作

## ページ内容

### ホームページ (index.html)
- ヒーローセクション
- 選ばれる理由（4つの特徴）
- 提供サービス一覧
- 信頼セクション（3つの強み）
- 施工事例（2つのケーススタディ）
- ご依頼の流れ（4ステップ）
- 品質と安全へのこだわり
- お客様の声（2つのレビュー）
- 対応エリア（8市）
- 最終CTA

### サービスページ (services.html)
- 雨漏り修理（¥15,000〜）
- 屋根瓦修理（¥20,000〜）
- 屋根塗装（¥120,000〜）
- 台風・強風被害修理（¥30,000〜）
- 屋根点検サービス（¥8,000〜）

各サービスに施工の流れ、参考価格、画像付き

### 料金表ページ (pricing.html)
- 6つの料金プラン（カード形式）
- その他の費用一覧
- 支払い方法
- 火災保険情報

### 会社案内ページ (about.html)
- 会社概要
- 私たちの強み（4つ）
- 私たちの理念（4つ）
- 保有資格リスト
- 保険・保証情報
- 会社情報テーブル

### お問い合わせページ (contact.html)
- お問い合わせフォーム（動作可能）
- 電話でのお問い合わせカード
- 会社情報カード
- 緊急対応情報
- アクセスマップ

### FAQ ページ (faq.html)
- 12の質問と回答（アコーディオン形式）
- 追加質問セクション

### 法的ページ
すべて日本の法的要件に準拠した完全な内容

## ブラウザサポート

- Chrome（最新版）
- Firefox（最新版）
- Safari（最新版）
- Edge（最新版）
- モバイルブラウザ対応

## ディレクトリ構造

```
/public/
  ├── index.html           ✅ ホームページ
  ├── services.html        ✅ サービス一覧
  ├── pricing.html         ✅ 料金表
  ├── about.html           ✅ 会社案内
  ├── contact.html         ✅ お問い合わせ
  ├── faq.html             ✅ よくある質問
  ├── tokushoho.html       ✅ 特定商取引法
  ├── privacy.html         ✅ プライバシーポリシー
  ├── terms.html           ✅ 利用規約
  ├── disclaimer.html      ✅ 免責事項
  ├── styles.css           ✅ 共通CSS
  ├── script.js            ✅ 共通JavaScript
  └── README.md            ✅ このファイル
```

## カラーパレット

- Primary: #1e3a8a (ダークブルー)
- Secondary: #64748b (グレー)
- Accent: #1e40af (ブルー)
- Background: #ffffff (ホワイト)
- Muted: #f1f5f9 (ライトグレー)

## 連絡先情報

- 会社名: Kashiwa Roof Tech（柏ルーフテック）
- 電話: 080-4773-3928
- メール: help@kashiwarooftech.site
- 住所: 〒277-0932 千葉県柏市藤ケ谷新田54

## デプロイ

このウェブサイトは完全に静的なので、以下のような任意のホスティングサービスにデプロイできます：

- Netlify
- Vercel
- GitHub Pages
- AWS S3 + CloudFront
- Firebase Hosting

単に `/public/` フォルダの内容をアップロードするだけです！