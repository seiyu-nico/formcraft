import React from 'react';
import type { ComponentConfig } from '@measured/puck';
import { Section } from '../../components/organisms/Section';
import { Grid } from '../../components/molecules/Grid';
import { Tabs } from '../../components/organisms/Tabs';
import { Repeater } from '../../components/organisms/Repeater';
import type {
  SectionPuckProps,
  GridPuckProps,
  TabsPuckProps,
  RepeaterPuckProps,
} from '../types';

// ============================================================
// Section
// ============================================================
export const sectionConfig: ComponentConfig<SectionPuckProps> = {
  label: 'セクション',
  fields: {
    heading: { type: 'text', label: '見出し' },
    description: { type: 'text', label: '説明文' },
    collapsible: {
      type: 'radio',
      label: '折りたたみ可能',
      options: [
        { label: 'いいえ', value: 'false' },
        { label: 'はい', value: 'true' },
      ],
    },
    children: { type: 'slot' },
  },
  defaultProps: {
    heading: 'セクション',
    description: '',
    collapsible: false,
    children: [],
  },
  render: ({ heading, description, collapsible, children: Children }) => {
    return React.createElement(
      Section,
      {
        heading: heading || undefined,
        description: description || undefined,
        collapsible: collapsible === true || (collapsible as unknown) === 'true',
      },
      React.createElement(Children, null)
    );
  },
};

// ============================================================
// Grid
// ============================================================
export const gridConfig: ComponentConfig<GridPuckProps> = {
  label: 'グリッド',
  fields: {
    columns: {
      type: 'select',
      label: 'カラム数',
      options: [
        { label: '1列', value: 1 },
        { label: '2列', value: 2 },
        { label: '3列', value: 3 },
        { label: '4列', value: 4 },
      ],
    },
    children: { type: 'slot' },
  },
  defaultProps: {
    columns: 2,
    children: [],
  },
  render: ({ columns, children: Children }) => {
    return React.createElement(
      Grid,
      { columns: Number(columns) as 1 | 2 | 3 | 4 },
      React.createElement(Children, null)
    );
  },
};

// ============================================================
// Tabs
// ============================================================
export const tabsConfig: ComponentConfig<TabsPuckProps> = {
  label: 'タブ',
  fields: {
    tabCount: {
      type: 'select',
      label: 'タブ数',
      options: [
        { label: '2タブ', value: 2 },
        { label: '3タブ', value: 3 },
        { label: '4タブ', value: 4 },
      ],
    },
    tab1Label: { type: 'text', label: 'タブ1ラベル' },
    tab2Label: { type: 'text', label: 'タブ2ラベル' },
    tab3Label: { type: 'text', label: 'タブ3ラベル' },
    tab4Label: { type: 'text', label: 'タブ4ラベル' },
    tab1: { type: 'slot' },
    tab2: { type: 'slot' },
    tab3: { type: 'slot' },
    tab4: { type: 'slot' },
  },
  defaultProps: {
    tabCount: 2,
    tab1Label: 'タブ1',
    tab2Label: 'タブ2',
    tab3Label: 'タブ3',
    tab4Label: 'タブ4',
    tab1: [],
    tab2: [],
    tab3: [],
    tab4: [],
  },
  render: ({
    tabCount,
    tab1Label,
    tab2Label,
    tab3Label,
    tab4Label,
    tab1: Tab1,
    tab2: Tab2,
    tab3: Tab3,
    tab4: Tab4,
  }) => {
    const count = Number(tabCount);
    const items = [
      { id: 'tab1', label: tab1Label || 'タブ1', content: React.createElement(Tab1, null) },
      { id: 'tab2', label: tab2Label || 'タブ2', content: React.createElement(Tab2, null) },
    ];
    if (count >= 3) {
      items.push({
        id: 'tab3',
        label: tab3Label || 'タブ3',
        content: React.createElement(Tab3, null),
      });
    }
    if (count >= 4) {
      items.push({
        id: 'tab4',
        label: tab4Label || 'タブ4',
        content: React.createElement(Tab4, null),
      });
    }
    return React.createElement(Tabs, { items });
  },
};

// ============================================================
// Repeater
// ============================================================
export const repeaterConfig: ComponentConfig<RepeaterPuckProps> = {
  label: 'リピーター',
  fields: {
    name: { type: 'text', label: 'フィールド名' },
    label: { type: 'text', label: 'ラベル' },
    addActionLabel: { type: 'text', label: '追加ボタンのラベル' },
    minItems: { type: 'number', label: '最小アイテム数' },
    maxItems: { type: 'number', label: '最大アイテム数' },
    children: { type: 'slot' },
  },
  defaultProps: {
    name: 'repeater_field',
    label: 'リピーター',
    addActionLabel: 'アイテムを追加',
    minItems: 0,
    maxItems: 10,
    children: [],
  },
  render: ({ name, label, addActionLabel, minItems, maxItems, children: Children }) => {
    return React.createElement(
      Repeater,
      {
        name,
        label,
        addActionLabel: addActionLabel || undefined,
        minItems: minItems || undefined,
        maxItems: maxItems || undefined,
      },
      React.createElement(Children, null)
    );
  },
};

/** 全レイアウトコンポーネントの Config マップ */
export const layoutComponents = {
  Section: sectionConfig,
  Grid: gridConfig,
  Tabs: tabsConfig,
  Repeater: repeaterConfig,
};
