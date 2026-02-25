# Project Structure

## Organization Philosophy

**Atomic Design** をベースとしたコンポーネント階層設計。各コンポーネントはフォルダ単位で自己完結し、テスト・ストーリー・型定義を co-location する。

## Directory Patterns

### Components（Atomic Design 3層）
**Location**: `src/components/{atoms,molecules,organisms}/`
**Purpose**: UI コンポーネントを複雑度に応じて3層に分類
**Pattern**:
- **Atoms**: 単一責任のプリミティブ（Button, Label, Badge, Icon 等）
- **Molecules**: Atoms を組み合わせた複合コンポーネント（TextInput, Select, Grid, Checkbox 等）
- **Organisms**: Molecules/Atoms を統合した高次レイアウト（Section, Tabs, Sidebar, Repeater）

### Component Folder Structure
**Pattern**: 1コンポーネント = 1フォルダ、PascalCase
```
ComponentName/
├── ComponentName.tsx          # 実装
├── ComponentName.types.ts     # Props 型定義
├── ComponentName.stories.tsx  # Storybook ストーリー
├── ComponentName.test.tsx     # テスト（任意）
└── index.ts                   # バレルエクスポート
```

### Builders
**Location**: `src/builders/`
**Purpose**: Laravel Filament の Fluent Builder パターンを TypeScript で実装（開発中）

### Context
**Location**: `src/context/`
**Purpose**: FormProvider / useFormContext によるフォーム状態管理

### Hooks
**Location**: `src/hooks/`
**Purpose**: フォーム操作用カスタム React Hooks（開発中）

### Types
**Location**: `src/types/`
**Purpose**: 共通型定義（`BaseFieldProps`, `ValidationFunction`, `ValidationError`）

### Validators
**Location**: `src/validators/`
**Purpose**: 外部バリデーションライブラリアダプタ（サブパスエクスポート `@challtech/formcraft/validators`）

### Styles
**Location**: `src/styles/`
**Purpose**: グローバル CSS、Tailwind テーマトークン定義

### Examples
**Location**: `examples/`
**Purpose**: 実用的なフォームサンプル（Storybook に統合表示）
**Pattern**: 機能別フォルダ（`user-registration/`, `checkout/`, `contact/` 等）

## Naming Conventions

- **フォルダ**: PascalCase（コンポーネント名と一致）— `Button/`, `TextInput/`
- **コンポーネントファイル**: PascalCase — `Button.tsx`, `TextInput.tsx`
- **型定義ファイル**: `{Component}.types.ts` — `Button.types.ts`
- **ストーリー**: `{Component}.stories.tsx` — `Button.stories.tsx`
- **テスト**: `{Component}.test.tsx` — `TextInput.test.tsx`
- **インターフェース**: PascalCase + `Props` サフィックス — `ButtonProps`, `GridProps`
- **displayName**: 全コンポーネントに設定 — `Button.displayName = 'Button'`

## Import Organization

```typescript
// バレルエクスポート経由（推奨）
import { TextInput } from '../../components/molecules/TextInput';
import { Section } from '../../components/organisms/Section';

// 型のみ
import type { ButtonProps } from './Button.types';
```

**バレルエクスポート階層**:
- `src/index.ts` → 全コンポーネント・型をエクスポート
- `src/components/index.ts` → atoms, molecules, organisms を集約
- 各カテゴリ `index.ts` → 配下コンポーネントを集約
- 各コンポーネント `index.ts` → 自コンポーネントのみエクスポート

**パスエイリアス**: 未使用（相対パスで統一）

## Code Organization Principles

1. **Co-location**: テスト・ストーリーはソースと同一フォルダに配置
2. **自己完結**: 各コンポーネントフォルダが実装・型・テスト・ストーリーを内包
3. **上位層のみ参照**: Atoms は他を参照しない。Molecules は Atoms のみ。Organisms は Atoms + Molecules
4. **ビルド除外**: `.test.tsx`, `.stories.tsx` は tsconfig.json と vite.config.ts で除外

---
_Document patterns, not file trees. New files following patterns shouldn't require updates_
