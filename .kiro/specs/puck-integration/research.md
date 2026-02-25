# Research & Design Decisions: puck-integration

## Summary
- **Feature**: `puck-integration`
- **Discovery Scope**: Complex Integration（外部ライブラリ統合 + 新規サブパスエクスポート）
- **Key Findings**:
  - Puck v0.20.2 は `slot` フィールドタイプで入れ子コンポーネントをサポート（DropZone は非推奨）
  - Tailwind CSS v4 との統合は、ビルドタイムスキャンの制約により、プリセットスタイル + インラインスタイル方式が最適
  - Puck の `Config` / `Data` 型はジェネリクスで型安全に利用可能

## Research Log

### Puck の Slot フィールド vs DropZone
- **Context**: レイアウトコンポーネント（Section, Grid, Tabs）の children をどう表現するか
- **Sources Consulted**: [Puck ComponentConfig API](https://puckeditor.com/docs/api-reference/configuration/component-config), [DropZone API](https://puckeditor.com/docs/api-reference/components/drop-zone)
- **Findings**:
  - DropZone は非推奨（deprecated）、`slot` フィールドタイプへの移行が推奨
  - `slot` フィールドは `fields` 定義に `{ type: "slot" }` として宣言
  - `puck.renderDropZone({ zone: "fieldName" })` で render 関数内でスロットをレンダリング
  - `allow` / `disallow` でスロットに配置可能なコンポーネントを制限可能
- **Implications**: 全レイアウトコンポーネントで `slot` フィールドを使用。Section と Grid は単一スロット、Tabs は動的な複数スロットが必要

### Puck の ComponentConfig API
- **Context**: FormCraft コンポーネントを Puck に登録する方法
- **Sources Consulted**: [ComponentConfig API](https://puckeditor.com/docs/api-reference/configuration/component-config)
- **Findings**:
  - `render` 関数が必須。props + `puck` オブジェクト（dragRef, isEditing, metadata, renderDropZone）を受け取る
  - `fields` でエディタ UI を定義: text, textarea, number, select, radio, array, object, custom, slot
  - `defaultProps` で初期値を設定
  - `label` でサイドバー表示名を設定
  - `resolveData` で動的な props 計算が可能
  - `resolveFields` で条件付きフィールド表示が可能
- **Implications**: FormCraft の Props をエディタで編集可能なサブセットに変換し、`render` で FormCraft コンポーネントをラップ

### Puck の Data 型構造
- **Context**: フォーム定義の JSON 形式を理解し、型定義を提供する
- **Sources Consulted**: [Puck GitHub - Data.tsx](https://github.com/puckeditor/puck/blob/main/packages/core/types/Data.tsx)
- **Findings**:
  - `Data<Components, RootProps>` = `{ root, content, zones? }`
  - `Content` = `ComponentData[]`（コンポーネントインスタンスの配列）
  - `ComponentData` = `{ type: string, props: WithId<Props> }`
  - ジェネリクスで Config のコンポーネント型と連動した型安全性を提供
- **Implications**: FormCraft の Config 型を定義すれば、`Data` 型も自動的に型安全になる

### Tailwind CSS v4 と Puck の統合
- **Context**: Puck エディタ内で FormCraft コンポーネントの Tailwind スタイルを正しく表示する方法
- **Sources Consulted**: [Puck + Tailwind v4 ガイド](https://puckeditor.com/blog/how-to-build-a-react-page-builder-puck-and-tailwind-4)
- **Findings**:
  - Tailwind CSS v4 はビルドタイム生成のため、動的クラス名は使用不可
  - 3つのアプローチ: (1) プリセットスタイル + インライン (2) safelist.txt + @source (3) CDN（非推奨）
  - Puck はデフォルトで iframe モードを使用し、エディタ UI とプレビューの CSS を分離
  - iframe 内に Tailwind スタイルを注入するには `overrides.iframe` を使用
  - FormCraft コンポーネントは既に Tailwind のユーティリティクラスをハードコードしているため、動的クラス問題は発生しない
- **Implications**: FormCraft コンポーネントのスタイルはそのまま動作する。Puck の iframe overrides で Tailwind CSS を注入する設計が必要

### Puck の Overrides API
- **Context**: エディタの UI カスタマイズ方法
- **Sources Consulted**: [Puck Overrides API](https://puckeditor.com/docs/api-reference/overrides)
- **Findings**:
  - header, headerActions, fields, fieldLabel, fieldTypes, preview, iframe, drawer 等をオーバーライド可能
  - `iframe` override でスタイル注入が可能（Tailwind CSS 統合に使用）
  - API は experimental で破壊的変更の可能性あり
- **Implications**: `FormEditor` の `overrides` prop は Puck の Overrides 型をそのまま公開。iframe override はデフォルトで Tailwind CSS 注入を行う

### Puck の依存管理戦略
- **Context**: `@measured/puck` をどのように package.json に追加するか
- **Sources Consulted**: npm package info, Puck documentation
- **Findings**:
  - Puck v0.20.2 の peerDependencies: `react: ^18.0.0 || ^19.0.0`
  - FormCraft のメインパッケージに Puck を含めると、Puck を使わないユーザーにもバンドルされる
  - サブパスエクスポート + peerDependencies + optional 設定が最適
- **Implications**: `peerDependencies` に `@measured/puck` を追加し、`peerDependenciesMeta` で `optional: true` を設定。Vite ビルドでは `external` に追加

## Architecture Pattern Evaluation

| Option | Description | Strengths | Risks / Limitations | Notes |
|--------|-------------|-----------|---------------------|-------|
| 薄ラッパー | Puck の Puck/Render をラップ | 実装量最小、Puck 追従容易 | Puck Data 形式への依存 | **採用** |
| ヘッドレス | Puck Composable API で独自 UI | 完全カスタマイズ | 工数 XL、内部 API 依存 | 将来検討 |
| ハイブリッド | Phase 1 薄ラッパー → Phase 2 カスタマイズ | 段階的改善 | リファクタコスト | 発展パスとして有効 |

## Design Decisions

### Decision: Slot フィールドの採用（DropZone ではなく）
- **Context**: レイアウトコンポーネントの子要素配置方式
- **Alternatives Considered**:
  1. DropZone コンポーネント — 既存ドキュメントが多い
  2. Slot フィールド — Puck 推奨の新方式
- **Selected Approach**: Slot フィールド
- **Rationale**: DropZone は非推奨。Slot フィールドは Config 内で宣言的に定義でき、型安全性も高い
- **Trade-offs**: DropZone に比べドキュメント・サンプルが少ない
- **Follow-up**: Tabs コンポーネントの動的スロット数をどう扱うか要検証

### Decision: peerDependencies + optional での Puck 提供
- **Context**: `@measured/puck` の依存管理
- **Alternatives Considered**:
  1. dependencies — 常にバンドル
  2. peerDependencies + optional — 利用者が必要時にインストール
  3. optionalDependencies — 非必須依存
- **Selected Approach**: peerDependencies + peerDependenciesMeta optional
- **Rationale**: サブパスエクスポート `./editor` を使う場合のみ Puck が必要。使わないユーザーにはインストール不要
- **Trade-offs**: DX として `npm install @measured/puck` が追加ステップとなる
- **Follow-up**: README/Storybook で明確なセットアップガイドを提供

### Decision: Puck iframe + overrides.iframe で Tailwind CSS を注入
- **Context**: エディタプレビュー内での FormCraft スタイル表示
- **Alternatives Considered**:
  1. iframe なし（`iframe: { enabled: false }`）— CSS 競合リスク
  2. iframe + overrides.iframe で CSS 注入 — 分離された環境
  3. Tailwind CDN — 220KB オーバーヘッド
- **Selected Approach**: iframe + overrides.iframe
- **Rationale**: Puck デフォルトの iframe モードを活用し、FormCraft の Tailwind スタイルシートを注入。CSS 競合を回避
- **Trade-offs**: iframe 内でのスタイル管理がやや複雑
- **Follow-up**: `overrides.iframe` の具体的な実装パターンを実装フェーズで検証

## Risks & Mitigations
- Puck Overrides API が experimental — バージョン固定 + テストカバレッジで対応
- Tabs の動的スロットが slot フィールドで表現困難な場合 — Tabs は固定タブ数でのエディタ対応にスコープ制限
- Puck CSS と FormCraft Tailwind の競合 — iframe モードで完全分離

## References
- [Puck 公式ドキュメント](https://puckeditor.com/docs) — API リファレンス全般
- [Puck ComponentConfig](https://puckeditor.com/docs/api-reference/configuration/component-config) — コンポーネント登録 API
- [Puck + Tailwind v4](https://puckeditor.com/blog/how-to-build-a-react-page-builder-puck-and-tailwind-4) — CSS 統合ガイド
- [Puck GitHub - Data types](https://github.com/puckeditor/puck/blob/main/packages/core/types/Data.tsx) — 型定義
- [Puck Overrides API](https://puckeditor.com/docs/api-reference/overrides) — UI カスタマイズ
