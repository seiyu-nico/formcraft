import type { Config, Data, Plugin, Overrides, Slot } from '@measured/puck';

// ============================================================
// Puck 型の re-export
// ============================================================

/** Puck UI カスタマイズ型 */
export type PuckOverrides = Overrides;

/** Puck プラグイン型 */
export type PuckPlugin = Plugin;

/** Puck Slot 型 */
export type PuckSlot = Slot;

// ============================================================
// フィールドコンポーネントの Puck Props（エディタで編集可能なサブセット）
// ============================================================

export interface TextInputPuckProps {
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

export interface TextAreaPuckProps {
  name: string;
  label: string;
  placeholder: string;
  required: boolean;
  disabled: boolean;
  helperText: string;
  rows: number;
  minLength: number;
  maxLength: number;
}

export interface SelectPuckProps {
  name: string;
  label: string;
  placeholder: string;
  required: boolean;
  disabled: boolean;
  helperText: string;
  options: { value: string; label: string }[];
  multiple: boolean;
}

export interface CheckboxPuckProps {
  name: string;
  label: string;
  required: boolean;
  disabled: boolean;
  helperText: string;
}

export interface RadioPuckProps {
  name: string;
  label: string;
  required: boolean;
  disabled: boolean;
  helperText: string;
  options: { value: string; label: string }[];
}

export interface TogglePuckProps {
  name: string;
  label: string;
  required: boolean;
  disabled: boolean;
  helperText: string;
}

export interface SliderPuckProps {
  name: string;
  label: string;
  required: boolean;
  disabled: boolean;
  helperText: string;
  min: number;
  max: number;
  step: number;
}

export interface CheckboxListPuckProps {
  name: string;
  label: string;
  required: boolean;
  disabled: boolean;
  helperText: string;
  options: { value: string; label: string }[];
}

// ============================================================
// レイアウトコンポーネントの Puck Props
// ============================================================

export interface SectionPuckProps {
  heading: string;
  description: string;
  collapsible: boolean;
  children: Slot;
}

export interface GridPuckProps {
  columns: 1 | 2 | 3 | 4;
  children: Slot;
}

export interface TabsPuckProps {
  tabCount: 2 | 3 | 4;
  tab1Label: string;
  tab2Label: string;
  tab3Label: string;
  tab4Label: string;
  tab1: Slot;
  tab2: Slot;
  tab3: Slot;
  tab4: Slot;
}

export interface RepeaterPuckProps {
  name: string;
  label: string;
  addActionLabel: string;
  minItems: number;
  maxItems: number;
  children: Slot;
}

// ============================================================
// 統合型定義
// ============================================================

/** FormCraft Puck Config で使用するコンポーネント Props の型マップ */
export interface FormCraftComponents {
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
export type FormCraftPuckConfig = Config<FormCraftComponents>;

/** フォーム定義データの型（JSON エクスポート/インポート用） */
export type FormEditorData = Data<FormCraftComponents>;
