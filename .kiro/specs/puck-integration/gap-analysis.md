# ギャップ分析: puck-integration

## 1. 現状調査

### 1.1 既存アセット

| カテゴリ | アセット | 状態 |
|---------|--------|------|
| Molecules（フィールド） | TextInput, TextArea, Select, Checkbox, Radio, Toggle, Slider, CheckboxList | 実装済み・Props 型定義あり |
| Organisms（レイアウト） | Section, Tabs, Grid, Repeater | 実装済み・Props 型定義あり |
| 型定義 | BaseFieldProps, ValidationFunction, ValidationError | 実装済み |
| コンテキスト | FormProvider / useFormContext | 実装済み（values, errors, touched, isSubmitting） |
| ビルド設定 | Vite library mode（ESM + CJS デュアル出力） | 実装済み |
| サブパスエクスポート | `./validators` エントリポイント | 実装済み（パターン確立） |
| Storybook | 全コンポーネントにストーリーあり | 実装済み |

### 1.2 既存パターン・規約

- **コンポーネント構造**: `ComponentName/` フォルダに `.tsx`, `.types.ts`, `.stories.tsx`, `index.ts` を co-location
- **エクスポート階層**: `src/index.ts` → `src/components/index.ts` → カテゴリ `index.ts` → コンポーネント `index.ts`
- **Vite ビルドエントリ**: `vite.config.ts` の `lib.entry` にオブジェクト形式で複数エントリポイントを定義
- **外部依存の分離**: `rollupOptions.external` で React を外部化、サブパスで機能分離
- **Props 設計**: `BaseFieldProps` を継承し、コンポーネント固有の Props を追加

### 1.3 Puck パッケージ情報

| 項目 | 詳細 |
|------|------|
| パッケージ | `@measured/puck` |
| バージョン | 0.20.2 |
| peerDependencies | `react: ^18.0.0 \|\| ^19.0.0` |
| React 互換性 | FormCraft の `react: ^18.0.0` と互換 |
| ライセンス | MIT |
| 主要エクスポート | `Puck`（エディタ）, `Render`（レンダラー）, `Config` 型 |

---

## 2. 要件対アセットマッピング

### Requirement 1: Puck セットアップ

| 技術的ニーズ | 既存アセット | ギャップ |
|------------|-----------|--------|
| `@measured/puck` 依存関係 | なし | **Missing**: package.json に追加が必要 |
| `FormEditor` ラッパーコンポーネント | なし | **Missing**: 新規作成が必要 |
| Puck CSS インポート | Tailwind CSS のみ | **Missing**: `@measured/puck/puck.css` インポート戦略の検討が必要 |

### Requirement 2: コンポーネント登録

| 技術的ニーズ | 既存アセット | ギャップ |
|------------|-----------|--------|
| Puck Config 定義 | なし | **Missing**: FormCraft Props → Puck Fields マッピングが必要 |
| フィールドコンポーネント登録 | Molecules 8 コンポーネント（実装済み） | **Missing**: Puck `ComponentConfig` ラッパーの作成 |
| レイアウトコンポーネント登録 | Section, Tabs, Grid, Repeater（実装済み） | **Missing**: Puck のスロット/children 対応が必要 |
| カテゴリグループ化 | なし | **Missing**: Puck `categories` 設定の作成 |
| Props → Puck Fields 変換 | BaseFieldProps 型あり | **Constraint**: 一部の Props（ReactNode 型: prefix, suffix, icon）は Puck Fields で直接表現不可 |

### Requirement 3: JSON エクスポート/インポート

| 技術的ニーズ | 既存アセット | ギャップ |
|------------|-----------|--------|
| Puck Data 出力 | なし | **低ギャップ**: Puck `onPublish` が標準で提供 |
| 初期データ復元 | なし | **低ギャップ**: Puck `data` prop が標準で提供 |
| TypeScript 型定義 | なし | **Missing**: FormCraft 固有の `FormEditorData` 型の作成 |

### Requirement 4: フォーム定義のレンダリング

| 技術的ニーズ | 既存アセット | ギャップ |
|------------|-----------|--------|
| `FormRenderer` コンポーネント | なし | **Missing**: Puck `Render` をラップした新規コンポーネント |
| FormContext 統合 | FormProvider / useFormContext（実装済み） | **Constraint**: Puck Render 内で FormProvider を自動ラップする仕組みが必要 |
| onSubmit 処理 | FormContext に `isSubmitting` はあるが submit 処理なし | **Missing**: FormRenderer に submit ハンドリングの追加が必要 |
| フォールバック UI | なし | **Missing**: 無効データ時のエラーバウンダリ/フォールバック |

### Requirement 5: カスタマイズ

| 技術的ニーズ | 既存アセット | ギャップ |
|------------|-----------|--------|
| カスタムコンポーネント追加 | なし | **低ギャップ**: Puck Config のマージで対応可能 |
| ヘッダーアクション | なし | **低ギャップ**: Puck `headerActions` がそのまま使える |
| プラグイン対応 | なし | **低ギャップ**: Puck `plugins` prop のパススルー |

### Requirement 6: Storybook

| 技術的ニーズ | 既存アセット | ギャップ |
|------------|-----------|--------|
| FormEditor ストーリー | なし | **Missing**: 新規作成 |
| FormRenderer ストーリー | なし | **Missing**: 新規作成 |
| ワークフロー Example | `examples/` ディレクトリパターンあり | **Missing**: エディタ→保存→レンダリングの Example |

### Requirement 7: サブパスエクスポート

| 技術的ニーズ | 既存アセット | ギャップ |
|------------|-----------|--------|
| `./editor` エントリポイント | `./validators` パターン確立済み | **低ギャップ**: 同じパターンを踏襲 |
| Vite ビルドエントリ追加 | `vite.config.ts` にマルチエントリ対応済み | **低ギャップ**: `editor` エントリの追加 |
| Puck の依存分離 | `rollupOptions.external` パターンあり | **Research Needed**: `@measured/puck` を external にするか dependencies に含めるか |

---

## 3. 実装アプローチオプション

### Option A: Puck 薄ラッパー（推奨）

**方針**: FormCraft コンポーネントを Puck Config として登録し、`FormEditor` / `FormRenderer` は Puck の `<Puck>` / `<Render>` の薄いラッパーとして実装する。

**新規作成するもの**:
- `src/editor/` ディレクトリ（サブパスエクスポート用）
  - `FormEditor/FormEditor.tsx` — `<Puck>` ラッパー
  - `FormRenderer/FormRenderer.tsx` — `<Render>` + FormProvider ラッパー
  - `config/` — Puck Config 定義（コンポーネント登録、カテゴリ）
  - `types.ts` — エディタ固有の型定義
  - `index.ts` — サブパスエクスポートエントリ

**既存を拡張するもの**:
- `package.json` — `@measured/puck` 追加、`./editor` exports 追加
- `vite.config.ts` — `editor` ビルドエントリ追加
- `tsconfig.json` — 変更不要（`src` include でカバー済み）

**トレードオフ**:
- ✅ Puck の API をそのまま活かし、学習コストが低い
- ✅ Puck のアップデートに追従しやすい
- ✅ 既存の FormCraft コンポーネントに変更不要
- ✅ サブパスエクスポートで Puck 非利用者への影響ゼロ
- ❌ Puck の Data 形式に依存（独自スキーマにしたい場合は変換が必要）
- ❌ Puck の UI カスタマイズに制約される

### Option B: 独自エディタ + Puck エンジン

**方針**: Puck のヘッドレスモード（Composable API: `<Puck.Preview>`, `<Puck.Fields>` 等）を使い、エディタ UI を独自に構築する。

**トレードオフ**:
- ✅ 完全にカスタマイズ可能な UI
- ✅ FormCraft のデザインシステムに完全統合
- ❌ 実装量が大幅に増加（XL 規模）
- ❌ Puck の内部 API への依存度が高まる
- ❌ 初期リリースまでの時間が大幅に延びる

### Option C: ハイブリッド（段階的移行）

**方針**: Phase 1 で Option A（薄ラッパー）を実装し、Phase 2 以降で必要に応じて Composable API を活用した UI カスタマイズを追加する。

**トレードオフ**:
- ✅ 早期にMVPをリリース可能
- ✅ ユーザーフィードバックに基づいて段階的に改善
- ❌ Phase 2 でのリファクタリングコスト
- ❌ 初期は Puck デフォルト UI に制約される

---

## 4. 主要な技術的考慮事項

### 4.1 Props → Puck Fields マッピング

FormCraft の Props を Puck の Fields に変換する際の主な課題:

| FormCraft Props 型 | Puck Field 型 | 変換難易度 |
|-------------------|--------------|----------|
| `string` (label, placeholder) | `text` | 低 |
| `boolean` (required, disabled) | `radio` / カスタム | 低 |
| `number` (minValue, maxValue) | `number` | 低 |
| `SelectOption[]` (options) | `array` of `object` | 中 |
| `ReactNode` (prefix, icon, children) | 表現不可 | **高** — エディタでは文字列/選択肢に簡略化するか除外 |
| `ValidationFunction` | 表現不可 | **除外** — エディタでは設定不要（RendererでProps として注入） |
| コールバック (onChange, onBlur) | 表現不可 | **除外** — ランタイム時にのみ意味を持つ |

### 4.2 レイアウトコンポーネントの children 対応

Puck はコンポーネントの入れ子（スロット）をサポートしている。Section, Grid, Tabs 等のレイアウトコンポーネントは Puck の **DropZone** または **Slot fields** を使用して子コンポーネントの配置をサポートする必要がある。

**Research Needed**: Puck の DropZone API と Slot fields の具体的な実装パターン

### 4.3 Puck の依存管理戦略

| 戦略 | 説明 | 推奨度 |
|------|------|--------|
| `dependencies` | FormCraft に `@measured/puck` をバンドル | ❌ メインパッケージのサイズ増加 |
| `peerDependencies` | 利用者が自分でインストール | ✅ サブパスエクスポートと組み合わせれば最適 |
| `optionalDependencies` | インストールされていなくてもエラーにならない | △ 中間的だがDX がやや悪い |

**推奨**: `peerDependencies` + `peerDependenciesMeta` で optional 指定

### 4.4 CSS 統合

Puck は `@measured/puck/puck.css` のインポートが必要。FormCraft は Tailwind CSS v4 を使用しているため:
- Puck の CSS と Tailwind CSS の共存に問題がないか確認が必要
- サブパスエクスポート側で CSS をインポートする戦略の検討

**Research Needed**: Puck CSS と Tailwind CSS v4 の共存パターン

---

## 5. 複雑度・リスク評価

| 項目 | 評価 | 根拠 |
|------|------|------|
| **工数** | **M（3〜7日）** | Option A の薄ラッパーアプローチなら、Puck Config の定義とラッパーコンポーネント作成が主な作業。既存コンポーネントの変更は不要 |
| **リスク** | **中** | Puck は成熟したライブラリだが、FormCraft の Props → Puck Fields 変換と、レイアウトコンポーネントの DropZone/Slot 対応にはPuck API の深い理解が必要 |

### リスク詳細

| リスク | 影響度 | 対策 |
|--------|-------|------|
| ReactNode 型の Props がエディタで表現できない | 中 | エディタ用に簡略化した Props サブセットを定義 |
| Puck CSS と Tailwind CSS の競合 | 低〜中 | CSS スコーピングまたは Puck iframe モードで分離 |
| レイアウト入れ子（DropZone）の複雑さ | 中 | Puck の DropZone API を事前に PoC で検証 |
| FormContext との統合 | 低 | FormRenderer で FormProvider をラップするだけで対応可能 |

---

## 6. 設計フェーズへの推奨事項

### 推奨アプローチ
**Option A（Puck 薄ラッパー）** を推奨。理由:
- 工数対効果が最も高い
- 既存コードへの影響がゼロ
- サブパスエクスポートパターンが確立済み
- Puck のエコシステム（プラグイン等）をそのまま活用可能

### 設計フェーズで解決すべき Research Items

1. **DropZone / Slot API**: レイアウトコンポーネント（Section, Grid, Tabs）の子要素配置パターン
2. **CSS 統合**: `@measured/puck/puck.css` と Tailwind CSS v4 の共存方法（iframe モード vs スコーピング）
3. **Props サブセット定義**: エディタで設定可能な Props と、ランタイムのみの Props の明確な分離基準
4. **Puck Data 型拡張**: FormCraft 固有のメタデータ（バリデーションルール等）を Puck Data に含める方法
5. **`@measured/puck` の依存管理**: peerDependencies + optional vs dependencies の最終決定
