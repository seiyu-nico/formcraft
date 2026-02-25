# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

FormCraft is a React-based form builder library inspired by Laravel Filament. It's designed to be published as an npm package with a declarative API for building complex forms.

### Reference Projects

**Laravel Filament** (cloned in `.references/filament/`):
- Primary inspiration for API design and form builder patterns
- **Key directories to reference:**
  - `packages/forms/src/Components/` - Form builder API and field components
  - `packages/forms/src/Components/Field.php` - Validation implementation patterns
  - `packages/forms/src/Components/Section.php`, `Grid.php` - Layout component designs
  - `packages/forms/src/Components/Concerns/` - Traits for common functionality

**When developing:**
- Consult Filament's PHP code for API design patterns (e.g., fluent builder methods)
- Adapt PHP patterns to React/TypeScript idioms
- Maintain similar developer experience but use React best practices
- Focus on type safety and React-specific features (hooks, context, etc.)

## Architecture

### Core Design Principles

1. **Validation Strategy**: Function-based validation where users pass validation functions as props. Optional adapters (e.g., Zod) are provided via subpath exports (`@challtech/formcraft/validators`).

2. **Package Structure**: Uses **Scoped Package** (`@challtech/formcraft`) with **Subpath Exports** for namespace-like organization:
   - `@challtech/formcraft` - Main components and hooks
   - `@challtech/formcraft/validators` - Validation adapters (Zod, etc.)
   - Additional exports can be added as needed

3. **File Co-location**: Test files (`*.test.tsx`) and Storybook stories (`*.stories.tsx`) are placed alongside their source files, not in separate directories.

4. **Component Architecture**:
   - `src/components/` - Form components (fields, layout)
   - `src/builders/` - Laravel Filament-inspired builder API classes
   - `src/hooks/` - Custom React hooks for form management
   - `src/context/` - React context for form state
   - `src/types/` - TypeScript type definitions
   - `src/utils/` - Utility functions

## Technology Stack

- **Build**: Vite (library mode)
- **Test**: Vitest
- **CSS**: Tailwind CSS
- **TypeScript Config**: strict mode, ES2020 target, ESNext modules, bundler moduleResolution

### MCP Servers

This project has MCP servers configured in `.mcp.json` for accessing documentation:

- **docs-react** - React documentation
- **docs-storybook** - Storybook documentation
- **docs-tailwindcss** - Tailwind CSS documentation
- **docs-vitest** - Vitest documentation
- **chrome-devtools** - Chrome DevTools integration

**When to use MCP servers:**
- Use MCP documentation servers when you need up-to-date API references or best practices
- Consult React MCP server for component patterns and hooks usage
- Reference Storybook MCP server when creating `.stories.tsx` files
- Check Tailwind CSS MCP server for styling patterns and utility classes
- Refer to Vitest MCP server for test writing and configuration

## Development Commands

(To be added once package.json scripts are configured)

Expected scripts will include:
- `npm run dev` - Start Vite dev server
- `npm run build` - Build library (TypeScript + Vite)
- `npm test` - Run Vitest tests
- `npm run lint` - ESLint check
- `npm run storybook` - Start Storybook dev server

## Package Publishing Configuration

### Output Format
- CommonJS: `./dist/index.cjs`
- ESM: `./dist/index.js`
- TypeScript declarations: `./dist/index.d.ts`

### Peer Dependencies
- React: `^18.0.0`
- React DOM: `^18.0.0`

### Side Effects
- `sideEffects: ["**/*.css"]` (Tailwind CSS files)

### Published Files
- Only `dist/` directory is published to npm
- Test and story files are automatically excluded

## Code Style

- **ESLint**: `@typescript-eslint/recommended` + `eslint-config-prettier`
- **Prettier**: printWidth: 100, semi: true, singleQuote: true
- **Git Hooks**: Husky with lint-staged for pre-commit checks (optional Conventional Commits)

## Documentation

- Technical details are in `./docs/`:
  - `directory-structure.md` - Full project structure
  - `technical-stack.md` - Technology choices and rationale
  - `development-environment.md` - Setup and tooling details
  - `package-publishing.md` - Publishing configuration and documentation strategy
  - `component-development-guide.md` - Component development workflow and Filament reference guide


# AI-DLC and Spec-Driven Development

Kiro-style Spec Driven Development implementation on AI-DLC (AI Development Life Cycle)

## Project Context

### Paths
- Steering: `.kiro/steering/`
- Specs: `.kiro/specs/`

### Steering vs Specification

**Steering** (`.kiro/steering/`) - Guide AI with project-wide rules and context
**Specs** (`.kiro/specs/`) - Formalize development process for individual features

### Active Specifications
- Check `.kiro/specs/` for active specifications
- Use `/kiro:spec-status [feature-name]` to check progress

## Development Guidelines
- Think in English, generate responses in Japanese. All Markdown content written to project files (e.g., requirements.md, design.md, tasks.md, research.md, validation reports) MUST be written in the target language configured for this specification (see spec.json.language).

## Minimal Workflow
- Phase 0 (optional): `/kiro:steering`, `/kiro:steering-custom`
- Phase 1 (Specification):
  - `/kiro:spec-init "description"`
  - `/kiro:spec-requirements {feature}`
  - `/kiro:validate-gap {feature}` (optional: for existing codebase)
  - `/kiro:spec-design {feature} [-y]`
  - `/kiro:validate-design {feature}` (optional: design review)
  - `/kiro:spec-tasks {feature} [-y]`
- Phase 2 (Implementation): `/kiro:spec-impl {feature} [tasks]`
  - `/kiro:validate-impl {feature}` (optional: after implementation)
- Progress check: `/kiro:spec-status {feature}` (use anytime)

## Development Rules
- 3-phase approval workflow: Requirements → Design → Tasks → Implementation
- Human review required each phase; use `-y` only for intentional fast-track
- Keep steering current and verify alignment with `/kiro:spec-status`
- Follow the user's instructions precisely, and within that scope act autonomously: gather the necessary context and complete the requested work end-to-end in this run, asking questions only when essential information is missing or the instructions are critically ambiguous.

## Steering Configuration
- Load entire `.kiro/steering/` as project memory
- Default files: `product.md`, `tech.md`, `structure.md`
- Custom files are supported (managed via `/kiro:steering-custom`)
