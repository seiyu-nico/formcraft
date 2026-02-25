# Implementation Plan

## 要件カバレッジマトリクス

| 要件 ID | タスク |
|---------|--------|
| 1.1 | 1.1 |
| 1.2 | 3.1 |
| 1.3 | 3.1 |
| 1.4 | 3.1 |
| 2.1 | 2.1 |
| 2.2 | 2.2 |
| 2.3 | 2.1, 2.2 |
| 2.4 | 2.1, 2.2 |
| 2.5 | 2.3 |
| 3.1 | 3.1 |
| 3.2 | 3.1 |
| 3.3 | 3.1 |
| 3.4 | 1.2 |
| 4.1 | 4.1 |
| 4.2 | 4.1 |
| 4.3 | 4.1 |
| 4.4 | 4.1 |
| 4.5 | 4.2 |
| 5.1 | 3.2 |
| 5.2 | 3.2 |
| 5.3 | 3.2 |
| 6.1 | 5.1 |
| 6.2 | 5.2 |
| 6.3 | 5.3 |
| 7.1 | 1.1 |
| 7.2 | 1.1, 1.2 |
| 7.3 | 1.1 |

## タスク一覧

- [ ] 1. プロジェクト基盤セットアップ
- [ ] 1.1 Puck パッケージ導入とビルド設定の更新
  - `@measured/puck` を peerDependencies（optional）と devDependencies に追加する
  - `package.json` の `exports` フィールドに `./editor` サブパスエクスポートを追加する
  - `vite.config.ts` の `lib.entry` に `editor/index` エントリを追加し、`rollupOptions.external` に `@measured/puck` を追加する
  - メインエントリポイント（`@challtech/formcraft`）からエディタモジュールが含まれないことを確認する
  - ビルドが正常に完了することを確認する
  - _Requirements: 1.1, 7.1, 7.2, 7.3_

- [ ] 1.2 エディタ型定義とモジュールエントリポイントの作成
  - Puck の `Config`, `Data`, `Plugin`, `Overrides` 型を利用し、FormCraft 固有の型エイリアス（`FormEditorData`, `FormCraftPuckConfig`, `PuckPlugin`, `PuckOverrides`）を定義する
  - 各 FormCraft コンポーネントに対応する Puck 用 Props インターフェース（`TextInputPuckProps`, `TextAreaPuckProps` 等 12 種）を定義する
  - `FormCraftComponents` インターフェースで全コンポーネントの型マップを統合する
  - `src/editor/index.ts` にサブパスエクスポートのエントリポイントを作成し、型定義をエクスポートする
  - _Requirements: 3.4, 7.2_

- [ ] 2. Puck Config（FormCraft コンポーネント登録）
- [ ] 2.1 (P) フィールドコンポーネントの Puck Config 定義
  - TextInput, TextArea, Select, Checkbox, Radio, Toggle, Slider, CheckboxList の 8 コンポーネントを Puck ComponentConfig として定義する
  - 共通 Props（`name`, `label`, `helperText`, `required`, `disabled`）を Puck フィールドにマッピングする
  - コンポーネント固有の Props（TextInput の `type` / `minLength` / `maxLength`, Select の `options` / `multiple`, Slider の `min` / `max` / `step` 等）を適切な Puck フィールド型で定義する
  - 各コンポーネントの `render` 関数で対応する FormCraft コンポーネントをインポートし、プレビュー表示を実現する
  - `validate`, `onChange` 等のランタイム専用 Props および `className`, `prefix` / `suffix` 等のエディタで表現不可な Props は除外する
  - _Requirements: 2.1, 2.3, 2.4_

- [ ] 2.2 (P) レイアウトコンポーネントの Puck Config 定義
  - Section, Grid, Tabs, Repeater の 4 コンポーネントを Puck ComponentConfig として定義する
  - 各コンポーネントに `slot` 型フィールドを使用し、子要素のドロップゾーンを実現する
  - Section は `heading`, `description` を text フィールドで編集可能にし、`children` slot で子要素を受け入れる
  - Grid は `columns` を select フィールド（1〜4 列）で選択可能にし、`children` slot でフィールドを配置する
  - Tabs は固定タブ数（2〜4）の slot 構成とし、`tabCount` select で表示タブ数を制御する（`tab1`, `tab2`, `tab3`, `tab4` の slot フィールド）
  - Repeater は `children` slot でテンプレート定義を提供し、繰り返しロジックはランタイムに委ねる
  - 各コンポーネントの `render` 関数で対応する FormCraft レイアウトコンポーネントをレンダリングする
  - _Requirements: 2.2, 2.3, 2.4_

- [ ] 2.3 カテゴリ定義と Config 統合エクスポート
  - 「フィールド」カテゴリに 8 つのフィールドコンポーネントを登録し、デフォルト展開状態にする
  - 「レイアウト」カテゴリに 4 つのレイアウトコンポーネントを登録し、デフォルト展開状態にする
  - フィールド Config とレイアウト Config を統合した `formCraftConfig` オブジェクトをエクスポートする
  - カテゴリ定義を Config に組み込み、サイドバーでのグループ表示を実現する
  - _Requirements: 2.5_

- [ ] 3. FormEditor コンポーネント
- [ ] 3.1 (P) FormEditor の基本実装
  - Puck `<Puck>` コンポーネントをラップし、`formCraftConfig` で初期化された FormEditor コンポーネントを作成する
  - `data` prop から Puck エディタの初期状態を復元する機能を実装する
  - `onPublish` コールバックで Publish ボタン押下時のフォーム定義出力を中継する
  - `onChange` コールバックでエディタ内容変更時のリアルタイム通知を中継する
  - Puck の CSS（`@measured/puck/puck.css`）をインポートし、エディタの見た目を正しく表示する
  - Puck iframe 内に FormCraft の Tailwind CSS スタイルシートを `overrides.iframe` で注入する
  - `headerTitle` と `height` prop によるエディタ表示のカスタマイズに対応する
  - _Requirements: 1.2, 1.3, 1.4, 3.1, 3.2, 3.3_

- [ ] 3.2 FormEditor のカスタマイズ機能
  - `customComponents` prop で追加コンポーネント定義をスプレッド演算子でデフォルト Config にマージする機能を実装する
  - `puckOverrides` prop でユーザー提供の Puck UI カスタマイズを内部 iframe override とディープマージする（ユーザーの `iframe` override と Tailwind 注入を合成）
  - `headerActions` prop でエディタヘッダーにカスタムアクションボタンを追加できるようにする
  - `plugins` prop で Puck プラグインの注入をサポートする
  - _Requirements: 5.1, 5.2, 5.3_

- [ ]* 3.3 FormEditor のテスト
  - FormEditor が Puck エディタを正しくマウント・アンマウントすることを検証する
  - `onPublish` と `onChange` コールバックが正しく呼ばれることを検証する
  - 初期データからエディタの状態が正しく復元されることを検証する
  - _Requirements: 1.2, 1.3, 3.1, 3.2, 3.3_

- [ ] 4. FormRenderer コンポーネント
- [ ] 4.1 (P) FormRenderer の基本実装
  - Puck `<Render>` コンポーネントと `formCraftConfig` を使い、JSON フォーム定義から FormCraft コンポーネントをレンダリングする
  - `FormProvider` でラップしてフォーム状態管理（値の収集、バリデーション）を提供する
  - `<form>` 要素でラップし、submit イベントで `useFormContext` から値を取得して `onSubmit` コールバックに渡す
  - `initialValues` prop とフォーム定義内の `defaultProps` をマージした初期値を `FormProvider` に渡す
  - `className` prop による追加スタイリングに対応する
  - _Requirements: 4.1, 4.2, 4.3, 4.4_

- [ ] 4.2 FormRenderer のフォールバック UI
  - `data` が null / undefined / 不正な構造の場合に、`fallback` prop の内容を表示する（デフォルト: 空の div）
  - データの有効性チェックロジックを実装し、エラーをスローせず安全にフォールバックする
  - `data` に `content` 配列が存在し、各要素に `type` と `props` が含まれることを検証する
  - _Requirements: 4.5_

- [ ]* 4.3 FormRenderer のテスト
  - JSON データから各 FormCraft コンポーネントが正しくレンダリングされることを検証する
  - FormContext 経由でフォーム値が収集されることを検証する
  - `onSubmit` コールバックが正しくフォームデータを返すことを検証する
  - 不正なデータに対してフォールバック UI が表示されることを検証する
  - _Requirements: 4.1, 4.2, 4.3, 4.4, 4.5_

- [ ] 5. Storybook ストーリーとワークフロー Example
- [ ] 5.1 (P) FormEditor の Storybook ストーリー
  - デフォルト状態（空のエディタ）のストーリーを作成する
  - 初期データ付き（事前構築されたフォーム定義）のストーリーを作成する
  - カスタマイズオプション（`headerActions`, `plugins`）を示すバリエーションストーリーを作成する
  - _Requirements: 6.1_

- [ ] 5.2 (P) FormRenderer の Storybook ストーリー
  - 保存されたフォーム定義からフォームをレンダリングするストーリーを作成する
  - フォーム送信とデータ取得の動作を確認できるストーリーを作成する
  - フォールバック UI（不正データ時）のストーリーを作成する
  - _Requirements: 6.2_

- [ ] 5.3 エディタ → 保存 → レンダリングのワークフロー Example
  - FormEditor でフォームを構築し、JSON をエクスポートする流れを示す
  - エクスポートされた JSON を FormRenderer で動的にレンダリングする
  - 一連のワークフロー（構築 → 保存 → レンダリング → 送信）をインタラクティブに体験できる Example ストーリーを `examples/` に配置する
  - _Requirements: 6.3_
