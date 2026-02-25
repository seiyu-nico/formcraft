# Technology Stack

## Architecture

React コンポーネントライブラリとして設計。Context API によるフォーム状態管理と、関数ベースバリデーションを中核とする。ビルド成果物は ESM + CJS のデュアルフォーマットで配布。

## Core Technologies

- **Language**: TypeScript（strict mode, ES2020 target, bundler moduleResolution）
- **Framework**: React 18+（peer dependency）
- **Build**: Vite（library mode）+ vite-plugin-dts（型定義生成）
- **Styling**: Tailwind CSS v4（`@tailwindcss/vite` プラグイン）
- **Testing**: Vitest + React Testing Library
- **Documentation**: Storybook 9（React Vite 統合）

## Key Libraries

- `@vitejs/plugin-react` — React JSX トランスフォーム
- `@tailwindcss/vite` — Tailwind CSS v4 Vite 統合
- `vite-plugin-dts` — TypeScript 宣言ファイル生成
- `storybook` v9 — コンポーネントカタログ・ドキュメント

## Development Standards

### Type Safety
- TypeScript strict mode 必須
- `noUnusedLocals`, `noUnusedParameters` 有効
- 各コンポーネントは `.types.ts` で Props インターフェースを定義
- `BaseFieldProps` を基底としたフィールド型体系

### Code Quality
- **ESLint**: `@typescript-eslint/recommended` + `react/recommended` + `react-hooks/recommended` + `prettier`
- **Prettier**: printWidth: 100, semi: true, singleQuote: true, trailingComma: es5
- `react/react-in-jsx-scope` off（JSX トランスフォーム使用）

### Testing
- Vitest でユニットテスト
- React Testing Library でコンポーネントテスト
- テストファイルはソースと co-location（`.test.tsx`）

## Development Environment

### Required Tools
- Node.js >= 20.0.0
- npm（パッケージマネージャ）

### Common Commands
```bash
# Dev:       npm run dev
# Build:     npm run build        # tsc && vite build
# Test:      npm test             # vitest
# Lint:      npm run lint         # eslint
# Fix:       npm run fix          # lint:fix && format
# Check:     npm run check        # type-check && lint
# Storybook: npm run storybook    # port 6006
```

## Key Technical Decisions

1. **関数ベースバリデーション**: ライブラリ非依存。`validate` prop に `(value) => string | undefined` を渡すシンプルな設計。Zod 等は `@challtech/formcraft/validators` サブパスで提供
2. **Scoped Package + Subpath Exports**: `@challtech/formcraft` をメインに、機能別サブパスで拡張可能
3. **Tailwind CSS v4**: カスタムテーマトークン（primary/danger カラー）とダークモード対応
4. **Context API**: FormProvider/useFormContext による軽量なフォーム状態管理（外部状態管理ライブラリ不使用）
5. **Atomic Design**: UI コンポーネントを Atoms / Molecules / Organisms の3層で整理

---
_Document standards and patterns, not every dependency_
