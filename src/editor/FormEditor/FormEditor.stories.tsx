import type { Meta, StoryObj } from '@storybook/react-vite';
import React from 'react';
import { FormEditor } from './FormEditor';
import type { FormEditorData } from '../types';

const meta: Meta<typeof FormEditor> = {
  title: 'Editor/FormEditor',
  component: FormEditor,
  tags: ['autodocs'],
  parameters: {
    layout: 'fullscreen',
    docs: {
      description: {
        component: `
Puck ビジュアルエディタを統合したフォームビルダーコンポーネント。

## 機能
- ドラッグ&ドロップによるフォーム構築
- FormCraft コンポーネント（フィールド・レイアウト）をビジュアルに配置
- JSON 形式でフォーム定義をエクスポート
- カスタムコンポーネントの追加、プラグイン対応
`,
      },
    },
  },
  argTypes: {
    headerTitle: { control: 'text' },
    height: { control: 'text' },
  },
};

export default meta;
type Story = StoryObj<typeof FormEditor>;

export const Default: Story = {
  args: {
    onPublish: (data) => {
      console.log('Published:', data);
      alert('フォーム定義が公開されました！コンソールを確認してください。');
    },
    headerTitle: 'フォームビルダー',
    height: '100vh',
  },
};

const prebuiltData: FormEditorData = {
  content: [
    {
      type: 'Section',
      props: {
        heading: 'ユーザー情報',
        description: '基本的なユーザー情報を入力してください',
        collapsible: false,
        children: [],
        id: 'section-1',
      } as any,
    },
    {
      type: 'TextInput',
      props: {
        name: 'name',
        label: '氏名',
        type: 'text',
        placeholder: '山田太郎',
        required: true,
        disabled: false,
        helperText: '',
        minLength: 0,
        maxLength: 0,
        id: 'field-1',
      } as any,
    },
    {
      type: 'TextInput',
      props: {
        name: 'email',
        label: 'メールアドレス',
        type: 'email',
        placeholder: 'example@email.com',
        required: true,
        disabled: false,
        helperText: 'メールアドレスは公開されません',
        minLength: 0,
        maxLength: 0,
        id: 'field-2',
      } as any,
    },
    {
      type: 'TextArea',
      props: {
        name: 'bio',
        label: '自己紹介',
        placeholder: '自己紹介を入力してください',
        required: false,
        disabled: false,
        helperText: '',
        rows: 4,
        minLength: 0,
        maxLength: 500,
        id: 'field-3',
      } as any,
    },
  ],
  root: {},
};

export const WithInitialData: Story = {
  args: {
    data: prebuiltData,
    onPublish: (data) => {
      console.log('Published:', data);
    },
    headerTitle: 'フォーム編集',
    height: '100vh',
  },
};

export const WithCustomHeaderActions: Story = {
  args: {
    onPublish: (data) => console.log('Published:', data),
    headerTitle: 'カスタムアクション付きエディタ',
    height: '100vh',
    headerActions: React.createElement(
      'div',
      { style: { display: 'flex', gap: '8px' } },
      React.createElement(
        'button',
        {
          style: {
            padding: '6px 12px',
            borderRadius: '4px',
            border: '1px solid #ccc',
            background: '#fff',
            cursor: 'pointer',
          },
          onClick: () => alert('プレビュー'),
        },
        'プレビュー'
      ),
      React.createElement(
        'button',
        {
          style: {
            padding: '6px 12px',
            borderRadius: '4px',
            border: 'none',
            background: '#3b82f6',
            color: '#fff',
            cursor: 'pointer',
          },
          onClick: () => alert('保存しました'),
        },
        '下書き保存'
      )
    ),
  },
};
