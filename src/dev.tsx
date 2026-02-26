import React, { useState } from 'react';
import { createRoot } from 'react-dom/client';
import './styles/index.css';
import { FormEditor } from './editor/FormEditor';
import { FormRenderer } from './editor/FormRenderer';
import type { FormEditorData } from './editor/types';

const sampleData: FormEditorData = {
  content: [
    // --- フィールドコンポーネント (8種) ---
    {
      type: 'TextInput',
      props: { name: 'text1', label: 'テキスト入力', type: 'text', placeholder: '入力してください', required: true, disabled: false, helperText: 'ヘルパーテキスト', minLength: 0, maxLength: 0, id: 'f-text' },
    },
    {
      type: 'TextArea',
      props: { name: 'textarea1', label: 'テキストエリア', placeholder: '自由記述', required: false, disabled: false, helperText: '', rows: 3, minLength: 0, maxLength: 0, id: 'f-textarea' },
    },
    {
      type: 'Select',
      props: { name: 'select1', label: 'セレクト', options: [{ label: '選択肢A', value: 'a' }, { label: '選択肢B', value: 'b' }], placeholder: '選択してください', required: false, disabled: false, helperText: '', multiple: false, id: 'f-select' },
    },
    {
      type: 'Checkbox',
      props: { name: 'checkbox1', label: 'チェックボックス', required: false, disabled: false, helperText: '', id: 'f-checkbox' },
    },
    {
      type: 'Radio',
      props: { name: 'radio1', label: 'ラジオボタン', options: [{ label: 'オプション1', value: '1' }, { label: 'オプション2', value: '2' }], required: false, disabled: false, helperText: '', id: 'f-radio' },
    },
    {
      type: 'Toggle',
      props: { name: 'toggle1', label: 'トグル', required: false, disabled: false, helperText: '', id: 'f-toggle' },
    },
    {
      type: 'Slider',
      props: { name: 'slider1', label: 'スライダー', min: 0, max: 100, step: 1, required: false, disabled: false, helperText: '', id: 'f-slider' },
    },
    {
      type: 'CheckboxList',
      props: { name: 'cblist1', label: 'チェックボックスリスト', options: [{ label: '項目A', value: 'a' }, { label: '項目B', value: 'b' }], required: false, disabled: false, helperText: '', id: 'f-cblist' },
    },
    // --- レイアウトコンポーネント (4種) ---
    {
      type: 'Grid',
      props: {
        columns: 2,
        children: [
          { type: 'TextInput', props: { name: 'grid_field1', label: 'グリッド内1', type: 'text', placeholder: '', required: false, disabled: false, helperText: '', minLength: 0, maxLength: 0, id: 'f-g1' } },
          { type: 'TextInput', props: { name: 'grid_field2', label: 'グリッド内2', type: 'text', placeholder: '', required: false, disabled: false, helperText: '', minLength: 0, maxLength: 0, id: 'f-g2' } },
        ],
        id: 'layout-grid',
      },
    },
    {
      type: 'Section',
      props: { heading: 'セクション見出し', description: 'セクションの説明文', collapsible: false, children: [
        { type: 'TextInput', props: { name: 'sec_field', label: 'セクション内フィールド', type: 'text', placeholder: '', required: false, disabled: false, helperText: '', minLength: 0, maxLength: 0, id: 'f-sec' } },
      ], id: 'layout-section' },
    },
    {
      type: 'Tabs',
      props: { tabCount: 2, tab1Label: 'タブ1', tab2Label: 'タブ2', tab3Label: 'タブ3', tab4Label: 'タブ4',
        tab1: [{ type: 'TextInput', props: { name: 'tab1_field', label: 'タブ1のフィールド', type: 'text', placeholder: '', required: false, disabled: false, helperText: '', minLength: 0, maxLength: 0, id: 'f-t1' } }],
        tab2: [{ type: 'TextInput', props: { name: 'tab2_field', label: 'タブ2のフィールド', type: 'text', placeholder: '', required: false, disabled: false, helperText: '', minLength: 0, maxLength: 0, id: 'f-t2' } }],
        tab3: [], tab4: [],
        id: 'layout-tabs' },
    },
    {
      type: 'Repeater',
      props: { name: 'repeater1', label: 'リピーター', addActionLabel: '追加', minItems: 0, maxItems: 5, children: [
        { type: 'TextInput', props: { name: 'rep_field', label: 'リピーター内フィールド', type: 'text', placeholder: '', required: false, disabled: false, helperText: '', minLength: 0, maxLength: 0, id: 'f-rep' } },
      ], id: 'layout-repeater' },
    },
  ] as any[],
  root: {},
};

const App: React.FC = () => {
  const [savedData, setSavedData] = useState<FormEditorData | null>(sampleData);
  const [mode, setMode] = useState<'editor' | 'preview'>('editor');

  if (mode === 'preview' && savedData) {
    return (
      <div style={{ maxWidth: '800px', margin: '2rem auto', padding: '1rem' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
          <h2 style={{ margin: 0 }}>プレビュー</h2>
          <button
            onClick={() => setMode('editor')}
            style={{ padding: '6px 16px', borderRadius: '6px', border: '1px solid #d1d5db', background: '#fff', cursor: 'pointer' }}
          >
            エディタに戻る
          </button>
        </div>
        <FormRenderer
          data={savedData}
          onSubmit={(values) => {
            console.log('Submitted:', values);
            alert(JSON.stringify(values, null, 2));
          }}
        />
        <button
          type="button"
          onClick={() => document.querySelector('form')?.requestSubmit()}
          style={{ marginTop: '1rem', padding: '8px 24px', borderRadius: '6px', border: 'none', background: '#3b82f6', color: '#fff', cursor: 'pointer' }}
        >
          送信
        </button>
      </div>
    );
  }

  return (
    <FormEditor
      data={savedData || undefined}
      onPublish={(data) => {
        setSavedData(data);
        setMode('preview');
        console.log('Published:', data);
      }}
      headerTitle="FormCraft Editor"
      height="100vh"
    />
  );
};

createRoot(document.getElementById('root')!).render(<App />);
