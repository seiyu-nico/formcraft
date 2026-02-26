import type { Meta, StoryObj } from '@storybook/react-vite';
import { FormRenderer } from './FormRenderer';
import type { FormEditorData } from '../types';
import React from 'react';

const meta: Meta<typeof FormRenderer> = {
  title: 'Editor/FormRenderer',
  component: FormRenderer,
  tags: ['autodocs'],
  parameters: {
    docs: {
      description: {
        component: `
保存された JSON フォーム定義から実際に動作するフォームをレンダリングするコンポーネント。

## 機能
- Puck Data 形式の JSON からフォームをレンダリング
- FormProvider によるフォーム状態管理（値の収集、バリデーション）
- onSubmit コールバックでフォームデータを取得
- 無効なデータに対するフォールバック UI
`,
      },
    },
  },
};

export default meta;
type Story = StoryObj<typeof FormRenderer>;

const sampleFormData: FormEditorData = {
  content: [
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
        helperText: '',
        minLength: 0,
        maxLength: 0,
        id: 'field-2',
      } as any,
    },
    {
      type: 'Select',
      props: {
        name: 'category',
        label: 'カテゴリ',
        placeholder: '選択してください',
        required: false,
        disabled: false,
        helperText: '',
        options: [
          { value: 'general', label: '一般' },
          { value: 'support', label: 'サポート' },
          { value: 'sales', label: '営業' },
        ],
        multiple: false,
        id: 'field-3',
      } as any,
    },
    {
      type: 'TextArea',
      props: {
        name: 'message',
        label: 'メッセージ',
        placeholder: 'お問い合わせ内容を入力してください',
        required: true,
        disabled: false,
        helperText: '',
        rows: 4,
        minLength: 0,
        maxLength: 1000,
        id: 'field-4',
      } as any,
    },
    {
      type: 'Checkbox',
      props: {
        name: 'agree',
        label: '利用規約に同意する',
        required: true,
        disabled: false,
        helperText: '',
        id: 'field-5',
      } as any,
    },
  ],
  root: {},
};

export const Default: Story = {
  args: {
    data: sampleFormData,
    onSubmit: (values) => {
      console.log('Submitted:', values);
      alert('フォームが送信されました！\n\n' + JSON.stringify(values, null, 2));
    },
  },
  decorators: [
    (Story) =>
      React.createElement(
        'div',
        { style: { maxWidth: '600px', margin: '2rem auto', padding: '1rem' } },
        React.createElement(Story, null),
        React.createElement(
          'button',
          {
            type: 'submit',
            form: undefined,
            style: {
              marginTop: '1rem',
              padding: '8px 24px',
              borderRadius: '6px',
              border: 'none',
              background: '#3b82f6',
              color: '#fff',
              cursor: 'pointer',
              fontSize: '14px',
            },
            onClick: () => {
              const form = document.querySelector('form');
              if (form) form.requestSubmit();
            },
          },
          '送信'
        )
      ),
  ],
};

export const WithInitialValues: Story = {
  args: {
    data: sampleFormData,
    initialValues: {
      name: '山田太郎',
      email: 'yamada@example.com',
      category: 'support',
    },
    onSubmit: (values) => {
      console.log('Submitted:', values);
    },
  },
  decorators: Default.decorators,
};

export const InvalidData: Story = {
  args: {
    data: null as unknown as FormEditorData,
    fallback: React.createElement(
      'div',
      {
        style: {
          padding: '2rem',
          textAlign: 'center',
          color: '#ef4444',
          border: '1px dashed #ef4444',
          borderRadius: '8px',
        },
      },
      React.createElement('p', { style: { fontSize: '1.25rem', fontWeight: 'bold' } }, 'フォームデータが無効です'),
      React.createElement('p', { style: { color: '#6b7280', marginTop: '0.5rem' } }, '有効なフォーム定義を指定してください')
    ),
  },
};
