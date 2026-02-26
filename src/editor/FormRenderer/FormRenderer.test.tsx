import { describe, it, expect, vi, afterEach } from 'vitest';
import { render, screen, cleanup, fireEvent } from '@testing-library/react';
import { FormRenderer } from './FormRenderer';
import type { FormEditorData } from '../types';

// Puck Render をモック
vi.mock('@measured/puck', () => ({
  Render: (props: { config: unknown; data: FormEditorData }) => {
    return (
      <div data-testid="puck-render">
        {props.data.content.map((item, i) => (
          <div key={i} data-testid={`rendered-${item.type}`}>
            {(item.props as Record<string, unknown>).label as string}
          </div>
        ))}
      </div>
    );
  },
}));

afterEach(() => {
  cleanup();
});

describe('FormRenderer', () => {
  const validData: FormEditorData = {
    content: [
      {
        type: 'TextInput',
        props: {
          name: 'email',
          label: 'メールアドレス',
          id: '1',
        } as FormEditorData['content'][0]['props'],
      },
      {
        type: 'TextArea',
        props: {
          name: 'message',
          label: 'メッセージ',
          id: '2',
        } as FormEditorData['content'][0]['props'],
      },
    ],
    root: {},
  };

  it('有効なフォーム定義から Puck Render でコンポーネントがレンダリングされる', () => {
    render(<FormRenderer data={validData} />);
    expect(screen.getByTestId('puck-render')).toBeInTheDocument();
    expect(screen.getByTestId('rendered-TextInput')).toBeInTheDocument();
    expect(screen.getByTestId('rendered-TextArea')).toBeInTheDocument();
  });

  it('form 要素でラップされる', () => {
    const { container } = render(<FormRenderer data={validData} />);
    const form = container.querySelector('form');
    expect(form).toBeInTheDocument();
  });

  it('className prop が form 要素に適用される', () => {
    const { container } = render(
      <FormRenderer data={validData} className="my-form" />
    );
    const form = container.querySelector('form');
    expect(form).toHaveClass('my-form');
  });

  it('onSubmit コールバックがフォーム送信時に呼ばれる', () => {
    const onSubmit = vi.fn();
    const { container } = render(
      <FormRenderer data={validData} onSubmit={onSubmit} />
    );
    const form = container.querySelector('form')!;
    fireEvent.submit(form);
    expect(onSubmit).toHaveBeenCalledTimes(1);
    expect(onSubmit).toHaveBeenCalledWith(expect.any(Object));
  });

  it('initialValues が FormProvider に渡される', () => {
    const onSubmit = vi.fn();
    const { container } = render(
      <FormRenderer
        data={validData}
        onSubmit={onSubmit}
        initialValues={{ email: 'test@example.com' }}
      />
    );
    const form = container.querySelector('form')!;
    fireEvent.submit(form);
    expect(onSubmit).toHaveBeenCalledWith(
      expect.objectContaining({ email: 'test@example.com' })
    );
  });

  // フォールバック UI テスト
  describe('フォールバック UI', () => {
    it('data が null の場合フォールバックが表示される', () => {
      render(
        <FormRenderer
          data={null as unknown as FormEditorData}
          fallback={<div data-testid="fallback">データが無効です</div>}
        />
      );
      expect(screen.getByTestId('fallback')).toBeInTheDocument();
      expect(screen.queryByTestId('puck-render')).not.toBeInTheDocument();
    });

    it('data が undefined の場合フォールバックが表示される', () => {
      render(
        <FormRenderer
          data={undefined as unknown as FormEditorData}
          fallback={<div data-testid="fallback">データが無効です</div>}
        />
      );
      expect(screen.getByTestId('fallback')).toBeInTheDocument();
    });

    it('data.content が配列でない場合フォールバックが表示される', () => {
      render(
        <FormRenderer
          data={{ content: 'invalid', root: {} } as unknown as FormEditorData}
          fallback={<div data-testid="fallback">エラー</div>}
        />
      );
      expect(screen.getByTestId('fallback')).toBeInTheDocument();
    });

    it('content 内のアイテムに type がない場合フォールバックが表示される', () => {
      render(
        <FormRenderer
          data={{
            content: [{ props: { name: 'test', id: '1' } }] as unknown as FormEditorData['content'],
            root: {},
          }}
          fallback={<div data-testid="fallback">エラー</div>}
        />
      );
      expect(screen.getByTestId('fallback')).toBeInTheDocument();
    });

    it('fallback が指定されていない場合、空の div が表示される', () => {
      const { container } = render(
        <FormRenderer data={null as unknown as FormEditorData} />
      );
      const div = container.querySelector('div');
      expect(div).toBeInTheDocument();
      expect(screen.queryByTestId('puck-render')).not.toBeInTheDocument();
    });
  });

  it('エラーをスローしない（無効データでも安全）', () => {
    expect(() =>
      render(<FormRenderer data={{} as unknown as FormEditorData} />)
    ).not.toThrow();
  });
});
