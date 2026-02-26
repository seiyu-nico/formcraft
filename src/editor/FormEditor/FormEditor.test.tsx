import { describe, it, expect, vi, afterEach } from 'vitest';
import { render, screen, cleanup } from '@testing-library/react';
import { FormEditor } from './FormEditor';
import type { FormEditorData } from '../types';

// Puck コンポーネントをモック
vi.mock('@measured/puck', () => ({
  Puck: (props: {
    config: { components: Record<string, unknown> };
    data: unknown;
    onPublish: (data: unknown) => void;
    onChange?: (data: unknown) => void;
    overrides?: unknown;
    plugins?: unknown[];
    headerTitle?: string;
    headerActions?: React.ReactNode;
  }) => {
    return (
      <div data-testid="puck-editor">
        <span data-testid="puck-components">
          {Object.keys(props.config.components).join(',')}
        </span>
        <span data-testid="puck-data">{JSON.stringify(props.data)}</span>
        {props.headerTitle && <span data-testid="puck-title">{props.headerTitle}</span>}
        {props.headerActions && <span data-testid="puck-actions">{props.headerActions}</span>}
        <button data-testid="puck-publish" onClick={() => props.onPublish(props.data)}>
          Publish
        </button>
        {props.onChange && (
          <button data-testid="puck-change" onClick={() => props.onChange!(props.data)}>
            Change
          </button>
        )}
      </div>
    );
  },
}));

// Puck CSS のインポートをモック
vi.mock('@measured/puck/puck.css', () => ({}));

afterEach(() => {
  cleanup();
});

describe('FormEditor', () => {
  const mockOnPublish = vi.fn();

  afterEach(() => {
    vi.clearAllMocks();
  });

  it('Puck エディタがマウントされる', () => {
    render(<FormEditor onPublish={mockOnPublish} />);
    expect(screen.getByTestId('puck-editor')).toBeInTheDocument();
  });

  it('デフォルトの FormCraft コンポーネントが Config に含まれる', () => {
    render(<FormEditor onPublish={mockOnPublish} />);
    const text = screen.getByTestId('puck-components').textContent || '';
    const components = text.split(',');

    // フィールドコンポーネント（8つ）
    expect(components).toContain('TextInput');
    expect(components).toContain('TextArea');
    expect(components).toContain('Select');
    expect(components).toContain('Checkbox');
    expect(components).toContain('Radio');
    expect(components).toContain('Toggle');
    expect(components).toContain('Slider');
    expect(components).toContain('CheckboxList');

    // レイアウトコンポーネント（4つ）
    expect(components).toContain('Section');
    expect(components).toContain('Grid');
    expect(components).toContain('Tabs');
    expect(components).toContain('Repeater');
  });

  it('data prop が渡されていない場合、空のデフォルトデータが使われる', () => {
    render(<FormEditor onPublish={mockOnPublish} />);
    const dataText = screen.getByTestId('puck-data').textContent || '';
    const data = JSON.parse(dataText);
    expect(data.content).toEqual([]);
    expect(data.root).toEqual({});
  });

  it('data prop から初期データが復元される', () => {
    const initialData: FormEditorData = {
      content: [
        {
          type: 'TextInput',
          props: { name: 'test', label: 'Test', id: '1' } as FormEditorData['content'][0]['props'],
        },
      ],
      root: {},
    };

    render(<FormEditor data={initialData} onPublish={mockOnPublish} />);
    const dataText = screen.getByTestId('puck-data').textContent || '';
    const data = JSON.parse(dataText);
    expect(data.content).toHaveLength(1);
    expect(data.content[0].type).toBe('TextInput');
  });

  it('onPublish コールバックが呼ばれる', () => {
    const onPublish = vi.fn();
    render(<FormEditor onPublish={onPublish} />);
    screen.getByTestId('puck-publish').click();
    expect(onPublish).toHaveBeenCalledTimes(1);
  });

  it('onChange コールバックが呼ばれる', () => {
    const onChange = vi.fn();
    render(<FormEditor onPublish={mockOnPublish} onChange={onChange} />);
    screen.getByTestId('puck-change').click();
    expect(onChange).toHaveBeenCalledTimes(1);
  });

  it('headerTitle が渡される', () => {
    render(<FormEditor onPublish={mockOnPublish} headerTitle="My Form Editor" />);
    expect(screen.getByTestId('puck-title')).toHaveTextContent('My Form Editor');
  });

  it('headerActions が渡される', () => {
    render(
      <FormEditor
        onPublish={mockOnPublish}
        headerActions={<button>カスタムアクション</button>}
      />
    );
    expect(screen.getByText('カスタムアクション')).toBeInTheDocument();
  });

  it('customComponents がデフォルト Config にマージされる', () => {
    render(
      <FormEditor
        onPublish={mockOnPublish}
        customComponents={{
          CustomField: {
            fields: {},
            render: () => <div>Custom</div>,
          },
        } as any}
      />
    );
    const text = screen.getByTestId('puck-components').textContent || '';
    const components = text.split(',');
    expect(components).toContain('CustomField');
    expect(components).toContain('TextInput');
  });

  it('height prop が数値で適用される', () => {
    const { container } = render(
      <FormEditor onPublish={mockOnPublish} height={600} />
    );
    const wrapper = container.firstChild as HTMLElement;
    expect(wrapper.style.height).toBe('600px');
  });

  it('height prop が文字列で適用される', () => {
    const { container } = render(
      <FormEditor onPublish={mockOnPublish} height="100vh" />
    );
    const wrapper = container.firstChild as HTMLElement;
    expect(wrapper.style.height).toBe('100vh');
  });

  it('アンマウント時にエラーが発生しない', () => {
    const { unmount } = render(<FormEditor onPublish={mockOnPublish} />);
    expect(() => unmount()).not.toThrow();
  });
});
