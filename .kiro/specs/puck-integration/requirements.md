# Requirements Document

## Introduction

FormCraft に Puck（React 向けオープンソースビジュアルエディタ）を導入し、ドラッグ&ドロップによるフォームビルダー体験を実現する。FormCraft の既存コンポーネント（Atoms / Molecules / Organisms）を Puck コンポーネントとして登録し、ユーザーがコードを書かずに視覚的にフォームを構築・プレビュー・エクスポートできる仕組みを提供する。出力は JSON ベースのフォーム定義であり、FormCraft の Render コンポーネントで動的にレンダリング可能とする。

## Requirements

### Requirement 1: Puck パッケージのセットアップと基本統合

**Objective:** As a 開発者, I want FormCraft プロジェクトに Puck を依存関係として導入し基本的なエディタを表示できるようにしたい, so that ビジュアルフォームビルダーの基盤が整う

#### Acceptance Criteria

1. The FormCraft shall `@measured/puck` を依存関係（dependencies）として含む
2. The FormCraft shall Puck エディタを React コンポーネントとしてラップした `FormEditor` コンポーネントをエクスポートする
3. When `FormEditor` コンポーネントがレンダリングされた時, the FormCraft shall Puck のドラッグ&ドロップエディタ UI を表示する
4. The FormCraft shall Puck の CSS スタイルを適切にインポートし、エディタの見た目が正しく表示される状態を保証する

### Requirement 2: FormCraft コンポーネントの Puck コンポーネント登録

**Objective:** As a 開発者, I want FormCraft の既存フォームコンポーネントを Puck のコンポーネントとして使えるようにしたい, so that ドラッグ&ドロップで FormCraft のフィールドを配置できる

#### Acceptance Criteria

1. The FormCraft shall 以下の Molecules コンポーネントを Puck コンポーネントとして登録する: TextInput, TextArea, Select, Checkbox, Radio, Toggle, Slider, CheckboxList
2. The FormCraft shall 以下の Organisms コンポーネントを Puck レイアウトまたはコンポーネントとして登録する: Section, Tabs, Grid, Repeater
3. The FormCraft shall 各 Puck コンポーネントに対して、対応する FormCraft の Props をエディタ上で設定可能なフィールドとして定義する（label, placeholder, required, helperText 等）
4. When Puck コンポーネントがエディタのキャンバスにドロップされた時, the FormCraft shall 対応する FormCraft コンポーネントをプレビュー表示する
5. The FormCraft shall Puck コンポーネントをカテゴリ別（フィールド、レイアウト）にグループ化してサイドバーに表示する

### Requirement 3: フォーム定義の JSON エクスポートとインポート

**Objective:** As a 開発者, I want ビジュアルエディタで構築したフォームを JSON として保存・読み込みしたい, so that フォーム定義をサーバーやファイルに永続化できる

#### Acceptance Criteria

1. When ユーザーがエディタでフォームを構築した時, the FormCraft shall Puck の Data オブジェクトとしてフォーム定義を JSON 形式で出力する
2. When `FormEditor` に初期データ（`data` prop）が渡された時, the FormCraft shall その JSON データからエディタの状態を復元する
3. When フォーム定義が変更された時, the FormCraft shall `onPublish` コールバックを通じて最新のフォーム定義を親コンポーネントに通知する
4. The FormCraft shall フォーム定義の JSON スキーマに TypeScript 型定義を提供する

### Requirement 4: フォーム定義のレンダリング

**Objective:** As a 開発者, I want 保存された JSON フォーム定義から実際に動作するフォームをレンダリングしたい, so that エンドユーザーがフォームに入力・送信できる

#### Acceptance Criteria

1. The FormCraft shall JSON フォーム定義を受け取り、対応する FormCraft コンポーネントをレンダリングする `FormRenderer` コンポーネントをエクスポートする
2. When `FormRenderer` に有効なフォーム定義が渡された時, the FormCraft shall 定義に含まれるすべてのフィールドとレイアウトを正しくレンダリングする
3. While `FormRenderer` がフォームをレンダリングしている間, the FormCraft shall FormContext によるフォーム状態管理（値の収集、バリデーション、送信）を提供する
4. When `FormRenderer` でフォームが送信された時, the FormCraft shall `onSubmit` コールバックを通じてフォームデータを親コンポーネントに通知する
5. If `FormRenderer` に無効または不完全なフォーム定義が渡された場合, the FormCraft shall エラーをスローせず、フォールバック UI を表示する

### Requirement 5: エディタのカスタマイズとオプション設定

**Objective:** As a 開発者, I want エディタの表示や動作をカスタマイズしたい, so that アプリケーションの要件に合わせてフォームビルダーを調整できる

#### Acceptance Criteria

1. Where カスタムコンポーネントが追加される場合, the FormCraft shall `FormEditor` に `overrides` prop を通じて追加の Puck コンポーネント登録を受け付ける
2. The FormCraft shall `FormEditor` に `headerActions` prop を通じてエディタヘッダーにカスタムアクションボタンを追加できる機能を提供する
3. Where Puck プラグインが指定される場合, the FormCraft shall `plugins` prop を通じて Puck プラグインの注入をサポートする

### Requirement 6: Storybook ドキュメントとサンプル

**Objective:** As a ライブラリ利用者, I want Storybook でフォームビルダーの使い方を確認したい, so that 導入方法と API を素早く理解できる

#### Acceptance Criteria

1. The FormCraft shall `FormEditor` コンポーネントの Storybook ストーリーを提供する（デフォルト状態、初期データ付き）
2. The FormCraft shall `FormRenderer` コンポーネントの Storybook ストーリーを提供する（保存されたフォーム定義のレンダリング例）
3. The FormCraft shall エディタで構築 → JSON 保存 → レンダリングの一連のワークフローを示す Example ストーリーを `examples/` に提供する

### Requirement 7: サブパスエクスポートとパッケージ構成

**Objective:** As a 開発者, I want Puck 関連の機能を選択的にインポートしたい, so that Puck を使わないプロジェクトではバンドルサイズに影響しない

#### Acceptance Criteria

1. The FormCraft shall Puck 関連コンポーネント（`FormEditor`, `FormRenderer`）を `@challtech/formcraft/editor` サブパスエクスポートとして提供する
2. The FormCraft shall メインエントリポイント（`@challtech/formcraft`）からは Puck 関連コンポーネントをエクスポートしない
3. The FormCraft shall `@challtech/formcraft/editor` のインポート時のみ `@measured/puck` が依存関係としてロードされるようにする
