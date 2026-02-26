import React from 'react';
import type { ComponentConfig } from '@measured/puck';
import { TextInput } from '../../components/molecules/TextInput';
import { TextArea } from '../../components/molecules/TextArea';
import { Select } from '../../components/molecules/Select';
import { Checkbox } from '../../components/molecules/Checkbox';
import { Radio } from '../../components/molecules/Radio';
import { Toggle } from '../../components/molecules/Toggle';
import { Slider } from '../../components/molecules/Slider';
import { CheckboxList } from '../../components/molecules/CheckboxList';
import type {
  TextInputPuckProps,
  TextAreaPuckProps,
  SelectPuckProps,
  CheckboxPuckProps,
  RadioPuckProps,
  TogglePuckProps,
  SliderPuckProps,
  CheckboxListPuckProps,
} from '../types';

/** 共通フィールド定義: name */
const nameField = {
  type: 'text' as const,
  label: 'フィールド名',
};

/** 共通フィールド定義: label */
const labelField = {
  type: 'text' as const,
  label: 'ラベル',
};

/** 共通フィールド定義: helperText */
const helperTextField = {
  type: 'text' as const,
  label: 'ヘルパーテキスト',
};

/** 共通フィールド定義: required */
const requiredField = {
  type: 'radio' as const,
  label: '必須',
  options: [
    { label: 'いいえ', value: 'false' },
    { label: 'はい', value: 'true' },
  ],
};

/** 共通フィールド定義: disabled */
const disabledField = {
  type: 'radio' as const,
  label: '無効',
  options: [
    { label: 'いいえ', value: 'false' },
    { label: 'はい', value: 'true' },
  ],
};

/** options の array フィールド定義 */
const optionsField = {
  type: 'array' as const,
  label: '選択肢',
  arrayFields: {
    value: { type: 'text' as const, label: '値' },
    label: { type: 'text' as const, label: 'ラベル' },
  },
  getItemSummary: (item: { value: string; label: string }) => item.label || item.value || '選択肢',
  defaultItemProps: { value: '', label: '' },
};

// ============================================================
// TextInput
// ============================================================
export const textInputConfig: ComponentConfig<TextInputPuckProps> = {
  label: 'テキスト入力',
  fields: {
    name: nameField,
    label: labelField,
    type: {
      type: 'select',
      label: '入力タイプ',
      options: [
        { label: 'テキスト', value: 'text' },
        { label: 'メール', value: 'email' },
        { label: 'パスワード', value: 'password' },
        { label: '電話番号', value: 'tel' },
        { label: 'URL', value: 'url' },
        { label: '数値', value: 'number' },
      ],
    },
    placeholder: { type: 'text', label: 'プレースホルダー' },
    required: requiredField,
    disabled: disabledField,
    helperText: helperTextField,
    minLength: { type: 'number', label: '最小文字数' },
    maxLength: { type: 'number', label: '最大文字数' },
  },
  defaultProps: {
    name: 'text_field',
    label: 'テキスト入力',
    type: 'text',
    placeholder: '',
    required: false,
    disabled: false,
    helperText: '',
    minLength: 0,
    maxLength: 0,
  },
  render: ({ name, label, type, placeholder, required, disabled, helperText, minLength, maxLength }) => {
    return React.createElement(TextInput, {
      name,
      label,
      type,
      placeholder: placeholder || undefined,
      required: required === true || (required as unknown) === 'true',
      disabled: disabled === true || (disabled as unknown) === 'true',
      helperText: helperText || undefined,
      minLength: minLength || undefined,
      maxLength: maxLength || undefined,
    });
  },
};

// ============================================================
// TextArea
// ============================================================
export const textAreaConfig: ComponentConfig<TextAreaPuckProps> = {
  label: 'テキストエリア',
  fields: {
    name: nameField,
    label: labelField,
    placeholder: { type: 'text', label: 'プレースホルダー' },
    required: requiredField,
    disabled: disabledField,
    helperText: helperTextField,
    rows: { type: 'number', label: '行数' },
    minLength: { type: 'number', label: '最小文字数' },
    maxLength: { type: 'number', label: '最大文字数' },
  },
  defaultProps: {
    name: 'textarea_field',
    label: 'テキストエリア',
    placeholder: '',
    required: false,
    disabled: false,
    helperText: '',
    rows: 3,
    minLength: 0,
    maxLength: 0,
  },
  render: ({ name, label, placeholder, required, disabled, helperText, rows, minLength, maxLength }) => {
    return React.createElement(TextArea, {
      name,
      label,
      placeholder: placeholder || undefined,
      required: required === true || (required as unknown) === 'true',
      disabled: disabled === true || (disabled as unknown) === 'true',
      helperText: helperText || undefined,
      rows: rows || undefined,
      minLength: minLength || undefined,
      maxLength: maxLength || undefined,
    });
  },
};

// ============================================================
// Select
// ============================================================
export const selectConfig: ComponentConfig<SelectPuckProps> = {
  label: 'セレクト',
  fields: {
    name: nameField,
    label: labelField,
    placeholder: { type: 'text', label: 'プレースホルダー' },
    required: requiredField,
    disabled: disabledField,
    helperText: helperTextField,
    options: optionsField,
    multiple: {
      type: 'radio',
      label: '複数選択',
      options: [
        { label: 'いいえ', value: 'false' },
        { label: 'はい', value: 'true' },
      ],
    },
  },
  defaultProps: {
    name: 'select_field',
    label: 'セレクト',
    placeholder: '選択してください',
    required: false,
    disabled: false,
    helperText: '',
    options: [
      { value: 'option1', label: 'オプション1' },
      { value: 'option2', label: 'オプション2' },
    ],
    multiple: false,
  },
  render: ({ name, label, placeholder, required, disabled, helperText, options, multiple }) => {
    return React.createElement(Select, {
      name,
      label,
      placeholder: placeholder || undefined,
      required: required === true || (required as unknown) === 'true',
      disabled: disabled === true || (disabled as unknown) === 'true',
      helperText: helperText || undefined,
      options: options || [],
      multiple: multiple === true || (multiple as unknown) === 'true',
    });
  },
};

// ============================================================
// Checkbox
// ============================================================
export const checkboxConfig: ComponentConfig<CheckboxPuckProps> = {
  label: 'チェックボックス',
  fields: {
    name: nameField,
    label: labelField,
    required: requiredField,
    disabled: disabledField,
    helperText: helperTextField,
  },
  defaultProps: {
    name: 'checkbox_field',
    label: 'チェックボックス',
    required: false,
    disabled: false,
    helperText: '',
  },
  render: ({ name, label, required, disabled, helperText }) => {
    return React.createElement(Checkbox, {
      name,
      label,
      required: required === true || (required as unknown) === 'true',
      disabled: disabled === true || (disabled as unknown) === 'true',
      helperText: helperText || undefined,
    });
  },
};

// ============================================================
// Radio
// ============================================================
export const radioConfig: ComponentConfig<RadioPuckProps> = {
  label: 'ラジオボタン',
  fields: {
    name: nameField,
    label: labelField,
    required: requiredField,
    disabled: disabledField,
    helperText: helperTextField,
    options: optionsField,
  },
  defaultProps: {
    name: 'radio_field',
    label: 'ラジオボタン',
    required: false,
    disabled: false,
    helperText: '',
    options: [
      { value: 'option1', label: 'オプション1' },
      { value: 'option2', label: 'オプション2' },
    ],
  },
  render: ({ name, label, required, disabled, helperText, options }) => {
    return React.createElement(Radio, {
      name,
      label,
      required: required === true || (required as unknown) === 'true',
      disabled: disabled === true || (disabled as unknown) === 'true',
      helperText: helperText || undefined,
      options: options || [],
    });
  },
};

// ============================================================
// Toggle
// ============================================================
export const toggleConfig: ComponentConfig<TogglePuckProps> = {
  label: 'トグル',
  fields: {
    name: nameField,
    label: labelField,
    required: requiredField,
    disabled: disabledField,
    helperText: helperTextField,
  },
  defaultProps: {
    name: 'toggle_field',
    label: 'トグル',
    required: false,
    disabled: false,
    helperText: '',
  },
  render: ({ name, label, required, disabled, helperText }) => {
    return React.createElement(Toggle, {
      name,
      label,
      required: required === true || (required as unknown) === 'true',
      disabled: disabled === true || (disabled as unknown) === 'true',
      helperText: helperText || undefined,
    });
  },
};

// ============================================================
// Slider
// ============================================================
export const sliderConfig: ComponentConfig<SliderPuckProps> = {
  label: 'スライダー',
  fields: {
    name: nameField,
    label: labelField,
    required: requiredField,
    disabled: disabledField,
    helperText: helperTextField,
    min: { type: 'number', label: '最小値' },
    max: { type: 'number', label: '最大値' },
    step: { type: 'number', label: 'ステップ' },
  },
  defaultProps: {
    name: 'slider_field',
    label: 'スライダー',
    required: false,
    disabled: false,
    helperText: '',
    min: 0,
    max: 100,
    step: 1,
  },
  render: ({ name, label, required, disabled, helperText, min, max, step }) => {
    return React.createElement(Slider, {
      name,
      label,
      required: required === true || (required as unknown) === 'true',
      disabled: disabled === true || (disabled as unknown) === 'true',
      helperText: helperText || undefined,
      min,
      max,
      step,
    });
  },
};

// ============================================================
// CheckboxList
// ============================================================
export const checkboxListConfig: ComponentConfig<CheckboxListPuckProps> = {
  label: 'チェックボックスリスト',
  fields: {
    name: nameField,
    label: labelField,
    required: requiredField,
    disabled: disabledField,
    helperText: helperTextField,
    options: optionsField,
  },
  defaultProps: {
    name: 'checkboxlist_field',
    label: 'チェックボックスリスト',
    required: false,
    disabled: false,
    helperText: '',
    options: [
      { value: 'option1', label: 'オプション1' },
      { value: 'option2', label: 'オプション2' },
    ],
  },
  render: ({ name, label, required, disabled, helperText, options }) => {
    return React.createElement(CheckboxList, {
      name,
      label,
      required: required === true || (required as unknown) === 'true',
      disabled: disabled === true || (disabled as unknown) === 'true',
      helperText: helperText || undefined,
      options: options || [],
    });
  },
};

/** 全フィールドコンポーネントの Config マップ */
export const fieldComponents = {
  TextInput: textInputConfig,
  TextArea: textAreaConfig,
  Select: selectConfig,
  Checkbox: checkboxConfig,
  Radio: radioConfig,
  Toggle: toggleConfig,
  Slider: sliderConfig,
  CheckboxList: checkboxListConfig,
};
