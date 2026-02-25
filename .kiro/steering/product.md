# Product Overview

FormCraft (`@challtech/formcraft`) は、Laravel Filament にインスパイアされた React ベースのフォームビルダーライブラリ。宣言的 API で複雑なフォームを効率的に構築するための npm パッケージとして提供される。

## Core Capabilities

1. **宣言的フォーム構築**: React コンポーネントとして使える直感的なフォームフィールドとレイアウト
2. **Atomic Design コンポーネント体系**: Atoms / Molecules / Organisms の3層で構成された再利用可能な UI
3. **関数ベースバリデーション**: Props として渡すバリデーション関数（同期/非同期対応）による柔軟な検証
4. **レスポンシブレイアウト**: Grid / Section / Tabs / Sidebar による多彩なフォームレイアウト
5. **Filament ライクな開発体験**: Laravel Filament の流暢な Builder パターンを React/TypeScript に適応

## Target Use Cases

- 管理画面・ダッシュボードのフォーム構築
- 複数ステップの登録フォーム
- 動的な繰り返しフィールド（Repeater）を含む複雑なフォーム
- カスタムバリデーション付きの業務アプリケーションフォーム

## Value Proposition

- **Filament の DX を React へ**: PHP 開発者が慣れ親しんだ API デザインを TypeScript の型安全性で提供
- **ゼロ依存バリデーション**: コアはバリデーションライブラリ非依存、Zod 等はサブパスエクスポートでオプション提供
- **Storybook ファースト**: 全コンポーネントがストーリー付きで、ライブラリ利用者がカタログとして参照可能

## Design Inspiration

Laravel Filament（`.references/filament/`）を主要なリファレンスとし、以下を参考にする：
- `packages/forms/src/Components/` — フォームビルダー API とフィールドコンポーネント
- Concerns トレイト — 共通機能の分離パターン
- Fluent Builder — メソッドチェーンによる宣言的構築

---
_Focus on patterns and purpose, not exhaustive feature lists_
