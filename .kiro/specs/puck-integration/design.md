# Technical Design: puck-integration

## Overview

**Purpose**: FormCraft に Puck ビジュアルエディタを統合し、ドラッグ&ドロップによるフォーム構築・プレビュー・JSON エクスポート機能を提供する。

**Users**: FormCraft ライブラリの利用者（React 開発者）が、コードを書かずにフォームを視覚的に構築し、保存された JSON 定義からフォームをレンダリングするワークフローで使用する。

**Impact**: 既存の FormCraft コンポーネントには変更を加えず、`@challtech/formcraft/editor` サブパスエクスポートとして新規モジュールを追加する。メインパッケージの利用者に影響はない。

### Goals
- FormCraft の既存コンポーネントを Puck エディタでドラッグ&ドロップ配置可能にする
- JSON ベースのフォーム定義を出力し、`FormRenderer` で動的にレンダリングする
- `@challtech/formcraft/editor` サブパスで Puck 依存を分離し、メインパッケージのバンドルサイズに影響しない

### Non-Goals
- Puck の Composable API を使った独自エディタ UI の構築（将来の拡張として検討）
- フォーム定義のサーバーサイド永続化機能の提供（利用者のアプリケーション側で実装）
- FormCraft 既存コンポーネントのインターフェース変更
- Puck のテーマカスタマイズ機能の提供

## Architecture

### Existing Architecture Analysis

FormCraft は Atomic Design に基づくコンポーネントライブラリとして構築されており、以下のパターンが確立されている:

- **サブパスエクスポート**: `./validators` エントリポイントが `vite.config.ts` のマルチエントリ + `package.json` exports で実装済み
- **Vite library mode**: ESM + CJS デュアル出力、React を external 化
- **FormContext**: `FormProvider` / `useFormContext` によるフォーム状態管理（values, errors, touched, isSubmitting）
- **BaseFieldProps**: 全フィールドコンポーネントの基底インターフェース

これらのパターンをそのまま踏襲し、`src/editor/` に新規モジュールを追加する。

### Architecture Pattern & Boundary Map

```mermaid
graph TB
    subgraph MainPackage[formcraft メインパッケージ]
        Components[Atoms / Molecules / Organisms]
        Context[FormProvider / useFormContext]
        Types[BaseFieldProps / 型定義]
    end

    subgraph EditorPackage[formcraft/editor サブパス]
        FormEditor[FormEditor コンポーネント]
        FormRenderer[FormRenderer コンポーネント]
        PuckConfig[Puck Config 定義]
        EditorTypes[エディタ型定義]
    end

    subgraph External[外部依存]
        Puck[measured/puck]
    end

    FormEditor --> Puck
    FormEditor --> PuckConfig
    FormRenderer --> Puck
    FormRenderer --> PuckConfig
    FormRenderer --> Context
    PuckConfig --> Components
    EditorTypes --> Puck
```

**Architecture Integration**:
- **Selected Pattern**: 薄ラッパー — Puck の `<Puck>` / `<Render>` を FormCraft 固有の Config でラップ
- **Domain Boundaries**: エディタ機能は `src/editor/` に完全に分離。メインパッケージの `src/components/` には一切変更なし
- **Existing Patterns Preserved**: サブパスエクスポート、Vite マルチエントリ、co-location 構造
- **Steering Compliance**: Atomic Design 原則、関数ベースバリデーション、Scoped Package + Subpath Exports

### Technology Stack

| Layer | Choice / Version | Role in Feature | Notes |
|-------|------------------|-----------------|-------|
| UI エディタ | `@measured/puck` ^0.20.2 | D&D エディタ + レンダラー | peerDependencies (optional) |
| UI コンポーネント | FormCraft 既存 Molecules / Organisms | Puck コンポーネントとして登録 | 変更なし |
| フォーム状態管理 | FormProvider / useFormContext | FormRenderer でのフォーム状態管理 | 既存を再利用 |
| ビルド | Vite library mode | `editor` エントリポイント追加 | 既存パターン踏襲 |
| スタイル | Tailwind CSS v4 + Puck CSS | iframe 内に Tailwind 注入 | overrides.iframe で対応 |

## System Flows

### エディタ → 保存 → レンダリングフロー

```mermaid
sequenceDiagram
    participant Dev as 開発者
    participant Editor as FormEditor
    participant Puck as Puck Engine
    participant App as アプリケーション
    participant Renderer as FormRenderer

    Dev->>Editor: data prop で初期データを渡す
    Editor->>Puck: Config + Data で初期化
    Puck-->>Editor: エディタ UI を表示

    Dev->>Puck: コンポーネントを D&D で配置
    Puck-->>Editor: onChange で Data を通知
    Dev->>Puck: Publish ボタンをクリック
    Puck-->>Editor: onPublish で最終 Data を通知
    Editor-->>App: FormEditorData を返却

    App->>App: JSON を永続化

    App->>Renderer: data prop で JSON を渡す
    Renderer->>Renderer: FormProvider でラップ
    Renderer->>Puck: Render に Config + Data を渡す
    Puck-->>Renderer: FormCraft コンポーネントをレンダリング
    Dev->>Renderer: フォーム入力・送信
    Renderer-->>App: onSubmit でフォームデータを返却
```

## Requirements Traceability

| Requirement | Summary | Components | Interfaces | Flows |
|-------------|---------|------------|------------|-------|
| 1.1 | Puck 依存関係追加 | — | — | — |
| 1.2 | FormEditor コンポーネント | FormEditor | FormEditorProps | エディタフロー |
| 1.3 | D&D エディタ UI 表示 | FormEditor, PuckConfig | — | エディタフロー |
| 1.4 | Puck CSS の統合 | FormEditor | — | — |
| 2.1 | Molecules の Puck 登録 | PuckConfig (fieldComponents) | ComponentConfig | — |
| 2.2 | Organisms の Puck 登録 | PuckConfig (layoutComponents) | ComponentConfig | — |
| 2.3 | Props → Puck Fields マッピング | PuckConfig | FieldConfig | — |
| 2.4 | プレビュー表示 | PuckConfig (render 関数) | — | エディタフロー |
| 2.5 | カテゴリグループ化 | PuckConfig (categories) | — | — |
| 3.1 | JSON エクスポート | FormEditor | onPublish | エディタフロー |
| 3.2 | JSON インポート | FormEditor | data prop | エディタフロー |
| 3.3 | onChange コールバック | FormEditor | onPublish | エディタフロー |
| 3.4 | TypeScript 型定義 | EditorTypes | FormEditorData | — |
| 4.1 | FormRenderer コンポーネント | FormRenderer | FormRendererProps | レンダリングフロー |
| 4.2 | フォーム定義のレンダリング | FormRenderer, PuckConfig | — | レンダリングフロー |
| 4.3 | FormContext 統合 | FormRenderer | — | レンダリングフロー |
| 4.4 | onSubmit 処理 | FormRenderer | onSubmit | レンダリングフロー |
| 4.5 | フォールバック UI | FormRenderer | — | — |
| 5.1 | カスタムコンポーネント追加 | FormEditor | customComponents prop, puckOverrides prop | — |
| 5.2 | ヘッダーアクション | FormEditor | headerActions prop | — |
| 5.3 | プラグイン対応 | FormEditor | plugins prop | — |
| 6.1 | FormEditor ストーリー | Storybook | — | — |
| 6.2 | FormRenderer ストーリー | Storybook | — | — |
| 6.3 | ワークフロー Example | Storybook | — | — |
| 7.1 | サブパスエクスポート | package.json, vite.config.ts | — | — |
| 7.2 | メインからの分離 | src/editor/index.ts | — | — |
| 7.3 | 依存の遅延ロード | package.json (peerDeps) | — | — |

## Components and Interfaces

| Component | Domain/Layer | Intent | Req Coverage | Key Dependencies | Contracts |
|-----------|-------------|--------|--------------|-----------------|-----------|
| FormEditor | Editor / UI | Puck エディタのラッパー | 1.2, 1.3, 1.4, 3.1, 3.2, 3.3, 5.1, 5.2, 5.3 | Puck (P0), PuckConfig (P0) | State |
| FormRenderer | Editor / UI | JSON → フォームレンダリング | 4.1, 4.2, 4.3, 4.4, 4.5 | Puck Render (P0), FormProvider (P0), PuckConfig (P0) | State |
| PuckConfig | Editor / Config | FormCraft → Puck Config 変換 | 2.1, 2.2, 2.3, 2.4, 2.5 | FormCraft Components (P0) | Service |
| EditorTypes | Editor / Types | エディタ固有の型定義 | 3.4 | Puck types (P0) | — |

### Editor / UI

#### FormEditor

| Field | Detail |
|-------|--------|
| Intent | Puck `<Puck>` コンポーネントをラップし、FormCraft 固有の Config で初期化されたビジュアルフォームエディタを提供する |
| Requirements | 1.2, 1.3, 1.4, 3.1, 3.2, 3.3, 5.1, 5.2, 5.3 |

**Responsibilities & Constraints**
- Puck エディタの初期化とライフサイクル管理
- デフォルト Config と利用者提供のカスタム Config のマージ
- Puck CSS + Tailwind CSS の iframe 注入
- Puck の onPublish / onChange イベントの中継

**Dependencies**
- External: `@measured/puck` — Puck エディタコンポーネント (P0)
- Inbound: PuckConfig — デフォルトの FormCraft コンポーネント Config (P0)

**Contracts**: State [x]

##### State Management

```typescript
interface FormEditorProps {
  /** エディタの初期データ */
  data?: FormEditorData;

  /** Publish ボタン押下時のコールバック */
  onPublish: (data: FormEditorData) => void;

  /** エディタ内容変更時のコールバック */
  onChange?: (data: FormEditorData) => void;

  /** 追加の Puck コンポーネント定義（デフォルト Config にマージ） */
  customComponents?: Partial<FormCraftPuckConfig['components']>;

  /** Puck UI のカスタマイズ（iframe, header, fields 等のレンダリング差し替え） */
  puckOverrides?: Partial<PuckOverrides>;

  /** エディタヘッダーに追加するアクションボタン */
  headerActions?: React.ReactNode;

  /** Puck プラグイン */
  plugins?: PuckPlugin[];

  /** エディタのタイトル */
  headerTitle?: string;

  /** エディタの高さ */
  height?: string | number;
}
```

**Implementation Notes**
- `customComponents` prop で渡されたコンポーネント定義は、デフォルトの `formCraftConfig.components` にスプレッド演算子でマージする
- Puck の `iframe` は有効のままとし、内部で `overrides.iframe` を使って FormCraft の Tailwind CSS スタイルシートを注入する
- `puckOverrides` prop が渡された場合、内部の iframe override とユーザー提供の overrides をディープマージする（ユーザー提供の `iframe` override は内部の Tailwind 注入と合成）
- `@measured/puck/puck.css` は FormEditor コンポーネントファイル内でインポートする

#### FormRenderer

| Field | Detail |
|-------|--------|
| Intent | 保存された JSON フォーム定義を FormCraft コンポーネントとしてレンダリングし、FormContext によるフォーム状態管理を提供する |
| Requirements | 4.1, 4.2, 4.3, 4.4, 4.5 |

**Responsibilities & Constraints**
- Puck `<Render>` を使って JSON データを FormCraft コンポーネントにレンダリング
- `FormProvider` でラップしてフォーム状態管理を提供
- `<form>` 要素でラップして submit イベントをハンドリング
- 無効な data に対するフォールバック UI の表示

**Dependencies**
- External: `@measured/puck` — Render コンポーネント (P0)
- Inbound: PuckConfig — FormCraft コンポーネント Config (P0)
- Inbound: FormProvider — フォーム状態管理 (P0)

**Contracts**: State [x]

##### State Management

```typescript
interface FormRendererProps {
  /** レンダリングするフォーム定義（Puck Data 形式） */
  data: FormEditorData;

  /** フォーム送信時のコールバック */
  onSubmit?: (values: Record<string, unknown>) => void | Promise<void>;

  /** フォームの初期値（フォーム定義の defaultProps を上書き） */
  initialValues?: Record<string, unknown>;

  /** フォールバック UI（無効なデータ時に表示） */
  fallback?: React.ReactNode;

  /** 追加の CSS クラス */
  className?: string;
}
```

**Implementation Notes**
- `FormProvider` の `initialValues` は、`props.initialValues` とフォーム定義内の `defaultProps` をマージして生成する
- submit 時に `useFormContext` から `values` を取得し `onSubmit` に渡す
- `data` が null / undefined / 不正な構造の場合は `fallback` を表示（デフォルト: 空の div）

### Editor / Config

#### PuckConfig

| Field | Detail |
|-------|--------|
| Intent | FormCraft の既存コンポーネントを Puck Config として登録し、エディタで利用可能にする |
| Requirements | 2.1, 2.2, 2.3, 2.4, 2.5 |

**Responsibilities & Constraints**
- 全フィールドコンポーネント（8 Molecules）の Puck ComponentConfig 定義
- 全レイアウトコンポーネント（4 Organisms）の Puck ComponentConfig 定義（slot フィールド使用）
- カテゴリ定義（「フィールド」「レイアウト」）
- FormCraft Props のうちエディタで編集可能なサブセットのみを Puck Fields にマッピング

**Dependencies**
- Inbound: FormCraft Components — TextInput, TextArea, Select 等 (P0)

**Contracts**: Service [x]

##### Service Interface

```typescript
/** FormCraft 用の Puck Config 型 */
type FormCraftPuckConfig = Config<FormCraftComponents>;

/** エクスポートされる Config インスタンス */
const formCraftConfig: FormCraftPuckConfig;
```

**フィールドコンポーネントの Props → Puck Fields マッピング方針**:

共通フィールド（BaseFieldProps 由来）:

| FormCraft Prop | Puck Field Type | エディタ対応 |
|---------------|----------------|------------|
| `name` | `text` | 必須 — フォームフィールドの一意な名前 |
| `label` | `text` | 対応 |
| `helperText` | `text` | 対応 |
| `required` | `radio` (はい/いいえ) | 対応 |
| `disabled` | `radio` (はい/いいえ) | 対応 |
| `placeholder` | `text` | 対応（TextInput, TextArea, Select） |
| `defaultValue` | `text` / `number` | 対応（型に応じて） |
| `validate` | — | **除外** — ランタイム専用 |
| `onChange` 等 | — | **除外** — コールバックはランタイム専用 |
| `prefix` / `suffix` (ReactNode) | — | **除外** — ReactNode はエディタで表現不可 |
| `className` | — | **除外** — 開発者がコードで指定 |

コンポーネント固有フィールド例:

| Component | 固有 Puck Fields |
|-----------|-----------------|
| TextInput | `type` (select: text/email/password/tel/url/number), `minLength` (number), `maxLength` (number) |
| TextArea | `rows` (number), `minLength` (number), `maxLength` (number) |
| Select | `options` (array of {value, label}), `multiple` (radio) |
| Checkbox | — (label + required で十分) |
| Radio | `options` (array of {value, label}) |
| Toggle | — (label のみ) |
| Slider | `min` (number), `max` (number), `step` (number) |
| CheckboxList | `options` (array of {value, label}) |

**レイアウトコンポーネントの slot 設計**:

| Component | Slot Fields | Puck 登録方式 |
|-----------|------------|--------------|
| Section | `children: { type: "slot" }` | heading, description を text フィールドで編集 |
| Grid | `children: { type: "slot" }` | columns を select フィールドで編集 (1-4) |
| Tabs | 固定 2-4 タブとして `tab1: { type: "slot" }`, `tab2: { type: "slot" }` 等 | タブ数を select で選択、各タブに slot |
| Repeater | `children: { type: "slot" }` | テンプレートとしてのみ（繰り返しはランタイム） |

**カテゴリ定義**:

```typescript
const categories: Config['categories'] = {
  fields: {
    title: 'フィールド',
    components: [
      'TextInput', 'TextArea', 'Select', 'Checkbox',
      'Radio', 'Toggle', 'Slider', 'CheckboxList'
    ],
    defaultExpanded: true,
  },
  layout: {
    title: 'レイアウト',
    components: ['Section', 'Grid', 'Tabs', 'Repeater'],
    defaultExpanded: true,
  },
};
```

**Implementation Notes**
- 各コンポーネントの `render` 関数内で対応する FormCraft コンポーネントをインポートしてレンダリングする
- レイアウトコンポーネントの `render` では `puck.renderDropZone()` を使って slot をレンダリングする
- Tabs コンポーネントは動的タブ数の代わりに固定数（2〜4）の slot で対応し、`tabCount` select フィールドで表示タブ数を制御する

### Editor / Types

#### EditorTypes

| Field | Detail |
|-------|--------|
| Intent | エディタ固有の TypeScript 型定義を提供する |
| Requirements | 3.4 |

**Contracts**: 型定義のみ（ランタイム契約なし）

```typescript
import type { Config, Data, Plugin, Overrides } from '@measured/puck';

/** Puck UI カスタマイズ型の re-export */
type PuckOverrides = Overrides;

/** FormCraft Puck Config で使用するコンポーネント Props の型マップ */
interface FormCraftComponents {
  TextInput: TextInputPuckProps;
  TextArea: TextAreaPuckProps;
  Select: SelectPuckProps;
  Checkbox: CheckboxPuckProps;
  Radio: RadioPuckProps;
  Toggle: TogglePuckProps;
  Slider: SliderPuckProps;
  CheckboxList: CheckboxListPuckProps;
  Section: SectionPuckProps;
  Grid: GridPuckProps;
  Tabs: TabsPuckProps;
  Repeater: RepeaterPuckProps;
}

/** FormCraft 用の Puck Config 型 */
type FormCraftPuckConfig = Config<FormCraftComponents>;

/** フォーム定義データの型（JSON エクスポート/インポート用） */
type FormEditorData = Data<FormCraftComponents>;

/** Puck プラグイン型の re-export */
type PuckPlugin = Plugin;
```

各 `*PuckProps` はエディタで編集可能な Props のサブセットを定義する。例:

```typescript
interface TextInputPuckProps {
  name: string;
  label: string;
  type: 'text' | 'email' | 'password' | 'tel' | 'url' | 'number';
  placeholder: string;
  required: boolean;
  disabled: boolean;
  helperText: string;
  minLength: number;
  maxLength: number;
}
```

## Data Models

### Domain Model

エディタの主要なデータ構造は Puck の `Data` 型に準拠する:

```mermaid
erDiagram
    FormEditorData {
        RootData root
        Content content
        Record zones
    }
    Content ||--|{ ComponentData : contains
    ComponentData {
        string type
        Props props
        string id
    }
    FormRenderer ||--|| FormEditorData : receives
    FormEditor ||--|| FormEditorData : produces
    FormProvider ||--|{ FieldValue : manages
```

- **FormEditorData**: Puck `Data` のジェネリクス特殊化。`content` 配列にフォームフィールド/レイアウトのインスタンスを保持
- **ComponentData**: 各フィールド/レイアウトの型名（`type`）と Props（`props`）を保持
- **zones**: レイアウトコンポーネントの slot 内のコンテンツを zone 名でマッピング

## Error Handling

### Error Strategy

| カテゴリ | シナリオ | 対応 |
|---------|---------|------|
| 無効データ | FormRenderer に不正な JSON が渡される | フォールバック UI を表示（`fallback` prop） |
| 未登録コンポーネント | Config に含まれないコンポーネント型が data に存在 | Puck Render が自動的にスキップ |
| Puck 未インストール | `@measured/puck` が peerDependencies として未インストール | インポート時にモジュール解決エラー（標準動作） |

## Testing Strategy

### Unit Tests
- PuckConfig: 各コンポーネントの fields 定義が正しい型を持つことを検証
- PuckConfig: categories に全コンポーネントが含まれることを検証
- EditorTypes: 型定義のコンパイルチェック

### Integration Tests
- FormEditor: Puck エディタが正しくマウント・アンマウントされることを検証
- FormRenderer: JSON データからフォームが正しくレンダリングされることを検証
- FormRenderer: FormContext 経由でフォーム値が収集されることを検証
- FormRenderer: onSubmit コールバックが正しく呼ばれることを検証

### Storybook Tests
- FormEditor: デフォルト状態、初期データ付き状態のビジュアル確認
- FormRenderer: 保存されたフォーム定義のレンダリング確認
- ワークフロー Example: エディタ → 保存 → レンダリングの一連の動作確認

## Supporting References

### ビルド設定の変更

**package.json の追加**:

```jsonc
{
  "exports": {
    // 既存
    ".": { "import": "./dist/index.js", "require": "./dist/index.cjs", "types": "./dist/index.d.ts" },
    "./validators": { "import": "./dist/validators/index.js", "require": "./dist/validators/index.cjs", "types": "./dist/validators/index.d.ts" },
    // 新規追加
    "./editor": { "import": "./dist/editor/index.js", "require": "./dist/editor/index.cjs", "types": "./dist/editor/index.d.ts" }
  },
  "peerDependencies": {
    "react": "^18.0.0",
    "react-dom": "^18.0.0",
    "@measured/puck": "^0.20.0"  // 新規追加
  },
  "peerDependenciesMeta": {
    "@measured/puck": { "optional": true }  // 新規追加
  }
}
```

**vite.config.ts の変更**:

```typescript
// lib.entry に追加
entry: {
  index: resolve(__dirname, 'src/index.ts'),
  validators: resolve(__dirname, 'src/validators/index.ts'),
  'editor/index': resolve(__dirname, 'src/editor/index.ts'),  // 新規追加
},

// rollupOptions.external に追加
external: ['react', 'react-dom', 'react/jsx-runtime', '@measured/puck'],
```

### ディレクトリ構造

```
src/editor/
├── FormEditor/
│   ├── FormEditor.tsx
│   ├── FormEditor.types.ts
│   ├── FormEditor.stories.tsx
│   ├── FormEditor.test.tsx
│   └── index.ts
├── FormRenderer/
│   ├── FormRenderer.tsx
│   ├── FormRenderer.types.ts
│   ├── FormRenderer.stories.tsx
│   ├── FormRenderer.test.tsx
│   └── index.ts
├── config/
│   ├── fields.ts          # フィールドコンポーネント Config
│   ├── layouts.ts          # レイアウトコンポーネント Config
│   ├── categories.ts       # カテゴリ定義
│   └── index.ts            # Config 統合エクスポート
├── types.ts                # エディタ固有の型定義
└── index.ts                # サブパスエクスポートエントリ
```
